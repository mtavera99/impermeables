/**
 * 🚫 Guías inventadas (9-dic): solo puede salir la guía real del cliente.
 *   node test-guias-inventadas.js
 */
const { corregir, FRASE_SEGURA } = require("./src/guias-inventadas");
let ok = 0, mal = 0;
const chequear = (n, c, d) => (c ? (console.log(`✅ ${n}`), ok++) : (console.log(`🔴 ${n}${d ? `\n     ${d}` : ""}`), mal++));

const a = corregir("Mil disculpas, se me pasó adjuntarlo. Acá tenés el número de guía: **9876543210** 🏍️\nCualquier cosa me avisás.", []);
chequear("quita la guía inventada", !a.texto.includes("9876543210"), a.texto);
chequear("deja el resto del mensaje", a.texto.includes("Cualquier cosa me avisás"), a.texto);
chequear("agrega la frase segura", a.texto.includes(FRASE_SEGURA));

const b = corregir("Te paso el número de guía para verificar: **[Número de Guía]**. Revisalo porfa.", []);
chequear("quita el hueco de plantilla", !/\[N[uú]mero de Gu[ií]a\]/i.test(b.texto), b.texto);

const c = corregir("📦 Guía: *240067819785*\nCon ese número podés seguirlo.", ["240067819785"]);
chequear("la guía REAL queda intacta", c.cambios.length === 0 && c.texto.includes("240067819785"), c.texto);

const d = corregir("Tu guía es 240 067 819 785.", ["240067819785"]);
chequear("la guía real con espacios también pasa", d.cambios.length === 0, d.texto);

const e = corregir("Los dos V10 2X te quedan en $113.000 en total. Llamanos al 3046630407.", []);
chequear("precios y teléfonos sin 'guía' no se tocan", e.cambios.length === 0, e.texto);

const f = corregir("Ya está despachado con guía 64532844190 de Coordinadora.", ["240067819785"]);
chequear("guía de OTRO pedido/cliente se quita", !f.texto.includes("64532844190"), f.texto);

const src = require("fs").readFileSync(require("path").join(__dirname, "src", "agent.js"), "utf8");
chequear("agent.js aplica el filtro antes de la reconciliación final", src.indexOf("guiasInventadas.corregir(") > 0 && src.indexOf("guiasInventadas.corregir(") < src.indexOf("RECONCILIACIÓN FINAL"));

console.log(`\n${ok} ok · ${mal} mal`);
process.exit(mal ? 1 : 0);
