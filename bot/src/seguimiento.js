// ---------------------------------------------------------------------------
// SEGUIMIENTO A LOS QUE NO COMPRARON — la ventana gratis de 72 horas
// Ver seccion 0-BC del archivo madre.
//
// POR QUE ESTO ES GRATIS
// Cuando un cliente llega por un anuncio Click-to-WhatsApp y el negocio le
// responde dentro de las primeras 24h, Meta abre una "free entry point window"
// de 72 HORAS. Dentro de esa ventana, TODO lo que se le mande no se cobra,
// incluidas las plantillas de marketing. Todo el trafico de BikerPro entra por
// Click-to-WhatsApp, asi que estos seguimientos cuestan $0.
//
// LAS DOS VENTANAS, QUE NO SON LA MISMA (esto es lo que casi nadie separa)
//   ventana de SERVICIO (24h desde el ultimo mensaje DEL CLIENTE):
//       mientras esta abierta se puede mandar TEXTO LIBRE.
//   ventana GRATIS del anuncio (72h):
//       define si se COBRA o no. Pero pasadas las 24h de servicio,
//       aunque sea gratis, Meta SOLO permite PLANTILLAS APROBADAS.
//
// CONSECUENCIA PRACTICA:
//   Seguimiento 1 (~20h)  -> dentro de las 24h -> texto libre. FUNCIONA HOY, SIN NADA.
//   Seguimiento 2 (~44h)  -> fuera de las 24h  -> necesita PLANTILLA aprobada.
//   Seguimiento 3 (~68h)  -> fuera de las 24h  -> necesita PLANTILLA aprobada.
//
// Por eso el paso 1 se puede prender ya, y los pasos 2 y 3 quedan listos en el
// codigo pero solo se activan cuando existan las plantillas.
// ---------------------------------------------------------------------------

const store = require("./store");
const rechazo = require("./rechazo");
const catalogo = require("./catalogo");
const { sendText, sendTemplate } = require("./whatsapp");

const H = 60 * 60 * 1000;

// Interruptor general. Sin esta variable en 1, no manda NADA.
const ACTIVO = process.env.SEGUIMIENTO_ACTIVO === "1";

// Nombres de las plantillas aprobadas en Meta. Si estan vacias, ese
// seguimiento se salta en silencio en vez de fallar.
// Nombres de las plantillas aprobadas en Meta. El dueño subio
// `seguimiento_impermeable` el 22-sep y sirve para los dos pasos: es el mismo
// mensaje, mandado un dia despues. Si algun dia quiere textos distintos, se
// cambian por variable de entorno sin tocar codigo.
// ⚠️⚠️ `??` Y NO `||`, Y ACÁ SÍ CAMBIA EL NEGOCIO (25-sep).
//
// Con `||` una cadena VACÍA caía de vuelta en el default, así que el paso de la
// plantilla NO SE PODÍA APAGAR desde Render: se ponía la variable en blanco,
// parecía apagado, y el bot seguía mandando. Es la misma trampa que ya estaba
// documentada para BODEGA_DIRECCION (trampa #10) y volvió a aparecer.
//
// 🔑 Y HACE FALTA PODER APAGARLO. Medido el 25-sep con 949 mensajes reales:
//
//     paso 1 (2h)  ... 268 enviados -> 8 compras
//     paso 2 (20h) ... 309 enviados -> 0 compras
//     paso 3 (44h) ... 432 enviados -> 0 compras
//
// El paso 3 es el ÚNICO que gasta una plantilla de marketing: consume el tope de
// frecuencia que Meta cuenta por persona entre todas las marcas, y desgasta la
// calificación del número, que es lo único de esta operación que no se puede
// comprar de vuelta. 432 envíos por cero ventas es riesgo puro.
//
// Poner SEGUIMIENTO_PLANTILLA_2 en blanco en Render ahora sí lo apaga: el paso
// se salta (ver correrSeguimientos) sin consumirle el turno a nadie.

// ============================================================================
// 🔴 UN DEDAZO EN RENDER NO PUEDE QUEMARLE EL TURNO A UN CLIENTE (1-oct)
//
// DE DÓNDE SALE. El dueño acababa de crear `seguimiento_intercomunicador` en
// Meta y puso en Render:
//
//     SEGUIMIENTO_PLANTILLA_V10 = SEGUIMIENTO_PLANTILLA_V10
//
// o sea el NOMBRE de la variable como valor. Un error de un segundo al copiar.
//
// LO QUE ESO PROVOCABA, Y ES LO PEOR POSIBLE. El bot veía un valor no vacío, así
// que creía tener plantilla del V10 y DEJABA DE SALTAR el toque de 44h. Entonces
// reservaba el turno del cliente —`reclamarSeguimiento`, que es irreversible y se
// escribe en disco— y después le pedía a Meta una plantilla llamada
// "SEGUIMIENTO_PLANTILLA_V10". Meta la rechaza con 132001. El cliente no recibe
// NADA, nunca: su turno ya está gastado y con `seguimientos = 3` queda fuera para
// siempre. Y el contador lo cuenta como "enviado", así que ni se nota.
//
// 🔑 EL ARREGLO. Meta solo acepta nombres en minúsculas, números y guión bajo.
// Lo que no cumple eso NO ES un nombre de plantilla, y tratarlo como si lo fuera
// garantiza el peor final. Se trata como "no configurada": el paso SE SALTA
// —cuesta un toque— en vez de QUEMARSE —cuesta el cliente—.
//
// ⚠️ Esto NO reemplaza mirar /seguimiento: un nombre bien escrito que no existe
// en Meta pasa este filtro igual. Lo que evita es la clase de error que convierte
// un valor mal puesto en pérdida permanente.
// ============================================================================
const RE_NOMBRE_DE_PLANTILLA = /^[a-z0-9_]+$/;

function nombreDePlantilla(valor, cual) {
  const v = String(valor ?? "").trim();
  if (!v) return "";                              // vacío = apagado a propósito
  if (RE_NOMBRE_DE_PLANTILLA.test(v)) return v;
  console.error(
    `🔴 ${cual} = "${v}" no es un nombre de plantilla de Meta (solo minúsculas, ` +
      "números y guión bajo). SE IGNORA y ese toque se salta, para no gastarle el " +
      "turno al cliente en un envío que Meta va a rechazar. Revisá el valor en " +
      "Render: ¿quedó pegado el nombre de la variable en vez del de la plantilla?"
  );
  return "";
}

const PLANTILLA_2 = nombreDePlantilla(
  process.env.SEGUIMIENTO_PLANTILLA_2 ?? "seguimiento_impermeable",
  "SEGUIMIENTO_PLANTILLA_2"
);
const PLANTILLA_3 = nombreDePlantilla(
  process.env.SEGUIMIENTO_PLANTILLA_3 ?? "seguimiento_impermeable",
  "SEGUIMIENTO_PLANTILLA_3"
);

// ============================================================================
// 🔴 EL SEGUIMIENTO LE HABLABA DE IMPERMEABLES A QUIEN PREGUNTÓ POR V10 (1-oct)
//
// El dueño: *"un cliente está escribiendo por intercomunicadores y le vamos a
// hacer el remarketing con las plantillas, pues solamente que corresponda el
// tipo de producto que le está consultando, ¿no?"*. Tenía razón, y era peor de
// lo que él creía: no era solo la plantilla de las 44h. Los TRES toques estaban
// escritos a mano para impermeables, y el de 2 horas hablaba de **talla**:
//
//   "¿Te quedó alguna duda con el impermeable? ... Si no te sirve la talla,
//    se cambia."
//
// El V10 no tiene talla. A un cliente que preguntó por intercomunicadores eso le
// dice, en un solo mensaje, que no le estábamos prestando atención. Y el
// seguimiento estaba ACTIVO: 6.371 mensajes enviados y 13 clientes en cola.
//
// 🔑 El producto de la conversación ya lo sabe el bot (`productoActivo`, que se
// fija con señal fuerte y sobrevive a la rotación del historial). Acá solo hay
// que usarlo.
// ============================================================================

const TEXTOS_POR_PRODUCTO = {
  // El del impermeable es el original, medido: 268 enviados -> 8 compras en el
  // paso de 2h. No se toca su redacción.
  impermeable: {
    1:
      "¿Te quedó alguna duda con el impermeable? 🏍️\n\n" +
      "Te cuento lo que más preguntan: pagás *cuando lo recibís*, no antes. Si no te " +
      "sirve la talla, se cambia.\n\n" +
      "¿Te lo despacho?",
    2:
      "Hola 👋 Te escribo por el impermeable que estabas mirando.\n\n" +
      "Sigue disponible y recuerda que es *contraentrega*: pagas cuando lo " +
      "tienes en la mano, no antes 🏍️\n\n" +
      "¿Te lo despacho? Si quieres dime tu ciudad y te confirmo el total exacto.",
  },
  // ⚠️ El del V10 es el MISMO esqueleto —quitar la duda y recordar que es
  // contraentrega— con dos cambios obligados: sin talla (no tiene), y el gancho
  // es que el combo es por los DOS, que es lo que publicita el anuncio.
  //
  // ⛔ No se promete nada más. Todo lo que el bot puede afirmar del V10 está en
  // `catalogo.datosConfirmados`, y acá no se agrega ni un dato nuevo.
  intercom_v10_2x: {
    1:
      "¿Te quedó alguna duda con los intercomunicadores? 🏍️\n\n" +
      "Te cuento lo que más preguntan: pagás *cuando los recibís*, no antes. Y el " +
      "combo es por los DOS, no por uno.\n\n" +
      "¿Te los despacho?",
    2:
      "Hola 👋 Te escribo por los intercomunicadores que estabas mirando.\n\n" +
      "Siguen disponibles y recuerda que es *contraentrega*: pagas cuando los " +
      "tienes en la mano, no antes 🏍️\n\n" +
      "¿Te los despacho? Si quieres dime tu ciudad y te confirmo el total exacto.",
  },

  // ==========================================================================
  // 🔴 EL Q58 FALTABA ACÁ, Y ESO REVIVIÓ EL BUG DE ARRIBA (16-oct)
  //
  // El arreglo del 29-sep puso un texto por producto, pero dejó el default en
  // `impermeable`. El Q58 entró al catálogo el 15-oct SIN entrada propia, así
  // que `textoDe("intercom_q58_max", 1)` caía en el default y a un lead de
  // intercomunicadores le llegaba, dos horas después:
  //
  //     "¿Te quedó alguna duda con el impermeable? ... Si no te sirve la
  //      talla, se cambia."
  //
  // Exactamente el mensaje que este bloque existe para evitar. Y no era
  // teórico: la primera hora de pauta trajo 16 leads del Q58 y 14 se quedaron
  // callados en el primer turno — o sea que CASI TODOS iban a recibir esto.
  //
  // 🔑 El esqueleto es el del V10 porque es el mismo tipo de producto y la
  // redacción no nombra ningún modelo. En el paso 2 se agrega la razón del
  // precio, que es el mismo hueco que se tapó en el primer mensaje: el Q58 vale
  // $30.000 más que el V10 y hasta ahora nada lo explicaba.
  //
  // ⛔ No se promete ni un dato que no esté en `catalogo.datosConfirmados`.
  // ==========================================================================
  intercom_q58_max: {
    1:
      "¿Te quedó alguna duda con los intercomunicadores? 🏍️\n\n" +
      "Te cuento lo que más preguntan: pagás *cuando los recibís*, no antes. Y el " +
      "combo es por los DOS, no por uno.\n\n" +
      "¿Te los despacho?",
    2:
      "Hola 👋 Te escribo por los intercomunicadores que estabas mirando.\n\n" +
      "Siguen disponibles y es *contraentrega*: pagas cuando los tienes en la mano, " +
      "no antes 🏍️\n\n" +
      "Este modelo trae pantalla, radio FM y ranura de memoria, para música sin " +
      "gastar la batería del celular ✨\n\n" +
      "¿Te los despacho? Si quieres dime tu ciudad y te confirmo el total exacto.",
  },

  // 📻 RADIOS BF-777S (23-oct). Mismo esqueleto: quitar la duda y recordar que
  // es contraentrega. El gancho propio es que el envío es GRATIS y que funcionan
  // sin señal de celular. ⛔ Sin talla, sin "casco a casco", sin ningún dato que
  // no esté en `catalogo.datosConfirmados`.
  radio_bf777s: {
    1:
      "¿Te quedó alguna duda con los radios? 📻\n\n" +
      "Te cuento lo que más preguntan: el envío es *gratis* y pagás *cuando los recibís*, " +
      "no antes. Y funcionan sin señal de celular.\n\n" +
      "¿Cuántos radios te despacho?",
    2:
      "Hola 👋 Te escribo por los radios que estabas mirando.\n\n" +
      "Siguen disponibles, con envío gratis y *contraentrega*: pagas cuando los tienes en " +
      "la mano 📦\n\n" +
      "¿Te los despacho? Dime cuántos necesitas y tu ciudad.",
  },
};

// ============================================================================
// 🔑 EL DEFAULT YA NO ES EL IMPERMEABLE, Y ESA ES LA PARTE QUE IMPORTA
//
// Agregar la entrada del Q58 arregla el Q58. No arregla la TRAMPA: cualquier
// producto que entre mañana al catálogo sin pasar por acá vuelve a recibir el
// texto del impermeable, con talla y todo. Es el mismo bug dos veces, y la
// segunda ya costó una noche de pauta.
//
// Así que el respaldo se elige por CATEGORÍA, no por "lo de siempre": si la
// conversación es de un intercomunicador y ese modelo no tiene texto propio, se
// usa el de intercomunicadores —que a propósito no nombra ningún modelo ni
// ningún precio, así que sirve para cualquiera de ellos—. Y se grita en el log,
// porque un respaldo silencioso es cómo se pierde una semana buscando esto.
//
// ⚠️ El del impermeable queda SOLO para productos de esa categoría. Su
// redacción no se toca: está medida (268 enviados → 8 compras en el paso de 2h).
// ============================================================================

/** Texto genérico de la categoría, para cuando un modelo no trae el suyo. */
const RESPALDO_POR_CATEGORIA = {
  intercomunicador: TEXTOS_POR_PRODUCTO.intercom_v10_2x,
  radio: TEXTOS_POR_PRODUCTO.radio_bf777s,
};

/** El texto del paso `n` para el producto de esa conversación. */
function textoDe(productoId, n) {
  const propio = TEXTOS_POR_PRODUCTO[productoId];
  if (propio && propio[n]) return propio[n];

  const ficha = catalogo.de(productoId);
  const categoria = ficha && ficha.categoria;
  const respaldo = categoria && RESPALDO_POR_CATEGORIA[categoria];
  if (respaldo && respaldo[n]) {
    console.error(
      `🔴 SEGUIMIENTO SIN TEXTO PROPIO: el producto "${productoId}" no tiene texto para el ` +
        `paso ${n} en TEXTOS_POR_PRODUCTO. Se usa el genérico de la categoría ` +
        `"${categoria}", que no nombra ningún modelo. ` +
        `⚠️ Escribile el suyo: sin esto el seguimiento le habla en general y pierde el gancho.`
    );
    return respaldo[n];
  }

  // Último recurso. Si acá llega un producto que NO es impermeable, el texto va
  // a hablar de talla: se avisa fuerte, porque es el bug del 29-sep otra vez.
  if (ficha && categoria && categoria !== "impermeable") {
    console.error(
      `🔴🔴 SEGUIMIENTO CON EL PRODUCTO EQUIVOCADO: "${productoId}" es de la categoría ` +
        `"${categoria}" y no hay texto suyo ni respaldo para esa categoría en el paso ${n}. ` +
        `Va a salir el texto del IMPERMEABLE (habla de talla). Agregá la categoría a ` +
        `RESPALDO_POR_CATEGORIA en seguimiento.js.`
    );
  }
  return TEXTOS_POR_PRODUCTO.impermeable[n];
}

// 🔴 LA PLANTILLA DEL V10 NO EXISTE TODAVÍA, Y ESO NO SE INVENTA.
//
// En Meta hay UNA sola plantilla de seguimiento aprobada: `seguimiento_impermeable`
// (se comprobó contra /plantillas). Mandársela a un lead de intercomunicadores es
// justo el bug que se está arreglando.
//
// 🔑 Entonces, mientras no exista una del V10, ese paso SE SALTA. Un toque menos
// es barato; un mensaje del producto equivocado quema al cliente y además gasta
// el tope de frecuencia de marketing que Meta cuenta por persona.
//
// Cuando el dueño cree `seguimiento_intercomunicador` en Meta, se prende solo
// poniendo SEGUIMIENTO_PLANTILLA_V10 en Render. Sin tocar código.
// 🔑 Pasa por el mismo filtro que las otras dos: es justo la variable donde el
// dedazo ocurrió, y la única sin default, así que un valor basura acá no tiene
// nada que lo tape.
const PLANTILLA_V10 = nombreDePlantilla(
  process.env.SEGUIMIENTO_PLANTILLA_V10 ?? "",
  "SEGUIMIENTO_PLANTILLA_V10"
);

/** La plantilla que corresponde al producto. "" significa "saltar este paso". */
function plantillaDe(productoId, plantillaBase) {
  // 🔑 CADA PRODUCTO SU PLANTILLA, declarada en su ficha (15-oct).
  //
  // 🔴 Antes esto era `if (esV10) return PLANTILLA_V10; return plantillaBase`,
  // y con el Q58 adentro significaba mandarle la plantilla de IMPERMEABLES a un
  // lead de intercomunicadores: el producto equivocado, por WhatsApp, con el
  // nombre del cliente. Devolver "" hace que el paso se SALTE, que es lo
  // correcto mientras no exista su plantilla aprobada en Meta.
  const ficha = catalogo.de(productoId);
  if (ficha && ficha.seguimientoPlantillaEnv) {
    return nombreDePlantilla(
      process.env[ficha.seguimientoPlantillaEnv] ?? "",
      ficha.seguimientoPlantillaEnv
    );
  }
  return plantillaBase;
}

/** De qué producto es esta conversación. Mira lo fijado y, si no, el anuncio. */
function productoDeLaConversacion(phone, c) {
  try {
    return catalogo.productoDelHilo(c, "", {
      producto: catalogo.productoDelAnuncio(store.atribucionDe(phone)),
    }).producto;
  } catch {
    return catalogo.PRODUCTO_POR_DEFECTO;
  }
}

// 🔴 es_CO, NO es. Las plantillas se subieron en "Spanish (COL)", que en la API
// es es_CO. Con "es" Meta RECHAZA el envio aunque la plantilla este aprobada, y
// el error no menciona el idioma: se buscaria el problema en cualquier otra
// parte. Este default ya estaba en "es" y habria hecho fallar los pasos 2 y 3
// en silencio el dia que se prendieran.
const IDIOMA = process.env.SEGUIMIENTO_IDIOMA || "es_CO";

// Los tres momentos. Se dejan con margen para no rozar los limites:
//   20h  -> comodo dentro de las 24h de servicio
//   44h  -> segundo dia
//   68h  -> tercero, antes de que se cierre la ventana de 72h
// ============================================================================
// ⏱️ LA CADENCIA: 2h · 20h · 44h  (antes era 20h · 44h · 68h)
//
// LO QUE PIDIÓ EL DUEÑO (24-sep): *"cuando yo lo hacía manual, al que no
// respondía le escribía como a la hora, después al otro día, y después un último
// acercamiento"*. Y tenía razón, por una razón que ni él sabía.
//
// 🔑 EL TOPE DE FRECUENCIA DE META SOLO APLICA A PLANTILLAS DE MARKETING.
// Meta limita cuántas plantillas de marketing recibe una persona, contando las
// de TODAS las marcas que le escriben — no solo las nuestras. Cuando se pasa, el
// envío falla con el error 131049. Los mensajes de TEXTO LIBRE dentro de la
// ventana de 24h NO cuentan para ese tope.
//
// Consecuencia directa: cuanto más temprano se toca, menos restricción hay.
//
//   paso 1 ...  2h  → texto libre. Sin tope, gratis, y el cliente está tibio.
//   paso 2 ... 20h  → texto libre. Última oportunidad antes de que cierren las 24h.
//   paso 3 ... 44h  → plantilla. UNA sola, no dos.
//
// Antes se mandaban DOS plantillas por persona (44h y 68h). Ahora una. Eso parte
// a la mitad la exposición al tope de frecuencia y a la calificación del número
// —que es lo único de esta operación que no se puede comprar de vuelta— y encima
// AGREGA un toque donde más vale: a las 2 horas.
//
// ⚠️ HONESTIDAD SOBRE ESTA DECISIÓN: no está probada con nuestros datos. El
// export del agente viejo NO trae la hora de cada mensaje, así que no sabemos
// cuánto tardan en volver los que vuelven. La cadencia sale de la mecánica de
// las políticas, no de una medición. Por eso se agregó la medición por paso
// (store.estadisticasSeguimiento): en una semana se sabe cuál toque paga.
// ============================================================================
// ============================================================================
// 🔘 EL INTERRUPTOR DEL TOQUE DE 44H —  SEGUIMIENTO_44H=0  lo apaga
//
// POR QUÉ EXISTE ASÍ (25-sep): la primera versión se apagaba dejando la variable
// de la plantilla VACÍA. El dueño preguntó, con razón: "¿cómo así que poner la
// variable en blanco?". Apagar algo que mueve plata no puede depender de escribir
// nada en una casilla y confiar en que quede guardado como cadena vacía.
//
// Ahora es un interruptor explícito, y acepta varias formas de decir que no
// (0, no, off, false, apagado) porque se va a escribir desde un celular.
//
// LO QUE DICEN LOS DATOS (medido con 949 mensajes):
//   paso 1 (2h)  ... 268 enviados -> 8 compras   ← el único que vende
//   paso 2 (20h) ... 309 enviados -> 0 compras
//   paso 3 (44h) ... 432 enviados -> 0 compras   ← y es el que gasta plantilla
// ============================================================================
const APAGADO = new Set(["0", "no", "off", "false", "apagado"]);
const PASO_44H_ACTIVO = !APAGADO.has(
  String(process.env.SEGUIMIENTO_44H ?? "1").trim().toLowerCase()
);

const PASOS = [
  // 🔑 El texto ya NO vive en el paso: sale de `textoDe(producto, n)` en el
  // momento del envío, porque depende de la conversación y no del paso.
  { n: 1, desde: 2 * H, hasta: 5 * H, tipo: "texto" },
  { n: 2, desde: 20 * H, hasta: 23 * H, tipo: "texto" },
  // El de 44h entra solo si está prendido Y tiene plantilla. Si se saca de la
  // lista, nadie queda "esperándolo": simplemente recibe dos toques en vez de
  // tres, y no se ensucia el log con un salto cada 30 minutos.
  ...(PASO_44H_ACTIVO && PLANTILLA_2
    ? [{ n: 3, desde: 44 * H, hasta: 47 * H, tipo: "plantilla", plantilla: PLANTILLA_2 }]
    : []),
];

// ── Por qué estos textos y en estos momentos ───────────────────────────────
//
// Paso 1 (2h): corto y sin presión. El cliente todavía se acuerda de la
// conversación, así que no hay que recordarle nada: hay que quitarle la duda que
// lo frenó. Medido en el embudo del 23-sep: de 54 personas que recibieron el
// total, solo 10 llegaron al cuadro de confirmación. El freno está justo después
// del precio, así que este mensaje va directo a eso.
//
// Paso 2 (20h): último mensaje de texto libre antes de que se cierre la ventana
// de 24h. Acá sí conviene recordar qué es, porque ya pasó un día.
//
// 🔑 La redacción de los dos, por producto, está en TEXTOS_POR_PRODUCTO arriba.

// ============================================================================
// 🛒 ¿YA COMPRÓ DE VERDAD? (24-nov, sección 0-BW)
//
// `c.compro` lo prende server.js con CUALQUIER pedido guardado, también con el
// `##ORDER##` prematuro que el modelo emite junto al cuadro de confirmación y que
// se guarda `sin_confirmar`. Ese cliente NO compró —no dijo sí— y aun así quedaba
// fuera de los toques de 2 h, 20 h y 44 h: justo el más cerca de cerrar.
//
// La regla, de menos a más conservadora:
//   · sin `compro` → no compró;
//   · con `compro` y TODOS sus pedidos vigentes y `sin_confirmar` → no compró,
//     sigue en el seguimiento;
//   · con `compro` y algún pedido confirmado, o ANULADO (canceló: no se le
//     insiste), o sin ningún pedido a la vista (venta a mano, archivo) → compró.
//
// ⚠ No cambia `c.compro` en sí: el panel, la atención y el resto lo siguen leyendo
// igual. Solo cambia a quién le escribe el seguimiento.
// ============================================================================
function resumenDePedidos(pedidos) {
  const porTel = new Map();
  for (const p of pedidos || []) {
    if (!p || !p.telefono_chat) continue;
    const k = String(p.telefono_chat);
    const r = porTel.get(k) || { total: 0, sinConfirmar: 0 };
    r.total++;
    if (p.sin_confirmar && !p.anulado) r.sinConfirmar++;
    porTel.set(k, r);
  }
  return porTel;
}

function pedidosPorTelefono() {
  try {
    // Con los ANULADOS: un pedido cancelado tiene que seguir frenando el seguimiento.
    return resumenDePedidos(store.todosLosPedidos({ incluirAnulados: true }));
  } catch (e) {
    // Sin pedidos legibles se vuelve a la regla de siempre: `compro` manda.
    console.warn(`[seguimiento] no se pudieron leer los pedidos (${e.message}): se usa solo c.compro`);
    return null;
  }
}

function cuentaComoCompra(phone, c, porTel) {
  if (!c || !c.compro) return false;
  const r = porTel && porTel.get(String(phone));
  if (!r || r.total === 0) return true;
  return !(r.sinConfirmar === r.total);
}

/** Un cliente entra al seguimiento solo si cumple TODO esto. */
function elegible(phone, c, ahora, porTel) {
  if (cuentaComoCompra(phone, c, porTel)) return null; // ya compro (de verdad: ver cuentaComoCompra)
  if (c.noMolestar) return null;                   // pidio que no le escriban
  // 20-dic: "No gracias" no marcaba nada y, como escribir reinicia el contador, cada
  // "no" le compraba al cliente tres seguimientos más.
  if (rechazo.cortaSeguimiento(c.messages)) return null;
  if (c.paused) return null;                       // un humano tomo el chat
  if (!c.ultimoDelCliente) return null;            // nunca escribio
  const hechos = c.seguimientos || 0;
  if (hechos >= 3) return null;                    // ya se le escribio 3 veces

  const edad = ahora - c.ultimoDelCliente;
  if (edad > 72 * H) return null;                  // se cerro la ventana gratis

  // ==========================================================================
  // 🔴 SE BUSCA EL PASO QUE CORRESPONDE POR EDAD, NO EL SIGUIENTE DE LA LISTA
  //
  // Antes esto era `PASOS[hechos]`: el paso número N según cuántos se mandaron.
  // Funcionaba cuando el primer paso iba de 20h a 23h, porque casi nadie se lo
  // perdía. Con el paso 1 movido a 2-5h se rompe:
  //
  //   un cliente que escribió hace 21h y nunca recibió nada tiene hechos = 0,
  //   así que le tocaría PASOS[0] — cuya ventana (2-5h) YA PASÓ. Resultado: no
  //   entra nunca, ni al paso 1 ni a ninguno. Queda trabado para siempre.
  //
  // Y eso no era un caso raro: al cambiar la cadencia, los 313 clientes que ya
  // estaban dentro de las 72h quedaban todos trabados de golpe.
  //
  // Ahora se recorre desde el primer paso no hecho y se devuelve el primero cuya
  // ventana contenga la edad actual. El que se perdió el toque de 2h igual recibe
  // el de 20h y el de 44h: dos en vez de tres, pero no cero.
  // ==========================================================================
  return pasoQueCorresponde(hechos, edad, c);
}

/**
 * El paso que le toca a alguien con `hechos` seguimientos y `edad` de espera.
 * null si ninguna ventana le calza ahora mismo.
 *
 * 🔑 Vive acá, en una sola función, porque `elegible()` y `diagnostico()` TIENEN
 * que estar de acuerdo. Cuando la lógica estaba duplicada, el diagnóstico decía
 * "esperandoPaso2: 0" mientras el envío sí lo tomaba: una pantalla que contradice
 * lo que hace el bot es peor que no tenerla.
 */
function pasoQueCorresponde(hechos, edad, c) {
  for (let i = hechos; i < PASOS.length; i++) {
    const p = PASOS[i];
    if (edad >= p.desde && edad <= p.hasta) {
      // 📋 24-nov: si a los 20 min ya le llegó el rescate del cuadro y no volvió a
      // escribir, el toque de 2 h sobra: serían dos mensajes en dos horas. Los
      // de 20 h y 44 h siguen. Ver rescate-cuadro.js.
      if (p.n === 1 && c && require("./rescate-cuadro").rescatadoSinRespuesta(c)) return null;
      return p;
    }
  }
  return null;
}

/** Revisa todas las conversaciones y manda los seguimientos que corresponden. */
async function correrSeguimientos() {
  if (!ACTIVO) return { revisadas: 0, enviados: 0, motivo: "SEGUIMIENTO_ACTIVO no esta en 1" };

  const todas = store.todasLasConversaciones();
  const ahora = Date.now();
  let enviados = 0, saltados = 0;
  const porTel = pedidosPorTelefono();

  for (const [phone, c] of Object.entries(todas)) {
    const paso = elegible(phone, c, ahora, porTel);
    if (!paso) continue;

    const horas = ((ahora - c.ultimoDelCliente) / H).toFixed(1);

    // 🔑 DE QUÉ PRODUCTO ES ESTA CONVERSACIÓN. Decide el texto y la plantilla:
    // sin esto, a quien preguntó por intercomunicadores le llegaba el mensaje del
    // impermeable, con mención a la talla incluida.
    const productoId = productoDeLaConversacion(phone, c);
    const plantilla = paso.tipo === "plantilla" ? plantillaDe(productoId, paso.plantilla) : null;

    // ⚠️ Esto va ANTES de reclamar el turno. Si se reclama primero y después se
    // descubre que falta la plantilla, se consume un seguimiento sin mandar nada
    // y el cliente pierde ese toque para siempre.
    if (paso.tipo === "plantilla" && !plantilla) {
      saltados++;
      console.log(
        `[seguimiento ${paso.n}] ${phone} (${horas}h) SALTADO: ` +
          ((catalogo.de(productoId) || {}).seguimientoPlantillaEnv
            ? `la conversación es de ${(catalogo.de(productoId) || {}).nombreCorto || "intercomunicadores"} ` +
              "y no hay plantilla suya configurada. " +
              "⛔ NO se le manda la de otro producto: sería el equivocado. " +
              `Creá la plantilla en Meta y ponela en ${(catalogo.de(productoId) || {}).seguimientoPlantillaEnv || "la variable del producto"}.`
            : `falta configurar SEGUIMIENTO_PLANTILLA_${paso.n}. ` +
              "Pasadas las 24h Meta solo acepta plantillas aprobadas.")
      );
      continue;
    }

    // 🔒 Se reserva el turno ANTES de mandar. Si otra corrida ya lo tomó —el
    // reloj automático y un clic manual pueden cruzarse— esta se retira en vez
    // de mandarle al cliente el mismo mensaje dos veces.
    if (!store.reclamarSeguimiento(phone, c.seguimientos || 0, paso.n)) {
      saltados++;
      console.log(
        `[seguimiento ${paso.n}] ${phone} SALTADO: otra corrida ya le escribió ` +
          "(el reloj y un envío manual se cruzaron)"
      );
      continue;
    }

    if (paso.tipo === "texto") {
      // 🧪 Toque de 20 h: mitad recibe la promo "solo por hoy" (oferta-seguimiento.js).
      let texto = textoDe(productoId, paso.n);
      if (paso.n === 2) {
        try {
          const d = require("./oferta-seguimiento").decidirPaso2(phone, c, productoId);
          if (d.registro) store.guardarPruebaDescuento(phone, d.registro);
          if (d.texto) texto = d.texto;
        } catch (e) {
          console.error(`[seguimiento 2] ${phone} prueba de descuento falló (${e.message}): va el texto normal`);
        }
      }
      const r = await sendText(phone, texto);
      if (r && r.ok === false) {
        console.error(
          `🔴 [seguimiento ${paso.n}] ${phone} NO SE ENTREGÓ: ${JSON.stringify(r.body?.error || r.body).slice(0, 180)}. ` +
            "El turno ya quedó consumido: se pierde este seguimiento, pero no se manda doble."
        );
      } else {
        // Queda en el historial: sin esto, en el panel parecía que el cliente decía
        // "No gracias" de la nada, y el bot no sabía a qué le contestaba.
        store.pushMsg(phone, "assistant", texto, { por: "seguimiento" });
      }
      enviados++;
      console.log(
        `[seguimiento ${paso.n}] ${phone} (${horas}h) texto libre enviado ` +
          `(producto: ${productoId})`
      );
    } else {
      const r = await sendTemplate(phone, plantilla, IDIOMA);
      if (r && r.ok === false) {
        // 🔴 Acá es donde se va a ver si la plantilla tiene variables: Meta la
        // rechaza y el error lo dice. Se registra fuerte porque es el estreno.
        console.error(
          `🔴 [seguimiento ${paso.n}] ${phone} PLANTILLA '${plantilla}' RECHAZADA: ` +
            `${JSON.stringify(r.body?.error || r.body).slice(0, 220)}. ` +
            "Si dice que faltan parámetros, la plantilla tiene variables {{1}} y hay que " +
            "mandarla con componentes. Si habla del idioma, revisar que sea es_CO."
        );
      } else {
        store.pushMsg(phone, "assistant", `[seguimiento automático: plantilla ${plantilla}]`, { por: "seguimiento" });
      }
      enviados++;
      console.log(
        `[seguimiento ${paso.n}] ${phone} (${horas}h) plantilla '${plantilla}' enviada ` +
          `(producto: ${productoId})`
      );
    }
  }
  return { revisadas: Object.keys(todas).length, enviados, saltados };
}

/** Cuenta cuantos estan esperando cada paso, sin mandar nada. Para diagnostico. */
function diagnostico() {
  const todas = store.todasLasConversaciones();
  const ahora = Date.now();
  // ==========================================================================
  // 🔴 EL DIAGNÓSTICO NO PERMITÍA COMPROBAR SI SE MANDÓ ALGO (24-sep)
  //
  // El dueño prendió el sistema, abrió /seguimiento/correr y le dio
  // `{"revisadas":353,"enviados":0}`. Conclusión natural: "no funcionó".
  //
  // Pero sí había funcionado: `arrancar()` hace la primera pasada 1 MINUTO
  // después de arrancar, y poner la variable en Render reinicia el servicio. O
  // sea que el reloj automático ya había mandado los 6 antes de que él abriera
  // el enlace a mano. Cuando lo abrió, esos 6 ya tenían `seguimientos = 1` y el
  // paso 2 no les toca hasta las 44h.
  //
  // El problema de fondo: los que ya recibieron 1 o 2 mensajes caían en
  // `enEspera`, mezclados con los que no habían recibido nada. Así no había
  // forma de comprobar que el sistema estuviera mandando — y el log de eventos
  // no sirve porque vive en memoria y se borra en cada despliegue.
  //
  // Ahora se cuenta cuántos recibieron cada cantidad. Eso vive en disco (en la
  // conversación), así que es la prueba permanente de que el sistema anda.
  // ==========================================================================
  const r = {
    total: 0, compraron: 0, noMolestar: 0, enPausa: 0,
    ventanaCerrada: 0, yaCon3: 0, esperandoPaso1: 0, esperandoPaso2: 0,
    esperandoPaso3: 0, enEspera: 0, sinSeguimientoYVencidos: 0,
    // 🔑 La prueba de que se mandó: cuántos llevan 1, 2 o 3 seguimientos.
    recibieron1: 0, recibieron2: 0, recibieron3: 0, mensajesEnviados: 0,
    // 🛒 Con `compro` prendido por un pedido sin confirmar, y que SÍ siguen en el
    // seguimiento (ver cuentaComoCompra).
    sinConfirmarEnSeguimiento: 0,
  };
  const porTel = pedidosPorTelefono();
  for (const [phone, c] of Object.entries(todas)) {
    r.total++;
    // 🔑 Se cuenta ACÁ ARRIBA, antes de cualquier `continue`, porque si no los
    // que ya recibieron seguimientos y además compraron (o pidieron no molestar)
    // desaparecerían del conteo — y son justo los que prueban que sirve.
    const recibidos = Math.min(c.seguimientos || 0, 3);
    if (recibidos >= 1) r[`recibieron${recibidos}`]++;
    r.mensajesEnviados += recibidos;

    if (cuentaComoCompra(phone, c, porTel)) { r.compraron++; continue; }
    if (c.compro) r.sinConfirmarEnSeguimiento++;
    if (c.noMolestar || rechazo.cortaSeguimiento(c.messages)) { r.noMolestar++; continue; }
    if (c.paused) { r.enPausa++; continue; }
    if (!c.ultimoDelCliente) continue;
    const edad = ahora - c.ultimoDelCliente;
    const hechos = c.seguimientos || 0;
    if (hechos >= 3) { r.yaCon3++; continue; }
    if (edad > 72 * H) {
      r.ventanaCerrada++;
      if (hechos === 0) r.sinSeguimientoYVencidos++;
      continue;
    }
    const paso = pasoQueCorresponde(hechos, edad, c);
    if (paso) r[`esperandoPaso${paso.n}`]++;
    else r.enEspera++;
  }
  return r;
}

/** Arranca el reloj. Revisa cada 30 minutos: suficiente para ventanas de horas. */
function arrancar() {
  if (!ACTIVO) {
    console.log("Seguimiento de 72h DESACTIVADO (pon SEGUIMIENTO_ACTIVO=1 para prenderlo)");
    return;
  }
  console.log("Seguimiento de 72h ACTIVO ✅ revisando cada 30 min");
  const tick = () =>
    correrSeguimientos()
      .then((r) => {
        if (r.enviados || r.saltados) console.log("[seguimiento] resumen:", JSON.stringify(r));
      })
      .catch((e) => console.error("[seguimiento] error:", e.message));
  setTimeout(tick, 60 * 1000);          // primera pasada 1 min despues de arrancar
  setInterval(tick, 30 * 60 * 1000);    // y luego cada 30 min
}

// ============================================================================
// 🔴 LA PANTALLA TIENE QUE DECIR LO QUE EL BOT VA A MANDAR DE VERDAD
//
// DE DÓNDE SALE (24-sep): el dueño abrió /seguimiento y leyó
// `plantilla_2: "(sin configurar)"`. Pero eso NO era cierto: la ruta mostraba
// `process.env.SEGUIMIENTO_PLANTILLA_2` directo, y este módulo tiene un valor
// por defecto en el código (`seguimiento_impermeable`). O sea que la pantalla
// decía "no hay plantilla" mientras el bot estaba listo para mandar una.
//
// Y esa diferencia hace tomar decisiones al revés: él podía prenderlo creyendo
// que los pasos 2 y 3 no iban a hacer nada, y se habrían mandado plantillas a
// clientes reales sin que lo supiera. O al contrario: no prenderlo pensando que
// faltaba configurar algo que ya estaba.
//
// Se exporta la CONFIGURACIÓN EFECTIVA para que la pantalla muestre eso, y de
// paso se dice de dónde sale cada valor (variable de entorno o default).
// ============================================================================
function configuracionEfectiva() {
  return {
    activo: ACTIVO,
    idioma: IDIOMA,
    // 🔘 En palabras, no en código. Esta línea es la que se mira para confirmar
    // que el interruptor quedó como se quería, sin entrar a Render otra vez.
    toque_44h: !PASO_44H_ACTIVO
      ? "🔴 APAGADO por SEGUIMIENTO_44H — el cliente recibe solo los toques de 2h y 20h"
      : PLANTILLA_2
        ? `🟢 ACTIVO — manda la plantilla "${PLANTILLA_2}" a las 44h`
        : "🔴 APAGADO — no hay plantilla configurada",
    // Los toques que quedan en pie ahora mismo, en horas.
    toques: PASOS.map((p) => `${p.desde / H}h (${p.tipo})`),
    plantilla_2: PLANTILLA_2 || "(ninguna: el paso 2 se salta)",
    plantilla_3: PLANTILLA_3 || "(ninguna: el paso 3 se salta)",
    // ========================================================================
    // 🔴 FALTABA LA DEL V10, QUE ERA JUSTO LA QUE HABÍA QUE COMPROBAR (1-oct)
    //
    // Este bloque existe desde el 24-sep para no tener que entrar a Render a
    // adivinar qué va a mandar el bot. Pero cuando el seguimiento se partió por
    // producto, la plantilla del V10 quedó afuera: el dueño creó
    // `seguimiento_intercomunicador` en Meta, puso la variable, y la única forma
    // de confirmar que el bot la había tomado era entrar a Render — o esperar a
    // que un lead de intercomunicadores cumpliera 44h y mirar los logs.
    //
    // Es el mismo error del 24-sep repetido en un campo nuevo: la pantalla que
    // existe para no confundirse, callada justo en el dato que se estaba
    // esperando. Se arregla acá, que es donde vive la verdad.
    // ========================================================================
    plantilla_v10: PLANTILLA_V10 || "(ninguna: a un lead de V10 se le salta el toque de 44h)",
    // 🔘 En palabras, igual que `toque_44h`: esta línea es la que se mira para
    // confirmar que la variable quedó bien puesta, sin entrar a Render.
    toque_44h_del_v10: !PASO_44H_ACTIVO
      ? "🔴 APAGADO para todos por SEGUIMIENTO_44H"
      : PLANTILLA_V10
        ? `🟢 ACTIVO — a un lead de intercomunicadores le manda "${PLANTILLA_V10}"`
        : "🟡 SALTADO — falta SEGUIMIENTO_PLANTILLA_V10. ⛔ NO se le manda la del " +
          "impermeable: sería el producto equivocado. Recibe los toques de 2h y 20h, " +
          "que sí hablan de intercomunicadores.",
    // 📻 27-oct: el toque de 44h de CADA producto que declara su plantilla
    // (V10, Q58, radios). Antes solo se veía el del V10, así que no había forma
    // de confirmar SEGUIMIENTO_PLANTILLA_RADIO sin entrar a Render.
    toque_44h_por_producto: Object.fromEntries(
      Object.values(catalogo.PRODUCTOS)
        .filter((f) => f.seguimientoPlantillaEnv)
        .map((f) => {
          const nombre = plantillaDe(f.id, "");
          return [
            f.nombreCorto,
            !PASO_44H_ACTIVO
              ? "🔴 APAGADO para todos"
              : nombre
                ? `🟢 "${nombre}" (${f.seguimientoPlantillaEnv})`
                : `🟡 SALTADO — falta ${f.seguimientoPlantillaEnv}`,
          ];
        })
    ),
    // De dónde viene cada uno, para no volver a confundirse.
    origen: {
      plantilla_2: process.env.SEGUIMIENTO_PLANTILLA_2 ? "variable de entorno" : "default del código",
      plantilla_3: process.env.SEGUIMIENTO_PLANTILLA_3 ? "variable de entorno" : "default del código",
      // ⚠️ Acá NO hay default en el código, y es a propósito: inventarle una
      // plantilla al V10 significaría mandarle la del impermeable.
      //
      // 🔑 Y se distinguen tres estados, no dos. "Puesta pero con un valor que no
      // es un nombre de plantilla" tiene que decirse DISTINTO de "no está
      // puesta": si el dedazo del 1-oct se reportara como "no está puesta", el
      // dueño la daría por configurada mal y no sabría qué corregir.
      plantilla_v10: !process.env.SEGUIMIENTO_PLANTILLA_V10
        ? "no está puesta (no hay default: el código no le inventa una plantilla al V10)"
        : PLANTILLA_V10
          ? "variable de entorno"
          : `🔴 la variable está puesta con un valor que NO es un nombre de plantilla ` +
            `("${process.env.SEGUIMIENTO_PLANTILLA_V10}"): se ignora y el toque se salta. ` +
            "Meta solo acepta minúsculas, números y guión bajo.",
      idioma: process.env.SEGUIMIENTO_IDIOMA ? "variable de entorno" : "default del código (es_CO)",
      toque_44h: process.env.SEGUIMIENTO_44H
        ? `variable de entorno (SEGUIMIENTO_44H=${process.env.SEGUIMIENTO_44H})`
        : "no está puesta: viene prendido por default",
    },
  };
}

module.exports = {
  arrancar,
  cuentaComoCompra,
  resumenDePedidos,
  elegible,
  correrSeguimientos,
  diagnostico,
  configuracionEfectiva,
  // 🔑 Reemplazan a los viejos TEXTO_1/TEXTO_2, que eran dos constantes de
  // impermeable. Ahora el texto depende del producto de la conversación.
  textoDe,
  plantillaDe,
  // Lo reusa recordatorio-entrega.js: el mismo filtro contra el dedazo en Render.
  nombreDePlantilla,
  TEXTOS_POR_PRODUCTO,
  PASOS,
};
