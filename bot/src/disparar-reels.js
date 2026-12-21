// Disparador de Reels: el cron de GitHub Actions se salta corridas (el 11-dic no
// disparó ninguna), así que el bot, que está prendido todo el día en Render, le
// pide a GitHub que corra el workflow "Publicar Reels" en cada franja.
//
// - Franjas (hora Colombia): 6:30, 18:30 y 20:45. Prueba del dueño (20 al 27-dic):
//   el de mediodía (mediana 1.160 vistas en FB) pasa a las 8:45 p. m.
// - Dispara 2 veces por franja (+1 min y +40 min). publicar_siguiente.js (modo
//   franja) publica solo una vez por franja, así que el segundo disparo solo
//   sirve si el primero falló. Reiniciar el bot tampoco duplica nada.
// - Variable en Render: GITHUB_REELS_TOKEN (token fine-grained de GitHub con
//   permiso "Actions: Read and write" solo en mtavera99/impermeables).
//   Sin la variable, el disparador queda apagado. REELS_DISPARADOR=0 lo apaga.

const REPO = "mtavera99/impermeables";
const WORKFLOW = "publicar-reels.yml";
const FRANJAS = [[6, 30], [18, 30], [20, 45]];
const DISPAROS_MIN = [1, 40]; // minutos después del inicio de la franja
const TOLERANCIA_MIN = 15; // si el reloj se atrasa, igual dispara dentro de esta ventana
const CADA = 5 * 60 * 1000;

const hechos = new Set(); // "2026-12-11 12:30 +1"
let ultimo = null;

function activo() {
  return !!process.env.GITHUB_REELS_TOKEN && process.env.REELS_DISPARADOR !== "0";
}

// Hora de Colombia (UTC-5, sin horario de verano)
function ahoraCOT(d = new Date()) {
  const c = new Date(d.getTime() - 5 * 3600 * 1000);
  return { fecha: c.toISOString().slice(0, 10), min: c.getUTCHours() * 60 + c.getUTCMinutes() };
}

// Disparos que tocan ahora (lista de claves), sin los ya hechos
function pendientes(d = new Date(), yaHechos = hechos) {
  const { fecha, min } = ahoraCOT(d);
  const out = [];
  for (const [h, m] of FRANJAS) {
    for (const off of DISPAROS_MIN) {
      const t = h * 60 + m + off;
      const clave = `${fecha} ${h}:${String(m).padStart(2, "0")} +${off}`;
      if (min >= t && min < t + TOLERANCIA_MIN && !yaHechos.has(clave)) out.push(clave);
    }
  }
  return out;
}

async function disparar(motivo) {
  const r = await fetch(`https://api.github.com/repos/${REPO}/actions/workflows/${WORKFLOW}/dispatches`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_REELS_TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "bikerpro-bot",
    },
    body: JSON.stringify({ ref: "main" }),
  });
  if (r.status !== 204) throw new Error(`GitHub respondió ${r.status}: ${(await r.text()).slice(0, 200)}`);
  ultimo = { motivo, en: new Date().toISOString(), ok: true };
  return ultimo;
}

async function tick() {
  for (const clave of pendientes()) {
    hechos.add(clave);
    try {
      await disparar(clave);
      console.log(`[reels] workflow disparado (${clave}) ✅`);
    } catch (e) {
      ultimo = { motivo: clave, en: new Date().toISOString(), ok: false, error: e.message };
      console.error(`[reels] no se pudo disparar (${clave}):`, e.message);
    }
  }
  if (hechos.size > 50) [...hechos].slice(0, hechos.size - 20).forEach((k) => hechos.delete(k));
}

function arrancar() {
  if (!activo()) {
    console.log("Disparador de Reels DESACTIVADO (falta GITHUB_REELS_TOKEN o REELS_DISPARADOR=0)");
    return;
  }
  console.log("Disparador de Reels ACTIVO ✅ (6:30, 18:30 y 20:45 COT)");
  setTimeout(tick, 30 * 1000);
  setInterval(tick, CADA);
}

function estado() {
  return { activo: activo(), franjas: FRANJAS.map(([h, m]) => `${h}:${String(m).padStart(2, "0")}`), disparos: DISPAROS_MIN, ultimo };
}

module.exports = { arrancar, disparar, estado, pendientes, ahoraCOT };
