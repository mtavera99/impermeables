// ============================================================================
// 🌉 PÁGINA PUENTE DE TIKTOK → WHATSAPP
//
// HISTORIA (11-dic):
//   1. TikTok no manda referral como Meta: la única forma de saber de qué
//      anuncio vino un cliente es un código en el mensaje prellenado.
//   2. wa.me directo → página intermedia de WhatsApp en INGLÉS: 105 clics → 1 chat.
//   3. WhatsApp nativo → entran chats, pero sin texto → sin código.
//   4. Puente v1 (salto automático a WhatsApp a los 150 ms): 131 clics → 1 chat.
//      El navegador interno de TikTok (sobre todo Android, 68% de los clics)
//      bloquea abrir otra app si no hubo un toque del usuario.
//
// PUENTE v2 (12-dic), lo que hacen los que venden con TikTok:
//   - SIN salto automático. Una página corta con un botón grande; abrir
//     WhatsApp desde un TOQUE sí lo deja el navegador de TikTok.
//   - Cada visita recibe un id corto que viaja en el texto: `[TT-V10D-K3F9Q]`.
//     Con él el bot une el chat con el clic de TikTok (ttclid) y puede avisarle
//     a TikTok "este clic sí escribió" (evento Contact) y luego "este compró"
//     (PlaceAnOrder) por Events API. Así TikTok aprende a buscar gente que
//     escribe, no gente que toca. Ver src/tiktok-eventos.js.
//   - Embudo por anuncio y día: clics → toques del botón → chats.
//     `/tt-clics?token=`.
//   - Si hay TIKTOK_PIXEL_ID, la página carga el píxel y marca el toque como
//     `ClickButton` en el navegador.
// ============================================================================

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const tiktokAds = require("./tiktok-ads");

const DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");
const ARCHIVO = path.join(DIR, "tiktok-clics.json");
const ARCHIVO_VISITAS = path.join(DIR, "tiktok-visitas.json");
const NUMERO = String(process.env.TIKTOK_WA_NUMERO || "573227545695").replace(/\D/g, "");
const CODIGO_OK = /^TT-[A-Z0-9]{2,8}$/;
const VISITA_OK = /^[A-Z0-9]{5}$/;
const VISITA_DIAS = 8; // el ttclid vale 7 días; se guarda uno más de margen

// Lo que el cliente ve escrito en WhatsApp. El código va al final entre
// corchetes: el bot lo quita antes de que lo lea la IA.
const TEXTOS = {
  V10: "¡Hola! 👋 Vi en TikTok el combo de 2 intercomunicadores V10 🏍️ y quiero más información",
  Q58: "¡Hola! 👋 Vi en TikTok el combo de 2 intercomunicadores Q58 con pantalla 🏍️ y quiero más información",
  "TT-PERFIL": "¡Hola! 👋 Vi su perfil de TikTok 🏍️ y quiero más información",
};
const TITULOS = {
  V10: "Combo 2 intercomunicadores V10",
  Q58: "Combo 2 intercomunicadores Q58 con pantalla",
  "TT-PERFIL": "Accesorios para motociclistas",
};

function normalizarCodigo(c) {
  const codigo = String(c || "").trim().toUpperCase();
  return CODIGO_OK.test(codigo) ? codigo : null;
}

function normalizarVisita(v) {
  const id = String(v || "").trim().toUpperCase();
  return VISITA_OK.test(id) ? id : null;
}

function productoDe(codigo) {
  const ficha = tiktokAds.ANUNCIOS[codigo];
  return (ficha && ficha.producto) || null;
}

function textoPara(codigo, visita = null) {
  const base = TEXTOS[codigo] || TEXTOS[productoDe(codigo)] || "¡Hola! 👋 Vi su anuncio en TikTok 🏍️ y quiero más información";
  const v = normalizarVisita(visita);
  return `${base} [${codigo}${v ? `-${v}` : ""}]`;
}

function enlaces(codigo, visita = null) {
  const t = encodeURIComponent(textoPara(codigo, visita));
  const waMe = `https://wa.me/${NUMERO}?text=${t}`;
  return {
    waMe,
    esquema: `whatsapp://send?phone=${NUMERO}&text=${t}`,
    // Sin `package`: así abre WhatsApp o WhatsApp Business, el que tenga.
    intent: `intent://send?phone=${NUMERO}&text=${t}#Intent;scheme=whatsapp;S.browser_fallback_url=${encodeURIComponent(waMe)};end`,
  };
}

function leerJson(archivo) {
  try {
    return JSON.parse(fs.readFileSync(archivo, "utf8"));
  } catch {
    return {};
  }
}

function escribirJson(archivo, datos) {
  fs.mkdirSync(DIR, { recursive: true });
  const tmp = `${archivo}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(datos, null, 2));
  fs.renameSync(tmp, archivo);
}

function diaBogota(ms = Date.now()) {
  return new Date(ms - 5 * 3600 * 1000).toISOString().slice(0, 10);
}

function fila(datos, codigo, ms = Date.now()) {
  const dia = diaBogota(ms);
  const d = (datos[dia] = datos[dia] || {});
  const c = (d[codigo] = d[codigo] || { clics: 0, android: 0, iphone: 0, otro: 0, conTtclid: 0 });
  for (const k of ["toques", "chats"]) if (typeof c[k] !== "number") c[k] = 0;
  return c;
}

/** Suma 1 a un contador del embudo. Nunca tumba nada: si el disco falla, sigue. */
function sumar(codigo, campo, ms = Date.now()) {
  try {
    const datos = leerJson(ARCHIVO);
    fila(datos, codigo, ms)[campo]++;
    escribirJson(ARCHIVO, datos);
  } catch (e) {
    console.warn(`⚠️ tiktok-puente: no se pudo contar ${campo} de ${codigo}: ${e.message}`);
  }
}

function nuevoIdVisita() {
  // 5 caracteres sin 0/O/1/I para que no se confundan si alguien lo dicta.
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const b = crypto.randomBytes(5);
  let s = "";
  for (let i = 0; i < 5; i++) s += abc[b[i] % abc.length];
  return s;
}

/**
 * Registra el clic del anuncio: suma al embudo y guarda la visita (ttclid, ip,
 * navegador) para poder mandarle a TikTok el chat y la compra de ese clic.
 * @returns {string} id de la visita (va en el texto de WhatsApp)
 */
function registrarClic(codigo, { ua = "", ttclid = "", ip = "", url = "" } = {}) {
  let id = nuevoIdVisita();
  try {
    const datos = leerJson(ARCHIVO);
    const c = fila(datos, codigo);
    c.clics++;
    if (/android/i.test(ua)) c.android++;
    else if (/iphone|ipad|ios/i.test(ua)) c.iphone++;
    else c.otro++;
    if (ttclid) c.conTtclid++;
    escribirJson(ARCHIVO, datos);

    const visitas = leerJson(ARCHIVO_VISITAS);
    const limite = Date.now() - VISITA_DIAS * 86400 * 1000;
    for (const [k, v] of Object.entries(visitas)) if (!v || v.t < limite) delete visitas[k];
    while (visitas[id]) id = nuevoIdVisita();
    visitas[id] = {
      c: codigo,
      t: Date.now(),
      ttclid: String(ttclid || "").slice(0, 300) || null,
      ip: String(ip || "").slice(0, 64) || null,
      ua: String(ua || "").slice(0, 400) || null,
      url: String(url || "").slice(0, 600) || null,
    };
    escribirJson(ARCHIVO_VISITAS, visitas);
  } catch (e) {
    console.warn(`⚠️ tiktok-puente: no se pudo contar el clic de ${codigo}: ${e.message}`);
  }
  return id;
}

function buscarVisita(id) {
  const v = normalizarVisita(id);
  if (!v) return null;
  const visita = leerJson(ARCHIVO_VISITAS)[v];
  return visita ? { id: v, ...visita } : null;
}

/** El cliente tocó "Abrir WhatsApp". Cuenta una sola vez por visita. */
function registrarToque(id) {
  const v = normalizarVisita(id);
  if (!v) return false;
  try {
    const visitas = leerJson(ARCHIVO_VISITAS);
    const visita = visitas[v];
    if (!visita || visita.toque) return false;
    visita.toque = Date.now();
    escribirJson(ARCHIVO_VISITAS, visitas);
    sumar(visita.c, "toques");
    return true;
  } catch (e) {
    console.warn(`⚠️ tiktok-puente: no se pudo contar el toque ${v}: ${e.message}`);
    return false;
  }
}

/**
 * Llegó un chat con código TikTok. Cuenta el chat (una vez por visita, o por
 * código si vino sin visita) y devuelve la visita si la hay.
 */
function registrarChat(codigo, idVisita = null) {
  const v = normalizarVisita(idVisita);
  try {
    if (v) {
      const visitas = leerJson(ARCHIVO_VISITAS);
      const visita = visitas[v];
      if (visita) {
        if (visita.chat) return { id: v, ...visita, repetido: true };
        visita.chat = Date.now();
        escribirJson(ARCHIVO_VISITAS, visitas);
        sumar(visita.c, "chats");
        return { id: v, ...visita };
      }
    }
    sumar(codigo, "chats");
  } catch (e) {
    console.warn(`⚠️ tiktok-puente: no se pudo contar el chat de ${codigo}: ${e.message}`);
  }
  return null;
}

function clics(dias = 7) {
  const datos = leerJson(ARCHIVO);
  const salida = {};
  for (const dia of Object.keys(datos).sort().slice(-dias)) salida[dia] = datos[dia];
  return salida;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

function pixelId() {
  const id = String(process.env.TIKTOK_PIXEL_ID || "").trim();
  return /^[A-Z0-9]{10,30}$/i.test(id) ? id : "";
}

function scriptPixel(id) {
  if (!id) return "";
  // Código base oficial del píxel de TikTok (ttq), sin cambios de lógica.
  return `<script>
!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
  ttq.load(${JSON.stringify(id)});
  ttq.page();
}(window, document, 'ttq');
</script>`;
}

function pagina(codigo, ua = "", visita = null) {
  const e = enlaces(codigo, visita);
  const android = /android/i.test(ua);
  const directo = android ? e.intent : e.esquema;
  const titulo = TITULOS[codigo] || TITULOS[productoDe(codigo)] || "Intercomunicadores BikerPro";
  const v = normalizarVisita(visita);
  const pid = pixelId();
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>BikerPro · WhatsApp</title>
<style>
  body{margin:0;font-family:-apple-system,system-ui,Segoe UI,Roboto,sans-serif;background:#0b141a;color:#e9edef;
       min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center}
  main{padding:28px 22px;max-width:420px;width:100%}
  body{cursor:pointer}
  .marca{font-size:14px;letter-spacing:.08em;color:#25d366;font-weight:700;margin:0 0 10px}
  h1{font-size:24px;line-height:1.25;margin:0 0 14px}
  ul{list-style:none;padding:0;margin:0 0 26px;color:#d1d7db;font-size:16px;line-height:1.9}
  a.b{display:block;background:#25d366;color:#0b141a;font-weight:800;font-size:21px;text-decoration:none;
      padding:20px;border-radius:16px;box-shadow:0 6px 24px rgba(37,211,102,.35)}
  .nota{color:#8696a0;font-size:14px;margin:14px 0 0}
  a.s{display:inline-block;margin-top:18px;color:#aebac1;font-size:14px}
</style>${scriptPixel(pid)}</head>
<body><main>
  <p class="marca">🏍️ BIKERPRO</p>
  <h1>${esc(titulo)}</h1>
  <ul>
    <li>✅ Pagas cuando te llega (contraentrega)</li>
    <li>🚚 Envío a toda Colombia</li>
    <li>💬 Te asesoramos por WhatsApp</li>
  </ul>
  <a class="b" id="ir" href="${esc(directo)}">💬 Escríbenos por WhatsApp</a>
  <p class="nota">Se abre WhatsApp con tu mensaje listo. Solo dale enviar.</p>
  <a class="s" id="alt" href="${esc(e.waMe)}">¿No abre? Toca aquí</a>
</main>
<script>
(function(){
  var v=${JSON.stringify(v || "")}, hecho=false;
  function toque(){
    if(hecho) return; hecho=true;
    try{ if(v && navigator.sendBeacon) navigator.sendBeacon("/tt/v/"+v+"/toque"); }catch(e){}
    try{ if(window.ttq) ttq.track("ClickButton",{content_type:"product",content_id:${JSON.stringify(codigo)}},{event_id:"toque-"+v}); }catch(e){}
  }
  document.getElementById("ir").addEventListener("click",toque);
  document.getElementById("alt").addEventListener("click",toque);
  // 13-dic: solo 1 de cada 10 visitas tocaba el botón. Cualquier toque en la
  // página cuenta como gesto del usuario (lo que exige el navegador de TikTok),
  // así que tocar el título o el texto también abre WhatsApp.
  document.body.addEventListener("click",function(ev){
    if(ev.target.closest && ev.target.closest("a")) return;
    document.getElementById("ir").click();
  });
})();
</script>
</body></html>`;
}

module.exports = {
  normalizarCodigo,
  normalizarVisita,
  textoPara,
  enlaces,
  registrarClic,
  registrarToque,
  registrarChat,
  buscarVisita,
  clics,
  pagina,
  ARCHIVO,
  ARCHIVO_VISITAS,
};
