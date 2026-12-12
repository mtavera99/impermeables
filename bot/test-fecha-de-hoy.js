// El bot recibe la fecha de Colombia en cada turno (12-dic: dijo "hoy jueves" un sábado).
const assert = require("assert");
const { lineaFechaDeHoy } = require("./src/prompt");
let ok = 0;
const casos = [
  ["2026-12-12T22:00:00Z", "sábado", "12 de diciembre"],
  // 03:00 UTC del domingo sigue siendo sábado en Bogotá (UTC-5)
  ["2026-12-13T03:00:00Z", "sábado", "12 de diciembre"],
  ["2026-12-14T15:00:00Z", "lunes", "14 de diciembre"],
];
for (const [iso, dia, fecha] of casos) {
  const l = lineaFechaDeHoy(new Date(iso));
  assert(l.includes(dia), `${iso}: falta "${dia}" en ${l}`);
  assert(l.includes(fecha), `${iso}: falta "${fecha}" en ${l}`);
  ok++;
}
assert(require("fs").readFileSync(__dirname + "/src/agent.js", "utf8").includes("lineaFechaDeHoy()"), "agent.js no usa la línea de fecha");
ok++;
console.log(`${ok}/${ok} OK`);
