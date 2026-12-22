// Reel 86 — respiradero: la gasolina que no baja por culpa del huequito
module.exports = {
  hl: ["apaga", "andando,", "gasolina?", "tapa", "tanque.", "fssss?", "daño.", "huequito", "aire.", "mugre,", "vacío,", "botella", "pega.", "bajar.", "ahoga", "lleno.", "Abres,", "prende", "huequito,", "listo.", "Mándaselo", "bujía."],
  cover: { title: ["¿Se te apaga CON", "GASOLINA?"], scene: 5, at: 0.95 },
  scenes: [
    { shot: "r86_gancho", sfx: [["hit2", 0.28, 0.7], ["skid", 1.0, 0.3], ["hit2", 1.7, 0.5], ["buzz", "gasolina?", 0.35]] },
    { cue: "Antes", shot: "r86_tapa", tr: "zoom", sfx: [["cash", "taller,", 0.35], ["buzz", "taller,", 0.3], ["click", "abre", 0.8], ["pop", "tanque.", 0.5]] },
    { cue: "¿Sonó", shot: "r86_fsss", tr: "glitch", sfx: [["viento", "fssss?", 0.9], ["impact", "daño.", 0.5]] },
    { cue: "La", shot: "r86_huequito", tr: "zoom", sfx: [["ding", "huequito", 0.4], ["hit2", "mugre,", 0.7], ["riser", "vacío,", 0.4]] },
    { cue: "como", shot: "r86_botella", tr: "barrido", sfx: [["sube", "chupas", 0.35], ["pop3", "pega.", 0.7]] },
    { cue: "Y#2", shot: "r86_ahogada", tr: "giro", sfx: [["gota", 0.4, 0.6], ["buzz", "bajar.", 0.45], ["pop", "ahoga", 0.45], ["pop2", "lleno.", 0.45]] },
    { cue: "Abres,", shot: "r86_prende", tr: "zoom", sfx: [["pop", 0.02, 0.6], ["whoosh", "entra", 0.45], ["boom", "prende", 0.5], ["ding", "prende", 0.4]] },
    { cue: "Limpia", shot: "r86_limpia", tr: "barrido", sfx: [["tick", 0.35, 0.5], ["tick", 0.65, 0.5], ["pop2", "huequito,", 0.5], ["ding", "listo.", 0.6]] },
    { cue: "Mándaselo", shot: "r86_cta", tr: "giro", sfx: [["hit2", 0.2, 0.4], ["hit2", 0.45, 0.4], ["pop3", 0.55, 0.45], ["impact", "bujía.", 0.5]] },
  ],
};
