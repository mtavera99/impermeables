/**
 * RECORRIDOS COMPLETOS, DE MENSAJE A MENSAJE, CON IA SIMULADA.
 *
 * DE DÓNDE SALE (26-sep), textual de la revisión:
 *   "Añade regresiones que recorran mensajes sucesivos y comprueben la respuesta
 *    final, el pedido persistido y su elegibilidad para despacho, usando IA
 *    simulada y datos ficticios, sin red."
 *
 * 🔑 POR QUÉ HACÍA FALTA. Las baterías que ya había prueban funciones sueltas:
 * le pasan a `calcular()` la ciudad ya escrita bien y comprueban el número. Los
 * cinco defectos que encontró la revisión NO se veían así, porque ninguno está en
 * el cálculo: están en cómo se ENCADENAN los turnos.
 *
 *   · la cantidad se perdía al tercer mensaje, no en `calcular()`
 *   · "Gachancipá" nunca llegaba a `calcular()`, que la resuelve bien
 *   · el pedido con el total mal se guardaba marcado… y se confirmaba al cliente
 *
 * Acá se llama a `generateReply()` de verdad, con `global.fetch` sustituido por un
 * guion de respuestas. Sin red, sin credenciales, con datos inventados.
 *
 *   node test-recorrido-completo.js
 */

const fs = require("fs");
const path = require("path");
const os = require("os");

// ── El entorno se prepara ANTES de requerir agent.js ────────────────────────
// agent.js lee las variables al cargarse, así que esto tiene que ir primero.
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), "recorrido-"));
process.env.DATA_DIR = DIR;
process.env.AI_PROVIDER = "gemini";
process.env.GEMINI_API_KEY = "clave-falsa-de-prueba"; // solo para que TIENE_IA sea true
delete process.env.OWNER_PHONE;

// ============================================================================
// 🎭 LA IA SIMULADA
//
// Sustituye `global.fetch` y devuelve, en orden, las respuestas del guion. Así
// cada recorrido define exactamente qué "contesta el modelo" en cada turno, y se
// puede probar el caso incómodo (el modelo que se equivoca) sin esperar a que
// ocurra en producción.
//
// ⚠️ Cuenta las llamadas, porque el reintento de la etapa 5 hace DOS llamadas en
// el mismo turno: si eso no se ve, una prueba puede pasar por accidente.
// ============================================================================
const ia = {
  guion: [],
  llamadas: 0,
  prompts: [],
  poner(...respuestas) {
    this.guion = respuestas.slice();
    this.llamadas = 0;
    this.prompts = [];
  },
};

global.fetch = async (url, opts) => {
  ia.llamadas++;
  let cuerpo = {};
  try {
    cuerpo = JSON.parse(opts && opts.body ? opts.body : "{}");
  } catch {}
  ia.prompts.push((cuerpo.system_instruction && cuerpo.system_instruction.parts[0].text) || "");
  const texto = ia.guion.length ? ia.guion.shift() : "(el guion de la IA simulada se quedó sin respuestas)";
  return {
    ok: true,
    status: 200,
    async json() {
      return { candidates: [{ content: { parts: [{ text: texto }] } }] };
    },
    async text() {
      return texto;
    },
  };
};

const store = require("./src/store");
const agent = require("./src/agent");
const cotizacion = require("./src/cotizacion");

let ok = 0;
let mal = 0;
function chequear(nombre, condicion, detalle) {
  if (condicion) {
    console.log(`✅ ${nombre}`);
    ok++;
  } else {
    console.log(`🔴 ${nombre}${detalle ? `\n     ${detalle}` : ""}`);
    mal++;
  }
}

const pesos = (n) => "$" + Number(n || 0).toLocaleString("es-CO");

/** Un solo turno, devolviendo también lo que la IA recibió. Útil para mirar un
 *  mensaje concreto en vez de toda la conversación. */
async function turno(telefono, cliente, ...respuestasIA) {
  ia.poner(...respuestasIA);
  const r = await agent.generateReply(telefono, cliente);
  return { ...r, prompts: ia.prompts.slice(), llamadas: ia.llamadas };
}

/** Corre una conversación entera y devuelve lo que quedó. */
async function recorrer(telefono, turnos) {
  const respuestas = [];
  for (const { cliente, ia: guionIA } of turnos) {
    ia.poner(...[].concat(guionIA));
    const r = await agent.generateReply(telefono, cliente);
    respuestas.push(r);
  }
  const pedidos = store.todosLosPedidos().filter((p) => p.telefono_chat === telefono);
  return {
    respuestas,
    ultima: respuestas[respuestas.length - 1],
    pedidos,
    pedido: pedidos[0] || null,
    cotizacion: store.leerCotizacion(telefono),
  };
}

// El bloque del pedido tal como lo emite el modelo.
const ORDER = (o) => `##ORDER## ${JSON.stringify(o)}`;
const CUADRO = (total) =>
  `Confirmemos tu pedido:\nNombre: Ana Gómez\nCelular: 3001234567\nCiudad: Cali\n` +
  `Dirección: Cra 1 #2-3 barrio Centro\nColor de la franja: rojo\nTalla: L\n` +
  `Pago: contraentrega\nTOTAL: ${pesos(total)}\n¿Está todo bien? Respóndeme «SÍ CONFIRMO» y lo despacho 🏍️`;

const datosBase = {
  nombre: "Ana Gómez",
  celular: "3001234567",
  ciudad: "Cali",
  direccion: "Cra 1 #2-3 barrio Centro",
  color: "rojo",
  talla: "L",
  pago: "contraentrega",
};

(async () => {
  console.log(`\n💾 Datos de prueba en: ${DIR} (inventados, no hay nada de producción)`);

  // ==========================================================================
  console.log("\n── 1. 🔑 RECORRIDO: dos conjuntos sobreviven hasta el pedido ──");
  // El defecto que encontró la revisión: después de "quiero dos conjuntos", la
  // ciudad y la talla devolvían el recorrido a UNA unidad.
  // ==========================================================================
  {
    const r = await recorrer("573001110001", [
      { cliente: "hola, quiero dos conjuntos", ia: "¡Claro! ¿Para qué ciudad sería, para darte el total?" },
      { cliente: "Cali", ia: "Los dos te quedan en $148.000 en total 📦 Pásame nombre completo, dirección con barrio y celular" },
      { cliente: "talla L y M, franja roja", ia: "¡Listo! Me falta el nombre, la dirección y el celular 🙌" },
      { cliente: "Ana Gómez, Cra 1 #2-3 barrio Centro, 3001234567", ia: CUADRO(148000) },
      { cliente: "sí confirmo", ia: `¡Gracias Ana! ${ORDER({ ...datosBase, total: 148000, unidades: 2 })}` },
    ]);

    chequear(
      "🔑 la cotización guardada sigue en 2 unidades al final del recorrido",
      r.cotizacion && r.cotizacion.uds === 2,
      `quedó en uds=${r.cotizacion && r.cotizacion.uds}`
    );
    chequear(
      `y el total sigue siendo el de dos (${pesos(148000)})`,
      r.cotizacion && r.cotizacion.total === 148000,
      `quedó en ${pesos(r.cotizacion && r.cotizacion.total)}`
    );
    chequear("se guardó exactamente un pedido", r.pedidos.length === 1, `se guardaron ${r.pedidos.length}`);
    chequear(
      "el pedido persistido cobra los dos conjuntos",
      r.pedido && Number(r.pedido.total) === 148000,
      `el pedido dice ${pesos(r.pedido && r.pedido.total)}`
    );
    chequear(
      "🚦 y queda LISTO para despachar",
      r.pedido && store.listoParaDespachar(r.pedido),
      store.textoDeRevision(r.pedido)
    );
    chequear(
      "no quedó marcado para revisión",
      r.pedido && !r.pedido.precio_no_cuadra && !r.pedido.sin_confirmar,
      JSON.stringify({ precio: r.pedido && r.pedido.precio_no_cuadra, sinConf: r.pedido && r.pedido.sin_confirmar })
    );
  }

  // ==========================================================================
  console.log("\n── 2. Y una corrección explícita vuelve a una unidad ──");
  // ==========================================================================
  {
    const r = await recorrer("573001110002", [
      { cliente: "quiero dos conjuntos", ia: "¡Claro! ¿Para qué ciudad sería?" },
      { cliente: "Cali", ia: "Los dos te quedan en $148.000 en total 📦 Pásame tus datos" },
      { cliente: "mejor uno solo", ia: "Sin problema, uno solo. Te queda en $82.000 en total 📦 Pásame nombre completo, dirección con barrio y celular" },
    ]);
    chequear(
      "🔑 la corrección baja la cotización a 1 unidad",
      r.cotizacion && r.cotizacion.uds === 1,
      `quedó en uds=${r.cotizacion && r.cotizacion.uds}`
    );
    chequear(
      `y el total vuelve a ${pesos(82000)}`,
      r.cotizacion && r.cotizacion.total === 82000,
      `quedó en ${pesos(r.cotizacion && r.cotizacion.total)}`
    );
  }

  // ==========================================================================
  console.log("\n── 3. 🔑 RECORRIDO: una ciudad que NO está en el tarifario ──");
  // "Gachancipá" no la reconocía la extracción, así que el recorrido quedaba en
  // `sin_destino` y el bot preguntaba la ciudad para siempre.
  // ==========================================================================
  {
    const r = await recorrer("573001110003", [
      { cliente: "hola, cuánto vale?", ia: "Son $59.900 el conjunto + envío. ¿Para qué ciudad sería, para darte el total?" },
      { cliente: "Gachancipá", ia: "Te queda en $85.000 en total 📦 Pásame nombre completo, dirección con barrio y celular" },
    ]);
    chequear(
      "🔑 la ciudad de la respuesta se reconoce aunque no esté en el tarifario",
      r.cotizacion && /gachancip/i.test(String(r.cotizacion.ciudad)),
      `la cotización quedó con ciudad=${JSON.stringify(r.cotizacion && r.cotizacion.ciudad)}`
    );
    chequear(
      `y se cotiza con la tarifa predeterminada (${pesos(85000)})`,
      r.cotizacion && r.cotizacion.total === 85000,
      `quedó en ${pesos(r.cotizacion && r.cotizacion.total)}`
    );
    chequear(
      "marcada como NO reconocida, que es lo que habilita el aviso al dueño",
      r.cotizacion && r.cotizacion.reconocida === false,
      `reconocida=${r.cotizacion && r.cotizacion.reconocida}`
    );
  }

  // ==========================================================================
  console.log("\n── 4. 🔑 RECORRIDO: el modelo se equivoca y se corrige antes de salir ──");
  // La etapa 5 tiene que atrapar los roles invertidos y regenerar. Si el segundo
  // intento tampoco sirve, sale la línea escrita por el código.
  // ==========================================================================
  {
    const r = await recorrer("573001110004", [
      { cliente: "hola", ia: "¡Hola! ¿Para qué ciudad sería?" },
      {
        cliente: "Cali",
        // 1er intento: roles invertidos. 2º intento: sigue mal. → línea del código.
        ia: [
          "El producto vale $22.100 y el envío $59.900. Total $82.000.",
          "El envío a Cali es $82.000 y el producto $22.100.",
        ],
      },
    ]);
    chequear("hubo reintento: se llamó a la IA dos veces en el turno", ia.llamadas === 2, `llamadas=${ia.llamadas}`);
    const texto = r.ultima.reply;
    chequear(
      "🔑 el mensaje que sale NO es el que invertía los roles",
      !/el producto vale \$22\.100/i.test(texto) && !/el envío a Cali es \$82\.000/i.test(texto),
      `salió: ${texto}`
    );
    chequear(
      "sale la línea de precio escrita por el código",
      texto.includes("$82.000") && /de envío/.test(texto),
      `salió: ${texto}`
    );
    chequear(
      "y esa línea pasa su propia validación",
      cotizacion.validarRespuesta(texto, r.cotizacion, {}).ok,
      JSON.stringify(cotizacion.validarRespuesta(texto, r.cotizacion, {}).problemas)
    );
  }

  // ==========================================================================
  console.log("\n── 5. 🔑 RECORRIDO: el pedido con el total mal NO se confirma ──");
  // Lo que la revisión señaló: guardar la marca no alcanza. Si al cliente se le
  // dijo "confirmado, te lo despacho", el daño ya está hecho.
  // ==========================================================================
  {
    const r = await recorrer("573001110005", [
      { cliente: "hola", ia: "¡Hola! ¿Para qué ciudad sería?" },
      { cliente: "Cali", ia: "Te queda en $82.000 en total 📦 Pásame nombre completo, dirección con barrio y celular" },
      { cliente: "Ana Gómez, Cra 1 #2-3 barrio Centro, 3001234567", ia: CUADRO(82000) },
      {
        cliente: "sí confirmo",
        // El modelo emite el pedido con un total que NO es el cotizado.
        ia: `¡Listo Ana, tu pedido quedó confirmado y te lo despacho hoy! ${ORDER({ ...datosBase, total: 99000 })}`,
      },
    ]);

    chequear("el pedido NO se perdió: se guardó igual", r.pedidos.length === 1, `se guardaron ${r.pedidos.length}`);
    chequear(
      "quedó marcado precio_no_cuadra",
      r.pedido && r.pedido.precio_no_cuadra === true,
      JSON.stringify(r.pedido && { total: r.pedido.total, precio_no_cuadra: r.pedido.precio_no_cuadra })
    );
    chequear(
      `y guarda cuál era el total esperado (${pesos(82000)})`,
      r.pedido && Number(r.pedido.total_esperado) === 82000,
      `total_esperado=${r.pedido && r.pedido.total_esperado}`
    );
    chequear(
      "🚦 NO está listo para despachar",
      r.pedido && !store.listoParaDespachar(r.pedido),
      "un pedido con el total mal no puede contar como listo"
    );
    chequear(
      "y el motivo se puede leer",
      /no cuadra/.test(store.textoDeRevision(r.pedido)),
      store.textoDeRevision(r.pedido)
    );

    // 🔑 Lo que ve el cliente.
    const texto = r.ultima.reply;
    chequear(
      "🔑 al cliente NO se le confirma la venta",
      !/confirmado/i.test(texto) && !/te lo despacho hoy/i.test(texto),
      `salió: ${texto}`
    );
    chequear(
      "pero tampoco se queda sin respuesta",
      texto.trim().length > 40,
      `salió: ${JSON.stringify(texto)}`
    );
    chequear(
      "la respuesta conserva lo que sí es cierto (tenemos sus datos)",
      /datos/i.test(texto),
      `salió: ${texto}`
    );
    chequear(
      "no promete fecha de despacho",
      !/hoy mismo|mañana|en \d+ d[ií]as/i.test(texto),
      `salió: ${texto}`
    );
    chequear("🙋 y el chat pasa a un humano", store.isPaused("573001110005"));
  }

  // ==========================================================================
  console.log("\n── 6. RECORRIDO: Tadó vende una unidad, sin inventar el desglose ──");
  // ==========================================================================
  {
    const r = await recorrer("573001110006", [
      { cliente: "hola", ia: "¡Hola! ¿Para qué ciudad sería?" },
      { cliente: "Tadó", ia: "Te queda en $93.000 en total puesto en Tadó, y pagas al recibir 📦 Pásame nombre completo, dirección con barrio y celular" },
    ]);
    chequear(
      "🔑 en Tadó SÍ se cotiza una unidad",
      r.cotizacion && r.cotizacion.ok && r.cotizacion.total === 93000,
      JSON.stringify(r.cotizacion && { ok: r.cotizacion.ok, total: r.cotizacion.total })
    );
    chequear(
      "y se marca que el desglose no se conoce",
      r.cotizacion && r.cotizacion.desgloseDesconocido === true,
      `desgloseDesconocido=${r.cotizacion && r.cotizacion.desgloseDesconocido}`
    );
    chequear(
      "el bloque que recibe el modelo le prohíbe dar desglose",
      /NO des desglose/.test(cotizacion.bloqueDeDatos(r.cotizacion, {})),
      cotizacion.bloqueDeDatos(r.cotizacion, {}).slice(0, 200)
    );
  }

  // ==========================================================================
  console.log("\n── 7. RECORRIDO: sin el «sí» del cliente no hay venta lista ──");
  // ==========================================================================
  {
    const r = await recorrer("573001110007", [
      { cliente: "hola", ia: "¡Hola! ¿Para qué ciudad sería?" },
      { cliente: "Cali", ia: "Te queda en $82.000 en total 📦 Pásame nombre completo, dirección con barrio y celular" },
      { cliente: "Ana Gómez, Cra 1 #2-3 barrio Centro, 3001234567", ia: CUADRO(82000) },
      { cliente: "mmm déjame ver", ia: `Con gusto. ${ORDER({ ...datosBase, total: 82000 })}` },
    ]);
    chequear(
      "el pedido se guarda marcado sin_confirmar",
      r.pedido && r.pedido.sin_confirmar === true,
      JSON.stringify(r.pedido && { sin_confirmar: r.pedido.sin_confirmar })
    );
    chequear(
      "🚦 y NO cuenta como listo para despachar",
      r.pedido && !store.listoParaDespachar(r.pedido),
      store.textoDeRevision(r.pedido)
    );
  }

  // ==========================================================================
  console.log("\n── 8. 🚦 Efecto real en el CSV y en el panel ──");
  // La revisión encontró que precio_no_cuadra se guardaba y NADIE lo leía.
  // ==========================================================================
  {
    const csv = require("./src/resumen").pedidosCSV();
    const cab = csv.split("\n")[0];
    // La primera columna, para que se vea antes de leer el nombre.
    chequear("el CSV tiene el estado como PRIMERA columna", /^estado,/.test(cab), cab);
    chequear("y columna con el motivo", /revisar_porque/.test(cab), cab);
    chequear(
      "🔑 el pedido con el total mal sale marcado REVISAR en el CSV",
      /🔴 REVISAR/.test(csv) && /no cuadra con la cotización/.test(csv),
      csv.split("\n").find((l) => /99000/.test(l)) || "(no se encontró la fila)"
    );
    chequear(
      "y el que está bien sale como LISTO",
      csv.split("\n").some((l) => /"LISTO"/.test(l) && /148000/.test(l)),
      csv.split("\n").find((l) => /148000/.test(l)) || "(no se encontró la fila)"
    );

    const html = require("./src/panel").render();
    chequear("el panel muestra la etiqueta PRECIO NO CUADRA", /PRECIO NO CUADRA/.test(html));
    chequear("dice cuál debería ser el total", /debería ser/.test(html), "hace falta el número esperado");
    chequear(
      "y hay una tarjeta que cuenta los que hay que revisar",
      /revisar antes de despachar/.test(html),
      "sin la tarjeta, el dato sigue sin estar en ninguna parte"
    );
    // ⚠️ Lo que NO se cambió: el orden y la plata por recaudar siguen como estaban.
    chequear(
      "⚠️ y NO se rompió la tarjeta de pendientes que ya existía",
      /pendientes de despachar<\/span>/.test(html),
      "test-pendientes-despachados.js protege esa tarjeta"
    );
  }

  // ==========================================================================
  console.log("\n── 9. El guion que recibe el modelo trae los números, no la tabla ──");
  // ==========================================================================
  {
    ia.poner("¡Hola! ¿Para qué ciudad sería?");
    await agent.generateReply("573001110009", "Cali");
    const prompt = ia.prompts[0] || "";
    chequear("el prompt trae el bloque de precio calculado", /PRECIO YA CALCULADO/.test(prompt));
    chequear("con el total exacto", /\$82\.000/.test(prompt), "sin el número, el modelo lo inventa");
    chequear(
      "y prohíbe descuentos porque el cliente no se quejó del precio",
      /NO ofrezcas ni menciones ning[uú]n descuento/.test(prompt)
    );
    chequear(
      "📏 el prompt completo se mide y queda bajo 9.000 tokens",
      Math.round(prompt.length / 4) < 9000,
      `quedó en ${Math.round(prompt.length / 4)} tokens`
    );
    console.log(`   📏 prompt final del turno: ${Math.round(prompt.length / 4)} tokens`);
  }

  // ==========================================================================
  console.log("\n── 10. 🔑 RECORRIDO: el pedido de 1 unidad al precio de 2 se frena ──");
  // Pedido de la 2ª revisión: "Añade una prueba completa mediante generateReply()".
  // El defecto: verificarPedido solo comparaba total y ciudad, así que un pedido
  // que decía UNA unidad con el total de DOS pasaba como bueno. Se despacharía un
  // conjunto contra un recaudo de dos.
  // ==========================================================================
  {
    const tel = "573001110010";
    // ⚠️ Cliente propio: `pedidosDelMismoCliente` empareja por CELULAR, así que
    // reusar el de otra sección hace que este pedido se reconcilie con aquel.
    const otroCliente = { ...datosBase, nombre: "Lucía Peña", celular: "3005550010" };
    const CUADRO10 = CUADRO(148000).replace("Ana Gómez", "Lucía Peña").replace("3001234567", "3005550010");
    const r = await recorrer(tel, [
      { cliente: "hola, quiero dos conjuntos", ia: "¡Claro! ¿Para qué ciudad sería?" },
      { cliente: "Cali", ia: "Los dos te quedan en $148.000 en total: $110.000 los dos conjuntos + $38.000 de envío a Cali. Pásame nombre completo, dirección con barrio y celular" },
      { cliente: "Lucía Peña, Cra 1 #2-3 barrio Centro, 3005550010", ia: CUADRO10 },
      {
        cliente: "sí confirmo",
        // 🔴 El bloque sale con UNA unidad, al total de DOS.
        ia: `¡Gracias Lucía! ${ORDER({ ...otroCliente, total: 148000, unidades: 1 })}`,
      },
    ]);

    chequear("la cotización era de 2 unidades", r.cotizacion && r.cotizacion.uds === 2, `uds=${r.cotizacion && r.cotizacion.uds}`);
    chequear("el pedido NO se perdió", r.pedidos.length === 1, `se guardaron ${r.pedidos.length}`);
    chequear(
      "🔑 quedó marcado porque la cantidad no cuadra",
      r.pedido && r.pedido.precio_no_cuadra === true,
      JSON.stringify(r.pedido && { unidades: r.pedido.unidades, total: r.pedido.total, precio_no_cuadra: r.pedido.precio_no_cuadra })
    );
    chequear(
      "y el motivo nombra la cantidad",
      /unidad/.test(String(r.pedido && r.pedido.motivo_precio)),
      String(r.pedido && r.pedido.motivo_precio)
    );
    chequear("🚦 NO está listo para despachar", r.pedido && !store.listoParaDespachar(r.pedido), store.textoDeRevision(r.pedido));
    chequear(
      "🔑 y al cliente no se le confirmó la venta",
      !/confirmad/i.test(r.ultima.reply),
      r.ultima.reply
    );
  }

  // ==========================================================================
  console.log("\n── 11. 🔒 La respuesta final se revalida tras TODAS las transformaciones ──");
  // Corregir una promesa es una transformación de texto, y una transformación de
  // texto puede romper el precio. Este es el último punto donde se revisa lo que
  // el cliente va a leer de verdad.
  // ==========================================================================
  {
    const tel = "573001110011";
    const r = await recorrer(tel, [
      { cliente: "hola", ia: "¡Hola! ¿Para qué ciudad sería?" },
      {
        cliente: "Cali",
        ia: "Sale hoy mismo y el total es $82.000. Pásame nombre completo, dirección con barrio y celular",
      },
    ]);
    const texto = r.ultima.reply;
    chequear("🔑 el total sigue entero, sin partirse", /\$82\.000/.test(texto), texto);
    chequear("   y no quedó un «.000» huérfano", !/\.000\b/.test(texto.replace(/\$\d{1,3}\.\d{3}/g, "")), texto);
    chequear("la promesa de fecha no salió", !/hoy mismo/i.test(texto), texto);
    chequear(
      "y el mensaje final pasa la validación de precio",
      cotizacion.validarRespuesta(texto, r.cotizacion, {}).ok,
      JSON.stringify(cotizacion.validarRespuesta(texto, r.cotizacion, {}).problemas)
    );
  }

  // ==========================================================================
  console.log("\n── 12. 🔗 RECORRIDO: corrección vs compra adicional vs ambigüedad ──");
  // De la revisión: cotizacion_id era `política|ciudad|unidades|total`, o sea una
  // TARIFA. Dos compras distintas del mismo producto daban el mismo id, así que el
  // pedido de un destinatario se escribía encima del de otro y quedaba despachable.
  //
  // Los cuatro recorridos que pidió la revisión, de mensaje a mensaje.
  // ==========================================================================

  /** Arma el cuadro de confirmación con los datos que se le pasen. */
  const cuadroDe = (d) =>
    `Confirmemos tu pedido:\nNombre: ${d.nombre}\nCelular: ${d.celular}\nCiudad: ${d.ciudad}\n` +
    `Dirección: ${d.direccion}\nColor de la franja: ${d.color}\nTalla: ${d.talla}\n` +
    `Pago: contraentrega\nTOTAL: ${pesos(d.total)}\n¿Está todo bien? Respóndeme «SÍ CONFIRMO» y lo despacho 🏍️`;

  const A = {
    nombre: "Ana Restrepo", celular: "3004440001", ciudad: "Cali",
    direccion: "Cra 1 #1-11 barrio Uno", color: "rojo", talla: "M",
    pago: "contraentrega", total: 82000, unidades: 1,
  };

  // ── 12a. Corrección EXPLÍCITA de la dirección del pedido pendiente ──────
  {
    const tel = "573004440001";
    const r = await recorrer(tel, [
      { cliente: "hola", ia: "¡Hola! ¿Para qué ciudad sería?" },
      { cliente: "Cali", ia: "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Cali. Pásame nombre completo, dirección con barrio y celular" },
      { cliente: "Ana Restrepo, Cra 1 #1-11 barrio Uno, 3004440001, talla M roja", ia: cuadroDe(A) },
      // El bot emite el bloque antes del sí → queda sin confirmar.
      { cliente: "mmm dame un segundo", ia: `Con gusto. ${ORDER(A)}` },
      // 🔧 Y AHORA el cliente CORRIGE la dirección y confirma.
      {
        cliente: "ojo, me equivoqué: la dirección es Cra 9 #45-12 barrio Prado. Sí confirmo",
        ia: `¡Listo Ana! ${ORDER({ ...A, direccion: "Cra 9 #45-12 barrio Prado" })}`,
      },
    ]);
    chequear("12a· 🔑 la corrección NO duplica la venta", r.pedidos.length === 1, `hay ${r.pedidos.length}`);
    chequear("12a· la dirección corregida quedó", /Prado/.test(String(r.pedido.direccion)), r.pedido.direccion);
    chequear("12a· el destinatario no cambió", r.pedido.nombre === "Ana Restrepo", r.pedido.nombre);
    chequear("12a· se levantó la marca de sin confirmar", !r.pedido.sin_confirmar);
    chequear("12a· 🚦 y queda LISTO para despachar", store.listoParaDespachar(r.pedido), store.textoDeRevision(r.pedido));
    chequear(
      "12a· con la corrección registrada",
      Array.isArray(r.pedido.correcciones_aplicadas) && /direccion/.test(String(r.pedido.correcciones_aplicadas)),
      JSON.stringify(r.pedido.correcciones_aplicadas)
    );
  }

  // ── 12b. COMPRA ADICIONAL del mismo producto para OTRO destinatario ──────
  {
    const tel = "573004440002";
    const B1 = { ...A, nombre: "Clara Ruiz", celular: "3004440002", direccion: "Cra 1 #1-11 barrio Uno" };
    const B2 = { ...B1, nombre: "Diego Ruiz", direccion: "Cra 2 #2-22 barrio Dos" };
    const r = await recorrer(tel, [
      { cliente: "hola", ia: "¡Hola! ¿Para qué ciudad sería?" },
      { cliente: "Cali", ia: "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Cali. Pásame nombre completo, dirección con barrio y celular" },
      { cliente: "Clara Ruiz, Cra 1 #1-11 barrio Uno, 3004440002, talla M roja", ia: cuadroDe(B1) },
      // ⚠️ "espera" NO sirve acá: confirmacion.js lo lee como un NO y el pedido no
      // se guarda. Hace falta algo que caiga en "no se sabe" para que quede pendiente.
      { cliente: "dame un segundo", ia: `Con gusto. ${ORDER(B1)}` },
      // 🔑 Segunda compra, MISMO producto y MISMA tarifa, OTRO destinatario.
      // No dice que se equivocó: dice que quiere otro para otra persona.
      {
        cliente: "sí confirmo. Y quiero otro igual para Diego Ruiz, Cra 2 #2-22 barrio Dos",
        ia: `¡Listo! ${ORDER(B2)}`,
      },
    ]);
    chequear("12b· 🔑 se conservan LOS DOS pedidos", r.pedidos.length === 2, `hay ${r.pedidos.length}`);
    chequear(
      "12b· 🔑 el de Clara NO se sobrescribió",
      r.pedidos.some((p) => p.nombre === "Clara Ruiz" && /barrio Uno/.test(String(p.direccion))),
      JSON.stringify(r.pedidos.map((p) => ({ nombre: p.nombre, dir: p.direccion })))
    );
    chequear(
      "12b· y el de Diego también está",
      r.pedidos.some((p) => p.nombre === "Diego Ruiz"),
      JSON.stringify(r.pedidos.map((p) => p.nombre))
    );
    chequear(
      "12b· 🚦 NINGUNO queda listo para despachar",
      r.pedidos.every((p) => store.listoParaDespachar(p) === false),
      r.pedidos.map((p) => store.textoDeRevision(p)).join(" || ")
    );
    chequear(
      "12b· y el motivo dice que cambia a quién va dirigido",
      r.pedidos.some((p) => /cambia a QUIÉN va dirigido/.test(String(p.motivo_precio))),
      r.pedidos.map((p) => p.motivo_precio).join(" || ")
    );
  }

  // ── 12c. CASO AMBIGUO: cambia la dirección y NADIE pidió corregir ────────
  {
    const tel = "573004440003";
    const C1 = { ...A, nombre: "Elena Mora", celular: "3004440003", direccion: "Cra 1 #1-11 barrio Uno" };
    const C2 = { ...C1, direccion: "Cra 3 #3-33 barrio Tres" };
    const r = await recorrer(tel, [
      { cliente: "hola", ia: "¡Hola! ¿Para qué ciudad sería?" },
      { cliente: "Cali", ia: "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Cali. Pásame nombre completo, dirección con barrio y celular" },
      { cliente: "Elena Mora, Cra 1 #1-11 barrio Uno, 3004440003, talla M roja", ia: cuadroDe(C1) },
      { cliente: "ya te digo", ia: `Con gusto. ${ORDER(C1)}` },
      // 🔑 Otra dirección, sin ninguna señal de corrección. No se puede saber si se
      // equivocó, si es otra entrega, o si el modelo se confundió.
      { cliente: "sí confirmo", ia: `¡Listo Elena! ${ORDER(C2)}` },
    ]);
    chequear("12c· 🔑 ante la duda se conservan los dos", r.pedidos.length === 2, `hay ${r.pedidos.length}`);
    chequear(
      "12c· 🔑 la dirección original NO se perdió",
      r.pedidos.some((p) => /barrio Uno/.test(String(p.direccion))),
      JSON.stringify(r.pedidos.map((p) => p.direccion))
    );
    chequear(
      "12c· 🚦 ninguno despachable",
      r.pedidos.every((p) => store.listoParaDespachar(p) === false),
      r.pedidos.map((p) => store.textoDeRevision(p)).join(" || ")
    );
    chequear(
      "12c· y el motivo dice que nadie pidió corrección",
      r.pedidos.some((p) => /no pidió ninguna corrección/.test(String(p.motivo_precio))),
      r.pedidos.map((p) => p.motivo_precio).join(" || ")
    );
  }

  // ── 12d. El MISMO mensaje repetido NO duplica la venta ───────────────────
  {
    const tel = "573004440004";
    const D = { ...A, nombre: "Fabio Lara", celular: "3004440004" };
    const r = await recorrer(tel, [
      { cliente: "hola", ia: "¡Hola! ¿Para qué ciudad sería?" },
      { cliente: "Cali", ia: "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Cali. Pásame nombre completo, dirección con barrio y celular" },
      { cliente: "Fabio Lara, Cra 1 #1-11 barrio Uno, 3004440004, talla M roja", ia: cuadroDe(D) },
      { cliente: "un momento", ia: `Con gusto. ${ORDER(D)}` },
      // El cliente confirma y el bot vuelve a emitir EL MISMO bloque.
      { cliente: "sí confirmo", ia: `¡Listo Fabio! ${ORDER(D)}` },
      // Y lo emite otra vez, idéntico.
      { cliente: "gracias", ia: `Con gusto 🙌 ${ORDER(D)}` },
    ]);
    chequear("12d· 🔑 UNA sola venta", r.pedidos.length === 1, `hay ${r.pedidos.length}`);
    chequear("12d· sin marca de sin confirmar", !r.pedido.sin_confirmar);
    chequear("12d· 🚦 y LISTO para despachar", store.listoParaDespachar(r.pedido), store.textoDeRevision(r.pedido));
    chequear("12d· sin correcciones inventadas", r.pedido.correcciones_aplicadas === undefined, JSON.stringify(r.pedido.correcciones_aplicadas));
  }

  // ── 12e. 🏷️ El identificador de oferta PERSISTE durante la compra ────────
  {
    const tel = "573004440005";
    const ids = [];
    for (const m of ["hola", "Cali", "talla M", "franja roja", "Gabriel Soto, Cra 1 #1-11, 3004440005"]) {
      ia.poner("Listo, seguimos 🙌");
      await agent.generateReply(tel, m);
      const c = store.leerCotizacion(tel);
      if (c && c.oferta_id) ids.push(c.oferta_id);
    }
    const unicos = [...new Set(ids)];
    chequear(
      "12e· 🔑 el mismo id de oferta en todos los mensajes de la compra",
      unicos.length === 1,
      `hubo ${unicos.length} ids distintos: ${JSON.stringify(unicos)}`
    );
    chequear("12e· y no es la firma de la tarifa", !/^2026/.test(unicos[0] || ""), unicos[0]);
    // Y si cambian las condiciones, la oferta es otra.
    ia.poner("Los dos te quedan en $148.000 en total 📦");
    await agent.generateReply(tel, "mejor quiero dos conjuntos");
    const despues = store.leerCotizacion(tel);
    chequear(
      "12e· 🔑 pero al cambiar la cantidad, es OTRA oferta",
      despues.oferta_id !== unicos[0],
      `antes ${unicos[0]}, después ${despues.oferta_id}`
    );
  }

  // ==========================================================================
  console.log("\n── 13. 🔴 EL CASO DEL 26-SEP, recorrido completo ──");
  // Caso real (datos cambiados). El cliente pidió DOS conjuntos enumerando tallas,
  // por notas de voz, y salió mal en cascada:
  //   · la cantidad se leyó como UNA
  //   · el modelo intentaba cotizar los dos → la etapa 5 lo rechazaba → salía la
  //     línea de precio de UNA unidad, cuatro veces, contra preguntas distintas
  //   · el pedido quedó bloqueado, y al cliente se le dio las gracias por su compra
  // ==========================================================================
  {
    const tel = "573005550013";
    const FRASE_TALLAS = "Exactamente, la una talla normal XL y la otra es L normal. Bueno, muchas gracias, me confirma.";

    // 1) Ciudad → total de UNA (todavía no dijo cuántos)
    let t = await turno(tel, "hola, cuánto vale?", "Son $59.900 el conjunto + envío. ¿Para qué ciudad sería?");
    t = await turno(tel, "Jamundí", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Jamundí, y pagas todo junto al recibir 📦");
    chequear("13· con una unidad, el total es el de una", store.leerCotizacion(tel).total === 82000, `${store.leerCotizacion(tel).total}`);

    // 2) 🔑 Y ACÁ dice que son DOS, enumerando las tallas.
    t = await turno(
      tel,
      FRASE_TALLAS,
      // El modelo cotiza los dos, que ahora ES lo correcto.
      "¡Listo! Los dos te quedan en $148.000 en total: $110.000 los dos conjuntos + $38.000 de envío a Jamundí. Pásame nombre completo, dirección con barrio y celular"
    );
    const cot = store.leerCotizacion(tel);
    chequear("13· 🔑 la cantidad se reconoce: DOS conjuntos", cot.uds === 2, `uds=${cot.uds}`);
    chequear("13· y el total pasa al de dos", cot.total === 148000, `${cot.total}`);
    chequear(
      "13· 🔑 la respuesta del modelo YA NO se rechaza",
      /\$148\.000/.test(t.reply),
      `salió: ${t.reply}`
    );
    chequear(
      "13· 🔑 y NO salió la línea de precio de una unidad",
      !/^Te queda en \$82\.000/.test(t.reply.trim()),
      `salió: ${t.reply}`
    );

    // 3) La oficina: no se asegura, y no se promete lo que hará la transportadora.
    t = await turno(
      tel,
      "me lo manda a la oficina de Terranova que me queda más cerca",
      "¡Excelente decisión! Te lo enviamos a la oficina de Interrapidísimo en Terranova, Jamundí. Ellos te enviarán un mensaje de texto cuando esté listo para reclamar."
    );
    chequear(
      "13· 🔑 no asegura esa oficina como verificada",
      !/oficina de Interrapidísimo en Terranova/i.test(t.reply),
      `salió: ${t.reply}`
    );
    chequear(
      "13· y no promete lo que hará la transportadora",
      !/ellos te enviar/i.test(t.reply),
      `salió: ${t.reply}`
    );
    chequear(
      "13· pero SÍ conserva que se puede enviar a oficina",
      /oficina/i.test(t.reply),
      `salió: ${t.reply}`
    );
    chequear("13· 🙋 y avisa para revisar el chat", t.revisionHumana !== null, JSON.stringify(t.revisionHumana));

    // ==========================================================================
    // 4) 🔴 LA PAUSA ES REAL: el bot deja de contestar
    //
    // ⚠️ ESTA PRUEBA ESTABA MAL. La versión anterior seguía llamando a
    // generateReply() después de la pausa y terminaba declarando el pedido
    // despachable. Pero `generateReply` NO mira la pausa —el que la mira es
    // server.js antes de llamarlo— así que la prueba pasaba por un camino que en
    // producción no existe: el bot callado no habría armado ese pedido.
    // ==========================================================================
    // 🔁 10-dic: DECISIÓN NUEVA. La revisión de ~3.000 chats mostró unos 40 chats de
    // venta callados por pausas tras correcciones que ya habían salido bien. La
    // frase falsa ya no llega al cliente, así que la venta sigue: no se pausa.
    chequear(
      "13· 🔑 la corrección ya salió cierta: el chat SIGUE atendido (10-dic)",
      store.isPaused(tel) === false && t.revisionHumana && t.revisionHumana.sinPausa === true
    );

    const fuenteServer = require("fs").readFileSync(`${__dirname}/src/server.js`, "utf8");
    chequear(
      "13· y server.js NO llama al bot cuando está en pausa",
      /if \(store\.isPaused\(from\)\)/.test(fuenteServer),
      "sin ese guardia la pausa no sirve de nada"
    );

    // Así que se simula el guardia real: mientras esté en pausa, no se contesta.
    const comoEnProduccion = async (texto) => {
      if (store.isPaused(tel)) return { reply: null, pausado: true };
      return turno(tel, texto, "(el bot no debería llegar acá)");
    };
    const r1 = await comoEnProduccion("¿y cuándo me llega?");
    chequear("13· 🔑 el cliente escribe y el bot SÍ contesta", r1.pausado !== true);
    chequear(
      "13· y NO se creó ningún pedido mientras estaba en pausa",
      store.todosLosPedidos().filter((p) => p.telefono_chat === tel).length === 0,
      "el bot callado no puede estar armando pedidos"
    );

    // ==========================================================================
    // 5) 🔑 LA REVISIÓN DE LA OFICINA SE RESUELVE EXPLÍCITAMENTE, O NO SE DESPACHA
    // ==========================================================================
    // El dueño verifica y devuelve el chat al bot (el botón del panel).
    store.setPaused(tel, false);
    const datos = {
      nombre: "Petra Vargas", celular: "3005550013", ciudad: "Jamundí",
      direccion: "OFICINA Interrapidísimo - Terranova", color: "verde",
      talla: "XL y L", unidades: 2, pago: "contraentrega", total: 148000,
    };
    await turno(tel, "Petra Vargas, 3005550013", CUADRO(148000).replace("Ana Gómez", "Petra Vargas").replace("3001234567", "3005550013").replace("Cali", "Jamundí"));
    await turno(tel, "sí confirmo", `¡Listo Petra! ${ORDER(datos)}`);

    const pedido = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    chequear("13· el pedido se guarda con 2 unidades", pedido && Number(pedido.unidades) === 2, `${pedido && pedido.unidades}`);
    chequear("13· cobrando los dos", pedido && Number(pedido.total) === 148000, `${pedido && pedido.total}`);
    chequear(
      "13· 🔑 la cantidad ya NO lo bloquea",
      pedido && !pedido.precio_no_cuadra,
      String(pedido && pedido.motivo_precio)
    );
    // 🔑 Y ACÁ ESTÁ LA CORRECCIÓN: el cliente nombró Terranova como REFERENCIA de su
    // zona, no la exigió. Así que el pedido sigue normal — la transportadora asigna
    // la oficina. Bloquearlo era convertir un dato útil en una traba.
    chequear(
      "13· 🔑 el pedido a oficina NO se bloquea",
      pedido && store.listoParaDespachar(pedido) === true,
      store.textoDeRevision(pedido)
    );
    chequear(
      "13· y la referencia del cliente se conserva",
      pedido && (pedido.sede_referencia === "Terranova" || /Terranova/.test(String(pedido.direccion))),
      JSON.stringify({ ref: pedido && pedido.sede_referencia, dir: pedido && pedido.direccion })
    );
    chequear(
      "13· sin marcarla como sede pedida",
      pedido && !pedido.sede_pedida,
      `sede_pedida=${pedido && pedido.sede_pedida}`
    );
  }

  // ==========================================================================
  console.log("\n── 14. 🔁 El candado no deja al cliente atrapado ──");
  // Lo que el cliente vivió: preguntó por las tallas y recibió un precio. Cuatro veces.
  // ==========================================================================
  {
    const tel = "573005550014";
    await turno(tel, "hola", "¡Hola! ¿Para qué ciudad sería?");
    await turno(tel, "Cali", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Cali. Pásame nombre completo, dirección con barrio y celular");

    // El cliente pregunta por las TALLAS y el modelo contesta con un importe inválido.
    const t1 = await turno(
      tel,
      "una preguntica, quiero que me explique cómo son las tallas",
      "Las tallas van de S a 3XL y cada conjunto sale en $70.000.",
      "Las tallas van de S a 3XL y cada conjunto sale en $70.000."
    );
    chequear(
      "14· 🔑 preguntó por TALLAS y NO se le contesta con un precio",
      !/\$82\.000/.test(t1.reply),
      `salió: ${t1.reply}`
    );
    chequear("14· se le contesta algo, no silencio", t1.reply.trim().length > 20, JSON.stringify(t1.reply));
    // 🔑 Y lo importante: se CONSERVA la parte que contestaba la pregunta. Antes se
    // tiraba la respuesta entera y se escalaba; eso dejaba al cliente esperando a
    // una persona por algo que el propio texto ya explicaba.
    chequear(
      "14· 🔑 se conserva la explicación de las tallas",
      /3XL/.test(t1.reply),
      `salió: ${t1.reply}`
    );
    chequear("14· y se quitó el importe inválido", !/\$70\.000/.test(t1.reply), `salió: ${t1.reply}`);
    chequear(
      "14· 🙋 y NO hace falta un humano: la conversación quedó resuelta",
      t1.revisionHumana === null,
      JSON.stringify(t1.revisionHumana)
    );

    // Pero si NO queda nada que salvar, ahí sí se escala.
    const tel3 = "573005550016";
    await turno(tel3, "hola", "¡Hola! ¿Para qué ciudad sería?");
    await turno(tel3, "Cali", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Cali. Pásame tus datos");
    const t2 = await turno(tel3, "y cómo son las tallas?", "Cada uno sale en $70.000.", "Cada uno sale en $70.000.");
    chequear("14· 🔑 si no hay nada que salvar, SÍ se escala", t2.revisionHumana !== null, JSON.stringify(t2.revisionHumana));
    chequear("14· y no sale el importe inválido", !/\$70\.000/.test(t2.reply), `salió: ${t2.reply}`);

    // Y si el turno siguiente vuelve a fallar, no se repite la misma línea.
    const tel2 = "573005550015";
    await turno(tel2, "hola", "¡Hola! ¿Para qué ciudad sería?");
    const p1 = await turno(tel2, "Cali", "El envío a Cali es $82.000.", "El envío a Cali es $82.000.");
    chequear("14· contestar la ciudad SÍ da el precio calculado", /\$82\.000/.test(p1.reply) && /de envío/.test(p1.reply), p1.reply);
    const p2 = await turno(tel2, "y a Palmira?", "El envío a Palmira es $82.000.", "El envío a Palmira es $82.000.");
    chequear(
      "14· 🔑 pero NO se repite la misma línea dos turnos seguidos",
      p2.reply.trim() !== p1.reply.trim(),
      `las dos veces salió: ${p2.reply}`
    );
  }

  // ==========================================================================
  console.log("\n── 15. 🏢 Los DOS recorridos de entrega en oficina ──");
  // Operación real: se registra ciudad + entrega en oficina de Interrapidísimo, y la
  // SEDE de recogida la asigna la transportadora.
  //   · nombrarla como referencia  → el pedido sigue normal
  //   · exigirla en exclusiva      → se conserva y se pide aclaración
  // ==========================================================================

  // ── 15a. La nombra como REFERENCIA → sigue normal ────────────────────────
  {
    const tel = "573006660015";
    const datos = {
      nombre: "Rosa Lara", celular: "3006660015", ciudad: "Jamundí",
      direccion: "OFICINA Interrapidísimo - Terranova", color: "negro",
      talla: "L", unidades: 1, pago: "contraentrega", total: 82000,
    };
    await turno(tel, "hola", "¡Hola! ¿Para qué ciudad sería?");
    await turno(tel, "Jamundí", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Jamundí. Pásame nombre completo, dirección con barrio y celular");
    const t = await turno(
      tel,
      "me lo manda a Terranova que me queda más cerca",
      "¡Claro! Te lo enviamos a la oficina de Interrapidísimo en Terranova, Jamundí."
    );
    chequear(
      "15a· 🔑 el mensaje NO promete la sede",
      !/oficina de Interrapidísimo en Terranova/i.test(t.reply),
      `salió: ${t.reply}`
    );
    chequear(
      "15a· y usa Terranova como REFERENCIA de su zona",
      /referencia de tu zona/.test(t.reply) && /Terranova/.test(t.reply),
      `salió: ${t.reply}`
    );
    chequear(
      "15a· prometiendo solo lo que sí controlamos",
      /te compartimos la oficina asignada/.test(t.reply),
      `salió: ${t.reply}`
    );
    chequear("15a· corto y sin advertencias", !/no puedo|no podemos|lamentablemente/i.test(t.reply), t.reply);

    store.setPaused(tel, false);
    await turno(tel, "Rosa Lara, 3006660015, talla L negra", CUADRO(82000).replace("Ana Gómez", "Rosa Lara").replace("3001234567", "3006660015").replace("Cali", "Jamundí"));
    await turno(tel, "sí confirmo", `¡Listo Rosa! ${ORDER(datos)}`);
    const pedido = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    chequear(
      "15a· 🔑 el pedido a oficina queda DESPACHABLE",
      pedido && store.listoParaDespachar(pedido) === true,
      store.textoDeRevision(pedido)
    );
    chequear("15a· con la referencia guardada", pedido && pedido.sede_referencia === "Terranova", `${pedido && pedido.sede_referencia}`);
    chequear("15a· y sin marca de sede pedida", pedido && !pedido.sede_pedida);
  }

  // ── 15b. La EXIGE en exclusiva → se conserva y se pide aclaración ─────────
  {
    const tel = "573006660016";
    const datos = {
      nombre: "Iván Soto", celular: "3006660016", ciudad: "Jamundí",
      direccion: "OFICINA Interrapidísimo - Terranova", color: "negro",
      talla: "L", unidades: 1, pago: "contraentrega", total: 82000,
    };
    await turno(tel, "hola", "¡Hola! ¿Para qué ciudad sería?");
    await turno(tel, "Jamundí", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Jamundí. Pásame nombre completo, dirección con barrio y celular");
    await turno(tel, "tiene que ser en la oficina de Terranova, si no es ahí no me sirve", "Entendido, lo registro así.");
    store.setPaused(tel, false);
    await turno(tel, "Iván Soto, 3006660016, talla L negra", CUADRO(82000).replace("Ana Gómez", "Iván Soto").replace("3001234567", "3006660016").replace("Cali", "Jamundí"));
    await turno(tel, "sí confirmo", `¡Listo Iván! ${ORDER(datos)}`);

    const pedido = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    chequear("15b· 🔑 exigir la sede SÍ frena el despacho", pedido && store.listoParaDespachar(pedido) === false, store.textoDeRevision(pedido));
    chequear("15b· y queda anotada como sede pedida", pedido && pedido.sede_pedida === "Terranova", `${pedido && pedido.sede_pedida}`);
    chequear(
      "15b· 🔑 sin cambiarle la dirección en silencio",
      pedido && /Terranova/.test(String(pedido.direccion)),
      `${pedido && pedido.direccion}`
    );
    chequear(
      "15b· el aviso explica que la asigna la transportadora",
      /la oficina la asigna la transportadora/.test(store.textoDeRevision(pedido)),
      store.textoDeRevision(pedido)
    );
    chequear(
      "15b· y al resolverlo queda despachable",
      store.listoParaDespachar({ ...pedido, sede_resuelta: true }) === true
    );
  }

  // ==========================================================================
  console.log("\n── 16. 🙋 «Solo» tiene que hablar del LUGAR, no de otra cosa ──");
  // 🔴 Reproducido: exigeSedeUnica() daba true para "Solo quiero un impermeable",
  // "¿Solo pago cuando llegue?" y "Solo la talla L". Y agent.js lo buscaba en
  // CUALQUIER mensaje del historial, así que un "solo" sobre la talla frenaba el
  // pedido si la dirección nombraba Terranova.
  // ==========================================================================

  const pedidoOficina = (nombre, cel) => ({
    nombre, celular: cel, ciudad: "Jamundí",
    direccion: "OFICINA Interrapidísimo - Terranova", color: "negro",
    talla: "L", unidades: 1, pago: "contraentrega", total: 82000,
  });
  const cuadroJamundi = (nombre, cel) =>
    CUADRO(82000).replace("Ana Gómez", nombre).replace("3001234567", cel).replace("Cali", "Jamundí");

  // ── 16a. Los tres «solo» que NO son del lugar ────────────────────────────
  {
    const tel = "573007770016";
    await turno(tel, "hola", "¡Hola! ¿Para qué ciudad sería?");
    await turno(tel, "Jamundí", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Jamundí. Pásame nombre completo, dirección con barrio y celular");
    // Los tres falsos positivos, dichos de verdad en la conversación.
    await turno(tel, "Solo quiero un impermeable", "¡Perfecto, uno entonces!");
    await turno(tel, "¿Solo pago cuando llegue?", "Así es, pagas contraentrega cuando lo recibes 📦");
    await turno(tel, "Solo la talla L", "¡Listo, talla L!");
    // Y nombra Terranova como referencia, sin exigirla.
    await turno(tel, "me lo manda a Terranova que me queda cerca", "¡Claro! Te lo enviamos a oficina de Interrapidísimo en Jamundí.");
    store.setPaused(tel, false);
    await turno(tel, "Hugo Prieto, 3007770016", cuadroJamundi("Hugo Prieto", "3007770016"));
    await turno(tel, "sí confirmo", `¡Listo Hugo! ${ORDER(pedidoOficina("Hugo Prieto", "3007770016"))}`);

    const pedido = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    chequear(
      "16a· 🔑 tres «solo» sobre cantidad, pago y talla NO frenan la sede",
      pedido && store.listoParaDespachar(pedido) === true,
      store.textoDeRevision(pedido)
    );
    chequear("16a· y no se marcó sede pedida", pedido && !pedido.sede_pedida, `sede_pedida=${pedido && pedido.sede_pedida}`);
    chequear("16a· la referencia sí se guarda", pedido && pedido.sede_referencia === "Terranova", `${pedido && pedido.sede_referencia}`);
  }

  // ── 16b. 🔑 El caso positivo: lo exige de verdad ──────────────────────────
  {
    const tel = "573007770017";
    await turno(tel, "hola", "¡Hola! ¿Para qué ciudad sería?");
    await turno(tel, "Jamundí", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Jamundí. Pásame nombre completo, dirección con barrio y celular");
    await turno(tel, "únicamente en Terranova; otra oficina no me sirve", "Entendido, lo anoto así.");
    store.setPaused(tel, false);
    await turno(tel, "Nora Quintero, 3007770017", cuadroJamundi("Nora Quintero", "3007770017"));
    await turno(tel, "sí confirmo", `¡Listo Nora! ${ORDER(pedidoOficina("Nora Quintero", "3007770017"))}`);

    const pedido = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    chequear("16b· 🔑 la exigencia SÍ frena el despacho", pedido && store.listoParaDespachar(pedido) === false, store.textoDeRevision(pedido));
    chequear("16b· con la sede anotada", pedido && pedido.sede_pedida === "Terranova", `${pedido && pedido.sede_pedida}`);
    chequear("16b· y la dirección intacta", pedido && /Terranova/.test(String(pedido.direccion)), `${pedido && pedido.direccion}`);
    chequear(
      "16b· el aviso explica quién asigna la oficina",
      /la oficina la asigna la transportadora/.test(store.textoDeRevision(pedido)),
      store.textoDeRevision(pedido)
    );
  }

  // ── 16c. 🔑 Y si DESPUÉS acepta la que asignen, queda resuelta ────────────
  {
    const tel = "573007770018";
    await turno(tel, "hola", "¡Hola! ¿Para qué ciudad sería?");
    await turno(tel, "Jamundí", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Jamundí. Pásame nombre completo, dirección con barrio y celular");
    // Primero la exige…
    await turno(tel, "tiene que ser en la oficina de Terranova", "Entendido.");
    store.setPaused(tel, false);
    // …se le explica, y la acepta.
    await turno(tel, "ah bueno, la que asignen está bien entonces", "¡Perfecto! Te compartimos la oficina asignada cuando tengamos la guía.");
    store.setPaused(tel, false);
    await turno(tel, "Omar Cifuentes, 3007770018", cuadroJamundi("Omar Cifuentes", "3007770018"));
    await turno(tel, "sí confirmo", `¡Listo Omar! ${ORDER(pedidoOficina("Omar Cifuentes", "3007770018"))}`);

    const pedido = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    chequear(
      "16c· 🔑 la exigencia anterior queda RESUELTA y se puede despachar",
      pedido && store.listoParaDespachar(pedido) === true,
      store.textoDeRevision(pedido)
    );
    chequear("16c· gana la última señal, no la primera", pedido && !pedido.sede_pedida, `sede_pedida=${pedido && pedido.sede_pedida}`);
    chequear("16c· y queda constancia de que la aceptó", pedido && pedido.sede_resuelta === true, `sede_resuelta=${pedido && pedido.sede_resuelta}`);
  }

  // ==========================================================================
  console.log("\n── 17. 📍 El municipio dicho en el saludo NO se pierde ──");
  // Caso real del 26-sep (datos cambiados). El cliente abrió con
  // "Hola buenos días, Pitalito Huila" — ahí ya había dicho su municipio— y el
  // recorrido lo perdió. Dos horas y media después preguntó "Cuánto es el precio" y
  // volvió a recibir "déjame confirmar el envío", con el chat mandado a un humano.
  // ==========================================================================
  {
    const tel = "573008880017";

    // 1️⃣ El saludo con el municipio adentro.
    const t1 = await turno(
      tel,
      "Hola buenos días, Pitalito Huila",
      "¡Hola! 🏍️ Es el conjunto de 4 piezas. Te queda en $85.000 en total puesto en Pitalito, y pagas al recibir 📦"
    );
    const cot1 = store.leerCotizacion(tel);
    chequear("17· 🔑 el municipio se identifica desde el saludo", Boolean(cot1) && /pitalito/i.test(String(cot1.ciudad)), JSON.stringify(cot1 && cot1.ciudad));
    chequear("17· con la tarifa predeterminada", cot1 && cot1.total === 85000, `${cot1 && cot1.total}`);
    chequear(
      "17· 🔑 y marcada reconocida:false — no se presenta como flete medido",
      cot1 && cot1.reconocida === false,
      `reconocida=${cot1 && cot1.reconocida}`
    );
    chequear("17· el prompt avisa que no está en el tarifario", /NO está en el tarifario/.test(t1.prompts[0] || ""), "sin el aviso el modelo lo dice como si fuera medido");
    chequear("17· y NO se derivó a un humano", t1.revisionHumana === null, JSON.stringify(t1.revisionHumana));

    // 2️⃣ "Gracias" — un mensaje que no dice nada del destino.
    await turno(tel, "Gracias", "¡Con gusto! ¿Te ayudo con la talla?");
    const cot2 = store.leerCotizacion(tel);
    chequear("17· «Gracias» no borra el destino", cot2 && /pitalito/i.test(String(cot2.ciudad)), JSON.stringify(cot2 && cot2.ciudad));

    // 3️⃣ Y horas después vuelve a preguntar el precio.
    const t3 = await turno(
      tel,
      "Cuánto es el precio",
      "Te queda en $85.000 en total puesto en Pitalito, y pagas al recibir 📦"
    );
    chequear(
      "17· 🔑 la pregunta posterior SÍ recibe el precio",
      /\$85\.000/.test(t3.reply),
      `salió: ${t3.reply}`
    );
    chequear(
      "17· 🔑 y NO vuelve a salir «déjame confirmar el envío»",
      !/confirmarte bien el valor del envío/i.test(t3.reply),
      `salió: ${t3.reply}`
    );
    chequear("17· 🔑 ni se deriva a un humano", t3.revisionHumana === null, JSON.stringify(t3.revisionHumana));
    chequear("17· el chat NO quedó en pausa", !store.isPaused(tel));
  }

  // ==========================================================================
  console.log("\n── 18. 📍 Sin ciudad se PREGUNTA, no se escala ──");
  // La otra mitad del caso: cuando de verdad no hay destino, el bot pide la ciudad.
  // Mandarlo a una persona por un dato que el bot puede pedir deja al cliente
  // esperando por nada.
  // ==========================================================================
  {
    const tel = "573008880018";
    const t = await turno(
      tel,
      "buenas, cuánto vale?",
      // El modelo intenta un total sin destino: la etapa 5 lo rechaza dos veces.
      "Te queda en $82.000 en total.",
      "Te queda en $82.000 en total."
    );
    chequear("18· 🔑 se le PREGUNTA la ciudad", /qu[eé] ciudad/i.test(t.reply), `salió: ${t.reply}`);
    chequear("18· 🔑 y NO se deriva a un humano", t.revisionHumana === null, JSON.stringify(t.revisionHumana));
    chequear("18· el chat sigue con el bot", !store.isPaused(tel));

    // Y varios destinos siguen pidiendo aclaración, sin elegir uno.
    const tel2 = "573008880019";
    const t2 = await turno(
      tel2,
      "cuánto a Cali y cuánto a Pasto?",
      "Te queda en $82.000 en total.",
      "Te queda en $82.000 en total."
    );
    chequear("18· 🔑 con varios destinos pregunta cuál", /cu[aá]l de esas ciudades/i.test(t2.reply), `salió: ${t2.reply}`);
    chequear("18· sin elegir uno por su cuenta", !/\$82\.000|\$85\.000/.test(t2.reply), `salió: ${t2.reply}`);
    chequear("18· y tampoco escala", t2.revisionHumana === null, JSON.stringify(t2.revisionHumana));
  }

  // ==========================================================================
  console.log("\n── 19. 🛡️ «estoy en el trabajo» NO es un municipio cotizable ──");
  // Reportado sobre f213031: `destinoDelHilo({messages:[]}, "estoy en el trabajo")`
  // devolvía ciudad:"el trabajo" y `calcular()` autorizaba $85.000. Un lugar donde
  // el cliente ESTÁ no es un destino de despacho: hay que pedirle la ciudad,
  // conservando el reconocimiento de los municipios válidos.
  // ==========================================================================
  {
    const tel = "573008880020";
    const t = await turno(
      tel,
      "estoy en el trabajo",
      // El modelo intenta cotizar: la etapa 5 lo rechaza las dos veces.
      "Te queda en $85.000 en total puesto en el trabajo.",
      "Te queda en $85.000 en total puesto en el trabajo."
    );
    chequear("19· 🔑 no sale ningún precio sobre un lugar genérico", !/\$85\.000|\$82\.000/.test(t.reply), `salió: ${t.reply}`);
    chequear("19· 🔑 se le PREGUNTA la ciudad", /qu[eé] ciudad/i.test(t.reply), `salió: ${t.reply}`);
    chequear(
      "19· 🔑 y NO se guardó una cotización de «el trabajo»",
      store.leerCotizacion(tel) === null || !/trabajo/i.test(String((store.leerCotizacion(tel) || {}).ciudad)),
      JSON.stringify(store.leerCotizacion(tel))
    );
    chequear("19· sin derivar a un humano", t.revisionHumana === null, JSON.stringify(t.revisionHumana));
    chequear("19· el chat sigue con el bot", !store.isPaused(tel));

    // 🔑 Y en el turno siguiente, cuando SÍ dice el municipio, se cotiza normal.
    const t2 = await turno(
      tel,
      "ah perdón, estoy en Pitalito Huila",
      "Te queda en $85.000 en total puesto en Pitalito, y pagas al recibir 📦"
    );
    const cot = store.leerCotizacion(tel);
    chequear("19· 🔑 el municipio de verdad sí se reconoce", Boolean(cot) && /pitalito/i.test(String(cot.ciudad)), JSON.stringify(cot && cot.ciudad));
    chequear("19· con la tarifa predeterminada", cot && cot.total === 85000, `${cot && cot.total}`);
    chequear("19· y el precio llega al cliente", /\$85\.000/.test(t2.reply), `salió: ${t2.reply}`);
  }

  // ==========================================================================
  console.log("\n── 20. 🔁 El destino se recupera del historial, sin cotización guardada ──");
  // Reportado sobre f213031: con el historial de Padrino ya en el disco —el bot
  // pregunta la ciudad, el cliente contesta "Hola buenos días, Pitalito Huila", el
  // bot responde con esperas, el cliente dice "Gracias"— y SIN cotización guardada,
  // el turno "Cuánto es el precio" seguía devolviendo `no_hay`.
  //
  // 🔑 El historial se siembra a mano a propósito: así son AHORA los chats que ya
  // están en producción, abiertos por la versión que perdía el municipio. Si la
  // recuperación solo funcionara en chats nuevos, esos clientes seguirían colgados.
  // ==========================================================================
  {
    const tel = "573008880021";
    store.pushMsg(tel, "user", "Buenas");
    store.pushMsg(tel, "assistant", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    store.pushMsg(tel, "user", "Hola buenos días, Pitalito Huila");
    store.pushMsg(tel, "assistant", "Permíteme confirmarte bien el valor del envío.");
    store.pushMsg(tel, "user", "Gracias");
    store.pushMsg(tel, "assistant", "Con gusto, ya te confirmo.");
    chequear("20· el chat arranca SIN cotización guardada", store.leerCotizacion(tel) === null, JSON.stringify(store.leerCotizacion(tel)));

    const t = await turno(
      tel,
      "Cuánto es el precio",
      "Te queda en $85.000 en total puesto en Pitalito, y pagas al recibir 📦"
    );
    chequear("20· 🔑 el destino se recupera y el precio sale", /\$85\.000/.test(t.reply), `salió: ${t.reply}`);
    chequear(
      "20· 🔑 NO se repite «déjame confirmar el envío»",
      !/confirmarte bien el valor del env[ií]o/i.test(t.reply),
      `salió: ${t.reply}`
    );
    chequear("20· 🔑 ni se deriva a un humano", t.revisionHumana === null, JSON.stringify(t.revisionHumana));
    chequear("20· el chat sigue con el bot", !store.isPaused(tel));
    const cot = store.leerCotizacion(tel);
    chequear("20· la cotización queda sobre Pitalito", Boolean(cot) && /pitalito/i.test(String(cot.ciudad)), JSON.stringify(cot && cot.ciudad));
    chequear("20· con la tarifa predeterminada", cot && cot.total === 85000, `${cot && cot.total}`);
    chequear("20· y marcada reconocida:false", cot && cot.reconocida === false, `reconocida=${cot && cot.reconocida}`);

    // 🔑 Una corrección posterior manda sobre lo que dijo antes.
    const tel2 = "573008880022";
    store.pushMsg(tel2, "user", "Buenas");
    store.pushMsg(tel2, "assistant", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    store.pushMsg(tel2, "user", "Pitalito Huila");
    store.pushMsg(tel2, "assistant", "Permíteme confirmarte el envío.");
    store.pushMsg(tel2, "user", "no, mejor para Garzón Huila");
    store.pushMsg(tel2, "assistant", "Anotado.");
    const t2 = await turno(tel2, "cuánto queda", "Te queda en $85.000 en total puesto en Garzón, y pagas al recibir 📦");
    const cot2 = store.leerCotizacion(tel2);
    chequear("20· 🔑 gana la corrección posterior, no la primera ciudad", Boolean(cot2) && /garz[oó]n/i.test(String(cot2.ciudad)), JSON.stringify(cot2 && cot2.ciudad));
    chequear("20· y el precio sale sobre esa", /\$85\.000/.test(t2.reply), `salió: ${t2.reply}`);

    // 🔑 Un historial donde el cliente nunca dijo un municipio NO se rellena a dedo.
    const tel3 = "573008880023";
    store.pushMsg(tel3, "user", "Buenas");
    store.pushMsg(tel3, "assistant", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    store.pushMsg(tel3, "user", "estoy en el trabajo, después te digo");
    store.pushMsg(tel3, "assistant", "Claro, cuando puedas me dices.");
    const t3 = await turno(
      tel3,
      "cuánto es",
      "Te queda en $85.000 en total.",
      "Te queda en $85.000 en total."
    );
    chequear("20· 🔑 sin municipio en el historial se PREGUNTA", /qu[eé] ciudad/i.test(t3.reply), `salió: ${t3.reply}`);
    chequear("20· sin inventar un precio", !/\$85\.000|\$82\.000/.test(t3.reply), `salió: ${t3.reply}`);
    chequear("20· y sin escalar", t3.revisionHumana === null, JSON.stringify(t3.revisionHumana));
  }

  // ==========================================================================
  console.log("\n── 21. 🧍 Un APELLIDO no cambia el destino (caso José Bello, 26-sep 13:12) ──");
  // El cliente tenía su destino en San Onofre, Sucre, y mandó en un solo mensaje
  // "José Bello, 3009990024, San Onofre, entrega en oficina". La cotización se pasó
  // sola a Bello y el total bajó de $85.000 a $83.000; el pedido quedó con San
  // Onofre y la cotización con Bello, así que quedó frenado.
  //
  // 🔎 El mecanismo: `ciudadesEn` busca nombres del tarifario en CUALQUIER parte del
  // mensaje y es la primera prioridad. "Bello" está en el tarifario y "San Onofre"
  // no, así que de ese mensaje salía una sola ciudad: el apellido.
  // ==========================================================================
  {
    const tel = "573008880024";
    const CUADRO_SO = (nombre, cel) =>
      `Confirmemos tu pedido ✅\nNombre: ${nombre}\nCelular: ${cel}\nCiudad: San Onofre\n` +
      `Dirección: oficina de Interrapidísimo\nColor de la franja: negro\nTalla: L\n` +
      `Pago: contraentrega\nTOTAL a pagar al recibir: $85.000\n` +
      `¿Está todo bien? Respóndeme «SÍ CONFIRMO» y lo despacho 🏍️`;

    await turno(tel, "hola, cuánto vale?", "¡Hola! 🏍️ El conjunto de 4 piezas. ¿Para qué ciudad sería el envío?");
    const t2 = await turno(
      tel,
      "San Onofre, Sucre",
      "Te queda en $85.000 en total puesto en San Onofre, y pagas al recibir 📦 Pásame nombre completo, dirección con barrio y celular"
    );
    const cotAntes = store.leerCotizacion(tel);
    chequear("21· el destino queda establecido en San Onofre", cotAntes && /san onofre/i.test(cotAntes.ciudad), JSON.stringify(cotAntes && cotAntes.ciudad));
    chequear("21· con su total de $85.000", cotAntes && cotAntes.total === 85000, `${cotAntes && cotAntes.total}`);
    chequear("21· y el cliente lo ve", /\$85\.000/.test(t2.reply), `salió: ${t2.reply}`);

    // 🔴 EL MENSAJE DEL CASO: nombre + celular + ciudad + oficina, todo junto.
    const t3 = await turno(tel, "José Bello, 3009990024, San Onofre, entrega en oficina", CUADRO_SO("José Bello", "3009990024"));
    const cotDespues = store.leerCotizacion(tel);
    chequear(
      "21· 🔑 el apellido «Bello» NO se convierte en el destino",
      cotDespues && /san onofre/i.test(cotDespues.ciudad),
      JSON.stringify(cotDespues && cotDespues.ciudad)
    );
    chequear("21· 🔑 y el total NO baja a $83.000", cotDespues && cotDespues.total === 85000, `${cotDespues && cotDespues.total}`);
    chequear("21· el cuadro sale con su total de verdad", /\$85\.000/.test(t3.reply), `salió: ${t3.reply}`);
    chequear("21· 🔑 y el cuadro NO sale sin monto", !/TOTAL[^$\n]{0,40}\n/.test(t3.reply), `salió: ${t3.reply}`);

    // Talla y color tampoco lo mueven.
    await turno(tel, "la talla L y color negro", "¡Perfecto! Talla L, franja negra ✅");
    const cotTalla = store.leerCotizacion(tel);
    chequear("21· talla y color no mueven el destino", cotTalla && /san onofre/i.test(cotTalla.ciudad), JSON.stringify(cotTalla && cotTalla.ciudad));

    await turno(
      tel,
      "sí confirmo",
      `¡Listo José! ${ORDER({
        nombre: "José Bello", celular: "3009990024", ciudad: "San Onofre",
        direccion: "OFICINA Interrapidísimo - San Onofre", color: "negro", talla: "L",
        unidades: 1, pago: "contraentrega", total: 85000,
      })}`
    );
    const pedido = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    chequear("21· 🔑 el pedido queda con San Onofre", pedido && /san onofre/i.test(pedido.ciudad), JSON.stringify(pedido && pedido.ciudad));
    chequear("21· con el total correcto", pedido && pedido.total === 85000, `${pedido && pedido.total}`);
    chequear(
      "21· 🔑 y SE PUEDE DESPACHAR: ya no hay ciudad_distinta",
      pedido && store.listoParaDespachar(pedido) === true,
      store.textoDeRevision(pedido)
    );
  }

  // ==========================================================================
  console.log("\n── 22. 🚚 La TRANSPORTADORA no es un municipio (caso Yarumal, 26-sep 14:13) ──");
  // El cliente aceptó el pedido y quedó bloqueado porque la cotización tenía
  // "Interrapidísimo" como ciudad mientras el pedido decía Yarumal. Terminó
  // esperando otra verificación del envío.
  //
  // ⚠️ Esta sí es una regresión de la entrega #168: aparece en f213031 y no en
  // 2d382fc. "en Interrapidísimo" es preposición de lugar + nombre propio, que era
  // justo la señal que se había empezado a aceptar.
  // ==========================================================================
  {
    const tel = "573008880025";
    const CUADRO_YA = `Confirmemos tu pedido ✅\nNombre: Eduardo Silva\nCelular: 3002223344\nCiudad: Yarumal\n` +
      `Dirección: oficina de Interrapidísimo\nColor de la franja: azul\nTalla: XL\n` +
      `Pago: contraentrega\nTOTAL a pagar al recibir: $82.000\n` +
      `¿Está todo bien? Respóndeme «SÍ CONFIRMO» y lo despacho 🏍️`;

    await turno(tel, "buenas", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel, "Yarumal, Antioquia", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Yarumal. ¿Lo quieres a tu dirección o a oficina?");
    const cotYa = store.leerCotizacion(tel);
    chequear("22· el destino queda en Yarumal", cotYa && /yarumal/i.test(cotYa.ciudad), JSON.stringify(cotYa && cotYa.ciudad));

    // 🔴 EL MENSAJE DEL CASO: elige la transportadora.
    const t3 = await turno(tel, "en Interrapidísimo", "¡Claro! Te lo enviamos a oficina de Interrapidísimo en Yarumal 📦 ¿Me confirmas tu celular?");
    store.setPaused(tel, false);
    const cotTras = store.leerCotizacion(tel);
    chequear(
      "22· 🔑 «Interrapidísimo» NO se convierte en la ciudad",
      cotTras && /yarumal/i.test(cotTras.ciudad),
      JSON.stringify(cotTras && cotTras.ciudad)
    );
    chequear("22· y el total sigue siendo el de Yarumal", cotTras && cotTras.total === 82000, `${cotTras && cotTras.total}`);
    chequear("22· sin derivar a un humano por esto", t3.revisionHumana === null, JSON.stringify(t3.revisionHumana));

    await turno(tel, "3002223344", CUADRO_YA);
    const cotCel = store.leerCotizacion(tel);
    chequear("22· el celular tampoco mueve el destino", cotCel && /yarumal/i.test(cotCel.ciudad), JSON.stringify(cotCel && cotCel.ciudad));

    await turno(
      tel,
      "sí confirmo",
      `¡Listo Eduardo! ${ORDER({
        nombre: "Eduardo Silva", celular: "3002223344", ciudad: "Yarumal",
        direccion: "OFICINA Interrapidísimo - Yarumal", color: "azul", talla: "XL",
        unidades: 1, pago: "contraentrega", total: 82000,
      })}`
    );
    const pedido = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    chequear("22· 🔑 el pedido queda con Yarumal", pedido && /yarumal/i.test(pedido.ciudad), JSON.stringify(pedido && pedido.ciudad));
    chequear(
      "22· 🔑 y SE PUEDE DESPACHAR: ya no queda esperando otra verificación",
      pedido && store.listoParaDespachar(pedido) === true,
      store.textoDeRevision(pedido)
    );
  }

  // ==========================================================================
  console.log("\n── 23. 🔀 Un cambio REAL de destino sí se reconoce y se recalcula ──");
  // La otra mitad de la regla: no se prohíbe Bello. Sigue siendo una ciudad válida
  // cuando el cliente pide enviar allí. Si esto no funcionara, el arreglo de arriba
  // habría cambiado un defecto por otro peor: no poder cambiar de ciudad.
  // ==========================================================================
  {
    const tel = "573008880026";
    await turno(tel, "hola", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel, "San Onofre, Sucre", "Te queda en $85.000 en total puesto en San Onofre 📦 Pásame nombre completo, dirección con barrio y celular");

    const t = await turno(tel, "no, mejor envíalo a Bello", "Te queda en $83.000 en total: $59.900 el conjunto + $23.100 de envío a Bello 📦");
    const cot = store.leerCotizacion(tel);
    chequear("23· 🔑 el cambio explícito SÍ cambia el destino", cot && /bello/i.test(cot.ciudad), JSON.stringify(cot && cot.ciudad));
    chequear("23· 🔑 y recalcula el total a $83.000", cot && cot.total === 83000, `${cot && cot.total}`);
    chequear("23· el cliente recibe el total nuevo", /\$83\.000/.test(t.reply), `salió: ${t.reply}`);

    // 🤔 Y la DUDA de verdad: el bot pidió el nombre y llegó «Bello» a secas.
    const tel2 = "573008880027";
    await turno(tel2, "hola", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel2, "San Onofre, Sucre", "Te queda en $85.000 en total puesto en San Onofre 📦 Pásame nombre completo, dirección con barrio y celular");
    const t2 = await turno(tel2, "Bello", "¿Me confirmas la ciudad del envío?", "¿Me confirmas la ciudad del envío?");
    const cot2 = store.leerCotizacion(tel2);
    chequear(
      "23· 🔑 ante la duda NO sobrescribe la ciudad en silencio",
      cot2 && /san onofre/i.test(cot2.ciudad),
      JSON.stringify(cot2 && cot2.ciudad)
    );
    chequear("23· y el total guardado sigue intacto", cot2 && cot2.total === 85000, `${cot2 && cot2.total}`);
    chequear("23· 🔑 se le PREGUNTA en vez de adivinar", /ciudad/i.test(t2.reply), `salió: ${t2.reply}`);
    chequear("23· sin escalar a un humano", t2.revisionHumana === null, JSON.stringify(t2.revisionHumana));
  }

  // ==========================================================================
  console.log("\n── 24. 🧾 No se pide confirmar un resumen SIN TOTAL (caso 26-sep 13:16) ──");
  // Al cliente le llegó el cuadro con sus datos, "TOTAL a pagar al recibir" sin
  // ninguna cifra, y pidiéndole «SÍ CONFIRMO». Se le pidió confirmar un pedido sin
  // decirle cuánto paga.
  // ==========================================================================
  {
    // ── a. Con cotización válida: sale el total, no un cuadro mutilado ────────
    const tel = "573008880028";
    const CUADRO_SIN_TOTAL =
      `Confirmemos tu pedido ✅\nNombre: Marta Ríos\nCelular: 3004445566\nCiudad: San Onofre\n` +
      `Dirección: Cra 5 #4-3 barrio Centro\nColor de la franja: rojo\nTalla: M\n` +
      `Pago: contraentrega\nTOTAL a pagar al recibir\n` +
      `¿Está todo bien? Respóndeme «SÍ CONFIRMO» y lo despacho 🏍️`;

    await turno(tel, "hola", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel, "San Onofre, Sucre", "Te queda en $85.000 en total puesto en San Onofre 📦 Pásame nombre completo, dirección con barrio y celular");
    const t = await turno(tel, "Marta Ríos, 3004445566, Cra 5 #4-3 barrio Centro", CUADRO_SIN_TOTAL, CUADRO_SIN_TOTAL);

    chequear(
      "24a· 🔑 el resumen sin monto NO sale pidiendo «SÍ CONFIRMO»",
      !/S[IÍ]\s*CONFIRMO/i.test(t.reply),
      `salió: ${t.reply}`
    );
    chequear("24a· 🔑 y lo que sale SÍ trae el total", /\$85\.000/.test(t.reply), `salió: ${t.reply}`);
    chequear("24a· no se guardó ningún pedido de ese turno", store.todosLosPedidos().filter((p) => p.telefono_chat === tel).length === 0);
    chequear("24a· y la cotización sigue sobre San Onofre", /san onofre/i.test(String((store.leerCotizacion(tel) || {}).ciudad)));

    // ── b. Sin cotización válida: se aclara lo que falta ─────────────────────
    const tel2 = "573008880029";
    const CUADRO_SIN_CIUDAD =
      `Confirmemos tu pedido ✅\nNombre: Pedro Nieto\nCelular: 3005556677\n` +
      `Color de la franja: negro\nTalla: L\nPago: contraentrega\nTOTAL a pagar al recibir\n` +
      `¿Está todo bien? Respóndeme «SÍ CONFIRMO» y lo despacho 🏍️`;
    const t2 = await turno(tel2, "Pedro Nieto, 3005556677, talla L negra", CUADRO_SIN_CIUDAD, CUADRO_SIN_CIUDAD);

    chequear("24b· 🔑 tampoco pide «SÍ CONFIRMO» sin cotización", !/S[IÍ]\s*CONFIRMO/i.test(t2.reply), `salió: ${t2.reply}`);
    chequear("24b· 🔑 y ACLARA lo que falta: la ciudad", /qu[eé] ciudad/i.test(t2.reply), `salió: ${t2.reply}`);
    chequear("24b· sin inventar ningún total", !/\$8[0-9]\.000/.test(t2.reply), `salió: ${t2.reply}`);
    chequear("24b· sin derivar a un humano", t2.revisionHumana === null, JSON.stringify(t2.revisionHumana));
    chequear("24b· y sin guardar pedido", store.todosLosPedidos().filter((p) => p.telefono_chat === tel2).length === 0);

    // ── c. 🔑 Y el cuadro CON su total sigue saliendo igual que siempre ───────
    const tel3 = "573008880030";
    await turno(tel3, "hola", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel3, "Cali", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Cali 📦 Pásame nombre completo, dirección con barrio y celular");
    const t3 = await turno(tel3, "Ana Gómez, 3001234567, Cra 1 #2-3 barrio Centro, talla L roja", CUADRO(82000));
    chequear("24c· 🔑 el cuadro con total SÍ sale y pide la confirmación", /S[IÍ]\s*CONFIRMO/i.test(t3.reply), `salió: ${t3.reply}`);
    chequear("24c· con su monto", /\$82\.000/.test(t3.reply), `salió: ${t3.reply}`);
  }

  // ==========================================================================
  console.log("\n── 25. 🧍 LA FRASE REAL de José, tal como la escribió ──");
  // 🔴 LO QUE SE ESCAPÓ EN EL PR #170. La prueba §21 usaba
  // "José Bello, 3001234567, San Onofre, entrega en oficina" y pasaba, pero la frase
  // real del cliente era otra y seguía fallando:
  //
  //   "Jose bello San onofre Sucre 3001234567 Melo envía ala oficina"  → ciudad "bello"
  //
  // Al escribir la prueba sin "Sucre" le quité al caso justo la condición que lo
  // hacía fallar: quedó verde sobre un mensaje que ya no era el del cliente.
  //
  // 🔎 El mecanismo: `senalDeDestinoPara` preguntaba `departamentoEn(texto)` sobre el
  // mensaje COMPLETO, sin atarlo al municipio candidato. "Sucre" —el departamento de
  // San Onofre— legitimaba "bello", que estaba diez palabras antes y era el apellido.
  //
  // ⚠️ Acá se conserva la frase con su forma y sus typos ("ala oficina", "bello" en
  // minúscula, sin comas). Solo se cambian el nombre de pila y el celular. El
  // apellido "bello" se mantiene a propósito: ES el mecanismo del caso.
  // ==========================================================================
  {
    const tel = "573008880031";
    const CEL = "3009990031";
    const FRASE = `Pedro bello San onofre Sucre ${CEL} Nieto envía ala oficina`;
    const CUADRO_SO =
      `Confirmemos tu pedido ✅\nNombre: Pedro Bello Nieto\nCelular: ${CEL}\nCiudad: San Onofre\n` +
      `Dirección: oficina de Interrapidísimo\nColor de la franja: negro\nTalla: L\n` +
      `Pago: contraentrega\nTOTAL a pagar al recibir: $85.000\n` +
      `¿Está todo bien? Respóndeme «SÍ CONFIRMO» y lo despacho 🏍️`;

    await turno(tel, "hola, cuánto vale?", "¡Hola! 🏍️ Es el conjunto de 4 piezas. ¿Para qué ciudad sería el envío?");
    await turno(tel, "San onofre Sucre", "Te queda en $85.000 en total puesto en San onofre 📦 Pásame nombre completo, dirección con barrio y celular");
    const cotAntes = store.leerCotizacion(tel);
    chequear("25· el destino queda establecido en San Onofre", cotAntes && /san\s*onofre/i.test(cotAntes.ciudad), JSON.stringify(cotAntes && cotAntes.ciudad));
    chequear("25· 🔑 y SIN el departamento pegado", cotAntes && !/sucre/i.test(cotAntes.ciudad), JSON.stringify(cotAntes && cotAntes.ciudad));
    chequear("25· con su total de $85.000", cotAntes && cotAntes.total === 85000, `${cotAntes && cotAntes.total}`);

    // 🔴 LA FRASE DEL CASO.
    const t = await turno(tel, FRASE, CUADRO_SO);
    const cot = store.leerCotizacion(tel);
    chequear("25· 🔑 EL CASO: la cotización sigue en San Onofre", cot && /san\s*onofre/i.test(cot.ciudad), JSON.stringify(cot && cot.ciudad));
    chequear("25· 🔑 y NO se pasó a «bello»", cot && !/^bello$/i.test(String(cot.ciudad).trim()), JSON.stringify(cot && cot.ciudad));
    chequear("25· 🔑 el total sigue en $85.000, no baja a $83.000", cot && cot.total === 85000, `${cot && cot.total}`);
    chequear("25· el cliente ve su total", /\$85\.000/.test(t.reply), `salió: ${t.reply}`);
    chequear("25· y NO ve el de otra ciudad", !/\$83\.000/.test(t.reply), `salió: ${t.reply}`);

    await turno(
      tel,
      "sí confirmo",
      `¡Listo Pedro! ${ORDER({
        nombre: "Pedro Bello Nieto", celular: CEL, ciudad: "San Onofre",
        direccion: "OFICINA Interrapidísimo - San Onofre", color: "negro", talla: "L",
        unidades: 1, pago: "contraentrega", total: 85000,
      })}`
    );
    const pedido = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    chequear("25· 🔑 el pedido queda con San Onofre", pedido && /san onofre/i.test(pedido.ciudad), JSON.stringify(pedido && pedido.ciudad));
    chequear("25· con el total correcto", pedido && pedido.total === 85000, `${pedido && pedido.total}`);
    chequear(
      "25· 🔑 y SE PUEDE DESPACHAR",
      pedido && store.listoParaDespachar(pedido) === true,
      store.textoDeRevision(pedido)
    );
  }

  // ==========================================================================
  console.log("\n── 26. 🤔 El departamento pegado al apellido: se PREGUNTA ──");
  // La variante sin la ciudad: "Pedro bello Sucre 3009990032 oficina". El
  // departamento queda pegado al nombre del tarifario, así que podría ser un
  // destino… o el apellido más el departamento de la ciudad que ya tenía. No se
  // puede distinguir sin la tabla de municipios por departamento, que no existe acá.
  //
  // 🔑 Se pregunta. Lo que NO se hace es tomar Bello en silencio y cobrarle $2.000
  // menos sobre una ciudad a la que el paquete no va.
  // ==========================================================================
  {
    const tel = "573008880032";
    await turno(tel, "hola", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel, "San onofre Sucre", "Te queda en $85.000 en total puesto en San onofre 📦 Pásame nombre completo, dirección con barrio y celular");

    const t = await turno(
      tel,
      "Pedro bello Sucre 3009990032 oficina",
      "Te queda en $83.000 en total puesto en Bello 📦",
      "Te queda en $83.000 en total puesto en Bello 📦"
    );
    chequear("26· 🔑 NO sale el total de Bello", !/\$83\.000/.test(t.reply), `salió: ${t.reply}`);
    chequear("26· 🔑 se le PREGUNTA la ciudad", /qu[eé] ciudad/i.test(t.reply), `salió: ${t.reply}`);
    const cot = store.leerCotizacion(tel);
    chequear("26· 🔑 y la cotización guardada NO se sobrescribe", cot && /san\s*onofre/i.test(cot.ciudad), JSON.stringify(cot && cot.ciudad));
    chequear("26· con su total intacto", cot && cot.total === 85000, `${cot && cot.total}`);
    chequear("26· sin derivar a un humano", t.revisionHumana === null, JSON.stringify(t.revisionHumana));
    chequear("26· y sin guardar pedido", store.todosLosPedidos().filter((p) => p.telefono_chat === tel).length === 0);
  }

  // ==========================================================================
  console.log("\n── 27. 🔀 «Bello, Antioquia» sigue siendo un cambio válido ──");
  // No se prohíbe Bello. Si esto no funcionara, el arreglo habría cambiado un
  // defecto por otro peor: no poder cambiar de ciudad.
  // ==========================================================================
  {
    const tel = "573008880033";
    await turno(tel, "hola", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel, "San onofre Sucre", "Te queda en $85.000 en total puesto en San onofre 📦 Pásame nombre completo, dirección con barrio y celular");

    const t = await turno(tel, "Bello Antioquia", "Te queda en $83.000 en total: $59.900 el conjunto + $23.100 de envío a Bello 📦");
    const cot = store.leerCotizacion(tel);
    chequear("27· 🔑 el cambio auténtico SÍ cambia el destino", cot && /bello/i.test(cot.ciudad), JSON.stringify(cot && cot.ciudad));
    chequear("27· 🔑 y recalcula a $83.000", cot && cot.total === 83000, `${cot && cot.total}`);
    chequear("27· el cliente recibe el total nuevo", /\$83\.000/.test(t.reply), `salió: ${t.reply}`);
    chequear("27· sin el departamento pegado", cot && !/antioquia/i.test(cot.ciudad), JSON.stringify(cot && cot.ciudad));

    // Y dicho como corrección en medio de los datos, también.
    const tel2 = "573008880034";
    await turno(tel2, "hola", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel2, "San onofre Sucre", "Te queda en $85.000 en total puesto en San onofre 📦 Pásame nombre completo, dirección con barrio y celular");
    const t2 = await turno(tel2, "Pedro Nieto 3009990034 mejor envíalo a Bello Antioquia", "Te queda en $83.000 en total: $59.900 el conjunto + $23.100 de envío a Bello 📦");
    const cot2 = store.leerCotizacion(tel2);
    chequear("27· 🔑 la corrección dentro de los datos también vale", cot2 && /bello/i.test(cot2.ciudad), JSON.stringify(cot2 && cot2.ciudad));
    chequear("27· con su total recalculado", cot2 && cot2.total === 83000, `${cot2 && cot2.total}`);
    chequear("27· y el cliente lo ve", /\$83\.000/.test(t2.reply), `salió: ${t2.reply}`);
  }

  // ==========================================================================
  console.log("\n── 28. 🏷️ «Madrid» y «Madrid, Cundinamarca» son el MISMO destino (caso Diana) ──");
  // Diana cerró: Madrid, 2 unidades 2XL, $133.000, y contestó "Si". El pedido quedó
  // registrado y pendiente de despacho, pero marcado PRECIO NO CUADRA, y el bot le
  // frenó el cierre mandándola a esperar una verificación que no hacía falta.
  //
  // 🔎 Nacía de una IGUALDAD DE CADENAS en `verificarPedido`:
  //   normalizar("Madrid, Cundinamarca") = "MADRID CUNDINAMARCA" ≠ "MADRID"
  // El modelo escribió el departamento en el pedido —la clienta lo había dicho así—
  // y la cotización tenía el municipio pelado, que es como lo deja #171.
  // ==========================================================================
  {
    const tel = "573008880035";
    const CEL = "3009990035";
    const CUADRO_MADRID =
      `Confirmemos tu pedido ✅\nNombre: Diana Rueda\nCelular: ${CEL}\nCiudad: Madrid, Cundinamarca\n` +
      `Dirección: Cra 4 #5-6 barrio Centro\nColor de la franja: negro\nTalla: 2XL\n` +
      `Pago: contraentrega\nTOTAL a pagar al recibir: $133.000\n` +
      `¿Está todo bien? Respóndeme «SÍ CONFIRMO» y lo despacho 🏍️`;

    await turno(tel, "hola, cuánto vale?", "¡Hola! 🏍️ Es el conjunto de 4 piezas. ¿Para qué ciudad sería el envío?");
    await turno(tel, "Madrid Cundinamarca", "Te queda en $73.000 en total puesto en Madrid 📦 ¿Cuántos conjuntos querés?");
    const cot1 = store.leerCotizacion(tel);
    chequear("28· la cotización queda sobre Madrid, sin el departamento", cot1 && cot1.ciudad === "Madrid", JSON.stringify(cot1 && cot1.ciudad));

    await turno(tel, "quiero 2 conjuntos, los dos en talla 2XL", "¡Listo! Los dos conjuntos te quedan en $133.000 en total, y pagas al recibir 📦 Pásame nombre completo, dirección con barrio y celular");
    const cot2 = store.leerCotizacion(tel);
    chequear("28· con 2 unidades", cot2 && cot2.uds === 2, `uds=${cot2 && cot2.uds}`);
    chequear("28· y el total de Diana, $133.000", cot2 && cot2.total === 133000, `${cot2 && cot2.total}`);

    await turno(tel, `Diana Rueda, ${CEL}, Cra 4 #5-6 barrio Centro, franja negra`, CUADRO_MADRID);

    // 🔑 Y contesta "Si", como lo hizo ella.
    const t = await turno(
      tel,
      "Si",
      // ⚠️ La respuesta AFIRMA el cierre a propósito: es lo que hace que, si el
      // pedido queda marcado, `afirmaCierre` la reemplace por `respuestaEnRevision`
      // y el chat se pause. Sin eso, la comprobación del cierre no demostraría nada.
      //
      // ⚠️ Y NO dice "sale hoy": eso es una promesa de fecha sin respaldo, y la regla
      // que la corrige —de una entrega anterior— pausaba el chat por su cuenta y
      // ensuciaba lo que esta prueba quiere medir.
      `¡Gracias por tu compra, Diana! Tu pedido quedó registrado ✅ ${ORDER({
        nombre: "Diana Rueda", celular: CEL, ciudad: "Madrid, Cundinamarca",
        direccion: "Cra 4 #5-6 barrio Centro", color: "negro", talla: "2XL",
        unidades: 2, pago: "contraentrega", total: 133000,
      })}`
    );

    const pedido = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    chequear("28· el pedido queda registrado", Boolean(pedido), "no se guardó");
    chequear("28· con su total de $133.000", pedido && pedido.total === 133000, `${pedido && pedido.total}`);
    chequear("28· y con las 2 unidades", pedido && Number(pedido.unidades) === 2, `${pedido && pedido.unidades}`);
    chequear(
      "28· 🔑 EL CASO: NO queda marcado como precio que no cuadra",
      pedido && !pedido.precio_no_cuadra,
      `motivo_precio=${pedido && pedido.motivo_precio}`
    );
    chequear(
      "28· 🔑 y SE PUEDE DESPACHAR",
      pedido && store.listoParaDespachar(pedido) === true,
      store.textoDeRevision(pedido)
    );
    chequear(
      "28· 🔑 el cierre sigue normal: no la manda a esperar una verificación",
      !/confirmando el valor final|te escribo en un rato/i.test(t.reply),
      `salió: ${t.reply}`
    );
    chequear("28· y el chat NO queda en pausa", !store.isPaused(tel));

    // ── Y un cambio REAL de municipio sigue frenándose ────────────────────────
    const tel2 = "573008880036";
    const CEL2 = "3009990036";
    await turno(tel2, "hola", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel2, "Madrid Cundinamarca", "Te queda en $73.000 en total puesto en Madrid 📦 Pásame nombre completo, dirección con barrio y celular");
    await turno(
      tel2,
      `Lucía Peña, ${CEL2}, Cra 9 #8-7 barrio Centro, talla M negra`,
      `Confirmemos tu pedido ✅\nNombre: Lucía Peña\nCelular: ${CEL2}\nCiudad: Madrid\n` +
        `Dirección: Cra 9 #8-7 barrio Centro\nColor de la franja: negro\nTalla: M\n` +
        `Pago: contraentrega\nTOTAL a pagar al recibir: $73.000\n` +
        `¿Está todo bien? Respóndeme «SÍ CONFIRMO» y lo despacho 🏍️`
    );
    // 🔴 El modelo escribe OTRO municipio en el pedido: eso sí tiene que frenarse.
    await turno(
      tel2,
      "sí confirmo",
      `¡Listo Lucía! ${ORDER({
        nombre: "Lucía Peña", celular: CEL2, ciudad: "Mosquera",
        direccion: "Cra 9 #8-7 barrio Centro", color: "negro", talla: "M",
        unidades: 1, pago: "contraentrega", total: 73000,
      })}`
    );
    const pedido2 = store.todosLosPedidos().filter((p) => p.telefono_chat === tel2)[0];
    chequear(
      "28· 🔑 un municipio REALMENTE distinto sigue frenándose",
      pedido2 && pedido2.precio_no_cuadra === true,
      `motivo_precio=${pedido2 && pedido2.motivo_precio}`
    );
    chequear(
      "28· aunque tenga la misma banda y el mismo total",
      pedido2 && store.listoParaDespachar(pedido2) === false,
      "Madrid y Mosquera son las dos banda A: el flete coincide y el municipio no"
    );
  }

  // ==========================================================================
  console.log("\n── 29. 🧮 DIANA: preguntar por dos da el precio de DOS, ya en la primera ──");
  // Diana escribió "Si se piden 2 cuánto seria el costo" y el bot le contestó
  // $73.000 —el total de UNA— y después tuvo que corregirse hasta $133.000.
  // Reproducido: `cantidadDelHilo` no reconocía "se piden 2".
  // ==========================================================================
  {
    const tel = "573008880040";
    await turno(tel, "hola", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel, "Madrid Cundinamarca", "Te queda en $73.000 en total puesto en Madrid 📦");
    const t = await turno(tel, "Si se piden 2 cuánto seria el costo", "Los dos te quedan en $133.000 en total, puestos en Madrid y pagas al recibir 📦");
    const cot = store.leerCotizacion(tel);
    chequear("29· 🔑 la cotización del turno es de DOS", cot && cot.uds === 2, `uds=${cot && cot.uds}`);
    chequear("29· con su total de $133.000", cot && cot.total === 133000, `${cot && cot.total}`);
    chequear("29· 🔑 y el cliente ve $133.000, no $73.000", /\$133\.000/.test(t.reply) && !/\$73\.000/.test(t.reply), `salió: ${t.reply}`);
    // 🔑 Y el candado: con 2 unidades el total de 1 NO se puede decir.
    chequear(
      "29· 🔑 el total de UNA unidad ya no se puede presentar como total",
      cotizacion.validarRespuesta("Te queda en $73.000 en total", cot, {}).ok === false
    );
    // Otras formas de preguntar por dos.
    for (const [i, frase] of ["si pido 2 cuanto sale", "cuánto por dos", "cuánto valen dos"].entries()) {
      const tel2 = `5730088804${41 + i}`;
      await turno(tel2, "hola", "¡Hola! ¿Para qué ciudad sería el envío?");
      await turno(tel2, "Madrid", "Te queda en $73.000 en total puesto en Madrid 📦");
      await turno(tel2, frase, "Los dos te quedan en $133.000 en total 📦");
      const c2 = store.leerCotizacion(tel2);
      chequear(`29· «${frase}» → cotización de dos`, c2 && c2.uds === 2 && c2.total === 133000, `${c2 && c2.uds}/${c2 && c2.total}`);
    }
  }

  // ==========================================================================
  console.log("\n── 30. 🔁 JOHANA: 1 confirmada → pregunta la promo → modificación limpia ──");
  // Johana, con una compra de $83.000, preguntó por dos y el bot pasó por
  // $83.000 → $140.000 → "tienes razón, son $110.000" → $140.000 otra vez.
  // Acá se comprueba que hay UNA cotización vigente por turno y que aceptar la
  // modificación no crea un pedido fantasma: reemplaza al anterior, vinculado.
  // ==========================================================================
  {
    const tel = "573008880050";
    const CEL = "3009990050";
    await turno(tel, "hola", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel, "Cali", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Cali 📦 Pásame nombre completo, dirección con barrio y celular");
    await turno(tel, `Johana Ruiz, ${CEL}, Cra 8 #9-10 barrio Centro, talla M negra`, CUADRO(82000).replace("Ana Gómez", "Johana Ruiz").replace("3001234567", CEL));
    await turno(tel, "sí confirmo", `¡Listo Johana! ${ORDER({ nombre: "Johana Ruiz", celular: CEL, ciudad: "Cali", direccion: "Cra 8 #9-10 barrio Centro", color: "negro", talla: "M", unidades: 1, pago: "contraentrega", total: 82000 })}`);
    chequear("30· queda 1 pedido confirmado de $82.000", store.todosLosPedidos().filter((p) => p.telefono_chat === tel).length === 1);

    // Pregunta por la promo de dos.
    const t = await turno(tel, "y si llevo dos cuánto me sale?", "Los dos te quedan en $148.000 en total, puestos en Cali 📦");
    const cot2 = store.leerCotizacion(tel);
    chequear("30· 🔑 la cotización pasa a DOS con su total", cot2 && cot2.uds === 2 && cot2.total === 148000, `${cot2 && cot2.uds}/${cot2 && cot2.total}`);
    chequear("30· 🔑 y NO vuelve a salir el total de una", !/\$82\.000/.test(t.reply), `salió: ${t.reply}`);
    chequear("30· ni un total inventado de otra banda", !/\$140\.000|\$155\.000/.test(t.reply), `salió: ${t.reply}`);

    // Acepta: se le muestra el resumen nuevo y confirma.
    await turno(tel, "listo, los dos entonces", CUADRO(148000).replace("Ana Gómez", "Johana Ruiz").replace("3001234567", CEL).replace("Talla: L", "Talla: M y M"));
    await turno(tel, "sí confirmo", `¡Listo Johana! ${ORDER({ nombre: "Johana Ruiz", celular: CEL, ciudad: "Cali", direccion: "Cra 8 #9-10 barrio Centro", color: "negro", talla: "M y M", unidades: 2, pago: "contraentrega", total: 148000 })}`);
    const pedidos = store.todosLosPedidos().filter((p) => p.telefono_chat === tel);
    const deDos = pedidos.find((p) => Number(p.total) === 148000);
    chequear("30· 🔑 la modificación confirmada existe", Boolean(deDos), `hay ${pedidos.length} pedidos`);
    chequear("30· 🔑 y queda VINCULADA al pedido anterior", deDos && Boolean(deDos.modifica_a), `modifica_a=${deDos && deDos.modifica_a}`);
    chequear(
      "30· 🔑 no queda marcada como duplicado misterioso",
      deDos && deDos.posible_duplicado !== true,
      store.textoDeRevision(deDos)
    );
  }

  // ==========================================================================
  console.log("\n── 31. 🎯 JORGE: rechaza los dos → se ofrece el rescate UNA vez → queda 1 ──");
  // Jorge tenía 1 unidad confirmada en Cali. Preguntó por la promo, vio el total y
  // contestó "Pensé que era un solo envio doble no entonces si haci como estamos
  // solo 1". El bot aceptó la caída en el acto —el rescate nunca se ofreció— y
  // además apareció un pedido fantasma de 2 unidades por $155.000.
  // ==========================================================================
  {
    const tel = "573008880060";
    const CEL = "3009990060";
    await turno(tel, "hola", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
    await turno(tel, "Cali", "Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Cali 📦 Pásame nombre completo, dirección con barrio y celular");
    await turno(tel, `Jorge Ayala, ${CEL}, Cra 7 #8-9 barrio Centro, talla L negra`, CUADRO(82000).replace("Ana Gómez", "Jorge Ayala").replace("3001234567", CEL));
    await turno(tel, "sí confirmo", `¡Listo Jorge! ${ORDER({ nombre: "Jorge Ayala", celular: CEL, ciudad: "Cali", direccion: "Cra 7 #8-9 barrio Centro", color: "negro", talla: "L", unidades: 1, pago: "contraentrega", total: 82000 })}`);
    const original = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    chequear("31· queda 1 pedido confirmado de $82.000", Boolean(original) && Number(original.total) === 82000);

    // Pregunta por la promoción de dos.
    await turno(tel, "quiero pedir la promoción de 2 en 110 mil uno L otro M", "Los dos te quedan en $148.000 en total, puestos en Cali y pagas al recibir 📦");
    chequear("31· la cotización pasa a dos ($148.000 en Cali)", (store.leerCotizacion(tel) || {}).total === 148000);

    // 🔴 EL TURNO DEL CASO: retrocede a una por el envío.
    const t = await turno(
      tel,
      "Pensé que era un solo envio doble no entonces si haci como estamos solo 1",
      "Entiendo 🙌 Antes de dejarlo en uno: los dos te quedan en $138.000 en total, puestos en Cali y pagas al recibir 📦 ¿Te sirve así?"
    );
    chequear("31· 🔑 se OFRECE el rescate del combo ($138.000)", /\$138\.000/.test(t.reply), `salió: ${t.reply}`);
    chequear("31· 🔑 y NO se acepta perder la segunda unidad en el acto", !/listo, uno entonces/i.test(t.reply), `salió: ${t.reply}`);
    chequear(
      "31· 🔑 NO apareció ningún pedido de 2 unidades",
      store.todosLosPedidos().filter((p) => p.telefono_chat === tel && Number(p.total) === 155000).length === 0
    );

    // Rechaza el rescate: se cierra con una y no se insiste.
    const t2 = await turno(tel, "no, así está bien, solo uno", "¡Listo Jorge! Queda tu conjunto en $82.000 en total, puesto en Cali 📦");
    chequear("31· 🔑 si rechaza, se cierra con UNA unidad", /\$82\.000/.test(t2.reply), `salió: ${t2.reply}`);
    chequear("31· 🔑 y NO se vuelve a ofrecer el rescate", !/\$138\.000/.test(t2.reply), `salió: ${t2.reply}`);

    const finales = store.todosLosPedidos().filter((p) => p.telefono_chat === tel);
    chequear("31· 🔑 queda SOLO el pedido original de 1 unidad", finales.length === 1, `hay ${finales.length}: ${finales.map((p) => p.total).join(", ")}`);
    chequear("31· con su total intacto", finales[0] && Number(finales[0].total) === 82000, `${finales[0] && finales[0].total}`);
    chequear("31· 🔑 y NUNCA hubo un pedido fantasma de $155.000", !finales.some((p) => Number(p.total) === 155000));
  }

  // ==========================================================================
  console.log("\n── 32-34. 📦 HEBER: posventa, equivalencia de talla y compra adicional ──");
  // Heber confirmó el 25: 2 unidades XL, rojo + blanco, San Martín (Cesar),
  // $155.000. El 27 escribió solo "si mandaron el pedido gracias" y apareció otro
  // pedido por los mismos $155.000. Causa: RE_SI leyó el "si" condicional como el
  // "sí" de confirmar.
  // ==========================================================================
  {
    const tel = "573008880070";
    const CEL = "3009990070";
    const pedidoDeHeber = {
      nombre: "Heber Rojas", celular: CEL, ciudad: "San Martín, Cesar",
      direccion: "Cra 2 #3-4 barrio Centro", color: "rojo blanco", talla: "XL",
      unidades: 2, pago: "contraentrega", total: 155000, telefono_chat: tel,
    };
    store.saveOrder({ ...pedidoDeHeber });
    chequear("32· parte de 1 pedido confirmado", store.todosLosPedidos().filter((p) => p.telefono_chat === tel).length === 1);

    // 🔴 EL MENSAJE DEL CASO.
    const t = await turno(tel, "si mandaron el pedido gracias", `Claro que sí 🙌 ${ORDER(pedidoDeHeber)}`);
    const tras = store.todosLosPedidos().filter((p) => p.telefono_chat === tel);
    chequear("32· 🔑 EL CASO: sigue habiendo UN solo pedido", tras.length === 1, `hay ${tras.length}`);
    chequear("32· 🔑 aunque el modelo emitió otro ##ORDER##", tras.length === 1);
    chequear("32· 🔑 y NO se afirma que está con la transportadora", !/en manos de la transportadora|va en camino|sale hoy/i.test(t.reply), `salió: ${t.reply}`);
    chequear("32· se dice que todavía no hay guía", /gu[ií]a/i.test(t.reply), `salió: ${t.reply}`);
    chequear("32· el chat NO queda en pausa", !store.isPaused(tel));

    // 33. La talla escrita de otra forma: el candado la entiende.
    // ⚠️ Se usa el pedido GUARDADO, no el objeto literal: `esPedidoDuplicado` mide
    // una ventana de tiempo y necesita la `fecha` que pone `saveOrder`.
    const guardadoDeHeber = store.todosLosPedidos().filter((p) => p.telefono_chat === tel)[0];
    const otraForma = (talla) => ({ ...guardadoDeHeber, talla, id: undefined, fecha: new Date().toISOString() });
    chequear(
      "33· 🔑 «XL» y «XL y XL» con 2 unidades son el mismo pedido",
      store.esPedidoDuplicado([guardadoDeHeber], otraForma("XL y XL")) !== null
    );
    chequear(
      "33· y «2 unidades XL» también",
      store.esPedidoDuplicado([guardadoDeHeber], otraForma("2 unidades XL")) !== null
    );
    chequear(
      "33· 🔑 pero «L y M» NO es el mismo pedido",
      store.esPedidoDuplicado([guardadoDeHeber], otraForma("L y M")) === null
    );

    // 34. Y una compra adicional explícita SÍ puede existir.
    //
    // ⚠️ Y NO hereda la ciudad del pedido anterior: el hermano puede vivir en otra
    // parte. Lo comprobé al revés —con la guarda mirando solo el turno actual, la
    // ciudad se heredaba en el turno del "sí confirmo"—. Así que primero se le
    // pregunta a dónde va ESTE envío.
    const t3 = await turno(
      tel,
      "quiero otros dos para mi hermano",
      "¡Con gusto! 🙌 ¿Para qué ciudad sería este envío?",
      "¡Con gusto! 🙌 ¿Para qué ciudad sería este envío?"
    );
    chequear("34· 🔑 NO hereda la ciudad del pedido anterior", !/San Mart[ií]n/i.test(t3.reply), `salió: ${t3.reply}`);
    chequear("34· 🔑 y pregunta a dónde va este envío", /qu[eé] ciudad/i.test(t3.reply), `salió: ${t3.reply}`);

    // El cliente da la ciudad del hermano, que es OTRA.
    await turno(tel, "a Cali, donde vive él", "Los dos te quedan en $148.000 en total, puestos en Cali 📦 Pásame la dirección");
    await turno(
      tel,
      "Cra 9 #10-11 barrio Centro",
      `Confirmemos tu pedido ✅\nNombre: Heber Rojas\nCelular: ${CEL}\nCiudad: Cali\n` +
        `Dirección: Cra 9 #10-11 barrio Centro\nColor de la franja: rojo blanco\nTalla: XL y XL\n` +
        `Pago: contraentrega\nTOTAL a pagar al recibir: $148.000\n` +
        `¿Está todo bien? Respóndeme «SÍ CONFIRMO» y lo despacho 🏍️`
    );
    chequear("34· 🔑 una compra adicional NO se bloquea", !/ya está registrado|en fila para despacho/i.test(t3.reply), `salió: ${t3.reply}`);
    await turno(tel, "sí confirmo", `¡Listo Heber! ${ORDER({ ...pedidoDeHeber, ciudad: "Cali", direccion: "Cra 9 #10-11 barrio Centro", talla: "XL y XL", total: 148000 })}`);
    const conAdicional = store.todosLosPedidos().filter((p) => p.telefono_chat === tel);
    chequear("34· 🔑 y puede crear un SEGUNDO pedido", conAdicional.length === 2, `hay ${conAdicional.length}`);
    // ⚠️ Se busca por la talla que lo distingue, no por posición: `todosLosPedidos`
    // no garantiza el orden y eso hacía fallar la prueba sin haber nada roto.
    const adicional = conAdicional.find((p) => String(p.talla) === "XL y XL");
    chequear("34· 🔑 y va a la ciudad del hermano, no a la heredada", adicional && /cali/i.test(adicional.ciudad), JSON.stringify(adicional && adicional.ciudad));
    chequear("34· marcado como compra adicional", adicional && adicional.compra_adicional === true, JSON.stringify(adicional && adicional.compra_adicional));
    chequear(
      "34· 🔑 y NO marcado como duplicado sospechoso",
      adicional && adicional.posible_duplicado !== true,
      store.textoDeRevision(adicional)
    );
  }

  // ==========================================================================
  console.log("\n── 35-38. 🏷️ Los cuatro falsos PRECIO NO CUADRA de destino ──");
  // ==========================================================================
  {
    const casos = [
      { n: "35· HUMBERTO", tel: "573008880080", cel: "3009990080", dice: "santabara de pinto", bot: "Santa Bárbara de Pinto", pedido: "Santa Bárbara de Pinto", nombre: "Humberto Sinning" },
      { n: "36· LENIN", tel: "573008880081", cel: "3009990081", dice: "turbana Bolivar", bot: "Turbana", pedido: "Turbana, Bolívar", nombre: "Lenin Gómez Martínez", datos: "Lenin Gómez Martínez Turbana Bolivar" },
      { n: "37· HENRRY", tel: "573008880082", cel: "3009990082", dice: "San Pelayo, Córdoba", bot: "San Pelayo", pedido: "San Pelayo, Córdoba", nombre: "Henrry Mendoza", datos: "Henrry Mendoza San pelayo Córdoba" },
      { n: "38· JHON", tel: "573008880083", cel: "3009990083", dice: "Arjona, Bolívar", bot: "Arjona", pedido: "Sincerín, Arjona", nombre: "Jhon Erick", extra: "Yo vivo en sincerin", extraBot: "Sincerín es corregimiento de Arjona, así que el envío a Sincerín, Arjona te queda en $85.000 en total 📦" },
    ];
    for (const c of casos) {
      await turno(c.tel, "hola, cuánto vale?", "¡Hola! 🏍️ ¿Para qué ciudad sería el envío?");
      await turno(c.tel, c.dice, `Te queda en $85.000 en total puesto en ${c.bot}, y pagas al recibir 📦 Pásame nombre completo, dirección con barrio y celular`);
      if (c.extra) await turno(c.tel, c.extra, c.extraBot);
      const datos = `${c.datos || c.nombre} ${c.cel} Cra 1 #2-3 barrio Centro talla L negra`;
      await turno(
        c.tel,
        datos,
        `Confirmemos tu pedido ✅\nNombre: ${c.nombre}\nCelular: ${c.cel}\nCiudad: ${c.pedido}\n` +
          `Dirección: Cra 1 #2-3 barrio Centro\nColor de la franja: negro\nTalla: L\nPago: contraentrega\n` +
          `TOTAL a pagar al recibir: $85.000\n¿Está todo bien? Respóndeme «SÍ CONFIRMO» y lo despacho 🏍️`
      );
      const cot = store.leerCotizacion(c.tel);
      chequear(`${c.n}: la cotización NO se contamina`, cot && !/\d/.test(cot.ciudad) && cot.ciudad.split(/\s+/).length <= 4, JSON.stringify(cot && cot.ciudad));
      chequear(`${c.n}: y el nombre no está en la ciudad`, cot && !new RegExp(c.nombre.split(" ")[0], "i").test(cot.ciudad), JSON.stringify(cot && cot.ciudad));
      chequear(`${c.n}: con su total de $85.000`, cot && cot.total === 85000, `${cot && cot.total}`);

      await turno(c.tel, "Si", `¡Gracias por tu compra, ${c.nombre.split(" ")[0]}! Tu pedido quedó registrado ✅ ${ORDER({ nombre: c.nombre, celular: c.cel, ciudad: c.pedido, direccion: "Cra 1 #2-3 barrio Centro", color: "negro", talla: "L", unidades: 1, pago: "contraentrega", total: 85000 })}`);
      const pedido = store.todosLosPedidos().filter((p) => p.telefono_chat === c.tel)[0];
      chequear(`${c.n}: 🔑 el pedido NO queda en PRECIO NO CUADRA`, pedido && !pedido.precio_no_cuadra, `motivo=${pedido && pedido.motivo_precio}`);
      chequear(`${c.n}: 🔑 y SE PUEDE DESPACHAR`, pedido && store.listoParaDespachar(pedido) === true, store.textoDeRevision(pedido));
    }
  }

  // ==========================================================================
  console.log("\n── 39-40. 📍 Posventa: el estado logístico REAL ──");
  // ==========================================================================
  {
    // 39. Sin guía: no se puede decir que está con la transportadora.
    const tel = "573008880090";
    store.saveOrder({ nombre: "Rosa Lara", celular: "3009990090", ciudad: "Cali", direccion: "Cra 1 #2-3", color: "negro", talla: "L", unidades: 1, pago: "contraentrega", total: 82000, telefono_chat: tel });
    const t = await turno(tel, "ya lo despacharon?", "Tu pedido ya fue procesado y está en manos de la transportadora, va en camino 🚚");
    chequear("39· 🔑 NO se afirma que está con la transportadora", !/en manos de la transportadora/i.test(t.reply), `salió: ${t.reply}`);
    chequear("39· 🔑 ni que va en camino", !/va en camino/i.test(t.reply), `salió: ${t.reply}`);
    chequear("39· se dice el estado real: en fila para despacho", /fila para despacho|registrado/i.test(t.reply), `salió: ${t.reply}`);
    chequear("39· y que todavía no hay guía", /todav[ií]a no tengo el n[uú]mero de gu[ií]a/i.test(t.reply), `salió: ${t.reply}`);

    // 40. Con guía real: sí se puede decir que fue despachado.
    const tel2 = "573008880091";
    const guardado = store.saveOrder({ nombre: "Omar Cifuentes", celular: "3009990091", ciudad: "Cali", direccion: "Cra 4 #5-6", color: "negro", talla: "L", unidades: 1, pago: "contraentrega", total: 82000, telefono_chat: tel2 });
    store.anotarGuiaEnPedido(guardado.fecha, "999888777");
    const t2 = await turno(tel2, "ya lo mandaron?", "Déjame revisar 🙌");
    chequear("40· 🔑 con guía SÍ se dice que está despachado", /despachado/i.test(t2.reply), `salió: ${t2.reply}`);
    chequear("40· y se le da el número de guía", /999888777/.test(t2.reply), `salió: ${t2.reply}`);
  }

  console.log(`\n${mal === 0 ? "🟢" : "🔴"} ${ok}/${ok + mal} correctos.\n`);
  try {
    fs.rmSync(DIR, { recursive: true, force: true });
  } catch {}
  process.exit(mal === 0 ? 0 : 1);
})().catch((e) => {
  console.error("🔴 La batería se cayó:", e);
  process.exit(1);
});
