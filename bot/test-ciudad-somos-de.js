/**
 * "SOMOS DE MARIQUITA" NO ES EL NOMBRE DE UN MUNICIPIO.
 *
 * 10-dic: a "¿Para qué ciudad sería?" el cliente contestó "Somos de mariquita
 * Tolima" y la cotización salió "envío a Somos de mariquita". El relleno
 * ("soy de", "vivo en") no tenía las formas en plural.
 *
 *   node test-ciudad-somos-de.js      (sin credenciales, sin red)
 */
const fs = require("fs");
const path = require("path");
const os = require("os");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "somos-de-"));
const c = require("./src/cotizacion");

let ok = 0, mal = 0;
const hilo = { messages: [{ role: "assistant", content: "¿Para qué ciudad o municipio sería? Así te doy el total exacto." }] };
for (const [texto, esperado] of [
  ["Somos de mariquita Tolima", "mariquita"],
  ["Somos de Mariquita", "Mariquita"],
  ["vivimos en Pitalito", "Pitalito"],
  ["estamos en Cajibio", "Cajibio"],
  ["Soy de Bello", "Bello"],
]) {
  const r = c.destinoDelHilo(hilo, texto);
  const bien = r && String(r.ciudad).toLowerCase() === esperado.toLowerCase();
  console.log(`${bien ? "✅" : "🔴"} "${texto}" → "${r && r.ciudad}" (esperado "${esperado}")`);
  bien ? ok++ : mal++;
}
console.log(`\n${ok} bien · ${mal} mal`);
process.exit(mal ? 1 : 0);
