// 10-dic: después de "¿para qué ciudad sería?", una frase no es un municipio
// ("...$25.100 de envío a Pero vende casco"). Y "Puerto Boyacá" no es "Puerto".
const assert = require("assert");
const c = require("./src/cotizacion");
const base = [
  { role: "user", content: "¡Hola! Quiero la promo de intercomunicadores!" },
  { role: "assistant", content: "Tenemos el combo de 2 intercomunicadores V10 2X por $99.900. ¿Para qué ciudad o municipio sería? Así te doy el total exacto." },
];
const destino = (t) => c.destinoDelHilo({ messages: base.concat([{ role: "user", content: t }]) }, t).ciudad;
let n = 0;
for (const t of ["Pero vende casco", "Viene con el casco", "Disculpa la molestia", "Tienen garantía"]) {
  assert.strictEqual(destino(t), "", t); n++;
}
for (const [t, esperado] of [["pitalito", "pitalito"], ["abejoral", "abejoral"], ["Medellin", "Medellin"],
  ["Santa Rosa de Osos", "Santa Rosa de Osos"], ["Puerto Boyacá", "Puerto Boyacá"], ["El Carmen de Bolívar", "El Carmen de Bolívar"],
  ["San Onofre, Sucre", "San Onofre"], ["Pitalito Huila", "Pitalito"]]) {
  assert.strictEqual(destino(t), esperado, t); n++;
}
// y la frase tampoco se lee como ciudad dos mensajes después
const conv = { messages: base.concat([{ role: "user", content: "Viene con el casco" }, { role: "assistant", content: "No, es el intercomunicador." }, { role: "user", content: "ah ok" }]) };
assert.strictEqual(c.destinoDelHilo(conv, "ah ok").ciudad, ""); n++;
console.log(`OK ${n}/${n}`);
