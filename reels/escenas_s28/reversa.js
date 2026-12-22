// Reel 85 — reversa: la palanca sin R y las patas que empujan
module.exports = {
  hl: ["reversa?", "tú.", "liviana:", "sientas,", "empujas", "atrás.", "peso,", "piezas", "plata,", "dos", "Wing", "cuatrocientos", "botón", "solita", "frente", "bajada,", "suerte", "cola.", "Mándaselo", "ayuda"],
  cover: { title: ["¿Por qué no tienen", "REVERSA?"], scene: 2, at: 0.93 },
  scenes: [
    { shot: "r85_gancho", sfx: [["pito", 0.05, 0.35], ["impact", 0.3, 0.6], ["tick", 0.8, 0.4], ["pito", 1.2, 0.3], ["buzz", "reversa?", 0.5]] },
    { cue: "Porque", shot: "r85_plano", tr: "glitch", sfx: [["pop", 0.25, 0.45], ["ding", "tú.", 0.5]] },
    { cue: "Una", shot: "r85_empuja", tr: "barrido", sfx: [["pop2", "liviana:", 0.45], ["impact", "sientas,", 0.4], ["whoosh", "empujas", 0.4], ["ding", "atrás.", 0.4]] },
    { cue: "Ponerle", shot: "r85_carga", tr: "zoom", sfx: [["impact", "peso,", 0.7], ["hit2", "piezas", 0.6], ["cash", "plata,", 0.6], ["tick", "dos", 0.6]] },
    { cue: "Pero", shot: "r85_gigante", tr: "giro", sfx: [["impact", "cuatrocientos", 0.45], ["click", "botón", 0.9], ["pito", "solita", 0.35]] },
    { cue: "¿Y#2", shot: "r85_bajada", tr: "glitch", sfx: [["skid", 0.3, 0.35], ["buzz", "suerte", 0.45]] },
    { cue: "Métela", shot: "r85_cola", tr: "barrido", sfx: [["whoosh2", 0.2, 0.35], ["ding", "cola.", 0.6]] },
    { cue: "Mándaselo", shot: "r85_cta", tr: "zoom", sfx: [["pop", 0.35, 0.5], ["skid", 0.9, 0.3], ["pop3", "ayuda", 0.4]] },
  ],
};
