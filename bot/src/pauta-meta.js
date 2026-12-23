// ============================================================================
// Gasto de hoy y saldo de la cuenta de Meta, para el widget del celular (23-dic)
//
// Solo LEE. Necesita META_ADS_TOKEN en Render (META_AD_ACCOUNT es opcional: por
// defecto, la cuenta de BikerPro, la misma de analisis/estado-cuenta.py).
// Sin token, o si Meta falla, devuelve null y el widget usa el reporte de GitHub.
//
// El token va en el encabezado, nunca en la URL ni en los logs.
// ============================================================================
const GRAPH = "https://graph.facebook.com/v21.0";
const VIGENCIA_MS = 55 * 1000;
const TIMEOUT_MS = 6000;

let guardado = null; // { dia, at, gastado, saldo }
let enCurso = null;

function config() {
  const token = String(process.env.META_ADS_TOKEN || "").trim();
  let cuenta = String(process.env.META_AD_ACCOUNT || "act_4330882710457791").trim();
  if (!cuenta.startsWith("act_")) cuenta = `act_${cuenta}`;
  return token && /^act_\d{5,25}$/.test(cuenta) ? { token, cuenta } : null;
}

async function pedir(ruta, params, token) {
  const r = await fetch(`${GRAPH}/${ruta}?${new URLSearchParams(params)}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) {
    const e = j.error || {};
    throw new Error(`Meta ${r.status}${e.code ? ` (#${e.code})` : ""}`);
  }
  return j;
}

async function consultar(dia, c) {
  const [cta, ins] = await Promise.all([
    pedir(c.cuenta, { fields: "spend_cap,amount_spent" }, c.token),
    pedir(`${c.cuenta}/insights`, { fields: "spend", time_range: JSON.stringify({ since: dia, until: dia }) }, c.token),
  ]);
  const tope = Number(cta.spend_cap) || 0;
  return {
    dia,
    at: Date.now(),
    gastado: Math.round(Number(((ins.data || [])[0] || {}).spend) || 0),
    // Lo que falta para llegar al límite de gasto de la cuenta. Sin límite no hay saldo que mostrar.
    saldo: tope > 0 ? Math.round(tope - (Number(cta.amount_spent) || 0)) : null,
  };
}

/** { dia, at, gastado, saldo } o null. Nunca lanza. */
async function deHoy(dia) {
  const c = config();
  if (!c) return null;
  if (guardado && guardado.dia === dia && Date.now() - guardado.at < VIGENCIA_MS) return guardado;
  if (!enCurso) {
    enCurso = consultar(dia, c)
      .then((d) => (guardado = d))
      .catch((e) => {
        console.warn("[PAUTA] no se pudo leer Meta:", e.name === "TimeoutError" ? "no respondió a tiempo" : e.message);
        // El último dato bueno de hoy sirve: lleva su hora y el widget la muestra.
        return guardado && guardado.dia === dia ? guardado : null;
      })
      .finally(() => { enCurso = null; });
  }
  return enCurso;
}

module.exports = { deHoy, conectada: () => !!config() };
