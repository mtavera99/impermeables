// Reel 87 — pelitos: la llanta nace en su molde
module.exports = {
  hl: ["pelitos", "nada.", "cicatrices.", "molde", "caliente,", "presión.", "aire", "huequitos,", "hilito", "caucho.", "pelitos.", "agarran", "desgaste.", "ojo,", "nueva:", "años", "guardada.", "Mándaselo", "uno."],
  cover: { scene: 4, at: 0.93 },
  scenes: [
    { shot: "r87_gancho", sfx: [["pop3", 0.3, 0.8], ["hit2", 0.32, 0.4], ["pop2", "pelitos", 0.5]] },
    { cue: "Para#2", shot: "r87_nada", tr: "glitch", sfx: [["impact", "nada.", 0.7], ["pop", "cicatrices.", 0.5], ["ding", "cicatrices.", 0.35]] },
    { cue: "La", shot: "r87_molde", tr: "zoom", sfx: [["boom", "molde", 0.7], ["riser", "caliente,", 0.4], ["buzz", "presión.", 0.35]] },
    { cue: "El", shot: "r87_aire", tr: "barrido", sfx: [["viento", 0.1, 0.45], ["pop", "huequitos,", 0.45], ["sube", "cuela", 0.4], ["pop2", "hilito", 0.4]] },
    { cue: "Abren", shot: "r87_abren", tr: "giro", sfx: [["whoosh3", 0.1, 0.5], ["pop3", 0.4, 0.5], ["ding", "pelitos.", 0.55]] },
    { cue: "No", shot: "r87_mitos", tr: "glitch", sfx: [["skid", 0.1, 0.35], ["buzz", "más,", 0.45], ["whip", "miden", 0.4], ["buzz", "desgaste.", 0.45]] },
    { cue: "Y", shot: "r87_vieja", tr: "zoom", sfx: [["ding", "ojo,", 0.5], ["pop2", "nueva:", 0.5], ["viento", "años", 0.5], ["impact", "guardada.", 0.35]] },
    { cue: "Mándaselo", shot: "r87_cta", tr: "barrido", sfx: [["pop", 0.31, 0.5], ["pop2", 0.93, 0.5], ["pop3", 1.55, 0.5], ["pop", 2.17, 0.5]] },
  ],
};
