// ============================================================================
// 🎯 TRES RESPUESTAS QUE EL MODELO DABA MAL (24-dic-2026, pedido del dueño)
//
//   1. "¿Qué intercomunicador hay?" → "solo manejamos el V10 2X" (dos veces en un
//      día). También está el Q58 Max, y es el que conecta 3 motos o más.
//   2. "Te lo despacho hoy mismo" un día sin despachos.
//   3. "¿Dónde están ubicados?" → "se me enredó la respuesta".
//
// Las pone el CÓDIGO, al final del turno: salen siempre igual y no gastan guion.
// ⛔ No tocan precios (salen del catálogo) ni la toma del pedido.
// ============================================================================
const catalogo = require("./catalogo");
const cotizacion = require("./cotizacion");
const { enFrases } = require("./promesas");

const plano = (s) =>
  String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f*_]/g, "").toLowerCase();
const pesos = (n) => "$" + Number(n).toLocaleString("es-CO");

// ── 1. LOS DOS MODELOS ──────────────────────────────────────────────────────
const V10 = "intercom_v10_2x";
const Q58 = "intercom_q58_max";
const combo = (id) => pesos(catalogo.de(id).precios[2]);

const losDosModelos = () =>
  "Tenemos dos modelos de intercomunicador 🏍️\n" +
  `• *V10 2X:* para hablar entre dos, piloto y acompañante o dos motos. El combo de 2 vale ${combo(V10)}.\n` +
  `• *Q58 Max:* conecta 3 motos o más en grupo, y trae pantalla y radio FM. El combo de 2 vale ${combo(Q58)}.\n` +
  "El envío va aparte según tu ciudad.";

const paraGrupos = () =>
  "Para comunicar 3 motos o más en grupo te sirve el *Q58 Max* 🏍️🏍️🏍️ El combo de 2 vale " +
  `${combo(Q58)} más el envío. El V10 2X es para hablar entre dos.`;

const RE_PREGUNTA_MODELOS = [
  /\b(?:que|cuales|cuantos|cuantas)\s+(?:otros?\s+|otras?\s+)?(?:modelos?|referencias?|clases?|tipos?|intercomunicador(?:es)?|intercom)\s+(?:de\s+\w+\s+)?(?:hay|tienen?|tienes|manejan?|manejas|venden?|vendes|ofrecen?)\b/,
  /\b(?:otros?|mas)\s+modelos?\b|\botras?\s+referencias?\b/,
  /\bsol(?:o|amente)\s+(?:tienen?|tienes|manejan?|manejas|venden?|vendes|hay|es)\s+(?:es[eao]s?|est[eao]s?)\b/,
];
const RE_PREGUNTA_GRUPO =
  /\bcuant[oa]s\s+(?:usuarios|dispositivos|equipos|aparatos|motos|personas|cascos)\b[^?]*\b(?:conect|comunic|habl|vincul|empare)|\bcuant[oa]s\s+se\s+(?:pueden\s+)?(?:conect|comunic|vincul|empare)|\b(?:conect|comunic|habl|vincul|empare)\w*[^?]{0,30}\bcuant[oa]s\b|\b(?:[3-9]|tres|cuatro|cinco|seis|siete|ocho)\s+(?:motos|motociclistas|pilotos)\b|\bvarias\s+motos\b|\ben\s+grupo\b/;
// "Solo manejamos el V10 2X", "es el único modelo que tenemos", "no tenemos otro modelo".
const RE_SOLO_UNO =
  /\b(?:solo|solamente|unicamente)\b[^.!?]{0,25}\b(?:manejamos|tenemos|vendemos|trabajamos|contamos|ofrecemos)\b[^.!?]{0,30}\b(?:v10|q58|(?:este|ese|un) modelo)|\bunico\s+(?:modelo|intercomunicador)\b|\bno\s+(?:manejamos|tenemos|vendemos)\s+(?:otros?|mas)\s+modelos?\b|\b(?:enfocad|especializad|concentrad|centrad)[oa]s\b[^.!?]{0,40}\b(?:v\s?10|q\s?58)|\bexclusivamente\b[^.!?]{0,30}\b(?:v\s?10|q\s?58)/;
const RE_LO_AVERIGUO = /averig|prefiero\s+confirm|te\s+lo\s+confirmo|dato\s+especifico/;

const armar = (frases) => frases.map((f) => f.cuerpo + f.cierre).join("").trim();

function conDosModelos(reply, userText, productoId, { yaCompro = false, ciudad = "" } = {}) {
  if (!reply || !catalogo.esIntercom(productoId) || cotizacion.pideConfirmacion(reply)) return reply;
  const u = plano(userText);
  const nombraLosDos = (t) => /v\s?10/i.test(t) && /q\s?58/i.test(t);
  const frases = enFrases(reply);
  const buenas = frases.filter((f) => {
    const t = plano(f.cuerpo);
    return !RE_SOLO_UNO.test(t) || nombraLosDos(t) || /\b(?:color|negro|garantia)\b/.test(t);
  });
  const negoElOtro = buenas.length < frases.length;
  const pideModelos = RE_PREGUNTA_MODELOS.some((re) => re.test(u));
  const pideGrupo = RE_PREGUNTA_GRUPO.test(u);

  if (negoElOtro || (pideModelos && !nombraLosDos(reply))) {
    // Lo que el modelo escribe alrededor suele contradecir el cuadro ("por ahora
    // manejamos el V10 2X"). Solo se conserva si el cliente preguntó algo más.
    const preguntoAlgoMas = /\b(?:precio|vale|cuesta|cuanto|total|envio|bateria|alcance|garantia|pago|pagar|foto|video)/.test(u);
    const resto = preguntoAlgoMas
      ? armar(buenas)
      : ciudad ? "¿Cuál te interesa?" : "¿Cuál te interesa y para qué ciudad sería? Así te doy el total exacto.";
    const camara = /\bcamara/.test(u) ? "\nNinguno de los dos trae cámara." : "";
    return `${losDosModelos()}${camara}${resto ? `\n\n${resto}` : ""}`;
  }
  if (pideGrupo && productoId === V10 && !yaCompro && !/q\s?58/i.test(reply)) {
    const resto = armar(frases.filter((f) => !RE_LO_AVERIGUO.test(plano(f.cuerpo))));
    return `${paraGrupos()}${resto ? `\n\n${resto}` : ""}`;
  }
  return reply;
}

// ── 2. DÍAS SIN DESPACHO ────────────────────────────────────────────────────
// Para agregar otra pausa, se suma un renglón. Se apaga sola al llegar `hasta`.
const PAUSAS = [
  { desde: "2026-12-24T00:00:00-05:00", hasta: "2026-12-26T00:00:00-05:00", sale: "el sábado 26 de diciembre", clave: /\b26\b/, fiesta: "la Navidad" },
  // El 2 de enero el despacho vuelve a la normalidad (el dueño, 24-dic).
  { desde: "2026-12-31T00:00:00-05:00", hasta: "2027-01-02T00:00:00-05:00", sale: "a partir del 2 de enero", clave: /\b2 de enero\b/, fiesta: "el Año Nuevo" },
];
const pausaDe = (ahora = Date.now()) =>
  PAUSAS.find((p) => ahora >= Date.parse(p.desde) && ahora < Date.parse(p.hasta)) || null;

const DIA = "(?:hoy(?: mismo)?(?! en d)|(?<!\\b(?:la|esta) )ma[ñn]ana(?: mismo)?)";
const ACCION =
  "(?:despach\\w*|sale[ns]?|salir|saldr[ií]an?|generar la gu[ií]a|" +
  "(?:te|se) (?:l[oa]s? )?(?:env[ií]\\w+|mand\\w+)|(?:l[oa]s? )(?:env[ií]\\w+|mand\\w+)|envi[aá]rtel[oa]s?|mand[aá]rtel[oa]s?)";
const RE_ACCION_DIA = new RegExp(`\\b(${ACCION})\\b([^.!?\\n]{0,45}?)\\b(${DIA})(?![\\wñáéíóú])`, "gi");
const RE_DIA_ACCION = new RegExp(`(^|[.!?¿¡,\\n]\\s*|\\by\\s+)(hoy(?: mismo)?)\\b([^.!?,\\n]{0,25}?)\\b(${ACCION})\\b`, "gim");
// "te lo despacho si confirmas hoy" y "te mando la foto hoy" no prometen un despacho.
// "Se despachan a diario" también es falso en estos días.
const RE_A_DIARIO = new RegExp(`\\b(${ACCION})\\b([^.!?\\n]{0,45}?)\\s+(?:a diario|diariamente|todos los d[ií]as(?: h[aá]biles)?|cada d[ií]a)(?![\\wñáéíóú])`, "gi");
const RE_OTRA_COSA = /\b(?:pag|ped|pid|compr|confirm|valor|fotos?|info|datos|total|video|comprobante|qr)/;
// "Te estaría llegando entre el viernes 25 y el sábado 26": una entrega imposible en la pausa.
const RE_ENTREGA = /\b(?:lleg|entreg)\w*|\brecib(?:es|is|iras|irias|iendolo)\b/;
const RE_DIA_NOMBRADO = /\bhoy\b|\bmanana\b|\b(?:jueves|viernes|sabado|domingo)\b|\b\d{1,2} de (?:dic|ene)/;
const RE_NIEGA = /\b(?:no|ni|tampoco|nunca)\b/;
const RE_PLAZO = /\b(?:1|uno)\s*(?:a|y|-|–)\s*(?:3|tres)\s+d[ií]as/i;
const RE_PREGUNTA_CUANDO =
  /\b(?:cuando|hoy|manana|que\s+dia)\b[^?]*\b(?:lleg|sal[ei]|envi|despach|mand|entreg)|\b(?:lleg|sal[ei]|envi|despach|mand|entreg)\w*[^?]*\b(?:cuando|hoy|manana|que\s+dia)\b|\bcuanto\s+(?:se\s+)?(?:demora|tarda)/;
const RE_RECOGE = /\brecog|\bpaso\s+por\b|\bir\s+por\b/;

function conDiaDeDespacho(reply, userText, productoId, { tieneGuia = false, pedido = null, mensajes = [], ahora = Date.now() } = {}) {
  const pausa = pausaDe(ahora);
  if (!reply || !pausa || tieneGuia) return reply;
  const radio = catalogo.esRadio(productoId);
  const sale = radio ? "apenas lleguen las unidades" : pausa.sale;
  let texto = enFrases(reply)
    .map(({ cuerpo, cierre }) => {
      const p = plano(cuerpo);
      if (RE_NIEGA.test(p)) return cuerpo + cierre;
      if (RE_ENTREGA.test(p) && RE_DIA_NOMBRADO.test(p) && !/\$|\?/.test(cuerpo + cierre) && !/\bbodega\b/.test(p))
        return radio
          ? "Lo más probable es que tus radios te lleguen en enero 📦"
          : `Los pedidos salen ${sale} y llegan entre 1 y 3 días hábiles después, según la ciudad 📦`;
      const c = cuerpo
        .replace(RE_ACCION_DIA, (t, accion, medio) =>
          RE_OTRA_COSA.test(plano(medio)) ? t : `${accion}${medio}${sale}`
        )
        .replace(RE_DIA_ACCION, (t, antes, dia, medio, accion) =>
          RE_OTRA_COSA.test(plano(medio))
            ? t
            : `${antes}${dia[0] === "H" ? sale[0].toUpperCase() + sale.slice(1) : sale}${medio}${accion}`
        );
      return (radio ? c : c.replace(RE_A_DIARIO, (t, accion, medio) => `${accion}${medio} ${sale}`)) + cierre;
    })
    .join("")
    .replace(/\bde el s[aá]bado/g, "del sábado")
    .replace(/\bde a partir del\b/g, "del");
  if (radio || cotizacion.pideConfirmacion(texto) || pausa.clave.test(texto)) return texto;

  const u = plano(userText);
  const recoge = RE_RECOGE.test(u) || RE_RECOGE.test(plano(pedido && pedido.direccion));
  const pregunta = RE_PREGUNTA_CUANDO.test(u);
  const yaSeDijo = (mensajes || []).slice(-8).some(
    (m) => m && m.role === "assistant" && pausa.clave.test(String(m.content || ""))
  );
  if (!recoge && (pregunta || ((pedido || RE_PLAZO.test(texto)) && !yaSeDijo)))
    texto = `${texto.trimEnd()}\n\n📦 Por ${pausa.fiesta}, los pedidos salen ${pausa.sale}.`;
  return texto;
}

// ── RECOGER EN BODEGA ───────────────────────────────────────────────────────
// 24-dic, el dueño: el que quiera ir, que lo coordine por WhatsApp con la persona
// de ese número. No se promete un horario ("abierto 24 horas") para no hacerle
// perder el viaje a nadie. Es un número del negocio, no de un cliente.
const WHATSAPP_BODEGA = (process.env.BODEGA_WHATSAPP ?? "304 663 0407").trim();
const COORDINA = WHATSAPP_BODEGA
  ? `Antes de ir, escríbenos por WhatsApp al ${WHATSAPP_BODEGA} para coordinar la hora.`
  : "Antes de ir, coordina la hora con nosotros.";
const RE_HORARIO_FIJO = /\b24\s*(?:horas|\/\s*7)\b|\bavis\w*\s+(?:\w+\s+){0,5}antes\s+de\s+(?:salir|venir|ir)\b/;
const RE_QUIERE_IR =
  /\brecog(?:er|erlo|erla|erlos|erlas|o)\b|\b(?:puedo|podemos|podria|quiero|voy a|vamos a|para)\s+(?:pasar|ir|acercarme)\b|\bpaso\s+(?:por|a)\b/;
const RE_OFICINA = /interrap|oficina|servientrega|coordinadora|\benvia\b|\btcc\b/;

function conRecogidaCoordinada(reply, userText, { pedido = null } = {}) {
  if (!reply || cotizacion.pideConfirmacion(reply)) return reply;
  const hablaDeBodega = /bodega|madelena|62 ?bis/.test(plano(reply));
  const frases = enFrases(reply);
  const buenas = frases.filter((f) => {
    const t = plano(f.cuerpo);
    return !RE_HORARIO_FIJO.test(t) || /whatsapp|guia|pago|bateria/.test(t);
  });
  const dioHorario = hablaDeBodega && buenas.length < frases.length;
  const u = plano(userText);
  const quiereIr = hablaDeBodega && RE_QUIERE_IR.test(u) && !RE_OFICINA.test(u);
  const pedidoEnBodega = /recoge en bodega/.test(plano(pedido && pedido.direccion));
  if (!dioHorario && !quiereIr && !pedidoEnBodega) return reply;
  const texto = dioHorario ? armar(buenas) : reply;
  return texto.includes(COORDINA) ? texto : `${texto.trimEnd()}\n\n📲 ${COORDINA}`;
}

// ── 3. DÓNDE ESTAMOS ────────────────────────────────────────────────────────
// ⚠️ "¿Dónde está mi pedido?" y "¿dónde queda la oficina?" NO son esto.
const RE_DONDE_ESTAN = [
  /\b(?:donde|en que (?:ciudad|parte|lugar))\s+(?:es que\s+)?(?:estan|se encuentran|quedan|son)\s*(?:ustedes\s*)?(?:ubicad[oa]s|localizad[oa]s)?\s*(?:ustedes\s*)?(?:$|[?.,!\n]|(?:y|para|en)\b)/,
  /\bde\s+(?:donde|que (?:ciudad|parte))\s+(?:son|despachan|envian|mandan)\b/,
  /\b(?:tienda|local|punto|almacen)\s+fisic[oa]\b/,
  /\b(?:direccion|ubicacion)\s+de\s+(?:ustedes|la bodega|la tienda|el local|su (?:bodega|tienda|local))\b/,
];
const RE_YA_DICE_DONDE = /madelena|62 ?bis|estamos (?:ubicados )?en bogot|bodega (?:esta|queda) en|nuestra bodega/;
const RE_ENREDO = /se me enredo la respuesta/;

function conUbicacion(reply, userText, productoId) {
  const u = plano(userText);
  const r = plano(reply);
  // "¿Puedo pasar a recogerlo mañana?" también se enredaba.
  const quiereIr = RE_ENREDO.test(r) && RE_QUIERE_IR.test(u) && !RE_OFICINA.test(u);
  if (!reply || !(quiereIr || RE_DONDE_ESTAN.some((re) => re.test(u)))) return reply;
  if (RE_YA_DICE_DONDE.test(r) || cotizacion.pideConfirmacion(reply)) return reply;
  // Mismas variables que el guion (prompt.js): vacía = se mudaron, no se inventa.
  const direccion = (process.env.BODEGA_DIRECCION ?? "Calle 62bis #67-12 Sur, barrio Madelena").trim();
  const ciudad = (process.env.BODEGA_CIUDAD ?? "Bogotá").trim();
  if (!direccion) return reply;
  const donde =
    `Estamos en ${ciudad}: despachamos desde nuestra bodega (${direccion}) a toda Colombia y pagas al recibir 📦` +
    (!productoId || productoId === "impermeable" ? ` Si prefieres recogerlo allá, no pagas envío 🙌 ${COORDINA}` : "");
  return RE_ENREDO.test(r) ? `${donde}\n\n¿Te ayudo a dejar listo tu pedido?` : `${donde}\n\n${reply}`;
}

module.exports = { conRecogidaCoordinada, COORDINA, conDosModelos, conDiaDeDespacho, conUbicacion, pausaDe, losDosModelos, paraGrupos };
