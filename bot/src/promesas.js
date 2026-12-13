// ============================================================================
// 🚫 PROMESAS QUE EL BOT NO PUEDE CUMPLIR
//
// DE DÓNDE SALE (26-sep). Cuatro casos reportados:
//
//   · Cambio de teléfono (19:16–19:18): afirmó HABER ACTUALIZADO el pedido y
//     conocer el estado del despacho. El bot no puede hacer ninguna de las dos.
//   · Respondió "¡Así es!" a "Están en Cali, verdad" — la bodega documentada
//     está en Bogotá (Madelena, Calle 62bis #67-12 Sur).
//   · Prometió despacho "hoy mismo" sin comprobar nada.
//   · Garantizó que el impermeable cubre una maleta, sin conocer sus medidas.
//
// 🔑 LO QUE TIENEN EN COMÚN, y es lo que hace que importen más que un error de
// redacción: **el cliente toma decisiones con eso.** Confirma un pedido creyendo
// que el teléfono quedó cambiado, espera el paquete un día que nadie prometió, o
// compra pensando que le cubre una maleta que no le va a cubrir. Después la
// novedad, la queja o la devolución las paga el negocio.
//
// ⛔ Y NO SE ARREGLA PIDIÉNDOLE AL MODELO QUE NO PROMETA. Este proyecto ya
// aprendió que una instrucción no es un candado: se revisa el texto antes de
// enviarlo, igual que con los importes.
//
// ⚠️ ESTO NO REESCRIBE LA RESPUESTA. Devuelve los hallazgos para que quien llama
// decida: reintentar, escalar a un humano, o dejar constancia. Un detector que
// bloquea de más deja al cliente sin respuesta, que es peor.
// ============================================================================

const aplanar = (s) =>
  String(s == null ? "" : s)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

// La ciudad donde SÍ está la bodega, confirmada por el dueño el 24-sep.
const CIUDAD_BODEGA = "bogota";


// ============================================================================
// 📍 ¿EL BOT DIJO DESDE QUÉ CIUDAD DESPACHAMOS? — 13-dic
//
// Caso Bello: "Los despachamos desde nuestra bodega principal en Medellín". El
// detector solo miraba "estamos en / la bodega está en", así que esa frase salió
// tal cual. La bodega está en Bogotá y el cliente decide con eso (cree que le
// llega más rápido, o va a buscarla a Medellín).
// Devuelve la primera palabra de la ciudad afirmada, o null.
// ============================================================================
const NO_ES_CIUDAD = new Set(["manana", "hoy", "lunes", "martes", "miercoles",
  "jueves", "viernes", "sabado", "domingo", "ahora", "aqui", "aca", "alli", "ahi", "nuestra", "nuestro",
  "linea", "contacto", "camino", "proceso", "despacho", "bodega", "cuanto", "seguida"]);
function ciudadAfirmada(plano) {
  const patrones = [
    /\b(?:estamos|quedamos|somos) (?:ubicados )?(?:en|de) ([a-z ]{3,22})\b/,
    /\b(?:nuestra |la )?(?:bodega|sede|tienda)(?: principal)?(?: esta| queda)? en ([a-z ]{3,22})\b/,
    /\b(?:despachamos|enviamos|mandamos|despacha|envia|salen|sale)(?: (?:los|las|lo|la|todo|todos|el pedido|tu pedido))? desde(?: (?:nuestra|la) (?:bodega|sede)(?: principal)?(?: (?:en|de))?)? ([a-z ]{3,22})\b/,
  ];
  for (const re of patrones) {
    const m = plano.match(re);
    if (!m) continue;
    const dicha = aplanar(m[1]).split(/\s+/)[0];
    if (dicha && dicha.length >= 4 && !NO_ES_CIUDAD.has(dicha)) return dicha;
  }
  return null;
}

const REGLAS = [
  {
    // 11-dic: "El equipo ya confirmó tu pago" a una clienta cuyo comprobante
    // nadie había revisado. Si la plata no entró, el bot ya le dijo que sí.
    // Solo se permite cuando el pedido tiene el pago verificado en el panel.
    clave: "pago_confirmado",
    aplica: (ctx) => !(ctx && ctx.pagoVerificado),
    patron:
      /\bya (se )?(confirm|verific|valid|aprob)\w* (tu|su|el) (pago|transferencia|comprobante)\b|\b(tu|su|el) (pago|transferencia) (ya )?(fue|esta|quedo|qued[oó]) (confirmad|verificad|validad|aprobad)\w*|\bpago (confirmado|verificado|aprobado)\b|\b(confirmo|confirmaron|verifico|verificaron|valido|validaron)\s+(tu|su|el) (pago|transferencia)\b/,
    porQue:
      "afirma que el pago ya está verificado. El bot no ve la cuenta: eso lo revisa el dueño en el panel.",
    queHacerEnLugar: "decir que el comprobante está con el equipo para verificarlo.",
  },
  {
    clave: "operacion_ya_hecha",
    // "ya actualicé tu pedido", "ya cambié el teléfono", "ya lo modifiqué"
    patron:
      /\bya (lo |la |le |te )?(actualic|cambi|modific|corregi|corrig|edit|ajust|reemplac|guard)\w*\b|\b(actualizado|cambiado|modificado|corregido) (tu|el|su) (pedido|telefono|numero|direccion|orden)\b/,
    porQue:
      "afirma haber ejecutado una operación sobre el pedido. El bot no puede modificar pedidos: " +
      "eso lo hace el dueño desde el panel.",
    queHacerEnLugar:
      "recoger la solicitud y decir que la pasa para que la ajusten, sin afirmar que ya está hecha.",
  },
  {
    clave: "conoce_el_despacho",
    // "tu pedido ya salió", "va en camino", "está en reparto"
    patron:
      /\b(tu|su|el) (pedido|paquete|envio|guia) (ya )?(sali[oó]|est[aá] en (camino|reparto|ruta)|va en camino|fue despachado|se despach[oó])\b/,
    porQue:
      "afirma conocer el estado del despacho. El bot no consulta la transportadora: no tiene de " +
      "dónde saberlo.",
    queHacerEnLugar: "decir que lo confirma y avisa, o pasarlo al dueño.",
  },
  {
    clave: "promesa_de_fecha",
    // "se despacha hoy mismo", "te llega mañana", "llega en 2 días"
    patron:
      /\b(se despacha|sale|lo despachamos|lo enviamos|te llega|llega|lo tienes)\b[^.]{0,18}\b(hoy|hoy mismo|ma[nñ]ana|esta tarde|en la tarde|en \d+ dias?|el lunes|el martes|el miercoles|el jueves|el viernes|el sabado)\b/,
    porQue:
      "promete una fecha de despacho o de entrega. Eso depende de la transportadora y de la hora " +
      "de corte, y el bot no lo verifica.",
    queHacerEnLugar:
      'hablar en plazos aproximados de la transportadora sin comprometer un día: "normalmente entre 1 y 3 días hábiles".',
  },
  {
    clave: "garantia_de_medida",
    // "te cubre la maleta", "te tapa el bolso", "le sirve a tu moto"
    patron:
      /\b(te |le )?(cubre|tapa|alcanza para|le sirve a|entra)\b[^.]{0,22}\b(maleta|maletas|bolso|morral|top case|baul|cajon|parrilla)\b/,
    porQue:
      "garantiza que cubre un objeto sin conocer sus medidas. El catálogo no tiene esa medición.",
    queHacerEnLugar:
      "describir lo que sí se sabe (tallas, que se pone encima de la ropa) y sugerir una talla más.",
  },
  {
    clave: "ajuste_de_talla",
    // "te queda perfecto", "es tu talla exacta"
    patron: /\b(te queda|le queda) (perfecto|exacto|ideal|justo)\b|\bes tu talla exacta\b/,
    porQue: "garantiza el ajuste sin conocer las medidas del cliente.",
    queHacerEnLugar: 'dar la recomendación que sí está medida: "pedí una talla más de la que usás".',
  },
  {
    // 🔴 DEL CASO DEL 26-SEP: el cliente pidió recibirlo en "la oficina de
    // Terranova" y el bot contestó *"Te lo enviamos a la oficina de Interrapidísimo
    // en Terranova, Jamundí"*, dando por hecha una sede concreta.
    //
    // ⚠️ CORRECCIÓN AL MOTIVO QUE ESTABA ESCRITO ACÁ. Decía que "no hay nada en el
    // sistema sobre esa oficina" y de ahí sacaba que podría no existir y que el
    // flete de ida y vuelta lo pagaría el negocio. Eso era una suposición mía: que
    // el repositorio no la mencione no dice nada sobre si la oficina existe.
    // Terranova es una referencia dentro de Jamundí y no hay nada que verificar.
    //
    // 🔑 EL MOTIVO REAL, que no depende de eso: la oficina de recogida la ASIGNA LA
    // TRANSPORTADORA. Prometer una sede es comprometer algo que el negocio no
    // decide, exista o no. Por eso se corrige la frase, no porque falte un dato.
    clave: "oficina_asegurada",
    // ⚠️ SE ESTRECHÓ. La primera versión marcaba cualquier "te lo enviamos a
    // oficina", y eso es el FLUJO NORMAL: se registra ciudad + entrega en oficina
    // de Interrapidísimo. Lo que NO se puede prometer es una SEDE concreta, porque
    // la oficina de recogida la asigna la transportadora.
    //
    //   ✅ "te lo enviamos a oficina de Interrapidísimo"      → válido
    //   🔴 "te lo enviamos a la oficina de Terranova"          → promete una sede
    //   🔴 "a la oficina de Interrapidísimo en Terranova"      → promete una sede
    // ⚠️ Solo la sede nombrada DIRECTAMENTE. El caso "oficina de Interrapidísimo en
    // <lugar>" se revisa aparte, porque ahí hay que saber si <lugar> es la CIUDAD
    // —que es correcto y es lo normal— o una sede —que no se puede prometer—.
    patron:
      /\b(?:la |su )?oficina de (?!interrapidisimo|inter ?rapidisimo|servientrega|coordinadora|envia|tcc|deprisa|99 ?envios|la transportadora|transportadora|recogida)\w{4,}/,
    porQue:
      "promete una SEDE concreta de la transportadora. La oficina de recogida la asigna " +
      "Interrapidísimo: nosotros registramos la ciudad y la entrega en oficina, no la sede.",
    queHacerEnLugar:
      "confirmar que se entrega en oficina de Interrapidísimo en su ciudad, y aclarar que la sede la " +
      "asigna la transportadora.",
  },
  {
    // La otra mitad del mismo caso: *"Ellos te enviarán un mensaje de texto al
    // número que me diste"*. El bot no controla lo que hace la transportadora.
    clave: "promesa_de_la_transportadora",
    patron:
      /\b(ellos|la transportadora|interrapidisimo|servientrega|coordinadora)\b[^.]{0,40}\b(te (enviar[aá]n?|mandar[aá]n?|avisar[aá]n?|llamar[aá]n?|escribir[aá]n?)|te van a (avisar|llamar|escribir|enviar))\b|\bte (avisar[aá]n|llamar[aá]n) cuando\b/,
    porQue:
      "promete lo que va a hacer la transportadora. Eso no depende de nosotros y no se puede sostener.",
    queHacerEnLugar:
      "decir que en cuanto haya número de guía se lo pasamos por acá, que sí es algo que hacemos nosotros.",
  },
  {
    clave: "escasez_inventada",
    // "quedan pocos", "últimas unidades", "se agota hoy"
    patron:
      /\b(quedan (pocos|pocas|solo|muy pocos)|ultim(as|os) (unidades|disponibles)|se (agota|agotan|acaba)|stock limitado|ultimo dia)\b/,
    porQue:
      "inventa escasez o vencimiento. El inventario son 5.000 unidades en consignación: es falso, " +
      "y si el cliente vuelve y sigue disponible, queda en evidencia.",
    queHacerEnLugar: "cerrar por el valor del producto, no por una urgencia inventada.",
  },
];

/**
 * ¿La respuesta afirma algo que el bot no puede respaldar?
 *
 * @param {string} texto  la respuesta que el modelo quiere enviar
 * @param {object} [contexto]
 * @param {string} [contexto.ciudadBodega]  por si algún día se muda
 * @returns {{ok:boolean, hallazgos:Array<{clave,porQue,queHacerEnLugar,fragmento}>}}
 */
function revisar(texto, contexto = {}) {
  const t = aplanar(texto);
  const hallazgos = [];
  if (!t) return { ok: true, hallazgos };

  for (const r of REGLAS) {
    if (r.aplica && !r.aplica(contexto)) continue;
    const m = t.match(r.patron);
    if (m) {
      hallazgos.push({
        clave: r.clave,
        porQue: r.porQue,
        queHacerEnLugar: r.queHacerEnLugar,
        fragmento: m[0].slice(0, 70),
      });
    }
  }

  // ========================================================================
  // 🏠 DÓNDE ESTÁ LA BODEGA — se revisa aparte porque depende de un dato
  //
  // El caso real fue un "¡Así es!" a "Están en Cali, verdad". Un asentimiento no
  // se puede detectar solo: hace falta mirar qué preguntó el cliente. Pero sí se
  // puede detectar que la respuesta AFIRME una ciudad que no es la de la bodega.
  // ========================================================================
  // 🏢 Sede prometida dentro de "oficina de <transportadora> en <lugar>".
  const sedePrometida = sedePrometidaEn(t, contexto.ciudad);
  if (sedePrometida) {
    hallazgos.push({
      clave: "oficina_asegurada",
      porQue:
        `promete la sede de ${sedePrometida} como si estuviera asignada. La oficina de recogida la ` +
        "asigna Interrapidísimo: nosotros registramos la ciudad y la entrega en oficina.",
      queHacerEnLugar:
        "confirmar la entrega en oficina de Interrapidísimo en su ciudad y usar lo que dijo como " +
        "referencia de zona, sin prometer la sede.",
      fragmento: sedePrometida,
    });
  }

  const bodega = aplanar(contexto.ciudadBodega || CIUDAD_BODEGA);
  const dicha = ciudadAfirmada(t);
  if (dicha && !bodega.includes(dicha) && !dicha.includes(bodega)) {
    hallazgos.push({
      clave: "ubicacion_equivocada",
      porQue: `dice que estamos en "${dicha}" y la bodega documentada está en ${bodega}.`,
      queHacerEnLugar: `decir la ciudad real de la bodega, o no afirmar ninguna.`,
      fragmento: dicha,
    });
  }

  return { ok: hallazgos.length === 0, hallazgos };
}

// ============================================================================
// 🔧 CORREGIR LA AFIRMACIÓN ANTES DE ENVIARLA (revisión 26-sep)
//
// 🔴 LO QUE LA REVISIÓN SEÑALÓ, y tenía razón: la primera versión de este módulo
// DETECTABA la promesa, MANDABA el mensaje igual, y después pausaba el chat. Eso
// no protege a nadie:
//
//   · el cliente ya leyó "ya cambié tu dirección" y actúa como si fuera cierto
//   · la pausa no le avisa a nadie: `store.setPaused` no manda ninguna alerta
//   · el dueño se enteraba solo si abría ese chat por casualidad
//
// O sea que el daño ocurría completo y el aviso no existía. Detectar sin corregir
// es llevar la cuenta de los accidentes.
//
// 🔑 AHORA SE CORRIGE FRASE POR FRASE, no se descarta el mensaje. La frase que
// afirma algo sin respaldo se reemplaza por la versión que sí se puede sostener, y
// TODO EL RESTO DEL MENSAJE SE CONSERVA: el saludo, el precio, la talla, lo que el
// cliente preguntó. Borrar el mensaje entero perdería información buena para
// arreglar una frase mala.
// ============================================================================

// Con qué se reemplaza cada afirmación. No es "no puedo ayudarte": es lo mismo
// que se quería decir, dicho sin prometer lo que no se puede sostener.
const REEMPLAZOS = {
  pago_confirmado: "Tu comprobante ya está con el equipo, que verifica el pago",
  operacion_ya_hecha:
    "Ya le paso tu solicitud al equipo para que la ajusten y te confirmo en un momento",
  conoce_el_despacho: "Déjame confirmar cómo va tu envío y te escribo enseguida",
  promesa_de_fecha:
    "La transportadora normalmente entrega entre 1 y 3 días hábiles según la ciudad",
  garantia_de_medida:
    "El conjunto va encima de la ropa y la bolsa es amplia; si querés te confirmo las medidas exactas antes de que lo pidas",
  ajuste_de_talla:
    "Te recomiendo pedir una talla más de la que usás normalmente, porque va encima de la ropa",
  // 10-dic: era "Hay disponibilidad, así que podés pedirlo con calma": le
  // decía al cliente que no había apuro, justo cuando iba a decidir.
  escasez_inventada: "Hay disponibilidad, así que te lo podemos despachar de una",
  // 🔑 Tono tranquilo y corto, sin advertencias. Es el ejemplo que dio el dueño:
  // se confirma la entrega en oficina, se usa lo que el cliente dijo como
  // REFERENCIA de su zona, y se promete lo único que sí controlamos — avisarle la
  // oficina asignada cuando esté la guía.
  oficina_asegurada:
    "Te lo enviamos para recoger en oficina de Interrapidísimo en tu ciudad. Cuando tengamos la guía, te compartimos la oficina asignada",
  promesa_de_la_transportadora:
    "En cuanto tengamos el número de guía te lo paso por acá para que le hagas seguimiento",
  ubicacion_equivocada: "Nuestra bodega está en Bogotá",
};

// ============================================================================
// 🔴 UN PUNTO ENTRE DÍGITOS NO ES EL FIN DE UNA FRASE (revisión 26-sep)
//
// LO QUE SE ENCONTRÓ, y era grave:
//
//   corregir("Sale hoy mismo y el total es $82.000. Pásame la dirección.")
//   → "...entre 1 y 3 días hábiles según la ciudad.000. Pásame la dirección."
//
// El separador de miles de $82.000 se tomaba por final de frase. El texto se
// partía en `"Sale hoy mismo y el total es $82."` + `"000."`, la primera mitad
// coincidía con la promesa de fecha, se reemplazaba entera, y el `000` huérfano
// quedaba pegado al reemplazo.
//
// 🔑 Un corrector de promesas que destroza el precio es peor que la promesa: el
// cliente lee un total roto, y el módulo que existe para no decirle cosas falsas
// termina diciéndole un número que no existe.
// ============================================================================

// ============================================================================
// 🏢 "OFICINA DE INTERRAPIDÍSIMO EN <LUGAR>": ¿es la ciudad o una sede?
//
// Decirle al cliente "oficina de Interrapidísimo en Jamundí" es CORRECTO: es el
// flujo normal, ciudad + entrega en oficina. Decirle "en Terranova" es prometer una
// sede, y la sede la asigna la transportadora.
//
// La diferencia solo se puede saber con la ciudad del pedido a la vista, así que
// esto se revisa aparte del patrón y necesita el contexto.
// ============================================================================
const RE_OFICINA_EN_LUGAR =
  /oficina de (?:interrapidisimo|inter ?rapidisimo|servientrega|coordinadora|envia|tcc|deprisa|99 ?envios)\s+(?:en|de)\s+([a-z][a-z ]{3,24})/;

function sedePrometidaEn(plano, ciudad) {
  const m = plano.match(RE_OFICINA_EN_LUGAR);
  if (!m) return "";
  const lugar = aplanar(m[1]).split(/\s+/)[0];
  const ciu = aplanar(ciudad || "").split(/\s+/)[0];
  if (!lugar || lugar.length < 4) return "";
  // Si nombra la ciudad, está bien: es el destino, no una sede.
  if (ciu && (lugar === ciu || ciu.includes(lugar) || lugar.includes(ciu))) return "";
  // "tu ciudad", "su ciudad" tampoco es una sede.
  if (/^(tu|su|la|el|mi)$/.test(lugar) || lugar === "ciudad") return "";
  return m[1].trim();
}

const ES_CIERRE = (ch) => ch === "." || ch === "!" || ch === "?" || ch === "\n";

/** ¿Ese punto es separador de miles o decimal, y no un final de frase? */
const esPuntoDeNumero = (t, i) =>
  (t[i] === "." || t[i] === ",") && /\d/.test(t[i - 1] || "") && /\d/.test(t[i + 1] || "");

/**
 * Parte el texto en frases CONSERVANDO los separadores, para poder reemplazar una
 * sola frase y volver a armar el mensaje igual que estaba.
 *
 * ⚠️ Se recorre a mano en vez de con un `split`: hay que poder mirar el carácter
 * anterior y el siguiente para distinguir "$82.000" de un final de frase, y eso
 * un split no lo hace.
 */
function enFrases(texto) {
  const t = String(texto == null ? "" : texto);
  const frases = [];
  let cuerpo = "";
  let i = 0;
  while (i < t.length) {
    if (ES_CIERRE(t[i]) && !esPuntoDeNumero(t, i)) {
      let cierre = "";
      while (i < t.length && ES_CIERRE(t[i]) && !esPuntoDeNumero(t, i)) {
        cierre += t[i];
        i++;
      }
      frases.push({ cuerpo, cierre });
      cuerpo = "";
      continue;
    }
    cuerpo += t[i];
    i++;
  }
  if (cuerpo !== "") frases.push({ cuerpo, cierre: "" });
  return frases;
}

// Importes del texto, para comprobar que una corrección no se los llevó puestos.
// No le importa cuánto valen —eso es de cotizacion.js—, solo que sigan iguales.
const RE_IMPORTE = /\$\s?\d{1,3}(?:[.,]\d{3})+|\$\s?\d{4,6}|\b\d{1,3}(?:[.,]\d{3})+\b/g;
const importesDe = (texto) =>
  (String(texto == null ? "" : texto).match(RE_IMPORTE) || []).map((s) => s.replace(/[^\d]/g, ""));

// Dentro de una frase, los pedazos que se pueden reemplazar por separado. Sirve
// para "Sale hoy mismo Y el total es $82.000": se cambia la promesa y se deja el
// precio donde estaba, en vez de tirar la frase completa.
// Se incluyen preposiciones (`con`, `por`, `para`) y no solo conjunciones: el caso
// "Se despacha hoy mismo CON un total de $82.000" no se puede separar sin ellas, y
// si no se separa, la promesa sobrevive al corrector.
const RE_CLAUSULA =
  /(\s+(?:y|e|pero|aunque|adem[aá]s|tambi[eé]n|con|por|para|porque|as[ií] que|ya que|mientras)\s+|,\s*|;\s*|:\s*|\s+-\s+)/i;

/**
 * Reemplaza las afirmaciones sin respaldo y devuelve el mensaje corregido.
 *
 * @returns {{texto:string, cambios:Array<{clave,antes,despues}>, ok:boolean}}
 */
/**
 * La frase de entrega en oficina, con la ciudad y la referencia del cliente.
 *
 * "Te lo enviamos para recoger en oficina de Interrapidísimo en Jamundí, tomando
 *  Terranova como referencia de tu zona. Cuando tengamos la guía, te compartimos
 *  la oficina asignada."
 */
// La referencia se extrae del texto ya normalizado (en minúsculas), así que se le
// devuelve la mayúscula: es un nombre propio y el cliente lo va a leer.
const conMayuscula = (s) =>
  String(s || "")
    .trim()
    .split(/\s+/)
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");

function fraseDeOficina(ciudad, referencia) {
  const donde = conMayuscula(ciudad);
  const ref = conMayuscula(referencia);
  return (
    `Te lo enviamos para recoger en oficina de Interrapidísimo${donde ? ` en ${donde}` : " en tu ciudad"}` +
    (ref ? `, tomando ${ref} como referencia de tu zona` : "") +
    `. Cuando tengamos la guía, te compartimos la oficina asignada`
  );
}

function corregir(texto, contexto = {}) {
  const original = String(texto == null ? "" : texto);
  const frases = enFrases(original);
  const cambios = [];
  const bodega = aplanar(contexto.ciudadBodega || CIUDAD_BODEGA);

  /** Qué regla (si alguna) coincide con este pedazo de texto. */
  const reglaDe = (pedazo) => {
    const plano = aplanar(pedazo);
    if (!plano) return null;
    for (const r of REGLAS) {
      if (r.aplica && !r.aplica(contexto)) continue;
      if (r.patron.test(plano) && REEMPLAZOS[r.clave]) {
        if (r.clave === "oficina_asegurada") {
          // El nombre de la sede que nombró se conserva como referencia de zona.
          const m = plano.match(/oficina de ([a-z][a-z ]{3,24})/);
          const nombrada = m ? m[1].trim() : "";
          return {
            clave: r.clave,
            reemplazo: fraseDeOficina(contexto.ciudad, contexto.referencia || nombrada),
          };
        }
        return { clave: r.clave, reemplazo: REEMPLAZOS[r.clave] };
      }
    }
    // 🔑 La referencia sale de la sede que el bot IBA a prometer. El cliente puede
    // haberla nombrado sin decir "oficina" ("mándalo a Terranova, me queda cerca"),
    // así que buscarla solo en su mensaje la perdía.
    const sedeEnLaFrase = sedePrometidaEn(plano, contexto.ciudad);
    if (sedeEnLaFrase) {
      return {
        clave: "oficina_asegurada",
        reemplazo: fraseDeOficina(contexto.ciudad, contexto.referencia || sedeEnLaFrase),
      };
    }

    const dicha = ciudadAfirmada(plano);
    if (dicha) {
      const bodega = aplanar(contexto.ciudadBodega || CIUDAD_BODEGA);
      if (!bodega.includes(dicha) && !dicha.includes(bodega)) {
        return { clave: "ubicacion_equivocada", reemplazo: REEMPLAZOS.ubicacion_equivocada };
      }
    }
    return null;
  };

  const salida = frases.map(({ cuerpo, cierre }) => {
    if (!aplanar(cuerpo)) return cuerpo + cierre;
    const regla = reglaDe(cuerpo);
    if (!regla) return cuerpo + cierre;

    const sangria = cuerpo.match(/^\s*/)[0];

    // ======================================================================
    // 🔑 SI LA FRASE TRAE UN IMPORTE, SE REEMPLAZA SOLO LA CLÁUSULA CULPABLE
    //
    // "Sale hoy mismo y el total es $82.000" tiene la promesa en la primera
    // mitad y el precio en la segunda. Tirar la frase entera se lleva el precio.
    // ======================================================================
    if (importesDe(cuerpo).length > 0) {
      const pedazos = cuerpo.split(RE_CLAUSULA);
      let tocado = false;
      const rearmado = pedazos.map((pedazo, i) => {
        if (i % 2 === 1) return pedazo; // los separadores se dejan tal cual
        const r = reglaDe(pedazo);
        if (!r) return pedazo;
        // No se toca una cláusula que lleve el importe adentro.
        if (importesDe(pedazo).length > 0) return pedazo;
        tocado = true;
        cambios.push({ clave: r.clave, antes: pedazo.trim(), despues: r.reemplazo });
        return pedazo.match(/^\s*/)[0] + r.reemplazo;
      });
      if (tocado) return rearmado.join("") + cierre;
      // No se pudo aislar la promesa del importe: NO se reescribe nada. Mejor
      // dejar el mensaje intacto y escalarlo que romper el precio.
      cambios.push({
        clave: regla.clave,
        antes: cuerpo.trim(),
        despues: null,
        sinReemplazo: "la promesa y el importe están en la misma cláusula",
      });
      return cuerpo + cierre;
    }

    cambios.push({ clave: regla.clave, antes: cuerpo.trim(), despues: regla.reemplazo });
    return sangria + regla.reemplazo + (cierre || ".");
  });

  let resultado = salida.join("").trim();

  // ==========================================================================
  // 🔒 CANDADO FINAL: LOS IMPORTES NO PUEDEN HABER CAMBIADO
  //
  // Es la red que atrapa el caso reportado y cualquier otro parecido que se nos
  // escape. Si después de corregir los importes no son exactamente los mismos, se
  // descarta TODA la corrección y se devuelve el texto original para que quien
  // llama lo escale. Un mensaje con una promesa es un problema; un mensaje con un
  // precio roto es otro peor.
  // ==========================================================================
  const antes = importesDe(original).join("|");
  const despues = importesDe(resultado).join("|");
  if (antes !== despues) {
    return {
      texto: original,
      cambios: [
        {
          clave: "correccion_abortada",
          antes: original.trim(),
          despues: null,
          sinReemplazo: `corregir habría cambiado los importes (${antes || "ninguno"} → ${despues || "ninguno"})`,
        },
      ],
      ok: false,
      abortada: true,
    };
  }

  return { texto: resultado, cambios, ok: cambios.length === 0 };
}

/** Un resumen de una línea para el log. */
function resumir(resultado) {
  if (!resultado || resultado.ok) return "";
  return resultado.hallazgos.map((h) => `${h.clave} ("${h.fragmento}")`).join(" · ");
}

module.exports = { ciudadAfirmada, revisar, corregir, resumir, enFrases, importesDe, fraseDeOficina, sedePrometidaEn, REGLAS, REEMPLAZOS, CIUDAD_BODEGA };
