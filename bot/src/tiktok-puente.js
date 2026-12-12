// ============================================================================
// 🌉 PÁGINA PUENTE DE TIKTOK → WHATSAPP (11-dic)
//
// EL PROBLEMA, en orden:
//   1. TikTok no manda referral como Meta. La única forma de saber de qué
//      anuncio vino un cliente es un código en el mensaje prellenado: [TT-V10A].
//   2. Con el enlace wa.me directo, el navegador de TikTok mostraba la página
//      intermedia de WhatsApp en INGLÉS ("Open app"): 105 clics → 1 chat.
//   3. Con WhatsApp NATIVO entran chats, pero sin mensaje prellenado → sin
//      código → no se sabe el anuncio (solo "TikTok por descarte").
//
// LA SALIDA: el anuncio apunta a NUESTRA página (`/tt/TT-V10A`). La página:
//   - cuenta el clic por anuncio (archivo en el disco de Render), y
//   - abre la APP de WhatsApp de una vez con el texto y el código ya escritos
//     (`intent://` en Android, `whatsapp://` en iPhone), sin pasar por la
//     página en inglés. Si el teléfono no la abre solo, queda un botón verde
//     grande en español.
//
// Así cada chat vuelve a traer su código y el bot lo atribuye con
// `tiktok-ads.detectar` como antes. Clics por anuncio: `/tt-clics?token=`.
// ============================================================================

const fs = require("fs");
const path = require("path");
const tiktokAds = require("./tiktok-ads");

const DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");
const ARCHIVO = path.join(DIR, "tiktok-clics.json");
const NUMERO = String(process.env.TIKTOK_WA_NUMERO || "573227545695").replace(/\D/g, "");
const CODIGO_OK = /^TT-[A-Z0-9]{2,8}$/;

// Lo que el cliente ve escrito en WhatsApp. El código va al final entre
// corchetes: el bot lo quita antes de que lo lea la IA.
const TEXTOS = {
  V10: "¡Hola! 👋 Vi en TikTok el combo de 2 intercomunicadores V10 🏍️ y quiero más información",
  Q58: "¡Hola! 👋 Vi en TikTok el combo de 2 intercomunicadores Q58 con pantalla 🏍️ y quiero más información",
};

function normalizarCodigo(c) {
  const codigo = String(c || "").trim().toUpperCase();
  return CODIGO_OK.test(codigo) ? codigo : null;
}

function textoPara(codigo) {
  const ficha = tiktokAds.ANUNCIOS[codigo];
  const base = (ficha && TEXTOS[ficha.producto]) || "¡Hola! 👋 Vi su anuncio en TikTok 🏍️ y quiero más información";
  return `${base} [${codigo}]`;
}

function enlaces(codigo) {
  const t = encodeURIComponent(textoPara(codigo));
  const waMe = `https://wa.me/${NUMERO}?text=${t}`;
  return {
    waMe,
    esquema: `whatsapp://send?phone=${NUMERO}&text=${t}`,
    // Sin `package`: así abre WhatsApp o WhatsApp Business, el que tenga.
    intent: `intent://send?phone=${NUMERO}&text=${t}#Intent;scheme=whatsapp;S.browser_fallback_url=${encodeURIComponent(waMe)};end`,
  };
}

function leer() {
  try {
    return JSON.parse(fs.readFileSync(ARCHIVO, "utf8"));
  } catch {
    return {};
  }
}

function diaBogota(ms = Date.now()) {
  return new Date(ms - 5 * 3600 * 1000).toISOString().slice(0, 10);
}

/** Cuenta un clic. Nunca tumba la página: si el disco falla, igual redirige. */
function registrarClic(codigo, { ua = "", ttclid = "" } = {}) {
  try {
    const datos = leer();
    const dia = diaBogota();
    const d = (datos[dia] = datos[dia] || {});
    const c = (d[codigo] = d[codigo] || { clics: 0, android: 0, iphone: 0, otro: 0, conTtclid: 0 });
    c.clics++;
    if (/android/i.test(ua)) c.android++;
    else if (/iphone|ipad|ios/i.test(ua)) c.iphone++;
    else c.otro++;
    if (ttclid) c.conTtclid++;
    fs.mkdirSync(DIR, { recursive: true });
    const tmp = `${ARCHIVO}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(datos, null, 2));
    fs.renameSync(tmp, ARCHIVO);
  } catch (e) {
    console.warn(`⚠️ tiktok-puente: no se pudo contar el clic de ${codigo}: ${e.message}`);
  }
}

function clics(dias = 7) {
  const datos = leer();
  const salida = {};
  for (const dia of Object.keys(datos).sort().slice(-dias)) salida[dia] = datos[dia];
  return salida;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

function pagina(codigo, ua = "") {
  const e = enlaces(codigo);
  const android = /android/i.test(ua);
  const directo = android ? e.intent : e.esquema;
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>BikerPro · WhatsApp</title>
<style>
  body{margin:0;font-family:-apple-system,system-ui,Segoe UI,Roboto,sans-serif;background:#0b141a;color:#e9edef;
       min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center}
  main{padding:28px;max-width:420px}
  h1{font-size:22px;margin:0 0 8px}
  p{color:#aebac1;margin:0 0 24px;font-size:16px}
  a.b{display:block;background:#25d366;color:#0b141a;font-weight:700;font-size:20px;text-decoration:none;
      padding:18px;border-radius:14px}
  a.s{display:inline-block;margin-top:18px;color:#aebac1;font-size:14px}
</style></head>
<body><main>
  <h1>🏍️ Abriendo WhatsApp…</h1>
  <p>Combo de intercomunicadores BikerPro · pago contraentrega</p>
  <a class="b" id="ir" href="${esc(directo)}">💬 Abrir WhatsApp</a>
  <a class="s" href="${esc(e.waMe)}">¿No abre? Toca aquí</a>
</main>
<script>setTimeout(function(){location.href=${JSON.stringify(directo)};},150);</script>
</body></html>`;
}

module.exports = { normalizarCodigo, textoPara, enlaces, registrarClic, clics, pagina, ARCHIVO };
