// 20-dic, regla del dueño: "¿lo puedo revisar antes de pagar?" → SÍ, por Interrapidísimo.
const fs = require("fs");
const path = require("path");
const os = require("os");
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), "revisar-antes-"));
process.on("exit", () => fs.rmSync(DIR, { recursive: true, force: true })); // no dejar temporales en el disco
process.env.DATA_DIR = DIR;
const agent = require("./src/agent");
const { buildSystemPrompt } = require("./src/prompt");
let mal = 0;
const chequear = (n, c, d) => { console.log(`${c ? "✅" : "🔴"} ${n}${c ? "" : "\n     " + d}`); if (!c) mal++; };
const pide = (t) => agent.pideRevisarAntesDePagar([{ role: "user", content: t }]);

for (const t of ["Puedo probarlos antes?", "No que pena, mi novio los quiere revisar primero", "lo puedo revisar?", "puedo abrirlo al recibir", "se puede revisar antes de pagar?"]) {
  chequear(`pide revisar: «${t}»`, pide(t), "");
}
for (const t of ["Hola quiero el impermeable", "¿cuándo llega?", "voy a revisar mi plata y te aviso", "Calle 5 # 7-12"]) {
  chequear(`no es pedir revisar: «${t}»`, !pide(t), "");
}
for (const p of ["impermeable", "intercom_v10_2x", "intercom_q58_max", "radio_bf777s"]) {
  const g = buildSystemPrompt(p);
  chequear(`el guion de ${p} dice que sí se revisa por Interrapidísimo`, /REVISAR ANTES DE PAGAR/.test(g) && /Interrapidísimo/.test(g), "");
}
// 20-dic: si el primer mensaje ya trae la ciudad, no sale el texto fijo que la pregunta.
const { respuestaDeArranque } = require("./src/primer-mensaje");
chequear("con la ciudad en el primer mensaje no sale el arranque fijo",
  respuestaDeArranque([{ role: "user", content: "x" }], "Hola, me interesan los intercomunicadores V10 para Bogota", "intercom_v10_2x") === null, "");
chequear("sin ciudad sí sale el arranque fijo",
  Boolean(respuestaDeArranque([{ role: "user", content: "x" }], "Hola, quiero más información de la promoción de intercomunicadores.", "intercom_v10_2x")), "");
console.log(mal ? `\n🔴 ${mal} fallaron` : "\n🟢 todo bien");
process.exit(mal ? 1 : 0);
