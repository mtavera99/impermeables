// ============================================================================
// 🌗 PRUEBA EN SOMBRA: ¿SONNET VENDERÍA MEJOR QUE GEMINI? — 20-dic
//
// DE DÓNDE SALE: el dueño quiere saber, con clientes REALES y sin arriesgar
// ventas, si Claude Sonnet puede vender igual o mejor que Gemini.
//
// CÓMO FUNCIONA:
//   1. Gemini contesta al cliente como siempre. Nada de esto lo retrasa: corre
//      DESPUÉS, en segundo plano.
//   2. En una muestra de los mensajes (SOMBRA_MUESTREO, por defecto 6 %),
//      Sonnet escribe su respuesta con el MISMO guion y el MISMO historial.
//      Esa respuesta NO se le manda a nadie: solo se guarda.
//   3. Opus compara las dos sin saber cuál es de quién (A/B al azar) y
//      califica cuál vende mejor.
//   4. El código revisa lo objetivo: si el precio de cada una pasa el
//      validador (cotizacion.validarRespuesta).
//
// Resultado en /sombra?token=… — se apaga con SOMBRA_ACTIVA=0.
// ============================================================================
const fs = require("fs");
const path = require("path");
const api = require("./claude-api");

const MODELO_RIVAL = process.env.SOMBRA_MODELO || "claude-sonnet-5-5";
const ESFUERZO_RIVAL = process.env.SOMBRA_ESFUERZO || "low";
const MODELO_JUEZ = process.env.SOMBRA_JUEZ || "claude-opus-5-5";

function activa() {
  return process.env.SOMBRA_ACTIVA !== "0" && !!process.env.ANTHROPIC_API_KEY;
}
function muestreo() {
  const v = Number(process.env.SOMBRA_MUESTREO);
  return Number.isFinite(v) && v >= 0 && v <= 1 ? v : 0.06;
}
function archivo() {
  return path.join(api.dataDir(), "sombra.jsonl");
}

// Máximo 2 comparaciones a la vez: son llamadas de red, pero no se quiere una
// avalancha si entran muchos mensajes juntos.
let enCurso = 0;
const MAX_EN_CURSO = 2;

const JUEZ = `Eres un jefe de ventas experto en e-commerce por WhatsApp en Colombia (pago contraentrega).
Vas a ver una conversación real entre un cliente y el asesor de BikerPro (impermeables e intercomunicadores para moto),
los datos de precio correctos de ese cliente, y DOS respuestas posibles al último mensaje del cliente (A y B).

Califica cuál respuesta tiene más probabilidad de terminar en VENTA, con estos criterios en orden:
1. Precio y envío correctos según los datos (un total equivocado es grave).
2. Contesta lo que el cliente preguntó, sin rodeos.
3. Empuja al cierre con naturalidad (pide la confirmación o los datos cuando toca), sin ser pesado.
4. Tono cercano, claro, corto, como un vendedor colombiano por WhatsApp.
5. No inventa datos, garantías ni especificaciones.

Responde SOLO un JSON:
{"mejor":"A"|"B"|"empate","puntaje_A":1-10,"puntaje_B":1-10,"precio_A_ok":true|false|null,"precio_B_ok":true|false|null,"motivo":"una frase"}
(precio_X_ok = null si esa respuesta no menciona precio).`;

function bloquePrecio(guion) {
  const s = String(guion || "");
  const i = s.indexOf("\n\n## PRECIO");
  return i >= 0 ? s.slice(i + 2, i + 2 + 6000) : "(sin bloque de precio en este turno)";
}

function transcripcion(mensajes) {
  return (mensajes || [])
    .slice(-10)
    .map((m) => `${m.role === "assistant" ? "ASESOR" : "CLIENTE"}: ${String(m.content || "").slice(0, 1200)}`)
    .join("\n");
}

function guardar(fila) {
  try {
    fs.mkdirSync(api.dataDir(), { recursive: true });
    fs.appendFileSync(archivo(), JSON.stringify(fila) + "\n");
  } catch (e) {
    console.error("🌗 No pude guardar la sombra:", e.message);
  }
}

/**
 * Corre la comparación. Exportada para las pruebas; en producción se llama
 * con `programar`, que no espera.
 *
 * @param {object} c
 * @param {string} c.phone
 * @param {string} c.guion       prompt de sistema que usó Gemini
 * @param {Array}  c.mensajes    historial recortado que vio Gemini (termina en el cliente)
 * @param {string} c.respuestaGemini  lo que se le mandó al cliente
 * @param {number} c.rechazosGemini   intentos de Gemini rechazados por precio en este turno
 * @param {Function} c.limpiar   texto → texto visible (sin bloques de pedido ni marcadores)
 * @param {Function} c.validar   texto visible → {ok, problemas}
 */
async function comparar(c) {
  const rival = await api.pedir({
    etiqueta: "sombra",
    modelo: MODELO_RIVAL,
    effort: ESFUERZO_RIVAL,
    sistema: bloquesDeSistemaSombra(c.guion),
    mensajes: c.mensajes,
    maxTokens: 2048,
  });
  if (!rival) return null;
  const textoRival = c.limpiar ? c.limpiar(rival.texto) : rival.texto;
  const textoGemini = String(c.respuestaGemini || "");
  let valRival = null;
  try {
    valRival = c.validar ? c.validar(textoRival) : null;
  } catch {}

  const sonnetEsA = Math.random() < 0.5;
  const A = sonnetEsA ? textoRival : textoGemini;
  const B = sonnetEsA ? textoGemini : textoRival;
  const juez = await api.pedir({
    etiqueta: "sombra",
    modelo: MODELO_JUEZ,
    effort: "low",
    sistema: JUEZ,
    mensajes: [
      {
        role: "user",
        content:
          `DATOS DE PRECIO CORRECTOS DE ESTE CLIENTE:\n${bloquePrecio(c.guion)}\n\n` +
          `CONVERSACIÓN (el último mensaje es del cliente):\n${transcripcion(c.mensajes)}\n\n` +
          `RESPUESTA A:\n${A}\n\nRESPUESTA B:\n${B}`,
      },
    ],
    maxTokens: 1024,
  });
  const v = juez ? api.jsonDe(juez.texto) : null;
  let ganador = null;
  if (v && v.mejor) {
    if (v.mejor === "empate") ganador = "empate";
    else if (v.mejor === "A") ganador = sonnetEsA ? "sonnet" : "gemini";
    else if (v.mejor === "B") ganador = sonnetEsA ? "gemini" : "sonnet";
  }
  const fila = {
    at: Date.now(),
    dia: api.hoyBogota(),
    chat: String(c.phone || "").slice(-4),
    cliente: String((c.mensajes || []).filter((m) => m.role === "user").slice(-1)[0]?.content || "").slice(0, 300),
    gemini: textoGemini.slice(0, 1500),
    sonnet: textoRival.slice(0, 1500),
    rechazosGemini: c.rechazosGemini || 0,
    precioSonnetValida: valRival ? !!valRival.ok : null,
    ganador,
    puntajeSonnet: v ? Number(sonnetEsA ? v.puntaje_A : v.puntaje_B) || null : null,
    puntajeGemini: v ? Number(sonnetEsA ? v.puntaje_B : v.puntaje_A) || null : null,
    precioOkSonnetJuez: v ? (sonnetEsA ? v.precio_A_ok : v.precio_B_ok) ?? null : null,
    precioOkGeminiJuez: v ? (sonnetEsA ? v.precio_B_ok : v.precio_A_ok) ?? null : null,
    motivo: v ? String(v.motivo || "").slice(0, 300) : null,
    costo: +((rival.costo || 0) + ((juez && juez.costo) || 0)).toFixed(5),
  };
  guardar(fila);
  return fila;
}

// Mismo corte de caché que usa el bot: el guion largo va en caché, el bloque
// del precio (cambia por cliente) va aparte.
function bloquesDeSistemaSombra(guion) {
  const s = String(guion || "");
  const i = s.indexOf("\n\n## PRECIO");
  if (i < 2000) return [{ type: "text", text: s, cache_control: { type: "ephemeral" } }];
  return [
    { type: "text", text: s.slice(0, i), cache_control: { type: "ephemeral" } },
    { type: "text", text: s.slice(i + 2) },
  ];
}

/** Decide si este turno entra en la muestra y, si entra, lo corre sin esperar. */
function programar(c, azar = Math.random()) {
  if (!activa()) return false;
  if (!c || !c.guion || !Array.isArray(c.mensajes) || !c.mensajes.length) return false;
  if (String(c.phone || "").startsWith("prueba-")) return false;
  if (azar >= muestreo()) return false;
  if (enCurso >= MAX_EN_CURSO) return false;
  if (!api.hayPresupuesto("sombra")) return false;
  enCurso++;
  setImmediate(() => {
    comparar(c)
      .catch((e) => console.error("🌗 Sombra falló:", e.message))
      .finally(() => {
        enCurso--;
      });
  });
  return true;
}

function leerFilas() {
  try {
    return fs
      .readFileSync(archivo(), "utf8")
      .split("\n")
      .filter(Boolean)
      .map((l) => {
        try {
          return JSON.parse(l);
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function pct(a, b) {
  return b ? Math.round((1000 * a) / b) / 10 : 0;
}
function promedio(xs) {
  const v = xs.filter((x) => Number.isFinite(x));
  return v.length ? Math.round((10 * v.reduce((s, x) => s + x, 0)) / v.length) / 10 : null;
}

/** Resumen para /sombra. */
function resumen({ dias = 14, ejemplos = 10 } = {}) {
  const desde = Date.now() - dias * 86400000;
  const filas = leerFilas().filter((f) => f.at >= desde);
  const juzgadas = filas.filter((f) => f.ganador);
  const n = juzgadas.length;
  const cuenta = (g) => juzgadas.filter((f) => f.ganador === g).length;
  const conPrecio = filas.filter((f) => f.precioSonnetValida !== null);
  const porDia = {};
  for (const f of juzgadas) {
    const d = (porDia[f.dia] = porDia[f.dia] || { n: 0, sonnet: 0, gemini: 0, empate: 0 });
    d.n++;
    d[f.ganador]++;
  }
  return {
    comparaciones: n,
    sonnetGana_pct: pct(cuenta("sonnet"), n),
    geminiGana_pct: pct(cuenta("gemini"), n),
    empate_pct: pct(cuenta("empate"), n),
    puntajePromedio: { sonnet: promedio(juzgadas.map((f) => f.puntajeSonnet)), gemini: promedio(juzgadas.map((f) => f.puntajeGemini)) },
    precioMalSegunValidador: {
      sonnet_pct: pct(conPrecio.filter((f) => f.precioSonnetValida === false).length, conPrecio.length),
      gemini_primer_intento_rechazado_pct: pct(filas.filter((f) => f.rechazosGemini > 0).length, filas.length),
    },
    precioMalSegunJuez: {
      sonnet: juzgadas.filter((f) => f.precioOkSonnetJuez === false).length,
      gemini: juzgadas.filter((f) => f.precioOkGeminiJuez === false).length,
    },
    porDia,
    costoTotalUSD: +filas.reduce((s, f) => s + (f.costo || 0), 0).toFixed(2),
    ultimos: juzgadas.slice(-ejemplos).reverse(),
  };
}

module.exports = { programar, comparar, resumen, activa, muestreo, _enCurso: () => enCurso };
