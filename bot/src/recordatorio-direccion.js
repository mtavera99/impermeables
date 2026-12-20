// ============================================================================
// 📍 RECORDATORIO DE DIRECCIÓN — que ningún pedido se quede quieto sin dirección
//
// DE DÓNDE SALE (15-dic). Pedidos como "CC Plaza Central, Puente Aranda" (sin
// local) o "Toberín" (solo el barrio) llegaban a LISTO. El dueño:
//
//   "acuérdate de que no deje pasar pedidos si una persona no ha tirado la
//    dirección. Es importante que se lo esté recordando."
//
// El candado está en store.js (motivo `direccion_incompleta`: el pedido queda
// en REVISAR). Este módulo es el "recordando": si el cliente no contesta, el
// bot le vuelve a pedir el dato.
//
// 🔑 REGLAS:
//   · Solo pedidos sin guía, no anulados, con la dirección incompleta y de los
//     últimos 3 días.
//   · Máximo 2 recordatorios por pedido, con al menos 4 horas entre uno y otro,
//     y el primero 2 horas después del último mensaje del cliente (si está
//     escribiendo, el bot ya se lo pide en la conversación).
//   · Solo con la ventana de 24h abierta (texto libre). Sin ventana no se manda:
//     Meta lo rechaza (131047) y no hay plantilla para esto.
//   · De 8:00 a 19:00, hora Colombia. Se respeta `noMolestar`.
//
// 🔘 PRENDIDO POR DEFECTO (lo pidió el dueño). Se apaga con
// RECORDATORIO_DIRECCION_ACTIVO=0 en Render. /recordatorio-direccion dice qué
// haría sin mandar nada.
// ============================================================================

const store = require("./store");
const catalogo = require("./catalogo");
const guias = require("./guias");
const direccion = require("./direccion");
const { sendText } = require("./whatsapp");

const H = 60 * 60 * 1000;
const ACTIVO = process.env.RECORDATORIO_DIRECCION_ACTIVO !== "0";
const MAX_VECES = 2;
const SEPARACION = 4 * H;
const QUIETO_DESDE = 2 * H; // el cliente lleva 2h sin escribir
const EDAD_MAX = 72 * H;
const HORA_INICIO = 8;
const HORA_FIN = 19;

function horaBogota(ms) {
  return Number(
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Bogota", hour: "numeric", hour12: false }).format(
      new Date(ms)
    )
  ) % 24;
}

function enHorario(ms) {
  const h = horaBogota(ms);
  return h >= HORA_INICIO && h < HORA_FIN;
}

function textoDelRecordatorio(p) {
  const nom = String(p.nombre || "").trim().split(/\s+/)[0];
  let prod = "";
  try {
    const f = catalogo.de(p.producto || "impermeable");
    if (f && f.nombreCorto) prod = ` de ${f.nombreCorto}`;
  } catch {}
  const total = Number(p.total) > 0 ? ` ($${Number(p.total).toLocaleString("es-CO")})` : "";
  return (
    `${nom ? `¡Hola ${nom}! ` : "¡Hola! "}Te escribo por tu pedido${prod}${total} 📦 ` +
    `Para sacar la guía me falta ${direccion.loQueFaltaParaElCliente(p.direccion)}. ` +
    "Apenas me lo mandés, sale en el siguiente despacho 🏍️"
  );
}

/** ¿Le toca recordatorio a este pedido ahora? (sin mirar la conversación) */
function evaluar(p, ahora) {
  if (!p || p.anulado || p.guia) return { toca: false, motivo: "no_pendiente" };
  if (!store.direccionIncompleta(p)) return { toca: false, motivo: "direccion_ok" };
  const edad = ahora - Date.parse(p.fecha || 0);
  if (!(edad >= 0) || edad > EDAD_MAX) return { toca: false, motivo: "pedido_viejo" };
  const r = p.recordatorio_direccion || {};
  if ((r.veces || 0) >= MAX_VECES) return { toca: false, motivo: "ya_se_le_recordo" };
  if (r.ultimo && ahora - Date.parse(r.ultimo) < SEPARACION) return { toca: false, motivo: "muy_pronto" };
  return { toca: true, motivo: "falta_direccion" };
}

async function correr(opciones = {}) {
  const ahora = opciones.ahora || Date.now();
  const seco = opciones.seco === true;
  if (!ACTIVO && !seco) return { enviados: 0, motivo: "RECORDATORIO_DIRECCION_ACTIVO=0" };
  if (!opciones.ignorarHorario && !enHorario(ahora)) {
    return { enviados: 0, motivo: `fuera de horario (${HORA_INICIO}:00-${HORA_FIN}:00 Colombia)` };
  }
  const r = { revisados: 0, candidatos: 0, enviados: 0, fallidos: 0, saltados: 0, detalle: [] };
  for (const p of store.todosLosPedidos()) {
    r.revisados++;
    if (!evaluar(p, ahora).toca) continue;
    r.candidatos++;
    const to = guias.destinoDe(p);
    const conv = to ? store.getConv(to) : null;
    const ultimo = (conv && conv.ultimoDelCliente) || 0;
    const fin4 = String(to || "").slice(-4);
    if (!to || (conv && conv.noMolestar)) {
      r.saltados++;
      continue;
    }
    if (!(ultimo > 0 && ahora - ultimo < 24 * H)) {
      r.saltados++;
      r.detalle.push({ tel: `…${fin4}`, motivo: "ventana_cerrada" });
      continue;
    }
    if (ahora - ultimo < QUIETO_DESDE) {
      r.saltados++;
      r.detalle.push({ tel: `…${fin4}`, motivo: "escribio_hace_poco" });
      continue;
    }
    // 20-dic: a dos clientes una persona ya les había dicho "no nos falta ningún
    // dato" y a la mañana siguiente este recordatorio les volvió a pedir la
    // dirección. Si alguien del equipo escribió después del pedido, lo lleva él.
    const desde = Date.parse(p.fecha || 0);
    if (((conv && conv.messages) || []).some((m) => m && m.por === "humano" && Number(m.at) > desde)) {
      r.saltados++;
      r.detalle.push({ tel: `…${fin4}`, motivo: "lo_atiende_una_persona" });
      continue;
    }
    const texto = textoDelRecordatorio(p);
    if (seco) {
      r.detalle.push({ tel: `…${fin4}`, motivo: "mandaria", texto });
      continue;
    }
    const ref = p.id || p.fecha;
    if (!store.reclamarRecordatorioDireccion(ref, ahora, MAX_VECES, SEPARACION)) {
      r.saltados++;
      continue;
    }
    const envio = await sendText(to, texto);
    const ok = Boolean(envio && envio.ok);
    store.anotarRecordatorioDireccion(ref, {
      fecha: new Date(ahora).toISOString(),
      ok,
      ...(ok ? {} : { error: JSON.stringify(envio?.body?.error || envio?.body || "").slice(0, 200) }),
    });
    if (ok) {
      r.enviados++;
      store.pushMsg(to, "assistant", texto, { tipo: "recordatorio-direccion" });
      console.log(`📍 [recordatorio-direccion] …${fin4} pedido ${ref}`);
    } else {
      r.fallidos++;
      console.error(`🔴 [recordatorio-direccion] …${fin4} NO SALIÓ: ${JSON.stringify(envio?.body?.error || envio?.body).slice(0, 200)}`);
    }
  }
  return r;
}

function arrancar() {
  if (!ACTIVO) {
    console.log("Recordatorio de dirección DESACTIVADO (RECORDATORIO_DIRECCION_ACTIVO=0)");
    return;
  }
  console.log("Recordatorio de dirección ACTIVO ✅ revisando cada 30 min");
  const tick = () =>
    correr()
      .then((r) => {
        if (r.enviados || r.fallidos) console.log("[recordatorio-direccion] resumen:", JSON.stringify({ ...r, detalle: undefined }));
      })
      .catch((e) => console.error("[recordatorio-direccion] error:", e.message));
  setTimeout(tick, 3 * 60 * 1000);
  setInterval(tick, 30 * 60 * 1000);
}

module.exports = { arrancar, correr, evaluar, textoDelRecordatorio, enHorario, ACTIVO, MAX_VECES };
