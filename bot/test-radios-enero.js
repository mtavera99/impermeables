// 📻 Radios: hasta el 4-ene el bot avisa que llegan en enero (23-dic). Datos inventados.
const fs = require("fs");
const path = require("path");
const os = require("os");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "radios-enero-"));
process.env.AI_PROVIDER = "gemini";
process.env.GEMINI_API_KEY = "clave-falsa-de-prueba";
delete process.env.OWNER_PHONE;
const real = Date.now;
const corrido = Date.parse("2026-12-23T15:00:00-05:00") - real();
Date.now = () => real() + corrido;

let guion = [];
let ultimoPrompt = "";
global.fetch = async (_u, o) => {
  ultimoPrompt = String((o && o.body) || "");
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
const N = require("./src/aviso-navidad");

let mal = 0;
const ok = (n, c, d) => {
  console.log(`${c ? "✅" : "🔴"} ${n}${c ? "" : `\n     ${d}`}`);
  if (!c) mal++;
};
const decir = (tel, msg, ...ia) => {
  guion = ia;
  return agent.generateReply(tel, msg);
};
const R = "radio_bf777s";
const t = (s) => Date.parse(s);
const ahora = t("2026-12-23T10:00:00-05:00");

(async () => {
  const c1 = N.conPlazoDeRadios("Te quedan en $99.000 con envío y te llegan en 1 a 3 días hábiles según la ciudad 📦 ¿Me das la dirección?", R, { ahora });
  ok("cambia el plazo y conserva precio y pregunta", c1 === "Te quedan en $99.000 con envío y te llegan lo más probable en enero 📦 ¿Me das la dirección?", c1);
  const c2 = N.conPlazoDeRadios("La transportadora normalmente entrega entre 1 y 3 días hábiles según la ciudad", R, { ahora });
  ok("también la frase del candado de promesas", /entrega lo más probable en enero$/.test(c2), c2);
  const c3 = N.conPlazoDeRadios("Hay disponibilidad, así que te lo podemos despachar de una", R, { ahora });
  ok("no promete despacho inmediato", c3 === "Te los dejamos reservados", c3);
  const c4 = N.conPlazoDeRadios("Tenemos disponibilidad, pero llegan a comienzos de enero", R, { ahora });
  ok("no dice que hay disponibilidad", c4 === "Te los dejamos reservados, pero llegan a comienzos de enero", c4);
  const V = "intercom_v10_2x";
  const c5 = N.conPlazoDeTemporada("Vale $122.000 y llega en 1 a 3 días hábiles a Medellín 🏍️", V, { ahora });
  ok("V10: plazo con aviso de retraso", c5 === "Vale $122.000 y llega en 1 a 3 días hábiles (por estas fechas puede demorar un poco más) a Medellín 🏍️", c5);
  ok("V10: no lo repite si ya lo dijo", N.conPlazoDeTemporada(c5, V, { ahora }) === c5);
  ok("V10 desde el 2-ene: igual", !/fechas/.test(N.conPlazoDeTemporada("llega en 1 a 3 días hábiles", V, { ahora: t("2027-01-02T00:00:00-05:00") })));
  const v = "Te llega en 1 a 3 días hábiles";
  ok("intercomunicadores: igual", N.conPlazoDeRadios(v, "intercom_v10_2x", { ahora }) === v);
  ok("radios con guía: igual", N.conPlazoDeRadios(v, R, { ahora, conGuia: true }) === v);
  ok("desde el 5-ene: igual", N.conPlazoDeRadios(v, R, { ahora: t("2027-01-05T00:00:00-05:00") }) === v);
  const pr = { nombre: "Ana", producto: R };
  ok("pedido de radios: su aviso", N.conAvisoNavidad("¡Listo!", pr, { ahora }).includes(N.AVISO_RADIOS));
  ok("pedido de radios el 3-ene: su aviso", N.conAvisoNavidad("¡Listo!", pr, { ahora: t("2027-01-03T10:00:00-05:00") }).includes(N.AVISO_RADIOS));
  ok("pedido de V10: el aviso de siempre", N.conAvisoNavidad("¡Listo!", { producto: "intercom_v10_2x" }, { ahora }).includes(N.AVISO));
  ok("sale aunque ya tuviera el aviso general", N.conAvisoNavidad("ok", pr, { ahora, mensajes: [{ role: "assistant", content: N.AVISO }] }).includes(N.AVISO_RADIOS));
  ok("no se repite", !N.conAvisoNavidad("ok", pr, { ahora, mensajes: [{ role: "assistant", content: N.AVISO_RADIOS }] }).includes(N.AVISO_RADIOS));

  // De punta a punta.
  const tel = "573001119911";
  await decir(tel, "Hola, quiero los radios Baofeng", "¡Hola! ¿Para qué ciudad?");
  ok("el guion de radios lo dice", /ENERO/.test(ultimoPrompt) && !/Tiempo de entrega: 1 a 3/.test(ultimoPrompt), ultimoPrompt.slice(0, 200));
  const q = await decir(tel, "¿cuánto se demora a Medellín?", "Te llega en 1 a 3 días hábiles 📦 ¿Me pasas la dirección?");
  ok("si la IA dice 1 a 3 días, el cliente lee enero", /en enero/.test(q.reply) && !/1 a 3/.test(q.reply), q.reply);
  const x = { nombre: "Pedro Ejemplo", celular: tel.slice(2), ciudad: "Medellín", direccion: "Calle 45 # 12-30 barrio Buenos Aires", total: 99000 };
  await decir(tel, "mis datos", `📋 *Confirmemos tu pedido:*\n• Producto: Radios Baofeng BF-777S (1 caja = 2 radios)\n• Nombre: ${x.nombre}\n• Celular: ${x.celular}\n• Ciudad: ${x.ciudad}\n• Dirección: ${x.direccion}\n• Total a pagar al recibir: $99.000\n\n*¿Está todo bien? Respondé SÍ CONFIRMO y lo despacho 🏍️*`);
  const r = await decir(tel, "Si confirmo", "¡Listo Pedro, pedido confirmado! ✅\n##ORDER## " + JSON.stringify({ ...x, unidades: 1, pago: "contraentrega", producto: "Radios Baofeng BF-777S" }));
  ok("al confirmar: avisa enero, una vez, sin el aviso general", r.reply.split(N.AVISO_RADIOS).length === 2 && !r.reply.includes(N.AVISO), r.reply);
  const suyos = store.todosLosPedidos().filter((p) => p.telefono_chat === tel);
  ok("el pedido queda guardado", suyos.length === 1 && suyos[0].total === 99000, JSON.stringify(suyos));
  console.log(`\n--- lo que ve el cliente ---\n${r.reply}`);
  console.log(mal ? `\n🔴 ${mal} FALLAS` : "\nTodo OK");
  process.exit(mal ? 1 : 0);
})();
