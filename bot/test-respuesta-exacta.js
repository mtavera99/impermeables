// 🎯 24-dic: los dos modelos, el día real de despacho y dónde estamos. Datos inventados.
const fs = require("fs"), path = require("path"), os = require("os");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "exacta-"));
process.env.AI_PROVIDER = "gemini";
process.env.GEMINI_API_KEY = "clave-falsa-de-prueba";
delete process.env.OWNER_PHONE;
delete process.env.BODEGA_DIRECCION;
const real = Date.now;
const corrido = Date.parse("2026-12-24T16:00:00-05:00") - real();
Date.now = () => real() + corrido;
let guion = [];
global.fetch = async () => {
  const texto = guion.length ? guion.shift() : "Hola";
  return { ok: true, status: 200, async text() { return texto; }, async json() { return { candidates: [{ content: { parts: [{ text: texto }] } }] }; } };
};
const agent = require("./src/agent");
const { conDosModelos, conDiaDeDespacho, conUbicacion, pausaDe, conRecogidaCoordinada, COORDINA } = require("./src/respuesta-exacta");
const V = "intercom_v10_2x", Q = "intercom_q58_max", I = "impermeable", R = "radio_bf777s";
let mal = 0;
const ok = (n, c, d) => { console.log(`${c ? "✅" : "🔴"} ${n}${c ? "" : `\n     ${d}`}`); if (!c) mal++; };
const igual = (n, a, b) => ok(n, a === b, a);
const dos = (t) => /V10 2X/.test(t) && /Q58 Max/.test(t);
const decir = (tel, msg, ...ia) => { guion = ia; return agent.generateReply(tel, msg); };

(async () => {
  console.log("── Los dos modelos ──");
  const falso = "Así es, por ahora solo manejamos el V10 2X, que viene especializado en comunicación, pero no cuenta con cámara integrada. ¿Te gustaría que te cotice el envío a tu ciudad? 🏍️";
  let t = conDosModelos(falso, "Solo tienes ese modelo no tienes con cámara", V);
  ok("caso real: nombra los dos y quita la frase falsa", dos(t) && !/solo manejamos/.test(t) && /Ninguno de los dos trae cámara/.test(t) && /para qué ciudad/.test(t), t);
  ok("con los precios del catálogo", /\$99\.900/.test(t) && /\$129\.900/.test(t), t);
  for (const q of ["Que intercomunicador hay?", "qué modelos manejan", "Tienen otros modelos?", "cuales referencias tienen", "solo tienen esos?"])
    ok(`"${q}"`, dos(conDosModelos("Tenemos el V10 2X a $99.900 el combo.", q, V)), "");
  ok("desde el Q58 también", dos(conDosModelos("El Q58 Max es el único modelo que tenemos.", "hay otro modelo?", Q)), "");
  t = conDosModelos("Ese dato específico sobre cuántos equipos se pueden conectar a la vez prefiero confirmártelo 🙌 ¿Querés que lo averigüe y te escribo? El V10 2X no incluye cámara.", "Quiero saber si vienen para conectarse Con cuántos usuarios Y si viene con cámara", V);
  ok("cuántos se conectan: ofrece el Q58 y no deja el 'lo averiguo'", /3 motos o más/.test(t) && !/averig|prefiero/.test(t) && /no incluye cámara/.test(t), t);
  ok("somos 4 motos", /Q58 Max/.test(conDosModelos("Claro.", "vamos 4 motos y queremos hablar", V)), "");
  const ya = "Tenemos el V10 2X y el Q58 Max. ¿Cuál te gusta?";
  igual("si ya nombró los dos no se repite", conDosModelos(ya, "que modelos hay", V), ya);
  igual("impermeable: no se toca", conDosModelos("Hay 6 colores.", "que modelos hay", I), "Hay 6 colores.");
  igual("radios: no se toca", conDosModelos("Son los BF-777S.", "que modelos hay", R), "Son los BF-777S.");
  igual("el color no es otro modelo", conDosModelos("Solo tenemos el V10 2X en color negro.", "que color", V), "Solo tenemos el V10 2X en color negro.");
  igual("'quiero otro intercomunicador' es una unidad más", conDosModelos("¡Claro!", "quiero otro intercomunicador", V), "¡Claro!");
  igual("pregunta normal: igual", conDosModelos("Dura 25 horas.", "cuanto dura la bateria", V), "Dura 25 horas.");
  igual("ya compró el V10: no se le mueve la compra", conDosModelos("Se emparejan entre sí.", "con cuantos se conecta y se comunica cuantos equipos", V, { yaCompro: true }), "Se emparejan entre sí.");
  const cuadro = "📋 *Confirmemos tu pedido:*\n• Producto: V10 2X (x2)\n• Total a pagar al recibir: $113.000\n\nRespondé SÍ CONFIRMO y lo despacho";
  igual("el cuadro no se toca", conDosModelos(cuadro, "que modelos hay", V), cuadro);

  console.log("── El día de despacho ──");
  const a = (s) => Date.parse(s), hoy = a("2026-12-24T15:46:00-05:00");
  const d = (r, u = "", p = I, o = {}) => conDiaDeDespacho(r, u, p, { ahora: hoy, ...o });
  t = d("Si me pasas tus datos (nombre, dirección, celular), te lo despacho hoy mismo hacia Bogotá.");
  igual("caso real", t, "Si me pasas tus datos (nombre, dirección, celular), te lo despacho el sábado 26 de diciembre hacia Bogotá.");
  for (const f of ["Lo despachamos hoy.", "Tu pedido sale mañana.", "Hoy mismo te lo enviamos.", "Para poder generar la guía hoy mismo, confírmame la dirección", "¿Te lo mando hoy?", "alcanza a salir hoy mismo"])
    ok(`"${f}"`, /s[aá]bado 26 de diciembre/i.test(d(f)) && !/\bhoy\b|mañana/i.test(d(f)), d(f));
  for (const f of ["Hoy no hay despachos.", "Te mando la foto hoy.", "Si pagas hoy mismo, te lo despachamos.", "Te despacho apenas confirmes hoy.", "Puedes recogerlo hoy.", "Te escribo mañana.", "El envío te queda en $13.100."])
    igual(`no toca: "${f}"`, d(f), f);
  ok("plazo: avisa el día de salida", /salen el sábado 26/.test(d("Llega entre 1 y 3 días hábiles.")), "");
  ok("¿llega mañana?: avisa", /salen el sábado 26/.test(d("Normalmente tarda poco.", "me llega mañana?")), "");
  igual("no lo repite en el mismo chat", d("Llega entre 1 y 3 días hábiles.", "ok", I, { mensajes: [{ role: "assistant", content: "salen el sábado 26 de diciembre" }] }), "Llega entre 1 y 3 días hábiles.");
  igual("paquete con guía: no se toca", d("Llega entre 1 y 3 días hábiles.", "cuando llega", I, { tieneGuia: true }), "Llega entre 1 y 3 días hábiles.");
  igual("el que recoge en bodega: no aplica", d("¡Listo!", "voy a recoger hoy, a que hora salen", I), "¡Listo!");
  ok("pedido nuevo: avisa", /salen el sábado 26/.test(d("¡Listo, pedido confirmado!", "si confirmo", I, { pedido: { direccion: "Calle 1 # 2-3" } })), "");
  ok("radios: no promete el 26", !/26/.test(d("Te los despacho hoy mismo.", "cuando llega", R)) && /apenas lleguen/.test(d("Te los despacho hoy mismo.", "", R)), d("Te los despacho hoy mismo.", "", R));
  ok("el 25 sigue, el 26 se apaga, el 23 no", pausaDe(a("2026-12-25T23:59:00-05:00")) && !pausaDe(a("2026-12-26T00:00:00-05:00")) && !pausaDe(a("2026-12-23T23:59:00-05:00")), "");

  console.log("── Dónde estamos ──");
  const enredo = "Perdón, se me enredó la respuesta 🙏 ¿Me confirmás qué necesitás (cuántas unidades y para qué ciudad) y te doy el total exacto?";
  for (const q of ["Donde estan ubicados", "¿Dónde están?", "en que ciudad estan", "De dónde son ustedes", "tienen tienda física?", "donde quedan ubicados ustedes"]) {
    t = conUbicacion(enredo, q, I);
    ok(`"${q}"`, /Estamos en Bogotá/.test(t) && /Madelena/.test(t) && !/enred/.test(t), t);
  }
  t = conUbicacion(enredo, "puedo pasar a recogerlo mañana? a que hora abren", I);
  ok("recoger + enredo: dirección y coordinar", /Madelena/.test(t) && t.includes(COORDINA) && !/enred/.test(t), t);
  igual("recoger en Inter + enredo: no aplica", conUbicacion(enredo, "lo puedo recoger en interrapidisimo", I), enredo);
  ok("conserva lo que dijo el bot", /ciudad sería/.test(conUbicacion("¿Para qué ciudad sería?", "donde estan ubicados", V)) && !/recogerlo/.test(conUbicacion("¿Para qué ciudad sería?", "donde estan ubicados", V)), "");
  for (const q of ["donde esta mi pedido", "donde queda la oficina de interrapidisimo", "donde estan mis intercomunicadores", "donde estan ubicadas las oficinas", "en donde lo recibo"])
    igual(`no aplica: "${q}"`, conUbicacion("Ya te cuento.", q, I), "Ya te cuento.");
  const bien = "Nuestra bodega está en Bogotá. ¿Para qué ciudad?";
  igual("si ya lo dijo, no se repite", conUbicacion(bien, "donde estan", I), bien);

  t = conDosModelos("Tenemos el V10 2X y el Q58 Max. ¡Hola! Por ahora estamos enfocados en el V10 2X. ¿Para qué ciudad?", "que modelos hay", V);
  ok("'enfocados en el V10' se quita", !/enfocados/.test(t) && dos(t) && /qué ciudad/.test(t), t);
  t = conDosModelos("Por ahora estamos enfocados exclusivamente en el modelo **V10 2X**, que es el que tenemos disponible 🏍️\n\nEs muy completo.", "Que modelos tienen?", V);
  ok("con negrillas y 'exclusivamente' también", dos(t) && !/enfocados/.test(t) , t);
  t = conDosModelos("Así es, por ahora manejamos el modelo V10 2X. ¿Te gustaría probar con este?", "solo tienen ese modelo?", V, { ciudad: "cali" });
  ok("no deja 'por ahora manejamos el V10' ni repregunta la ciudad", dos(t) && !/por ahora|ciudad sería/i.test(t) && /Cuál te interesa/.test(t), t);
  ok("si además pregunta el envío, se conserva", /22\.100/.test(conDosModelos("El envío a Cali es de $22.100.", "que modelos hay y cuanto el envio a Cali", V)), "");
  igual("una característica no es 'solo uno'", conDosModelos("El V10 2X está especializado en comunicación.", "para que sirve", V), "El V10 2X está especializado en comunicación.");
  t = d("Los pedidos se despachan a diario desde Bogotá.", "cuando lo despachan");
  ok("'se despachan a diario' no sale", !/diario/.test(t) && /sábado 26/.test(t), t);
  ok("'el despacho de hoy' queda bien escrito", /despacho del sábado 26/.test(d("Lo alistamos para que salga en el despacho de hoy mismo.")), d("Lo alistamos para que salga en el despacho de hoy mismo."));
  ok("'¿cuándo lo despachan?' dice el 26", /sábado 26/.test(d("¡Claro! ¿Qué talla?", "quiero un impermeable para Bogotá, ¿cuándo lo despachan?")), "");

  t = d("Como hoy es jueves, el pedido saldría a despacho y te estaría llegando entre el viernes 25 y el sábado 26 de diciembre 📦\n\n¿Te lo envío a tu casa?", "cuando me llega si pido hoy?");
  ok("caso real: no promete entrega el 25 ni el 26", !/viernes|llegando/.test(t) && /salen el sábado 26 de diciembre y llegan entre 1 y 3/.test(t) && /a tu casa/.test(t) && t.match(/26/g).length === 1, t);
  for (const f of ["Te llega mañana.", "Lo recibes el sábado.", "Te lo entregan el 25 de diciembre."])
    ok(`"${f}"`, /salen el sábado 26/.test(d(f)) && !/mañana|recibes|25/.test(d(f)), d(f));
  igual("no toca: '¿puedes recibir el sábado?'", d("¿Lo recibes el sábado?"), "¿Lo recibes el sábado?");
  ok("con precio en la frase, el precio queda", /73\.000/.test(d("Te llega mañana por $73.000.", "cuando llega")), "");
  ok("radios: enero", /en enero/.test(d("Te llegan mañana.", "", R)), d("Te llegan mañana.", "", R));
  const fin = (r, u = "") => conDiaDeDespacho(r, u, I, { ahora: a("2026-12-31T10:00:00-05:00") });
  igual("31-dic: 'hoy mismo' pasa al 2 de enero", fin("Te lo despacho hoy mismo."), "Te lo despacho a partir del 2 de enero.");
  igual("31-dic: 'el despacho de hoy' bien escrito", fin("Sale en el despacho de hoy."), "Sale en el despacho del 2 de enero.");
  ok("31-dic: aviso de Año Nuevo", /Por el Año Nuevo, los pedidos salen a partir del 2 de enero/.test(fin("Llega entre 1 y 3 días hábiles.")), "");
  ok("del 26 al 30 no hay aviso de día; el 1 sí; el 2 se apaga",
    !pausaDe(a("2026-12-26T09:00:00-05:00")) && !pausaDe(a("2026-12-30T23:59:00-05:00")) && pausaDe(a("2027-01-01T23:59:00-05:00")) && !pausaDe(a("2027-01-02T00:00:00-05:00")), "");

  console.log("── Recoger en bodega ──");
  const c = (r, u = "", o) => conRecogidaCoordinada(r, u, o);
  t = c("¡Claro! Estamos en Calle 62bis #67-12 Sur, barrio Madelena, y te sale en $59.900. Abrimos las 24 horas, todos los días. Solo avísame antes de salir para tenerte el pedido listo 🙌", "puedo ir a recogerlo?");
  ok("caso real: sin horario, coordina al 304", !/24 horas|avísame/.test(t) && t.includes(COORDINA) && /59\.900/.test(t) && /Madelena/.test(t), t);
  t = c("Nuestra bodega está en Bogotá. Solo avísame por este chat antes de salir para tenerte el pedido listo.", "puedo pasar mañana?");
  ok("'avísame por este chat antes de salir' se quita", !/avísame/.test(t) && t.includes(COORDINA), t);
  ok("quiere pasar: coordina", c("Sí, tenemos bodega en Bogotá.", "puedo pasar mañana?").includes(COORDINA), "");
  ok("pedido RECOGE EN BODEGA: coordina", c("¡Listo!", "si confirmo", { pedido: { direccion: "RECOGE EN BODEGA" } }).includes(COORDINA), "");
  for (const [r, u] of [["Te lo dejamos en la oficina.", "lo recojo en interrapidisimo"], ["La batería dura 24 horas.", "cuanto dura"], ["Despachamos desde nuestra bodega en Bogotá.", "para que ciudad envian"]])
    igual(`no aplica: "${u}"`, c(r, u), r);

  console.log("── De punta a punta ──");
  const uno = "573001119911";
  await decir(uno, "Hola, info del impermeable");
  await decir(uno, "Para Bogotá", "Te queda en $73.000 en total. ¿Qué talla?");
  const r1 = await decir(uno, "Donde estan ubicados", "Estamos en Bogotá, si pasas te sale en $40.000", "Estamos en Bogotá, si pasas te sale en $40.000");
  ok("ubicación con un precio malo del modelo: contesta dónde", /Madelena/.test(r1.reply) && !/enred|40\.000/.test(r1.reply), r1.reply);
  const dosTel = "573001119912";
  await decir(dosTel, "¡Hola! Quiero la promo de intercomunicadores!");
  const r2 = await decir(dosTel, "Solo tienes ese modelo no tienes con cámara", falso);
  ok("solo tienes ese modelo: los dos", dos(r2.reply) && !/solo manejamos/.test(r2.reply), r2.reply);
  const r3 = await decir(dosTel, "Para Medellín", "Te queda en $122.000 en total. Te lo despacho hoy mismo.");
  ok("despacho hoy: no sale", !/hoy mismo/.test(r3.reply) && /122\.000/.test(r3.reply), r3.reply);
  console.log(`\n--- lo que ve el cliente ---\n${r1.reply}\n\n${r2.reply}\n\n${r3.reply}`);
  console.log(mal ? `\n🔴 ${mal} FALLAS` : "\nTodo OK");
  process.exit(mal ? 1 : 0);
})();
