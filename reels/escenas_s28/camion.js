module.exports = {
  hl: ["camión", "chupa", "pasas?", "imaginando.", "empuja", "avienta", "lado,", "rapidísimo,", "presión,", "jala", "chupa,", "empujón.", "Dos", "golpes", "espacio,", "firme", "apretarlo,", "nunca", "Mándaselo", "mulas."],
  scenes: [
    { shot: "r80_gancho", sfx: [["viento", 0.05, 0.55], ["impact", 0.2, 0.4], ["whoosh3", "chupa", 0.45], ["ding", "imaginando.", 0.35]] },
    { cue: "Adelante,", shot: "r80_adelante", tr: "zoom", sfx: [["whoosh2", "empuja", 0.45], ["hit2", "avienta", 0.5]] },
    { cue: "Pero", shot: "r80_lado", tr: "barrido", sfx: [["viento", "rapidísimo,", 0.5], ["bajo", "presión,", 0.45], ["whip", "jala", 0.5]] },
    { cue: "O", shot: "r80_golpes", tr: "giro", sfx: [["pop", "chupa,", 0.45], ["impact", "empujón.", 0.55], ["ding", "Dos", 0.45]] },
    { cue: "Por", shot: "r80_espacio", tr: "zoom", sfx: [["ding", "espacio,", 0.4]] },
    { cue: "con#2", shot: "r80_firme", tr: "barrido", sfx: [["buzz", "firme", 0.3], ["pop", "apretarlo,", 0.45]] },
    { cue: "nunca", shot: "r80_nunca", tr: "glitch", sfx: [["buzz", 0, 0.4], ["whoosh", "quedes", 0.5]] },
    { cue: "Mándaselo", shot: "r80_cta", tr: "zoom", sfx: [["impact", 0.35, 0.5], ["pito", "mulas.", 0.35]] },
  ],
  cover: { scene: 0, at: 0.6 },
};
