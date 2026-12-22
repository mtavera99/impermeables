module.exports = {
  hl: ["dos", "minutos", "batería?", "descargando", "arranque", "corrientazo", "ralentí,", "alcanzan", "peor:", "todos", "matando", "poquitos.", "quieta?", "rodar", "veinte", "semana,", "desconéctale", "negativo.", "Mándaselo", "vacaciones."],
  scenes: [
    { shot: "r77_gancho", sfx: [["pop", 0.05, 0.45], ["tick", 0.35, 0.5], ["tick", 0.8, 0.4], ["buzz", "descargando", 0.4], ["impact", "descargando", 0.4]] },
    { cue: "Cada", shot: "r77_arranque", tr: "zoom", sfx: [["glitch", "corrientazo", 0.4], ["boom", "corrientazo", 0.45], ["buzz", "batería.", 0.3]] },
    { cue: "Y", shot: "r77_ralenti", tr: "barrido", sfx: [["gota", 0.6, 0.5], ["gota", "minutos", 0.5], ["pop2", "alcanzan", 0.4], ["gota", "devolvérselo.", 0.5]] },
    { cue: "Y", shot: "r77_dias", tr: "giro", sfx: [["tick", "haces", 0.5], ["tick", "todos", 0.5], ["tick", "días.", 0.5], ["bajo", "matando", 0.5]] },
    { cue: "La#2", shot: "r77_rodar", tr: "blur", sfx: [["whoosh2", "Sácala", 0.45], ["ding", "veinte", 0.4], ["sube", "por", 0.4]] },
    { cue: "desconéctale", shot: "r77_negativo", tr: "zoom", sfx: [["click", 0.35, 0.5], ["pop", "negativo.", 0.5]] },
    { cue: "Mándaselo", shot: "r77_cta", tr: "barrido", sfx: [["pop3", "guardada", 0.35], ["ding", "vacaciones.", 0.4]] },
  ],
  cover: { scene: 0, at: 0.95 },
};
