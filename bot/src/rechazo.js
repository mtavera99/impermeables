// ============================================================================
// 🛑 CUÁNDO DEJAR DE ESCRIBIR — y cuándo NO confundirlo con una corrección
//
// DE DÓNDE SALE (26-sep). Se reportaron estas frases de clientes reales:
//
//   "Cuando decida comprarlo yo les escribo. Ahorita no"
//   "Cuando lo vaya a comprar les escribo. Por favor"
//   "Por Dios… Les he respondido varias veces"
//   "Ya les dije que no me interesa"
//
// 🔴 LO QUE LA REVISIÓN ENCONTRÓ EN LA DETECCIÓN QUE HABÍA:
//
//     /\b(no me escrib|no escrib|dejen? de escrib|no molest|ya no me interesa|
//        elimin[ae]me|no quiero)\b/i
//
//   1. DE ESAS CUATRO FRASES, SOLO UNA SE ACERCA. "Ya les dije que no me
//      interesa" no coincide, porque el patrón pide "ya no me interesa" pegado.
//      Las otras tres no tienen ninguna de esas palabras: el cliente pide que lo
//      dejen en paz sin usar el verbo "escribir" en negativo.
//
//   2. 🔴 Y PEOR: `no quiero` genera FALSOS POSITIVOS. "No quiero rojo, quiero
//      azul" marca al cliente como noMolestar y le corta el seguimiento a
//      alguien que está ELIGIENDO EL COLOR. Es decir: la detección apagaba
//      ventas en curso.
//
// 🔑 Por eso este módulo tiene DOS funciones, no una. Detectar el rechazo sin
// distinguirlo de una corrección es peor que no detectarlo: una cosa pierde un
// seguimiento, la otra pierde la venta.
// ============================================================================

const aplanar = (s) =>
  String(s == null ? "" : s)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

// ---------------------------------------------------------------------------
// LO QUE SÍ ES PEDIR QUE NO LE ESCRIBAN
//
// Cuatro familias, y cada una salió de una frase real:
// ---------------------------------------------------------------------------
// 🔴 20-dic, auditoría de 3.057 chats: de 19 frases reales de molestia el detector
// no reconocía NINGUNA ("No más mensajes por favor", "No jodan", "un mensaje más y
// reporto el número por spam"). 12 clientes tuvieron que repetir el no, hasta 5
// veces. Esto es lo que hace que bloqueen y reporten la línea.
const SENALES_DE_FASTIDIO = [
  /\bno (mas|mass|mande\w* mas|envie\w* mas) (mensaj|publicidad|propaganda|spam)/,
  /\bno me (vuelvan? a )?(mand|envi|pas)(e|es|en|ar|ando)? (mas|nada|mensaj|publicidad|propaganda|eso|esto)\b/,
  /\bno me (mand|envi)\w* mas\b|\bno (quiero|necesito) (mas )?(mensaj|publicidad|propaganda)/,
  /\bno (me )?(jod|fastid|fregu|friegu|insista|insistan)/,
  /\bdej\w* de (mandar|enviar|joder|fastidiar|fregar|insistir|llamar)/,
  /\b(reporto|reportar|reportare|denuncio|denunciar) (el |este |su |tu |al )?(numero|chat|contacto|whatsapp)|\bspam\b/,
  /\b(bloquearlos?|bloquearlas?|los? bloqueo|voy a bloquear|va a? ?tocar bloque\w*)\b/,
  /\bcans(on|ona|ones|onas)\b|\bmamones\b|\btanta insistencia\b|\bme insistan\b/,
  /\b(aburrid|cansad|mamad|jart|hart)(o|a|os|as) (con|de) (tant|sus|tus|los|el|ese|esos|este) ?\w* ?(insist|mensaj|spam|propaganda)?/,
  /\bhijos? ?de ?p\w*|\bhijue\w*|\bmalparid\w*|\bgonorrea\b/,
];

// "No gracias" no es un enojo, pero tampoco quiere tres recordatorios más: se le
// corta el SEGUIMIENTO (no las noticias de un pedido) hasta que vuelva a mostrar
// interés él mismo.
const SENALES_SUAVES = [
  /\bno,? (\w+,? ){0,2}gracias\b/,
  /\bno (estoy|estamos|me encuentro) (muy )?interesad/,
  /\bno me interesan?\b/,
  /\bya no,? gracias\b|\bya no (lo |los |la |las )?(quiero|necesit|neces|nesec)/,
  /\bya (lo |los |la |las )?(consegui|compre|compramos)\b/,
  /\bno (lo |los )?(voy|va|vamos) a (comprar|llevar|pedir)/,
];

// Vuelve a mostrar interés: se levanta el corte suave.
const SENALES_DE_COMPRA =
  /\?|\b(quiero|necesito|buscando|mandame|mandeme|enviame|enviame|envieme|cuanto|precio|me interesa|me llevo|lo llevo|talla|direccion|contra ?entrega|pagar|pago|3\d{9})\b/;

const SENALES_RECHAZO = [
  // 1. Pide explícitamente que no le escriban
  /\bno me (escrib|llam|contact|molest|insist)/,
  /\bno (me )?vuelvan? a (escrib|llam|contact)/,
  /\bdej(en|a|ame|enme) de (escrib|llam|molest|insist)/,
  /\bno (me )?molest/,
  //    "me dejan en paz" (pronombre antes del verbo) y "déjenme en paz"
  //    (pronombre pegado al verbo) son la misma petición. La segunda forma es la
  //    más común en imperativo y se estaba escapando.
  /\bme (dejan?|deje) (en paz|tranquil|quiet)/,
  /\bdej(enme|ame|eme|enos|anos|en|a|e) (en paz|tranquil|quiet)/,
  /\bborr(en|ame|enme)|elimin(en|ame|enme)/,
  /\bme quiero (salir|ir)\b|\bdarme de baja\b|\bunsubscribe\b/,

  // 2. "yo les escribo cuando" — la forma más común y la que no se detectaba.
  //    El cliente NO dice "no me escriban": dice que él va a tomar la iniciativa.
  /\b(cuando|si) (lo |la |le )?(decida|quiera|vaya a|pueda|necesite|me decida)[^.]{0,30}\b(les |le )?(escrib|aviso|contacto|busco|llamo)/,
  /\b(yo )?(les |le )?(escrib|aviso|contacto|busco|llamo)\b[^.]{0,20}\bcuando\b/,
  /\bahorita no\b|\bahora no\b(?!.*\bpero\b)/,

  // 3. Ya dijo que no le interesa. OJO: "no me interesa" suelto, no solo
  //    "ya no me interesa" — que era el único que se detectaba.
  /\bno me interesa\b/,
  /\bya (les |le )?dije que no\b/,
  /\bno (lo )?(voy a|pienso) (comprar|llevar)\b/,
  /\bya no (lo )?quiero\b/,

  // 4. Fastidio explícito por la insistencia
  /\b(les |le )?he (respondido|dicho|contestado) (varias|muchas|mil) veces\b/,
  /\bcuantas veces (les |le )?(tengo que|debo)\b/,
  /\bya (basta|es suficiente)\b|\bpor dios\b/,
];

// ---------------------------------------------------------------------------
// LO QUE PARECE RECHAZO Y NO LO ES
//
// 🔑 Estas frases llevan "no" pegado a algo del producto o del pedido. Son
// clientes que están COMPRANDO: eligiendo color, corrigiendo un dato, o diciendo
// que les falta algo. Marcarlos como noMolestar apaga una venta en curso.
// ---------------------------------------------------------------------------
const SENALES_CORRECCION = [
  // Elige entre opciones: "no quiero rojo, quiero azul"
  /\bno (quiero|me gusta|es)\b[^.]{0,25}\b(rojo|roja|azul|verde|negro|negra|blanco|blanca|morado|morada)\b/,
  /\bno\b[^.]{0,15}\b(esa|ese|esta|este) (talla|color|franja)\b/,
  // Le falta un dato, que es lo contrario a no querer que le escriban
  /\bno (tengo|se|recuerdo|me acuerdo)\b[^.]{0,25}\b(direccion|nomenclatura|barrio|numero|celular|cedula)\b/,
  // No es la cantidad/producto que quería
  /\bno\b[^.]{0,12}\b(dos|2|combo|los dos)\b/,
  // Aclara una duda del producto
  /\bno (se moja|se mojan|se filtra|pesa|aprieta|sirve la talla)\b/,
  // Niega haber recibido algo (posventa, NO rechazo comercial)
  /\bno (me )?(ha )?(llegado|lleg[oó]|recibido)\b/,
];

/**
 * ¿Está corrigiendo o aclarando algo del pedido? Si sí, NO es rechazo.
 * Se evalúa primero y manda sobre la detección de rechazo.
 */
function esCorreccion(texto) {
  const t = aplanar(texto);
  return SENALES_CORRECCION.some((re) => re.test(t));
}

/**
 * ¿Pidió que dejen de contactarlo?
 *
 * @returns {{rechaza:boolean, motivo:string|null, esCorreccion:boolean}}
 */
function evaluar(texto) {
  const t = aplanar(texto);
  if (!t) return { rechaza: false, motivo: null, esCorreccion: false };

  // ⚠️ El orden importa: una corrección gana sobre el rechazo. "No quiero rojo"
  // tiene un "no quiero" adentro, y antes eso bastaba para cortarle el
  // seguimiento a alguien que estaba eligiendo el color.
  if (esCorreccion(t)) {
    return { rechaza: false, motivo: null, esCorreccion: true };
  }

  for (const re of SENALES_DE_FASTIDIO) {
    if (re.test(t)) {
      return { rechaza: true, fastidio: true, motivo: re.source.slice(0, 48), esCorreccion: false };
    }
  }
  for (const re of SENALES_RECHAZO) {
    if (re.test(t)) {
      return { rechaza: true, motivo: re.source.slice(0, 48), esCorreccion: false };
    }
  }
  return { rechaza: false, motivo: null, esCorreccion: false };
}

/** "No gracias", "no estoy interesado": un no tranquilo, sin nada de compra al lado. */
function esNoSuave(texto) {
  const t = aplanar(texto);
  if (!t || t.length > 260 || esCorreccion(t)) return false;
  const re = SENALES_SUAVES.find((x) => x.test(t));
  if (!re) return false;
  // "No, gracias, en realidad estoy buscando los dos" sigue comprando.
  return !SENALES_DE_COMPRA.test(t.replace(re, " ").replace(/\b(no|ya no) (me interesan?|lo quiero|quiero|necesito)\b/g, " "));
}

// El propio bot ya se comprometió: "no te vuelvo a escribir", "ya no te molesto más".
const PROMESA_DEL_BOT =
  /\bno te (vuelvo a (escribir|molestar)|escribo mas|molesto mas|mando mas|envio mas|enviare mas|escribire mas|molestare mas)/;

/**
 * ¿Hay que dejar de mandarle mensajes AUTOMÁTICOS de venta? Se calcula sobre el
 * historial, así cubre también los chats de antes del arreglo.
 * @returns {string} el motivo, o "" si se le puede escribir
 */
function cortaSeguimiento(messages) {
  let motivo = "";
  for (const m of messages || []) {
    if (!m || !m.content) continue;
    const t = aplanar(m.content);
    if (m.role === "user") {
      if (evaluar(m.content).fastidio) return "pidió que no le escriban";
      if (esNoSuave(m.content)) motivo = "dijo que no, gracias";
      else if (motivo && SENALES_DE_COMPRA.test(t)) motivo = "";
    } else if (PROMESA_DEL_BOT.test(t)) {
      motivo = "el bot le prometió no escribirle más";
    }
  }
  return motivo;
}

/** Atajo booleano, para reemplazar la expresión que había en server.js. */
function esRechazo(texto) {
  return evaluar(texto).rechaza;
}

module.exports = { esNoSuave, cortaSeguimiento, SENALES_DE_FASTIDIO, evaluar, esRechazo, esCorreccion, SENALES_RECHAZO, SENALES_CORRECCION };
