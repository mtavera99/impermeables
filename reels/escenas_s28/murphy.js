// Reel 84 — murphy: la nube que te persigue
module.exports = {
  hl: ["siempre", "llueve", "dejas", "impermeable?", "cabeza", "trampa.", "acuerdas.", "escurriendo", "olvida", "nunca.", "ganarle:", "casa.", "moto.", "BikerPro:", "chaqueta,", "pantalón", "zapatones,", "bolsa.", "WhatsApp", "recibir.", "Mándaselo", "llover."],
  cover: { title: ["¿Por qué llueve cuando", "NO LO LLEVAS?"], scene: 0, at: 0.86 },
  scenes: [
    { shot: "r84_gancho", img: "../docs/img/conjunto-calle.jpg", sfx: [["impact", 0.22, 0.75], ["lluvia", 0.25, 0.5], ["pop", "dejas", 0.5]] },
    { cue: "No", shot: "r84_cabeza", tr: "glitch", sfx: [["buzz", "suerte:", 0.45], ["pop2", "cabeza", 0.5], ["whip", "trampa.", 0.5], ["ding", "trampa.", 0.4]] },
    { cue: "Los", shot: "r84_calendario", tr: "giro", sfx: [["pop", 0.15, 0.4], ["pop3", 0.45, 0.4], ["whoosh2", "acuerdas.", 0.45]] },
    { cue: "Pero", shot: "r84_oficina", tr: "zoom", sfx: [["gota", 0.3, 0.6], ["gota", "escurriendo", 0.6], ["click", "olvida", 0.8], ["ding", "nunca.", 0.45]] },
    { cue: "Y", shot: "r84_muda", tr: "barrido", sfx: [["buzz", "casa.", 0.45], ["impact", "ganarle:", 0.6], ["whoosh", "viva", 0.4], ["impact", "moto.", 0.4], ["ding", "moto.", 0.4]] },
    { cue: "Este", shot: "r84_real", tr: "zoom", sfx: [["pop", "chaqueta,", 0.5], ["pop2", "pantalón", 0.5], ["pop3", "zapatones,", 0.5], ["whoosh3", "bolsa.", 0.45]] },
    { cue: "Lo", shot: "r84_pide", tr: "giro", sfx: [["pop", 0.12, 0.5], ["pop2", 0.75, 0.5], ["cash", "recibir.", 0.5]] },
    { cue: "Mándaselo", shot: "r84_cta", tr: "barrido", sfx: [["pop", 0.1, 0.4], ["lluvia", 0.45, 0.55], ["pop2", "hoy", 0.5]] },
  ],
};
