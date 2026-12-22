// Reel 89 — caliente: la llanta del paseo
module.exports = {
  hl: ["sacaste", "aire", "más?", "baja.", "calienta,", "hincha,", "presión", "solita.", "normal.", "manual", "fría.", "caliente,", "enfríe", "debajo.", "dobla", "calienta", "gasolina.", "mañana,", "salir.", "Mándaselo", "paseo."],
  cover: { title: ["¿Le SACASTE AIRE recién", "LLEGADO?"], scene: 0, at: 0.6 },
  scenes: [
    { shot: "r89_gancho", sfx: [["hit2", 0.2, 0.6], ["viento", 0.22, 0.6], ["gota", 0.9, 0.35]] },
    { cue: "La#2", shot: "r89_baja", tr: "zoom", sfx: [["bajo", 0.1, 0.5], ["impact", "baja.", 0.6]] },
    { cue: "Cuando", shot: "r89_hincha", tr: "barrido", sfx: [["whoosh", 0.1, 0.3], ["riser", "calienta,", 0.4], ["pop3", "hincha,", 0.55], ["sube", "presión", 0.45]] },
    { cue: "Eso", shot: "r89_frio", tr: "glitch", sfx: [["ding", "normal.", 0.5], ["whoosh2", "manual", 0.4], ["pop", "fría.", 0.5]] },
    { cue: "Si", shot: "r89_raya", tr: "zoom", sfx: [["viento", "caliente,", 0.5], ["bajo", "enfríe", 0.5], ["buzz", "debajo.", 0.45]] },
    { cue: "Y", shot: "r89_danos", tr: "barrido", sfx: [["pop", "dobla", 0.5], ["pop2", "calienta", 0.5], ["pop3", "gasolina.", 0.5]] },
    { cue: "Mídela", shot: "r89_manana", tr: "giro", sfx: [["ding", "mañana,", 0.5], ["pop", "salir.", 0.45]] },
    { cue: "Mándaselo", shot: "r89_cta", tr: "zoom", sfx: [["pop", 0.15, 0.4], ["viento", "calibra", 0.5], ["pop3", "paseo.", 0.45]] },
  ],
};
