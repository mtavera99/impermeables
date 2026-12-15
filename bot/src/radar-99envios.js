// ============================================================================
// 📡 RADAR & ESCÁNER 99 ENVÍOS — CONTROL DE SALIDAS, DEVOLUCIONES Y ZOMBIES
//
// Resuelve el punto ciego más caro de la operación contra entrega:
//   1. Pistolear salidas de bodega (prueba física de que el paquete salió).
//   2. Pistolear devoluciones cuando llegan a casa/bodega (check-in real).
//   3. Cruzar en vivo contra la API B2B de 99 Envíos (HMAC-SHA256) para detectar:
//      - 🔴 Devoluciones marcadas DEVUELTO que NUNCA llegaron a bodega (>12 días)
//      - 🟠 Guías "zombies" atoradas >=14 días sin entregarse ni devolverse
//      - ✅ Entregados, En tránsito, Oficina y Devoluciones conciliadas
//      - 📋 Reportes listos para copiar y pegar al soporte de 99 Envíos
//
// Persiste en `${DATA_DIR}/radar-99envios.json` (escritura atómica tmp+rename).
// Sin dependencias externas: solo stdlib de Node (crypto, https, fs, path).
// ============================================================================

const crypto = require("crypto");
const fs = require("fs");
const https = require("https");
const path = require("path");

const N99_HOST = "api.99envios.co";
const N99_SHIPMENTS_PATH = "/api/dev/v1/shipments";

const ESTADOS_ACTIVOS = new Set([
  "CREADO",
  "EN_DISTRIBUCION",
  "RECLAME_OFICINA",
  "NOVEDAD",
  "PENDIENTE_SYNC",
]);

const FMT_DIA_BOGOTA = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Bogota",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function dataDir() {
  return process.env.DATA_DIR || path.join(__dirname, "..", "data");
}

function archivoDatos() {
  return path.join(dataDir(), "radar-99envios.json");
}

function diaBogota(ms) {
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return "";
  return FMT_DIA_BOGOTA.format(d);
}

/** Limpia lo que escupe una pistola de código de barras (espacios, \r\n, guiones). */
function normalizarCodigo(raw) {
  return String(raw == null ? "" : raw)
    .trim()
    .toUpperCase()
    .replace(/[\r\n\t\s]+/g, "")
    .replace(/[^A-Z0-9-]/g, "");
}

const FECHA_CORTE_DEFAULT = "2026-12-03";

// Protocolo de guías quietas: días sin movimiento (último evento de la transportadora,
// o último cambio de estado visto por la sincronización) a partir de los cuales una
// guía activa se marca para pedir la devolución / gestión en Autogestión de 99 Envíos.
const UMBRALES_QUIETA = {
  RECLAME_OFICINA: 6, // plazo de reclamo en oficina vencido
  NOVEDAD: 5, // novedad sin resolver
  EN_DISTRIBUCION: 7, // posible pérdida / estancada en terminal
  CREADO: 3, // la transportadora no la ha recogido
};
// Una guía ya gestionada en 99 no vuelve a la lista hasta que pasen estos días.
const DIAS_REVISAR_GESTION = 7;

const ACCION_QUIETA = {
  RECLAME_OFICINA: "Pedir devolución (Autogestión → Solicitud de devolución)",
  NOVEDAD: "Gestionar novedad o pedir devolución",
  EN_DISTRIBUCION: "Reclamo: ubicar y devolver (Autogestión → Otro / Posible pérdida)",
  CREADO: "No recogida: agendar recolección o anular",
};

function estadoInicial() {
  return {
    version: 1,
    fecha_corte: FECHA_CORTE_DEFAULT,
    ultima_sync: null,
    guias: {},
    eventos: [],
  };
}

function leerEstado() {
  const file = archivoDatos();
  try {
    if (!fs.existsSync(file)) return estadoInicial();
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    if (!parsed || typeof parsed !== "object") return estadoInicial();
    return {
      version: 1,
      fecha_corte:
        typeof parsed.fecha_corte === "string" ? parsed.fecha_corte : FECHA_CORTE_DEFAULT,
      ultima_sync: parsed.ultima_sync || null,
      guias: parsed.guias && typeof parsed.guias === "object" ? parsed.guias : {},
      eventos: Array.isArray(parsed.eventos) ? parsed.eventos : [],
    };
  } catch (e) {
    console.error("🔴 radar-99envios leerEstado:", e.message);
    return estadoInicial();
  }
}

function guardarConfig({ fecha_corte }) {
  const st = leerEstado();
  const limpia = String(fecha_corte || "").trim();
  if (limpia && !/^\d{4}-\d{2}-\d{2}$/.test(limpia)) {
    return { ok: false, mensaje: "Fecha inválida. Usa formato YYYY-MM-DD." };
  }
  st.fecha_corte = limpia;
  guardarEstado(st);
  return { ok: true, fecha_corte: st.fecha_corte };
}

function guardarEstado(estado) {
  const dir = dataDir();
  fs.mkdirSync(dir, { recursive: true });
  const file = archivoDatos();
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(estado), "utf8");
  fs.renameSync(tmp, file);
}

function agregarEvento(estado, ev) {
  estado.eventos.unshift({
    ts: new Date().toISOString(),
    ...ev,
  });
  if (estado.eventos.length > 250) {
    estado.eventos = estado.eventos.slice(0, 250);
  }
}

function credenciales99() {
  const apiKey = String(process.env.N99_API_KEY || "").trim();
  const secret = String(process.env.N99_HMAC_SECRET || "").trim();
  return { apiKey, secret, configurado: Boolean(apiKey && secret) };
}

/** Firma HMAC-SHA256 exacta de la API Developer de 99 Envíos. */
function firmar99({ method, apiPath, body = "", secret, ts }) {
  const timestamp = String(ts || Math.floor(Date.now() / 1000));
  const msg = `${timestamp}.${method.toUpperCase()}.${apiPath}.${body}`;
  const signature = crypto.createHmac("sha256", secret).update(msg).digest("hex");
  return { timestamp, signature };
}

/** Llamada HTTPS GET a 99 Envíos (sin dependencias externas). */
function llamarApi99(apiPath, queryObj, { timeoutMs = 25000 } = {}) {
  const { apiKey, secret, configurado } = credenciales99();
  if (!configurado) {
    return Promise.reject(
      new Error("Faltan N99_API_KEY y/o N99_HMAC_SECRET en las variables de entorno.")
    );
  }
  const { timestamp, signature } = firmar99({
    method: "GET",
    apiPath,
    body: "",
    secret,
  });
  const qs = queryObj
    ? "?" +
      Object.entries(queryObj)
        .filter(([, v]) => v !== undefined && v !== null && v !== "")
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
        .join("&")
    : "";

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: N99_HOST,
        port: 443,
        path: apiPath + qs,
        method: "GET",
        timeout: timeoutMs,
        headers: {
          "X-API-Key": apiKey,
          "X-Timestamp": timestamp,
          "X-Signature": signature,
          "X-Environment": "production",
          Accept: "application/json",
        },
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const raw = Buffer.concat(chunks).toString("utf8");
          let parsed = null;
          try {
            parsed = JSON.parse(raw);
          } catch (_) {
            parsed = { raw: raw.slice(0, 300) };
          }
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve({ status: res.statusCode, body: parsed });
          } else {
            const msg =
              (parsed && (parsed.message || parsed.error || parsed.error_code)) ||
              `HTTP ${res.statusCode}`;
            reject(new Error(`99 Envíos (${res.statusCode}): ${msg}`));
          }
        });
      }
    );
    req.on("timeout", () => {
      req.destroy(new Error("Tiempo de espera agotado conectando con 99 Envíos."));
    });
    req.on("error", reject);
    req.end();
  });
}

function extraerListaShipments(body) {
  if (!body || typeof body !== "object") return [];
  if (Array.isArray(body)) return body;
  if (Array.isArray(body.data)) return body.data;
  if (body.data && Array.isArray(body.data.shipments)) return body.data.shipments;
  if (body.data && Array.isArray(body.data.items)) return body.data.items;
  if (Array.isArray(body.shipments)) return body.shipments;
  return [];
}

/**
 * Sincroniza guías desde 99 Envíos sin tocar nunca los escaneos físicos locales
 * (`salida_at`, `devolucion_recibida_at`, `reclamado_at`, notas).
 */
async function sincronizarCon99Envios({ maxPaginas = 40, limit = 100, fetcher } = {}) {
  const apiCall = fetcher || llamarApi99;
  const estado = leerEstado();
  let totalLeidas = 0;
  let nuevas = 0;
  let actualizadas = 0;
  const vistos = new Set();

  try {
    for (let page = 1; page <= maxPaginas; page++) {
      const { body } = await apiCall(N99_SHIPMENTS_PATH, { page, page_size: limit, limit });
      const items = extraerListaShipments(body);
      if (!items.length) break;

      const totalApi = Number(body && body.data && body.data.total) || 0;
      const pageSizeApi = Number(body && body.data && body.data.page_size) || limit;

      let nuevasEnPagina = 0;
      for (const s of items) {
        const tracking = normalizarCodigo(s.tracking_number || s.guide_number || "");
        if (!tracking) continue;
        if (vistos.has(tracking)) continue;
        vistos.add(tracking);
        nuevasEnPagina++;
        totalLeidas++;

        const prev = estado.guias[tracking] || null;
        const codNum = Number(s.cod_value != null ? s.cod_value : s.cod_amount || 0) || 0;
        const declNum = Number(s.declared_value || 0) || 0;
        const st = String(s.status || "CREADO").toUpperCase();
        const cambioEstado = Boolean(prev && prev.origen === "99ENVIOS" && prev.status !== st);
        const nowSyncIso = new Date().toISOString();

        const merged = {
          // Campos locales preservados siempre
          salida_at: prev ? prev.salida_at || null : null,
          salida_nota: prev ? prev.salida_nota || "" : "",
          devolucion_recibida_at: prev ? prev.devolucion_recibida_at || null : null,
          devolucion_estado: prev ? prev.devolucion_estado || "" : "",
          devolucion_nota: prev ? prev.devolucion_nota || "" : "",
          reclamado_at: prev ? prev.reclamado_at || null : null,
          reclamado_nota: prev ? prev.reclamado_nota || "" : "",
          gestion_99_at: prev ? prev.gestion_99_at || null : null,
          gestion_99_tipo: prev ? prev.gestion_99_tipo || "" : "",
          gestion_99_nota: prev ? prev.gestion_99_nota || "" : "",
          // Último movimiento real de la transportadora (lo carga /radar/movimientos desde el
          // tracking v2). Si la sincronización ve un cambio de estado, ese momento cuenta.
          ultimo_movimiento_at: cambioEstado
            ? nowSyncIso
            : (prev && prev.ultimo_movimiento_at) || null,
          ultimo_movimiento_desc: cambioEstado ? "" : (prev && prev.ultimo_movimiento_desc) || "",
          estado_cambio_at: cambioEstado ? nowSyncIso : (prev && prev.estado_cambio_at) || null,
          // Campos actualizados desde 99 Envíos
          id: s.id || (prev && prev.id) || "",
          tracking_number: tracking,
          internal_reference: String(s.internal_reference || (prev && prev.internal_reference) || ""),
          carrier_code: String(s.carrier_code || (prev && prev.carrier_code) || ""),
          carrier_name: String(s.carrier_name || s.carrier || (prev && prev.carrier_name) || ""),
          status: st,
          status_name: String(s.status_name || st),
          recipient_name: String(s.recipient_name || (prev && prev.recipient_name) || ""),
          recipient_city: String(s.recipient_city || (prev && prev.recipient_city) || ""),
          cod_value: codNum,
          declared_value: declNum,
          created_at: s.created_at || (prev && prev.created_at) || nowSyncIso,
          origen: "99ENVIOS",
          sync_at: nowSyncIso,
        };

        if (!prev) {
          nuevas++;
        } else if (
          prev.status !== merged.status ||
          prev.origen !== "99ENVIOS" ||
          prev.cod_value !== merged.cod_value
        ) {
          actualizadas++;
        }
        estado.guias[tracking] = merged;
      }

      if (nuevasEnPagina === 0) break;
      if (totalApi > 0 && page * pageSizeApi >= totalApi) break;
      if (totalApi === 0 && items.length < pageSizeApi) break;
    }

    estado.ultima_sync = {
      at: new Date().toISOString(),
      ok: true,
      total: totalLeidas,
      nuevas,
      actualizadas,
      error: null,
    };
    guardarEstado(estado);
    return estado.ultima_sync;
  } catch (err) {
    estado.ultima_sync = {
      ...(estado.ultima_sync || {}),
      at: new Date().toISOString(),
      ok: false,
      error: err.message,
    };
    guardarEstado(estado);
    throw err;
  }
}

/**
 * Busca una guía a partir del código escaneado por la pistola:
 *   1. Match exacto en tracking_number
 *   2. Match exacto en internal_reference (99E-...)
 *   3. Match único por contención (cuando un código de barras trae prefijo/sufijo extra)
 */
function buscarGuiaPorCodigo(guias, codigoLimpio) {
  if (!codigoLimpio) return null;
  if (guias[codigoLimpio]) return guias[codigoLimpio];

  // Match por referencia interna
  const all = Object.values(guias);
  for (const g of all) {
    if (g.internal_reference && normalizarCodigo(g.internal_reference) === codigoLimpio) {
      return g;
    }
  }

  // Match único por contención (solo si el código escaneado tiene >= 8 chars)
  if (codigoLimpio.length >= 8) {
    const candidatos = all.filter((g) => {
      const t = g.tracking_number || "";
      if (t.length < 8) return false;
      return codigoLimpio.includes(t) || t.includes(codigoLimpio);
    });
    if (candidatos.length === 1) return candidatos[0];
  }

  return null;
}

/**
 * Registra un escaneo físico con la pistola de código de barras.
 * @param {{ codigo: string, modo: "SALIDA"|"DEVOLUCION", estado?: string, nota?: string }} params
 */
function registrarEscaneo({ codigo, modo, estado: devEstado = "OK", nota = "" }) {
  const limpio = normalizarCodigo(codigo);
  if (!limpio || limpio.length < 5) {
    return {
      ok: false,
      resultado: "INVALIDO",
      sonido: "error",
      mensaje: "Código demasiado corto o vacío. Escanea el código de barras de la guía.",
    };
  }

  const modoNorm = String(modo || "DEVOLUCION").toUpperCase();
  if (modoNorm !== "SALIDA" && modoNorm !== "DEVOLUCION") {
    return {
      ok: false,
      resultado: "INVALIDO",
      sonido: "error",
      mensaje: `Modo no válido: ${modo}`,
    };
  }

  const st = leerEstado();
  let guia = buscarGuiaPorCodigo(st.guias, limpio);
  let creadaLocal = false;

  if (!guia) {
    creadaLocal = true;
    guia = {
      id: "",
      tracking_number: limpio,
      internal_reference: "",
      carrier_code: "",
      carrier_name: "Por sincronizar",
      status: "PENDIENTE_SYNC",
      status_name: "Escaneada (falta sync 99 Envíos)",
      recipient_name: "",
      recipient_city: "",
      cod_value: 0,
      declared_value: 0,
      created_at: new Date().toISOString(),
      origen: "ESCANEO_LOCAL",
      salida_at: null,
      salida_nota: "",
      devolucion_recibida_at: null,
      devolucion_estado: "",
      devolucion_nota: "",
      reclamado_at: null,
      reclamado_nota: "",
      sync_at: null,
    };
    st.guias[limpio] = guia;
  }

  const nowIso = new Date().toISOString();

  if (modoNorm === "SALIDA") {
    if (guia.salida_at) {
      agregarEvento(st, {
        tipo: "SALIDA",
        tracking: guia.tracking_number,
        resultado: "DUPLICADO",
        detalle: `Ya escaneada en salida`,
      });
      guardarEstado(st);
      return {
        ok: true,
        resultado: "DUPLICADO",
        sonido: "warn",
        mensaje: `⚠️ Guía ${guia.tracking_number} ya tenía salida registrada.`,
        guia,
      };
    }

    guia.salida_at = nowIso;
    if (nota) guia.salida_nota = String(nota).slice(0, 200);
    const detalle = creadaLocal
      ? "Salida guardada (se enlazará al sincronizar 99 Envíos)"
      : `${guia.carrier_name} · ${guia.recipient_name || "Cliente"}`;
    agregarEvento(st, {
      tipo: "SALIDA",
      tracking: guia.tracking_number,
      resultado: creadaLocal ? "OK_LOCAL" : "OK",
      detalle,
    });
    guardarEstado(st);
    return {
      ok: true,
      resultado: creadaLocal ? "OK_LOCAL" : "OK",
      sonido: "ok",
      mensaje: creadaLocal
        ? `✅ Salida registrada (${guia.tracking_number}). Aún no estaba en 99 Envíos: se enlazará al sincronizar.`
        : `✅ Salida registrada: ${guia.tracking_number} · ${guia.recipient_name} (${guia.carrier_name})`,
      guia,
    };
  }

  // MODO DEVOLUCION
  if (guia.devolucion_recibida_at) {
    agregarEvento(st, {
      tipo: "DEVOLUCION",
      tracking: guia.tracking_number,
      resultado: "DUPLICADO",
      detalle: "Devolución ya recibida anteriormente",
    });
    guardarEstado(st);
    return {
      ok: true,
      resultado: "DUPLICADO",
      sonido: "warn",
      mensaje: `⚠️ Devolución ${guia.tracking_number} ya había sido ingresada a bodega.`,
      guia,
    };
  }

  guia.devolucion_recibida_at = nowIso;
  guia.devolucion_estado = ["OK", "INCOMPLETO", "DANADO"].includes(String(devEstado).toUpperCase())
    ? String(devEstado).toUpperCase()
    : "OK";
  if (nota) guia.devolucion_nota = String(nota).slice(0, 250);

  let alerta = null;
  if (guia.status === "ENTREGADO") {
    alerta = "⚠️ OJO: en 99 Envíos esta guía aparece como ENTREGADO. Revisa si fue error de etiqueta.";
  } else if (creadaLocal) {
    alerta = "Guía aún no estaba en 99 Envíos: quedó guardada y se cruzará al sincronizar.";
  }

  agregarEvento(st, {
    tipo: "DEVOLUCION",
    tracking: guia.tracking_number,
    resultado: alerta ? "OK_ALERTA" : "OK",
    detalle: `${guia.devolucion_estado}${guia.recipient_name ? " · " + guia.recipient_name : ""}`,
  });
  guardarEstado(st);

  return {
    ok: true,
    resultado: alerta ? "OK_ALERTA" : "OK",
    sonido: alerta ? "warn" : "ok",
    mensaje: alerta
      ? `✅ Devolución ingresada (${guia.tracking_number}). ${alerta}`
      : `✅ Devolución recibida en bodega: ${guia.tracking_number} · ${guia.recipient_name || "Sin nombre"} (${guia.carrier_name})`,
    alerta,
    guia,
  };
}

/** Acciones manuales sobre una guía: deshacer escaneo, marcar reclamado, editar nota. */
function actualizarGuia({ tracking, accion, nota = "", estado: devEstado }) {
  const limpio = normalizarCodigo(tracking);
  const st = leerEstado();
  const guia = st.guias[limpio];
  if (!guia) {
    return { ok: false, mensaje: `Guía ${limpio} no encontrada.` };
  }

  const nowIso = new Date().toISOString();
  switch (accion) {
    case "deshacer_salida":
      guia.salida_at = null;
      guia.salida_nota = "";
      agregarEvento(st, { tipo: "DESHACER", tracking: limpio, resultado: "OK", detalle: "Salida revertida" });
      break;
    case "deshacer_devolucion":
      guia.devolucion_recibida_at = null;
      guia.devolucion_estado = "";
      guia.devolucion_nota = "";
      agregarEvento(st, { tipo: "DESHACER", tracking: limpio, resultado: "OK", detalle: "Devolución revertida" });
      break;
    case "marcar_reclamado":
      guia.reclamado_at = nowIso;
      if (nota) guia.reclamado_nota = String(nota).slice(0, 250);
      agregarEvento(st, { tipo: "RECLAMO", tracking: limpio, resultado: "OK", detalle: "Marcada como reclamada a soporte" });
      break;
    case "desmarcar_reclamado":
      guia.reclamado_at = null;
      guia.reclamado_nota = "";
      break;
    case "marcar_gestion_99":
      guia.gestion_99_at = nowIso;
      guia.gestion_99_tipo = String(devEstado || "SOLICITUD_DEVOLUCION").slice(0, 40);
      guia.gestion_99_nota = String(nota || "").slice(0, 250);
      agregarEvento(st, {
        tipo: "GESTION_99",
        tracking: limpio,
        resultado: "OK",
        detalle: `Gestionada en Autogestión 99 (${guia.gestion_99_tipo})`,
      });
      break;
    case "desmarcar_gestion_99":
      guia.gestion_99_at = null;
      guia.gestion_99_tipo = "";
      guia.gestion_99_nota = "";
      break;
    case "actualizar_devolucion":
      if (devEstado && ["OK", "INCOMPLETO", "DANADO"].includes(String(devEstado).toUpperCase())) {
        guia.devolucion_estado = String(devEstado).toUpperCase();
      }
      guia.devolucion_nota = String(nota || "").slice(0, 250);
      break;
    default:
      return { ok: false, mensaje: `Acción no reconocida: ${accion}` };
  }

  guardarEstado(st);
  return { ok: true, guia };
}

/**
 * Carga el último movimiento real de cada guía (fecha del último evento del tracking v2 de
 * 99 Envíos, que la API B2B no trae). items: [{ tracking, ultimo_movimiento_at, descripcion }]
 */
function registrarMovimientos(items) {
  const st = leerEstado();
  let actualizadas = 0;
  let noEncontradas = 0;
  for (const it of Array.isArray(items) ? items : []) {
    const limpio = normalizarCodigo(it && it.tracking);
    const fecha = it && it.ultimo_movimiento_at;
    if (!limpio || !fecha || !Number.isFinite(new Date(fecha).getTime())) continue;
    const g = st.guias[limpio];
    if (!g) {
      noEncontradas++;
      continue;
    }
    g.ultimo_movimiento_at = new Date(fecha).toISOString();
    g.ultimo_movimiento_desc = String((it && it.descripcion) || "").slice(0, 80);
    actualizadas++;
  }
  if (actualizadas) guardarEstado(st);
  return { ok: true, actualizadas, no_encontradas: noEncontradas };
}

/** Fecha desde la que la guía no se mueve: último evento conocido, cambio de estado o creación. */
function fechaQuieta(g) {
  return g.ultimo_movimiento_at || g.estado_cambio_at || g.created_at || null;
}

function diasDesde(isoDate, ahoraMs = Date.now()) {
  if (!isoDate) return 0;
  const t = new Date(isoDate).getTime();
  if (!Number.isFinite(t)) return 0;
  return Math.max(0, Math.floor((ahoraMs - t) / 86400000));
}

function formatoPesos(n) {
  return "$" + Math.round(Number(n) || 0).toLocaleString("es-CO");
}

/** Genera el mensaje listo para copiar y pegar al soporte/WhatsApp de 99 Envíos. */
function generarTextoSoporte(tipo, lista) {
  if (!lista || !lista.length) return "";
  if (tipo === "zombies") {
    const header =
      `Hola equipo de soporte 99 Envíos 👋\n` +
      `Solicito revisión y gestión prioritaria de las siguientes ${lista.length} guías que llevan 14 o más días sin cierre (entregado/devuelto):\n\n`;
    const lineas = lista.map((g, i) => {
      const marcaFisica = g.salida_at ? " [Despachada físicamente ✅]" : "";
      return `${i + 1}. Guía ${g.tracking_number} (${g.carrier_name}) — Estado: ${g.status} · ${g.dias} días · ${g.recipient_city || "N/A"} · COD ${formatoPesos(g.cod_value)}${marcaFisica}`;
    });
    return (
      header +
      lineas.join("\n") +
      `\n\nPor favor confirmar ubicación real, actualización de estado o apertura de indemnización/garantía en caso de extravío. ¡Gracias!`
    );
  }

  // devoluciones sin llegar
  const header =
    `Hola equipo de soporte 99 Envíos 👋\n` +
    `Solicito trazabilidad y entrega (o indemnización por extravío) de las siguientes ${lista.length} guías que figuran como DEVUELTO pero NO han llegado a nuestra bodega:\n\n`;
  const lineas = lista.map(
    (g, i) =>
      `${i + 1}. Guía ${g.tracking_number} (${g.carrier_name}) — Creada: ${(g.created_at || "").slice(0, 10)} (${g.dias} días) · ${g.recipient_city || "N/A"} · Valor ${formatoPesos(g.cod_value)}`
  );
  return (
    header +
    lineas.join("\n") +
    `\n\nAgradecemos nos indiquen número de guía de devolución o fecha exacta de entrega en remitente. ¡Gracias!`
  );
}

/**
 * Construye el resumen completo para el panel: KPIs, categorías, alertas y textos copiables.
 */
function obtenerResumen({
  diasZombie = 14,
  diasDevAlerta = 12,
  ahoraMs = Date.now(),
  incluirHistorico = false,
} = {}) {
  const st = leerEstado();
  const hoy = diaBogota(ahoraMs);
  const fechaCorte = st.fecha_corte || "";
  const universo = Object.values(st.guias);
  const filtradas =
    !incluirHistorico && fechaCorte
      ? universo.filter((g) => {
          // 1. Todo lo que sigue vivo/en tránsito (EN_DISTRIBUCION, CREADO, OFICINA, NOVEDAD, zombies)
          //    SIEMPRE se muestra para poder hacerle seguimiento en vivo.
          if (ESTADOS_ACTIVOS.has(g.status)) return true;
          // 2. Todo lo creado desde la fecha de corte en adelante SIEMPRE se muestra.
          const diaCreada = diaBogota(new Date(g.created_at || 0).getTime());
          if (!diaCreada || diaCreada >= fechaCorte) return true;
          // 3. Si una guía que venía en tránsito cambia a DEVUELTO o ENTREGADO desde la fecha de corte,
          //    aparece inmediatamente para pistolearla o contabilizarla.
          if (g.estado_cambio_at) {
            const diaCambio = diaBogota(new Date(g.estado_cambio_at).getTime());
            if (diaCambio && diaCambio >= fechaCorte) return true;
          }
          // 4. Si se escaneó físicamente con la pistola, siempre aparece.
          if (g.salida_at || g.devolucion_recibida_at) return true;
          // Lo único que se archiva son los DEVUELTO / ENTREGADO viejos ya cerrados antes del corte.
          return false;
        })
      : universo;

  const todas = filtradas.map((g) => ({
    ...g,
    dias: diasDesde(g.created_at, ahoraMs),
    dias_quieta: diasDesde(fechaQuieta(g), ahoraMs),
  }));

  // Ordenar por fecha de creación más reciente primero por defecto
  todas.sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));

  const devoluciones_sin_llegar = [];
  const devoluciones_recibidas = [];
  const zombies = [];
  const entregados = [];
  const en_transito = [];
  const oficina = [];
  const quietas = [];
  const en_gestion_99 = [];
  let cod_quietas = 0;

  let salidas_hoy = 0;
  let devoluciones_hoy = 0;
  let cod_entregado = 0;
  let cod_transito = 0;
  let cod_dev_sin_llegar = 0;
  let cod_dev_recibidas = 0;
  let cod_zombies = 0;

  for (const g of todas) {
    if (g.salida_at && diaBogota(new Date(g.salida_at).getTime()) === hoy) salidas_hoy++;
    if (g.devolucion_recibida_at && diaBogota(new Date(g.devolucion_recibida_at).getTime()) === hoy) {
      devoluciones_hoy++;
    }

    if (g.devolucion_recibida_at) {
      devoluciones_recibidas.push(g);
      cod_dev_recibidas += Number(g.cod_value || 0);
    }

    if (g.status === "ENTREGADO") {
      entregados.push(g);
      cod_entregado += Number(g.cod_value || 0);
    } else if (g.status === "DEVUELTO") {
      if (!g.devolucion_recibida_at) {
        const item = { ...g, urgente: g.dias >= diasDevAlerta };
        devoluciones_sin_llegar.push(item);
        cod_dev_sin_llegar += Number(g.cod_value || 0);
      }
    } else if (ESTADOS_ACTIVOS.has(g.status)) {
      if (g.status === "RECLAME_OFICINA") oficina.push(g);
      const umbral = UMBRALES_QUIETA[g.status];
      const gestionReciente =
        g.gestion_99_at && diasDesde(g.gestion_99_at, ahoraMs) < DIAS_REVISAR_GESTION;
      if (gestionReciente) {
        en_gestion_99.push(g);
      } else if (umbral != null && g.dias_quieta >= umbral) {
        quietas.push({ ...g, accion_sugerida: ACCION_QUIETA[g.status] || "Revisar" });
        cod_quietas += Number(g.cod_value || 0);
      }
      if (g.dias >= diasZombie) {
        zombies.push(g);
        cod_zombies += Number(g.cod_value || 0);
      } else {
        en_transito.push(g);
      }
      cod_transito += Number(g.cod_value || 0);
    }
  }

  // En alertas críticas, ordenar de MÁS VIEJA a más nueva (lo más urgente arriba)
  zombies.sort((a, b) => b.dias - a.dias);
  quietas.sort((a, b) => b.dias_quieta - a.dias_quieta);
  devoluciones_sin_llegar.sort((a, b) => b.dias - a.dias);
  devoluciones_recibidas.sort((a, b) =>
    String(b.devolucion_recibida_at || "").localeCompare(String(a.devolucion_recibida_at || ""))
  );

  const totalDev = devoluciones_sin_llegar.length + devoluciones_recibidas.length;
  const cerrados = entregados.length + totalDev;
  const tasaDev = cerrados > 0 ? Number(((totalDev / cerrados) * 100).toFixed(1)) : 0;
  const devUrgentes = devoluciones_sin_llegar.filter((g) => g.urgente);

  return {
    configurado: credenciales99().configurado,
    fecha_corte: fechaCorte,
    incluir_historico: Boolean(incluirHistorico),
    total_historico: universo.length,
    ultima_sync: st.ultima_sync,
    kpis: {
      total_guias: todas.length,
      entregados: entregados.length,
      cod_entregado,
      en_transito: en_transito.length + zombies.length,
      cod_transito,
      oficina: oficina.length,
      zombies: zombies.length,
      cod_zombies,
      quietas: quietas.length,
      cod_quietas,
      en_gestion_99: en_gestion_99.length,
      devoluciones_total: totalDev,
      devoluciones_sin_llegar: devoluciones_sin_llegar.length,
      devoluciones_urgentes: devUrgentes.length,
      cod_dev_sin_llegar,
      costo_mercancia_en_riesgo: Math.round(cod_dev_sin_llegar * 0.49),
      devoluciones_recibidas: devoluciones_recibidas.length,
      cod_dev_recibidas,
      tasa_devolucion_pct: tasaDev,
      salidas_hoy,
      devoluciones_hoy,
    },
    umbrales_quieta: UMBRALES_QUIETA,
    listas: {
      quietas,
      en_gestion_99,
      devoluciones_sin_llegar,
      zombies,
      en_transito,
      oficina,
      entregados,
      devoluciones_recibidas,
      todas,
    },
    textos_soporte: {
      zombies: generarTextoSoporte("zombies", zombies),
      devoluciones_urgentes: generarTextoSoporte(
        "devoluciones",
        devUrgentes.length ? devUrgentes : devoluciones_sin_llegar
      ),
    },
    eventos: st.eventos.slice(0, 40),
  };
}

module.exports = {
  normalizarCodigo,
  firmar99,
  credenciales99,
  leerEstado,
  guardarEstado,
  guardarConfig,
  sincronizarCon99Envios,
  registrarEscaneo,
  actualizarGuia,
  registrarMovimientos,
  obtenerResumen,
  UMBRALES_QUIETA,
  generarTextoSoporte,
  buscarGuiaPorCodigo,
};
