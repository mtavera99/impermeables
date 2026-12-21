// Serie BikerPro con personajes fijos (dic-2026): EL PARCE y DON RIGO. Motor: escena_toon.html + toon/personajes.js + toon/sNN.js.
// Proporción acordada con el dueño: 1 de los 3 Reels diarios con personaje; el resto, formato actual.
// Cada capítulo lleva 3 ganchos escritos (`ganchos`); el primero es el que va en el audio.
const SERIE = {
  t_parce01: {
    slug: "serie_parce01_bolsa",
    ganchos: [
      "Me puse una bolsa de basura de impermeable… y mire lo que me pasó.",
      "Así quedé por ahorrarme el impermeable.",
      "Nunca haga esto cuando se largue a llover en la moto.",
    ],
    texto:
      "Me puse una bolsa de basura de impermeable… y mire lo que me pasó. " +
      "Yo soy el Parce, mensajero, y ese día se largó el aguacero en plena autopista. " +
      "A sesenta, la bolsa se infló como un paracaídas. A las dos cuadras se reventó, y el agua me entró por el cuello. " +
      "Llegué a la entrega empapado, temblando, con el pedido mojado y el cliente bravísimo. " +
      "Ahí aprendí: el impermeable tiene que ser de dos piezas, que cierre bien en el cuello, en los puños y en los tobillos. " +
      "Desde ese día llego seco. ¿Cuál ha sido el peor aguacero que le ha cogido? Cuénteme, y sígame, que el capítulo dos está peor.",
    hl: ["bolsa", "basura", "Parce,", "aguacero", "paracaídas.", "reventó,", "cuello.", "empapado,", "bravísimo.", "dos", "cuello,", "puños", "tobillos.", "seco.", "dos"],
    cover: { title: ["Me puse una BOLSA", "DE IMPERMEABLE 😱"], scene: 2, at: 0.3 },
    producto: { video: "ads/impermeable_ganador_original.mp4", desde: 6.2, dur: 1.7, cue: "Ahí" },
    scenes: [
      { shot: "p_bolsa", sfx: [["lluvia", 0, 0.4], ["viento", 0, 0.5], ["boom", 0.05, 0.45], ["glitch", "pasó.", 0.4]] },
      { cue: "Yo", shot: "p_intro", tr: "zoom", sfx: [["pop", "Parce,", 0.5], ["ding", "mensajero,", 0.4], ["boom", "aguacero", 0.5], ["lluvia", "aguacero", 0.4]] },
      { cue: "A", shot: "p_paracaidas", tr: "barrido", sfx: [["viento", 0, 0.5], ["sube", "infló", 0.45], ["impact", "reventó,", 0.55], ["gota", "cuello.", 0.6]] },
      { cue: "Llegué", shot: "p_entrega", tr: "giro", sfx: [["gota", 0.2, 0.5], ["buzz", "temblando,", 0.3], ["glitch", "bravísimo.", 0.45]] },
      { cue: "Ahí", shot: "p_aprendi", tr: "blur", sfx: [["whoosh", 0, 0.4], ["pop", "dos", 0.5], ["pop2", "cuello,", 0.45], ["pop3", "puños", 0.45], ["pop", "tobillos.", 0.45]] },
      { cue: "Desde", shot: "p_seco", tr: "zoom", sfx: [["ding", "seco.", 0.5], ["lluvia", 0, 0.3], ["pop", "Cuénteme,", 0.45], ["whoosh2", "sígame,", 0.4]] },
    ],
  },
  t_rigo01: {
    voz: { perfil: "Abuelo paisa de 75 años de un pueblo de Antioquia, mecánico de motos de toda la vida. Voz de VIEJO: ronca, rasposa, cascada, con la garganta gastada y un temblorcito de la edad. Acento paisa antioqueño muy marcado, cantadito, con el sonsonete de pueblo.", estilo: "viejito CASCARRABIAS y gruñón, regañando con mal genio desde la primera palabra, como un abuelo bravo que está aburrido de que le roben a los muchachos. Golpeado, alza la voz en lo importante, refunfuña. Nada de locutor ni de voz joven. Ritmo: medio." }, vozGemini: "Algieba" /* voz 5, elegida por el dueño el 21-dic */,
    slug: "serie_rigo01_taller",
    ganchos: [
      "Treinta años de mecánico, mijo, y le voy a contar cómo lo roban en el taller.",
      "Si su mecánico hace esto, cámbielo ya.",
      "Tres mañas del taller que le están sacando la plata.",
    ],
    texto:
      "Treinta años de mecánico, mijo, y le voy a contar cómo lo roban en el taller. " +
      "Primero, el aceite: le cobran el cambio y solo le echan un chorrito encima. Pida que lo vacíen delante suyo y mire salir el aceite viejo. " +
      "Segundo, las pastillas de freno: le cobran unas nuevas y le dejan las mismas. Pida que le entreguen las viejas en la mano. " +
      "Tercero, le dicen que necesita el kit de arrastre completo, y a veces la cadena solo está floja. Pida que se la muestren antes de cambiar nada. " +
      "Un buen mecánico no se pone bravo porque usted mire. Mándeselo al que siempre sale pelado del taller.",
    hl: ["Treinta", "roban", "aceite:", "chorrito", "viejo.", "pastillas", "mismas.", "viejas", "kit", "floja.", "muestren", "bravo", "pelado"],
    merge: [[["Treinta", "años"], "30 años"]],
    cover: { title: ["Así lo ROBAN", "EN EL TALLER 🔧"], scene: 4, at: 0.15 },
    scenes: [
      { shot: "r_hook", sfx: [["boom", 0.05, 0.45], ["cash", "roban", 0.5], ["glitch", "taller.", 0.4]] },
      { cue: "Primero,", shot: "r_aceite", tr: "zoom", sfx: [["pop", "Primero,", 0.5], ["gota", "chorrito", 0.6], ["buzz", "encima.", 0.3], ["ding", "viejo.", 0.45]] },
      { cue: "Segundo,", shot: "r_pastillas", tr: "barrido", sfx: [["pop2", "Segundo,", 0.5], ["glitch", "mismas.", 0.4], ["click", "mano.", 0.5]] },
      { cue: "Tercero,", shot: "r_cadena", tr: "giro", sfx: [["pop3", "Tercero,", 0.5], ["cash", "completo,", 0.45], ["click", "floja.", 0.5], ["ding", "nada.", 0.45]] },
      { cue: "Un", shot: "r_final", tr: "blur", sfx: [["whoosh", 0, 0.4], ["pop", "Mándeselo", 0.45], ["ding", "taller.", 0.5]] },
    ],
  },
};
const OUT = {};
for (const [k, v] of Object.entries(SERIE)) OUT[k] = Object.assign({ html: "escena_toon.html", tempo: 1.05, previews: "auto", merge: [], maxExtra: 20 }, v);
module.exports = OUT;

// Misma historia y misma voz, con los personajes dibujados en Gemini (estilo 3, contorno grueso) y animados por código
{
  const b = module.exports.t_parce01;
  module.exports.t_parce01img = { ...b, slug: "serie_parce01_img", audioFrom: "serie_parce01_bolsa",
    scenes: b.scenes.map((sc, i) => ({ ...sc, shot: sc.shot.replace(/^p_/, "pi_"), ...(i ? {} : { img: "img_gemini/serie/fondo_autopista.jpg" }) })) }; // img: obliga a precargar las imágenes
}
// Prueba de movimiento (21-dic): código pulido vs. Gemini por partes, misma voz (renders/serie_demo_mov.mp3, ya cortada).
module.exports.t_demo_mov = { html: "escena_toon.html", previews: "auto", merge: [], maxExtra: 20, slug: "serie_demo_mov", tempo: 1, texto: "Yo soy el Parce, mensajero, Yo soy el Parce, mensajero,", hl: ["Parce,"],
  cover: { title: ["PRUEBA DE", "MOVIMIENTO"], scene: 0, at: 0.5 },
  scenes: [{ shot: "dm_codigo", img: "img_gemini/serie/fondo_autopista.jpg", sfx: [["whoosh", 0, 0.4]] }, { cue: "Yo#2", shot: "dm_gemini", tr: "zoom", sfx: [["pop", 0.05, 0.5]] }] };
// Cap. 1 en el estilo elegido (2D plano, 21-dic): mismas escenas y voz que t_parce01img, con las imágenes de serie2d/.
{ const b = module.exports.t_parce01;
  module.exports.t_parce01_2d = { ...b, slug: "serie_parce01_2d", audioFrom: "serie_parce01_bolsa",
    scenes: b.scenes.map((sc, i) => ({ ...sc, shot: sc.shot.replace(/^p_/, "p2_"), ...(i ? {} : { img: "img_gemini/serie2d/fondo_autopista.jpg" }) })) }; }
module.exports.t_hoja_munecos = { html: "escena_toon.html", previews: "auto", merge: [], maxExtra: 20, slug: "serie_hoja_munecos", tempo: 1, audioFrom: "serie_demo_mov", texto: "-", hl: [],
  cover: { title: ["HOJA", "PERSONAJES"], scene: 0, at: 0.5 }, scenes: [{ shot: "hoja_munecos" }, { cue: "Yo#2", shot: "hoja_munecos", pag: 1 }] };
// muestras cortas de voz para Don Rigo (no es un reel)
module.exports.t_voz_rigo = { html: "escena_toon.html", previews: "auto", merge: [], maxExtra: 6, slug: "voz_rigo_muestra", tempo: 1,
  texto: "Treinta años de mecánico, mijo, y le voy a contar cómo lo roban en el taller. Primero, el aceite: le cobran el cambio y solo le echan un chorrito encima.",
  voz: { perfil: "Abuelo paisa de 75 años de un pueblo de Antioquia, mecánico de motos de toda la vida. Voz de VIEJO: ronca, rasposa, cascada, con la garganta gastada y un temblorcito de la edad. Acento paisa antioqueño muy marcado, cantadito, con el sonsonete de pueblo.", estilo: "viejito CASCARRABIAS y gruñón, regañando con mal genio desde la primera palabra, como un abuelo bravo que está aburrido de que le roben a los muchachos. Golpeado, alza la voz en lo importante, refunfuña. Nada de locutor ni de voz joven. Ritmo: medio." },
  hl: [], cover: { title: ["VOZ"], scene: 0, at: 0.5 }, scenes: [{ shot: "hoja_munecos", pag: 1 }] };
