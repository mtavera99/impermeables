// ============================================================================
// 🎄 AVISO DE DEMORA POR NAVIDAD (pedido del dueño, 21-dic-2026)
//
// Al terminar un pedido, el bot le avisa al cliente que por las fechas la entrega
// puede demorar un poco más. Lo pone el CÓDIGO, no el modelo: sale siempre, igual,
// y no gasta tokens del guion.
//
// Sale del 21 de diciembre al 6 de enero (hora de Colombia) y se apaga solo: el dueño
// lo extendió el 31-dic, porque en los primeros días de enero sigue la demanda acumulada.
// Desde el 2 de enero cambia el texto: ya no habla de Navidad.
// Los radios tienen su propio aviso y plazo hasta el 4 de enero: ver abajo.
// ============================================================================
const DESDE = Date.parse("2026-12-21T00:00:00-05:00");
const ENERO = Date.parse("2027-01-02T00:00:00-05:00"); // desde aquí, el texto de comienzo de año
const HASTA = Date.parse("2027-01-07T00:00:00-05:00"); // el 6 de enero todavía sale

const AVISO =
  "🎄 Por estas fechas de Navidad y fin de año las transportadoras están con mucho movimiento, " +
  "así que la entrega puede demorar un poquito más de lo normal. " +
  "Ten un poquito de paciencia, que tu pedido te va a llegar 🙌";

const AVISO_ENERO =
  "📦 En estos primeros días de enero las transportadoras tienen mucha demanda acumulada, " +
  "así que la entrega puede demorar un poquito más de lo normal. " +
  "Ten un poquito de paciencia, que tu pedido te va a llegar 🙌";
const avisoDe = (ahora) => (ahora >= ENERO ? AVISO_ENERO : AVISO);

const RE_AVISO = /fechas de navidad|demanda acumulada/i;

// 📻 RADIOS (pedido del dueño, 23-dic-2026): se siguen vendiendo, pero las unidades
// llegan a comienzos de enero. El bot no puede decir "1 a 3 días hábiles": dice que
// lo más probable es que lleguen en enero, sin prometer un día. Se apaga solo.
const RADIOS_HASTA = Date.parse("2027-01-05T00:00:00-05:00");
const PLAZO_RADIOS = "lo más probable en enero";
const AVISO_RADIOS =
  "🎄 Por la alta demanda y lo congestionadas que están las transportadoras en estas fechas de Navidad y fin de año, " +
  "lo más probable es que tus radios te lleguen en enero. " +
  "Apenas salgan te mandamos la guía por acá. Si prefieres no esperar, me cuentas y lo revisamos 🙌";
const RE_AVISO_RADIOS = /radios te lleguen en enero/i;
// Solo el plazo, nunca la frase entera: en la misma frase puede ir el precio.
const RE_PLAZO =
  /(?:\b(?:en|entre|de|unos)\s+)?(?:\b(?:aproximadamente|unos|entre|de)\s+)?\b(?:1|uno)\s*(?:a|y|-|–)\s*(?:3|tres)\s+d[ií]as(?:\s+h[aá]biles)?(?:,?\s+(?:según|dependiendo de)\s+(?:la|tu) ciudad)?/gi;
const RE_DISPONIBLE =
  /\b(?:(?:sí|si),?\s+)?(?:hay|tenemos|contamos con)\s+(?:disponibilidad|disponibles|stock|existencias|unidades disponibles)(?:, así que te lo podemos despachar de una)?/gi;

function radiosDemorados(ahora = Date.now()) {
  return ahora >= DESDE && ahora < RADIOS_HASTA;
}

const esDeRadios = (pedido) => /radio_bf777s|bf-?777|baofeng/i.test(String((pedido && pedido.producto) || ""));

/** Cambia "1 a 3 días hábiles" por el plazo real de los radios. Solo radios sin guía. */
function conPlazoDeRadios(reply, productoId, { conGuia = false, ahora = Date.now() } = {}) {
  if (!reply || productoId !== "radio_bf777s" || conGuia || !radiosDemorados(ahora)) return reply;
  return String(reply)
    .replace(RE_PLAZO, PLAZO_RADIOS)
    .replace(RE_DISPONIBLE, (t) =>
      t[0] === t[0].toUpperCase() ? "Te los dejamos reservados" : "te los dejamos reservados"
    );
}

/** Los demás productos: el plazo normal, avisando que por las fechas puede tardar más. */
function conPlazoDeTemporada(reply, productoId, { ahora = Date.now() } = {}) {
  if (!reply || productoId === "radio_bf777s" || !enTemporada(ahora)) return reply;
  if (/(demorar|tardar|retras)/i.test(reply)) return reply;
  let dicho = false;
  return String(reply).replace(RE_PLAZO, (t) => {
    if (dicho) return t;
    dicho = true;
    return `${t} (por estas fechas puede demorar un poco más)`;
  });
}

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
  const radios = esDeRadios(pedido);
  if (!reply || !pedido || !(radios ? radiosDemorados(ahora) : enTemporada(ahora))) return reply;
  const re = radios ? RE_AVISO_RADIOS : RE_AVISO;
  // La IA a veces reemite un pedido viejo cuando el cliente dice "okey".
  if (pedido.duplicadoIgnorado && !pedido.confirmadoDespues && !pedido.correccionesSinAplicar) return reply;
  if (pedido.direccion_dudosa || claves.some((c) => PEDIDO_SIN_TERMINAR.has(c))) return reply;
  const yaSalio = (mensajes || []).some(
    (m) => m && m.role === "assistant" && re.test(String(m.content || ""))
  );
  if (yaSalio || re.test(reply)) return reply;
  return `${String(reply).trimEnd()}\n\n${radios ? AVISO_RADIOS : avisoDe(ahora)}`;
}

module.exports = { conAvisoNavidad, conPlazoDeRadios, conPlazoDeTemporada, enTemporada, radiosDemorados, AVISO, AVISO_ENERO, AVISO_RADIOS, PLAZO_RADIOS };
