// ============================================================================
// 👁️ VIGILANTE: EL CÓDIGO MARCA, OPUS ENTIENDE, EL DUEÑO SE ENTERA — 20-dic
//
// DE DÓNDE SALE: la noche del 19 al 20-dic una vigilancia hecha a mano encontró
// clientes sin total, un pedido confirmado que no se registró y un pedido con
// celular de relleno (3000000000) que casi sale así. El dueño quiere eso
// automático, 24/7, con la inteligencia de Opus y no de un modelo chico.
//
// CÓMO, SIN QUEMAR CRÉDITOS:
//   1. Cada VIGILANTE_MIN (20) minutos, el CÓDIGO revisa gratis los chats con
//      actividad desde la última vuelta y marca los sospechosos (`detectar`).
//   2. Solo esos (máx. VIGILANTE_MAX_CASOS por vuelta) van a Opus, que lee el
//      chat, dice si de verdad hay una venta en riesgo y redacta el rescate.
//   3. Si hay algo importante, le llega UN WhatsApp al dueño con los casos.
//      El vigilante NO le escribe a ningún cliente: eso lo decide el dueño.
//
// Horario: VIGILANTE_HORAS (por defecto 5-23, hora Colombia). Lo de la noche se
// revisa en la primera vuelta de la mañana. Se apaga con VIGILANTE_ACTIVO=0.
// Lo último que encontró: /vigilante?token=…
// ============================================================================
const fs = require("fs");
const path = require("path");
const api = require("./claude-api");

const MODELO = process.env.VIGILANTE_MODELO || "claude-opus-5-5";

// Frases que el bot solo dice cuando algo salió mal (las mismas que buscaba la
// vigilancia a mano). Si el bot las dice, el cliente probablemente se quedó sin
// su total o sin respuesta clara.
const FRASES_DE_FALLA = [
  /a cu[aá]l de esas ciudades/i,
  /se me enred[oó]/i,
  /d[eé]jame revisarlo bien/i,
  /d[eé]jame confirmarte bien/i,
  /no lo tengo confirmado/i,
  /prefiero confirm[aá]rtelo/i,
  /se me cruz[oó] la se[ñn]al/i,
  /te escribo en unos minutos/i,
];
const CONFIRMA = /\b(s[ií],?\s*confirmo|confirmo\s+(el\s+)?pedido|^\s*confirmo\b)/i;

function activo() {
  return process.env.VIGILANTE_ACTIVO !== "0" && !!process.env.ANTHROPIC_API_KEY;
}
function archivo() {
  return path.join(api.dataDir(), "vigilante.json");
}
function leerEstado() {
  try {
    return JSON.parse(fs.readFileSync(archivo(), "utf8"));
  } catch {
    return { ultimaVuelta: 0, vistos: {}, alertas: [] };
  }
}
function guardarEstado(e) {
  try {
    fs.mkdirSync(api.dataDir(), { recursive: true });
    fs.writeFileSync(archivo(), JSON.stringify(e));
  } catch (err) {
    console.error("👁️ No pude guardar el estado del vigilante:", err.message);
  }
}

function horaBogota(ms = Date.now()) {
  return new Date(ms - 5 * 3600 * 1000).getUTCHours();
}
function enHorario(ms = Date.now()) {
  const [a, b] = String(process.env.VIGILANTE_HORAS || "5-23").split("-").map(Number);
  const h = horaBogota(ms);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return true;
  return a <= b ? h >= a && h <= b : h >= a || h <= b;
}

function celularDeRelleno(c) {
  const d = String(c || "").replace(/\D/g, "").replace(/^57(?=3\d{9}$)/, "");
  return !/^3\d{9}$/.test(d) || /^3(0)\1{8}$/.test(d) || /^(\d)\1{9}$/.test(d);
}

/**
 * Marca los chats sospechosos. Función pura: no llama a nadie.
 *
 * @param {object} convs    { tel: {messages:[{role,content,at,por}], paused} }
 * @param {Array}  pedidos  pedidos NO anulados [{fecha, telefono_chat, celular, ...}]
 * @param {number} desde    ms: solo se mira lo ocurrido después
 * @param {number} ahora    ms
 * @returns {Array<{tel, motivos:string[], clave:string}>}
 */
function detectar(convs, pedidos, desde, ahora = Date.now()) {
  const casos = new Map();
  const marcar = (tel, motivo, at) => {
    const c = casos.get(tel) || { tel, motivos: [], claves: [] };
    if (!c.motivos.includes(motivo)) c.motivos.push(motivo);
    c.claves.push(`${tel}|${motivo}|${at || 0}`);
    casos.set(tel, c);
  };
  const pedidosDe = (tel) => pedidos.filter((o) => String(o.telefono_chat || "") === String(tel));

  for (const [tel, conv] of Object.entries(convs || {})) {
    if (!conv || String(tel).startsWith("prueba-")) continue;
    const msgs = (conv.messages || []).filter((m) => m && m.at);
    if (!msgs.length) continue;
    const ultimo = msgs[msgs.length - 1];
    if (ultimo.at < desde - 30 * 60000) continue; // sin actividad reciente

    for (const m of msgs) {
      if (m.at < desde) continue;
      if (m.role === "assistant" && m.por !== "humano" && FRASES_DE_FALLA.some((re) => re.test(String(m.content || "")))) {
        marcar(tel, "frase_de_falla", m.at);
      }
      if (m.role === "user" && CONFIRMA.test(String(m.content || ""))) {
        const hay = pedidosDe(tel).some((o) => Date.parse(o.fecha || 0) > m.at - 72 * 3600000);
        // Se le da 5 min al bot para guardarlo antes de llamarlo "sin registrar".
        if (!hay && ahora - m.at > 5 * 60000) marcar(tel, "confirmo_sin_pedido", m.at);
      }
    }

    if (ultimo.role === "user") {
      const espera = ahora - ultimo.at;
      if (!conv.paused && espera > 8 * 60000 && espera < 12 * 3600000) marcar(tel, "cliente_sin_respuesta", ultimo.at);
      if (conv.paused && espera > 45 * 60000 && espera < 12 * 3600000) marcar(tel, "pausado_sin_atender", ultimo.at);
    }
  }

  // Pedidos recientes con celular de relleno o repetidos.
  const recientes = pedidos.filter((o) => Date.parse(o.fecha || 0) >= desde - 30 * 60000);
  for (const o of recientes) {
    const at = Date.parse(o.fecha || 0);
    if (celularDeRelleno(o.celular)) marcar(o.telefono_chat, "pedido_sin_celular_valido", at);
    const gemelos = pedidos.filter(
      (x) =>
        x !== o &&
        Math.abs(Date.parse(x.fecha || 0) - at) < 24 * 3600000 &&
        ((x.telefono_chat && x.telefono_chat === o.telefono_chat) ||
          (!celularDeRelleno(o.celular) && String(x.celular || "") === String(o.celular || "")))
    );
    if (gemelos.length) marcar(o.telefono_chat, "pedido_repetido", at);
  }

  // 20-dic: pedidos que siguen en REVISAR (falta dirección, no dijo un "sí" claro,
  // datos que no coinciden…). Se le dan 20 min al bot para pedir el dato; si sigue
  // frenado, se avisa una vez por pedido. El pago anticipado sin verificar solo no
  // cuenta: eso es mirar el banco, y lo ve el dueño.
  const { motivosDeRevision } = require("./store");
  for (const o of pedidos) {
    const at = Date.parse(o.fecha || 0);
    if (!at || o.anulado || o.guia || at < desde - 30 * 60000 || ahora - at < 20 * 60000) continue;
    const claves = motivosDeRevision(o).map((m) => m.clave);
    if (claves.some((c) => c !== "pago_anticipado_sin_verificar")) marcar(o.telefono_chat, "pedido_en_revision", at);
  }
  return [...casos.values()].map((c) => ({ tel: c.tel, motivos: c.motivos, clave: c.claves.sort().join(";") }));
}

const SISTEMA = `Eres el jefe de ventas de BikerPro (impermeables, intercomunicadores V10 2X y Q58 Max, radios Baofeng; venta por WhatsApp en Colombia, casi todo contraentrega).
El código marcó este chat como sospechoso. Lee la conversación y los pedidos registrados y decide si hay una VENTA EN RIESGO o un PEDIDO MAL REGISTRADO que el dueño deba atender YA.

No es importante: cliente que solo pregunta y se va, cliente que ya fue bien atendido, garantías/cambios/devoluciones (esas las ve el dueño por otro lado: márcalas importante=false salvo que haya un pedido mal registrado).
Sí es importante: el cliente quedó sin el total o sin respuesta y estaba interesado; confirmó y el pedido no quedó; pedido con celular inválido o repetido; pedido que sigue en revisión (falta la dirección, no dijo un "sí" claro, datos que no coinciden) aunque el cliente ya haya mandado el dato o nadie se lo haya pedido; el bot dijo algo falso o confuso que puede tumbar la venta.

En "mensaje_para_cliente" NO prometas características, funciones, garantías, precios ni tiempos de entrega que no aparezcan en la conversación o en los pedidos de arriba (por ejemplo: control por voz, Siri/Google, resistencia al agua, compatibilidad con otras marcas). Si el cliente preguntó algo que no sabes, el mensaje dice que se lo confirmamos, sin inventar la respuesta.

Responde SOLO un JSON:
{"importante":true|false,"que_paso":"una o dos frases claras","que_hacer":"acción concreta para el dueño","mensaje_para_cliente":"texto listo para mandarle al cliente (corto, tono cercano colombiano), o vacío si no aplica"}`;

function transcripcion(conv) {
  return (conv.messages || [])
    .slice(-18)
    .map((m) => {
      const hora = m.at ? new Date(m.at - 5 * 3600000).toISOString().slice(5, 16).replace("T", " ") : "";
      const quien = m.role === "user" ? "CLIENTE" : m.por === "humano" ? "DUEÑO" : "BOT";
      return `[${hora}] ${quien}: ${String(m.content || "").slice(0, 900)}`;
    })
    .join("\n");
}

async function analizar(caso, conv, pedidos) {
  const suyos = pedidos
    .filter((o) => String(o.telefono_chat || "") === String(caso.tel) || (caso.celular && o.celular === caso.celular))
    .slice(0, 5)
    .map((o) => ({
      fecha: o.fecha, ciudad: o.ciudad, direccion: o.direccion, producto: o.producto, unidades: o.unidades,
      total: o.total, celular: o.celular, pago: o.pago,
      en_revision_porque: require("./store").textoDeRevision(o) || "",
    }));
  const r = await api.pedir({
    etiqueta: "vigilante",
    modelo: MODELO,
    effort: "medium",
    sistema: SISTEMA,
    mensajes: [
      {
        role: "user",
        content:
          `MOTIVOS QUE MARCÓ EL CÓDIGO: ${caso.motivos.join(", ")}\n` +
          `CHAT EN PAUSA (lo atiende un humano): ${conv && conv.paused ? "sí" : "no"}\n` +
          `PEDIDOS REGISTRADOS DE ESTE CHAT (últimos 5): ${JSON.stringify(suyos)}\n\n` +
          `CONVERSACIÓN:\n${conv ? transcripcion(conv) : "(no encontré el chat)"}`,
      },
    ],
    maxTokens: 3000,
  });
  return r ? { ...(api.jsonDe(r.texto) || {}), costo: r.costo } : null;
}

const NOMBRES = {
  frase_de_falla: "el bot dijo una frase de falla",
  confirmo_sin_pedido: "confirmó y no hay pedido",
  cliente_sin_respuesta: "cliente sin respuesta",
  pausado_sin_atender: "chat en pausa sin atender",
  pedido_sin_celular_valido: "pedido sin celular válido",
  pedido_repetido: "pedido repetido",
  pedido_en_revision: "pedido frenado en revisión",
};

function armarAviso(hallazgos) {
  const partes = hallazgos.map((h, i) => {
    const lineas = [
      `*${i + 1}. ${h.tel}* — ${h.motivos.map((m) => NOMBRES[m] || m).join(", ")}`,
      `Qué pasó: ${h.que_paso}`,
      `Qué hacer: ${h.que_hacer}`,
    ];
    if (h.mensaje_para_cliente) lineas.push(`Mensaje sugerido: "${h.mensaje_para_cliente}"`);
    return lineas.join("\n");
  });
  return `👁️ *Vigilante BikerPro* — ${hallazgos.length} caso(s) para atender:\n\n${partes.join("\n\n")}`;
}

/**
 * Una vuelta del vigilante.
 * @param {object} dep  { store, sendText, owner, ahora? }
 */
async function vuelta(dep) {
  const ahora = dep.ahora || Date.now();
  const estado = leerEstado();
  const desde = estado.ultimaVuelta ? Math.max(estado.ultimaVuelta, ahora - 8 * 3600000) : ahora - 2 * 3600000;
  const convs = dep.store.todasLasConversaciones();
  const pedidos = dep.store.todosLosPedidos();
  const casos = detectar(convs, pedidos, desde, ahora).filter((c) => !estado.vistos[c.clave]);
  const max = Number(process.env.VIGILANTE_MAX_CASOS) || 8;
  const hallazgos = [];
  let analizados = 0;
  for (const caso of casos.slice(0, max)) {
    if (!api.hayPresupuesto("vigilante")) break;
    const v = await analizar(caso, convs[caso.tel], pedidos);
    analizados++;
    // Si Claude falló (null), el caso NO se da por visto: se reintenta en la próxima vuelta.
    if (!v) continue;
    estado.vistos[caso.clave] = ahora;
    if (v && v.importante) {
      hallazgos.push({ tel: caso.tel, motivos: caso.motivos, que_paso: v.que_paso || "", que_hacer: v.que_hacer || "", mensaje_para_cliente: v.mensaje_para_cliente || "", at: ahora });
    }
  }
  // Los vistos se olvidan a los 3 días para que el archivo no crezca.
  for (const [k, t] of Object.entries(estado.vistos)) if (ahora - t > 3 * 86400000) delete estado.vistos[k];
  estado.ultimaVuelta = ahora;
  estado.alertas = [...hallazgos, ...(estado.alertas || [])].slice(0, 60);
  guardarEstado(estado);

  if (hallazgos.length && dep.sendText && dep.owner) {
    const texto = armarAviso(hallazgos);
    // WhatsApp corta en 4096 caracteres.
    for (let i = 0; i < texto.length; i += 3900) {
      try {
        await dep.sendText(dep.owner, texto.slice(i, i + 3900));
      } catch (e) {
        console.error("👁️ No pude avisarle al dueño:", e.message);
      }
    }
  }
  console.log(`👁️ Vigilante: ${casos.length} marcados, ${analizados} revisados por Opus, ${hallazgos.length} avisados.`);
  return { marcados: casos.length, analizados, hallazgos };
}

let reloj = null;
let corriendo = false;
function iniciar(dep) {
  if (reloj) return;
  const min = Number(process.env.VIGILANTE_MIN) || 20;
  reloj = setInterval(() => {
    if (!activo() || !enHorario() || corriendo) return;
    corriendo = true;
    vuelta(dep)
      .catch((e) => console.error("👁️ Vigilante falló:", e.message))
      .finally(() => {
        corriendo = false;
      });
  }, min * 60000);
  if (reloj.unref) reloj.unref();
}

function ultimasAlertas() {
  const e = leerEstado();
  return { ultimaVuelta: e.ultimaVuelta ? new Date(e.ultimaVuelta).toISOString() : null, alertas: e.alertas || [] };
}

module.exports = { detectar, vuelta, iniciar, ultimasAlertas, celularDeRelleno, enHorario, activo, armarAviso };
