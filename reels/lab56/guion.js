// MUESTRA Opus 5.6 (22-dic-2026) · "¿Por qué siempre cojo el hueco?" · NO está en la cola ni se publica.
// Todo vive en reels/lab56/: no toca escena_toon.html, munecos.js, los specs ni la cola.
const { VOCES } = require("../specs_serie.js");
const P = VOCES.parce, R = VOCES.rigo;
const v = (base, estilo) => ({ gemini: base.gemini, voz: { perfil: base.voz.perfil, estilo } });
module.exports = { slug: "lab56_mirada", partes: [
  { quien: "parce", pausa: 0.8, texto: "¡Un hueco! No lo voy a coger, no lo voy a coger, ¡no lo voy a coger!", ...v(P, "asustado, hablándose a sí mismo entre dientes mientras maneja; arranca con un grito de sorpresa y cada repetición sale más rápida, más aguda y más desesperada. Ritmo: muy rápido.") },
  { quien: "rigo", pausa: 0.25, texto: "¿Sabe por qué lo cogió, mijo? Porque no le quitó los ojos de encima.", ...v(R, "tranquilo y socarrón, como quien ya sabía lo que iba a pasar; regaña bajito y con cariño, disfrutando el chiste. Ritmo: normal.") },
  { quien: "parce", pausa: 0.5, texto: "¿Y entonces para dónde miro?", ...v(P, "confundido y adolorido, con voz de niño regañado. Ritmo: rápido.") },
  { quien: "rigo", pausa: 0.3, texto: "La moto se va para donde van sus ojos. Si mira el hueco, los hombros, las manos y la llanta lo siguen.", ...v(R, "explicando con autoridad de maestro viejo, bajando la voz como contando un secreto, y marcando cada parte de la lista. Ritmo: normal, sin pausas largas.") },
  { quien: "rigo", pausa: 0.25, texto: "Véalo una sola vez, y clave los ojos en la salida.", ...v(R, "firme y animando, como entrenador justo antes de la jugada. Ritmo: normal.") },
  { quien: "parce", pausa: 0.12, texto: "¡Uy, pasé! ¿Sí me vio, Don Rigo? ¡Soy un duro!", ...v(P, "eufórico, celebrando y creyéndose el mejor, riéndose. Ritmo: rápido.") },
  { quien: "rigo", pausa: 1.0, texto: "¡Mijo, mire para adelante!", ...v(R, "gritando de susto, alarmado, de golpe. Ritmo: muy rápido.") },
  { quien: "rigo", pausa: 0.55, texto: "Mándeselo al que los coge todos.", ...v(R, "resignado y seco, con humor, después de ver el golpe; un suspiro corto antes de hablar. Ritmo: normal.") },
] };
