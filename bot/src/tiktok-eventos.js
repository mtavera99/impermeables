// ============================================================================
// 📣 TIKTOK EVENTS API — le dice a TikTok qué clics sí escribieron y compraron
//
// Sin esto TikTok solo ve clics y optimiza a "gente que toca" (11-dic: 314
// clics → 2 chats). Con el puente v2 cada chat trae el id de la visita, que
// tiene el `ttclid` del clic. Se manda:
//   - `Contact`      cuando llega el chat (la campaña optimiza a esto: es el
//                    equivalente a "conversación iniciada" de Meta), y
//   - `PlaceAnOrder` cuando el pedido se despacha (igual que Purchase en Meta
//                    CAPI: no cuenta curiosos ni pedidos anulados).
//
// Se activa solo con TIKTOK_PIXEL_ID + TIKTOK_EVENTS_TOKEN en Render.
// TIKTOK_TEST_EVENT_CODE (opcional) manda todo como prueba.
// ============================================================================
const crypto = require("crypto");

const URL_API = "https://business-api.tiktok.com/open_api/v1.3/event/track/";

function getConfig(env = process.env) {
  return {
    pixelId: String(env.TIKTOK_PIXEL_ID || "").trim(),
    token: String(env.TIKTOK_EVENTS_TOKEN || "").trim(),
    testEventCode: String(env.TIKTOK_TEST_EVENT_CODE || "").trim(),
  };
}

function estaActivo(env = process.env) {
  const c = getConfig(env);
  return Boolean(c.pixelId && c.token);
}

/** +57XXXXXXXXXX → sha256 (TikTok pide E.164 con el +). */
function telefonoHash(tel) {
  const d = String(tel == null ? "" : tel).replace(/\D/g, "");
  let e164 = "";
  if (/^3\d{9}$/.test(d)) e164 = "+57" + d;
  else if (/^57\d{10}$/.test(d)) e164 = "+" + d;
  else if (d.length >= 10) e164 = "+" + d;
  return e164 ? crypto.createHash("sha256").update(e164).digest("hex") : "";
}

/**
 * @param {"Contact"|"PlaceAnOrder"|"ClickButton"} evento
 * @param {{eventId:string, visita?:object, telefono?:string, valor?:number,
 *          codigo?:string, ms?:number}} datos
 */
function construirPayload(evento, datos = {}, cfg = getConfig()) {
  const { eventId, visita = null, telefono = "", valor = null, codigo = "", ms = Date.now() } = datos;
  if (!evento || !eventId || !cfg.pixelId) return null;
  const user = {};
  if (visita && visita.ttclid) user.ttclid = visita.ttclid;
  if (visita && visita.ip) user.ip = visita.ip;
  if (visita && visita.ua) user.user_agent = visita.ua;
  const ph = telefonoHash(telefono);
  if (ph) user.phone = ph;
  // Sin ttclid ni teléfono TikTok no puede unir el evento a nadie.
  if (!user.ttclid && !user.phone) return null;

  const properties = { content_type: "product" };
  if (codigo) properties.content_id = codigo;
  if (Number(valor) > 0) {
    properties.currency = "COP";
    properties.value = Math.round(Number(valor));
  }
  const evt = {
    event: evento,
    event_time: Math.floor(ms / 1000),
    event_id: String(eventId),
    user,
    properties,
  };
  if (visita && visita.url) evt.page = { url: visita.url };

  const body = { event_source: "web", event_source_id: cfg.pixelId, data: [evt] };
  if (cfg.testEventCode) body.test_event_code = cfg.testEventCode;
  return body;
}

async function enviar(evento, datos = {}, { fetchFn = fetch, cfg = getConfig() } = {}) {
  if (!cfg.pixelId || !cfg.token) return { ok: false, motivo: "inactivo" };
  const body = construirPayload(evento, datos, cfg);
  if (!body) return { ok: false, motivo: "sin-datos" };
  try {
    const r = await fetchFn(URL_API, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Access-Token": cfg.token },
      body: JSON.stringify(body),
    });
    const j = await r.json().catch(() => ({}));
    const ok = r.ok && Number(j.code) === 0;
    if (!ok) console.warn(`⚠️ TikTok Events API ${evento}: ${r.status} ${j.code} ${j.message || ""}`);
    else console.log(`📣 TikTok ${evento} enviado (${datos.eventId})`);
    return { ok, status: r.status, code: j.code, message: j.message };
  } catch (e) {
    console.warn(`⚠️ TikTok Events API ${evento}: ${e.message}`);
    return { ok: false, motivo: e.message };
  }
}

module.exports = { getConfig, estaActivo, telefonoHash, construirPayload, enviar, URL_API };
