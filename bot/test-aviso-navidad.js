// 🎄 Aviso de demora por Navidad al terminar el pedido (21-dic a 1-ene). Datos inventados.
const fs = require("fs");
const path = require("path");
const os = require("os");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "navidad-"));
process.env.AI_PROVIDER = "gemini";
process.env.GEMINI_API_KEY = "clave-falsa-de-prueba";
delete process.env.OWNER_PHONE;
// El reloj se fija en el 22-dic para que la prueba valga también después de Navidad.
const real = Date.now;
const corrido = Date.parse("2026-12-22T15:00:00-05:00") - real();
Date.now = () => real() + corrido;

let guion = [];
global.fetch = async () => {
  const texto = guion.length ? guion.shift() : "Hola";
  return {
    ok: true,
    status: 200,
    async text() { return texto; },
    async json() { return { candidates: [{ content: { parts: [{ text: texto }] } }] }; },
  };
};
const agent = require("./src/agent");
const store = require("./src/store");
const { conAvisoNavidad, enTemporada, AVISO } = require("./src/aviso-navidad");

let mal = 0;
const ok = (n, c, d) => {
  console.log(`${c ? "✅" : "🔴"} ${n}${c ? "" : `\n     ${d}`}`);
  if (!c) mal++;
};
const decir = (tel, msg, ...ia) => {
  guion = ia;
  return agent.generateReply(tel, msg);
};
const orden = (x) => "##ORDER## " + JSON.stringify({ unidades: 2, pago: "contraentrega", ...x });
const cuadro = (x) =>
  `📋 *Confirmemos tu pedido:*\n• Producto: V10 2X (x2)\n• Nombre: ${x.nombre}\n• Celular: ${x.celular}\n` +
  `• Ciudad: ${x.ciudad}\n• Dirección: ${x.direccion}\n` +
  `• Total a pagar al recibir: $${x.total.toLocaleString("es-CO")}\n\n` +
  "*¿Está todo bien? Respondé SÍ CONFIRMO y lo despacho 🏍️*";
const trae = (r) => r.includes(AVISO);

(async () => {
  const t = (s) => Date.parse(s);
  ok("20-dic 11:59 p. m.: todavía no", !enTemporada(t("2026-12-20T23:59:00-05:00")));
  ok("21-dic: sí", enTemporada(t("2026-12-21T00:00:00-05:00")));
  ok("1-ene 11:59 p. m.: sí", enTemporada(t("2027-01-01T23:59:00-05:00")));
  ok("6-ene 11:59 p. m.: sí", enTemporada(t("2027-01-06T23:59:00-05:00")));
  ok("7-ene: se apaga solo", !enTemporada(t("2027-01-07T00:00:00-05:00")));

  const ahora = t("2026-12-22T10:00:00-05:00");
  const p = { nombre: "Ana" };
  ok("pedido listo: sale", trae(conAvisoNavidad("¡Listo!", p, { ahora })));
  ok(
    "anticipado esperando el pago: sale",
    trae(conAvisoNavidad("ok", p, { ahora, claves: ["pago_anticipado_sin_verificar"] }))
  );
  ok("sin pedido: no sale", !trae(conAvisoNavidad("Hola", null, { ahora })));
  for (const c of ["direccion_incompleta", "ciudad_sin_municipio", "sin_confirmar", "precio_no_cuadra"])
    ok(`${c}: no sale todavía`, !trae(conAvisoNavidad("me falta", p, { ahora, claves: [c] })));
  ok("pedido reemitido: no sale", !trae(conAvisoNavidad("Dale", { ...p, duplicadoIgnorado: true }, { ahora })));
  ok(
    "no se repite en el mismo chat",
    !trae(conAvisoNavidad("Dale", p, { ahora, mensajes: [{ role: "assistant", content: AVISO }] }))
  );
  ok("fuera de fecha: no sale", !trae(conAvisoNavidad("¡Listo!", p, { ahora: t("2027-01-07T10:00:00-05:00") })));
  const enero = conAvisoNavidad("¡Listo!", p, { ahora: t("2027-01-03T10:00:00-05:00") });
  ok("3-ene: sale el de enero, sin hablar de Navidad", /demanda acumulada/.test(enero) && !/navidad/i.test(enero));
  ok("1-ene: todavía el de Navidad", /fechas de Navidad/.test(conAvisoNavidad("¡Listo!", p, { ahora: t("2027-01-01T10:00:00-05:00") })));
  ok("3-ene: no lo repite", conAvisoNavidad("¡Listo!", p, { ahora: t("2027-01-03T10:00:00-05:00"), mensajes: [{ role: "assistant", content: enero }] }) === "¡Listo!");

  // De punta a punta, por el mismo camino que usa el bot.
  const tel = "573001119901";
  await decir(tel, "¡Hola! Quiero la promo de intercomunicadores!");
  await decir(tel, "Medellín", "Listo, ¿te sirve?");
  const total = 122000; // V10 2X (par) a Medellín
  const x = { nombre: "Pedro Ejemplo", celular: tel.slice(2), ciudad: "Medellín", total };
  const c1 = await decir(tel, "mis datos", cuadro({ ...x, direccion: "Calle 45" }));
  ok("el cuadro no lo trae", !trae(c1.reply), c1.reply);
  const r1 = await decir(tel, "Si confirmo", "¡Pedido confirmado!\n" + orden({ ...x, direccion: "Calle 45" }));
  ok("dirección incompleta: la pide, sin aviso", /me falta/.test(r1.reply) && !trae(r1.reply), r1.reply);
  const buena = "Calle 45 # 12-30 barrio Buenos Aires";
  const r2 = await decir(tel, buena, "¡Listo, pedido confirmado!\n" + orden({ ...x, direccion: buena }));
  ok("al completarla: confirma y trae el aviso", trae(r2.reply), r2.reply);
  const suyos = store.todosLosPedidos().filter((q) => q.telefono_chat === tel);
  ok("sigue siendo un solo pedido y LISTO", suyos.length === 1 && !store.requiereRevision(suyos[0]), JSON.stringify(suyos));
  const r3 = await decir(tel, "okey gracias", "¡Con gusto!\n" + orden({ ...x, direccion: buena }));
  ok("después de cerrar no se repite", !trae(r3.reply), r3.reply);

  // El camino más común: datos completos y "si confirmo" de una.
  const tel2 = "573001119902";
  const y = { nombre: "Laura Ejemplo", celular: tel2.slice(2), ciudad: "Medellín", total, direccion: buena };
  await decir(tel2, "¡Hola! Quiero la promo de intercomunicadores!");
  await decir(tel2, "Medellín", "Listo, ¿te sirve?");
  await decir(tel2, "mis datos", cuadro(y));
  const s1 = await decir(tel2, "Si confirmo", "¡Listo Laura, pedido confirmado! ✅\n" + orden(y));
  ok("confirma de una: trae el aviso, una sola vez", s1.reply.split(AVISO).length === 2, s1.reply);
  ok("no se cuela el bloque del pedido", !/##ORDER##/.test(s1.reply), s1.reply);

  console.log(`\n--- lo que ve el cliente ---\n${r2.reply}`);
  console.log(mal ? `\n🔴 ${mal} FALLAS` : "\nTodo OK");
  process.exit(mal ? 1 : 0);
})();
