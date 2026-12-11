/**
 * "UNO SOLO" ES UNA UNIDAD.
 *
 * 10-dic (Topagá): el cliente pidió "uno solo" / "una sola unidad" / "cuánto vale
 * un solo intercomunicador". Ninguna se reconocía: se seguía cotizando el combo y
 * el total de una unidad se borraba de la respuesta ("...a Topagá, el total.").
 *
 *   node test-uno-solo.js      (sin credenciales, sin red)
 */
const fs = require("fs");
const path = require("path");
const os = require("os");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "uno-solo-"));
const cat = require("./src/catalogo");

let ok = 0, mal = 0;
for (const prod of ["intercom_v10_2x", "intercom_q58_max"]) {
  if (!cat.de(prod)) continue;
  for (const [texto, esperado] of [
    ["uno solo", 1],
    ["uno solo porfa", 1],
    ["Una sola unidad", 1],
    ["Cuanto vale un solo intercomunicador", 1],
    ["solo uno", 1],
    ["una sola persona va", null],
    ["los dos", 2],
    ["el combo", 2],
  ]) {
    const r = cat.unidadesPedidas(texto, prod);
    const bien = r === esperado;
    console.log(`${bien ? "✅" : "🔴"} [${prod}] "${texto}" → ${r} (esperado ${esperado})`);
    bien ? ok++ : mal++;
  }
}
console.log(`\n${ok} bien · ${mal} mal`);
process.exit(mal || !ok ? 1 : 0);
