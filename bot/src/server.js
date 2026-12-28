require("dotenv").config();
const express = require("express");
const { generateReply, callIA } = require("./agent");
const {
  sendText, sendImage, sendVideo, sendCatalog, catalogoActivo,
  sendPdf, sendPdfPorPlantilla, sendTemplate, esBsuid,
} = require("./whatsapp");
// `resolverMedia` decide la URL REAL de cada foto: el archivo puede tener
// cualquier extensión de imagen y la URL tiene que coincidir con la de verdad o
// Meta devuelve 404 y el cliente no recibe nada. Ver media.js.
const { MEDIA, resolver: resolverMedia } = require("./media");
const store = require("./store");
const seguimiento = require("./seguimiento");
const recordatorioEntrega = require("./recordatorio-entrega");
const recordatorioDireccion = require("./recordatorio-direccion");
const rescateCuadro = require("./rescate-cuadro");
const dispararReels = require("./disparar-reels");
const panel = require("./panel");
const panelGuias = require("./panel-guias");
const guias = require("./guias");
const panelNovedades = require("./panel-novedades");
const { numeroDelDueno } = require("./numero-del-dueno");
const panelChat = require("./panel-chat");
const turnos = require("./turnos");
const { avisoParaElDueno: avisoDireccion } = require("./direccion");
const panelAuditoria = require("./panel-auditoria");
const novedades = require("./novedades");
const fletes = require("./fletes");
const extraer = require("./extraer");
const excel = require("./excel");
const rechazo = require("./rechazo");
const plantillas = require("./plantillas");
const audio = require("./audio");
const comprobante = require("./comprobante");
const datosDePago = require("./datos-de-pago");
const pagoQr = require("./pago-qr");
const resumen = require("./resumen");
const saldoIA = require("./saldo-ia");
const metaCapi = require("./meta-capi");
const tiktokAds = require("./tiktok-ads");
const tiktokPuente = require("./tiktok-puente");
const tiktokEventos = require("./tiktok-eventos");
const radar99 = require("./radar-99envios");
const panelRadar = require("./panel-radar");
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// 🔴 Normalizar un destinatario SIN romper a los clientes con username.
// Los formularios del panel hacían `.replace(/\D/g,"")` para limpiar el
// teléfono. Con un BSUID ("CO.1098944123092301") eso deja "1098944123092301":
// un número inventado. El dueño le daría enviar y el mensaje se iría al vacío,
// o peor, a un tercero. Un BSUID se deja tal cual.
const idDestino = (v) => {
  const s = String(v == null ? "" : v).trim();
  return esBsuid(s) ? s : s.replace(/\D/g, "");
};

const app = express();
app.use(express.json());
// Para los formularios del panel (responder a mano, pausar el bot)
app.use(express.urlencoded({ extended: true }));

// ============================================================================
// 🔐 DOS SECRETOS DISTINTOS, Y POR QUÉ NO PUEDEN SER EL MISMO
//
//   WHATSAPP_VERIFY_TOKEN -> lo usa SOLO Meta, para verificar el webhook.
//   PANEL_TOKEN           -> la CONTRASEÑA del panel y de todo lo que escribe.
//
// Antes era UN SOLO valor para las dos cosas, y eso tuvo una consecuencia real:
// terminó escrito en 5 archivos del repo, que es PÚBLICO. Con ese valor,
// cualquiera en internet podía abrir /panel (nombres, direcciones y teléfonos
// de TODOS los clientes), bajarse /pedidos.csv, y sobre todo usar /responder
// para escribirle a un cliente HACIÉNDOSE PASAR por BikerPro.
//
// Separarlos importa por algo concreto: la contraseña del panel hay que poder
// cambiarla en cualquier momento, mientras que el token del webhook está
// alineado con la configuración de Meta y si se desalinea DEJA DE ENTRAR el
// 100% de los mensajes. Con un valor compartido, rotar lo barato obligaba a
// tocar lo caro.
//
// ⚠️ Y cambiar el valor no alcanzaba por sí solo: el viejo ya quedó en el
// historial de Git, que es público para siempre. Por eso el secreto nuevo
// vive SOLO como variable de entorno en Render, y nunca en el repo.
// ============================================================================
const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || "bikerpro_verify_123";

// Si PANEL_TOKEN todavía no está puesto, se cae a VERIFY_TOKEN a propósito: es
// preferible avisar a gritos que dejar al dueño AFUERA de su propio panel en
// media jornada, porque es la pantalla con la que despacha.
const PANEL_TOKEN = process.env.PANEL_TOKEN || VERIFY_TOKEN;

// Valores que ya se publicaron en el repo: dejaron de ser secretos el día que
// se subieron. Si el panel está usando uno de estos, está abierto a internet.
const SECRETOS_QUEMADOS = new Set(["bikerpro_verify_123", "bikerpro_verify_2026"]);

if (SECRETOS_QUEMADOS.has(PANEL_TOKEN)) {
  console.warn(
    "\n🔴🔴 EL PANEL ESTÁ ABIERTO A INTERNET 🔴🔴\n" +
      "   La contraseña del panel es un valor que YA ESTÁ PUBLICADO en el repo.\n" +
      "   Cualquiera puede abrir /panel y ver los datos de todos los clientes,\n" +
      "   y usar /responder para escribirles como si fuera BikerPro.\n" +
      "   ARREGLO (2 minutos): en Render → Environment → agregar PANEL_TOKEN\n" +
      "   con un valor nuevo y largo. No hay que tocar nada de Meta.\n"
  );
} else if (!process.env.PANEL_TOKEN) {
  console.warn(
    "⚠️  PANEL_TOKEN no está definido: el panel está usando WHATSAPP_VERIFY_TOKEN.\n" +
      "   Conviene separarlos para poder cambiar la clave del panel sin tocar Meta."
  );
}

// 📱 El número del dueño se normaliza SIEMPRE: ver numero-del-dueno.js. Escrito
// sin el 57 (como lo escribiría cualquiera desde el celular) Meta no entrega
// nada, y los avisos se perderían en silencio.
const OWNER = numeroDelDueno(process.env.OWNER_WHATSAPP);

// ============================================================================
// 📮 A DÓNDE VAN LOS AVISOS ≠ QUÉ TELÉFONO VA IMPRESO EN LA ETIQUETA — 30-sep
//
// Estas dos cosas eran la MISMA variable, y no tienen por qué ser el mismo
// número. El dueño movió sus avisos al celular personal; las guías se siguen
// imprimiendo con el número de BikerPro como remitente.
//
// 🔑 SI NO SE SEPARAN, SE ENSUCIA EL PAREO DE GUÍAS. El teléfono del remitente se
// usa para NO confundirlo con el del cliente al leer la etiqueta. Con OWNER
// apuntando a otro número, el de BikerPro deja de reconocerse y entra como si
// fuera un teléfono del destinatario. Un teléfono vale 50 puntos en el pareo:
// ese es el terreno del "mejor coincidencia 45 de 50".
//
// Acepta varios separados por coma, y por defecto usa OWNER para no cambiarle
// nada a quien no toque esta variable.
// ============================================================================
const TELEFONO_REMITENTE = process.env.TELEFONO_REMITENTE || OWNER;
const WABA_ID = process.env.WHATSAPP_WABA_ID || "2213159576112051";
const WA_TOKEN = process.env.WHATSAPP_TOKEN;

// Suscribe la cuenta de WhatsApp (WABA) a esta app para que Meta entregue
// los mensajes entrantes al webhook. Es idempotente: repetirlo no causa daño.
async function subscribeWaba() {
  if (!WA_TOKEN || !WABA_ID) {
    console.log("subscribeWaba: falta WHATSAPP_TOKEN o WHATSAPP_WABA_ID");
    return;
  }
  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${WABA_ID}/subscribed_apps`, {
      method: "POST",
      headers: { Authorization: `Bearer ${WA_TOKEN}` }
    });
    const body = await res.text();
    console.log(`subscribeWaba (${res.status}): ${body}`);
  } catch (e) {
    console.error("subscribeWaba error:", e.message);
  }
}

// ============================================================================
// GET /panel?token=...  — las conversaciones y los pedidos, en una página
//
// El dueño preguntó dónde ve los mensajes que van a entrar. No había dónde:
// /eventos es JSON técnico y se borra en cada despliegue. Esto muestra las
// conversaciones completas, los pedidos cerrados y quién está esperando a un
// humano, con un enlace directo a WhatsApp para responder.
// ============================================================================
app.get("/panel", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res
      .status(403)
      .send("<h3>Falta el token.</h3><p>Usá /panel?token=TU_PANEL_TOKEN</p>");
  }
  try {
    // Resultado de una respuesta manual, si viene de vuelta del redirect
    let aviso = "";
    if (req.query.r === "ok") {
      aviso = `<div class="res ok">✅ Mensaje enviado como BikerPro. El bot quedó silenciado en ese chat: cuando termines, devolvéselo con el botón.</div>`;
    } else if (req.query.r) {
      aviso = `<div class="res mal">🔴 No se pudo enviar: ${esc(req.query.r)}</div>`;
    }
    res.set("Content-Type", "text/html; charset=utf-8").send(panel.render(aviso, { todos: req.query.todos === "1" }));
  } catch (e) {
    res.status(500).send("Error armando el panel: " + esc(e.message));
  }
});

// ============================================================================
// GET /cierre?token=...[&enviar=1][&dia=YYYY-MM-DD][&to=57...]
//
// El resumen de ventas del día. Con `enviar=1` lo manda por WhatsApp.
//
// 🔴 LÍMITE DE META, YA COMPROBADO: un mensaje que INICIA el negocio solo se
// entrega si hay una ventana de 24h abierta (o con plantilla aprobada). Hoy se
// probó: Meta aceptó un mensaje al dueño (ok:true con wamid) y NUNCA se entregó.
//   → Si el dueño le escribió algo al bot ese día, la ventana está abierta y el
//     cierre llega perfecto.
//   → Si no, Meta lo acepta y lo descarta. Por eso la respuesta SIEMPRE incluye
//     el texto completo: aunque el envío falle, el cierre se lee acá y el
//     GitHub Action lo deja en su registro.
// ============================================================================
app.get("/cierre", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);

  const dia = (req.query.dia || "").match(/^\d{4}-\d{2}-\d{2}$/)
    ? req.query.dia
    : resumen.hoyBogota();

  let datos, texto;
  try {
    datos = resumen.delDia(dia);
    texto = resumen.textoCierre(dia);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }

  const out = { dia, resumen: { ...datos, detalle: undefined }, texto };

  if (req.query.enviar === "1") {
    const to = (req.query.to || OWNER || "").toString().replace(/\D/g, "");
    if (!to) {
      out.envio = { ok: false, motivo: "no hay número destino (falta OWNER_WHATSAPP o ?to=)" };
    } else {
      // ======================================================================
      // 🔴 EL CIERRE ES UN MENSAJE QUE INICIA EL NEGOCIO, Y ESO TIENE REGLA.
      //
      // Si el dueño no le escribió al bot en las últimas 24h, su propia ventana
      // está cerrada y el texto libre NO le llega. Ya se comprobó el 21-sep:
      // Meta lo aceptó (ok:true, con id) y nunca lo entregó — el peor caso,
      // porque desde afuera parece que salió bien.
      //
      // Con la ventana cerrada va por la plantilla `cierre_del_dia`, que lleva
      // el resumen en su única variable. El detalle completo queda en el panel.
      // ======================================================================
      const convDueno = store.getConv(to);
      const ultimoDueno = (convDueno && convDueno.ultimoDelCliente) || 0;
      const ventanaAbierta = ultimoDueno > 0 && Date.now() - ultimoDueno < 24 * 60 * 60 * 1000;

      const resumenCorto =
        `${datos.pedidos} pedido${datos.pedidos === 1 ? "" : "s"}` +
        `, ${datos.unidades} unidad${datos.unidades === 1 ? "" : "es"}` +
        `, ${resumen.fmtCOP(datos.ingresos)}`;

      const r = ventanaAbierta
        ? await sendText(to, texto)
        : await sendTemplate(to, PLANTILLA_CIERRE, PLANTILLA_IDIOMA, [
            { type: "body", parameters: [{ type: "text", text: resumenCorto }] },
          ]);

      out.envio = {
        ok: r.ok,
        para: `+${to}`,
        http: r.status,
        porPlantilla: !ventanaAbierta,
        detalle: r.ok
          ? `entregado a Meta (id ${r.messageId})`
          : JSON.stringify(r.body?.error || r.body).slice(0, 220),
        nota: r.ok
          ? ventanaAbierta
            ? "Meta lo aceptó y tu ventana estaba abierta, así que te llega completo."
            : `Tu ventana estaba cerrada, así que salió por la plantilla ${PLANTILLA_CIERRE} con el resumen "${resumenCorto}". El detalle completo está en el panel.`
          : "No se pudo enviar. El texto completo está igual en este mismo resultado.",
      };
      anotarEvento({ tipo: "cierre-enviado", para: to, ok: r.ok, pedidos: datos.pedidos });
    }
  }

  res.json(out);
});

// ============================================================================
// GET /limpiar-duplicados?token=...[&aplicar=1]
//
// Los pedidos duplicados que YA quedaron guardados antes del candado. Sin
// `aplicar=1` solo muestra qué haría (para poder revisarlo antes de borrar).
// Se queda con el PRIMER registro de cada cliente, que es el original.
// ============================================================================
app.get("/limpiar-duplicados", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);

  const todos = store.todosLosPedidos().slice().reverse(); // del más viejo al más nuevo
  const vistos = new Map();
  const conservar = [];
  const descartar = [];

  for (const o of todos) {
    const tel = String(o.celular || o.telefono_chat || "").replace(/\D/g, "");
    const clave = `${tel}|${o.total}|${o.talla || ""}`;
    if (vistos.has(clave)) {
      descartar.push(o);
    } else {
      vistos.set(clave, true);
      conservar.push(o);
    }
  }

  const resumen = {
    registros: todos.length,
    clientesReales: conservar.length,
    duplicados: descartar.length,
    recaudoReal: conservar.reduce((s, o) => s + Number(o.total || 0), 0),
    recaudoConDuplicados: todos.reduce((s, o) => s + Number(o.total || 0), 0),
    aDespachar: conservar.map((o) => ({
      nombre: o.nombre,
      celular: o.celular || o.telefono_chat,
      ciudad: o.ciudad,
      talla: o.talla,
      color: o.color,
      total: o.total,
      pago: o.pago,
    })),
    duplicadosDetalle: descartar.map((o) => ({ nombre: o.nombre, celular: o.celular, fecha: o.fecha, total: o.total })),
  };

  if (req.query.aplicar === "1") {
    const ok = store.reemplazarPedidos(conservar);
    resumen.aplicado = ok;
    resumen.nota = ok
      ? `🟢 Listo: quedaron ${conservar.length} pedidos y se eliminaron ${descartar.length} duplicados.`
      : "🔴 No se pudo escribir el archivo. Nada se borró.";
  } else {
    resumen.nota =
      "Esto es solo una PREVISUALIZACIÓN, no se borró nada. " +
      "Para aplicarlo agregá &aplicar=1 a la URL.";
  }

  res.json(resumen);
});

// ============================================================================
// ENVIAR LAS GUÍAS DE LA TRANSPORTADORA  —  GET /guias · POST /guias/revisar
//                                          POST /guias/enviar
//
// El dueño sube el PDF con todas las etiquetas y cada cliente recibe LA SUYA.
//
// 🔴 DOS PASOS, Y NO ES BUROCRACIA: la etiqueta lleva dirección y teléfono
// impresos. Mandarle a un cliente la guía de otro le filtra datos personales a
// un desconocido y no se puede deshacer. Primero se muestra el pareo, después
// se envía solo lo aprobado.
// ============================================================================

// El pareo se guarda en memoria entre "revisar" y "enviar" para no obligar a
// subir el PDF dos veces. Es a propósito efímero: son 30 minutos y un reinicio
// de Render solo obliga a subirlo de nuevo, que es el lado seguro del error.
const PLANES_GUIAS = new Map(); // id -> { filas, creado }
// 2 horas. Eran 30 minutos, y con el plan en memoria eso alcanzaba para que un
// despliegue lo borrara en medio del trabajo. Ahora el de novedades vive en
// disco, así que el límite es solo para que un plan viejo no se mande por
// error: si pasaron horas, la ventana de 24h de esos clientes pudo cambiar.
const PLAN_TTL_MS = 2 * 60 * 60 * 1000;

/**
 * Cuántos MB de hojas de PDF están retenidas en los planes en memoria.
 * 🔑 Es el número que explica un reinicio por memoria: cada hoja de un PDF de
 * guías es un PDF entero de una página, y el plan las guarda TODAS.
 */
function mbDeHojasRetenidas() {
  let bytes = 0;
  let hojas = 0;
  for (const p of PLANES_GUIAS.values()) {
    for (const f of p.filas || []) {
      if (f && f.hoja && f.hoja.length) {
        bytes += f.hoja.length;
        hojas++;
      }
    }
  }
  return { mb: Math.round((bytes / 1048576) * 10) / 10, hojas, planes: PLANES_GUIAS.size };
}

// ============================================================================
// ⏳ UN PLAN NO PUEDE VIVIR PARA SIEMPRE — 30-sep (correo de Render)
//
// El TTL de 2 horas se mide desde `creado`, y cuando una guía falla el código
// REFRESCA `creado` para que el dueño pueda reintentar sin subir el PDF de nuevo.
// Eso está bien, pero significa que cada reintento le regala otras 2 horas.
//
// 🔴 Y el barrido solo corría al subir un PDF NUEVO. O sea: un plan con alguna
// guía que falló y que el dueño no terminó de reintentar se quedaba en memoria
// CON TODAS SUS HOJAS hasta el próximo PDF, que puede ser al otro día. Cada hoja
// es un PDF completo de una página.
//
// `nacio` es la fecha real de nacimiento y NO se refresca nunca: pone un techo a
// la vida del plan por más reintentos que haya.
// ============================================================================
const PLAN_VIDA_MAX_MS = 6 * 60 * 60 * 1000; // 6 horas

function limpiarPlanesViejos() {
  const ahora = Date.now();
  let liberadas = 0;
  for (const [id, p] of PLANES_GUIAS) {
    const vencido = ahora - p.creado > PLAN_TTL_MS;
    const demasiadoViejo = ahora - (p.nacio || p.creado) > PLAN_VIDA_MAX_MS;
    if (vencido || demasiadoViejo) {
      liberadas += (p.filas || []).filter((f) => f && f.hoja).length;
      PLANES_GUIAS.delete(id);
    }
  }
  for (const [id, p] of PLANES_NOVEDADES) {
    if (ahora - p.creado > PLAN_TTL_MS) PLANES_NOVEDADES.delete(id);
  }
  // Los guardados en disco también, para que el archivo no crezca sin control.
  store.limpiarPlanesGuardados(PLAN_TTL_MS);
  if (liberadas) console.log(`🧠 Se liberaron ${liberadas} hoja(s) de PDF de planes vencidos.`);
  return liberadas;
}

// 🔑 Y AHORA EL BARRIDO CORRE SOLO. Antes dependía de que el dueño subiera otro
// PDF: si no lo hacía, las hojas se quedaban en memoria indefinidamente. `unref`
// para que este reloj no sea motivo de que el proceso siga vivo.
const RELOJ_PLANES = setInterval(limpiarPlanesViejos, 10 * 60 * 1000);
if (RELOJ_PLANES.unref) RELOJ_PLANES.unref();

// ============================================================================
// 📦 ARCHIVAR LAS CONVERSACIONES VIEJAS — 14-oct
//
// El costo de CADA mensaje que entra es proporcional al tamaño de
// conversations.json, porque pushMsg lo lee y lo reescribe completo. Medido con
// los datos reales (11.000 conversaciones, 32 MB): 290 ms y 164 MB de RSS por
// un solo mensaje, con el techo de heap en 268 MB. De ahí los reinicios.
//
// Esto lo mantiene chico moviendo —NO borrando— las conversaciones sin
// actividad al archivo. Ver el bloque de ARCHIVO_FILE en store.js.
//
// ⏱️ Corre al arrancar (con 20 s de gracia para no competir con el arranque) y
// después una vez por hora. Es una operación pesada: lee y escribe los dos
// archivos, así que NO se hace por mensaje.
// ============================================================================
function archivarViejas() {
  try {
    const r = store.archivarConversacionesViejas();
    if (r.movidas) {
      anotarEvento({ tipo: "conversaciones-archivadas", movidas: r.movidas, activas: r.activas });
    }
  } catch (e) {
    console.error(`🔴 Falló el archivado de conversaciones: ${e.message}`);
  }
}
// 🔴 1-nov: 20 s → 5 min. El primer archivado parte el archivo histórico viejo
// en lotes (una sola vez); que no compita con la avalancha de mensajes que
// llega justo al arrancar después de una caída.
const PRIMER_ARCHIVADO = setTimeout(archivarViejas, 5 * 60 * 1000);
if (PRIMER_ARCHIVADO.unref) PRIMER_ARCHIVADO.unref();
const RELOJ_ARCHIVO = setInterval(archivarViejas, 60 * 60 * 1000);
if (RELOJ_ARCHIVO.unref) RELOJ_ARCHIVO.unref();

// Mismo mecanismo que las guías: el plan vive entre "revisar" y "enviar" para
// no obligar a pegar el texto dos veces, y se muere en 30 minutos.
const PLANES_NOVEDADES = new Map(); // id -> { filas, creado }

// El nombre de la plantilla aprobada para novedades. Mientras no exista, los
// clientes con la ventana cerrada quedan bloqueados en vez de intentar y fallar.
const PLANTILLA_NOVEDAD = process.env.PLANTILLA_NOVEDAD || "";

// 🔴 EL IDIOMA DE LA PLANTILLA NO ES "es", ES "es_CO".
// La primera plantilla se subió en "Spanish (COL)", que en la API es es_CO. Si
// se manda "es", Meta rechaza el envío AUNQUE la plantilla esté aprobada, y el
// error (132001) no dice que el problema sea el idioma. `sendTemplate` tiene
// "es" por defecto, así que acá se pasa explícito y queda configurable por si
// alguna plantilla se sube en otro idioma.
const PLANTILLA_IDIOMA = process.env.PLANTILLA_IDIOMA || "es_CO";

// La plantilla con la que viaja el PDF de la guía cuando la ventana del cliente
// ya se cerró. Es la que el dueño subió el 22-sep, sin variables: el número de
// guía y la transportadora ya van impresos dentro del PDF.
const PLANTILLA_GUIA = process.env.PLANTILLA_GUIA || "guia_de_envio";

// El cierre diario al dueño. Lleva una variable: el resumen corto del día.
const PLANTILLA_CIERRE = process.env.PLANTILLA_CIERRE || "cierre_del_dia";

// ============================================================================
// 📮 NOVEDADES DE ENTREGA
//
// POR QUÉ EXISTE: el dueño veía las novedades en 99 Envíos y le escribía a cada
// cliente A MANO. Es el trabajo manual que más plata sostiene: el archivo madre
// deja dicho que el rechazo bajo (5,0%) NO es suerte, es esa gestión diaria.
// La devolución está en 19% y cuesta $2.464.218/mes; bajar 3 puntos son
// $389.962/mes.
//
// Se pega el texto de la plataforma en vez de subir un archivo porque todavía
// no sabemos si 99 Envíos exporta CSV. El mismo parser lee las dos cosas.
//
// 🔒 REVISAR ANTES DE ENVIAR, igual que las guías: un mensaje a un cliente real
// no se puede deshacer.
// ============================================================================
// ============================================================================
// GET /chat?token=...&id=57300...   (o &q=nombre)
//
// 💬 El chat completo de UN cliente, para leerlo desde el celular.
//
// DE DÓNDE SALE (23-sep): el dueño estaba cargando guías, se topó con un pedido
// que traía solo la ciudad y preguntó *"¿cómo puedo ver el chat de él, para
// verificar si es oficina de Interrapidísimo o qué?"*.
//
// La única forma era pegar un comando de una línea en el Web Shell de Render, y
// falló dos veces porque el shell mastica los emojis y los caracteres de caja.
// El dato ya estaba guardado: solo faltaba una pantalla.
// ============================================================================
app.get("/chat", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res.status(403).send("<h3>Falta el token.</h3><p>Usá /chat?token=TU_PANEL_TOKEN</p>");
  }
  try {
    res.set("Content-Type", "text/html; charset=utf-8").send(
      panelChat.render({
        id: req.query.id ? String(req.query.id) : "",
        q: req.query.q ? String(req.query.q) : "",
        token: PANEL_TOKEN,
        resultado: req.query.r ? String(req.query.r) : "",
        venta: req.query.venta ? String(req.query.venta) : "",
      })
    );
  } catch (e) {
    res.status(500).send("Error armando la pantalla: " + esc(e.message));
  }
});

// ============================================================================
// 📷 GET /media?token=...&id=<mediaId> — VER LA FOTO QUE MANDÓ UN CLIENTE
//
// DE DÓNDE SALE (15-oct), textual del dueño: *"cuando una persona manda una
// foto normalmente dice 'envío una foto' pero yo no la puedo ver... poner un
// botón para que cuando yo necesite ver esa imagen la pueda ver sin necesidad
// de que carguen todas... porque puede que sea un comprobante, puede que sea
// algún dato importante"*.
//
// 🔑 LA FOTO NO SE GUARDA EN NINGÚN LADO, Y ESO ES A PROPÓSITO. Lo único que
// queda en el historial es el `mediaId` —un texto corto— que ya se anota al
// recibir el mensaje. La imagen vive en los servidores de Meta y se trae SOLO
// cuando alguien toca el botón.
//
// Esto importa después del 14-oct: guardar las fotos en conversations.json
// habría repetido exactamente el problema que nos tumbó el servicio nueve veces
// en cuatro horas. Acá no se suma ni un byte al archivo que se reescribe en
// cada mensaje.
//
// ⚠️ Y NO SE PUEDE REDIRIGIR AL NAVEGADOR a la URL de Meta: esa URL también
// exige el token de WhatsApp, y mandárselo al navegador sería regalar la llave
// de la cuenta. Por eso el servidor hace de intermediario.
//
// 🚰 Va de a pedazos (stream), no a memoria: una foto de 5 MB no se carga
// entera para después soltarla. Con 512 MB de contenedor eso se nota.
// ============================================================================
app.get("/media", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.status(403).send("Falta el token.");

  const id = String(req.query.id || "").trim();
  // Los id de Meta son largos y alfanuméricos. Se valida la FORMA para no
  // convertir esta ruta en un "pedí lo que quieras con mi token".
  if (!/^[A-Za-z0-9._=-]{5,300}$/.test(id)) {
    return res.status(400).send("Id de medios inválido.");
  }

  const paginaDeError = (titulo, detalle) =>
    `<!doctype html><meta charset="utf-8">` +
    `<meta name="viewport" content="width=device-width, initial-scale=1">` +
    `<body style="background:#0d1117;color:#e6edf3;font-family:system-ui;padding:24px;line-height:1.5">` +
    `<h3>${esc(titulo)}</h3><p style="color:#8b98a9">${esc(detalle)}</p></body>`;

  try {
    const info = await audio.urlDeMedia(id);
    if (!info.ok) {
      anotarEvento({ tipo: "media-no-disponible", id: id.slice(0, 30), error: String(info.error).slice(0, 120) });
      // 🗓️ Meta guarda los medios unos 30 días. Pasado eso ya no existe y no es
      // un error nuestro: hay que decirlo con esas palabras en vez de un 500
      // que manda a buscar un problema que no está.
      return res
        .status(info.expirado ? 410 : 502)
        .send(
          info.expirado
            ? paginaDeError(
                "😕 Esta foto ya no está disponible",
                "WhatsApp guarda los archivos unos 30 días y este ya pasó ese plazo. " +
                  "El mensaje sigue en el historial del chat, pero la imagen ya no se puede recuperar."
              )
            : paginaDeError("🔴 No se pudo traer la foto", String(info.error || "error desconocido"))
        );
    }

    const bin = await fetch(info.url, { headers: { Authorization: `Bearer ${WA_TOKEN}` } });
    if (!bin.ok || !bin.body) {
      return res.status(502).send(paginaDeError("🔴 No se pudo descargar la foto", `HTTP ${bin.status}`));
    }

    res.set("Content-Type", info.mime || "application/octet-stream");
    // `inline` para que se vea en el navegador en vez de descargarse.
    res.set("Content-Disposition", "inline");
    if (info.bytes) res.set("Content-Length", String(info.bytes));
    // 🗂️ Que la cachee el NAVEGADOR: si el dueño recarga el chat, no se vuelve a
    // bajar de Meta. `private` porque son datos de un cliente.
    res.set("Cache-Control", "private, max-age=3600");

    anotarEvento({ tipo: "media-vista", id: id.slice(0, 30), mime: info.mime, bytes: info.bytes });
    require("stream").Readable.fromWeb(bin.body).pipe(res);
  } catch (e) {
    console.error(`🔴 /media falló para ${id.slice(0, 30)}: ${e.message}`);
    if (!res.headersSent) res.status(500).send(paginaDeError("🔴 Error trayendo la foto", e.message));
  }
});

// ============================================================================
// GET /auditoria?token=...[&dia=2026-09-23]
//
// 🔍 ¿Entraron todos los chats? ¿Se perdió alguna venta por el camino?
//
// DE DÓNDE SALE (23-sep): con 1 sola venta y $92.000 de pauta, el dueño pidió
// "una verificación de que entraron todos los chats y que no haya un error
// quizás con las ventas tomadas". No había forma de contestarle.
//
// Lo importante que mide: conversaciones donde el bot mandó el cuadro y el
// cliente dijo que confirmaba, pero NO quedó pedido guardado. Esa es una venta
// cerrada que se perdió.
// ============================================================================
app.get("/auditoria", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res.status(403).send("<h3>Falta el token.</h3><p>Usá /auditoria?token=TU_PANEL_TOKEN</p>");
  }
  try {
    res
      .set("Content-Type", "text/html; charset=utf-8")
      .send(panelAuditoria.render({ token: PANEL_TOKEN, dia: req.query.dia ? String(req.query.dia) : "" }));
  } catch (e) {
    res.status(500).send("Error armando la auditoría: " + esc(e.message));
  }
});

// ============================================================================
// 📡 ESCÁNER & RADAR 99 ENVÍOS — GET /radar · /radar/datos · POST /radar/*
// Control físico de salidas/devoluciones con pistola de código de barras +
// sincronización en vivo contra la API B2B de 99 Envíos.
// ============================================================================
app.get("/radar", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res.status(403).send("<h3>Falta el token.</h3><p>Usá /radar?token=TU_PANEL_TOKEN</p>");
  }
  try {
    res
      .set("Content-Type", "text/html; charset=utf-8")
      .send(panelRadar.render({ token: PANEL_TOKEN }));
  } catch (e) {
    res.status(500).send("Error armando el radar: " + esc(e.message));
  }
});

app.get("/radar/datos", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res.status(403).json({ ok: false, error: "Token inválido" });
  }
  try {
    const incluirHistorico = req.query.historico === "1";
    res.json(radar99.obtenerResumen({ incluirHistorico }));
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.post("/radar/config", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res.status(403).json({ ok: false, error: "Token inválido" });
  }
  try {
    const r = radar99.guardarConfig(req.body || {});
    res.status(r.ok ? 200 : 400).json(r);
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.post("/radar/sincronizar", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res.status(403).json({ ok: false, error: "Token inválido" });
  }
  try {
    const sync = await radar99.sincronizarCon99Envios();
    res.json({ ok: true, sync });
  } catch (e) {
    console.error("🔴 /radar/sincronizar:", e.message);
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.post("/radar/escanear", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res.status(403).json({ ok: false, error: "Token inválido" });
  }
  try {
    const r = radar99.registrarEscaneo(req.body || {});
    res.status(r.ok ? 200 : 400).json(r);
  } catch (e) {
    console.error("🔴 /radar/escanear:", e.message);
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.post("/radar/guia", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res.status(403).json({ ok: false, error: "Token inválido" });
  }
  try {
    const r = radar99.actualizarGuia(req.body || {});
    res.status(r.ok ? 200 : 400).json(r);
  } catch (e) {
    console.error("🔴 /radar/guia:", e.message);
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Carga el último movimiento real de cada guía (fecha del último evento del tracking v2),
// para que la lista de "guías quietas" mida días sin moverse y no días desde la creación.
app.post("/radar/movimientos", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res.status(403).json({ ok: false, error: "Token inválido" });
  }
  try {
    const items = (req.body && req.body.items) || [];
    res.json(radar99.registrarMovimientos(items));
  } catch (e) {
    console.error("🔴 /radar/movimientos:", e.message);
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Sincronización automática del radar cada 6 h: sin ella, los cambios de estado
// (y por tanto los días sin movimiento) solo se registraban cuando alguien abría el panel.
const RADAR_SYNC_MS = 6 * 60 * 60 * 1000;
const RELOJ_RADAR = setInterval(() => {
  if (!radar99.credenciales99().configurado) return;
  radar99
    .sincronizarCon99Envios()
    .then((r) => console.log(`📡 Radar sync automática: ${r.total} guías, ${r.actualizadas} cambios`))
    .catch((e) => console.error("🔴 Radar sync automática:", e.message));
}, RADAR_SYNC_MS);
if (RELOJ_RADAR.unref) RELOJ_RADAR.unref();

app.get("/novedades", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res.status(403).send("<h3>Falta el token.</h3><p>Usá /novedades?token=TU_PANEL_TOKEN</p>");
  }
  try {
    res
      .set("Content-Type", "text/html; charset=utf-8")
      .send(panelNovedades.render({ hayPlantilla: Boolean(PLANTILLA_NOVEDAD) }));
  } catch (e) {
    res.status(500).send("Error armando la pantalla: " + esc(e.message));
  }
});

// ============================================================================
// POST /novedades/archivo — cargar el Excel de 99 Envíos en vez de copiar filas
//
// DE DÓNDE SALE (25-sep). El dueño: "me gustaría que dejes la posibilidad de
// poder cargar el Excel que me da 99 envíos, para no tener que copiar
// manualmente lo que está en el Excel sino que sólo sea cargarlo y ya".
//
// Copiar filas de una tabla en el celular es de las cosas más incómodas que hay,
// y encima se pierden columnas por el camino.
//
// El archivo llega como cuerpo crudo, igual que el PDF de las guías: así no hace
// falta multer ni busboy. Una dependencia menos que pueda romperse al desplegar.
//
// ⛔ NO envía nada: devuelve el texto por líneas para que el dueño lo revise con
// el mismo paso de siempre.
// ============================================================================
app.post(
  "/novedades/archivo",
  express.raw({ type: () => true, limit: "10mb" }),
  (req, res) => {
    if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
    const buf = Buffer.isBuffer(req.body) ? req.body : Buffer.from(req.body || "");
    if (!buf.length) {
      return res.status(400).json({ ok: false, error: "El archivo llegó vacío." });
    }
    try {
      const { texto, formato, columnas } = excel.aTextoDeNovedades(buf, String(req.query.nombre || ""));
      const filas = novedades.parsear(texto);
      if (!filas.length) {
        return res.status(400).json({
          ok: false,
          error:
            `Leí el archivo (${formato}) pero no encontré ningún número de guía. ` +
            "Revisá que sea el listado de novedades y que traiga la columna de la guía.",
        });
      }
      // 🔑 `columnas` y `conDatosDeOficina` se devuelven para MOSTRARLE al dueño qué
      // se detectó. Si el encabezado del archivo cambia, se ve en la pantalla en vez
      // de descubrirse cuando una novedad de oficina queda bloqueada sin motivo.
      const conDatosDeOficina = filas.filter((f) => f.oficina && f.plazo).length;
      anotarEvento({
        tipo: "novedades-archivo",
        formato,
        filas: filas.length,
        columnas: columnas ? Object.keys(columnas.detectadas).join(",") : "sin-encabezado",
        conDatosDeOficina,
      });
      res.json({ ok: true, texto, formato, cuantas: filas.length, columnas, conDatosDeOficina });
    } catch (e) {
      res.status(400).json({ ok: false, error: e.message });
    }
  }
);

// ============================================================================
// 📮 LOS DATOS DE LAS NOVEDADES DE OFICINA SE ACUMULAN, NO SE REEMPLAZAN
//
// 🔴 EL BUG (30-sep, reportado por el dueño: le daba Enviar y TODAS las filas
// volvían con "Falta completar en qué oficina está y hasta cuándo").
//
// Las novedades de oficina necesitan dos datos que el dueño escribe a mano. El
// envío recalculaba el plan con lo que mandaba el navegador, y el navegador solo
// puede mandar los campos que están DIBUJADOS. Una fila que ya quedó resuelta
// deja de dibujar sus campos (pasa a mostrar el mensaje), así que sus datos NO
// viajaban, el recálculo no los encontraba y la fila volvía a bloquearse.
//
// Y se agravaba solo: bastaba UNA fila sin resolver para que el recálculo se
// disparara y borrara los datos de TODAS las que ya estaban listas. El dueño veía
// que había completado todo y que igual no se enviaba nada.
//
// 🔑 EL ARREGLO: los datos viven EN EL PLAN y se acumulan. Lo que llega nuevo
// manda sobre lo guardado (si corrigió algo a mano, su corrección gana), pero lo
// que no llega NO se borra. Los vacíos se descartan: un campo vacío no es una
// corrección, es un campo que no se tocó.
// ============================================================================

/** Deja solo los valores con contenido, indexados por guía. */
function limpiarDatosDeNovedad(datos) {
  const limpio = {};
  for (const [guia, campos] of Object.entries(datos || {})) {
    if (!campos || typeof campos !== "object") continue;
    for (const [campo, valor] of Object.entries(campos)) {
      const v = String(valor == null ? "" : valor).trim();
      if (!v) continue; // ⛔ un vacío no borra lo que ya había
      if (!limpio[guia]) limpio[guia] = {};
      limpio[guia][campo] = v;
    }
  }
  return limpio;
}

/** Une los datos guardados en el plan con los que acaban de llegar. */
function unirDatosDeNovedad(guardados, nuevos) {
  const unido = {};
  for (const fuente of [guardados || {}, nuevos || {}]) {
    for (const [guia, campos] of Object.entries(fuente)) {
      unido[guia] = { ...(unido[guia] || {}), ...campos };
    }
  }
  return unido;
}

app.post("/novedades/revisar", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) return res.sendStatus(403);

  const texto = String(req.body?.texto || "");
  if (!texto.trim()) return res.status(400).json({ ok: false, error: "No llegó nada para revisar." });

  try {
    limpiarPlanesViejos();
    // `datos` trae lo que el dueño completó para las novedades de oficina
    // (dónde está y hasta cuándo). Va indexado por número de guía.
    const datos = limpiarDatosDeNovedad(req.body?.datos);
    const plan = novedades.revisar(texto, { datos });
    const id = Math.random().toString(36).slice(2, 10);
    // 🔑 `datos` se GUARDA EN EL PLAN (30-sep). Antes solo sobrevivía dentro de
    // las filas ya calculadas, y en el envío se recalculaba con lo que el
    // navegador pudiera mandar: los datos de las filas ya resueltas se perdían y
    // volvían a salir bloqueadas. Ver el bloque del recálculo en /novedades/enviar.
    PLANES_NOVEDADES.set(id, { filas: plan.filas, creado: Date.now(), texto, datos });
    // Y también a disco: si Render reinicia entre "Revisar" y "Enviar" —un
    // despliegue alcanza— el plan en memoria se pierde y el envío responde 400.
    store.guardarPlan("novedades", id, { filas: plan.filas, texto, datos });

    anotarEvento({
      tipo: "novedades-revisadas",
      cuantas: plan.filas.length,
      listas: plan.listas,
      bloqueadas: plan.bloqueadas,
    });

    res.json({
      ok: true,
      id,
      listas: plan.listas,
      bloqueadas: plan.bloqueadas,
      // Se manda solo lo que la pantalla necesita mostrar, no el pedido entero.
      filas: plan.filas.map((f) => ({
        guia: f.guia,
        motivo: f.motivo,
        tipo: f.tipo,
        tipoNombre: f.tipoNombre,
        nombre: f.nombre,
        destino: f.destino,
        ventanaAbierta: Boolean(f.ventanaAbierta),
        texto: f.texto || "",
        enviar: Boolean(f.enviar),
        motivoNoEnvio: f.motivoNoEnvio || "",
        porPlantilla: Boolean(f.porPlantilla),
        plantilla: f.plantilla || "",
        // Cuando viene, la pantalla muestra los campos para completarlos.
        pidoDatos: f.pidoDatos || null,
      })),
    });
  } catch (e) {
    console.error("🔴 /novedades/revisar:", e.message);
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.post("/novedades/enviar", async (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) return res.sendStatus(403);

  const idPlan = String(req.body?.id || "");
  // Memoria primero (lo normal), y si no está, disco: es lo que salva el caso de
  // un reinicio entre "Revisar" y "Enviar". Antes esto respondía 400 y el dueño
  // tenía que pegar todo otra vez, sin entender por qué.
  const plan = PLANES_NOVEDADES.get(idPlan) || store.leerPlan("novedades", idPlan, PLAN_TTL_MS);
  if (!plan) {
    return res.status(400).json({
      ok: false,
      error:
        `El plan ya no existe (dura ${Math.round(PLAN_TTL_MS / 60000)} minutos desde que lo revisaste). ` +
        "Pegá las novedades otra vez y dale Revisar.",
    });
  }

  const indices = Array.isArray(req.body?.indices) ? req.body.indices : [];
  const resultados = [];

  // ==========================================================================
  // 🔴 LOS DATOS DE LA OFICINA SE APLICAN ACÁ MISMO (25-sep)
  //
  // DE DÓNDE SALE. El dueño: "otro salió así pidiendo detalles, no sé por qué;
  // igual se los puse pero a ese no le envió".
  //
  // LA CAUSA: los campos de "en qué oficina" y "hasta cuándo" se mandaban solo
  // en el paso de Revisar. Si se completaban y se le daba Enviar —que es lo
  // natural, porque los campos están ahí mismo en la fila— el plan seguía
  // teniendo esa fila marcada como NO enviable y el envío la saltaba en
  // silencio. Había que darle "Revisar otra vez", y eso solo se decía en una
  // línea de ayuda que es fácil no leer.
  //
  // 🔑 No se arregla con un cartel más grande. Se arregla haciendo que completar
  // los campos y darle Enviar funcione, porque es lo que cualquiera va a hacer.
  //
  // El plan se recalcula con los datos recién llegados. `revisar` es puro sobre
  // el mismo texto, así que las filas salen en el mismo orden y los índices que
  // marcó el dueño siguen apuntando a lo mismo.
  // ==========================================================================
  let filas = plan.filas;
  // 🔑 Se une lo guardado en el plan con lo que llega ahora. Ver el bloque
  // "LOS DATOS DE LAS NOVEDADES DE OFICINA SE ACUMULAN" más arriba: sin esto,
  // las filas ya resueltas perdían sus datos y volvían a salir bloqueadas.
  const datos = unirDatosDeNovedad(plan.datos, limpiarDatosDeNovedad(req.body?.datos));
  if (plan.texto && Object.keys(datos).length) {
    try {
      const recalculado = novedades.revisar(plan.texto, { datos });
      if (recalculado.filas.length === plan.filas.length) {
        // ⛔ SEGUNDA RED: un recálculo puede MEJORAR una fila, nunca empeorarla.
        //
        // Si por cualquier motivo el recálculo deja bloqueada una fila que el
        // dueño ya tenía lista y revisada, se conserva la original. Él ya la
        // aprobó; invalidarla en silencio es justo el fallo que se está
        // arreglando, y esta red no depende de que la causa sea la de arriba.
        filas = recalculado.filas.map((nueva, i) => {
          const vieja = plan.filas[i];
          if (vieja && vieja.enviar && nueva && !nueva.enviar && vieja.guia === nueva.guia) {
            console.warn(
              `⚠️  El recálculo dejó bloqueada la guía ${vieja.guia}, que ya estaba lista. ` +
                `Se conserva la fila revisada.`
            );
            return vieja;
          }
          return nueva;
        });
      } else {
        // Si el recálculo no da la misma cantidad de filas, los índices ya no
        // significan lo mismo: se usa el plan original antes que mandarle el
        // mensaje de un cliente a otro.
        console.warn(
          `⚠️  El recálculo de novedades dio ${recalculado.filas.length} filas y el plan tenía ` +
            `${plan.filas.length}. Se usa el plan original.`
        );
      }
    } catch (e) {
      console.error(`⚠️  No se pudo recalcular el plan con los datos nuevos: ${e.message}`);
    }
  }

  // ==========================================================================
  // 🔒 EL CANDADO ANTIDUPLICADOS PASA A SER POR GUÍA, NO POR PLAN (1-oct)
  //
  // Antes, al terminar el envío se borraba el plan completo para que un segundo
  // clic no reenviara lo mismo. Protegía bien, pero cobraba caro: si de 5
  // novedades salían 3 y fallaban 2, las 2 que fallaron ya no se podían
  // reintentar — había que volver a pegar las novedades desde cero.
  //
  // Y con las filas de oficina eso pasa seguido, porque ahora se pueden mandar
  // completando los campos ahí mismo: es normal que una salga con un dato mal y
  // haya que corregirla. Perder las otras cuatro por eso es inaceptable cuando
  // lo que está en juego es que el pedido no se devuelva.
  //
  // 🔑 Se recuerdan las GUÍAS ya avisadas. El plan sobrevive hasta su
  // vencimiento normal, así que corregir y reintentar es un clic; y avisarle dos
  // veces a la misma persona sigue siendo imposible, porque su guía queda en la
  // lista y la fila se marca como no enviable con ese motivo escrito.
  // ==========================================================================
  const yaAvisadas = new Set((Array.isArray(plan.yaAvisadas) ? plan.yaAvisadas : []).map(String));
  if (yaAvisadas.size) {
    filas = filas.map((f) =>
      f && yaAvisadas.has(String(f.guia))
        ? {
            ...f,
            enviar: false,
            motivoNoEnvio:
              "Ya se le avisó esta novedad hace un momento. No se repite para no escribirle dos veces.",
          }
        : f
    );
  }

  for (const i of indices) {
    const f = filas[i];
    // No se manda nada que la revisión haya marcado como no enviable, aunque
    // llegue en la lista: la pantalla puede estar vieja.
    if (!f || !f.enviar || !f.destino || !f.texto) {
      // 🔑 El motivo, no un "no enviable" seco. Antes esta fila se saltaba sin
      // decir por qué y el dueño no tenía cómo saber qué le faltaba: veía que
      // "sólo dejó enviar 1" y ninguna explicación.
      const porQue = f
        ? f.motivoNoEnvio ||
          (f.pidoDatos
            ? "falta completar en qué oficina está y hasta cuándo tiene para reclamarlo"
            : !f.destino
              ? "no encontré a quién corresponde esta guía"
              : "quedó marcada como no enviable")
        : "esa fila ya no existe en el plan";
      resultados.push({ guia: f ? f.guia : "?", nombre: f ? f.nombre : "", ok: false, error: porQue });
      continue;
    }

    // ⚠️ CON LA VENTANA CERRADA NO SE PUEDE MANDAR TEXTO LIBRE.
    // Meta lo rechaza (131047), o peor: lo acepta y nunca lo entrega — ya pasó
    // el 21-sep con un mensaje al dueño. Ahí va la plantilla, cuyo único
    // trabajo es que el cliente responda: en cuanto responde se abre la ventana
    // de 24h y el bot le habla normal, con el mensaje específico de su novedad.
    // Cada tipo de novedad tiene SU plantilla, para que el cliente reciba lo
    // que necesita saber y no un "tu pedido tuvo una novedad, responde".
    // Los parámetros (la oficina y el plazo) los completó el dueño: no se
    // inventan.
    const componentes = (f.parametros || []).length
      ? [{ type: "body", parameters: f.parametros.map((t) => ({ type: "text", text: String(t) })) }]
      : undefined;

    const envio = f.porPlantilla
      ? await sendTemplate(f.destino, f.plantilla, PLANTILLA_IDIOMA, componentes)
      : await sendText(f.destino, f.texto);

    if (envio && envio.ok) {
      // Queda en el historial del chat para que el bot no repita la información
      // cuando el cliente responda. Si fue por plantilla se anota lo que de
      // verdad se le mandó, no el mensaje largo que todavía no vio.
      store.pushMsg(f.destino, "assistant", f.texto);
      anotarEvento({
        tipo: "novedad-avisada",
        para: f.destino,
        guia: f.guia,
        novedad: f.tipo,
        porPlantilla: Boolean(f.porPlantilla),
      });
      console.log(`📮 Novedad ${f.tipo} avisada a ${f.nombre || f.destino} (guía ${f.guia})`);
      // 🔒 Queda anotada para que un segundo clic no le escriba de nuevo.
      yaAvisadas.add(String(f.guia));
      resultados.push({ guia: f.guia, nombre: f.nombre, ok: true });
    } else {
      const motivo = motivoDeEnvio(envio);
      anotarEvento({ tipo: "novedad-fallida", para: f.destino, guia: f.guia, error: motivo.slice(0, 180) });
      console.error(`🔴 Novedad de la guía ${f.guia} NO se avisó a ${f.destino}: ${motivo}`);
      resultados.push({ guia: f.guia, nombre: f.nombre, ok: false, error: motivo });
    }
  }

  // El plan NO se borra: se guarda con lo aprendido —los datos que el dueño
  // completó y las guías ya avisadas—. Así puede corregir lo que falló y darle
  // Enviar otra vez sin pegar nada, y nadie recibe el mismo aviso dos veces.
  //
  // ⚠️ `creado` se conserva a propósito: el vencimiento se cuenta desde que
  // revisó, no desde el último clic. Si se renovara, un plan podría quedar vivo
  // para siempre a base de reintentos y mezclarse con la tanda del día siguiente.
  const guardado = {
    filas,
    texto: plan.texto,
    datos,
    yaAvisadas: [...yaAvisadas],
    creado: plan.creado || Date.now(),
  };
  PLANES_NOVEDADES.set(idPlan, guardado);
  store.guardarPlan("novedades", idPlan, guardado);

  const enviados = resultados.filter((r) => r.ok).length;
  res.json({
    ok: true,
    intentados: resultados.length,
    enviados,
    fallaron: resultados.length - enviados,
    resultados,
  });
});

/** Traduce el error de Meta a algo que el dueño pueda accionar. */
function motivoDeEnvio(envio) {
  const code = envio.body?.error?.code;
  if (code === 131047 || code === 470) {
    return "pasaron más de 24h desde su último mensaje: Meta no permite mandarle nada que no sea una plantilla aprobada";
  }
  // 🔑 28-SEP: "(#2) Service temporarily unavailable" en la guía de Alejandra.
  // Ese texto en inglés no le dice nada a nadie, y sobre todo no dice lo único
  // que importa: que NO es un problema del cliente ni del dato, que el mensaje
  // no salió, y que se puede reintentar. Ya se reintentó 2 veces solo antes de
  // llegar acá, así que si igual falló, Meta está teniendo un rato malo.
  if (envio.temporal || code === 2 || code === 131000) {
    return (
      "Meta se cayó un momento y no aceptó el envío (error " + (code || envio.status) + "). " +
      "No es problema del cliente ni de sus datos: el mensaje NO salió y se puede reintentar. " +
      "Ya lo intenté 3 veces seguidas."
    );
  }
  if (code === 4 || code === 80007 || code === 130429 || code === 131056) {
    return (
      "Meta frenó el envío por mandar muchos mensajes muy rápido (error " + code + "). " +
      "El mensaje NO salió. Esperá un minuto y reintentá."
    );
  }
  // ==========================================================================
  // 🔴 LOS ERRORES DE PLANTILLA — 29-SEP, "Enviados 0 de 5. 5 fallaron"
  //
  // El dueño intentó avisar 5 novedades y fallaron las 5. Cuando fallan TODAS, el
  // problema no es de un cliente: es de la plantilla. Y lo que veía en la tabla
  // era el texto crudo de Meta en inglés, que no dice qué hacer.
  //
  // Estos cuatro códigos cubren todo lo que le puede pasar a una plantilla, y cada
  // uno se arregla de una forma distinta — por eso vale distinguirlos en vez de
  // decir "falló el envío".
  // ==========================================================================
  if (code === 132001) {
    return (
      "La plantilla no existe en Meta con ese nombre o ese idioma (error 132001). " +
      "Ojo con el idioma: tiene que ser el mismo con el que la subiste — si la creaste " +
      "en «Spanish (COL)» es es_CO, y con «es» a secas Meta la rechaza aunque esté aprobada. " +
      "Mirá /plantillas para ver cómo está."
    );
  }
  if (code === 132000) {
    return (
      "La plantilla espera una cantidad de datos distinta de la que se le mandó " +
      "(error 132000). Por ejemplo, la de oficina manda DOS datos —en qué oficina y " +
      "hasta cuándo—: si la plantilla aprobada tiene una sola variable o ninguna, " +
      "Meta la rechaza. Mirá /plantillas: ahí dice cuántas variables espera cada una."
    );
  }
  if (code === 132015 || code === 132016) {
    return (
      "Meta pausó o deshabilitó esa plantilla por su calidad (error " + code + "). " +
      "No se puede usar hasta que se reactive o se cree una nueva. Nada de esto se " +
      "arregla reintentando."
    );
  }
  if (code === 132005 || code === 132007 || code === 132012) {
    return (
      "Meta rechazó el contenido de la plantilla (error " + code + "): el texto o alguno " +
      "de los datos que se le pasan no cumple lo que aprobó. Mirá /plantillas."
    );
  }
  if (code === 131026) {
    return (
      "Ese número no puede recibir el mensaje (error 131026): puede no tener WhatsApp, " +
      "o estar mal escrito. Revisá el celular del pedido."
    );
  }
  if (code === 131049) {
    return (
      "Meta no entregó el mensaje para cuidar la calidad del número (error 131049). " +
      "Pasa cuando se manda mucho a gente que no responde. No se arregla reintentando ya."
    );
  }
  // 🌎 29-SEP: apareció un 130497 contra el número 559184366754. El 55 de adelante
  // es Brasil: es un celular colombiano mal cargado (o pegado con un dígito de
  // más), no un cliente brasileño. El texto de Meta —"restricted from messaging
  // users in this country"— suena a una sanción de la cuenta y no lo es.
  if (code === 130497) {
    return (
      "El número quedó apuntando a otro país, así que Meta no deja mandarle nada " +
      "(error 130497). Casi siempre es un celular mal cargado: revisá que sean 10 " +
      "dígitos empezando por 3, con el 57 de Colombia adelante y nada más."
    );
  }
  if (envio.etapa === "subida") {
    return "no se pudo subir el PDF a WhatsApp: " + (envio.body?.error?.message || "revisá el WHATSAPP_TOKEN");
  }
  return envio.body?.error?.message || "no se pudo enviar";
}

app.get("/guias", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) {
    return res.status(403).send("<h3>Falta el token.</h3><p>Usá /guias?token=TU_PANEL_TOKEN</p>");
  }
  try {
    res.set("Content-Type", "text/html; charset=utf-8").send(panelGuias.render());
  } catch (e) {
    res.status(500).send("Error armando la pantalla: " + esc(e.message));
  }
});

// El PDF llega como cuerpo crudo (no multipart): así no hace falta multer ni
// busboy. Una dependencia menos que pueda romperse en el despliegue.
app.post("/guias/revisar", express.raw({ type: "application/pdf", limit: "40mb" }), async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);

  let buf = req.body;
  if (!Buffer.isBuffer(buf) || !buf.length) {
    return res.status(400).json({ ok: false, error: "No llegó ningún archivo. Elegí el PDF y volvé a intentar." });
  }

  // ==========================================================================
  // 🔴 EL PDF DE UNA GUÍA DABA 400 Y NO SE SABÍA POR QUÉ (3-oct)
  //
  // DE DÓNDE SALE. El dueño: "estaba cargando las guías de los pedidos y todas
  // cargaron sin problema pero una que no cargó es la de esta persona"
  // —Mildonia Durango—, con la pantalla diciendo solo "el servidor respondió
  // 400." y nada más.
  //
  // ESTE CHEQUEO EXIGÍA `%PDF-` EN EL BYTE 0, EXACTO. Y los lectores de PDF no
  // son tan estrictos: por especificación se acepta la cabecera dentro del
  // primer kilobyte, justamente porque es común que queden bytes de preámbulo
  // cuando el archivo se descarga, se reenvía por WhatsApp o lo vuelve a guardar
  // una app del celular. O sea que el archivo se abría bien en el visor —por eso
  // el dueño no entendía nada— y acá se rechazaba.
  //
  // 🔑 Se busca la cabecera en el primer kilobyte y, si está más adelante, se
  // recorta el preámbulo y se sigue. Eso es lo que hace cualquier lector.
  //
  // Y si DE VERDAD no hay cabecera, el error dice qué llegó (tamaño y los
  // primeros bytes legibles). Sin ese dato, un 400 acá es indistinguible de una
  // subida cortada, que es un problema completamente distinto.
  // ==========================================================================
  const CABECERA = "%PDF-";
  const asomo = buf.subarray(0, 1024).toString("latin1");
  const donde = asomo.indexOf(CABECERA);
  if (donde < 0) {
    // Solo lo imprimible, y poquito: esto va a la pantalla y a los logs.
    const muestra = buf.subarray(0, 24).toString("latin1").replace(/[^\x20-\x7E]/g, "·");
    return res.status(400).json({
      ok: false,
      error:
        `Ese archivo no parece un PDF: llegaron ${buf.length} bytes y no encontré la cabecera ` +
        `"%PDF-" en el primer kilobyte (los primeros bytes son: ${muestra}). ` +
        "Si la transportadora te lo dio como foto o ZIP, subí el PDF original. " +
        "Y si el archivo abre bien en el celular, lo más probable es que la subida se haya " +
        "cortado: volvé a intentar.",
    });
  }
  if (donde > 0) {
    // No es un error del dueño ni algo que tenga que ver: se arregla y se anota.
    console.log(
      `📎 El PDF traía ${donde} byte(s) de basura antes de la cabecera %PDF-. Se recortan y se sigue.`
    );
    buf = buf.subarray(donde);
  }

  const pedidos = store.todosLosPedidos();
  if (!pedidos.length) {
    return res.status(400).json({
      ok: false,
      error: "No hay pedidos guardados contra los que comparar, así que no se puede saber de quién es cada guía.",
    });
  }

  let filas;
  try {
    filas = await guias.procesarPDF(buf, pedidos, {
      telefonoRemitente: TELEFONO_REMITENTE,
      yaEnviada: (g) => store.guiaYaEnviada(g),
    });
  } catch (e) {
    console.error("🔴 Error procesando el PDF de guías:", e);
    return res.status(500).json({ ok: false, error: "No se pudo leer el PDF: " + e.message });
  }

  limpiarPlanesViejos();
  const id = require("crypto").randomUUID();
  // `nacio` no se refresca nunca: es el techo de vida del plan. Ver PLAN_VIDA_MAX_MS.
  PLANES_GUIAS.set(id, { filas, creado: Date.now(), nacio: Date.now() });

  // 🧠 Se deja anotado en el log cuánta memoria quedó retenida y cuánta usa el
  // proceso. Sin este número, un reinicio por memoria solo se puede adivinar.
  const ret = mbDeHojasRetenidas();
  console.log(
    `🧠 Después de procesar el PDF: ${Math.round(process.memoryUsage().rss / 1048576)} MB de proceso, ` +
      `${ret.mb} MB en ${ret.hojas} hoja(s) retenida(s) en ${ret.planes} plan(es).`
  );

  anotarEvento({
    tipo: "guias-revisadas",
    hojas: filas.length,
    listas: filas.filter((f) => f.enviar).length,
  });

  // ==========================================================================
  // 🔑 LOS PEDIDOS A LOS QUE SE PUEDE ASIGNAR UNA GUÍA A MANO.
  //
  // Va UNA sola lista para todas las filas, no una por fila: son los mismos
  // pedidos y repetirla 25 veces sería una respuesta enorme al celular.
  //
  // 🔴 TENÍA DOS FILTROS Y LOS DOS ESCONDÍAN AL CLIENTE QUE HACÍA FALTA (5-oct)
  //
  // DE DÓNDE SALE. El dueño, con la guía 240062816786 en rojo y el desplegable
  // abierto: "este cliente no me sale para enviarle la guía y es este Henrry
  // Danilo Castillo". O sea: el panel SÍ le ofrecía asignarla a mano, pero la
  // persona no estaba en la lista. Sin lista no hay forma de mandarla.
  //
  // CAUSA 1 — `.slice(0, 60)`. Se mandaban los 60 pedidos MÁS NUEVOS sin guía
  // (`todosLosPedidos` devuelve del más nuevo al más viejo). Con el volumen de
  // hoy —43 pedidos el 4-oct, 38 el 3-oct— esos 60 no alcanzan ni para día y
  // medio. Cualquier guía de un pedido de hace dos días quedaba imposible de
  // asignar. Y era silencioso: la lista se veía llena.
  //
  // CAUSA 2 — `filter(p => !p.guia)`. Esconder los que ya tienen guía parecía
  // prudente, pero el candado de verdad NO está acá: está en /guias/asignar,
  // que rechaza la guía que YA SE ENVIÓ (`store.guiaYaEnviada`). Ese candado
  // protege lo que hay que proteger —que un cliente no reciba la misma guía dos
  // veces— y no depende de esta lista. Lo único que lograba el filtro era que un
  // pedido con una guía mal anotada quedara sin arreglo posible, sin decir por
  // qué. Esconder un candidato sin explicación es el mismo error que un 400 sin
  // motivo.
  //
  // 🔑 Ahora van TODOS, y el que ya tiene guía va marcado con cuál, para que la
  // decisión sea informada en vez de imposible. La pantalla los separa en grupos
  // y trae un buscador, porque con 295 pedidos un desplegable plano no sirve.
  // ==========================================================================
  const candidatos = pedidos.map((p) => ({
    id: String(p.id || p.fecha),
    nombre: p.nombre || "(sin nombre)",
    ciudad: p.ciudad || "",
    // Solo los últimos 4 dígitos: alcanza para reconocerlo y no llena la
    // pantalla del celular con teléfonos completos.
    cel: String(p.celular || p.telefono_chat || "").slice(-4),
    total: "$" + Number(p.total || 0).toLocaleString("es-CO"),
    // El día ayuda a elegir cuando hay dos pedidos del mismo nombre.
    dia: p.fecha ? String(p.fecha).slice(0, 10) : "",
    // 👈 Para AVISAR, no para esconder. La pantalla lo muestra aparte.
    guia: p.guia ? String(p.guia) : "",
  }));

  // ⚠️ Se devuelve TODO menos las hojas: los PDF se quedan en el servidor. No
  // hay razón para que el navegador reciba las etiquetas de todos los clientes.
  res.json({
    ok: true,
    id,
    candidatos,
    filas: filas.map((f) => ({
      pagina: f.pagina,
      guia: f.guia,
      transportadora: f.transportadora?.nombre || null,
      etiqueta: f.etiqueta,
      pedido: f.pedido
        ? { nombre: f.pedido.nombre, ciudad: f.pedido.ciudad, total: "$" + Number(f.pedido.total || 0).toLocaleString("es-CO") }
        : null,
      destino: f.pedido ? guias.destinoDe(f.pedido) : null,
      certeza: f.certeza,
      senales: f.senales,
      motivo: f.motivo,
      enviar: f.enviar,
      // Los 3 más parecidos, para ofrecerlos primero en el selector de asignar.
      mejores: f.mejores || [],
      // Si se le puede ofrecer al dueño elegir el cliente a mano. Es false en
      // las guías repetidas y en las que ya salieron.
      asignable: Boolean(f.asignable),
    })),
  });
});

// ============================================================================
// MANDAR UNA HOJA A UN CLIENTE
//
// Extraído del bucle de /guias/enviar para que /guias/asignar mande EXACTAMENTE
// igual: misma decisión de ventana de 24h, misma plantilla, mismo registro y
// misma anotación de la guía en el pedido. Si fueran dos caminos distintos, uno
// de los dos se iba a quedar atrás.
//
// `aMano` solo cambia lo que queda anotado: el envío es idéntico.
// ============================================================================
async function mandarHojaDeGuia(fila, pedido, { aMano = false, certeza = null } = {}) {
  const to = guias.destinoDe(pedido);
  if (!to) return { ok: false, error: "ese pedido no tiene a qué número escribirle" };

  const caption = guias.textoParaCliente(pedido, fila.guia, fila.transportadora);

  // La guía se despacha al día siguiente, así que para muchos clientes la
  // ventana de 24h ya está cerrada y el documento libre lo rechaza Meta
  // (131047). Con la ventana cerrada el PDF viaja dentro de la plantilla.
  const conv = store.getConv(to);
  const ultimo = (conv && conv.ultimoDelCliente) || 0;
  const ventanaAbierta = ultimo > 0 && Date.now() - ultimo < 24 * 60 * 60 * 1000;

  const envio = ventanaAbierta
    ? await sendPdf(to, fila.hoja, guias.nombreArchivo(fila.guia), caption)
    : await sendPdfPorPlantilla(to, fila.hoja, guias.nombreArchivo(fila.guia), PLANTILLA_GUIA, PLANTILLA_IDIOMA);

  if (!envio.ok) {
    const motivo = motivoDeEnvio(envio);
    anotarEvento({ tipo: "guia-fallida", para: to, guia: fila.guia, error: motivo.slice(0, 180), aMano });
    console.error(`🔴 Guía ${fila.guia} NO se envió a ${to}: ${motivo}`);
    // `temporal` viaja hasta el panel: es lo que distingue "reintentá, fue un
    // hipo de Meta" de "esto no se va a arreglar solo".
    return { ok: false, error: motivo, telefono: to, nombre: pedido.nombre, temporal: Boolean(envio.temporal) };
  }

  store.registrarGuiaEnviada({
    guia: fila.guia,
    telefono: to,
    nombre: pedido.nombre,
    certeza: certeza == null ? fila.certeza : certeza,
    transportadora: fila.transportadora?.clave || null,
    messageId: envio.messageId,
    porPlantilla: Boolean(envio.porPlantilla),
    // 🔑 Queda anotado que la eligió el dueño y no el pareo. Si mañana una guía
    // llegó al cliente equivocado, esto dice si fue una decisión humana o del
    // puntaje, que son dos problemas distintos.
    aMano,
  });
  const refPedido = pedido.id || pedido.fecha;
  if (refPedido) {
    store.anotarGuiaEnPedido(refPedido, fila.guia);
    dispararCapiSiAplica(refPedido);
  }
  store.pushMsg(to, "assistant", caption);
  anotarEvento({ tipo: "guia-enviada", para: to, guia: fila.guia, certeza: fila.certeza, aMano });
  console.log(
    `📦 Guía ${fila.guia} enviada a ${pedido.nombre} (${to})` +
      (aMano ? " [ASIGNADA A MANO por el dueño]" : `, certeza ${fila.certeza}`) +
      (envio.porPlantilla ? ` [por plantilla ${PLANTILLA_GUIA}, su ventana estaba cerrada]` : " [mensaje libre]")
  );
  return { ok: true, telefono: to, nombre: pedido.nombre };
}

// ============================================================================
// POST /guias/asignar — "esta guía es de este cliente, mandásela"
//
// 🔴 DE DÓNDE SALE (28-sep). El dueño, con 24 guías enviadas y una sola en rojo:
// "solamente me sale un error con una... no sé por qué, como que no la reconoce.
// ¿No hay forma de que yo pueda enviarla de forma individual? Porque en el chat
// no me deja."
//
// Tenía razón en las dos cosas. No había NINGUNA salida: el panel no ofrece
// asignar, y el cajón del chat solo manda texto, no archivos. Una guía que no
// cruzaba el puntaje quedaba muerta y había que mandarla desde el WhatsApp
// personal.
//
// 🔑 POR QUÉ ESTO NO DEBILITA EL CANDADO. El mínimo de 50 puntos existe para que
// el BOT no adivine, porque una etiqueta lleva dirección y teléfono impresos y
// mandársela al cliente equivocado le filtra datos a un desconocido. Pero el
// dueño no está adivinando: él sabe de quién es el pedido. El candado sigue
// intacto para lo automático; esto es una decisión humana, explícita, de una
// guía a la vez, y queda anotada como tal.
// ============================================================================
app.post("/guias/asignar", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN && req.body?.token !== PANEL_TOKEN) return res.sendStatus(403);

  const plan = PLANES_GUIAS.get(String(req.body?.id || ""));
  if (!plan) {
    return res.status(400).json({
      ok: false,
      error: `El pareo ya se usó o expiró (dura ${Math.round(PLAN_TTL_MS / 3600000)} horas). Subí el PDF otra vez.`,
    });
  }

  const pagina = Number(req.body?.pagina);
  const fila = plan.filas.find((f) => f.pagina === pagina);
  if (!fila) return res.status(400).json({ ok: false, error: "Esa hoja no está en el pareo." });

  const pedidoId = String(req.body?.pedidoId || "");
  const pedido = store.todosLosPedidos().find((p) => String(p.id || p.fecha) === pedidoId);
  if (!pedido) {
    return res.status(400).json({
      ok: false,
      error: "No encontré ese pedido. Puede haberse anulado: recargá la pantalla.",
    });
  }

  // El candado de "ya se envió" SÍ se respeta: asignar a mano no es reenviar.
  const previa = store.guiaYaEnviada(fila.guia);
  if (previa) {
    return res.json({
      ok: false,
      error: `Esa guía ya se le había enviado a ${previa.nombre || "un cliente"} el ` +
        new Date(previa.fecha).toLocaleString("es-CO", { timeZone: "America/Bogota" }) + ".",
    });
  }

  anotarEvento({ tipo: "guia-asignada-a-mano", guia: fila.guia, pagina, pedido: pedido.nombre });

  // certeza 0 a propósito: no la midió el puntaje, la eligió una persona.
  const r = await mandarHojaDeGuia(fila, pedido, { aMano: true, certeza: 0 });
  if (!r.ok) return res.json({ ok: false, error: r.error });

  // La fila queda consumida para que un segundo clic no la mande otra vez.
  fila.enviar = false;
  fila.motivo = `ya se le envió a ${pedido.nombre} (la asignaste vos)`;

  res.json({ ok: true, nombre: r.nombre, telefono: r.telefono, guia: fila.guia });
});

app.post("/guias/enviar", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN && req.body?.token !== PANEL_TOKEN) return res.sendStatus(403);

  const plan = PLANES_GUIAS.get(String(req.body?.id || ""));
  if (!plan) {
    return res.status(400).json({
      ok: false,
      error: `El pareo ya se usó o expiró (dura ${Math.round(PLAN_TTL_MS / 3600000)} horas). Subí el PDF otra vez.`,
    });
  }
  const pedidas = new Set((req.body?.paginas || []).map(Number));
  if (!pedidas.size) return res.status(400).json({ ok: false, error: "No marcaste ninguna guía." });

  const resultados = [];
  for (const fila of plan.filas) {
    if (!pedidas.has(fila.pagina)) continue;

    const base = { guia: fila.guia, pagina: fila.pagina };

    // El navegador no decide qué es enviable: se vuelve a verificar acá. Si el
    // pareo decía que no, no se manda aunque llegue marcado.
    if (!fila.enviar || !fila.pedido) {
      resultados.push({ ...base, ok: false, error: fila.motivo || "no se pudo identificar al cliente" });
      continue;
    }

    // Segunda verificación del candado: entre "revisar" y "enviar" pudo pasar
    // otra corrida (dos pestañas abiertas, por ejemplo).
    const previa = store.guiaYaEnviada(fila.guia);
    if (previa) {
      resultados.push({ ...base, nombre: fila.pedido.nombre, ok: false, error: "ya se le había enviado" });
      continue;
    }

    // El envío vive en mandarHojaDeGuia para que asignar a mano use exactamente
    // el mismo camino: misma ventana de 24h, misma plantilla, mismo registro.
    const r = await mandarHojaDeGuia(fila, fila.pedido);
    resultados.push({
      ...base,
      nombre: fila.pedido.nombre,
      telefono: r.telefono,
      ok: r.ok,
      error: r.error,
      temporal: Boolean(r.temporal),
    });
  }

  const enviadas = resultados.filter((r) => r.ok).length;
  const fallaron = resultados.filter((r) => !r.ok);

  // ==========================================================================
  // 🔁 EL PLAN SE GUARDA SI ALGO FALLÓ, PARA PODER REINTENTAR SOLO ESO
  //
  // 🔴 DE DÓNDE SALE (28-sep). Una de 24 guías falló con "(#2) Service
  // temporarily unavailable" —Meta caída medio segundo— y el plan se borraba
  // igual. Para mandarle la guía a esa clienta había que volver a subir el PDF
  // completo y rehacer todo el pareo por un hipo de la red.
  //
  // 🔑 Y REINTENTAR ES SEGURO SIN CANDADOS NUEVOS: las que sí salieron quedaron
  // en registrarGuiaEnviada(), y el propio bucle las bloquea con
  // store.guiaYaEnviada(). Así que aunque se reintente todo, solo se vuelve a
  // intentar lo que no salió.
  // ==========================================================================
  if (fallaron.length === 0) {
    PLANES_GUIAS.delete(String(req.body.id));
  } else {
    // Se renueva la vida del plan: el dueño va a reintentar ahora, no en 2 horas.
    const guardado = PLANES_GUIAS.get(String(req.body.id));
    if (guardado) guardado.creado = Date.now();
    console.log(
      `↻ ${fallaron.length} guía(s) no salieron: el pareo se guarda para reintentar sin subir el PDF de nuevo.`
    );
  }

  res.json({
    ok: true,
    intentadas: resultados.length,
    enviadas,
    fallaron: fallaron.length,
    resultados,
    // Las hojas que se pueden reintentar, para que el panel ofrezca el botón.
    reintentables: fallaron.map((r) => r.pagina),
    hayTemporales: fallaron.some((r) => r.temporal),
  });
});

// ============================================================================
// GET /recuperar-cliente?token=...&id=CO.xxxx[&msg=...]
//
// 🎯 RECUPERAR LOS LEADS QUE SE PERDIERON POR EL BUG DE LOS CLIENTES SIN TELÉFONO
//
// Medido en producción: 7 clientes distintos escribieron entre las 09:59 y las
// 12:11 del 22-sep y ninguno recibió una respuesta útil. Todos venían de un
// anuncio, así que ya están pagados (~$1.050 cada conversación).
//
// 🔑 SE PUEDEN RECUPERAR, y esto es lo importante: su identificador NO se perdió.
// Quedó escrito en los logs de Render, que sobreviven a los despliegues:
//
//     buscar en los logs de Render:  SIN 'from'
//     y copiar el "user_id":"CO.…" de cada payload
//
// ⏰ TIENE RELOJ: la ventana de 24h de Meta se cuenta desde el último mensaje del
// cliente. Los suyos son de las 09:59-12:11, así que se cierra a esa misma hora
// del día siguiente. Pasado eso solo se les puede escribir con plantilla aprobada.
//
// A diferencia de /enviar-prueba, esto GUARDA el mensaje en el historial de la
// conversación: así, cuando el cliente conteste, el bot sabe qué se le dijo y
// sigue la charla en vez de arrancar de cero.
// ============================================================================
app.get("/recuperar-cliente", async (req, res) => {
  // 🔴 PANEL_TOKEN, no VERIFY_TOKEN. Esta ruta ESCRIBE: manda mensajes de
  // WhatsApp como BikerPro. Quedó con VERIFY_TOKEN por un cruce de ramas y eso
  // la dejó abierta a internet con un valor que está publicado en el repo.
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);

  const id = idDestino(req.query.id || "");
  if (!id) {
    return res.status(400).json({
      error: "Falta ?id= con el identificador del cliente.",
      comoObtenerlo:
        "En los logs de Render, buscá  SIN 'from'  y copiá el valor de \"user_id\" de cada payload.",
      ejemplo: "/recuperar-cliente?token=...&id=CO.1098944123092301",
    });
  }

  // El texto arranca la conversación de nuevo sin echarle la culpa al cliente ni
  // dar explicaciones técnicas que no le importan.
  const msg =
    (req.query.msg || "").toString().trim() ||
    "¡Hola! 🏍️ Te escribo de *BikerPro*. Vi que nos habías escrito y se nos cayó la " +
      "conversación por un problema nuestro, mil disculpas 🙏\n\n" +
      "El conjunto impermeable de 4 piezas es PVC siliconado calibre 8 con costura " +
      "termosellada, y el pago es *contraentrega*: pagás cuando lo tenés en las manos.\n\n" +
      "¿Para qué ciudad sería? Te cotizo el envío ya mismo 📦";

  const envio = await sendText(id, msg);

  if (envio.ok) {
    // Queda en el historial para que el bot retome con contexto.
    store.pushMsg(id, "assistant", msg);
    anotarEvento({ tipo: "cliente-recuperado", para: id, messageId: envio.messageId });
    console.log(`🎯 Mensaje de recuperación enviado a ${id} (id ${envio.messageId})`);
  } else {
    anotarEvento({
      tipo: "recuperacion-fallida",
      para: id,
      error: JSON.stringify(envio.body?.error || envio.body).slice(0, 180),
    });
  }

  const code = envio.body?.error?.code;
  res.json({
    para: id,
    esClienteSinTelefono: esBsuid(id),
    ok: envio.ok,
    messageId: envio.messageId,
    lectura: envio.ok
      ? "🟢 Enviado. Cuando conteste, el bot retoma la conversación con contexto y ya aparece bien en el panel."
      : code === 131047 || code === 470
      ? "🔴 Se cerró la ventana de 24h: ya no se le puede escribir texto libre, solo plantilla aprobada. Este lead se perdió."
      : "🔴 No se pudo enviar. El detalle crudo de Meta va abajo.",
    metaDijo: envio.ok ? undefined : envio.body?.error || envio.body,
  });
});

// ============================================================================
// GET /limpiar-conversaciones-rotas?token=...[&aplicar=1]
//
// 🔴 LIMPIA LA BASURA QUE DEJÓ EL BUG DE LOS CLIENTES SIN TELÉFONO.
//
// Antes del arreglo, un cliente con username entraba sin `from`, y el bot
// guardaba su conversación bajo la clave literal `undefined`. Medido en
// producción el 22-sep: UNA conversación llamada "undefined" con 12 mensajes.
//
// Y el daño no era solo cosmético: TODOS esos clientes caían en la MISMA
// conversación, así que el bot leía el historial de uno y le contestaba a otro.
// Se ve en los mensajes reales: al segundo cliente que escribió "Hola, quiero
// más información" le respondió "Ya te he dado todos los detalles técnicos y el
// catálogo, para no dar más vueltas...". A un cliente nuevo. Su primer mensaje.
//
// Sin `aplicar=1` solo muestra qué haría.
// ============================================================================
app.get("/limpiar-conversaciones-rotas", (req, res) => {
  // 🔴 PANEL_TOKEN, no VERIFY_TOKEN: con `aplicar=1` esta ruta BORRA datos.
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);

  const todas = store.todasLasConversaciones();
  // Claves que no son ni un teléfono ni un BSUID: basura del bug.
  const rotas = Object.keys(todas).filter(
    (k) => k === "undefined" || k === "null" || k === "" || k === "false"
  );

  const detalle = rotas.map((k) => ({
    clave: k,
    mensajes: (todas[k]?.messages || []).length,
    primero: todas[k]?.messages?.[0]?.content?.slice(0, 60),
  }));

  const out = {
    conversacionesTotales: Object.keys(todas).length,
    rotasEncontradas: rotas.length,
    detalle,
    porQue:
      "Estas conversaciones son de clientes con nombre de usuario de WhatsApp que entraron " +
      "antes del arreglo. Todos quedaron mezclados en la misma, así que el bot le contestaba " +
      "a uno con el historial de otro. Ya no se puede saber quién era cada uno: el identificador " +
      "se perdió. Borrarlas evita que el bot siga arrastrando ese historial.",
  };

  if (req.query.aplicar === "1") {
    for (const k of rotas) store.borrarConversacion(k);
    out.aplicado = true;
    out.nota = `🟢 Borradas ${rotas.length} conversación(es) rota(s).`;
    anotarEvento({ tipo: "conversaciones-rotas-borradas", cuantas: rotas.length });
  } else {
    out.nota = rotas.length
      ? "PREVISUALIZACIÓN: no se borró nada. Para aplicarlo agregá &aplicar=1 a la URL."
      : "🟢 No hay conversaciones rotas. Nada que limpiar.";
  }

  res.json(out);
});

// ============================================================================
// 💬 GET /chats-de-producto — las conversaciones de UN producto, para auditarlas
//
// 24-oct: para revisar los primeros chats de los radios sin abrir el panel una
// conversación a la vez. Solo lectura. El teléfono sale enmascarado (últimos 4).
// ⚠️ Los mensajes sí traen lo que escribió el cliente (nombre, dirección): por
// eso el Action que lo lee CIFRA la salida y no la imprime en claro en el log.
// ============================================================================
app.get("/chats-de-producto", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  try {
    const producto = String(req.query.producto || "");
    const horas = Math.min(24 * 14, Math.max(1, Number(req.query.horas) || 24));
    const desde = Date.now() - horas * 3600 * 1000;
    const catalogo = require("./catalogo");
    const salida = [];
    for (const [tel, c] of Object.entries(store.todasLasConversaciones())) {
      const msgs = (c && c.messages) || [];
      const ultimo = msgs.length ? msgs[msgs.length - 1].at || 0 : 0;
      if (ultimo < desde) continue;
      const delAnuncio = catalogo.productoDelAnuncio(c.anuncio || null);
      const prod = c.productoActivo || delAnuncio || null;
      if (producto && prod !== producto && delAnuncio !== producto) continue;
      salida.push({
        tel: "…" + String(tel).slice(-4),
        // 10-dic: con ids=1 se devuelve el id del chat (el mismo de /chat?id=)
        // para poder reactivar el bot en lote desde chats_cli. Detrás del token.
        ...(req.query.ids === "1" ? { id: tel } : {}),
        producto: prod,
        anuncio_id: (c.anuncio && (c.anuncio.source_id || c.anuncio.anuncio_id)) || "",
        pausado: Boolean(c.paused),
        mensajes: msgs.map((m) => ({ role: m.role, at: m.at, por: m.por || "", content: m.content })),
      });
    }
    salida.sort((a, b) => (b.mensajes.at(-1)?.at || 0) - (a.mensajes.at(-1)?.at || 0));
    res.json({ producto, horas, conversaciones: salida.length, chats: salida });
  } catch (e) {
    res.status(500).send("Error: " + esc(e.message));
  }
});

// Pedidos en CSV, para tener una copia propia fuera de Render
app.get("/pedidos.csv", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  try {
    res
      .set("Content-Type", "text/csv; charset=utf-8")
      .set("Content-Disposition", `attachment; filename="pedidos-bikerpro-${resumen.hoyBogota()}.csv"`)
      .send("\uFEFF" + resumen.pedidosCSV()); // BOM para que Excel lea los acentos
  } catch (e) {
    res.status(500).send("Error: " + esc(e.message));
  }
});

// ============================================================================
// POST /responder  — contestarle a un cliente DESDE EL NÚMERO DEL BOT
//
// POR QUÉ EXISTE: el panel tenía un enlace `wa.me` para "responder por WhatsApp",
// y estaba MAL. El número del bot vive en la Cloud API, no en la app del
// celular del dueño, así que ese enlace abría SU WhatsApp personal y le habría
// escrito al cliente desde otro número — el cliente vería un desconocido en vez
// de BikerPro.
//
// Para hablar como el negocio, el mensaje tiene que salir por la Cloud API.
// Este endpoint hace eso, y además PAUSA el bot en ese chat para que no le
// conteste encima al humano.
// ============================================================================
// 🔴 ANTIDUPLICADOS (22-sep). El dueño mandó su Nequi y el panel no le confirmó
// nada, así que le dio enviar 2-3 veces. Resultado medido en /eventos: dos
// mensajes idénticos al MISMO SEGUNDO, los dos entregados y leídos. El cliente
// recibió los datos de pago dos veces.
// Esto es un candado del lado del servidor: aunque el navegador mande el
// formulario dos veces, el cliente recibe UNO.
const ENVIOS_RECIENTES = new Map(); // "tel|texto" -> timestamp
const VENTANA_DUPLICADO_MS = 90 * 1000;

function esDuplicado(to, texto) {
  const clave = `${to}|${texto}`;
  const ahora = Date.now();
  // Limpieza de entradas viejas para que el mapa no crezca sin control
  for (const [k, t] of ENVIOS_RECIENTES) {
    if (ahora - t > VENTANA_DUPLICADO_MS) ENVIOS_RECIENTES.delete(k);
  }
  if (ENVIOS_RECIENTES.has(clave)) return true;
  ENVIOS_RECIENTES.set(clave, ahora);
  return false;
}

// ============================================================================
// POST /enviar-documento — envía un PDF crudo por WhatsApp a uno o más números
// (útil para enviar guías originales y manifiestos directo al dueño/bodega).
// ============================================================================
app.post("/enviar-documento", express.raw({ type: "application/pdf", limit: "40mb" }), async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  if (!Buffer.isBuffer(req.body) || !req.body.length) {
    return res.status(400).json({ ok: false, error: "Falta el PDF en el cuerpo." });
  }
  const rawTo = String(req.query.to || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!rawTo.length) {
    return res.status(400).json({ ok: false, error: "Falta el parámetro ?to=573..." });
  }
  const filename = String(req.query.filename || "documento.pdf").replace(/[^\w.\-() ]+/g, "_");
  const caption = String(req.query.caption || "").trim();

  const resultados = [];
  for (const num of rawTo) {
    const to = idDestino(num);
    if (!to) {
      resultados.push({ to: num, ok: false, error: "número inválido" });
      continue;
    }
    const conv = store.getConv(to);
    const ultimo = (conv && conv.ultimoDelCliente) || 0;
    const ventanaAbierta = ultimo > 0 && Date.now() - ultimo < 24 * 60 * 60 * 1000;
    const envio = ventanaAbierta
      ? await sendPdf(to, req.body, filename, caption)
      : await sendPdfPorPlantilla(to, req.body, filename, PLANTILLA_GUIA, PLANTILLA_IDIOMA);
    resultados.push({
      to,
      ok: Boolean(envio.ok),
      porPlantilla: Boolean(envio.porPlantilla),
      messageId: envio.messageId || null,
      error: envio.ok ? null : motivoDeEnvio(envio),
    });
  }
  const enviadas = resultados.filter((r) => r.ok).length;
  res.json({ ok: enviadas > 0, enviadas, total: resultados.length, resultados });
});

app.post("/responder", async (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) {
    return res.sendStatus(403);
  }
  const to = idDestino(req.body?.to);
  const texto = String(req.body?.texto || "").trim();
  const comoJson = req.query.json === "1" || req.body?.json === "1";
  if (!to || !texto) {
    return comoJson
      ? res.status(400).json({ ok: false, error: "Falta el número o el texto." })
      : res.status(400).send("Falta el número o el texto.");
  }

  if (esDuplicado(to, texto)) {
    console.log(`⏭️  Duplicado bloqueado a ${to}: "${texto.slice(0, 60)}"`);
    anotarEvento({ tipo: "duplicado-bloqueado", para: to, texto: texto.slice(0, 60) });
    const aviso = "Ese mismo mensaje ya se envió hace unos segundos. No se envió de nuevo.";
    return comoJson
      ? res.json({ ok: true, duplicado: true, aviso })
      : res.redirect(`/panel?token=${encodeURIComponent(PANEL_TOKEN)}&r=${encodeURIComponent(aviso)}#c${to}`);
  }

  const envio = await sendText(to, texto);

  if (envio.ok) {
    // Queda en el historial como mensaje del negocio, así el bot lo ve como
    // contexto y no repite lo que ya dijo el humano.
    // `por: "humano"` es lo que permite saber después que este chat lo contestó
    // una persona y no el bot. De eso sale el "ya lo atendí" del panel: sin la
    // marca, la respuesta del dueño es indistinguible de la del bot.
    store.pushMsg(to, "assistant", texto, { por: "humano" });
    // Y el bot se calla en ese chat: dos voces contestando confunden al cliente.
    store.setPaused(to, true);
    anotarEvento({ tipo: "respuesta-humana", para: to, texto: texto.slice(0, 80) });
    console.log(`👤 Respuesta manual a ${to}: "${texto.slice(0, 80)}"`);
  } else {
    anotarEvento({
      tipo: "respuesta-humana-fallida",
      para: to,
      error: JSON.stringify(envio.body?.error || envio.body).slice(0, 180),
    });
  }

  const motivo = envio.ok
    ? ""
    : (envio.body?.error?.code === 131047 || envio.body?.error?.code === 470)
    ? "Pasaron más de 24h desde el último mensaje del cliente. Meta no permite texto libre; solo plantilla aprobada."
    : envio.body?.error?.message || "No se pudo enviar.";

  // Si el panel lo pidió por fetch, responder JSON: así NO se recarga la página
  // y la conversación abierta no se cierra.
  if (comoJson) {
    return res.json({
      ok: envio.ok,
      error: motivo || undefined,
      messageId: envio.messageId,
      hora: new Date().toLocaleTimeString("es-CO", { timeZone: "America/Bogota", hour: "2-digit", minute: "2-digit" }),
    });
  }

  // Si el mensaje se mandó desde la pantalla del chat, se vuelve ahí y no al
  // panel: el dueño está mirando ESE cliente y perder el contexto es un paso
  // más para nada.
  if (req.body?.volver === "chat") {
    return res.redirect(
      `/chat?token=${encodeURIComponent(PANEL_TOKEN)}&id=${encodeURIComponent(to)}` +
        `&r=${envio.ok ? "ok" : encodeURIComponent(motivo)}`
    );
  }

  res.redirect(
    `/panel?token=${encodeURIComponent(PANEL_TOKEN)}&r=${envio.ok ? "ok" : encodeURIComponent(motivo)}#c${to}`
  );
});

// ============================================================================
// 📨 POST /enviar-plantilla — reabrir una conversación con la ventana cerrada
//
// 27-oct: clientes de radios que dieron sus datos y quedaron sin respuesta
// pasaron las 72h del seguimiento automático. Pasadas las 24h, Meta solo deja
// mandar una plantilla aprobada. Este botón manda la de seguimiento del producto.
//
// 🔒 Solo acepta plantillas de SEGUIMIENTO que el bot ya tiene configuradas
// (las de cada producto + las generales): no se puede mandar cualquier plantilla
// a cualquier número desde un formulario.
// ============================================================================
app.post("/enviar-plantilla", async (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  const to = idDestino(req.body?.to);
  const plantilla = String(req.body?.plantilla || "").trim();
  const catalogo = require("./catalogo");
  const seguimiento = require("./seguimiento");
  const permitidas = new Set(
    [
      process.env.SEGUIMIENTO_PLANTILLA_2 || "seguimiento_impermeable",
      process.env.SEGUIMIENTO_PLANTILLA_3 || "seguimiento_impermeable",
      ...Object.values(catalogo.PRODUCTOS)
        .filter((f) => f.seguimientoPlantillaEnv)
        .map((f) => seguimiento.plantillaDe(f.id, "")),
    ].filter(Boolean)
  );
  const volver = (r) =>
    res.redirect(
      `/chat?token=${encodeURIComponent(PANEL_TOKEN)}&id=${encodeURIComponent(to || "")}&r=${encodeURIComponent(r)}`
    );
  if (!to || !plantilla) return volver("Falta el número o la plantilla.");
  if (!permitidas.has(plantilla)) return volver(`La plantilla "${plantilla}" no es una de seguimiento configurada.`);
  if (esDuplicado(to, "plantilla:" + plantilla)) return volver("Ya se mandó hace un momento: no se repite.");

  const envio = await sendTemplate(to, plantilla, PLANTILLA_IDIOMA);
  if (envio && envio.ok) {
    store.pushMsg(to, "assistant", `[plantilla ${plantilla} enviada desde el panel]`, { por: "humano" });
    anotarEvento({ tipo: "plantilla-manual", para: to, plantilla, messageId: envio.messageId });
    console.log(`📨 Plantilla ${plantilla} enviada a ${to} desde el panel`);
    return volver("ok");
  }
  const detalle = JSON.stringify((envio && (envio.body?.error || envio.body)) || "sin respuesta").slice(0, 200);
  anotarEvento({ tipo: "plantilla-manual-fallida", para: to, plantilla, error: detalle });
  return volver(`Meta rechazó la plantilla: ${detalle}`);
});

// ============================================================================
// POST /anular y POST /reactivar — quitar de las ventas un pedido que no existe
//
// DE DÓNDE SALE (23-sep): el bot tomó como venta nueva a un cliente que ya tenía
// su guía. El candado nuevo evita los próximos, pero el que ya estaba guardado
// seguía contando. El dueño: *"todavía me sigue saliendo duplicada la de uno de
// los clientes... necesito que lo corrijas bien en general"*.
//
// 🔑 ANULA, NO BORRA. El pedido queda en el archivo con el motivo y la fecha, y
// deja de contar en todas las pantallas a la vez porque el filtro está en
// store.todosLosPedidos(). Un pedido borrado es contabilidad que desaparece.
// ============================================================================
app.post("/anular", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  const fecha = String(req.body?.fecha || "");
  const motivo = String(req.body?.motivo || "anulado desde el panel");
  const r = store.anularPedido(fecha, motivo);
  const aviso = r
    ? `🚫 Pedido de ${r.nombre || "?"} anulado. Ya no cuenta como venta.`
    : "No se encontró ese pedido.";
  anotarEvento({ tipo: r ? "pedido-anulado" : "pedido-anular-fallido", fecha, motivo });
  res.redirect(`/panel?token=${encodeURIComponent(PANEL_TOKEN)}&r=${encodeURIComponent(aviso)}`);
});

// ============================================================================
// ✅ "LA PLATA ENTRÓ": EL BOTÓN QUE DESBLOQUEA UN PEDIDO ANTICIPADO
//
// Un pedido con pago anticipado queda frenado por el motivo de revisión
// `pago_anticipado_sin_verificar` hasta que alguien confirme que la
// transferencia está en la cuenta. Esto es ese "alguien".
//
// 🔑 NO LO PUEDE HACER EL BOT. El bot lee una captura; una captura se puede
// editar, puede ser de otro pago o de uno que se reversó. Lo único que cuenta es
// que el dueño mire el banco. Por eso es una acción manual y queda firmada.
// ============================================================================
// ============================================================================
// ✅ "ESA GUÍA YA LA MANDÉ YO" — saca el pedido de la cola de despacho
//
// DE DÓNDE SALE (9-oct): *"a Yordy ya se le envió la guía y sigue saliendo en
// despachar, ¿por qué?"*. Porque el pedido solo se marcaba despachado cuando el
// BOT mandaba la guía. Si salió por fuera, no había forma de decírselo.
//
// ⚠️ NO LE MANDA NADA AL CLIENTE — la guía ya se envió. Para que el bot la
// mande está /guias/asignar; esto es lo contrario: solo registrar.
// ============================================================================
// ============================================================================
// 🔄 CONCILIAR: arreglar de una vez los pedidos cuya guía ya salió
//
// Las guías enviadas y los pedidos son dos archivos distintos y se pueden
// contradecir (caso Yordy, 9-oct: la guía salió a las 4:38 p.m. y el pedido
// siguió en "pendientes de despachar"). Esto cruza los dos y cierra los que
// tengan una guía realmente enviada a su teléfono.
//
// ⚠️ No le escribe nada a ningún cliente, y solo toca pedidos SIN guía a los
// que les encuentra una guía ya enviada. No puede marcar algo que no salió.
// ============================================================================
// TikTok: misma regla que Meta (pedido despachado = venta). TikTok descarta
// eventos repetidos con el mismo event_id; el Set evita llamadas de más.
const tiktokPedidosAvisados = new Set();
function dispararTiktokSiAplica(refPedido) {
  if (!refPedido || !tiktokEventos.estaActivo()) return;
  try {
    const pedido = store.todosLosPedidos().find((p) => p && (p.id === refPedido || p.fecha === refPedido));
    if (!pedido || pedido.anulado) return;
    const clave = String(pedido.id || pedido.fecha);
    if (tiktokPedidosAvisados.has(clave)) return;
    const atrib = store.atribucionDe(pedido.telefono_chat);
    if (!atrib || atrib.source_type !== "tiktok" || !(atrib.tt_visita || atrib.ttclid)) return;
    const visita = tiktokPuente.buscarVisita(atrib.tt_visita) || { ttclid: atrib.ttclid };
    tiktokPedidosAvisados.add(clave);
    tiktokEventos
      .enviar("PlaceAnOrder", {
        eventId: `pedido-${clave}`,
        visita,
        telefono: pedido.telefono_chat,
        valor: pedido.total,
        codigo: String(atrib.source_id || "").replace(/^tiktok:/, ""),
      })
      .catch(() => {});
  } catch (e) {
    console.warn(`⚠️  Error preparando TikTok PlaceAnOrder para ${refPedido}: ${e.message}`);
  }
}

function dispararCapiSiAplica(refPedido) {
  dispararTiktokSiAplica(refPedido);
  if (!refPedido || !metaCapi.estaActivo()) return;
  try {
    const pedido = store.todosLosPedidos().find((p) => p && (p.id === refPedido || p.fecha === refPedido));
    if (!pedido || pedido.capiEnviado || pedido.anulado) return;
    const ctwaClid = pedido.ctwa_clid || store.atribucionDe(pedido.telefono_chat)?.ctwa_clid || null;
    if (!ctwaClid) return;
    metaCapi
      .enviarPurchase(pedido, {
        ctwaClid,
        onResult: (r) => store.marcarCapiEnviado(pedido.id || pedido.fecha, r),
      })
      .catch(() => {});
  } catch (e) {
    console.warn(`⚠️  Error preparando CAPI para ${refPedido}: ${e.message}`);
  }
}

app.get("/meta-capi/estado", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  const cfg = metaCapi.getConfig();
  const pedidos = store.todosLosPedidos();
  const convs = store.todasLasConversaciones();
  const despachados = pedidos.filter((p) => p && p.guia && !p.anulado);
  const conClid = despachados.filter((p) => p.ctwa_clid || convs[p.telefono_chat]?.anuncio?.ctwa_clid);
  const enviados = despachados.filter((p) => p.capiEnviado);
  const conError = despachados.filter((p) => !p.capiEnviado && p.capiError);
  res.json({
    ok: true,
    activo: metaCapi.estaActivo(),
    datasetId: cfg.datasetId || null,
    pageId: cfg.pageId || null,
    modoPrueba: Boolean(cfg.testEventCode),
    version: cfg.version,
    despachados: despachados.length,
    conCtwaClid: conClid.length,
    capiEnviados: enviados.length,
    conError: conError.length,
    ultimoError: conError.length ? conError[conError.length - 1].capiError : null,
  });
});

app.post("/meta-capi/reenviar", async (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  if (!metaCapi.estaActivo()) return res.status(400).json({ ok: false, error: "Meta CAPI no está activo." });
  const dias = Math.min(7, Math.max(1, Number(req.body?.dias || req.query.dias || 7)));
  const corte = Date.now() - dias * 86400 * 1000;
  const pedidos = store.todosLosPedidos();
  const convs = store.todasLasConversaciones();
  const elegibles = pedidos.filter((p) => {
    if (!p || !p.guia || p.anulado || p.capiEnviado) return false;
    const t = Date.parse(p.despachadoEl || p.fecha || "") || 0;
    if (t < corte) return false;
    const clid = p.ctwa_clid || convs[p.telefono_chat]?.anuncio?.ctwa_clid;
    return Boolean(clid);
  });
  let enviados = 0;
  let fallidos = 0;
  const errores = [];
  for (const p of elegibles) {
    const clid = p.ctwa_clid || convs[p.telefono_chat]?.anuncio?.ctwa_clid;
    const r = await metaCapi.enviarPurchase(p, {
      ctwaClid: clid,
      onResult: (resCapi) => store.marcarCapiEnviado(p.id || p.fecha, resCapi),
    });
    if (r && r.ok && !r.skipped) enviados++;
    else if (!r?.skipped) {
      fallidos++;
      if (errores.length < 10) errores.push({ nombre: p.nombre, error: r?.error || "error" });
    }
  }
  res.json({ ok: true, dias, elegibles: elegibles.length, enviados, fallidos, errores });
});

app.post("/conciliar-guias", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  const arreglados = store.conciliarGuiasConPedidos();
  for (const a of arreglados) dispararCapiSiAplica(a.id || a.fecha);
  const aviso = arreglados.length
    ? `🔄 ${arreglados.length} pedido(s) salieron de la cola porque su guía ya se había enviado: ` +
      arreglados.map((a) => `${a.nombre} (${a.guia})`).join(", ")
    : "No había ningún pedido con la guía ya enviada sin marcar. Todo cuadra.";
  anotarEvento({ tipo: "guias-conciliadas", cuantos: arreglados.length });
  res.redirect(`/panel?token=${encodeURIComponent(PANEL_TOKEN)}&r=${encodeURIComponent(aviso)}#pendientes`);
});

app.post("/marcar-despachado", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  const ref = String(req.body?.fecha || req.body?.id || "");
  const r = store.marcarDespachadoAMano(ref, req.body?.guia);
  if (r) dispararCapiSiAplica(r.id || r.fecha);
  const aviso = r
    ? `✅ ${r.nombre || "El pedido"} salió de la cola de despacho (guía ${r.guia}). No se le escribió al cliente.`
    : "No se encontró ese pedido.";
  anotarEvento({ tipo: r ? "despachado-a-mano" : "despachado-a-mano-fallido", fecha: ref, guia: r?.guia });
  res.redirect(`/panel?token=${encodeURIComponent(PANEL_TOKEN)}&r=${encodeURIComponent(aviso)}#pendientes`);
});

// ↩️ Deshacer lo de arriba. Marcar de más esconde un pedido que nadie va a
// despachar, así que tiene que haber vuelta atrás.
app.post("/desmarcar-despachado", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  const ref = String(req.body?.fecha || req.body?.id || "");
  const r = store.desmarcarDespachado(ref);
  const aviso = r
    ? `↩️ ${r.nombre || "El pedido"} volvió a pendientes de despachar.`
    : "No se pudo deshacer: ese pedido no estaba marcado a mano.";
  anotarEvento({ tipo: "despacho-a-mano-deshecho", fecha: ref });
  res.redirect(`/panel?token=${encodeURIComponent(PANEL_TOKEN)}&r=${encodeURIComponent(aviso)}#pendientes`);
});

// ✅ "Ya lo revisé": pasa a LISTO un pedido que el bot dejó en REVISAR.
app.post("/aprobar-revision", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  const ref = String(req.body?.fecha || req.body?.id || "");
  const r = store.aprobarRevision(ref, String(req.body?.quien || "el dueño"));
  const sigue = r ? store.textoDeRevision(r) : "";
  const aviso = !r
    ? "No se pudo: el pedido no existe, está anulado o no tiene nada que aprobar."
    : sigue
    ? `✅ Revisión de ${r.nombre || "?"} aprobada, pero sigue frenado: ${sigue}`
    : `✅ ${r.nombre || "?"} pasó a LISTO. Ya sale en la cola de despacho.`;
  anotarEvento({ tipo: r ? "revision-aprobada" : "revision-aprobar-fallida", fecha: ref });
  if (req.body?.volver === "chat" && req.body?.chat) {
    return res.redirect(
      `/chat?token=${encodeURIComponent(PANEL_TOKEN)}&id=${encodeURIComponent(String(req.body.chat))}` +
        `&r=${encodeURIComponent(aviso)}`
    );
  }
  res.redirect(`/panel?token=${encodeURIComponent(PANEL_TOKEN)}&r=${encodeURIComponent(aviso)}#pendientes`);
});

app.post("/pago-verificado", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  const ref = String(req.body?.fecha || req.body?.id || "");
  const r = store.marcarPagoVerificado(ref, String(req.body?.quien || "el dueño"));
  const aviso = r
    ? `✅ Pago de ${r.nombre || "?"} verificado por $${Number(r.total || 0).toLocaleString("es-CO")}. ` +
      `Ya se puede despachar.`
    : "No se encontró ese pedido.";
  anotarEvento({ tipo: r ? "pago-verificado" : "pago-verificar-fallido", fecha: ref });
  // Si se marcó desde la pantalla del chat, se vuelve ahí.
  if (req.body?.volver === "chat" && req.body?.chat) {
    return res.redirect(
      `/chat?token=${encodeURIComponent(PANEL_TOKEN)}&id=${encodeURIComponent(String(req.body.chat))}` +
        `&r=${encodeURIComponent(aviso)}`
    );
  }
  res.redirect(`/panel?token=${encodeURIComponent(PANEL_TOKEN)}&r=${encodeURIComponent(aviso)}`);
});

app.post("/reactivar", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN && req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  const fecha = String(req.body?.fecha || "");
  const r = store.reactivarPedido(fecha);
  const aviso = r
    ? `↩️ Pedido de ${r.nombre || "?"} reactivado. Vuelve a contar como venta.`
    : "No se encontró ese pedido.";
  anotarEvento({ tipo: r ? "pedido-reactivado" : "pedido-reactivar-fallido", fecha });
  res.redirect(`/panel?token=${encodeURIComponent(PANEL_TOKEN)}&r=${encodeURIComponent(aviso)}`);
});

// POST /pausar — prender o apagar el bot en UN chat
// Sirve para retomar: cuando el humano termina, devuelve el chat al bot.
app.post("/pausar", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN) return res.sendStatus(403);
  const tel = idDestino(req.body?.tel);
  const valor = String(req.body?.valor) === "1";
  if (!tel) return res.status(400).send("Falta el número.");
  store.setPaused(tel, valor);
  anotarEvento({ tipo: valor ? "bot-pausado" : "bot-reactivado", para: tel });
  res.redirect(`/panel?token=${encodeURIComponent(PANEL_TOKEN)}#c${tel}`);
});

// ============================================================================
// POST /atendido — "esto ya lo resolví, sacalo de la lista"
//
// POR QUÉ EXISTE: la mayoría de los chats se marcan solos (si se contesta desde
// `/chat`, queda registrado). Pero el dueño resuelve mucho POR FUERA del panel:
// llama por teléfono — así mantiene el rechazo en 5,0% (0-AF) — o simplemente ya
// no hace falta contestar. Sin este botón esos chats se quedan en la lista para
// siempre, que es exactamente la queja del 25-sep.
//
// ⚠️ NO es un "ocultar". Se guarda la HORA, y si el cliente vuelve a escribir
// después el chat reaparece solo. Un chat silenciado a mano para siempre sería
// una venta perdida en silencio.
// ============================================================================
app.post("/atendido", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN) return res.sendStatus(403);
  const tel = idDestino(req.body?.tel);
  if (!tel) return res.status(400).send("Falta el número.");
  const deshacer = String(req.body?.deshacer) === "1";

  if (deshacer) {
    store.desmarcarAtendido(tel);
    anotarEvento({ tipo: "atendido-deshecho", para: tel });
  } else {
    store.marcarAtendido(tel, "dueño");
    anotarEvento({ tipo: "atendido-a-mano", para: tel });
  }

  if (req.query.json === "1" || req.body?.json === "1") {
    return res.json({ ok: true, atendido: !deshacer });
  }
  res.redirect(`/panel?token=${encodeURIComponent(PANEL_TOKEN)}#c${tel}`);
});

// ============================================================================
// POST /pedido-manual — registrar una venta que el bot no pudo capturar
//
// DE DÓNDE SALE (25-sep). El dueño: "un chat que escribió hace como 30 minutos
// y lo marcó el bot como atender humano, y ya el señor dijo que sí. ¿Cómo hago
// para que quede marcado como venta? No sé por qué no se marcó solo."
//
// 🔴 POR QUÉ NO SE MARCÓ SOLO, y es un hueco estructural: cuando un chat pasa a
// modo humano, el webhook hace `continue` ANTES de llamar a la IA:
//
//     if (store.isPaused(from)) { ...; continue; }
//
// El bloque ##ORDER## lo emite la IA. Si la IA no corre, no hay bloque, y por lo
// tanto NO HAY VENTA REGISTRADA — pase lo que pase en la conversación.
//
// O sea: **todo chat escalado a humano pierde la captura automática del pedido.**
// Y son justo los chats más calientes, los que el dueño atiende a mano porque
// ahí cierra mejor. Las ventas existían en WhatsApp y no en la contabilidad:
// CPA, cierre y share de 2 unidades quedaban todos subestimados.
//
// ⛔ NO se arregla dejando que la IA corra en chats pausados: el sentido de
// pausar es que no contesten dos voces a la vez, y eso ya costó clientes.
// Se arregla dándole al dueño la forma de registrar la venta él.
// ============================================================================
app.post("/pedido-manual", async (req, res) => {
  const b = req.body || {};
  if (b.token !== PANEL_TOKEN) return res.sendStatus(403);

  const chat = idDestino(b.telefono_chat) || String(b.telefono_chat || "").trim();
  const nombre = String(b.nombre || "").trim();
  const ciudad = String(b.ciudad || "").trim();
  if (!chat || !nombre || !ciudad) {
    return res.status(400).json({
      ok: false,
      error: "Hacen falta el nombre y la ciudad (el chat se toma del enlace).",
    });
  }

  const unidades = Math.max(1, Number(b.unidades) || 1);
  const productoId = String(b.producto || "").trim() || undefined;
  const catalogo = require("./catalogo");
  // El total es opcional: si no se pone, se calcula con el tarifario. Así no hay
  // que acordarse de la banda de cada ciudad a las 3 de la mañana.
  let total = Number(String(b.total || "").replace(/[^\d]/g, "")) || 0;
  let totalCalculado = false;
  if (!total) {
    if (!productoId || productoId === "impermeable") {
      const q = fletes.cotizar(ciudad, unidades);
      if (q && q.total) {
        total = q.total;
        totalCalculado = true;
      }
    } else {
      const ficha = catalogo.de(productoId);
      if (ficha) {
        const q = fletes.cotizar(ciudad, 1);
        if (q && q.banda) {
          // 🔴 25-nov: `precioDe` devuelve un OBJETO ({precio, uds, ...}), no un
          // número. Sumarlo al flete daba "[object Object]25100" como total, y
          // ese texto hacía NaN el recaudo del día entero en el panel ($0).
          const precio = catalogo.precioDe(productoId, unidades);
          const precioBase = precio && !precio.fueraDeTabla ? Number(precio.precio) : NaN;
          const fleteVal = Number(catalogo.envioDe(productoId, q.banda, unidades));
          if (Number.isFinite(precioBase) && precioBase > 0 && Number.isFinite(fleteVal) && fleteVal >= 0) {
            total = precioBase + fleteVal;
            totalCalculado = true;
          }
        }
      }
    }
  }
  if (!Number.isFinite(Number(total))) total = 0; // nunca se guarda un total que no es número
  if (!total) {
    return res.status(400).json({
      ok: false,
      error:
        `No pude calcular el total para "${ciudad}" (puede ser zona de difícil acceso o un ` +
        `nombre que existe en varios departamentos). Escribilo a mano.`,
    });
  }

  // Sale por el MISMO camino que un pedido del bot: así hereda el id único, el
  // candado antiduplicados, la atribución del anuncio, la del seguimiento y la
  // red de seguridad del log. Un pedido a mano que se guarde distinto sería un
  // pedido que las auditorías no ven.
  const guardado = store.saveOrder({
    nombre,
    celular: String(b.celular || "").replace(/\D/g, ""),
    ciudad,
    direccion: String(b.direccion || "").trim(),
    talla: String(b.talla || "").trim(),
    color: String(b.color || "").trim(),
    pago: String(b.pago || "contraentrega").trim(),
    total,
    telefono_chat: chat,
    producto: productoId,
    unidades,
    // Queda marcado para siempre: una venta cargada a mano no se puede
    // confundir con una que el bot cerró solo, o el cierre del bot se infla.
    origen: "manual",
    registrado_por: "dueño",
    // recompra=1: el cliente ya compró lo mismo antes y ahora pide OTRO igual.
    // Sin esto, el antiduplicados lo toma por el pedido viejo y no lo guarda.
    ...(String(b.recompra || "") === "1" ? { compra_adicional: true } : {}),
  });

  if (guardado && guardado.duplicadoIgnorado) {
    return res.status(409).json({
      ok: false,
      error: "Ya existe un pedido igual de este cliente. No se guardó otro.",
      pedido: guardado,
    });
  }

  // Ya compró: se le corta el seguimiento y sale de la lista de pendientes.
  store.marcarComprado(chat);
  store.marcarAtendido(chat, "dueño");
  anotarEvento({ tipo: "pedido-manual", para: chat, total, porQue: "chat en modo humano" });
  console.log(`🟢 PEDIDO A MANO: ${nombre} · ${ciudad} · $${total} (chat ${chat})`);

  if (req.query.json === "1" || b.json === "1") {
    return res.json({ ok: true, pedido: guardado, totalCalculado });
  }
  res.redirect(`/chat?token=${encodeURIComponent(PANEL_TOKEN)}&id=${encodeURIComponent(chat)}&venta=ok`);
});

// ============================================================================
// GET /plantillas — ¿cuáles de las 6 plantillas van a funcionar de verdad?
//
// POR QUÉ EXISTE (25-sep): el resumen del cierre se mandó dos noches seguidas,
// Meta respondió 200 con id las dos veces, y nunca llegó. Desde el código no se
// puede saber por qué: que el bot arme bien el envío no dice nada sobre si la
// plantilla existe, está aprobada, en qué idioma quedó, cuántas variables tiene
// o en qué categoría la puso Meta. Eso vive en la cuenta y hay que preguntarlo.
//
// Devuelve, por cada plantilla que el bot usa: su estado real en Meta, el
// problema si lo hay, y QUÉ HACER para arreglarlo. Más los fallos de entrega
// guardados, que es donde Meta explica lo que descartó.
// ============================================================================
app.get("/plantillas", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  try {
    const diag = await plantillas.diagnosticar();
    res.json({
      ...diag,
      fallosDeEntrega: {
        nota:
          "Lo que Meta descartó DESPUÉS de aceptarlo. Si está vacío y un mensaje no llegó, " +
          "el webhook no está recibiendo los estados de entrega.",
        ultimos: store.fallosDeEntrega(25),
      },
    });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// ============================================================================
// GET /extraer-datos — leer el chat y devolver los campos del pedido
//
// DE DÓNDE SALE (25-sep). El dueño: "ponle algún botón para que copie todos los
// datos del chat a los cajones y no tener que escribir cajón por cajón".
//
// No es solo comodidad: transcribir un pedido a mano a las 4 de la mañana es
// como se escriben mal una talla, un color o una dirección, y eso se descubre
// con el paquete ya despachado.
//
// ⛔ NO guarda nada y NO le escribe nada al cliente. Devuelve datos para llenar
// el formulario; el dueño los revisa y le da guardar.
// ============================================================================
app.get("/extraer-datos", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  const id = idDestino(req.query.id) || String(req.query.id || "").trim();
  if (!id) return res.status(400).json({ ok: false, error: "Falta el id del chat." });

  try {
    const conv = store.getConv(id);
    const mensajes = (conv && conv.messages) || [];
    if (mensajes.length === 0) {
      return res.json({
        ok: true,
        datos: extraer.heuristica({ mensajes: [], conv, chatId: id }),
        conIA: false,
        aviso: "No hay mensajes guardados de este chat.",
      });
    }
    const r = await extraer.extraer({ mensajes, conv, chatId: id, llamarIA: callIA });
    res.json({ ok: true, ...r });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Salud
app.get("/", (_req, res) => res.send("BikerPro bot activo 🏍️"));

// ============================================================================
// 📱 EL PANEL COMO APP, CON AVISOS (28-dic). Ver panel-app.js y avisos.js.
// El manifiesto lleva el token adentro (es la dirección con la que abre el ícono),
// así que se pide con token. El ícono y el recibidor de avisos no traen datos.
// ============================================================================
const panelApp = require("./panel-app");
const avisosCel = require("./avisos");
avisosCel.conToken(PANEL_TOKEN);
app.get("/panel/app.webmanifest", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  res.type("application/manifest+json").set("Cache-Control", "no-store").send(JSON.stringify(panelApp.manifiesto(PANEL_TOKEN)));
});
app.get("/panel-sw.js", (_req, res) => {
  res.type("application/javascript").set("Cache-Control", "no-cache").send(panelApp.SW);
});
app.get("/panel-icono-:lado.png", (req, res) => {
  const png = panelApp.icono(Number(req.params.lado));
  if (!png) return res.sendStatus(404);
  res.type("image/png").set("Cache-Control", "public, max-age=604800").send(png);
});
app.post("/avisos/suscribir", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN) return res.sendStatus(403);
  const ok = avisosCel.suscribir(req.body.sub, req.body.equipo);
  res.status(ok ? 200 : 400).json({ ok });
});
app.post("/avisos/quitar", (req, res) => {
  if (req.body?.token !== PANEL_TOKEN) return res.sendStatus(403);
  res.json({ ok: avisosCel.quitar(String(req.body.endpoint || "")) });
});
app.post("/avisos/probar", async (req, res) => {
  if (req.body?.token !== PANEL_TOKEN) return res.sendStatus(403);
  const r = await avisosCel.probar();
  res.json({ ok: true, enviados: r.filter((x) => x.ok).length, errores: r.filter((x) => !x.ok).map((x) => x.error) });
});
// ============================================================================
// 🩺 /health — AHORA DICE QUÉ VERSIÓN ESTÁ CORRIENDO
//
// Antes devolvía `{ok:true}`, que confirma que el proceso está vivo pero NO qué
// código quedó desplegado. Después de un despliegue eso es justo lo que hay que
// saber: si Render tomó el commit nuevo o quedó sirviendo el anterior.
//
// Render publica `RENDER_GIT_COMMIT` solo; no hay que configurar nada.
//
// 🔒 No lleva token porque no expone nada sensible: el hash del commit, hace
// cuánto arrancó y si el disco está montado. Ningún dato de cliente, ninguna
// credencial. Y es de SOLO LECTURA: no manda mensajes ni toca pedidos.
// ============================================================================
const ARRANCO_EN = Date.now();

// ============================================================================
// GET /widget.json: los totales del día para el widget del celular (23-dic)
//
// 🔓 SIN TOKEN a propósito (OK del dueño, 23-dic): un widget no puede guardar
// tokens. Por eso SOLO lleva totales: nunca nombres, teléfonos, ciudades ni el
// `detalle` de los pedidos. No agregar campos sin volver a preguntarle.
// `meta` (gasto de hoy y saldo de la cuenta) lo aprobó él mismo el 23-dic, igual que
// `pendientes` (cuántos pedidos faltan por despachar).
//
// 🧠 Se guarda 1 minuto en memoria: el botón de refrescar trae lo del momento, y
// leer todas las conversaciones pasa máximo una vez por minuto y solo si la piden.
// ============================================================================
const pautaMeta = require("./pauta-meta");
const WIDGET_CACHE_MS = 60 * 1000;
let widgetGuardado = null;
app.get("/widget.json", async (_req, res) => {
  try {
    if (!widgetGuardado || Date.now() - widgetGuardado.at > WIDGET_CACHE_MS) {
      const datos = { convs: store.todasLasConversaciones(), pedidos: store.todosLosPedidos() };
      const totales = (dia) => {
        const r = resumen.delDia(dia, datos);
        return { dia, pedidos: r.pedidos, recaudo: r.ingresos, unidades: r.unidades, conversaciones: r.conversaciones, cierre: Number(r.cierre.toFixed(1)) };
      };
      widgetGuardado = {
        at: Date.now(), hoy: totales(resumen.hoyBogota()), ayer: totales(resumen.ayerBogota()),
        // Misma cuenta que la tarjeta "pendientes de despachar" del panel.
        pendientes: datos.pedidos.filter((p) => !p.guia).length,
      };
    }
    const totalesListos = widgetGuardado;
    const meta = await pautaMeta.deHoy(resumen.hoyBogota());
    res.set("Cache-Control", "no-store").json({ ok: true, ...totalesListos, metaConectada: pautaMeta.conectada(), meta });
  } catch (e) {
    console.error("widget.json:", e.message);
    res.status(500).json({ ok: false });
  }
});

app.get("/health", (_req, res) => {
  const commit = String(process.env.RENDER_GIT_COMMIT || "");
  let disco = null;
  try {
    disco = store.estadoDelDisco();
  } catch {}
  res.json({
    ok: true,
    commit: commit ? commit.slice(0, 7) : "desconocido",
    commit_completo: commit || null,
    rama: process.env.RENDER_GIT_BRANCH || null,
    arrancado_hace_seg: Math.round((Date.now() - ARRANCO_EN) / 1000),
    // Para poder confirmar que la nota comercial quedó APAGADA sin entrar a Render.
    nota_comercial: String(process.env.NOTA_COMERCIAL ?? "0").trim() === "1" ? "ENCENDIDA" : "apagada",
    disco: disco ? { configurado: disco.configurado, aparte: disco.discoAparte, arranques: disco.arranques } : null,
    saldo_ia: saldoIA.obtener() || null,
    // ======================================================================
    // 🔐 EL DETALLE VA CON TOKEN, EL RESTO NO.
    //
    // /health es PÚBLICA a propósito: Render la usa para saber si el servicio
    // está vivo, y tiene que responder sin credenciales.
    //
    // Pero la cantidad de conversaciones y el tamaño de los archivos son volumen
    // de negocio, y este repo es público: cualquiera podría mirar cuánto vende
    // BikerPro. El diagnóstico de memoria se pide con el token del panel:
    //   /health?token=TU_PANEL_TOKEN
    // ======================================================================
    ...(_req.query.token === PANEL_TOKEN ? detalleDeSalud() : { detalle: "pedilo con ?token=TU_PANEL_TOKEN" }),
  });
});

// ============================================================================
// 🧠 MEMORIA Y TAMAÑOS — 30-sep, después del correo de Render "exceeded its
// memory limit".
//
// Sin esto, un reinicio por memoria solo se puede adivinar. `hojas_retenidas` es
// el dato que importa: cada hoja de un PDF de guías es un PDF completo de una
// página, y el plan las guarda TODAS mientras el dueño revisa. Si ahí hay decenas
// de MB, el reinicio ya está explicado.
//
// Y `archivos` es el otro sospechoso: acá no hay base de datos, así que cada
// mensaje lee y reescribe conversations.json COMPLETO. Un JSON de 20 MB ocupa
// varias veces eso al parsearlo. Si ese número está alto, el arreglo es otro — y
// conviene saberlo antes de pagar una instancia más grande.
//
// Va detrás del token porque es volumen de negocio y este repo es público.
// ============================================================================
function detalleDeSalud() {
  return {
    // ========================================================================
    // 🎯 QUÉ ANUNCIO VENDE QUÉ PRODUCTO — 16-oct
    //
    // DE DÓNDE SALE. Con dos intercomunicadores en catálogo, un anuncio mal
    // mapeado cotiza el producto equivocado: el combo del Q58 vale $129.900 y
    // el del V10 $99.900, así que son $30.000 por venta y una guía con el
    // producto que no pidió.
    //
    // 🔑 UN ENRUTAMIENTO QUE NO SE PUEDE VERIFICAR NO SIRVE. El dueño pega los
    // ids en Render; si se le va un espacio, un dígito o la variable queda
    // vacía, hoy se enteraría recién con el primer pedido mal despachado. Acá
    // ve, en un segundo y sin desplegar, qué ids tiene cargados cada producto.
    //
    // Va detrás del token igual que el resto: son datos de las campañas.
    // ========================================================================
    anuncios: (() => {
      try {
        const catalogo = require("./catalogo");
        return catalogo.anunciosConfigurados().map((a) => ({
          producto: a.nombreCorto,
          variable: a.variable,
          cuantos: a.ids.length,
          ids: a.ids,
          // Lo que hay que mirar de un vistazo: si está en false, los leads de
          // ese producto se resuelven por el TEXTO del anuncio, y si el texto
          // no nombra el modelo caen al default de la categoría.
          configurado: a.configurado,
        }));
      } catch {
        return null;
      }
    })(),
    archivos: (() => {
      try {
        return store.tamanosEnDisco();
      } catch {
        return null;
      }
    })(),
    memoria: (() => {
      const m = process.memoryUsage();
      const ret = mbDeHojasRetenidas();
      const mb = (n) => Math.round((n || 0) / 1048576);
      let techo = null;
      try {
        techo = mb(require("v8").getHeapStatistics().heap_size_limit);
      } catch {}
      return {
        proceso_mb: mb(m.rss),
        heap_mb: mb(m.heapUsed),
        // ====================================================================
        // 🔴 ESTOS DOS SON LOS QUE FALTABAN, Y SON LOS QUE DECIDEN — 30-sep
        //
        // La primera lectura del dueño dio: proceso 467 MB, heap USADO 34 MB,
        // buffers 5 MB, 0 hojas retenidas... 80 SEGUNDOS DESPUÉS DE ARRANCAR.
        // O sea 467 MB de proceso contra 39 MB de uso real, sin haber hecho
        // nada. Con lo que había en /health no se podía explicar la diferencia,
        // y sin explicarla no se puede decidir si hay que pagar más instancia.
        //
        // `heap_reservado_mb` es cuánto le PIDIÓ V8 al sistema (no cuánto usa):
        // si está en cientos de MB con 34 usados, V8 se quedó con páginas que no
        // necesita y el proceso las paga igual.
        //
        // `heap_techo_mb` es cuánto cree V8 que PUEDE usar. Y acá está la
        // sospecha: sin la bandera --max-old-space-size, V8 calcula ese techo a
        // partir de la RAM de la MÁQUINA, no del límite del contenedor. Medido en
        // una máquina de 31 GB: V8 se pone un techo de 4.144 MB solo. Si en
        // Render pasa lo mismo, V8 cree que tiene gigabytes, no siente ninguna
        // presión para liberar, deja crecer el heap tranquilo... y Render mata el
        // proceso a los 512 MB. Eso explicaría los 71 arranques.
        //
        // Si `heap_techo_mb` vuelve en miles, el arreglo es una bandera en el
        // comando de arranque. Sin tocar una línea de código.
        // ====================================================================
        heap_reservado_mb: mb(m.heapTotal),
        heap_techo_mb: techo,
        // Los Buffers de los PDF NO están en el heap: van acá. Mirar solo el
        // heap haría parecer que no pasa nada.
        buffers_mb: mb(m.external),
        array_buffers_mb: mb(m.arrayBuffers),
        hojas_retenidas: ret,
        planes_novedades: PLANES_NOVEDADES.size,
        // 🔑 El pico y CUÁNDO fue. Una sola lectura no distingue "arrancó ya
        // gordo" de "se infló procesando algo y nunca devolvió las páginas", y
        // son causas distintas con arreglos distintos.
        pico: {
          proceso_mb: PICO.rssMb,
          heap_reservado_mb: PICO.heapMb,
          hace_seg: PICO.cuando ? Math.round((Date.now() - PICO.cuando) / 1000) : null,
          al_arrancar_mb: PICO.alArrancarMb,
        },
      };
    })(),

    // ========================================================================
    // 🚦 LA FILA POR CLIENTE — para poder comprobar que está haciendo algo
    //
    // `carreras_evitadas` es el número que importa: cada una es un mensaje que
    // llegó mientras otro del MISMO cliente se estaba atendiendo. Antes del
    // 15-oct esos dos corrían en paralelo, el bot contestaba dos veces cosas
    // que se contradecían, y el segundo en guardar pisaba lo del primero en
    // conversations.json. Si este contador sube, el arreglo está trabajando.
    //
    // `mensajes_esperando` alto y sostenido sería la señal opuesta: la IA está
    // tardando tanto que se hace cola. Ahí el problema es el tiempo de
    // respuesta, no la fila.
    // ========================================================================
    turnos: turnos.estado(),
  };
}

// ============================================================================
// 📈 EL PICO DE MEMORIA Y CUÁNDO FUE — 30-sep
//
// Una sola lectura de /health no alcanza para decidir nada. 467 MB puede ser:
//
//   · el proceso arrancó ya usando eso  -> es cómo V8 se dimensiona, bandera
//   · se infló procesando un PDF y no devolvió las páginas al sistema -> otra cosa
//
// Son causas distintas con arreglos distintos, y una foto no las separa. Por eso
// se muestrea cada 30 segundos y se guarda el máximo con su hora, más cuánto
// usaba recién arrancado.
//
// Es solo lectura: no cambia nada del comportamiento del bot.
// ============================================================================
const PICO = { rssMb: 0, heapMb: 0, cuando: null, alArrancarMb: null };

function medirMemoria() {
  const m = process.memoryUsage();
  const rssMb = Math.round(m.rss / 1048576);
  if (PICO.alArrancarMb === null) PICO.alArrancarMb = rssMb;
  if (rssMb > PICO.rssMb) {
    PICO.rssMb = rssMb;
    PICO.heapMb = Math.round(m.heapTotal / 1048576);
    PICO.cuando = Date.now();
  }
}
medirMemoria(); // la primera, apenas arranca
const RELOJ_MEMORIA = setInterval(medirMemoria, 30 * 1000);
if (RELOJ_MEMORIA.unref) RELOJ_MEMORIA.unref();

// ============================================================================
// PROBAR EL BOT SIN WHATSAPP  —  GET /probar?token=...&msg=...
//
// POR QUÉ EXISTE: el webhook manda la respuesta por WhatsApp y NO la escribe en
// el log. Sin esto, la única forma de saber si la IA cotiza bien es mandarle un
// mensaje real desde un celular, y eso no se puede repetir 20 veces ni automatizar.
//
// PARA QUÉ SIRVE:
//   1. Verificar en cada despliegue que el guion cotiza con el tarifario vigente
//      (los casos que ya costaron plata: Bogotá Suba, Mosquera, Tadó, 2 unidades).
//   2. Comparar proveedores de IA con los MISMOS casos antes de cambiar de motor
//      (Gemini vs DeepSeek): cuál respeta las reglas de precio.
//
// 🔒 PROTEGIDO con PANEL_TOKEN. Sin el token correcto responde 403.
//    Si quedara abierto, cualquiera podría quemar la cuota de IA a costa nuestra.
//
// ⚠️ Usa un teléfono ficticio ("prueba-*"), así no se mezcla con conversaciones
//    de clientes reales ni dispara seguimientos. `&reset=1` arranca de cero.
// ============================================================================
app.get("/probar", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);

  const msg = (req.query.msg || "").toString().trim();
  if (!msg) return res.status(400).json({ error: "falta ?msg=" });

  const phone = `prueba-${(req.query.id || "default").toString().slice(0, 20)}`;

  try {
    if (req.query.reset === "1") store.borrarConversacion(phone);
    const t0 = Date.now();
    // ?modelo=claude-sonnet-5-5 → prueba ese modelo solo en esta llamada.
    const modeloPrueba = /^claude-[a-z0-9-]{3,40}(@(low|medium|high))?$/.test(String(req.query.modelo || "")) ? String(req.query.modelo) : "";
    const { reply, order, handoff, media } = modeloPrueba
      ? await require("./agent").conModeloDePrueba(modeloPrueba, () => generateReply(phone, msg))
      : await generateReply(phone, msg);
    res.json({
      pregunta: msg,
      respuesta: reply,
      pedido: order || null,
      pasarAHumano: handoff,
      medios: media || [],
      ms: Date.now() - t0,
      intervenciones: require("./agent").intervencionesDe(phone),
      modelo: modeloPrueba ? `${modeloPrueba} (prueba)` : process.env.AI_PROVIDER === "openai-compat"
        ? (process.env.AI_MODEL || "deepseek-chat")
        : process.env.AI_PROVIDER === "claude"
          ? (process.env.ANTHROPIC_MODEL || "claude-opus-5-5")
          : (process.env.GEMINI_MODEL || "gemini-3.1-flash-lite"),
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Suscripción manual de la WABA (visita esta URL una vez para forzarla)
// ============================================================================
// GET /setup-waba?token=...  — suscribe la WABA y DIAGNOSTICA la conexión
//
// Antes solo escribía el resultado en el log de Render, así que para saber si
// el token servía había que entrar a mirar los logs a mano. Ahora devuelve el
// diagnóstico completo en la respuesta:
//   · si el token es válido y tiene los permisos
//   · QUÉ número quedó conectado (para no confundir el de prueba con el real)
//   · el estado de calidad del número
//
// 🔒 Protegido con PANEL_TOKEN porque hace una ESCRITURA (suscribe la
//    app a la WABA). No debe quedar abierto.
// 🔑 NUNCA devuelve el token, solo si funciona o no.
// ============================================================================
app.get("/setup-waba", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);

  const out = {
    variables: {
      WHATSAPP_TOKEN: WA_TOKEN ? `configurado (${WA_TOKEN.length} caracteres)` : "🔴 FALTA",
      WHATSAPP_PHONE_NUMBER_ID: process.env.WHATSAPP_PHONE_NUMBER_ID || "🔴 FALTA",
      WHATSAPP_WABA_ID: WABA_ID || "🔴 FALTA",
    },
  };

  if (!WA_TOKEN) {
    out.diagnostico = "Falta WHATSAPP_TOKEN en Render. Sin eso el bot no puede responder.";
    return res.json(out);
  }

  // 1. ¿Qué número está conectado? Confirma que el Phone Number ID es el correcto.
  const pnid = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (pnid) {
    try {
      const r = await fetch(
        `https://graph.facebook.com/v21.0/${pnid}?fields=display_phone_number,verified_name,quality_rating,platform_type,code_verification_status,status,name_status`,
        { headers: { Authorization: `Bearer ${WA_TOKEN}` } }
      );
      out.numero = { http: r.status, ...(await r.json()) };
    } catch (e) {
      out.numero = { error: e.message };
    }
  }

  // 2. Suscribir la app a la WABA para que Meta entregue los mensajes al webhook.
  try {
    const r = await fetch(`https://graph.facebook.com/v21.0/${WABA_ID}/subscribed_apps`, {
      method: "POST",
      headers: { Authorization: `Bearer ${WA_TOKEN}` },
    });
    out.suscripcion = { http: r.status, ...(await r.json().catch(() => ({}))) };
  } catch (e) {
    out.suscripcion = { error: e.message };
  }

  const numeroOk = out.numero && out.numero.http === 200;
  const subOk = out.suscripcion && out.suscripcion.success === true;

  // 🔴 CORRECCIÓN 21-SEP: esto antes decía 🟢 con solo ver http 200 y success.
  // Pasó con el +57 322 7545695: token bien, cuenta bien, webhook suscrito...
  // y el número NO tenía WhatsApp. Agregar un número a la WABA y REGISTRARLO en
  // la Cloud API son dos pasos distintos, y el diagnóstico no miraba el segundo.
  // `platform_type` lo delata: CLOUD_API = registrado · NOT_APPLICABLE = no.
  const registrado = numeroOk && out.numero.platform_type === "CLOUD_API";

  if (!numeroOk || !subOk) {
    out.diagnostico =
      "🔴 Falló la conexión. Error 190 = token vencido o mal copiado. " +
      "Error 100 = el Phone Number ID o el WABA ID no corresponden a este token.";
  } else if (!registrado) {
    out.diagnostico =
      `🟡 CASI. El token y la cuenta están bien, y el número ${out.numero.display_phone_number} ` +
      `existe en la WABA — pero platform_type es "${out.numero.platform_type}", no "CLOUD_API". ` +
      "Eso significa que el número NO está registrado en la Cloud API: no tiene WhatsApp activo, " +
      "no recibe ni envía. Falta registrarlo con un PIN de 6 dígitos: llamá a " +
      "/registrar-numero?token=...&pin=XXXXXX";
    if (out.numero.code_verification_status && out.numero.code_verification_status !== "VERIFIED") {
      out.diagnostico +=
        ` ⚠️ Y además code_verification_status es "${out.numero.code_verification_status}": ` +
        "primero hay que verificar la propiedad del número con el código que manda Meta por SMS o llamada.";
    }
  } else {
    out.diagnostico =
      `🟢 LISTO. Número conectado y registrado en Cloud API: ` +
      `${out.numero.display_phone_number} (${out.numero.verified_name}). ` +
      `Calidad: ${out.numero.quality_rating}. Los mensajes ya llegan al webhook.`;
  }

  res.json(out);
});

// ============================================================================
// GET /catalogos?token=...
//
// POR QUÉ: en el export del agente viejo, 3.280 conversaciones (52%) mostraban
// productos de un catálogo. Ese catálogo vive en el PORTAFOLIO COMERCIAL, no en
// el número, así que sobrevivió al cambio de número y se puede reutilizar.
//
// Lo que hace falta para que el bot mande productos:
//   1. el `catalog_id` del catálogo
//   2. el `retailer_id` (SKU) de cada producto — ⚠️ NO es el product_id numérico
//      que aparece en el export; la API pide el retailer_id que definiste vos
//   3. que el catálogo esté CONECTADO a la WABA
//
// Esto averigua las tres cosas y avisa si al token le falta permiso.
// ============================================================================
app.get("/catalogos", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  if (!WA_TOKEN) return res.status(400).json({ error: "Falta WHATSAPP_TOKEN." });

  const g = async (path) => {
    try {
      const r = await fetch(`https://graph.facebook.com/v21.0/${path}`, {
        headers: { Authorization: `Bearer ${WA_TOKEN}` },
      });
      return { http: r.status, ...(await r.json().catch(() => ({}))) };
    } catch (e) {
      return { error: e.message };
    }
  };

  const out = {};

  // ¿Hay un catálogo ya conectado a la WABA? Es lo que permite mandar productos.
  out.catalogoConectadoALaWaba = await g(`${WABA_ID}/product_catalogs`);

  // ---- BUSCAR CATÁLOGOS EN *TODAS* LAS WABAs DEL NEGOCIO ----
  // Por qué: el catálogo bueno (con las fotos y descripciones que ya funcionaban)
  // estaba en el NÚMERO ANTERIOR. Los catálogos de la app de WhatsApp Business
  // quedan atados a su WABA, así que hay que recorrer las otras WABAs para
  // encontrarlo. Si aparece, se pueden leer sus productos con image_url y
  // description y migrarlos al catálogo nuevo sin rehacerlos a mano.
  if (req.query.buscar_viejo === "1") {
    const bizId2 = process.env.META_BUSINESS_ID || "1271452296042859";
    const wabas = await g(`${bizId2}/owned_whatsapp_business_accounts?fields=id,name&limit=25`);
    out.todasLasWabas = wabas;
    out.catalogosPorWaba = [];
    for (const w of wabas?.data || []) {
      const cats = await g(`${w.id}/product_catalogs?fields=id,name,product_count`);
      const entrada = { waba: w.name, wabaId: w.id, catalogos: cats?.data || [], error: cats?.error?.message };
      // Si esa WABA tiene un catálogo distinto al nuevo, leer sus productos
      for (const c of entrada.catalogos) {
        if (c.id === "1444910067541151") continue; // el nuevo, ya lo conocemos
        c.productos = await g(
          `${c.id}/products?fields=retailer_id,name,description,price,image_url,availability&limit=30`
        );
      }
      out.catalogosPorWaba.push(entrada);
    }
  }

  // Catálogos del portafolio comercial (donde deberían estar los viejos)
  const bizId = process.env.META_BUSINESS_ID || "1271452296042859";
  out.catalogosDelNegocio = await g(`${bizId}/owned_product_catalogs?fields=id,name,product_count`);

  // Si encontramos un catálogo, traemos sus productos CON el retailer_id
  const cat =
    out.catalogoConectadoALaWaba?.data?.[0]?.id ||
    out.catalogosDelNegocio?.data?.[0]?.id ||
    req.query.catalog_id;
  if (cat) {
    out.catalogoUsado = cat;
    out.productos = await g(
      `${cat}/products?fields=retailer_id,name,price,availability,image_url&limit=25`
    );
  }

  const permisoFalta =
    out.catalogosDelNegocio?.error?.code === 200 ||
    out.catalogosDelNegocio?.error?.type === "OAuthException";
  out.diagnostico = permisoFalta
    ? "🟡 El token no tiene permiso para leer catálogos. Hay que agregarle 'catalog_management' (y darle el activo del catálogo al usuario de sistema 'BikerPro Bot')."
    : out.productos?.data?.length
    ? `🟢 Catálogo ${cat} con ${out.productos.data.length} productos legibles. Los 'retailer_id' de abajo son los que usa la API para mandar productos.`
    : "🟡 No se encontró catálogo conectado. Hay que vincularlo a la WABA en el Administrador de WhatsApp.";

  res.json(out);
});

// ============================================================================
// GET /producto?token=...&ids=123,456
//
// Lee productos del catálogo POR ID, directo del grafo de Meta.
//
// POR QUÉ: el catálogo viejo (con las buenas tomas y descripciones) no aparece
// en `product_catalogs` de ninguna WABA — se creó en la app del celular y no
// quedó expuesto como catálogo de Commerce Manager. Pero los enlaces que
// comparte la app, `wa.me/p/{PRODUCT_ID}/{TELEFONO}`, SÍ traen el ID del
// producto. Y un producto es un objeto direccionable del grafo.
//
// Así se recuperan foto, descripción y precio sin que el dueño tenga que bajar
// nada del celular ni reescribir las fichas.
// ============================================================================
app.get("/producto", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  if (!WA_TOKEN) return res.status(400).json({ error: "Falta WHATSAPP_TOKEN." });

  const ids = (req.query.ids || "")
    .toString()
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!ids.length) {
    return res.status(400).json({
      error: "Falta ?ids=",
      ejemplo: "/producto?token=...&ids=27892272213763991,27607874028892677",
      nota: "Los IDs salen de los enlaces wa.me/p/{ID}/{telefono} que comparte la app de WhatsApp Business.",
    });
  }

  const campos = "id,retailer_id,name,description,price,currency,image_url,additional_image_urls,availability,url,category,brand";
  const resultados = [];
  for (const id of ids.slice(0, 20)) {
    try {
      const r = await fetch(`https://graph.facebook.com/v21.0/${id}?fields=${campos}`, {
        headers: { Authorization: `Bearer ${WA_TOKEN}` },
      });
      resultados.push({ idPedido: id, http: r.status, ...(await r.json().catch(() => ({}))) });
    } catch (e) {
      resultados.push({ idPedido: id, error: e.message });
    }
  }

  const leidos = resultados.filter((r) => r.http === 200).length;
  res.json({
    pedidos: ids.length,
    leidos,
    diagnostico: leidos
      ? `🟢 ${leidos} de ${ids.length} productos leídos. Con image_url y description se reconstruye el catálogo sin trabajo manual.`
      : "🔴 Ninguno se pudo leer. Si el error es 100/33, el token no tiene acceso a ese catálogo: hay que asignarle el activo del catálogo viejo al usuario de sistema.",
    productos: resultados,
  });
});

// ============================================================================
// GET /enviar-prueba?token=...&to=573001112233[&msg=...]
//
// POR QUÉ EXISTE: hasta acá lo único que teníamos era Meta diciendo que el
// número estaba "CONNECTED". Eso es Meta hablando de sí misma, no evidencia de
// que un mensaje viaje. Esto intenta un envío REAL y devuelve la respuesta
// cruda de Meta, sin interpretarla.
//
// 🔑 CÓMO LEER EL RESULTADO:
//   · ok:true + messageId  → el camino de SALIDA funciona de punta a punta.
//   · error 131030         → el destinatario no está en la lista de permitidos
//                            (pasa con números de prueba, no con producción).
//   · error 131047 / 470   → fuera de la ventana de 24h: solo se puede mandar
//                            plantilla. ⚠️ ESTO ES BUENA NOTICIA: significa que
//                            el token y el número SÍ sirven, y que lo único que
//                            falta es que el cliente escriba primero.
//   · error 190            → token vencido o mal copiado.
//   · error 133010         → el número no está registrado en Cloud API.
//
// 🔒 Protegido con PANEL_TOKEN: manda mensajes reales.
// ============================================================================
app.get("/enviar-prueba", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);

  // Antes esto hacía .replace(/\D/g,"") y por lo tanto NO se le podía mandar
  // nada a un cliente con username: su BSUID quedaba convertido en un número
  // inventado. Justo los clientes que hay que recuperar.
  const to = idDestino(req.query.to || OWNER || "");
  if (!to) {
    return res.status(400).json({
      error: "Falta ?to= con el número destino (con código de país, sin + ni espacios) o el identificador del cliente.",
      ejemplo: "/enviar-prueba?token=...&to=573001112233",
    });
  }

  const msg =
    (req.query.msg || "").toString().trim() ||
    "Prueba del bot de BikerPro 🏍️ Si recibiste esto, el envío por Cloud API funciona.";

  const r = await sendText(to, msg);

  let lectura;
  if (r.ok) {
    lectura = `🟢 ENVIADO de verdad. Meta aceptó el mensaje (id ${r.messageId}). El camino de SALIDA funciona. Revisá el WhatsApp de +${to}.`;
  } else {
    const code = r.body?.error?.code;
    const sub = r.body?.error?.error_subcode;
    if (code === 131047 || code === 470) {
      lectura =
        "🟡 Fuera de la ventana de 24h: Meta solo acepta plantillas hasta que el cliente escriba primero. " +
        "PERO esto CONFIRMA que el token y el número funcionan. Lo único que falta es un mensaje entrante.";
    } else if (code === 131030) {
      lectura = "🟡 El destinatario no está en la lista de permitidos. Pasa con números de prueba, no con producción.";
    } else if (code === 190) {
      lectura = "🔴 Token vencido o mal copiado. Hay que regenerarlo.";
    } else if (code === 133010) {
      lectura = "🔴 El número no está registrado en Cloud API. Usá /registrar-numero con el PIN.";
    } else {
      lectura = `🔴 Meta rechazó el envío (código ${code}${sub ? `, subcódigo ${sub}` : ""}). El detalle está en 'respuesta'.`;
    }
  }

  res.json({ destino: `+${to}`, http: r.status, ok: r.ok, respuesta: r.body, lectura });
});

// ============================================================================
// GET /registrar-numero?token=...&pin=XXXXXX
//
// Registra el número en la Cloud API. ES UN PASO APARTE de agregarlo a la WABA,
// y es el que hace que el número tenga WhatsApp de verdad y pueda enviar/recibir.
//
// El PIN son 6 dígitos y es la verificación en dos pasos del número. Hay que
// guardarlo: se pide de nuevo si el número se re-registra en otra plataforma.
//
// 🔒 Protegido con PANEL_TOKEN: registra un número, es una escritura.
// ============================================================================
app.get("/registrar-numero", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);

  const pin = (req.query.pin || "").toString().trim();
  if (!/^\d{6}$/.test(pin)) {
    return res.status(400).json({
      error: "El PIN debe ser exactamente 6 dígitos. Ejemplo: /registrar-numero?token=...&pin=123456",
      consejo: "Elegí uno que puedas recordar y guardalo en el gestor de contraseñas: Meta lo pide de nuevo si hay que re-registrar el número.",
    });
  }

  const pnid = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!WA_TOKEN || !pnid) {
    return res.status(400).json({ error: "Faltan WHATSAPP_TOKEN o WHATSAPP_PHONE_NUMBER_ID en Render." });
  }

  try {
    const r = await fetch(`https://graph.facebook.com/v21.0/${pnid}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${WA_TOKEN}` },
      body: JSON.stringify({ messaging_product: "whatsapp", pin }),
    });
    const body = await r.json().catch(() => ({}));
    const ok = r.status === 200 && body.success === true;
    res.json({
      http: r.status,
      respuesta: body,
      diagnostico: ok
        ? "🟢 Número registrado en Cloud API. Esperá ~1 minuto y probá /setup-waba: platform_type debe pasar a CLOUD_API. Después escribile por WhatsApp."
        : "🔴 No se registró. Errores típicos: 133005 = el PIN no coincide con uno anterior · " +
          "133010 = el número no está verificado todavía (falta el código por SMS o llamada) · " +
          "133006 = hay que verificar la propiedad del número primero · " +
          "100 = el token no tiene permiso sobre este número.",
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Verificación del webhook (Meta)
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];
  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("Webhook verificado ✅");
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

// Recepción de mensajes (Meta)
// 🔌 APAGADO ORDENADO (11-dic). Render manda SIGTERM en cada despliegue y Node
// moría al instante: dos clientes mandaron una foto a las 22:19 y 22:21, justo
// en el reinicio; la foto quedó guardada pero el bot murió leyéndola y nunca
// contestó. Ahora, al recibir SIGTERM, deja de aceptar mensajes nuevos (503:
// Meta los reintenta contra la instancia nueva) y espera a que terminen los
// que están en curso, hasta 25 s.
let webhooksEnCurso = 0;
let apagando = false;
app.post("/webhook", (req, res) => {
  if (apagando) return res.sendStatus(503);
  res.sendStatus(200); // responder rápido a Meta y procesar aparte
  webhooksEnCurso++;
  handleWebhook(req.body)
    .catch((e) => console.error("handleWebhook:", e.message))
    .finally(() => { webhooksEnCurso--; });
});
process.on("SIGTERM", () => {
  if (apagando) return;
  apagando = true;
  const inicio = Date.now();
  console.log(`🔌 SIGTERM: esperando ${webhooksEnCurso} mensaje(s) en curso antes de apagar.`);
  const t = setInterval(() => {
    if (webhooksEnCurso <= 0 || Date.now() - inicio > 25000) {
      clearInterval(t);
      console.log(`🔌 Apagando (quedaban ${webhooksEnCurso}, ${Date.now() - inicio} ms).`);
      process.exit(0);
    }
  }, 200);
});

// ============================================================================
// BITÁCORA DE EVENTOS DEL WEBHOOK (últimos 60, en memoria)
//
// POR QUÉ: el 21-sep Meta aceptó un mensaje (200 + wamid) y NUNCA lo entregó.
// El motivo del fallo viene en eventos `statuses`, que este webhook estaba
// IGNORANDO: solo miraba `value.messages`. O sea que Meta nos explicaba el
// problema y nosotros tirábamos la explicación a la basura.
//
// También sirve para la pregunta opuesta: si un mensaje entrante NO aparece
// acá, Meta no está llegando al webhook y el problema es de configuración, no
// del bot. Sin esto, "el bot no contesta" es indistinguible de "Meta no avisa".
// ============================================================================
const EVENTOS = [];
function anotarEvento(e) {
  EVENTOS.push({ cuando: new Date().toISOString(), ...e });
  if (EVENTOS.length > 60) EVENTOS.shift();
}

// 📲 QR de pago Bre-B (6-dic). Se sube con el token del panel y queda en el
// disco de Render (no en el repo). El GET es público: WhatsApp lo descarga
// para mandárselo al cliente, y es un QR hecho para compartir.
app.post("/pago/qr", express.raw({ type: () => true, limit: "5mb" }), (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  const buf = Buffer.isBuffer(req.body) ? req.body : Buffer.from(req.body || "");
  const esPng = buf.length > 8 && buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (!esPng) return res.status(400).json({ ok: false, error: "Mandá un PNG." });
  pagoQr.guardar(buf);
  res.json({ ok: true, bytes: buf.length, url: pagoQr.urlPublica() || "(falta PUBLIC_URL / RENDER_EXTERNAL_URL)" });
});
app.get("/pago-qr.png", (req, res) => {
  if (!pagoQr.existe()) return res.sendStatus(404);
  res.set("Cache-Control", "public, max-age=300").type("png").sendFile(pagoQr.ARCHIVO);
});

// 🌉 Página puente de los anuncios de TikTok: cuenta el clic y abre WhatsApp
// con el código del anuncio ya escrito. Ver src/tiktok-puente.js.
app.get("/tt/:codigo", (req, res) => {
  const codigo = tiktokPuente.normalizarCodigo(req.params.codigo);
  if (!codigo) return res.status(404).send("No encontrado");
  const ua = String(req.get("user-agent") || "");
  const ip = String(req.get("x-forwarded-for") || req.ip || "").split(",")[0].trim();
  const visita = tiktokPuente.registrarClic(codigo, {
    ua,
    ip,
    ttclid: req.query.ttclid,
    url: `https://${req.get("host")}${req.originalUrl}`,
  });
  res.set("Cache-Control", "no-store").type("html").send(tiktokPuente.pagina(codigo, ua, visita));
});
// El cliente tocó "Escríbenos por WhatsApp" en la página puente (sendBeacon).
app.post("/tt/v/:visita/toque", (req, res) => {
  tiktokPuente.registrarToque(req.params.visita);
  res.sendStatus(204);
});
app.get("/tt-clics", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  res.json({ dias: tiktokPuente.clics(Number(req.query.dias) || 7) });
});

// 📸 Enlace de la bio de Instagram (18-dic). Instagram vuelve a codificar los
// `%` de un wa.me con texto y al bot le llegaba "Hola%2C%20vi%20su...". Por
// eso la bio lleva este enlace limpio (/ig) y aquí se arma el wa.me bien
// codificado. De paso se cuentan los clics por día: `/ig-clics?token=`.
const igFs = require("fs");
const igPath = require("path");
const IG_TEXTO = "¡Hola! Vi su Instagram y quiero más información";
const IG_ARCHIVO = igPath.join(process.env.DATA_DIR || igPath.join(__dirname, "..", "data"), "ig-clics.json");
app.get("/ig", (req, res) => {
  try {
    let d = {};
    try { d = JSON.parse(igFs.readFileSync(IG_ARCHIVO, "utf8")); } catch {}
    const dia = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
    d[dia] = (d[dia] || 0) + 1;
    igFs.mkdirSync(igPath.dirname(IG_ARCHIVO), { recursive: true });
    igFs.writeFileSync(IG_ARCHIVO, JSON.stringify(d));
  } catch (e) {
    console.warn(`⚠️ /ig: no se pudo contar el clic: ${e.message}`);
  }
  const numero = String(process.env.TIKTOK_WA_NUMERO || "573227545695").replace(/\D/g, "");
  res.set("Cache-Control", "no-store").redirect(302, `https://wa.me/${numero}?text=${encodeURIComponent(IG_TEXTO)}`);
});
app.get("/ig-clics", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  try { res.json(JSON.parse(igFs.readFileSync(IG_ARCHIVO, "utf8"))); } catch { res.json({}); }
});

app.get("/eventos", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  res.json({
    total: EVENTOS.length,
    nota: EVENTOS.length === 0
      ? "🔴 VACÍO: Meta no ha llamado al webhook desde el último reinicio. Si ya escribiste al número, el problema es la suscripción del campo 'messages' en la cuenta correcta (la de 'biker'), no el bot."
      : "Del más viejo al más nuevo. 'status: failed' trae el motivo en 'errores'.",
    eventos: EVENTOS,
  });
});

// ============================================================================
// QUIÉN ESCRIBIÓ  —  y por qué no alcanza con leer `from`
//
// 🔴 El 22-sep a las 17:11 un cliente que venía de un anuncio NO recibió
// respuesta. El payload no traía `from` ni `wa_id`: traía `from_user_id` y
// `contacts[].user_id` con un BSUID, porque ese cliente usa la función
// "nombre de usuario" de WhatsApp y Meta le oculta el teléfono al negocio.
//
// El código leía solo `msg.from` → undefined → intentaba enviar sin destino →
// Meta respondía 400 "The parameter to is required." Resultado: silencio. El
// lead estaba pagado.
//
// Se lee en este orden: el teléfono si está, y si no el BSUID. El resto del bot
// no cambia: el identificador que devuelve esta función se usa igual como clave
// de la conversación y como destino de la respuesta.
// ============================================================================
// ============================================================================
// 🔔 AVISO CUANDO EL BOT NO PUEDE IDENTIFICAR A QUIEN ESCRIBE
//
// POR QUÉ EXISTE, con el número exacto: el 22-sep WhatsApp empezó a mandar
// clientes sin teléfono (función "nombre de usuario") y el bot no supo a dónde
// responderles. Escribió el fallo en el log de Render y siguió. Resultado:
//
//   17 clientes que venían de anuncios (~$17.850 de pauta) quedaron sin
//   respuesta durante ~3 horas, y el problema se descubrió DE CASUALIDAD
//   porque el dueño vio "un mensaje raro" en el panel.
//
// El arreglo de fondo ya está: hoy se leen los dos formatos de identidad. Pero
// si Meta introduce un formato NUEVO, vuelve a pasar — y sin esto, otra vez nos
// enteraríamos tarde. No se puede prevenir un formato que todavía no existe;
// sí se puede hacer que el fallo GRITE en vez de susurrar.
//
// Se limita a un aviso cada 30 minutos con el acumulado, para que un problema
// masivo no se convierta en 200 mensajes al dueño.
// ============================================================================
// 🔁 Los últimos ids de mensaje ya atendidos (en memoria; 2.000 alcanzan de sobra
// para las reentregas de Meta, que llegan en segundos o minutos).
const IDS_PROCESADOS = new Set();
function yaProcesado(id) {
  if (!id) return false;
  if (IDS_PROCESADOS.has(id)) return true;
  IDS_PROCESADOS.add(id);
  if (IDS_PROCESADOS.size > 2000) IDS_PROCESADOS.delete(IDS_PROCESADOS.values().next().value);
  return false;
}

const SIN_ATRIBUIR = { cuantos: 0, ultimoAviso: 0 };
const ESPERA_ENTRE_AVISOS_MS = 30 * 60 * 1000;

async function avisarSinAtribuir(value, msg) {
  SIN_ATRIBUIR.cuantos++;
  if (!OWNER) return;

  const ahora = Date.now();
  if (ahora - SIN_ATRIBUIR.ultimoAviso < ESPERA_ENTRE_AVISOS_MS) return;
  SIN_ATRIBUIR.ultimoAviso = ahora;

  // El perfil suele venir aunque el identificador no se pueda leer: sirve para
  // saber de quién estamos hablando sin entrar a los logs.
  const perfil = (value?.contacts || [])[0]?.profile || {};
  const quien = [perfil.name, perfil.username ? "@" + perfil.username : null].filter(Boolean).join(" ");
  const texto = msg?.text?.body ? `"${String(msg.text.body).slice(0, 70)}"` : `un ${msg?.type || "mensaje"}`;

  const aviso =
    `🔴 UN CLIENTE ESCRIBIÓ Y EL BOT NO SUPO QUIÉN ES\n\n` +
    `Mandó: ${texto}\n` +
    (quien ? `Perfil: ${quien}\n` : "") +
    `\nWhatsApp no mandó su número ni un identificador que el bot reconozca, así que NO se le pudo responder.\n\n` +
    (SIN_ATRIBUIR.cuantos > 1 ? `⚠️ Van ${SIN_ATRIBUIR.cuantos} casos desde el último reinicio.\n\n` : "") +
    `QUÉ HACER: en Render → Logs buscá  user_id  y copiá el identificador. ` +
    `Con eso se le puede escribir desde /recuperar-cliente.\n\n` +
    `⏰ Hay 24 horas desde su mensaje para contestarle sin plantilla.`;

  const r = await sendText(OWNER, aviso);
  anotarEvento({
    tipo: "aviso-sin-atribuir",
    acumulado: SIN_ATRIBUIR.cuantos,
    avisado: Boolean(r && r.ok),
    perfil: quien || undefined,
  });
  console.log(`🔔 Avisado al dueño: ${SIN_ATRIBUIR.cuantos} mensaje(s) sin atribuir (envío ok: ${r && r.ok})`);
}

function quienEscribe(msg, value) {
  const contacto = (value?.contacts || [])[0] || {};
  const telefono = msg?.from || contacto.wa_id || null;
  const bsuid = msg?.from_user_id || contacto.user_id || null;
  const id = telefono || bsuid || null;
  return {
    id,
    esBsuid: Boolean(!telefono && bsuid),
    nombre: contacto.profile?.name || null,
    username: contacto.profile?.username || null,
  };
}

async function handleWebhook(body) {
  const entries = body?.entry || [];
  for (const entry of entries) {
    for (const change of entry.changes || []) {
      const value = change.value || {};

      // 🔴 ESTADOS DE ENTREGA — acá viene el motivo cuando un mensaje no llega.
      for (const st of value.statuses || []) {
        const errores = (st.errors || []).map((e) => ({
          code: e.code,
          title: e.title,
          details: e.error_data?.details || e.details,
        }));
        anotarEvento({
          tipo: "estado",
          para: st.recipient_id,
          status: st.status, // sent · delivered · read · failed
          errores,
        });
        if (st.status === "failed") {
          console.error(`🔴 ENVÍO FALLIDO a ${st.recipient_id}: ${JSON.stringify(errores)}`);
          // 🔴 Y AHORA TAMBIÉN A DISCO. La bitácora de arriba vive en memoria y
          // se borra en cada reinicio (trampa #6): cuando el 25-sep se fue a
          // buscar por qué no llegaba el cierre, la explicación ya no estaba.
          // Un mensaje que Meta acepta y después descarta se ve igual que uno
          // que funcionó; este registro es lo único que los distingue.
          store.anotarFalloEntrega({
            para: st.recipient_id,
            errores,
            // El id permite cruzarlo con el envío que lo originó.
            mensaje: st.id || null,
            conversacion: st.conversation?.id || null,
            categoria: st.pricing?.category || null,
          });
        } else {
          console.log(`· estado ${st.status} para ${st.recipient_id}`);
        }
      }

      const messages = value.messages || [];
      for (const m of messages) {
        const quien = quienEscribe(m, value);
        // Sin NINGÚN identificador no hay a dónde responder. Ahora sí es raro:
        // antes esto se disparaba con los clientes que tienen username, que sí
        // se pueden contestar (ver quienEscribe).
        if (!quien.id) {
          anotarEvento({
            tipo: "entrante-sin-remitente",
            clase: m.type,
            texto: m.text?.body?.slice(0, 80),
            crudo: JSON.stringify({ value }).slice(0, 700),
          });
          console.error("🔴 Mensaje entrante sin remitente NI username. Payload:", JSON.stringify(value).slice(0, 500));
          // 🔔 Y AHORA SE AVISA. Esto es lo que faltó el 22-sep: el bot ya
          // escribía el fallo en el log, pero nadie mira los logs, así que 17
          // clientes pagados se quedaron sin respuesta durante ~3 horas y el
          // problema se descubrió de casualidad, por "un mensaje raro" en el
          // panel. Un fallo que no avisa se mide en horas de ventas perdidas.
          avisarSinAtribuir(value, m).catch((e) => console.error("aviso:", e.message));
          continue;
        }
        anotarEvento({
          tipo: "entrante",
          de: quien.id,
          ...(quien.esBsuid ? { sinTelefono: true, perfil: quien.nombre, username: quien.username } : {}),
          clase: m.type,
          texto: m.text?.body?.slice(0, 80),
        });
      }
      for (const msg of messages) {
        // ====================================================================
        // 🚦 UN TURNO POR CLIENTE — ver bot/src/turnos.js para el caso real
        //
        // Cada mensaje de WhatsApp llega en un POST aparte, y el webhook
        // contesta 200 y procesa sin esperar al anterior. Dos mensajes pegados
        // del mismo cliente se atendían EN PARALELO: los dos leían la
        // conversación antes de que el otro escribiera, y el bot contestaba dos
        // veces cosas que se contradecían (el 15-oct se despidió de un cliente
        // y después le volvió a ofrecer el producto; a otro le mandó la misma
        // foto dos veces).
        //
        // Peor: `store` reescribe conversations.json completo, así que el
        // segundo en guardar PISABA lo que guardó el primero. Un mensaje —o los
        // datos de un pedido— podían desaparecer sin un solo error en el log.
        //
        // La fila es por cliente, no global: dos personas distintas se siguen
        // atendiendo al mismo tiempo igual que antes.
        //
        // ⚠️ El cuerpo de este bucle quedó dentro de una función, así que los
        // `continue` que cortaban la atención de ESTE mensaje son ahora
        // `return`. Hacen exactamente lo mismo. Los `continue` del bucle de
        // adentro (`for (const key of media)`) se quedaron como estaban.
        // ====================================================================
        // 🔁 Meta a veces reentrega el mismo mensaje (mismo `msg.id`). Procesarlo
        // dos veces duplicaba respuestas y avisos al dueño (6-dic). Se ignora.
        if (yaProcesado(msg.id)) {
          console.log(`🔁 Mensaje repetido de Meta ignorado (${String(msg.id).slice(-8)})`);
          continue;
        }
        const quienDelTurno = quienEscribe(msg, value);
        await turnos.enFila(quienDelTurno.id || "sin-remitente", async () => {
        const quien = quienEscribe(msg, value);
        const from = quien.id;
        // El nombre y el username son lo único humano que tenemos de un cliente
        // sin teléfono: sin esto el panel muestra "CO.1098944123092301".
        if (from && (quien.nombre || quien.username)) {
          store.guardarPerfil(from, { nombre: quien.nombre, username: quien.username, sinTelefono: quien.esBsuid });
        }

        // ====================================================================
        // 🎯 DE QUÉ ANUNCIO VINO (atribución de Meta Ads, gratis en el webhook)
        //
        // Meta manda esto en `msg.referral` y hasta hoy se descartaba. Medido
        // en los logs del 22-sep: los 17 clientes perdidos traían el anuncio,
        // y un solo anuncio explicaba 7 de ellos.
        //
        // Llega SOLO en el primer mensaje después del clic, así que se guarda
        // en la conversación apenas aparece. El pedido lo recoge de ahí varios
        // mensajes después (ver store.saveOrder).
        // ====================================================================
        const ref = msg.referral;
        if (from && ref && ref.source_id) {
          store.guardarAtribucion(from, {
            source_id: String(ref.source_id),
            source_url: ref.source_url || null,
            source_type: ref.source_type || null,
            // ================================================================
            // 🔴 EL TÍTULO Y EL TEXTO DEL ANUNCIO — SE DESCARTABAN, Y SON LA
            //    SEÑAL QUE FALTABA (29-sep)
            //
            // FUGA REAL: un cliente llegó del anuncio del intercomunicador,
            // escribió "Hola, quiero más información", y el bot le ofreció
            // impermeables. Tuvo que corregirlo él: "pero en la publicación
            // muestra intercomunicadores".
            //
            // Con un "hola" pelado no hay forma de saber el producto por el
            // texto — y adivinar sería peor. Pero Meta SÍ lo dice: manda el
            // `headline` y el `body` del anuncio en el referral, y ahí está
            // escrito de qué producto es la publicidad. Se guardaban solo el id
            // y la URL, así que ese dato se tiraba en cada conversación.
            //
            // 🔑 Es la señal de origen que pidió el dueño, y no depende de que
            // el cliente escriba nada.
            // ================================================================
            titulo: ref.headline || null,
            body: ref.body || null,
            // El identificador del clic. Meta lo pide para medir conversiones
            // de vuelta; si algún día se hace, sin esto no se puede.
            ctwa_clid: ref.ctwa_clid || null,
          });
          anotarEvento({
            tipo: "anuncio-detectado",
            de: from,
            anuncio: String(ref.source_id),
            origen: ref.source_url || null,
          });
          console.log(`🎯 ${from} viene del anuncio ${ref.source_id} (${ref.source_url || "sin url"})`);
        }
        let text = msg.text?.body?.trim();

        // ====================================================================
        // 🎯 DE QUÉ ANUNCIO DE TIKTOK VINO (no hay referral: va en el texto)
        //
        // TikTok no manda referral. Cada anuncio abre WhatsApp con un mensaje
        // prellenado que termina en un código `[TT-...]`. Se guarda como la
        // atribución de Meta y se le quita al texto para que la IA no lo lea.
        // Ver src/tiktok-ads.js.
        // ====================================================================
        if (from && text && !(ref && ref.source_id)) {
          const tt = tiktokAds.detectar(text);
          if (tt) {
            // Puente v2: el código trae la visita → embudo y aviso a TikTok.
            const visitaTt = tiktokPuente.registrarChat(tt.codigo, tt.visita);
            store.guardarAtribucion(from, tiktokAds.atribucion(tt, visitaTt));
            if (visitaTt && !visitaTt.repetido) {
              tiktokEventos
                .enviar("Contact", { eventId: `chat-${visitaTt.id}`, visita: visitaTt, telefono: from, codigo: tt.codigo })
                .catch(() => {});
            }
            anotarEvento({ tipo: "anuncio-detectado", de: from, anuncio: `tiktok:${tt.codigo}`, origen: "tiktok" });
            console.log(`🎯 ${from} viene de TikTok ${tt.codigo} (${tt.titulo})`);
            text = tt.limpio || "Hola";
          } else if (
            tiktokAds.esProbableTikTok({ texto: text, conv: store.getConv(from), tieneReferral: false })
          ) {
            // WhatsApp nativo de TikTok: no hay código. Ver esProbableTikTok.
            store.guardarAtribucion(from, tiktokAds.atribucionDescarte());
            anotarEvento({ tipo: "anuncio-detectado", de: from, anuncio: tiktokAds.SOURCE_DESCARTE, origen: "tiktok" });
            console.log(`🎯 ${from} probable TikTok (chat nuevo sin anuncio de Meta)`);
          }
        }

        // ====================================================================
        // 🔑 LAS RESPUESTAS A LOS BOTONES DE UNA PLANTILLA SON MENSAJES, PERO
        //    NO SON DE TIPO "text".
        //
        // La plantilla de seguimiento tiene dos botones ("Si, me interesa" /
        // "No, gracias"), y esos botones son el mecanismo completo: cuando el
        // cliente toca uno, para WhatsApp ESO CUENTA COMO QUE ESCRIBIÓ, y se
        // reabre la ventana de 24h para hablarle libre.
        //
        // 🔴 Sin esto, el cliente tocaba el botón y el bot le contestaba
        // "Recibí tu mensaje 🙌 Todavía no puedo abrir ese tipo de archivo" —
        // porque caía en la rama de los tipos no soportados. O sea: justo al
        // que levantó la mano se le respondía con una confusión, y la plantilla
        // que pagamos por aprobar no servía para nada.
        //
        // Meta manda esto de dos formas según el tipo de botón, así que se
        // miran las dos.
        // ====================================================================
        if (!text && (msg.type === "button" || msg.type === "interactive")) {
          const titulo =
            msg.button?.text ||
            msg.interactive?.button_reply?.title ||
            msg.interactive?.list_reply?.title ||
            "";
          const payload = msg.button?.payload || msg.interactive?.button_reply?.id || "";
          text = String(titulo || payload).trim();

          anotarEvento({ tipo: "boton-tocado", de: from, texto: text.slice(0, 60) });
          console.log(`👉 ${from} tocó el botón "${text}"`);

          // Un "no" por botón es una respuesta explícita y se respeta sin
          // molestarlo más. No pasa por la IA: sería absurdo intentar venderle
          // a alguien que acaba de decir que no.
          if (/^no[, ]|no,? gracias|no me interesa|ya no|no quiero/i.test(text)) {
            store.marcarNoMolestar(from);
            store.registrarSeguimiento(from); // no se le vuelve a escribir
            await sendText(
              from,
              "Listo, no te escribo más 🙌 Si algún día lo necesitás, acá estamos. ¡Buen camino! 🏍️"
            );
            console.log(`(${from}) dijo NO por botón. Marcado como noMolestar.`);
            return;
          }
        }

        // 🎙️ NOTAS DE VOZ — medido en el export: 439 conversaciones (7%) las usan
        // y 814 las mandó un cliente. Y preguntan justo lo que cierra: talla, 2
        // unidades, material. Antes se ignoraban en silencio y el cliente quedaba
        // esperando para siempre. Se transcriben y entran al MISMO flujo que un
        // mensaje escrito, así respetan todas las reglas de precio del guion.
        if ((msg.type === "audio" || msg.type === "voice") && from) {
          const mediaId = msg.audio?.id || msg.voice?.id;
          const t0 = Date.now();
          const r = mediaId
            ? await audio.transcribirNotaDeVoz(mediaId)
            : { ok: false, error: "el mensaje de audio no trae id de medios" };

          if (r.ok) {
            text = r.texto;
            anotarEvento({ tipo: "audio-transcrito", de: from, texto: text.slice(0, 120), ms: Date.now() - t0 });
            console.log(`🎙️ Audio de ${from} transcrito en ${Date.now() - t0}ms: "${text.slice(0, 90)}"`);
          } else {
            anotarEvento({ tipo: "audio-fallido", de: from, error: String(r.error).slice(0, 160) });
            console.error(`🔴 No se pudo transcribir el audio de ${from}: ${r.error}`);
            // Nunca dejar al cliente sin respuesta: se le pide por escrito.
            await sendText(
              from,
              "Te escuché a medias, se me cortó el audio 🙈 ¿Me lo escribís? Así te respondo bien y no te hago repetir."
            );
            return;
          }
        }

        // ====================================================================
        // 💸 UNA IMAGEN PUEDE SER UN COMPROBANTE DE PAGO (8-oct, caso Wilmer)
        //
        // EL CASO. Cliente con pago anticipado: transfirió y mandó la captura
        // del comprobante a las 8 de la mañana. Cayó en la rama de abajo, el bot
        // le dijo "todavía no puedo abrir ese tipo de archivo" y el `continue`
        // cortó el turno. Apareció al día siguiente POR INSTAGRAM preguntando
        // por su guía. El pedido nunca se despachó.
        //
        // 🔴 LO QUE DE VERDAD FALLÓ FUE EL `continue`, no la respuesta. Al
        // cortar ahí, el mensaje del cliente NO pasaba por store.pushMsg: no
        // quedaba en el historial, así que no existía para el panel, ni para el
        // embudo, ni para el puntaje de atencion.js. Un cliente que YA PAGÓ era
        // invisible para todo el sistema. Y como no quedaba rastro, tampoco se
        // puede saber cuántos pedidos se perdieron así antes.
        //
        // 🔑 Y encima el guion se lo PEDÍA: prompt.js le dice "envía el
        // comprobante de pago por este chat". El bot pedía justo el único tipo
        // de archivo que no sabía recibir.
        //
        // EL ORDEN DE ACÁ ABAJO ES A PROPÓSITO:
        //   1. guardar el mensaje   ← lo primero, nunca más un mensaje invisible
        //   2. leer la imagen       ← un lujo: si falla, se sigue igual
        //   3. marcar el pedido     ← queda frenado para que no se despache
        //   4. avisarle al dueño    ← se manda SIEMPRE, con datos o sin ellos
        //   5. contestarle al cliente
        // ====================================================================
        if (!text && from && comprobante.puedeSerComprobante(msg)) {
          const mediaId = comprobante.mediaIdDe(msg);
          const esperaba = store.getConv(from).esperaComprobante === true;

          // 1. PRIMERO SE GUARDA. Antes que la IA, antes que la red, antes que
          // cualquier cosa que pueda fallar: así el chat deja rastro aunque todo
          // lo demás se caiga. Es la corrección del bug de fondo.
          store.pushMsg(from, "user", "[el cliente mandó una imagen: posible comprobante de pago]", {
            tipo: msg.type,
            mediaId: mediaId || null,
            comprobante: true,
          });
          anotarEvento({ tipo: "comprobante-recibido", de: from, clase: msg.type, esperaba });

          // 2. Intentar leerla. `datos` queda en null si no se pudo, y el aviso
          // lo dice con esas palabras en vez de callarse.
          const t0 = Date.now();
          const lectura = await comprobante.leerDeMedia(mediaId, msg.document?.mime_type || msg.image?.mime_type);
          const datos = lectura.ok ? lectura.datos : null;
          if (lectura.ok) {
            console.log(
              `💸 Imagen de ${from} leída en ${Date.now() - t0}ms — ` +
                `${datos.esComprobante ? "ES comprobante" : `NO parece comprobante (${datos.queEs || "?"})`}` +
                `${datos.monto ? ` · $${datos.monto}` : ""}`
            );
          } else {
            console.error(`🔴 No se pudo leer la imagen de ${from}: ${lectura.error}`);
            anotarEvento({ tipo: "comprobante-ilegible", de: from, error: String(lectura.error).slice(0, 160) });
          }

          // 🔕 6-dic: en 48 h llegaron 39 imágenes y casi todas eran fotos de la
          // dirección, stickers o capturas del anuncio; cada una mandaba alerta.
          // Ahora solo cuenta como pago si la lectura dice que ES un comprobante,
          // o si no se pudo leer y el chat estaba esperando un pago anticipado.
          const esPago = datos ? datos.esComprobante === true : esperaba;
          if (!esPago) {
            anotarEvento({ tipo: "imagen-no-comprobante", de: from, que: datos ? String(datos.queEs || "").slice(0, 60) : "ilegible" });
            console.log(`🖼️ Imagen de ${from} que no es comprobante: sin alerta ni marca de pago.`);
            // Que el historial no siga diciendo "posible comprobante": la IA lo lee
            // y puede reemitir el pedido como pago anticipado (10-dic, radios).
            if (datos) store.reetiquetarImagenNoComprobante(from, mediaId, datos.queEs);
            // 📸 20-dic: la captura del ANUNCIO de un producto es una pregunta por ese
            // producto. Se le contestaba "recibí tu imagen, el equipo la revisa" y el
            // cliente quedaba sin precio (y el bot seguía con el impermeable). Ahora
            // sigue como si hubiera escrito por ese producto. Solo si es un anuncio:
            // la foto de un producto que ya recibió puede ser una garantía.
            const queEs = String((datos && datos.queEs) || "");
            const delAnuncio =
              /anuncio|publicidad|instagram|facebook|captura|promoci|publicaci/i.test(queEs)
                ? require("./catalogo").productoEn(queEs)
                : null;
            if (delAnuncio && delAnuncio.producto && !delAnuncio.adjetivo) {
              if (!delAnuncio.generico) store.fijarProductoActivo(from, delAnuncio.producto, "mandó la foto del anuncio");
              text = `Quiero información de lo que sale en la foto del anuncio que te mandé (${queEs.slice(0, 120)})`;
              anotarEvento({ tipo: "foto-de-anuncio", de: from, producto: delAnuncio.producto });
              console.log(`📸 ${from} mandó la foto del anuncio (${delAnuncio.producto}): sigue la venta de ese producto.`);
            } else {
              await sendText(from, comprobante.respuestaAlCliente(datos));
              return;
            }
          }
          // 🚚 20-dic: pagó el contraentrega por el enlace de Coordinadora. Está bien
          // pagado, pero no es plata que entre a la cuenta: ni aviso ni marca de pago.
          if (comprobante.aQuienLePago(datos) === "transportadora") {
            const conGuia = store.pedidoDespachadoContraentregaDe(from, 30);
            const rta = comprobante.respuestaPagoATransportadora(datos, conGuia);
            store.reetiquetarImagenNoComprobante(
              from,
              mediaId,
              "",
              `[el cliente mandó el comprobante de su pago${datos.monto ? ` de $${datos.monto.toLocaleString("es-CO")}` : ""} ` +
                "a la TRANSPORTADORA: es el recaudo de su contraentrega, no un pago anticipado a BikerPro]"
            );
            anotarEvento({ tipo: "comprobante-transportadora", de: from, monto: datos.monto || null });
            console.log(`🚚 Comprobante de ${from} a la transportadora: no se avisa al dueño.`);
            await sendText(from, rta);
            store.pushMsg(from, "assistant", rta);
            return;
          }
          // Mismo comprobante reenviado (o dos capturas seguidas): una sola alerta.
          const convAntes = store.getConv(from);
          const repetido =
            Number(convAntes.comprobanteRecibidoEl || 0) > Date.now() - 30 * 60 * 1000 &&
            convAntes.comprobanteDatos &&
            datos &&
            Number(convAntes.comprobanteDatos.monto || 0) === Number(datos.monto || 0);

          // 3. Marcar el pedido para que NO se despache sin verificar la plata.
          store.marcarComprobanteEnChat(from, datos);
          const pedido = store.marcarComprobanteRecibido(from, datos);
          if (repetido) {
            console.log(`🔁 Comprobante repetido de ${from}: ya se avisó hace menos de 30 min.`);
            await sendText(from, comprobante.respuestaAlCliente(datos));
            return;
          }

          // 4. AVISARLE AL DUEÑO. Esto va aunque no haya pedido y aunque la
          // imagen no se haya podido leer: enterarse es el punto.
          //
          // ⚠️ Si OWNER_WHATSAPP no está puesto, el aviso se perdería en
          // silencio y volveríamos exactamente al bug de origen. Así que se
          // grita en el log, que sí sobrevive.
          const aviso = comprobante.avisoParaDueno({ de: from, datos, error: lectura.error, pedido });
          if (OWNER) {
            await sendText(OWNER, aviso);
          } else {
            console.error(
              `🔴🔴 LLEGÓ UN COMPROBANTE DE PAGO Y NO HAY A QUIÉN AVISARLE: OWNER_WHATSAPP ` +
                `no está configurado. Poné esa variable YA. El aviso que no se pudo mandar era:\n${aviso}`
            );
          }

          // 5. Contestarle al cliente. Nunca más "no puedo abrir ese archivo" a
          // alguien que acaba de pagar.
          await sendText(from, comprobante.respuestaAlCliente(datos));
          return;
        }

        // Otros tipos (stickers, videos, ubicaciones): el bot no los procesa,
        // pero el mensaje SÍ se guarda. Un mensaje que no queda en el historial
        // es un cliente que desaparece del panel y del embudo —ese fue el error
        // que costó el pedido del 8-oct—, así que acá ya no se corta sin anotar.
        if (!text && from && msg.type !== "text") {
          store.pushMsg(from, "user", `[el cliente mandó un ${msg.type}, que el bot no puede abrir]`, {
            tipo: msg.type,
            // 📷 El id de medios TAMBIÉN para estos tipos. El bot no los procesa,
            // pero con el id guardado el dueño puede abrirlos desde el panel —y
            // un video o un sticker pueden traer el dato que falta igual que una
            // foto. Es un texto corto: no pesa en el historial.
            mediaId: msg[msg.type]?.id || null,
          });
          anotarEvento({ tipo: "no-soportado", de: from, clase: msg.type });
          console.log(`(${from}) mandó un ${msg.type}, que el bot todavía no procesa.`);
          await sendText(
            from,
            "Recibí tu mensaje 🙌 Todavía no puedo abrir ese tipo de archivo. ¿Me contás por escrito qué necesitás?"
          );
          return;
        }

        if (!text) return;

        // Si pide que no le escriban mas, se respeta para siempre y se saca
        // del seguimiento. Esto va ANTES de la pausa: aunque un humano tenga el
        // chat, la peticion se registra igual.
        // ====================================================================
        // 🛑 ¿PIDIÓ QUE NO LE ESCRIBAN? (mejorado el 26-sep)
        //
        // La expresión que había acá tenía dos problemas medidos:
        //   · de cuatro frases reales de rechazo, detectaba UNA
        //   · y `no quiero` marcaba como noMolestar a quien decía
        //     "no quiero rojo, quiero azul" — le cortaba el seguimiento a un
        //     cliente que estaba ELIGIENDO EL COLOR
        //
        // Ahora una corrección del pedido gana sobre el rechazo. Ver rechazo.js.
        // ====================================================================
        const evalRechazo = rechazo.evaluar(text);
        if (evalRechazo.rechaza) {
          store.marcarNoMolestar(from);
          console.log(`(${from}) pidio no ser contactado (${evalRechazo.motivo}). Marcado como noMolestar.`);
          // 🛑 20-dic: al que está molesto se le contesta UNA vez, sin vender nada ni
          // preguntarle nada. Con un pedido en curso sigue el camino normal: puede
          // ser un reclamo.
          const PARAR = "Listo, no te escribimos más 🙌 Disculpa la molestia.";
          const conv = store.getConv(from);
          const tienePedido = store.todosLosPedidos().some((p) => String(p.telefono_chat || "") === String(from));
          if (evalRechazo.fastidio && !tienePedido && !conv.paused && !text.includes("?")) {
            const yaSeLoDijo = [...(conv.messages || [])].reverse().find((m) => m && m.role === "assistant")?.content === PARAR;
            store.pushMsg(from, "user", text);
            anotarEvento({ tipo: "pidio-no-mensajes", de: from });
            if (!yaSeLoDijo) {
              await sendText(from, PARAR);
              store.pushMsg(from, "assistant", PARAR);
            }
            return;
          }
        } else if (evalRechazo.esCorreccion) {
          console.log(`(${from}) dijo "no" pero es una corrección del pedido, NO un rechazo.`);
        }

        // ====================================================================
        // 🚚 ¿CONTESTÓ EL RECORDATORIO PRE-ENTREGA CON UN PROBLEMA? (29-oct)
        //
        // "No tengo la plata", "no voy a estar", "me cambié de dirección",
        // "cancelen": cada una es una devolución que todavía se puede evitar si
        // el dueño se entera HOY. Va antes de la pausa por lo mismo que el pago
        // declarado: no puede depender de que alguien esté mirando el chat.
        //
        // ⚠️ Solo marca y avisa. La respuesta del bot sigue su camino normal.
        // ====================================================================
        try {
          const riesgo = recordatorioEntrega.revisarRespuesta(from, text);
          if (riesgo) {
            store.fijarCategoria(from, "posventa", `riesgo de devolución: ${riesgo.etiqueta}`);
            anotarEvento({ tipo: "riesgo-entrega", de: from, riesgo: riesgo.tipo, nuevo: riesgo.nuevo });
            console.log(`⚠️ ${from} contestó el recordatorio de entrega: ${riesgo.etiqueta}`);
            if (riesgo.nuevo) {
              if (OWNER) {
                await sendText(OWNER, recordatorioEntrega.avisoParaElDueno(from, text, riesgo));
              } else {
                console.error("🔴 RIESGO DE DEVOLUCIÓN SIN A QUIÉN AVISAR: OWNER_WHATSAPP no está configurado.");
              }
            }
          }
        } catch (e) {
          console.error(`🔴 No se pudo revisar la respuesta al recordatorio de entrega: ${e.message}`);
        }

        // ====================================================================
        // 💸 PAGO ANTICIPADO DETECTADO POR TEXTO
        //
        // Pedido textual del dueño después del caso del 8-oct: "me gustaría que
        // cuando una persona vaya a hacer pago anticipado que también quede
        // marcado de alguna forma distinta para yo poder estar pendiente de si
        // hace el pago y envía el comprobante".
        //
        // Son dos momentos distintos y los dos importan:
        //   (a) ELIGE pagar anticipado  → se marca el chat y queda en espera.
        //   (b) dice que YA PAGÓ        → plata que ya se movió: aviso fuerte.
        //
        // 🔑 VA ANTES DEL CANDADO DE PAUSA. Si un humano ya tomó el chat, el bot
        // no contesta —correcto—, pero un "ya pagué" no puede depender de que
        // alguien esté mirando esa pantalla justo en ese momento. El aviso se
        // manda igual.
        //
        // ⚠️ Y no corta el turno: el mensaje sigue su camino normal a la IA.
        // Esto solo observa y avisa.
        // ====================================================================
        if (from && text) {
          if (comprobante.eligePagoAnticipado(text)) {
            // Solo la primera vez: marcarPagoAnticipadoEsperado devuelve false
            // si el chat ya estaba marcado, así que no se repite el aviso cada
            // vez que el cliente vuelve a nombrar Nequi.
            if (store.marcarPagoAnticipadoEsperado(from)) {
              anotarEvento({ tipo: "pago-anticipado-elegido", de: from, texto: text.slice(0, 80) });
              console.log(`🔖 ${from} va a pagar por adelantado. Chat marcado: queda esperando comprobante.`);
              // 🔕 6-dic: ya no se avisa al dueño solo porque el cliente nombró
              // Nequi o "anticipado" (era la alerta más ruidosa y casi nunca
              // terminaba en pago). El chat queda marcado; el aviso llega cuando
              // entra el comprobante o el cliente dice que ya pagó.
            }
          }

          // (b) Dice que ya pagó. Puede venir con imagen o sin ella —hay clientes
          // que avisan primero y mandan la captura después, y otros que nunca la
          // mandan—. En todos los casos el dueño tiene que poder ir a mirar.
          if (comprobante.declaraPagoHecho(text)) {
            anotarEvento({ tipo: "pago-declarado", de: from, texto: text.slice(0, 80) });
            console.log(`💸 ${from} dice que YA PAGÓ: "${text.slice(0, 90)}"`);
            // Si el comprobante ya llegó hace poco, ese aviso (con monto y datos)
            // alcanza: no se manda otro por el "ya pagué".
            const comprobanteReciente =
              Number(store.getConv(from).comprobanteRecibidoEl || 0) > Date.now() - 2 * 60 * 60 * 1000;
            // 🚚 20-dic: con la guía contraentrega ya afuera, "ya pagué" es casi
            // siempre el enlace de la transportadora. No se manda al dueño a buscar
            // esa plata; si fue a nuestra cuenta, el comprobante sí le avisa.
            const yaSalio = comprobanteReciente ? null : store.pedidoDespachadoContraentregaDe(from, 30);
            if (yaSalio) {
              console.log(`🚚 ${from} dice que pagó y su guía contraentrega ya salió: no se avisa al dueño.`);
              // Un mensaje largo o con pregunta trae algo más: lo contesta la IA.
              if (!store.isPaused(from) && text.length <= 45 && !text.includes("?")) {
                const rta = comprobante.respuestaYaPagoContraentrega(yaSalio);
                store.pushMsg(from, "user", text);
                await sendText(from, rta);
                store.pushMsg(from, "assistant", rta);
                return;
              }
            } else if (!comprobanteReciente && store.debeAvisarPagoDeclarado(from)) {
              const pedidoDicho = store.pedidoAbiertoDe(from);
              if (OWNER) {
                await sendText(
                  OWNER,
                  `💸 EL CLIENTE DICE QUE YA PAGÓ: ${from}\n\n` +
                    `Lo que escribió:\n"${text.slice(0, 160)}"\n\n` +
                    (pedidoDicho
                      ? `Pedido: ${pedidoDicho.nombre || "?"} · ${pedidoDicho.ciudad || "?"} · ` +
                        `$${Number(pedidoDicho.total || 0).toLocaleString("es-CO")}\n`
                      : `⚠️ Este chat NO tiene un pedido guardado todavía.\n`) +
                    `\n⛔ Revisá la cuenta antes de despachar. Si la plata entró, marcá el pago en el panel.`
                );
              } else {
                console.error(
                  `🔴🔴 UN CLIENTE DICE QUE PAGÓ Y NO HAY A QUIÉN AVISARLE: OWNER_WHATSAPP no está configurado.`
                );
              }
            }
          }
        }

        if (store.isPaused(from)) {
          console.log(`(${from}) en modo humano; el bot no responde.`);
          return;
        }

        console.log(`Cliente ${from}: ${text}`);
        const { reply, order, handoff, media, pedidoRescatado, revisionHumana, posventaSoporte } =
          await generateReply(from, text);
        if (reply) {
          // 🔴 Registrar el RESULTADO del envío, no solo el intento. Si Meta
          // rechaza el mensaje, esto es lo único que lo delata en los logs.
          const envio = await sendText(from, reply);
          if (envio && envio.ok) {
            console.log(`→ Respondido a ${from} (id ${envio.messageId})`);
            // 📲 QR de pago: una sola vez por chat, justo después de los datos.
            try {
              const conv = store.getConv(from);
              const digitos = [...datosDePago.digitosPermitidos()];
              if (!conv.qrPagoEnviadoEl && pagoQr.existe() && pagoQr.urlPublica() && pagoQr.traeDatosDePago(reply, digitos)) {
                const r = await sendImage(from, pagoQr.urlPublica(), pagoQr.CAPTION);
                if (r && r.ok) {
                  store.marcarQrPagoEnviado(from);
                  store.pushMsg(from, "assistant", "[📲 se envió el QR de pago Bre-B]");
                } else {
                  console.error(`🔴 QR de pago no enviado a ${from}: ${JSON.stringify(r && r.body).slice(0, 200)}`);
                }
              }
            } catch (e) {
              console.error(`🔴 Error mandando el QR de pago: ${e.message}`);
            }
          } else {
            // Un rechazo en el POST /messages NUNCA genera evento `statuses`,
            // porque Meta no creó el mensaje. Si no lo anotamos acá, el fallo
            // solo existe en el log de Render y desde fuera es invisible.
            anotarEvento({
              tipo: "envio-rechazado",
              para: from,
              http: envio?.status,
              error: envio?.body?.error?.message || JSON.stringify(envio?.body).slice(0, 200),
              code: envio?.body?.error?.code,
            });
            console.error(
              `🔴 MENSAJE NO ENTREGADO a ${from}. Meta respondió ${envio?.status}: ` +
                JSON.stringify(envio?.body)
            );
          }
        }

        // Enviar fotos/videos si el bot los solicitó
        for (const key of media || []) {
          // 📚 CATÁLOGO: si está configurado, es mejor que una foto suelta
          // porque trae descripción y precio. Si NO está configurado, se cae
          // al cuadro de colores para no dejar al cliente sin nada.
          if (key === "catalogo") {
            if (catalogoActivo()) {
              const envio = await sendCatalog(
                from,
                "Acá podés ver todo nuestro catálogo con fotos y detalles 🏍️",
                process.env.CATALOG_THUMBNAIL || undefined,
                "Pago contraentrega en toda Colombia"
              );
              if (!envio.ok) {
                anotarEvento({ tipo: "envio-rechazado", para: from, http: envio.status, error: "catálogo: " + JSON.stringify(envio.body?.error || envio.body).slice(0, 200), code: envio.body?.error?.code });
                console.error("🔴 Catálogo no enviado:", JSON.stringify(envio.body));
                // Respaldo: mandar la foto de colores para no dejarlo sin nada
                const alt = MEDIA.colores;
                if (alt?.url) await sendImage(from, alt.url, alt.caption);
              }
            } else {
              console.log("Catálogo pedido pero CATALOG_ID no está configurado; mando la foto de colores.");
              const alt = MEDIA.colores;
              if (alt?.url) await sendImage(from, alt.url, alt.caption);
            }
            continue;
          }

          // 🔑 La URL sale del resolvedor y no de `MEDIA[key].url`: el archivo real
          // puede llamarse `v10-puesto.png` aunque el catálogo lo declare como
          // `v10-puesto`, y si la URL no coincide con el archivo exacto Meta
          // devuelve 404 y el cliente no recibe nada — sin que nadie se entere.
          const item = resolverMedia(key);
          if (!item || !item.url) {
            console.log(
              `📸 Media '${key}' sin foto disponible: no hay archivo en docs/img/ ni variable de ` +
                `entorno configurada. NO se manda nada en su lugar.`
            );
            continue;
          }
          if (item.type === "video") await sendVideo(from, item.url, item.caption);
          else await sendImage(from, item.url, item.caption);
        }

        // Cerro pedido: no se le manda ningun seguimiento mas.
        if (order) store.marcarComprado(from);

        // 🔁 6-dic (caso Inzá): después del "confirmado" el cliente escribió
        // "estaré pendiente" y "okey"; en cada turno la IA reemitió el bloque.
        // `saveOrder` no lo guardó otra vez (duplicadoIgnorado), pero el aviso
        // salía igual: 3 "NUEVO PEDIDO" por una venta. Un duplicado puro ya no
        // avisa; sí avisa si trajo la confirmación o datos distintos.
        const avisoRepetido =
          order && order.duplicadoIgnorado && !order.confirmadoDespues && !order.correccionesSinAplicar;
        if (avisoRepetido) {
          console.log(`🔁 Pedido reemitido de ${from}: ya estaba guardado, no se repite el aviso.`);
        }
        if (order && OWNER && !avisoRepetido) {
          // 🟠 Si el pedido hubo que RECONSTRUIRLO porque el bloque llegó
          // cortado, el aviso lo dice primero: puede faltarle un campo y el
          // dueño tiene que revisarlo antes de despachar. Antes este pedido
          // simplemente no existía.
          const avisoRescate = pedidoRescatado
            ? `🟠 ESTE PEDIDO SE RECONSTRUYÓ\n` +
              `La respuesta de la IA llegó cortada y el pedido se armó con los datos que se pudieron leer.\n` +
              `⚠️ REVISÁ que no falte ningún dato antes de despachar.\n\n`
            : "";
          // 🔴 Si el pedido no tiene celular, el aviso lo dice PRIMERO y fuerte.
          // Un pedido sin teléfono no se puede despachar: la transportadora lo
          // exige para la guía. Si esto va al final o en letra chica, el dueño
          // lo despacha igual y el paquete se pierde o la guía se rechaza.
          const alerta = order.sinTelefono
            ? `🔴🔴 OJO: ESTE PEDIDO NO TIENE CELULAR\n` +
              `El cliente usa nombre de usuario de WhatsApp, así que no tenemos su número.\n` +
              `⛔ NO LO DESPACHES: pedile el celular por el chat primero.\n\n`
            : "";
          // ==================================================================
          // 🚦 EL ENCABEZADO DEL AVISO DICE LA VERDAD
          //
          // 🔴 Antes TODO pedido llegaba como "🟢 NUEVO PEDIDO", incluido uno con
          // el total sin cuadrar. El dueño lee el aviso en el celular y despacha;
          // el verde le dice que está todo bien. Un pedido que requiere revisión
          // no puede anunciarse con el mismo encabezado que uno listo.
          //
          // Los motivos salen de store.motivosDeRevision(), que es el mismo
          // criterio que usa el panel y el CSV. Una sola fuente de verdad.
          // ==================================================================
          const revisiones = store.motivosDeRevision(order);
          const encabezado = revisiones.length
            ? `🔴 PEDIDO QUE NO SE PUEDE DESPACHAR TODAVÍA\n` +
              revisiones.map((m) => `• ${m.etiqueta}${m.detalle ? `: ${m.detalle}` : ""}`).join("\n") +
              `\n\n`
            : `🟢 NUEVO PEDIDO BikerPro\n`;
          await sendText(
            OWNER,
            avisoRescate +
              alerta +
              encabezado +
              `Nombre: ${order.nombre}\nCel: ${order.celular || "🔴 FALTA"}\n` +
              `Ciudad: ${order.ciudad}\nDir: ${order.direccion || "🔴 FALTA"}\n` +
              // 6-dic: los intercomunicadores y radios no tienen color ni talla;
              // antes salía "Color: undefined · Talla: undefined".
              ([order.color && `Color: ${order.color}`, order.talla && `Talla: ${order.talla}`]
                .filter(Boolean)
                .join(" · ")
                .replace(/(.+)/, "$1\n")) +
              // 🔴 "Total al recibir" estaba fijo en el código y era MENTIRA en
              // los pedidos anticipados: en esos no se recauda nada en la puerta
              // —ya pagó, o debería haber pagado—. Despachar a recaudar un pedido
              // anticipado es cobrarle dos veces al cliente.
              (store.esPagoAnticipado(order)
                ? `Total: $${Number(order.total).toLocaleString("es-CO")} 💸 PAGO ANTICIPADO (no se recauda en la entrega)\n`
                : `Total al recibir: $${Number(order.total).toLocaleString("es-CO")}\n`) +
              `Chat: ${order.telefono_chat}` +
              (order.celularDelChat ? `\n(el celular se tomó del número por el que escribe)` : "") +
              // ⚠️ Ya le habíamos vendido a este cliente. Puede ser una compra
              // real o el bot confundiéndose con un cliente que contestó su
              // guía. Avisarlo ACÁ evita despachar un paquete inventado.
              (order.posible_duplicado
                ? `\n\n⚠️ OJO: este cliente YA tenía un pedido de $${Number(
                    order.pedido_previo_total || 0
                  ).toLocaleString("es-CO")}. Confirmá con él antes de despachar.`
                : "") +
              // 🔴 No hubo un "sí" reconocible. Leer el chat antes de despachar.
              (order.sin_confirmar
                ? `\n\n🔴 OJO: el cliente NO dijo un "sí" claro. Leé el chat antes de despachar.`
                : "") +
              // 🏢 Si es entrega en oficina, o si la dirección no está clara, el
              // aviso lo dice ACÁ. Enterarse con el PDF de las guías ya subido
              // cuesta una llamada y un despacho trabado.
              avisoDireccion(order) +
              // 🔕 6-dic: antes esto salía en 2-3 mensajes aparte por el mismo pedido.
              (revisionHumana
                ? `\n\n🔧 El bot corrigió algo antes de enviarlo (${revisionHumana.detalle}). ${revisionHumana.sinPausa ? "El bot sigue atendiendo." : "El chat quedó en pausa."}`
                : "") +
              (handoff ? `\n\n🙋 Además pidió hablar con un asesor: el bot quedó en pausa.` : "")
          );
        }
        if (handoff && OWNER && (!order || avisoRepetido)) {
          await sendText(OWNER, `🙋 El cliente ${from} pidió hablar con un asesor. El bot quedó en pausa para ese chat.`);
        }
        // ==================================================================
        // 🔧 El bot dijo algo que no puede respaldar y se corrigió al vuelo.
        //
        // 🔴 Antes esto solo pausaba el chat, y una pausa no le avisa a nadie: el
        // dueño se enteraba si abría ese chat por casualidad. Acá se conecta la
        // derivación con el aviso, que es lo que pedía la revisión.
        // ==================================================================
        if (revisionHumana && !revisionHumana.silencioso && OWNER && (!order || avisoRepetido)) {
          await sendText(
            OWNER,
            `🔧 REVISÁ ESTE CHAT: ${from}
` +
              `El bot escribió algo que no podemos sostener y se corrigió antes de enviarlo.

` +
              `Lo que se cambió: ${revisionHumana.detalle}

` +
              (revisionHumana.sinPausa
                ? `El bot le pidió al cliente que precise y SIGUE atendiendo: mirá si hace falta intervenir.`
                : `El cliente recibió una versión sin esa promesa. El chat quedó en pausa: seguí vos.`)
          );
        }
        // ==================================================================
        // 🛟 SOPORTE DE POSVENTA: garantía, cambio, o algo que llegó mal.
        //
        // Un cliente que ya pagó y tiene el producto con un problema no puede
        // quedar esperando a que alguien mire el panel. El chat NO se pausa —el
        // bot puede seguir siendo útil— pero el dueño se entera en el momento.
        // ==================================================================
        if (posventaSoporte && OWNER) {
          await sendText(
            OWNER,
            `🛟 POSVENTA: ${from}
` +
              `${posventaSoporte}

` +
              `Ya compró y tiene un problema con el producto. En el panel sale con borde violeta ` +
              `y el atajo «🛟 Posventa» arriba. El bot sigue activo en ese chat.`
          );
        }
        }); // 🚦 fin del turno de este cliente
      }
    }
  }
}

// Diagnostico del seguimiento de 72h: cuantos estan esperando cada paso.
// No manda nada, solo cuenta. Visitar /seguimiento para ver el estado.
app.get("/seguimiento", (req, res) => {
  // Filtraba los nombres de las plantillas y el estado interno sin pedir nada.
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  // 🔴 Se muestra la configuración EFECTIVA, no las variables de entorno. Antes
  // esta pantalla decía `plantilla_2: "(sin configurar)"` mientras el módulo
  // tenía un default en el código listo para mandar: una diferencia que hace
  // tomar la decisión al revés. Ver el comentario en seguimiento.js.
  res.json({
    ...seguimiento.configuracionEfectiva(),
    // 📊 Qué pasó con cada paso: enviados, cuántos contestaron, cuántos
    // compraron. Es la única forma de saber cuál de los tres toques paga.
    porPaso: store.estadisticasSeguimiento(),
    estado: seguimiento.diagnostico(),
    // 📋 El rescate del cuadro sin responder (24-nov): cuántos se mandaron y
    // cuántos terminaron con el pedido confirmado.
    rescate_cuadro: rescateCuadro.diagnostico(),
  });
});

// Dispara una pasada de seguimiento AHORA, sin esperar los 30 min.
// Sirve para probar. Respeta todas las reglas (no manda a quien no toca).
// 🧪 Resultado de la prueba de descuento en el toque de 20 h (11-dic).
// A = texto normal, B = promo "solo por hoy". Ver oferta-seguimiento.js.
app.get("/prueba-descuento", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  res.json({
    nota:
      "Toque de 20 h. A recibe el texto de siempre, B la promo. Compra = pedido confirmado y no anulado " +
      "después del mensaje. Comparar tasaCompra y ventasPorEnviado; decidir con 2-3 semanas de datos.",
    activa: !["0", "no", "off", "false", "apagado"].includes(
      String(process.env.SEGUIMIENTO_PRUEBA_DESCUENTO ?? "1").trim().toLowerCase()
    ),
    seguimientoActivo: process.env.SEGUIMIENTO_ACTIVO === "1",
    grupos: store.estadisticasPruebaDescuento(),
  });
});

app.get("/seguimiento/correr", async (req, res) => {
  // 🔴🔴 ESTA ERA LA PEOR: no pedía NADA y manda mensajes de WhatsApp a los
  // clientes (`sendText` y `sendTemplate` dentro de correrSeguimientos).
  // Cualquiera en internet podía dispararla, todas las veces que quisiera, y
  // hacer que BikerPro les escriba a sus propios clientes.
  //
  // Hoy estaba inerte solo porque SEGUIMIENTO_ACTIVO no está en "1". Esa no es
  // una protección: es una casualidad que se cae el día que se active.
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  try {
    res.json(await seguimiento.correrSeguimientos());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// 🎬 Disparador de Reels: estado, y ?disparar=1 corre el workflow ya (publica solo si toca franja).
app.get("/reels/disparador", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  if (req.query.disparar === "1") {
    try { await dispararReels.disparar("manual"); } catch (e) { return res.status(502).json({ error: e.message }); }
  }
  res.json(dispararReels.estado());
});

// 🚚 Recordatorio pre-entrega: qué haría, a quién le toca, y cómo van los riesgos.
// No manda nada. Igual que /seguimiento, pide el token del panel.
// 📍 15-dic: qué pedidos tienen la dirección incompleta y a quién le escribiría
// el recordatorio AHORA (en seco: no manda nada).
app.get("/recordatorio-direccion", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  try {
    res.json({
      activo: recordatorioDireccion.ACTIVO,
      maxVeces: recordatorioDireccion.MAX_VECES,
      enHorario: recordatorioDireccion.enHorario(Date.now()),
      seco: await recordatorioDireccion.correr({ seco: true, ignorarHorario: true }),
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/recordatorio-entrega", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  res.json({
    ...recordatorioEntrega.configuracionEfectiva(),
    estado: recordatorioEntrega.diagnostico(),
  });
});

// Dispara una pasada AHORA. Respeta todas las reglas, incluido el horario.
// 🔒 Manda mensajes a clientes: sin token, no.
app.get("/recordatorio-entrega/correr", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  try {
    res.json(await recordatorioEntrega.correr());
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ============================================================================
// 🔴 LOS ERRORES QUE NO TIRA NUESTRO CÓDIGO SALÍAN COMO HTML (3-oct)
//
// DE DÓNDE SALE. El dueño vio "el servidor respondió 400." al subir el PDF de
// una guía. Uno de los candidatos era un 400 que NO sale de ninguna de nuestras
// rutas: `express.raw()` lo tira cuando la subida se corta a mitad de camino
// ("request aborted") o cuando el tamaño declarado no coincide con lo que llegó.
// Y si el archivo pasa de 40 MB, tira un 413.
//
// Sin un manejador de errores, Express responde esos casos con una PÁGINA HTML.
// Los paneles esperan JSON: intentan leer el motivo, no lo encuentran, y lo
// único que les queda para mostrar es el número. Así un problema de conexión y
// un archivo que no es PDF se ven EXACTAMENTE IGUAL en la pantalla, siendo
// cosas opuestas —uno se arregla reintentando, el otro no—.
//
// 🔑 Va al final a propósito: un manejador de 4 argumentos solo corre cuando
// algo falló, y tiene que estar después de todas las rutas para verlas.
// ============================================================================
// eslint-disable-next-line no-unused-vars
// ============================================================================
// 💳 CRÉDITOS DE LA API DE CLAUDE (20-dic): prueba en sombra, reparador y
// vigilante. Ver sombra.js, reparador.js, vigilante.js y claude-api.js.
// ============================================================================
const sombra = require("./sombra");
const vigilante = require("./vigilante");
const claudeApi = require("./claude-api");
vigilante.iniciar({ store, sendText, owner: OWNER });

app.get("/sombra", (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  res.json({
    activa: sombra.activa(),
    muestreo: sombra.muestreo(),
    gastoDeHoy: claudeApi.gastoDeHoy(),
    ...sombra.resumen({ dias: Number(req.query.dias) || 14, ejemplos: Math.min(50, Number(req.query.ejemplos) || 10) }),
  });
});

app.get("/vigilante", async (req, res) => {
  if (req.query.token !== PANEL_TOKEN) return res.sendStatus(403);
  // ?ahora=1 corre una vuelta en el momento (para probarlo sin esperar 20 min).
  if (req.query.ahora === "1") {
    try {
      const r = await vigilante.vuelta({ store, sendText, owner: OWNER });
      return res.json({ ok: true, marcados: r.marcados, analizados: r.analizados, avisados: r.hallazgos.length, gastoDeHoy: claudeApi.gastoDeHoy() });
    } catch (e) {
      return res.status(500).json({ ok: false, error: e.message });
    }
  }
  res.json({ activo: vigilante.activo(), enHorario: vigilante.enHorario(), gastoDeHoy: claudeApi.gastoDeHoy(), ...vigilante.ultimasAlertas() });
});

app.use((err, req, res, next) => {
  if (!err) return next();
  const codigo = Number(err.status || err.statusCode) || 500;

  const motivo =
    err.type === "entity.too.large" || codigo === 413
      ? "El archivo es demasiado grande (el tope es 40 MB)."
      : err.type === "request.aborted" || /aborted/i.test(String(err.message || ""))
        ? "La subida se cortó antes de terminar. Casi siempre es la conexión: volvé a intentar."
        : err.type === "request.size.invalid"
          ? "El archivo llegó incompleto (el tamaño no coincide con lo que se recibió). Volvé a intentar."
          : err.type === "entity.parse.failed"
            ? "Lo que llegó no se pudo leer como JSON."
            : `Error ${codigo} en el servidor.`;

  // El detalle técnico va al log, no a la pantalla: ahí sirve para diagnosticar.
  console.error(
    `🔴 ${req.method} ${req.path} → ${codigo} (${err.type || err.code || "sin tipo"}): ${err.message}`
  );

  if (res.headersSent) return;
  // Siempre JSON: todas las pantallas que pueden provocar esto son paneles que
  // leen `error` para mostrárselo al dueño.
  res.status(codigo).json({ ok: false, error: motivo });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`BikerPro bot escuchando en puerto ${PORT} 🏍️`);

  // 💾 Contar este arranque en el propio disco. Es la evidencia de que los
  // datos sobreviven: si el contador va en 5, aguantaron 5 arranques. El panel
  // lo muestra en vez de suponer que el disco está bien solo porque existe la
  // variable DATA_DIR (que fue exactamente el aviso falso que teníamos).
  const marca = store.registrarArranque();
  const disco = store.estadoDelDisco();
  if (disco.discoAparte === true) {
    console.log(
      `💾 Disco persistente COMPROBADO en ${disco.dir} · arranque #${marca?.arranques || "?"}` +
        (disco.desde ? ` · datos desde ${disco.desde}` : "")
    );
  } else if (disco.configurado && disco.discoAparte === false) {
    console.warn(
      `🔴 DATA_DIR=${disco.dir} NO es un disco montado: es una carpeta del contenedor y se ` +
        "borra en el próximo despliegue. Revisá el Mount Path en Render → Settings → Disks."
    );
  }

  subscribeWaba();      // auto-suscribe la WABA al arrancar
  seguimiento.arrancar(); // reloj del seguimiento de 72h (solo si esta activo)
  recordatorioEntrega.arrancar(); // recordatorio pre-entrega 24-48h (solo si esta activo)
  recordatorioDireccion.arrancar(); // 15-dic: pide la dirección faltante (máx. 2 veces)
  rescateCuadro.arrancar(); // rescate del cuadro sin responder a los 20 min (va con el seguimiento)
  dispararReels.arrancar(); // pide a GitHub publicar el Reel de cada franja (6:30, 18:30, 20:45)
  // 🔧 25-nov: repara los totales "[object Object]N" que dejó el bug de /pedido-manual.
  try {
    const r = store.repararTotalesRotos();
    if (r.reparados) console.log(`🔧 Totales reparados: ${JSON.stringify(r)}`);
  } catch (e) {
    console.error(`🔧 No se pudieron reparar los totales: ${e.message}`);
  }
});
