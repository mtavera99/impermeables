// ============================================================================
// 🎄 AVISO DE DEMORA POR NAVIDAD (pedido del dueño, 21-dic-2026)
//
// Al terminar un pedido, el bot le avisa al cliente que por las fechas la entrega
// puede demorar un poco más. Lo pone el CÓDIGO, no el modelo: sale siempre, igual,
// y no gasta tokens del guion.
//
// Sale del 21 de diciembre al 1 de enero (hora de Colombia) y se apaga solo.
// ============================================================================
const DESDE = Date.parse("2026-12-21T00:00:00-05:00");
const HASTA = Date.parse("2027-01-02T00:00:00-05:00"); // el 1 de enero todavía sale

const AVISO =
  "🎄 Por estas fechas de Navidad y fin de año las transportadoras están con mucho movimiento, " +
  "así que la entrega puede demorar un poquito más de lo normal. " +
  "Ten un poquito de paciencia, que tu pedido te va a llegar 🙌";

const RE_AVISO = /fechas de navidad/i;

// Al cliente todavía le falta algo por contestar, o el valor no está en firme: su
// pedido no está terminado. El aviso sale cuando lo complete.
const PEDIDO_SIN_TERMINAR = new Set([
  "total_invalido",
  "precio_no_cuadra",
  "sin_confirmar",
  "ciudad_sin_municipio",
  "direccion_incompleta",
  "sin_telefono",
  "sede_especifica_pedida",
]);

function enTemporada(ahora = Date.now()) {
  return ahora >= DESDE && ahora < HASTA;
}

/**
 * @param {string} reply lo que se le va a mandar al cliente
 * @param {object|null} pedido el pedido guardado en ESTE turno
 * @param {{claves?: string[], mensajes?: object[], ahora?: number}} [ctx]
 *   claves: motivos por los que el pedido quedó en revisión
 *   mensajes: la conversación, para no repetir el aviso
 */
function conAvisoNavidad(reply, pedido, { claves = [], mensajes = [], ahora = Date.now() } = {}) {
  if (!reply || !pedido || !enTemporada(ahora)) return reply;
  // La IA a veces reemite un pedido viejo cuando el cliente dice "okey".
  if (pedido.duplicadoIgnorado && !pedido.confirmadoDespues && !pedido.correccionesSinAplicar) return reply;
  if (pedido.direccion_dudosa || claves.some((c) => PEDIDO_SIN_TERMINAR.has(c))) return reply;
  const yaSalio = (mensajes || []).some(
    (m) => m && m.role === "assistant" && RE_AVISO.test(String(m.content || ""))
  );
  if (yaSalio || RE_AVISO.test(reply)) return reply;
  return `${String(reply).trimEnd()}\n\n${AVISO}`;
}

module.exports = { conAvisoNavidad, enTemporada, AVISO };
