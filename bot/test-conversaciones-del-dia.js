// 21-dic: "conversaciones hoy" contaba también los chats donde solo escribió el
// bot (seguimientos automáticos), y el cierre del panel salía en 2-3%. Una
// conversación del día es una donde el CLIENTE escribió ese día.
const fs = require("fs");
const path = require("path");
const os = require("os");
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), "conv-del-dia-"));
process.on("exit", () => fs.rmSync(DIR, { recursive: true, force: true }));
process.env.DATA_DIR = DIR;
const resumen = require("./src/resumen");
let mal = 0;
const chequear = (n, c, d) => { console.log(`${c ? "✅" : "🔴"} ${n}${c ? "" : "\n     " + d}`); if (!c) mal++; };

const ahora = Date.now();
const ayer = ahora - 36 * 3600 * 1000;
const dia = resumen.hoyBogota();
const convs = {
  "573000000001": { messages: [{ role: "user", content: "hola", at: ahora }, { role: "assistant", content: "¡Hola!", at: ahora }] },
  "573000000002": { messages: [{ role: "user", content: "precio", at: ayer }, { role: "assistant", content: "[seguimiento automático: plantilla seguimiento_radios]", at: ahora }] },
  "573000000003": { messages: [{ role: "user", content: "info", at: ayer }, { role: "assistant", content: "Hola 👋 Te escribo por el impermeable que estabas mirando", at: ahora }] },
  "573000000004": { messages: [{ role: "assistant", content: "seguimiento", at: ayer }, { role: "user", content: "sí, lo quiero", at: ahora }] },
  "573000000005": { messages: [{ role: "user", content: "viejo", at: ayer }] },
  "prueba-1": { messages: [{ role: "user", content: "x", at: ahora }] },
};
const pedidos = [{ fecha: new Date(ahora).toISOString(), total: 99000, unidades: 2 }];
const r = resumen.delDia(dia, { convs, pedidos });
chequear("solo cuentan las que el cliente escribió hoy (2)", r.conversaciones === 2, JSON.stringify(r.conversaciones));
chequear("los seguimientos sin respuesta van aparte (2)", r.seguimientosSinRespuesta === 2, JSON.stringify(r.seguimientosSinRespuesta));
chequear("el cierre se calcula sobre las reales (50%)", Math.round(r.cierre) === 50, String(r.cierre));
if (mal) { console.log(`\n🔴 ${mal} fallas`); process.exit(1); }
console.log("\n✅ todo bien");
