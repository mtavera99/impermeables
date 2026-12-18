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
  cover: { skip: true, scene: 0, at: 0.8 },
  scenes: [
    { img: "img_gemini/fondo_lateral.jpg", shot: "viento", shake: ["decibeles."], sfx: [["viento", 0, 0.5], ["whip", 0, 0.5], ["bajo", 0.25, 0.7], ["sube", "noventa", 0.35], ["boom", "decibeles.", 0.6]] },
    { cue: "licuadora", shot: "licuadora", shake: [0.45], sfx: [["licuadora", 0.25, 0.5], ["hit2", 0.4, 0.5], ["bajo", 0.45, 0.5]] },
    { cue: "ochenta#2", shot: "oreja", shake: ["dañar."], sfx: [["hit2", 0.05, 0.45], ["pop2", "horas,", 0.4], ["boom", "dañar.", 0.7]] },
    { cue: "pito", shot: "pito", sfx: [["pito", 0.05, 0.25], ["glitch", 0.1, 0.25]] },
    { cue: "tapones", shot: "tapones", shake: [0.55], sfx: [["impact", 0.5, 0.45], ["ding", "ruido", 0.35], ["pop3", "dejan", 0.4]] },
    { cue: "intercomunicador,", shot: "intercom", sfx: [["click", "mantenlo", 0.5], ["tick", "bajo.", 0.4], ["pop2", "bajo.", 0.35]] },
    { cue: "Mándaselo", shot: "mandalo", sfx: [["viento", 0, 0.4], ["bajo", 0.2, 0.6], ["cash", 0.6, 0.25]] },
  ],
};
// Estilo EDITORIAL (referencia del dueño 17-dic): mundo vectorial que se mueve + foto real + tarjetas de datos
module.exports.ed_ruido = {
  html: "escena_editorial.html", slug: "reel47_ruido_casco_ED", audioFrom: "reel47_ruido_casco", tempo: 1.05, previews: "auto",
  merge: [], maxExtra: 20,
  hl: ["noventa", "licuadora", "dañar.", "pito", "tapones", "bajo.", "sordo"],
  checklist: [["Tapones para moto", "tapones"], ["Intercom a volumen bajo", "bajo."]],
  cover: { title: ["El viento en tu casco", "te está dejando sordo"], scene: 0, at: 0.6 },
  scenes: [
    { img: "img_gemini/fondo_vector_carretera.jpg", shot: "ruta", ring: true, wind: true, from: 220, sfx: [["viento", 0, 0.45], ["sube", "noventa", 0.3], ["bajo", "decibeles.", 0.5]] },
    { cue: "licuadora", shot: "barras", speed: 0.6, sfx: [["pop2", 0.3, 0.3], ["tick", 0.25, 0.3], ["tick", 0.47, 0.3], ["pop", 0.69, 0.35], ["licuadora", 0.95, 0.35]] },
    { cue: "ochenta#2", shot: "horas", speed: 0.5, sfx: [["pop3", 0.1, 0.35], ["tick", "horas,", 0.4], ["boom", "dañar.", 0.5]] },
    { cue: "después", shot: "parada", stop: true, sfx: [["skid", 0.2, 0.25], ["pito", "pito", 0.22]] },
    { cue: "tapones", shot: "tapones", close: true, speed: 0, sfx: [["whoosh2", 0.4, 0.35], ["pop", 1.2, 0.4], ["ding", "ruido", 0.3], ["pop2", "dejan", 0.35]] },
    { cue: "intercomunicador,", shot: "intercom", cont: true, speed: 0, sfx: [["click", "mantenlo", 0.5], ["pop3", "bajo.", 0.35]] },
    { cue: "Mándaselo", shot: "ruta", wind: false, cta: true, from: -350, speed: 1, sfx: [["viento", 0, 0.35], ["cash", 0.6, 0.25]] },
  ],
};

// Estilo CARICATURA (ref. @lacasadelmoterocol, 17-dic noche): todo dibujado, cámaras que cambian dentro del mismo mundo
module.exports.toon_ruido = {
  html: "escena_toon.html", slug: "reel47_ruido_casco_TOON", audioFrom: "reel47_ruido_casco", tempo: 1.05, previews: "auto",
  merge: [], maxExtra: 20,
  hl: ["noventa", "licuadora", "dañar.", "pito", "tapones", "bajo."],
  cover: { title: ["El viento en tu casco", "TE DEJA SORDO"], scene: 0, at: 0.75 },
  scenes: [
    { shot: "atras", sfx: [["pop", 0.05, 0.35], ["viento", "viento", 0.4], ["whoosh", "casco", 0.3], ["sube", "noventa", 0.3], ["bajo", "decibeles.", 0.5]] },
    { cue: "Es", shot: "licuadora", sfx: [["pop2", "licuadora", 0.4], ["licuadora", "prendida", 0.35], ["whip", "pegada", 0.3]] },
    { cue: "Y", shot: "horas", sfx: [["tick", "cinco", 0.4], ["pop3", "horas,", 0.35], ["tick", 1.0, 0.25], ["tick", 1.5, 0.25], ["tick", 2.0, 0.25], ["boom", "dañar.", 0.45]] },
    { cue: "eso,", shot: "noche", stopAt: 0.4, sfx: [["skid", 0.5, 0.2], ["pito", "pito", 0.2]] },
    { cue: "Usa", shot: "tapones", sfx: [["whoosh2", 0.3, 0.3], ["pop", 1.2, 0.45], ["ding", "ruido", 0.3], ["pop2", "oír", 0.35]] },
    { cue: "Y", shot: "intercom", speed: 1, sfx: [["click", 0.6, 0.5], ["tick", "mantenlo", 0.3], ["pop3", "bajo.", 0.35]] },
    { cue: "Mándaselo", shot: "final", sfx: [["impact", 0.3, 0.5], ["pop", 0.95, 0.3]] },
  ],
};
