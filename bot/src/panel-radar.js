// ============================================================================
// 📡 PANEL ESCÁNER & RADAR 99 ENVÍOS  —  GET /radar?token=...
//
// Interfaz diseñada para trabajar con pistola lectora de códigos de barras
// (USB o Bluetooth) o desde celular/PC:
//   · Foco automático para pistolear sin tocar el mouse
//   · Pitidos de confirmación (Web Audio API: OK / Duplicado / Error)
//   · Sincronización en vivo con API B2B de 99 Envíos
//   · Semáforo de Devoluciones sin llegar, Zombies (>=14d), En tránsito y Entregados
//   · Botones de 1 clic para copiar el reporte listo para Soporte 99 Envíos
// ============================================================================

const esc = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function render({ token }) {
  const tok = String(token || "");
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>📡 Escáner & Radar 99 Envíos — BikerPro</title>
<style>
  :root {
    --bg: #0f1419;
    --card: #171f27;
    --card2: #1d2731;
    --line: #2a3642;
    --txt: #e8eef4;
    --muted: #8fa3b8;
    --ok: #22c55e;
    --ok-bg: rgba(34,197,94,.14);
    --warn: #f59e0b;
    --warn-bg: rgba(245,158,11,.14);
    --err: #ef4444;
    --err-bg: rgba(239,68,68,.15);
    --info: #38bdf8;
    --info-bg: rgba(56,189,248,.14);
    --accent: #f97316;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: var(--bg);
    color: var(--txt);
    line-height: 1.4;
  }
  .wrap { max-width: 1220px; margin: 0 auto; padding: 16px; }
  .topbar {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
    gap: 10px; margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px solid var(--line);
  }
  .topbar h1 { margin: 0; font-size: 20px; display: flex; align-items: center; gap: 8px; }
  .topbar-right { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  a.btn, button.btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 8px 13px; border-radius: 8px; border: 1px solid var(--line);
    background: var(--card2); color: var(--txt); text-decoration: none;
    font-size: 13px; font-weight: 600; cursor: pointer; transition: .15s;
  }
  a.btn:hover, button.btn:hover { background: #263442; border-color: #3f5266; }
  button.btn.primary { background: var(--accent); border-color: var(--accent); color: #fff; }
  button.btn.primary:hover { background: #ea580c; }
  button.btn.ok { background: var(--ok-bg); border-color: var(--ok); color: #86efac; }
  button.btn.warn { background: var(--warn-bg); border-color: var(--warn); color: #fde68a; }
  button.btn.err { background: var(--err-bg); border-color: var(--err); color: #fca5a5; }
  button.btn.sm { padding: 5px 9px; font-size: 12px; border-radius: 6px; }
  button.btn:disabled { opacity: .5; cursor: not-allowed; }

  .banner-config {
    display: none; background: var(--err-bg); border: 1px solid var(--err);
    color: #fecaca; padding: 12px 14px; border-radius: 10px; margin-bottom: 14px; font-size: 13px;
  }

  /* ESCÁNER BOX */
  .scanner-card {
    background: var(--card); border: 2px solid var(--line); border-radius: 14px;
    padding: 16px; margin-bottom: 16px; transition: border-color .2s;
  }
  .scanner-card.modo-dev { border-color: #22c55e66; }
  .scanner-card.modo-sal { border-color: #38bdf866; }
  .scanner-head {
    display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between;
    margin-bottom: 12px;
  }
  .mode-switch { display: flex; gap: 8px; flex-wrap: wrap; }
  .mode-btn {
    padding: 10px 16px; border-radius: 10px; border: 2px solid var(--line);
    background: var(--card2); color: var(--muted); font-weight: 700; font-size: 14px; cursor: pointer;
  }
  .mode-btn.active-dev { background: var(--ok-bg); border-color: var(--ok); color: #86efac; }
  .mode-btn.active-sal { background: var(--info-bg); border-color: var(--info); color: #7dd3fc; }
  .scan-opts { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; font-size: 12px; color: var(--muted); }
  .scan-opts label { display: inline-flex; align-items: center; gap: 5px; cursor: pointer; }
  .scan-opts select {
    background: var(--card2); color: var(--txt); border: 1px solid var(--line);
    border-radius: 6px; padding: 5px 8px; font-size: 12px;
  }
  .scan-row { display: flex; gap: 10px; flex-wrap: wrap; }
  .scan-input {
    flex: 1; min-width: 240px; padding: 14px 16px; font-size: 18px; font-weight: 700;
    letter-spacing: .5px; border-radius: 10px; border: 2px solid #3f5266;
    background: #0b0f14; color: #fff; outline: none;
  }
  .scan-input:focus { border-color: var(--ok); box-shadow: 0 0 0 3px rgba(34,197,94,.2); }
  .scanner-card.modo-sal .scan-input:focus { border-color: var(--info); box-shadow: 0 0 0 3px rgba(56,189,248,.2); }
  .scan-note {
    width: 220px; padding: 12px; font-size: 13px; border-radius: 10px;
    border: 1px solid var(--line); background: #0b0f14; color: var(--txt);
  }
  .scan-feedback {
    margin-top: 10px; padding: 10px 14px; border-radius: 9px; font-size: 14px; font-weight: 600;
    display: none;
  }
  .scan-feedback.ok { display: block; background: var(--ok-bg); border: 1px solid var(--ok); color: #bbf7d0; }
  .scan-feedback.warn { display: block; background: var(--warn-bg); border: 1px solid var(--warn); color: #fef08a; }
  .scan-feedback.error { display: block; background: var(--err-bg); border: 1px solid var(--err); color: #fecaca; }
  .session-bar {
    margin-top: 10px; display: flex; flex-wrap: wrap; gap: 14px; font-size: 12px; color: var(--muted);
  }
  .session-bar b { color: var(--txt); }

  /* KPIs */
  .kpis {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
    gap: 10px; margin-bottom: 16px;
  }
  .kpi {
    background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 12px 14px;
    cursor: pointer; transition: .15s;
  }
  .kpi:hover { border-color: #4b6178; transform: translateY(-1px); }
  .kpi.k-err { border-left: 4px solid var(--err); }
  .kpi.k-warn { border-left: 4px solid var(--warn); }
  .kpi.k-info { border-left: 4px solid var(--info); }
  .kpi.k-ok { border-left: 4px solid var(--ok); }
  .kpi-num { font-size: 24px; font-weight: 800; line-height: 1.1; }
  .kpi-lbl { font-size: 12px; color: var(--muted); margin-top: 3px; }
  .kpi-sub { font-size: 12px; color: var(--txt); margin-top: 4px; opacity: .9; }

  /* REPORT BAR */
  .tools-bar {
    display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between;
    margin-bottom: 12px;
  }
  .tabs { display: flex; flex-wrap: wrap; gap: 6px; }
  .tab {
    padding: 7px 12px; border-radius: 8px; border: 1px solid var(--line);
    background: var(--card); color: var(--muted); font-size: 13px; font-weight: 600; cursor: pointer;
  }
  .tab.active { background: var(--accent); border-color: var(--accent); color: #fff; }
  .search-box {
    padding: 8px 12px; border-radius: 8px; border: 1px solid var(--line);
    background: var(--card); color: var(--txt); font-size: 13px; min-width: 240px;
  }

  /* TABLE */
  .table-wrap {
    background: var(--card); border: 1px solid var(--line); border-radius: 12px;
    overflow-x: auto;
  }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td { padding: 10px 11px; text-align: left; border-bottom: 1px solid var(--line); white-space: nowrap; }
  th { background: var(--card2); color: var(--muted); font-size: 11px; text-transform: uppercase; letter-spacing: .5px; }
  tr:hover td { background: rgba(255,255,255,.025); }
  .badge {
    display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700;
  }
  .b-err { background: var(--err-bg); color: #fca5a5; border: 1px solid #ef444455; }
  .b-warn { background: var(--warn-bg); color: #fde68a; border: 1px solid #f59e0b55; }
  .b-ok { background: var(--ok-bg); color: #86efac; border: 1px solid #22c55e55; }
  .b-info { background: var(--info-bg); color: #7dd3fc; border: 1px solid #38bdf855; }
  .b-muted { background: #263240; color: var(--muted); }
  .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 700; }
  .empty { padding: 32px; text-align: center; color: var(--muted); }
  .toast {
    position: fixed; bottom: 18px; right: 18px; background: #1e293b; color: #fff;
    border: 1px solid var(--ok); padding: 11px 16px; border-radius: 10px;
    font-size: 13px; font-weight: 600; display: none; z-index: 999; box-shadow: 0 8px 24px rgba(0,0,0,.45);
  }
  .sync-info { font-size: 12px; color: var(--muted); }
  @media (max-width: 640px) {
    .scan-note { width: 100%; }
    .search-box { width: 100%; }
  }
</style>
</head>
<body>
<div class="wrap">
  <div class="topbar">
    <div>
      <h1>📡 Escáner &amp; Radar 99 Envíos</h1>
      <div class="sync-info" id="syncInfo">Cargando datos...</div>
    </div>
    <div class="topbar-right">
      <span style="display:inline-flex;align-items:center;gap:6px;background:var(--card2);border:1px solid var(--line);padding:5px 9px;border-radius:8px;font-size:12px;color:var(--muted)">
        📅 Desde:
        <input type="date" id="inpFechaCorte" style="background:#0b0f14;color:var(--txt);border:1px solid var(--line);border-radius:5px;padding:3px 6px;font-size:12px">
        <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:var(--txt)">
          <input type="checkbox" id="chkHistorico"> Ver histórico
        </label>
      </span>
      <button class="btn primary" id="btnSync">🔄 Sincronizar 99 Envíos</button>
      <button class="btn warn" id="btnCopyZombies">📋 Copiar Zombies</button>
      <button class="btn err" id="btnCopyDevs">📋 Copiar Dev. sin llegar</button>
      <a class="btn" href="/panel?token=${esc(tok)}">← Volver al Panel</a>
    </div>
  </div>

  <div class="banner-config" id="bannerConfig">
    ⚠️ <b>Faltan las credenciales de 99 Envíos en el servidor</b> (<code>N99_API_KEY</code> y <code>N99_HMAC_SECRET</code>).
    El escáner local funciona igual y guarda todo en disco, pero agrega esas 2 variables en Render → Environment para activar la sincronización automática.
  </div>

  <!-- CAJA DE ESCÁNER PARA PISTOLA -->
  <div class="scanner-card modo-dev" id="scannerCard">
    <div class="scanner-head">
      <div class="mode-switch">
        <button class="mode-btn active-dev" id="btnModoDev">📥 INGRESO DEVOLUCIÓN</button>
        <button class="mode-btn" id="btnModoSal">🚚 SALIDA DE BODEGA</button>
      </div>
      <div class="scan-opts">
        <span id="wrapEstadoDev">
          Estado paquete:
          <select id="selEstadoDev">
            <option value="OK">✅ Completo / Sano</option>
            <option value="INCOMPLETO">⚠️ Incompleto</option>
            <option value="DANADO">💥 Dañado / Abierto</option>
          </select>
        </span>
        <label><input type="checkbox" id="chkSonido" checked> 🔊 Pitido</label>
        <label><input type="checkbox" id="chkAutoFoco" checked> 🎯 Foco fijo (pistola)</label>
      </div>
    </div>

    <div class="scan-row">
      <input
        type="text"
        id="scanInput"
        class="scan-input"
        placeholder="🔫 Pistolea el código de barras de la guía (o escríbelo y Enter)..."
        autocomplete="off"
        autofocus
      >
      <input
        type="text"
        id="scanNota"
        class="scan-note"
        placeholder="Nota opcional (ej: caja rota)"
        autocomplete="off"
      >
      <button class="btn ok" id="btnRegistrar">Registrar ↵</button>
    </div>

    <div class="scan-feedback" id="scanFeedback"></div>

    <div class="session-bar">
      <span>Sesión actual: <b id="cntSesion">0</b> escaneos</span>
      <span>Salidas hoy: <b id="cntSalidasHoy">0</b></span>
      <span>Devoluciones recibidas hoy: <b id="cntDevsHoy">0</b></span>
      <span>Tasa devolución real: <b id="lblTasaDev">0%</b></span>
    </div>
  </div>

  <!-- KPIS -->
  <div class="kpis">
    <div class="kpi k-err" data-tab="quietas">
      <div class="kpi-num" id="kQuietas">-</div>
      <div class="kpi-lbl">⏸️ Quietas: mandar a recoger</div>
      <div class="kpi-sub" id="kQuietasSub">-</div>
    </div>
    <div class="kpi k-err" data-tab="devoluciones_sin_llegar">
      <div class="kpi-num" id="kDevSin">-</div>
      <div class="kpi-lbl">🔴 Devoluciones sin llegar</div>
      <div class="kpi-sub" id="kDevSinSub">-</div>
    </div>
    <div class="kpi k-warn" data-tab="zombies">
      <div class="kpi-num" id="kZombies">-</div>
      <div class="kpi-lbl">🟠 Guías Zombies (&ge;14d)</div>
      <div class="kpi-sub" id="kZombiesSub">-</div>
    </div>
    <div class="kpi k-info" data-tab="en_transito">
      <div class="kpi-num" id="kTransito">-</div>
      <div class="kpi-lbl">🚚 En tránsito / Oficina</div>
      <div class="kpi-sub" id="kTransitoSub">-</div>
    </div>
    <div class="kpi k-ok" data-tab="entregados">
      <div class="kpi-num" id="kEntregados">-</div>
      <div class="kpi-lbl">✅ Entregados</div>
      <div class="kpi-sub" id="kEntregadosSub">-</div>
    </div>
    <div class="kpi k-ok" data-tab="devoluciones_recibidas">
      <div class="kpi-num" id="kRecibidas">-</div>
      <div class="kpi-lbl">📥 Dev. recibidas en bodega</div>
      <div class="kpi-sub" id="kRecibidasSub">-</div>
    </div>
  </div>

  <!-- TABS Y BUSCADOR -->
  <div class="tools-bar">
    <div class="tabs" id="tabsBar">
      <button class="tab active" data-tab="quietas">⏸️ Quietas</button>
      <button class="tab" data-tab="en_gestion_99">🛠️ En gestión 99</button>
      <button class="tab" data-tab="devoluciones_sin_llegar">🔴 Dev. sin llegar</button>
      <button class="tab" data-tab="zombies">🟠 Zombies (&ge;14d)</button>
      <button class="tab" data-tab="en_transito">🚚 En tránsito</button>
      <button class="tab" data-tab="entregados">✅ Entregados</button>
      <button class="tab" data-tab="devoluciones_recibidas">📥 Recibidas</button>
      <button class="tab" data-tab="todas">📋 Todas</button>
      <button class="tab" data-tab="eventos">🕒 Historial</button>
    </div>
    <input type="text" id="searchInput" class="search-box" placeholder="🔍 Buscar guía, cliente, ciudad, transportadora...">
  </div>

  <!-- TABLA -->
  <div class="table-wrap" id="tableWrap">
    <div class="empty">Cargando radar de guías...</div>
  </div>
</div>

<div class="toast" id="toast"></div>

<script>
(function () {
  var TOKEN = ${JSON.stringify(tok)};
  var DATA = null;
  var MODO = "DEVOLUCION";
  var TAB = "quietas";
  var SESION_COUNT = 0;

  function qs(id) { return document.getElementById(id); }

  function fmtPesos(n) {
    return "$" + Math.round(Number(n) || 0).toLocaleString("es-CO");
  }

  function escHtml(s) {
    return String(s == null ? "" : s)
      .split("&").join("&amp;")
      .split("<").join("&lt;")
      .split(">").join("&gt;")
      .split('"').join("&quot;");
  }

  function fmtFechaCorta(iso) {
    if (!iso) return "—";
    try {
      return new Date(iso).toLocaleString("es-CO", {
        timeZone: "America/Bogota",
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (_) {
      return String(iso).slice(0, 16);
    }
  }

  function mostrarToast(msg) {
    var t = qs("toast");
    t.textContent = msg;
    t.style.display = "block";
    clearTimeout(t._tm);
    t._tm = setTimeout(function () { t.style.display = "none"; }, 3200);
  }

  function sonar(tipo) {
    if (!qs("chkSonido").checked) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (tipo === "ok") {
        osc.type = "sine";
        osc.frequency.value = 1040;
        gain.gain.value = 0.18;
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } else if (tipo === "warn") {
        osc.type = "triangle";
        osc.frequency.value = 620;
        gain.gain.value = 0.2;
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      } else {
        osc.type = "sawtooth";
        osc.frequency.value = 220;
        gain.gain.value = 0.22;
        osc.start();
        osc.stop(ctx.currentTime + 0.32);
      }
    } catch (_) {}
  }

  function devolverFocoPistola() {
    if (!qs("chkAutoFoco").checked) return;
    var active = document.activeElement;
    if (active && (active.id === "searchInput" || active.id === "scanNota" || active.id === "selEstadoDev")) {
      return;
    }
    setTimeout(function () {
      var inp = qs("scanInput");
      if (inp) inp.focus();
    }, 30);
  }

  function cambiarModo(nuevoModo) {
    MODO = nuevoModo;
    var card = qs("scannerCard");
    var bDev = qs("btnModoDev");
    var bSal = qs("btnModoSal");
    var wrapEst = qs("wrapEstadoDev");
    if (MODO === "DEVOLUCION") {
      card.className = "scanner-card modo-dev";
      bDev.className = "mode-btn active-dev";
      bSal.className = "mode-btn";
      wrapEst.style.display = "";
      qs("scanInput").placeholder = "🔫 Pistolea la guía de la DEVOLUCIÓN que llegó a bodega...";
    } else {
      card.className = "scanner-card modo-sal";
      bDev.className = "mode-btn";
      bSal.className = "mode-btn active-sal";
      wrapEst.style.display = "none";
      qs("scanInput").placeholder = "🔫 Pistolea la guía del paquete que SALE de bodega...";
    }
    qs("scanInput").focus();
  }

  function mostrarFeedback(tipo, msg) {
    var fb = qs("scanFeedback");
    fb.className = "scan-feedback " + (tipo === "ok" ? "ok" : tipo === "warn" ? "warn" : "error");
    fb.textContent = msg;
  }

  function copiarTexto(texto, nombre) {
    if (!texto) {
      mostrarToast("No hay guías pendientes en " + nombre);
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(function () {
        mostrarToast("✅ Copiado: " + nombre + " (listo para pegar en Soporte 99 Envíos)");
      }).catch(function () {
        copiarFallback(texto, nombre);
      });
    } else {
      copiarFallback(texto, nombre);
    }
  }

  function copiarFallback(texto, nombre) {
    var ta = document.createElement("textarea");
    ta.value = texto;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); mostrarToast("✅ Copiado: " + nombre); }
    catch (_) { mostrarToast("No se pudo copiar automáticamente."); }
    document.body.removeChild(ta);
  }

  function badgeEstado(st) {
    if (st === "ENTREGADO") return '<span class="badge b-ok">ENTREGADO</span>';
    if (st === "DEVUELTO") return '<span class="badge b-err">DEVUELTO</span>';
    if (st === "RECLAME_OFICINA") return '<span class="badge b-warn">OFICINA</span>';
    if (st === "NOVEDAD") return '<span class="badge b-err">NOVEDAD</span>';
    if (st === "CREADO") return '<span class="badge b-muted">CREADO</span>';
    if (st === "EN_DISTRIBUCION") return '<span class="badge b-info">EN DISTRIBUCIÓN</span>';
    return '<span class="badge b-muted">' + escHtml(st) + '</span>';
  }

  function renderKPIs() {
    if (!DATA) return;
    var k = DATA.kpis;
    qs("bannerConfig").style.display = DATA.configurado ? "none" : "block";

    var s = DATA.ultima_sync;
    var corteTxt = DATA.incluir_historico
      ? "Mostrando histórico completo (" + DATA.total_historico + " guías)"
      : "Arranque limpio desde " + (DATA.fecha_corte || "hoy") + " (" + DATA.kpis.total_guias + " activas · " + DATA.total_historico + " en histórico)";
    var inpCorte = qs("inpFechaCorte");
    if (inpCorte && DATA.fecha_corte && inpCorte.value !== DATA.fecha_corte) {
      inpCorte.value = DATA.fecha_corte;
    }
    if (s && s.at) {
      qs("syncInfo").textContent = s.ok
        ? corteTxt + " · Última sync: " + fmtFechaCorta(s.at)
        : "⚠️ Última sync falló (" + fmtFechaCorta(s.at) + "): " + (s.error || "error");
    } else {
      qs("syncInfo").textContent = corteTxt;
    }

    qs("kQuietas").textContent = k.quietas;
    qs("kQuietasSub").textContent = "COD: " + fmtPesos(k.cod_quietas) + " · " + k.en_gestion_99 + " en gestión 99";
    qs("kDevSin").textContent = k.devoluciones_sin_llegar;
    qs("kDevSinSub").textContent = "Riesgo merc.: ~" + fmtPesos(k.costo_mercancia_en_riesgo) + " (" + k.devoluciones_urgentes + " >12d)";
    qs("kZombies").textContent = k.zombies;
    qs("kZombiesSub").textContent = "COD: " + fmtPesos(k.cod_zombies);
    qs("kTransito").textContent = k.en_transito;
    qs("kTransitoSub").textContent = "COD: " + fmtPesos(k.cod_transito) + " (" + k.oficina + " oficina)";
    qs("kEntregados").textContent = k.entregados;
    qs("kEntregadosSub").textContent = "COD: " + fmtPesos(k.cod_entregado);
    qs("kRecibidas").textContent = k.devoluciones_recibidas;
    qs("kRecibidasSub").textContent = "Conciliadas OK · " + fmtPesos(k.cod_dev_recibidas);

    qs("cntSesion").textContent = SESION_COUNT;
    qs("cntSalidasHoy").textContent = k.salidas_hoy;
    qs("cntDevsHoy").textContent = k.devoluciones_hoy;
    qs("lblTasaDev").textContent = k.tasa_devolucion_pct + "%";
  }

  function renderTabla() {
    if (!DATA) return;
    var wrap = qs("tableWrap");
    var q = (qs("searchInput").value || "").trim().toLowerCase();

    if (TAB === "eventos") {
      var evs = DATA.eventos || [];
      if (q) {
        evs = evs.filter(function (e) {
          return (String(e.tracking) + " " + String(e.tipo) + " " + String(e.detalle)).toLowerCase().indexOf(q) >= 0;
        });
      }
      if (!evs.length) {
        wrap.innerHTML = '<div class="empty">Aún no hay escaneos registrados.</div>';
        return;
      }
      var hEv = '<table><thead><tr><th>Hora</th><th>Tipo</th><th>Guía</th><th>Resultado</th><th>Detalle</th></tr></thead><tbody>';
      for (var i = 0; i < evs.length; i++) {
        var ev = evs[i];
        var cls = ev.resultado === "DUPLICADO" ? "b-warn" : ev.resultado === "OK_ALERTA" ? "b-warn" : "b-ok";
        hEv += '<tr><td>' + escHtml(fmtFechaCorta(ev.ts)) + '</td>'
          + '<td><b>' + escHtml(ev.tipo) + '</b></td>'
          + '<td class="mono">' + escHtml(ev.tracking) + '</td>'
          + '<td><span class="badge ' + cls + '">' + escHtml(ev.resultado) + '</span></td>'
          + '<td>' + escHtml(ev.detalle || "") + '</td></tr>';
      }
      hEv += '</tbody></table>';
      wrap.innerHTML = hEv;
      return;
    }

    var arr = (DATA.listas && DATA.listas[TAB]) || [];
    if (q) {
      arr = arr.filter(function (g) {
        var hay = (g.tracking_number + " " + g.recipient_name + " " + g.recipient_city + " " + g.carrier_name + " " + g.status).toLowerCase();
        return hay.indexOf(q) >= 0;
      });
    }

    if (!arr.length) {
      wrap.innerHTML = '<div class="empty">Sin guías en esta vista' + (q ? ' para "' + escHtml(q) + '"' : '') + '.</div>';
      return;
    }

    var maxFilas = 300;
    var recortado = arr.length > maxFilas;
    var slice = recortado ? arr.slice(0, maxFilas) : arr;

    var html = '<table><thead><tr>'
      + '<th>Guía</th><th>Transportadora</th><th>Estado 99E</th><th>Días</th><th>Sin moverse</th>'
      + '<th>Cliente / Ciudad</th><th>COD</th><th>Físico Bodega</th><th>Acciones</th>'
      + '</tr></thead><tbody>';

    for (var j = 0; j < slice.length; j++) {
      var g = slice[j];
      var trk = escHtml(g.tracking_number);
      var diasBadge = g.dias >= 14 ? '<span class="badge b-err">' + g.dias + 'd</span>'
        : g.dias >= 10 ? '<span class="badge b-warn">' + g.dias + 'd</span>'
        : '<span class="badge b-muted">' + g.dias + 'd</span>';

      var fisico = [];
      if (g.salida_at) fisico.push('<span class="badge b-info">🚚 Salió ' + escHtml(fmtFechaCorta(g.salida_at)) + '</span>');
      if (g.devolucion_recibida_at) {
        var bCls = g.devolucion_estado === "OK" ? "b-ok" : "b-warn";
        fisico.push('<span class="badge ' + bCls + '">📥 En bodega (' + escHtml(g.devolucion_estado || "OK") + ')</span>');
      }
      if (g.reclamado_at) fisico.push('<span class="badge b-warn">📢 Reclamada</span>');
      if (g.gestion_99_at) fisico.push('<span class="badge b-info">🛠️ 99: ' + escHtml(g.gestion_99_tipo || "gestión") + ' ' + escHtml(fmtFechaCorta(g.gestion_99_at)) + '</span>');
      if (!fisico.length) fisico.push('<span style="color:var(--muted)">Sin escaneo</span>');

      var acciones = [];
      if (g.status === "DEVUELTO" && !g.devolucion_recibida_at) {
        acciones.push('<button class="btn ok sm" data-act="recibir" data-trk="' + trk + '">📥 Recibir</button>');
      }
      if (g.devolucion_recibida_at) {
        acciones.push('<button class="btn sm" data-act="deshacer_devolucion" data-trk="' + trk + '">↩️ Deshacer</button>');
      }
      if (TAB === "quietas") {
        acciones.push('<button class="btn warn sm" data-act="marcar_gestion_99" data-trk="' + trk + '">🛠️ Pedida en 99</button>');
      }
      if (TAB === "en_gestion_99") {
        acciones.push('<button class="btn sm" data-act="desmarcar_gestion_99" data-trk="' + trk + '">Quitar gestión</button>');
      }
      if (TAB === "zombies" || TAB === "devoluciones_sin_llegar") {
        if (!g.reclamado_at) {
          acciones.push('<button class="btn warn sm" data-act="marcar_reclamado" data-trk="' + trk + '">📢 Reclamada</button>');
        } else {
          acciones.push('<button class="btn sm" data-act="desmarcar_reclamado" data-trk="' + trk + '">Quitar reclamo</button>');
        }
      }

      html += '<tr>'
        + '<td class="mono">' + trk + '</td>'
        + '<td>' + escHtml(g.carrier_name || "—") + '</td>'
        + '<td>' + badgeEstado(g.status) + '</td>'
        + '<td>' + diasBadge + '</td>'
        + '<td>' + (g.dias_quieta != null ? '<span class="badge ' + (g.dias_quieta >= 7 ? 'b-err' : g.dias_quieta >= 4 ? 'b-warn' : 'b-muted') + '">' + g.dias_quieta + 'd</span>' : '—')
        + (g.accion_sugerida ? '<div style="font-size:11px;color:#fde68a">' + escHtml(g.accion_sugerida) + '</div>' : '')
        + (g.ultimo_movimiento_desc ? '<div style="font-size:11px;color:var(--muted)">' + escHtml(g.ultimo_movimiento_desc) + '</div>' : '') + '</td>'
        + '<td><b>' + escHtml(g.recipient_name || "—") + '</b><br><span style="color:var(--muted);font-size:11px">' + escHtml(g.recipient_city || "") + '</span></td>'
        + '<td>' + fmtPesos(g.cod_value) + '</td>'
        + '<td>' + fisico.join(" ") + (g.devolucion_nota ? '<div style="font-size:11px;color:#fde68a">' + escHtml(g.devolucion_nota) + '</div>' : '') + '</td>'
        + '<td>' + (acciones.join(" ") || "—") + '</td>'
        + '</tr>';
    }
    html += '</tbody></table>';
    if (recortado) {
      html += '<div class="empty" style="padding:12px">Mostrando las primeras ' + maxFilas + ' de ' + arr.length + ' guías. Usa el buscador para filtrar.</div>';
    }
    wrap.innerHTML = html;
  }

  function seleccionarTab(nuevaTab) {
    TAB = nuevaTab;
    var btns = document.querySelectorAll(".tab");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("active", btns[i].getAttribute("data-tab") === TAB);
    }
    renderTabla();
  }

  function cargarDatos() {
    var hist = qs("chkHistorico") && qs("chkHistorico").checked ? "&historico=1" : "";
    return fetch("/radar/datos?token=" + encodeURIComponent(TOKEN) + hist)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        DATA = d;
        renderKPIs();
        renderTabla();
      })
      .catch(function (e) {
        qs("syncInfo").textContent = "🔴 Error cargando datos: " + e.message;
      });
  }

  function guardarFechaCorte() {
    var val = qs("inpFechaCorte").value || "";
    fetch("/radar/config?token=" + encodeURIComponent(TOKEN), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fecha_corte: val })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.ok) throw new Error(d.mensaje || "Error");
        mostrarToast("📅 Fecha de corte guardada: " + (d.fecha_corte || "Todo"));
        return cargarDatos();
      })
      .catch(function (e) { mostrarToast("🔴 " + e.message); });
  }

  function sincronizar99() {
    var btn = qs("btnSync");
    btn.disabled = true;
    btn.textContent = "⏳ Sincronizando...";
    fetch("/radar/sincronizar?token=" + encodeURIComponent(TOKEN), { method: "POST" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.ok) throw new Error(d.error || "Error al sincronizar");
        mostrarToast("✅ Sincronizado: " + d.sync.total + " guías (" + d.sync.nuevas + " nuevas, " + d.sync.actualizadas + " actualizadas)");
        return cargarDatos();
      })
      .catch(function (e) {
        mostrarToast("🔴 " + e.message);
        cargarDatos();
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = "🔄 Sincronizar 99 Envíos";
        devolverFocoPistola();
      });
  }

  function enviarEscaneo(codigoManual, modoManual) {
    var inp = qs("scanInput");
    var notaInp = qs("scanNota");
    var codigo = codigoManual != null ? codigoManual : inp.value;
    var modo = modoManual || MODO;
    var estadoDev = qs("selEstadoDev").value;
    var nota = notaInp ? notaInp.value : "";

    if (!codigo || !String(codigo).trim()) return;
    if (codigoManual == null) {
      inp.value = "";
      if (notaInp) notaInp.value = "";
    }

    fetch("/radar/escanear?token=" + encodeURIComponent(TOKEN), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ codigo: codigo, modo: modo, estado: estadoDev, nota: nota })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        sonar(d.sonido || (d.ok ? "ok" : "error"));
        mostrarFeedback(d.sonido || (d.ok ? "ok" : "error"), d.mensaje || "Escaneo procesado");
        if (d.ok && d.resultado !== "DUPLICADO") SESION_COUNT++;
        return cargarDatos();
      })
      .catch(function (e) {
        sonar("error");
        mostrarFeedback("error", "🔴 Error de red: " + e.message);
      })
      .finally(function () {
        devolverFocoPistola();
      });
  }

  function ejecutarAccionGuia(tracking, accion) {
    if (accion === "recibir") {
      enviarEscaneo(tracking, "DEVOLUCION");
      return;
    }
    fetch("/radar/guia?token=" + encodeURIComponent(TOKEN), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tracking: tracking, accion: accion })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.ok) throw new Error(d.mensaje || "Error");
        mostrarToast("✅ Guía " + tracking + " actualizada");
        return cargarDatos();
      })
      .catch(function (e) { mostrarToast("🔴 " + e.message); })
      .finally(function () { devolverFocoPistola(); });
  }

  // Listeners
  qs("btnModoDev").addEventListener("click", function () { cambiarModo("DEVOLUCION"); });
  qs("btnModoSal").addEventListener("click", function () { cambiarModo("SALIDA"); });
  qs("btnSync").addEventListener("click", sincronizar99);
  qs("inpFechaCorte").addEventListener("change", guardarFechaCorte);
  qs("chkHistorico").addEventListener("change", cargarDatos);
  qs("btnRegistrar").addEventListener("click", function () { enviarEscaneo(); });
  qs("scanInput").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      enviarEscaneo();
    }
  });
  qs("searchInput").addEventListener("input", renderTabla);

  qs("btnCopyZombies").addEventListener("click", function () {
    copiarTexto(DATA && DATA.textos_soporte && DATA.textos_soporte.zombies, "Guías Zombies");
  });
  qs("btnCopyDevs").addEventListener("click", function () {
    copiarTexto(DATA && DATA.textos_soporte && DATA.textos_soporte.devoluciones_urgentes, "Devoluciones sin llegar");
  });

  qs("tabsBar").addEventListener("click", function (e) {
    var b = e.target.closest(".tab");
    if (b) seleccionarTab(b.getAttribute("data-tab"));
  });

  var kpiCards = document.querySelectorAll(".kpi[data-tab]");
  for (var k = 0; k < kpiCards.length; k++) {
    kpiCards[k].addEventListener("click", function () {
      seleccionarTab(this.getAttribute("data-tab"));
    });
  }

  qs("tableWrap").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-act]");
    if (!b) return;
    ejecutarAccionGuia(b.getAttribute("data-trk"), b.getAttribute("data-act"));
  });

  // Inicializar
  cargarDatos().then(function () {
    devolverFocoPistola();
  });
})();
</script>
</body>
</html>`;
}

module.exports = { render };
