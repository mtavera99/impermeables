// ============================================================================
// 📱 EL PANEL COMO APP EN EL CELULAR (28-dic): ícono de BikerPro y botón para
// activar los avisos. El envío de los avisos vive en avisos.js.
// ============================================================================
const fs = require("fs");
const path = require("path");
const avisos = require("./avisos");

const VERSION_ICONO = 1; // subirlo si cambia el dibujo: el celular guarda el viejo una semana
const LADOS = [180, 192, 512];
const guardados = {};

function icono(lado) {
  if (!LADOS.includes(lado)) return null;
  if (!guardados[lado]) guardados[lado] = fs.readFileSync(path.join(__dirname, "..", "iconos", `panel-${lado}.png`));
  return guardados[lado];
}

const urlIcono = (n) => `/panel-icono-${n}.png?v=${VERSION_ICONO}`;

function manifiesto(token) {
  return {
    name: "BikerPro",
    short_name: "BikerPro",
    lang: "es",
    id: "/panel",
    scope: "/",
    start_url: `/panel?token=${encodeURIComponent(token)}`,
    display: "standalone",
    background_color: "#0f1115",
    theme_color: "#0f1115",
    icons: [
      { src: urlIcono(192), sizes: "192x192", type: "image/png", purpose: "any" },
      { src: urlIcono(512), sizes: "512x512", type: "image/png", purpose: "any" },
      { src: urlIcono(512), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

const etiquetasHead = (token) =>
  `<link rel="manifest" href="/panel/app.webmanifest?token=${encodeURIComponent(token)}">
<link rel="apple-touch-icon" href="${urlIcono(180)}">
<link rel="icon" type="image/png" href="${urlIcono(192)}">
<meta name="apple-mobile-web-app-title" content="BikerPro">
<meta name="theme-color" content="#0f1115">`;

const boton = `<div class="avisosCel" id="avisosCel" hidden>
    <button type="button" id="avisosBoton">🔔 Activar avisos</button>
    <button type="button" id="avisosQuitar" hidden>Quitar</button>
    <span id="avisosEstado"></span>
  </div>`;

const estilos = `
  .avisosCel{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;font-size:12px;color:var(--gris)}
  .avisosCel[hidden],.avisosCel button[hidden]{display:none}
  .avisosCel button{min-height:36px;padding:6px 12px;border-radius:9px;border:1px solid #2c3340;background:#1b212b;color:#e7e9ee;font-size:13px;font-weight:600}
  .avisosCel button.falta{background:#1f6feb;border-color:#1f6feb;color:#fff}
  .avisosCel button:disabled{opacity:.6}`;

// Recibe los avisos aunque el panel esté cerrado. No guarda páginas ni datos.
const SW = `self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.titulo || "BikerPro", {
    body: d.texto || "", icon: "${urlIcono(192)}", badge: "${urlIcono(192)}",
    tag: d.etiqueta || undefined, renotify: !!d.etiqueta, data: { url: d.url || "/panel" }, lang: "es"
  }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || "/panel";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (l) {
    var c = l[0];
    if (!c || !c.navigate) return self.clients.openWindow(url);
    return c.focus().then(function (x) { return (x || c).navigate(url); }).catch(function () { return self.clients.openWindow(url); });
  }));
});
`;

// ⚠️ Este texto va dentro de un <script> del panel: sin comillas invertidas adentro.
const guion = () => `
// ── 🔔 AVISOS AL CELULAR ─────────────────────────────────────────────────────
(function () {
  var LLAVE = ${JSON.stringify(avisos.llavePublica())};
  var caja = document.getElementById("avisosCel");
  var btn = document.getElementById("avisosBoton");
  var quita = document.getElementById("avisosQuitar");
  var est = document.getElementById("avisosEstado");
  if (!caja || !btn) return;
  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var instalada = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  var sirve = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  var equipo = /iPhone/.test(ua) ? "iPhone" : ios ? "iPad" : /Android/.test(ua) ? "Android" : "Computador";
  var activos = false;

  function decir(t) { est.textContent = t; }
  function pintar() {
    caja.hidden = false;
    btn.hidden = !sirve;
    quita.hidden = !activos;
    btn.textContent = activos ? "🔔 Probar aviso" : "🔔 Activar avisos";
    btn.classList.toggle("falta", !activos);
    if (activos) decir("Avisos activos en este equipo");
    else if (!sirve && ios && !instalada) decir("🔔 Para recibir avisos: toca Compartir, luego Agregar a inicio, y abre BikerPro desde ese ícono.");
    else if (!sirve) decir("Este navegador no recibe avisos.");
    else if (Notification.permission === "denied") decir("Están bloqueados: actívalos en Ajustes, Notificaciones, BikerPro.");
    else decir("Pedidos y pagos en la barra de notificaciones");
  }
  function mandar(ruta, datos) {
    datos.token = PANEL_TOKEN_JS;
    return fetch(ruta, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) }).then(function (r) {
      if (!r.ok) throw new Error("el servidor respondió " + r.status);
      return r.json();
    });
  }
  function bytes(s) {
    var t = atob((s + "===".slice((s.length + 3) % 4)).replace(/-/g, "+").replace(/_/g, "/"));
    var b = new window.Uint8Array(t.length);
    for (var i = 0; i < t.length; i++) b[i] = t.charCodeAt(i);
    return b;
  }
  function registro() {
    return navigator.serviceWorker.register("/panel-sw.js", { scope: "/" }).then(function () { return navigator.serviceWorker.ready; });
  }
  function suscripcion() {
    return navigator.serviceWorker.getRegistration("/").then(function (r) { return r ? r.pushManager.getSubscription() : null; });
  }
  function probarAviso() {
    return mandar("/avisos/probar", {}).then(function (r) {
      decir(r.enviados ? "✅ Prueba enviada" : "⚠️ La prueba no salió: quítalos y actívalos otra vez");
    });
  }
  function activar() {
    // El permiso se pide de primero: el iPhone solo lo muestra justo después del toque.
    return Notification.requestPermission().then(function (p) {
      if (p !== "granted") { pintar(); return; }
      decir("Activando…");
      return registro().then(function (r) {
        var op = { userVisibleOnly: true, applicationServerKey: bytes(LLAVE) };
        return r.pushManager.subscribe(op).catch(function () {
          return r.pushManager.getSubscription()
            .then(function (s) { return s ? s.unsubscribe() : null; })
            .then(function () { return r.pushManager.subscribe(op); });
        });
      }).then(function (s) { return mandar("/avisos/suscribir", { sub: s.toJSON(), equipo: equipo }); })
        .then(function () { activos = true; pintar(); return probarAviso(); });
    });
  }
  btn.addEventListener("click", function () {
    btn.disabled = true;
    (activos ? probarAviso() : activar())
      .catch(function (e) { decir("🔴 No se pudo: " + e.message); })
      .then(function () { btn.disabled = false; });
  });
  quita.addEventListener("click", function () {
    suscripcion().then(function (s) {
      if (!s) return null;
      return s.unsubscribe().then(function () { return mandar("/avisos/quitar", { endpoint: s.endpoint }); });
    }).then(function () { activos = false; pintar(); decir("Avisos quitados de este equipo"); })
      .catch(function (e) { decir("🔴 No se pudieron quitar: " + e.message); });
  });

  if (!sirve) { pintar(); return; }
  suscripcion().then(function (s) {
    activos = !!s && Notification.permission === "granted";
    pintar();
    if (!activos) return null;
    // Una vez al día se confirma que el bot todavía tiene anotado este celular.
    var hoy = new Date().toDateString();
    var visto = "";
    try { visto = localStorage.getItem("bikerpro_avisos_dia"); } catch (e) {}
    if (visto === hoy) return null;
    return mandar("/avisos/suscribir", { sub: s.toJSON(), equipo: equipo }).then(function () {
      try { localStorage.setItem("bikerpro_avisos_dia", hoy); } catch (e) {}
    });
  }).catch(function () { pintar(); });
})();
`;

module.exports = { icono, manifiesto, etiquetasHead, boton, estilos, guion, SW };
