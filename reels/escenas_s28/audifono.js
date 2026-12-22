// Reel 88 — audifono: medio mundo apagado (vende V10)
module.exports = {
  hl: ["audífono", "oreja?", "medio", "apagado.", "pito,", "ambulancia,", "atrás.", "sale,", "entierra,", "pierde.", "oreja:", "casco.", "V10:", "música,", "mapa,", "calle.", "novecientos.", "envío", "recibir.", "Mándaselo", "perdió"],
  cover: { title: ["¿Un audífono debajo", "DEL CASCO?"], scene: 0, at: 0.8 },
  scenes: [
    { shot: "r88_gancho", img: "img_ads/v10_par.jpg", sfx: [["boom", 0.2, 0.6], ["hit2", 0.25, 0.5], ["buzz", "oreja?", 0.4]] },
    { cue: "Entonces", shot: "r88_medio", tr: "zoom", sfx: [["pop", 0.1, 0.4], ["click", "apagado.", 0.9], ["glitch", "apagado.", 0.35]] },
    { cue: "Te", shot: "r88_atras", tr: "barrido", sfx: [["pito", "pito,", 0.6], ["buzz", "ambulancia,", 0.4], ["whoosh3", "atrás.", 0.55]] },
    { cue: "Y#2", shot: "r88_vinetas", tr: "glitch", sfx: [["hit2", "casco,", 0.5], ["pop", "sale,", 0.55], ["buzz", "entierra,", 0.45], ["gota", "pierde.", 0.7]] },
    { cue: "El#2", shot: "r88_parlante", tr: "giro", sfx: [["buzz", "oreja:", 0.45], ["whoosh", "casco.", 0.35], ["ding", "casco.", 0.55]] },
    { cue: "Así", shot: "r88_v10", tr: "zoom", sfx: [["pop", 0.3, 0.45], ["pop", "música,", 0.5], ["pop2", "mapa,", 0.5], ["pop3", "calle.", 0.5]] },
    { cue: "El#3", shot: "r88_precio", tr: "barrido", sfx: [["cash", "noventa", 0.6], ["pop2", "envío", 0.5], ["ding", "recibir.", 0.5]] },
    { cue: "Mándaselo", shot: "r88_cta", tr: "giro", sfx: [["hit2", 0.1, 0.45], ["gota", 0.7, 0.5], ["pop3", "perdió", 0.45]] },
  ],
};
