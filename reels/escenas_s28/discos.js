// Reel 90 — discos: los huecos son salidas de emergencia
module.exports = {
  hl: ["huecos", "disco", "adorno?", "salida", "emergencia.", "aprieta", "hirviendo.", "llueve,", "agua.", "agua,", "calor", "polvo,", "morder.", "frío,", "uña", "borde.", "escalón?", "acabando.", "Mándaselo", "nunca"],
  cover: { title: ["¿Los huecos del disco son", "DE ADORNO?"], scene: 0, at: 0.7 },
  scenes: [
    { shot: "r90_gancho", sfx: [["hit2", 0.18, 0.5], ["ding", 0.3, 0.45], ["pop2", "adorno?", 0.5]] },
    { cue: "No", shot: "r90_salida", tr: "glitch", sfx: [["buzz", 0.05, 0.5], ["whoosh2", "salida", 0.45], ["ding", "salida", 0.5], ["impact", "emergencia.", 0.45]] },
    { cue: "Cuando", shot: "r90_hierve", tr: "zoom", sfx: [["impact", "aprieta", 0.65], ["riser", "pone", 0.4], ["skid", "aprieta", 0.35]] },
    { cue: "Y#2", shot: "r90_agua", tr: "barrido", sfx: [["lluvia", 0.05, 0.4], ["gota", "mete", 0.6], ["pop2", "agua.", 0.45]] },
    { cue: "Por", shot: "r90_fuga", tr: "zoom", sfx: [["whoosh", "agua,", 0.45], ["whoosh2", "calor", 0.45], ["whoosh3", "polvo,", 0.45], ["hit2", "morder.", 0.65]] },
    { cue: "Ahora", shot: "r90_prueba", tr: "giro", sfx: [["pop", 0.1, 0.5], ["ding", "frío,", 0.35], ["whip", "uña", 0.4]] },
    { cue: "¿Sientes", shot: "r90_escalon", tr: "zoom", sfx: [["tick", "escalón?", 0.8], ["pop3", "escalón?", 0.5], ["impact", "acabando.", 0.7]] },
    { cue: "Mándaselo", shot: "r90_cta", tr: "barrido", sfx: [["pop", 0.3, 0.45], ["gota", 0.7, 0.4], ["pop3", "nunca", 0.45]] },
  ],
};
