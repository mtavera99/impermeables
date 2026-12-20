// ============================================================================
// 🛠️ REPARADOR: SI GEMINI ERRA EL PRECIO DOS VECES, SONNET REESCRIBE — 20-dic
//
// DE DÓNDE SALE: cuando las dos respuestas de Gemini traen un total que no
// cuadra, el código hasta hoy cortaba la frase, ponía la línea de precio
// calculada o escalaba. Funciona (el precio nunca sale mal), pero a veces el
// mensaje queda raro o pide datos antes de dar el total.
//
// AHORA, antes de esos recortes: Sonnet escribe la respuesta COMPLETA con el
// mismo guion, el mismo historial y la nota de qué estuvo mal. Si su respuesta
// pasa el MISMO validador de precios, se usa. Si no pasa, tarda demasiado o no
// hay presupuesto, se sigue exactamente igual que antes. O sea: en el peor caso
// no cambia nada.
//
// Se apaga con REPARADOR_ACTIVO=0. Tiempo máximo: REPARADOR_TIMEOUT_MS (12 s).
// ============================================================================
const api = require("./claude-api");

const MODELO = process.env.REPARADOR_MODELO || "claude-sonnet-5-5";

function activo() {
  return process.env.REPARADOR_ACTIVO !== "0" && !!process.env.ANTHROPIC_API_KEY;
}

function bloques(guion, correccion) {
  const s = String(guion || "");
  const i = s.indexOf("\n\n## PRECIO");
  const extra = String(correccion || "");
  if (i < 2000) return [{ type: "text", text: s + extra }];
  return [
    { type: "text", text: s.slice(0, i), cache_control: { type: "ephemeral" } },
    { type: "text", text: s.slice(i + 2) + extra },
  ];
}

/**
 * @param {object} o
 * @param {string} o.guion
 * @param {string} o.correccion   nota de qué estuvo mal (notaDeCorreccion)
 * @param {Array}  o.mensajes     historial recortado (termina en el cliente)
 * @param {Function} o.limpiar    texto → texto visible
 * @param {Function} o.validar    texto visible → {ok, problemas}
 * @returns {Promise<{texto:string, validacion:object, costo:number}|null>}
 */
async function reparar(o) {
  if (!activo()) return null;
  const timeoutMs = Number(process.env.REPARADOR_TIMEOUT_MS) || 12_000;
  const r = await api.pedir({
    etiqueta: "reparador",
    modelo: MODELO,
    effort: "low",
    sistema: bloques(o.guion, o.correccion),
    mensajes: o.mensajes,
    maxTokens: 2048,
    timeoutMs,
  });
  if (!r) return null;
  let validacion = null;
  try {
    validacion = o.validar(o.limpiar ? o.limpiar(r.texto) : r.texto);
  } catch (e) {
    return null;
  }
  if (!validacion || !validacion.ok) {
    console.warn("🛠️ El reparador tampoco cuadró el precio: se sigue con el recorte de siempre.");
    return null;
  }
  return { texto: r.texto, validacion, costo: r.costo };
}

module.exports = { reparar, activo };
