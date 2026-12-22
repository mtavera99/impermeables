module.exports = {
  hl: ["cien", "rápido?", "ganas.", "veinte", "kilómetros,", "ochenta", "tres", "minutos.", "Tres.", "cuesta?", "aire", "casi", "veces", "duro", "sesenta.", "pecho", "vela", "barco,", "motor", "gasolina.", "minutos,", "tanquear", "Mándaselo", "tarde."],
  scenes: [
    { shot: "r83_gancho", sfx: [["whoosh3", 0, 0.5], ["impact", 0.3, 0.55], ["pito", "ganas.", 0.25]] },
    { cue: "En", shot: "r83_carrera", tr: "barrido", sfx: [["pop", "veinte", 0.4], ["whoosh", "cien", 0.4], ["ding", "ochenta", 0.35]] },
    { cue: "te", shot: "r83_tres", tr: "zoom", sfx: [["tick", "tres", 0.6], ["tick", "minutos.", 0.6], ["bajo", "Tres.", 0.5]] },
    { cue: "Y", shot: "r83_cuenta", tr: "giro", sfx: [["pop2", 0.2, 0.4], ["cash", "cuesta?", 0.45]] },
    { cue: "A", shot: "r83_sopla", tr: "glitch", sfx: [["viento", 0.05, 0.6], ["impact", "casi", 0.45], ["pop", "duro", 0.4]] },
    { cue: "Tu", shot: "r83_vela", tr: "zoom", sfx: [["viento", 0, 0.45], ["whip", "vela", 0.45]] },
    { cue: "y", shot: "r83_pulso", tr: "giro", sfx: [["hit2", "pelea", 0.5], ["riser", "contra", 0.35], ["gota", "gasolina.", 0.5]] },
    { cue: "Tres", shot: "r83_balanza", tr: "barrido", sfx: [["ding", 0.15, 0.35], ["impact", "tanquear", 0.5], ["cash", "seguido.", 0.4]] },
    { cue: "Mándaselo", shot: "r83_cta", tr: "giro", sfx: [["buzz", 0.05, 0.35], ["ding", 0.1, 0.4], ["pop", "siempre", 0.45], ["bajo", "tarde.", 0.35]] },
  ],
  cover: { scene: 0, at: 0.6 },
};
