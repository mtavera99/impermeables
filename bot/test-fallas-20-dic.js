// ============================================================================
// Las fallas reales del 19 y 20-dic que eran del CÓDIGO y no del modelo: se
// reproducen con un modelo de mentira, así que no dependen de cuál esté puesto.
// Todos los datos son inventados.
// ============================================================================
const fs = require("fs");
const path = require("path");
const os = require("os");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "fallas20-"));
process.env.AI_PROVIDER = "gemini";
process.env.GEMINI_API_KEY = "clave-falsa-de-prueba";
delete process.env.OWNER_PHONE;

let guion = [];
let pedidosALaIA = [];
global.fetch = async (url, o) => {
  pedidosALaIA.push(String((o && o.body) || ""));
  const texto = guion.length ? guion.shift() : "Hola";
  return {
    ok: true,
    status: 200,
    async json() { return { candidates: [{ content: { parts: [{ text: texto }] } }] }; },
    async text() { return texto; },
  };
};
const agent = require("./src/agent");
const store = require("./src/store");
const cotizacion = require("./src/cotizacion");
const direccion = require("./src/direccion");
const { buildSystemPrompt } = require("./src/prompt");

let mal = 0;
const ok = (n, c, d) => {
  console.log(`${c ? "✅" : "🔴"} ${n}${c ? "" : `\n     ${d}`}`);
  if (!c) mal++;
};
const decir = async (tel, msg, ...ia) => {
  guion = ia;
  pedidosALaIA = [];
  return agent.generateReply(tel, msg);
};
const V10 = "¡Hola! Quiero la promo de intercomunicadores!";
const orden = (x) => "##ORDER## " + JSON.stringify({ unidades: 2, pago: "contraentrega", ...x });
const cuadro = (x) =>
  `📋 *Confirmemos tu pedido:*\n• Producto: V10 2X (x2)\n• Nombre: ${x.nombre}\n• Celular: ${x.celular}\n` +
  `• Ciudad: ${x.ciudad}\n• Dirección: ${x.direccion}\n` +
  `• Total a pagar al recibir: $${x.total.toLocaleString("es-CO")}\n\n` +
  "*¿Está todo bien? Respondé SÍ CONFIRMO y lo despacho 🏍️*";
const pedidosDe = (tel) => store.todosLosPedidos().filter((p) => p.telefono_chat === tel);

(async () => {
  console.log("\n— Cantidad: «únicamente el talla XL» es UNO —");
  const uds = (t) => cotizacion.resolverCantidad(t);
  for (const t of [
    "Envíeme únicamente el talla XL por ahora",
    "Envíe me únicamente el talla XL",
    "Mejor solo la XL",
    "Solo quiero la L",
  ])
    ok(t, uds(t).uds === 1 && uds(t).explicita, JSON.stringify(uds(t)));
  for (const t of ["solo me falta la talla L", "¿solo tienen talla XL?", "Solo la L", "los dos, solo la XL"])
    ok(`no decide una unidad: ${t}`, !(uds(t).explicita && uds(t).uds === 1), JSON.stringify(uds(t)));
  ok("«solo la XL y la L» siguen siendo dos", uds("solo la XL y la L").uds === 2, "");

  console.log("\n— Ciudad: «Departamento de X municipio de Y» —");
  const plano = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  for (const [t, c] of [
    ["Para el Departamento de putumayo municipio de villagarzon", "villagarzon"],
    ["Departamento de Boyacá municipio de Moniquirá", "moniquira"],
    ["Para el municipio de Villagarzón, Putumayo", "villagarzon"],
    ["Pra Mosquera cundinamarca", "mosquera cundinamarca"],
    ["Argelia valle", "argelia valle"],
  ]) {
    const r = cotizacion.ciudadesEn(t).map(plano);
    ok(t, r.length === 1 && r[0] === c, JSON.stringify(r));
  }

  console.log("\n— La dirección que faltaba completa el pedido —");
  for (const [tel, ciudad, total, mala, buena, msg] of [
    ["573000000301", "Quibdó", 123000, "Barrio Ejemplo sector Norte", "OFICINA Interrapidísimo — Quibdó", "Recojo en la oficina de interrapidisimo"],
    ["573000000302", "Cali", 122000, "Barrio Ejemplo", "Carrera 10 # 20-30, barrio Ejemplo", "Carrera 10 # 20-30"],
  ]) {
    const x = { nombre: "Pedro Ejemplo", celular: tel.slice(2), ciudad, total };
    await decir(tel, V10);
    await decir(tel, ciudad, "Listo, ¿te sirve?");
    await decir(tel, "mis datos", cuadro({ ...x, direccion: mala }));
    const r1 = await decir(tel, "Si confirmo", "¡Pedido confirmado!\n" + orden({ ...x, direccion: mala }));
    ok(`${ciudad}: pide la dirección`, /me falta/.test(r1.reply), r1.reply);
    const r2 = await decir(tel, msg, "¡Listo, pedido confirmado!\n" + orden({ ...x, direccion: buena }));
    const p = pedidosDe(tel);
    ok(
      `${ciudad}: un solo pedido, con la dirección nueva y LISTO`,
      p.length === 1 && String(p[0].direccion).toLowerCase() === buena.toLowerCase() && !store.requiereRevision(p[0]),
      JSON.stringify(p.map((q) => [q.direccion, store.textoDeRevision(q)]))
    );
    ok(`${ciudad}: no dice que está confirmando el valor`, !/valor final/.test(r2.reply), r2.reply);
    ok(`${ciudad}: el chat no queda en pausa`, !store.isPaused(tel), "");
  }

  console.log("\n— «SI CONFIRMO» cierra la venta aunque el modelo falle —");
  {
    const tel = "573000000303";
    const x = { nombre: "Ana Ejemplo", celular: "3000000303", ciudad: "Maicao", direccion: "Carrera 34 #12-05 barrio Ejemplo", total: 125000 };
    const roto = "¿Está todo bien? Respondé SÍ CONFIRMO y lo despacho";
    await decir(tel, V10);
    await decir(tel, "Maicao", "Listo, ¿te sirve?");
    await decir(tel, "mis datos", cuadro(x));
    await decir(tel, "Ok", roto, roto);
    ok(
      "el segundo intento le dice al modelo qué estuvo mal",
      /NO SE ENVI/.test(pedidosALaIA[1] || "") && !/NO SE ENVI/.test(pedidosALaIA[0]),
      `${pedidosALaIA.length} llamadas`
    );
    const r = await decir(tel, "SI CONFIRMO", roto, roto);
    const p = pedidosDe(tel);
    ok(
      "queda guardado, LISTO y con los datos del cuadro",
      p.length === 1 && p[0].total === 125000 && p[0].direccion === x.direccion && !store.requiereRevision(p[0]),
      JSON.stringify(p)
    );
    ok("se le confirma al cliente", /confirmado/i.test(r.reply) && !/revisarlo bien/.test(r.reply), r.reply);
  }
  {
    const tel = "573000000304";
    const x = { nombre: "Luis Ejemplo", celular: "3000000304", ciudad: "Maicao", direccion: "Calle 1 # 2-3", total: 99000 };
    await decir(tel, V10);
    await decir(tel, "Maicao", "Listo, ¿te sirve?");
    store.pushMsg(tel, "assistant", cuadro(x));
    await decir(tel, "SI CONFIRMO", "SÍ CONFIRMO por favor", "SÍ CONFIRMO por favor");
    ok("con un total que no es el vigente NO se cierra solo", pedidosDe(tel).length === 0, JSON.stringify(pedidosDe(tel)));
  }

  console.log("\n— El bot sabe que el cliente ya tiene pedido —");
  {
    const tel = "573000000303";
    await decir(tel, "¿y sirve para casco abierto?", "Sí, sirve para casco abierto 👍");
    ok("el guion lleva la nota del pedido", /YA TIENE UN PEDIDO REGISTRADO/.test(pedidosALaIA[0] || ""), "");
    await decir("573000000305", "¿sirve el intercomunicador para casco abierto?", "Sí 👍");
    ok("a quien no ha comprado no se le pone", !/YA TIENE UN PEDIDO REGISTRADO/.test(pedidosALaIA[0] || ""), "");
    const r = await decir(tel, "Bueno listo me mandan la gia", "Pasame tu nombre y celular");
    ok("«me mandan la gia» no vuelve a pedir datos", !/nombre y celular/i.test(r.reply), r.reply);
  }

  console.log("\n— Sin ciudad, se contesta lo que preguntó —");
  {
    const tel = "573000000306";
    const malo = "Sí, el combo trae los dos intercomunicadores para hablar entre ustedes. A Cali te queda en $122.000 en total.";
    await decir(tel, V10);
    const r = await decir(tel, "Vienen los dos verdad", malo, malo);
    ok("contesta y pregunta la ciudad", /trae los dos/.test(r.reply) && /ciudad/.test(r.reply) && !r.reply.includes("122.000"), r.reply);
  }

  console.log("\n— Se contesta lo que preguntó y el precio sale una sola vez —");
  {
    const tel = "573000000309";
    await decir(tel, "¡Hola! Quiero más información de la promo RADIOS!");
    await decir(tel, "San Luis Antioquia", "¡Listo! 🙌");
    store.pushMsg(tel, "assistant", "¿Te lo enviamos a la casa?");
    const malo = "¡Claro! Te lo dejamos en la oficina de Interrapidísimo de San Luis 📦 ¿Está todo bien? Respondé SÍ CONFIRMO.";
    const r = await decir(tel, "Vivimos en una finca, ¿se puede a la oficina?", malo, malo);
    ok("contesta lo de la oficina y dice el total", /en la oficina de Interrap/.test(r.reply) && r.reply.includes("$99.000"), r.reply);

    const t2 = "573000000310";
    const doble = "¡Excelente! Los dos V10 2X te quedan en $122.000 en total. Uno solo te sale en $70.000.";
    await decir(t2, V10);
    const r2 = await decir(t2, "Cali", doble, doble);
    ok("no repite el total", r2.reply.split("$122.000").length === 2 && !r2.reply.includes("70.000"), r2.reply);
  }

  console.log("\n— «Sí, me interesa» sigue la venta aunque el modelo falle —");
  {
    const tel = "573000000311";
    await decir(tel, V10);
    await decir(tel, "Cali", "Listo, ¿te sirve?");
    store.pushMsg(tel, "assistant", "¿Alguna duda?");
    const r = await decir(tel, "Si, me interesa", "Son $70.000", "Son $70.000");
    ok("da el total y pide los datos", r.reply.includes("$122.000") && /nombre completo/.test(r.reply) && !/enred/.test(r.reply), r.reply);
    const r2 = await decir(tel, "Tienen tienda física?", "Son $70.000", "Son $70.000");
    ok("una pregunta no se contesta con el precio", !r2.reply.includes("$122.000"), r2.reply);
  }

  console.log("\n— Textos —");
  {
    const tel = "573000000307";
    await decir(tel, V10);
    await decir(tel, "Cali", "Listo, ¿te sirve?");
    const r = await decir(
      tel,
      "¿cuál es el total?",
      "Según el bloque de PRECIO, te queda en $122.000 en total. No vuelvo a emitir el bloque de pedido."
    );
    ok("no se le filtra el guion al cliente", !/bloque/i.test(r.reply) && r.reply.includes("$122.000"), r.reply);
  }
  for (const pid of ["intercom_v10_2x", "intercom_q58_max", "radio_bf777s"])
    ok(`${pid}: el guion no pide la dirección de la oficina`, /con la ciudad ALCANZA/.test(buildSystemPrompt(pid)), "");
  ok("un mall con el número del local es una dirección", direccion.revisar("Mall Ejemplo, Local 13").despachable, "");
  ok("un mall sin local todavía no", !direccion.revisar("Mall Ejemplo").despachable, "");

  console.log("\n— Con dos compras, manda la más nueva —");
  {
    const tel = "573000000308";
    const x = {
      nombre: "Eva Ejemplo", celular: "3000000308", ciudad: "Cali", direccion: "Calle 5 # 6-7", telefono_chat: tel,
      producto: "intercom_v10_2x", unidades: 2, total: 122000, pago: "contraentrega", entrega: "casa",
    };
    const viejo = store.saveOrder(x);
    store.anotarGuiaEnPedido(viejo.id || viejo.fecha, "240000000001");
    store.saveOrder({ ...x, compra_adicional: true });
    const r = await decir(tel, "¿cuándo llega mi pedido?", "Hola");
    ok("no contesta con la guía de la compra anterior", !r.reply.includes("240000000001"), r.reply);
  }

  console.log(mal ? `\n🔴 ${mal} fallas` : "\n✅ Todo bien");
  process.exit(mal ? 1 : 0);
})();
