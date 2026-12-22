module.exports = {
  hl: ["botón", "rojo?", "Tranquilo,", "nada.", "problema", "después.", "emergencia:", "acelerador,", "apagas", "manubrio.", "llave", "on.", "luz", "batería.", "clásico:", "empujas", "tres", "cuadras,", "mecánico,", "botón.", "Mándaselo", "contar."],
  scenes: [
    { shot: "r81_gancho", sfx: [["click", 0.2, 0.7], ["impact", 0.22, 0.4], ["ding", "Tranquilo,", 0.4], ["bajo", "problema", 0.45]] },
    { cue: "Ese", shot: "r81_emergencia", tr: "zoom", sfx: [["riser", "pega", 0.45], ["click", "apagas", 0.7], ["impact", "apagas", 0.45], ["pop", "soltar", 0.4]] },
    { cue: "Pero", shot: "r81_llave", tr: "barrido", sfx: [["pop", "bajas,", 0.4], ["glitch", "dejas", 0.3], ["ding", "on.", 0.4]] },
    { cue: "La#2", shot: "r81_luz", tr: "blur", sfx: [["tick", 0.5, 0.45], ["tick", "y", 0.45], ["buzz", "no", 0.4]] },
    { cue: "Y#2", shot: "r81_empuja", tr: "giro", sfx: [["pop", 0.1, 0.4], ["licuadora", "no", 0.2], ["pop2", "empujas", 0.4], ["pop", "tres", 0.45], ["pop3", "cuadras,", 0.45]] },
    { cue: "llamas", shot: "r81_mecanico", tr: "zoom", sfx: [["whoosh", "mecánico,", 0.4], ["click", "era", 0.8], ["bajo", "era", 0.5], ["ding", "botón.", 0.4]] },
    { cue: "Mándaselo", shot: "r81_cta", tr: "barrido", sfx: [["pop", 0.2, 0.45], ["whip", "no", 0.4], ["pop2", "contar.", 0.35]] },
  ],
  cover: { scene: 0, at: 0.88 },
};
