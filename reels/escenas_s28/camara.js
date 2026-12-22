module.exports = {
  hl: ["celular", "manubrio?", "dañando", "cámara.", "advirtió", "Apple.", "lente", "diminutas", "flotan", "vibración", "golpea", "miles", "borroso.", "mapa?", "Guarda", "hable.", "V10", "casco", "GPS", "música.", "par", "noventa", "nueve", "mil", "novecientos.", "envío", "no", "incluido,", "recibir.", "Mándaselo", "temblando."],
  scenes: [
    { shot: "r79_gancho", sfx: [["buzz", 0.05, 0.5], ["impact", 0.08, 0.4], ["whoosh2", "dañando", 0.4], ["glitch", "cámara.", 0.4]] },
    { cue: "Y", shot: "r79_aviso", tr: "giro", sfx: [["pop", 0.2, 0.4], ["impact", "advirtió", 0.4]] },
    { cue: "Adentro", shot: "r79_adentro", tr: "zoom", sfx: [["sube", "piezas", 0.35], ["pop2", "flotan", 0.4], ["ding", "foto", 0.4]] },
    { cue: "La#2", shot: "r79_golpes", tr: "glitch", sfx: [["buzz", 0, 0.4], ["hit2", "golpea", 0.5], ["hit2", "miles", 0.5], ["hit2", "veces", 0.5], ["impact", "minuto,", 0.45]] },
    { cue: "y", shot: "r79_borroso", tr: "blur", sfx: [["click", 0.2, 0.6], ["bajo", "borroso.", 0.5]] },
    { cue: "Y", shot: "r79_guarda", tr: "barrido", sfx: [["pop", 0.05, 0.4], ["whoosh", "Guarda", 0.4], ["ding", "hable.", 0.4]] },
    { cue: "Con", shot: "r79_v10", tr: "zoom", sfx: [["ding", 0.1, 0.4], ["pop", "GPS", 0.4], ["pop2", "música.", 0.4]] },
    { cue: "El#4", shot: "r79_precio", tr: "giro", sfx: [["cash", "noventa", 0.5], ["pop", "envío", 0.4], ["ding", "pagas", 0.4]] },
    { cue: "Mándaselo", shot: "r79_cta", tr: "glitch", sfx: [["buzz", 0, 0.5], ["buzz", "temblando.", 0.5]] },
  ],
  cover: { scene: 0, at: 0.45 },
};
