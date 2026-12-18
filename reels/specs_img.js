// Reels con imágenes generadas en Gemini (cuenta del dueño en Chrome) → escena_img.html
// Reusan la voz ya grabada (audioFrom): 0 créditos de voz.
const P = (text, color) => ({ text, color });
module.exports = {
  img_duenos: {
    html: "escena_img.html", slug: "reel46_pulsar_duke_IMG", audioFrom: "reel46_pulsar_duke_mismo_dueno", tempo: 1.05, previews: "auto",
    merge: [[["dos", "mil", "veinticinco"], "2025"], [["NS", "doscientos"], "NS 200"], [["Duke", "doscientos"], "Duke 200"]], maxExtra: 20,
    cover: { top: "PULSAR Y DUKE", bottom: "MISMO DUEÑO", color: "#ff8a3d", y: 640, scene: 0, at: 0.75 },
    scenes: [
      { img: "img_gemini/fondo_showroom.jpg", shot: "choque", color: "#ff8a3d", shake: [0.32, "dueño."], sfx: [["impact", 0.3, 0.9], ["impact", "dueño.", 0.6], ["ding", "dueño.", 0.4]] },
      { cue: "noviembre", shot: "year", year: 2025, from: 1990, sub: "BAJAJ TOMA EL CONTROL DE KTM", sfx: [["tick", 0.1, 0.4], ["impact", 0.9, 0.5]] },
      { cue: "Bajaj,", shot: "bandera", flag: "bandera_india.png", label: "BAJAJ · INDIA", moto: "ns200.png", motoAt: "Pulsar", pill: P("LA MARCA DE LA PULSAR Y LA BOXER"), pillAt: 0.6, shake: ["Pulsar"], sfx: [["impact", "Pulsar", 0.5]] },
      { cue: "quedó", shot: "control", shake: ["control"], sfx: [["impact", "control", 0.8], ["cash", "control", 0.3]] },
      { cue: "Y", shot: "mapa", pin: [430, 760], motosAt: "dos", shake: [0.5], sfx: [["impact", 0.45, 0.6], ["pop", "Auteco.", 0.4]], pill: P("EN COLOMBIA LAS VENDE AUTECO", "#3ee07a"), pillAt: 1.6 },
      { cue: "Ahora", shot: "compara", atA: "veinticuatro", atB: "veinticinco.", sfx: [["riser", 0, 0.35], ["ding", "veinticuatro", 0.4], ["ding", "veinticinco.", 0.4]] },
      { cue: "Menos", shot: "caballo", shake: [0.1], sfx: [["impact", 0.08, 0.6], ["whoosh", "caballo", 0.6]] },
      { cue: "¿Cuál", shot: "final", sfx: [["pop", "comentarios.", 0.4]] },
    ],
  },
};
module.exports.img_ruido = {
  html: "escena_img.html", slug: "reel47_ruido_casco_IMG", audioFrom: "reel47_ruido_casco", tempo: 1.05, previews: "auto",
  merge: [], maxExtra: 20,
  cover: { top: "EL VIENTO EN TU CASCO", bottom: "TE ESTÁ DEJANDO SORDO", color: "#ff5a5f", fg: "#fff", y: 640, scene: 0, at: 0.8 },
  scenes: [
    { img: "img_gemini/fondo_carretera.jpg", shot: "viento", shake: ["decibeles."], sfx: [["whoosh", 0, 0.5], ["impact", "noventa", 0.7], ["buzz", "noventa", 0.25]] },
    { cue: "licuadora", shot: "licuadora", shake: [0.45], sfx: [["buzz", 0.2, 0.35], ["impact", 0.4, 0.6]] },
    { cue: "ochenta#2", shot: "oreja", shake: ["dañar."], sfx: [["impact", 0.05, 0.5], ["pop", "horas,", 0.4], ["impact", "dañar.", 0.6]] },
    { cue: "pito", shot: "pito", sfx: [["ding", 0.1, 0.5]] },
    { cue: "tapones", shot: "tapones", shake: [0.55], sfx: [["impact", 0.5, 0.5], ["pop", "ruido", 0.4], ["pop", "dejan", 0.4]] },
    { cue: "intercomunicador,", shot: "intercom", sfx: [["click", "volumen", 0.5], ["pop", "bajo.", 0.4]] },
    { cue: "Mándaselo", shot: "mandalo", sfx: [["pop", 0.3, 0.4]] },
  ],
};
