// 20-dic: "y si llevo 2?" con una respuesta del modelo que no pasa el candado de
// montos tiene que recibir el total calculado de 2 unidades, no "se me enredó".
const fs = require("fs");
const path = require("path");
const os = require("os");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "pordos-"));
process.env.AI_PROVIDER = "gemini";
process.env.GEMINI_API_KEY = "clave-falsa-de-prueba";
delete process.env.OWNER_PHONE;

let guion = [];
global.fetch = async () => {
  const texto = guion.length ? guion.shift() : "Hola";
  return { ok: true, status: 200, async json() { return { candidates: [{ content: { parts: [{ text: texto }] } }] }; }, async text() { return texto; } };
};
const agent = require("./src/agent");
let mal = 0;
const chequear = (n, c, d) => { console.log(`${c ? "✅" : "🔴"} ${n}${c ? "" : "\n     " + d}`); if (!c) mal++; };

(async () => {
  const tel = "573000000222";
  guion = ["¡Hola! Son $59.900 el conjunto y aparte el envío. ¿Para qué ciudad sería?"];
  await agent.generateReply(tel, "Hola quiero el impermeable");
  guion = ["Te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío a Cali 📦"];
  const r1 = await agent.generateReply(tel, "Cali");
  // El modelo erra el monto en los dos intentos (como Haiku/Sonnet en producción).
  guion = ["Los dos te salen en $119.800 con envío de $13.100.", "Los dos te salen en $119.800 con envío de $13.100."];
  const r2 = await agent.generateReply(tel, "y si llevo 2?");
  const txt = String(r2.reply || "");
  chequear("no responde \"se me enredó\"", !/enred/i.test(txt), txt);
  chequear("no sale el monto equivocado", !txt.includes("119.800"), txt);
  chequear("trae un total en pesos distinto al de 1 unidad", /\$\d{2,3}\.\d{3}/.test(txt) && !txt.includes("$82.000"), txt);
  console.log("   respuesta:", txt.replace(/\s+/g, " ").slice(0, 220));
  if (mal) process.exit(1);
})();
