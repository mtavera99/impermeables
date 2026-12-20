// ============================================================================
// 💳 LLAMADAS A CLAUDE PARA TAREAS DE APOYO, CON TOPE DE GASTO — 20-dic
//
// El bot vende con Gemini. Los créditos de la API de Claude se usan en tareas
// que NO venden directamente: la prueba en sombra (sombra.js), la reparación
// de mensajes con precio malo (reparador en agent.js) y el vigilante
// (vigilante.js). Las tres pasan por acá para que el gasto quede anotado y
// ninguna pueda pasarse del tope diario.
//
// 🔑 Si el tope del día se alcanza, `pedir` devuelve null y la tarea se salta:
// nada de esto puede dejar al cliente sin respuesta ni frenar la venta.
//
// Variables (todas opcionales):
//   CLAUDE_TOPE_USD_DIA        tope global del día (por defecto 10)
//   SOMBRA_TOPE_USD_DIA        tope de la prueba en sombra (por defecto 6)
//   REPARADOR_TOPE_USD_DIA     tope del reparador (por defecto 3)
//   VIGILANTE_TOPE_USD_DIA     tope del vigilante (por defecto 3)
// ============================================================================
const fs = require("fs");
const path = require("path");

// US$ por millón de tokens. Escritura en caché = 1,25 × entrada.
const PRECIOS = {
  "claude-haiku-5-5": { in: 0.1, out: 0.5, cacheRead: 0.01 },
  "claude-sonnet-5-5": { in: 2, out: 10, cacheRead: 0.1 },
  "claude-opus-5-5": { in: 4, out: 20, cacheRead: 0.2 },
};
const TOPES_POR_DEFECTO = { sombra: 6, reparador: 3, vigilante: 3 };

function dataDir() {
  return process.env.DATA_DIR || path.join(__dirname, "..", "data");
}
function archivoGasto() {
  return path.join(dataDir(), "gasto-claude.json");
}
function hoyBogota(ms = Date.now()) {
  return new Date(ms - 5 * 3600 * 1000).toISOString().slice(0, 10);
}
function leerGasto() {
  try {
    const g = JSON.parse(fs.readFileSync(archivoGasto(), "utf8"));
    if (g && g.dia === hoyBogota()) return g;
  } catch {}
  return { dia: hoyBogota(), total: 0, por: {} };
}
function guardarGasto(g) {
  try {
    fs.mkdirSync(dataDir(), { recursive: true });
    fs.writeFileSync(archivoGasto(), JSON.stringify(g));
  } catch (e) {
    console.error("💳 No pude guardar el gasto de Claude:", e.message);
  }
}

function costoDe(modelo, usage) {
  const p = PRECIOS[modelo] || PRECIOS["claude-opus-5-5"];
  const u = usage || {};
  return (
    ((u.input_tokens || 0) * p.in +
      (u.cache_creation_input_tokens || 0) * p.in * 1.25 +
      (u.cache_read_input_tokens || 0) * p.cacheRead +
      (u.output_tokens || 0) * p.out) /
    1e6
  );
}

function topeDe(etiqueta) {
  const v = Number(process.env[`${String(etiqueta).toUpperCase()}_TOPE_USD_DIA`]);
  return Number.isFinite(v) && v >= 0 ? v : TOPES_POR_DEFECTO[etiqueta] ?? 2;
}
function topeGlobal() {
  const v = Number(process.env.CLAUDE_TOPE_USD_DIA);
  return Number.isFinite(v) && v >= 0 ? v : 10;
}

/** ¿Queda presupuesto hoy para esta tarea? */
function hayPresupuesto(etiqueta) {
  const g = leerGasto();
  return g.total < topeGlobal() && (g.por[etiqueta] || 0) < topeDe(etiqueta);
}

function anotar(etiqueta, modelo, usage) {
  const c = costoDe(modelo, usage);
  const g = leerGasto();
  g.total = +(g.total + c).toFixed(5);
  g.por[etiqueta] = +((g.por[etiqueta] || 0) + c).toFixed(5);
  g.llamadas = g.llamadas || {};
  g.llamadas[etiqueta] = (g.llamadas[etiqueta] || 0) + 1;
  guardarGasto(g);
  return c;
}

function gastoDeHoy() {
  const g = leerGasto();
  return { ...g, topeGlobal: topeGlobal(), topes: Object.fromEntries(Object.keys(TOPES_POR_DEFECTO).map((k) => [k, topeDe(k)])) };
}

let cliente = null;
function clienteClaude() {
  if (!cliente) {
    const Anthropic = require("@anthropic-ai/sdk");
    const Cls = Anthropic.default || Anthropic;
    cliente = new Cls({ apiKey: process.env.ANTHROPIC_API_KEY, maxRetries: 1, timeout: 45_000 });
  }
  return cliente;
}

/** Junta turnos seguidos del mismo rol y asegura que arranque el cliente. */
function normalizarMensajes(messages) {
  const msgs = [];
  for (const m of messages || []) {
    const role = m && m.role === "assistant" ? "assistant" : "user";
    const content = String((m && m.content) || "");
    if (!content.trim()) continue;
    if (msgs.length && msgs[msgs.length - 1].role === role) msgs[msgs.length - 1].content += "\n" + content;
    else msgs.push({ role, content });
  }
  if (msgs.length && msgs[0].role !== "user") msgs.unshift({ role: "user", content: "(conversación en curso)" });
  return msgs;
}

/**
 * Pide un texto a Claude. Devuelve `{ texto, costo }` o null si no hay llave,
 * no queda presupuesto o la llamada falla. NUNCA lanza.
 *
 * @param {object} o
 * @param {string} o.etiqueta   "sombra" | "reparador" | "vigilante"
 * @param {string} o.modelo
 * @param {string|Array} o.sistema  texto o bloques de sistema
 * @param {Array}  o.mensajes   [{role, content}]
 * @param {string} [o.effort]   low | medium | high
 * @param {number} [o.maxTokens]
 * @param {number} [o.timeoutMs]
 */
async function pedir(o) {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  if (!hayPresupuesto(o.etiqueta)) {
    console.log(`💳 Tope de Claude alcanzado hoy para "${o.etiqueta}": se salta.`);
    return null;
  }
  const mensajes = normalizarMensajes(o.mensajes);
  if (!mensajes.length) return null;
  const sistema =
    typeof o.sistema === "string" ? [{ type: "text", text: o.sistema, cache_control: { type: "ephemeral" } }] : o.sistema;
  try {
    const peticion = clienteClaude().messages.create({
      model: o.modelo,
      max_tokens: o.maxTokens || 4096,
      system: sistema,
      output_config: { effort: o.effort || "low" },
      messages: mensajes,
    });
    const res = o.timeoutMs
      ? await Promise.race([
          peticion,
          new Promise((_, rej) => setTimeout(() => rej(new Error(`timeout ${o.timeoutMs} ms`)), o.timeoutMs)),
        ])
      : await peticion;
    const costo = anotar(o.etiqueta, o.modelo, res.usage);
    if (res.stop_reason === "refusal") return null;
    const texto = (res.content || []).filter((b) => b.type === "text").map((b) => b.text).join("").trim();
    if (!texto) return null;
    return { texto, costo };
  } catch (e) {
    console.error(`💳 Claude (${o.etiqueta}, ${o.modelo}) falló: ${e.status || ""} ${e.message}`);
    return null;
  }
}

/** Saca el primer objeto JSON de un texto. */
function jsonDe(texto) {
  const s = String(texto || "");
  const i = s.indexOf("{");
  const j = s.lastIndexOf("}");
  if (i < 0 || j <= i) return null;
  try {
    return JSON.parse(s.slice(i, j + 1));
  } catch {
    return null;
  }
}

// Solo para pruebas: reemplaza el cliente de la API por uno simulado.
function _ponerCliente(c) {
  cliente = c;
}

module.exports = { _ponerCliente, pedir, jsonDe, hayPresupuesto, gastoDeHoy, costoDe, hoyBogota, normalizarMensajes, dataDir };
