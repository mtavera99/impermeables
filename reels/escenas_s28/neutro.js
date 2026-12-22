module.exports = {
  hl: ["neutro", "primera", "segunda,", "abajo", "capricho:", "salvar.", "loma,", "frenando", "pateando", "último,", "freno", "motor", "patees,", "siempre", "primera.", "medio", "toque,", "suavecito.", "Mándaselo", "semáforo."],
  scenes: [
    { shot: "r78_gancho", sfx: [["impact", 0.2, 0.45], ["pop", "primera", 0.4], ["pop2", "segunda,", 0.4], ["ding", "abajo", 0.4]] },
    { cue: "No#2", shot: "r78_salva", tr: "zoom", sfx: [["whoosh2", 0.05, 0.4], ["ding", "salvar.", 0.45]] },
    { cue: "Imagínate", shot: "r78_loma", tr: "barrido", sfx: [["whoosh3", "bajando", 0.35], ["skid", "frenando", 0.5], ["hit2", "pateando", 0.5], ["hit2", "palanca", 0.5]] },
    { cue: "Si", shot: "r78_mal", tr: "glitch", sfx: [["impact", 0.45, 0.45], ["riser", "te", 0.4], ["buzz", "freno", 0.4]] },
    { cue: "Por", shot: "r78_primera", tr: "giro", sfx: [["hit2", "más", 0.5], ["hit2", "patees,", 0.5], ["impact", "abajo", 0.55], ["ding", "primera.", 0.4]] },
    { cue: "Y", shot: "r78_medio", tr: "zoom", sfx: [["click", "toque,", 0.6], ["ding", "suavecito.", 0.4]] },
    { cue: "Mándaselo", shot: "r78_cta", tr: "barrido", sfx: [["tick", 0.2, 0.5], ["tick", 0.45, 0.5], ["pito", "encuentra", 0.45]] },
  ],
  cover: { scene: 0, at: 0.93 },
};
