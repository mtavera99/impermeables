// ============================================================================
// 🧪 PRUEBAS COMPLETAS — RADAR & ESCÁNER 99 ENVÍOS
//   node test-radar-99envios.js
// ============================================================================

const fs = require("fs");
const crypto = require("crypto");

const DIR = "/tmp/prueba-radar-99envios";
fs.rmSync(DIR, { recursive: true, force: true });
process.env.DATA_DIR = DIR;

const radar = require("./src/radar-99envios");
const panelRadar = require("./src/panel-radar");

let ok = 0;
let mal = 0;
function check(nombre, cond, detalle) {
  if (cond) {
    console.log(`✅ ${nombre}`);
    ok++;
  } else {
    console.log(`🔴 ${nombre}${detalle ? " → " + detalle : ""}`);
    mal++;
  }
}

async function run() {
  console.log("\n── 1. Normalización y firma HMAC-SHA256 ──");
  check("normaliza espacios, saltos y minúsculas", radar.normalizarCodigo("  240067419708 \r\n") === "240067419708");
  check("normaliza referencia con guion", radar.normalizarCodigo("99e-cd130437\n") === "99E-CD130437");

  const sig = radar.firmar99({
    method: "GET",
    apiPath: "/api/dev/v1/shipments",
    body: "",
    secret: "mi_secreto",
    ts: 1700000000,
  });
  const esperado = crypto
    .createHmac("sha256", "mi_secreto")
    .update("1700000000.GET./api/dev/v1/shipments.")
    .digest("hex");
  check("firma HMAC coincide exactamente con el formato 99 Envíos", sig.signature === esperado && sig.timestamp === "1700000000");

  console.log("\n── 2. Escaneo antes de sincronizar + merge posterior sin perder datos locales ──");
  const escLocal = radar.registrarEscaneo({ codigo: "240099990001\r\n", modo: "SALIDA", nota: "Lote mañana" });
  check("escaneo local de salida funciona sin sync previa", escLocal.ok && escLocal.resultado === "OK_LOCAL" && Boolean(escLocal.guia.salida_at));

  const dupLocal = radar.registrarEscaneo({ codigo: "240099990001", modo: "SALIDA" });
  check("escaneo duplicado avisa y suena warn", dupLocal.ok && dupLocal.resultado === "DUPLICADO" && dupLocal.sonido === "warn");

  const invalido = radar.registrarEscaneo({ codigo: "123", modo: "DEVOLUCION" });
  check("código demasiado corto es rechazado con error", !invalido.ok && invalido.sonido === "error");

  console.log("\n── 3. Sincronización paginada mockeada (preservando escaneos locales) ──");
  const ahoraMs = new Date("2026-12-03T12:00:00Z").getTime();
  const haceDias = (d) => new Date(ahoraMs - d * 86400000).toISOString();

  const paginasMock = {
    1: [
      {
        id: "id-1",
        tracking_number: "240099990001",
        internal_reference: "99E-001",
        carrier_name: "Interrapidísimo",
        status: "CREADO",
        recipient_name: "Carlos Zombie",
        recipient_city: "TURMEQUE",
        cod_value: 169000,
        created_at: haceDias(20),
      },
      {
        id: "id-2",
        tracking_number: "240099990002",
        internal_reference: "99E-002",
        carrier_name: "Interrapidísimo",
        status: "DEVUELTO",
        recipient_name: "Ana Devuelta Vieja",
        recipient_city: "VILLAVICENCIO",
        cod_value: 125000,
        created_at: haceDias(16),
      },
    ],
    2: [
      {
        id: "id-3",
        tracking_number: "64532899003",
        internal_reference: "99E-003",
        carrier_name: "Coordinadora",
        status: "ENTREGADO",
        recipient_name: "Luis Entregado",
        recipient_city: "BOGOTA",
        cod_value: 152000,
        created_at: haceDias(5),
      },
      {
        id: "id-4",
        tracking_number: "240099990004",
        internal_reference: "99E-004",
        carrier_name: "Envía",
        status: "RECLAME_OFICINA",
        recipient_name: "Maria Oficina",
        recipient_city: "BARRANQUILLA",
        cod_value: 99000,
        created_at: haceDias(4),
      },
    ],
  };

  const syncRes = await radar.sincronizarCon99Envios({
    limit: 2,
    fetcher: async (_path, q) => ({ status: 200, body: { data: paginasMock[q.page] || [] } }),
  });
  check("sincroniza 2 páginas (4 guías)", syncRes.ok && syncRes.total === 4 && syncRes.nuevas === 3 && syncRes.actualizadas === 1, JSON.stringify(syncRes));

  const resLimpio = radar.obtenerResumen({ ahoraMs });
  check(
    "arranque limpio mantiene en tránsito/zombies (2) pero archiva DEVUELTO/ENTREGADO viejos (2)",
    resLimpio.kpis.total_guias === 2 &&
      resLimpio.kpis.en_transito === 2 &&
      resLimpio.kpis.devoluciones_sin_llegar === 0 &&
      resLimpio.kpis.entregados === 0 &&
      resLimpio.total_historico === 4,
    JSON.stringify(resLimpio.kpis)
  );

  // Simular que mañana una guía que estaba en RECLAME_OFICINA (240099990004) cambia a DEVUELTO:
  // DEBE aparecer inmediatamente en 'Devoluciones sin llegar' incluso con corte activo!
  await radar.sincronizarCon99Envios({
    limit: 2,
    fetcher: async (_path, q) => {
      const lista = (paginasMock[q.page] || []).map((x) =>
        x.tracking_number === "240099990004" ? { ...x, status: "DEVUELTO" } : x
      );
      return { status: 200, body: { data: lista } };
    },
  });
  const resNuevaDev = radar.obtenerResumen({ ahoraMs });
  check(
    "cuando una guía en tránsito pasa a DEVUELTO hoy, aparece de inmediato en Dev. sin llegar",
    resNuevaDev.kpis.devoluciones_sin_llegar === 1 &&
      resNuevaDev.listas.devoluciones_sin_llegar[0].tracking_number === "240099990004",
    JSON.stringify(resNuevaDev.kpis)
  );
  // Restaurar estado mock original para las siguientes pruebas
  await radar.sincronizarCon99Envios({
    limit: 2,
    fetcher: async (_path, q) => ({ status: 200, body: { data: paginasMock[q.page] || [] } }),
  });

  const res1 = radar.obtenerResumen({ ahoraMs, incluirHistorico: true });
  const z1 = res1.listas.zombies.find((g) => g.tracking_number === "240099990001");
  check("guía zombie conserva salida física escaneada antes del sync", Boolean(z1 && z1.salida_at && z1.dias === 20));
  check("detecta 1 devolución sin llegar urgente (>12d)", res1.kpis.devoluciones_sin_llegar === 1 && res1.kpis.devoluciones_urgentes === 1);
  check("detecta 1 entregado y tasa devolución 50%", res1.kpis.entregados === 1 && res1.kpis.tasa_devolucion_pct === 50);
  check("texto soporte zombies incluye guía y marca física", res1.textos_soporte.zombies.includes("240099990001") && res1.textos_soporte.zombies.includes("Despachada físicamente"));
  check("texto soporte devoluciones incluye guía faltante", res1.textos_soporte.devoluciones_urgentes.includes("240099990002"));

  console.log("\n── 4. Pistolear devolución (incluyendo código con prefijo extra de etiqueta) ──");
  const escDev = radar.registrarEscaneo({
    codigo: "00240099990002", // simula prefijo extra de código de barras 1D
    modo: "DEVOLUCION",
    estado: "INCOMPLETO",
    nota: "Falta cable USB",
  });
  check("empareja guía por subcadena única y registra devolución", escDev.ok && escDev.guia.tracking_number === "240099990002" && escDev.guia.devolucion_estado === "INCOMPLETO");

  const dupDev = radar.registrarEscaneo({ codigo: "240099990002", modo: "DEVOLUCION" });
  check("bloquea doble ingreso de la misma devolución", dupDev.ok && dupDev.resultado === "DUPLICADO");

  const res2 = radar.obtenerResumen({ ahoraMs, incluirHistorico: true });
  check("devolución recibida sale de 'sin llegar' y pasa a 'recibidas'", res2.kpis.devoluciones_sin_llegar === 0 && res2.kpis.devoluciones_recibidas === 1);

  console.log("\n── 5. Alerta si se escanea como devolución una guía ENTREGADA ──");
  const escEnt = radar.registrarEscaneo({ codigo: "64532899003", modo: "DEVOLUCION" });
  check("genera alerta OK_ALERTA al escanear guía ENTREGADA", escEnt.ok && escEnt.resultado === "OK_ALERTA" && escEnt.sonido === "warn");

  console.log("\n── 6. Deshacer escaneo y marcar reclamado ──");
  const undo = radar.actualizarGuia({ tracking: "64532899003", accion: "deshacer_devolucion" });
  check("deshacer devolución limpia marca correctamente", undo.ok && !undo.guia.devolucion_recibida_at);

  const recl = radar.actualizarGuia({ tracking: "240099990001", accion: "marcar_reclamado" });
  check("marcar guía como reclamada guarda timestamp", recl.ok && Boolean(recl.guia.reclamado_at));

  console.log("\n── 7. Render HTML del panel ──");
  const html = panelRadar.render({ token: "tok_prueba" });
  check("renderiza HTML con input de escáner y botones de copiar", html.includes('id="scanInput"') && html.includes('id="btnCopyZombies"') && html.includes('id="btnCopyDevs"'));

  console.log("\n── 8. Guías quietas (protocolo de recogida) ──");
  {
    const DIA = 86400000;
    const ahora = Date.now();
    const st = radar.leerEstado();
    const base = { carrier_name: "Interrapidísimo", recipient_city: "X", cod_value: 100000, origen: "99ENVIOS" };
    st.guias["Q1"] = { ...base, tracking_number: "Q1", status: "RECLAME_OFICINA", created_at: new Date(ahora - 20 * DIA).toISOString() };
    st.guias["Q2"] = { ...base, tracking_number: "Q2", status: "RECLAME_OFICINA", created_at: new Date(ahora - 20 * DIA).toISOString() };
    st.guias["Q3"] = { ...base, tracking_number: "Q3", status: "EN_DISTRIBUCION", created_at: new Date(ahora - 3 * DIA).toISOString() };
    radar.guardarEstado(st);
    // Q2 se movió ayer según el tracking v2: no debe salir como quieta.
    const mov = radar.registrarMovimientos([
      { tracking: "Q2", ultimo_movimiento_at: new Date(ahora - 1 * DIA).toISOString(), descripcion: "En oficina" },
      { tracking: "NOEXISTE", ultimo_movimiento_at: new Date().toISOString() },
    ]);
    check("registrarMovimientos cuenta actualizadas y no encontradas", mov.actualizadas === 1 && mov.no_encontradas === 1, JSON.stringify(mov));
    let r = radar.obtenerResumen({ incluirHistorico: true });
    const q = r.listas.quietas.map((g) => g.tracking_number);
    check("oficina quieta 20 días entra en quietas", q.includes("Q1"), q.join(","));
    check("oficina con movimiento de ayer NO entra", !q.includes("Q2"));
    check("en distribución de 3 días NO entra", !q.includes("Q3"));
    check("quieta trae acción sugerida", /devolución/i.test(r.listas.quietas.find((g) => g.tracking_number === "Q1").accion_sugerida || ""));
    radar.actualizarGuia({ tracking: "Q1", accion: "marcar_gestion_99", estado: "SOLICITUD_DEVOLUCION" });
    r = radar.obtenerResumen({ incluirHistorico: true });
    check("marcada en 99 sale de quietas y pasa a en gestión",
      !r.listas.quietas.some((g) => g.tracking_number === "Q1") && r.listas.en_gestion_99.some((g) => g.tracking_number === "Q1"));
  }

  console.log(`\nResultado: ${ok} ✅  /  ${mal} 🔴`);
  if (mal > 0) process.exit(1);
}

run().catch((e) => {
  console.error("🔴 Error inesperado:", e);
  process.exit(1);
});
