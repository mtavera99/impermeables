module.exports = {
  hl: ["llanta", "gorda", "Espérate,", "peor.", "ancha", "empuja", "peso.", "delgada", "girar", "curva,", "rodar", "barril.", "cuesta", "acostarse.", "angosto", "ahorcada,", "pisa", "menos", "brava,", "ropero.", "Mándaselo", "carro."],
  scenes: [
    { shot: "r82_gancho", sfx: [["pop", 0.12, 0.5], ["pop2", "más", 0.5], ["sube", "gorda", 0.45], ["impact", "Espérate,", 0.5], ["bajo", "peor.", 0.4]] },
    { cue: "La#2", shot: "r82_atras", tr: "zoom", sfx: [["pop", "ancha", 0.4], ["hit2", "carga", 0.5]] },
    { cue: "La#2", shot: "r82_adelante", tr: "barrido", sfx: [["whoosh2", 0.1, 0.35], ["skid", "delgada", 0.25], ["ding", "girar", 0.4]] },
    { cue: "Y", shot: "r82_barril", tr: "giro", sfx: [["whoosh", "rodar", 0.35], ["pop3", "barril.", 0.5]] },
    { cue: "Entre", shot: "r82_cuesta", tr: "zoom", sfx: [["pop", 0.1, 0.4], ["buzz", "cuesta", 0.35]] },
    { cue: "Y", shot: "r82_ahorcada", tr: "glitch", sfx: [["riser", "queda", 0.35], ["impact", "ahorcada,", 0.45], ["bajo", "pisa", 0.45]] },
    { cue: "Se", shot: "r82_ropero", tr: "blur", sfx: [["boom", 0.05, 0.45], ["skid", "pero", 0.45], ["hit2", "ropero.", 0.45]] },
    { cue: "Mándaselo", shot: "r82_cta", tr: "barrido", sfx: [["pop", "quiere", 0.45], ["pito", "carro.", 0.35]] },
  ],
  cover: { scene: 0, at: 0.42 },
};
