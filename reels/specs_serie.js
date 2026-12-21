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
      "Un buen mecánico no se pone bravo porque usted mire. Y lo que sí le sirve, mijo, es esto: un impermeable de verdad, no una bolsa de basura. Mándeselo al que siempre sale pelado del taller.",
    hl: ["Treinta", "roban", "aceite:", "chorrito", "viejo.", "pastillas", "mismas.", "viejas", "kit", "floja.", "muestren", "bravo", "sirve,", "impermeable", "pelado"],
    merge: [[["Treinta", "años"], "30 años"]],
    cover: { title: ["Así lo ROBAN", "EN EL TALLER 🔧"], scene: 4, at: 0.15 },
    scenes: [
      { shot: "r_hook", sfx: [["boom", 0.05, 0.45], ["cash", "roban", 0.5], ["glitch", "taller.", 0.4]] },
      { cue: "Primero,", shot: "r_aceite", tr: "zoom", sfx: [["pop", "Primero,", 0.5], ["gota", "chorrito", 0.6], ["buzz", "encima.", 0.3], ["ding", "viejo.", 0.45]] },
      { cue: "Segundo,", shot: "r_pastillas", tr: "barrido", sfx: [["pop2", "Segundo,", 0.5], ["glitch", "mismas.", 0.4], ["click", "mano.", 0.5]] },
      { cue: "Tercero,", shot: "r_cadena", tr: "giro", sfx: [["pop3", "Tercero,", 0.5], ["cash", "completo,", 0.45], ["click", "floja.", 0.5], ["ding", "nada.", 0.45]] },
      { cue: "Un", shot: "r_final", tr: "blur", sfx: [["whoosh", 0, 0.4]] },
      { cue: "Y", shot: "r_producto", tr: "zoom", sfx: [["whoosh", 0, 0.4], ["ding", "esto:", 0.5], ["glitch", "bolsa", 0.4]] },
      { cue: "Mándeselo", shot: "r_final", sinTag: true, tr: "blur", sfx: [["pop", "Mándeselo", 0.45], ["ding", "taller.", 0.5]] },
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
  cover: { title: ["HOJA", "PERSONAJES"], scene: 0, at: 0.5 }, scenes: [{ shot: "hoja_munecos" }, { cue: "Yo#2", shot: "hoja_munecos", pag: 1 }, { cue: "mensajero,", shot: "hoja_munecos", pag: 2 }] };
// muestras cortas de voz para Don Rigo (no es un reel)
module.exports.t_voz_rigo = { html: "escena_toon.html", previews: "auto", merge: [], maxExtra: 6, slug: "voz_rigo_muestra", tempo: 1,
  texto: "Treinta años de mecánico, mijo, y le voy a contar cómo lo roban en el taller. Primero, el aceite: le cobran el cambio y solo le echan un chorrito encima.",
  voz: { perfil: "Abuelo paisa de 75 años de un pueblo de Antioquia, mecánico de motos de toda la vida. Voz de VIEJO: ronca, rasposa, cascada, con la garganta gastada y un temblorcito de la edad. Acento paisa antioqueño muy marcado, cantadito, con el sonsonete de pueblo.", estilo: "viejito CASCARRABIAS y gruñón, regañando con mal genio desde la primera palabra, como un abuelo bravo que está aburrido de que le roben a los muchachos. Golpeado, alza la voz en lo importante, refunfuña. Nada de locutor ni de voz joven. Ritmo: medio." },
  hl: [], cover: { title: ["VOZ"], scene: 0, at: 0.5 }, scenes: [{ shot: "hoja_munecos", pag: 1 }] };
// línea suelta de Don Rigo para empalmar en el cap. 1 (presenta el producto real)
module.exports.t_rigo_linea = { html: "escena_toon.html", previews: "auto", merge: [], maxExtra: 3, slug: "serie_rigo01_linea", tempo: 1,
  texto: "Y lo que sí le sirve, mijo, es esto: un impermeable de verdad, no una bolsa de basura.",
  voz: module.exports.t_rigo01.voz, hl: [], cover: { title: ["VOZ"], scene: 0, at: 0.5 }, scenes: [{ shot: "hoja_munecos", pag: 1 }] };

// ── Voces de la serie (diálogos con armar_dialogo.js) ──
module.exports.VOCES = {
  parce: { gemini: "Puck", voz: { perfil: "Mensajero joven de 25 años, colombiano, acento paisa marcado, buena energía, chistoso y un poco atolondrado.", estilo: "contando una historia que le pasó, como un parcero que echa el cuento con gracia y ritmo, emocionado. Ritmo: rápido." } },
  novia: { gemini: "Despina", voz: { perfil: "Muchacha paisa de 24 años, colombiana, voz femenina juvenil y dulce, acento paisa de Medellín bien marcado.", estilo: "regañando con cariño y risa al novio, femenina y expresiva, con carácter. Ritmo: rápido." } }, // voz 5 que eligió Santiago (21-dic)
  rigo: { gemini: "Algieba", voz: module.exports.t_rigo01.voz },
};
// Cap. 2 de El Parce (P2 del BANCO-GUIONES): la parrillera que no lo oía → intercomunicador V10
module.exports.t_parce02 = { html: "escena_toon.html", previews: "auto", merge: [], maxExtra: 20, tempo: 1.05, slug: "serie_parce02_parrillera",
  partes: [
    { quien: "parce", texto: "Me llevé a la novia de paseo en la moto… y peleamos en plena autopista sin saber por qué. Ella me gritaba:" },
    { quien: "novia", texto: "¡Pare, que me quiero bajar!" },
    { quien: "parce", texto: "Y yo entendí: ¡pare, que me quiero casar! Me emocioné, aceleré… y ella más asustada. Cuando por fin paré:" },
    { quien: "novia", texto: "¡Llevo veinte minutos gritándole!" },
    { quien: "rigo", texto: "Mijo, cómprese un intercomunicador y deje de adivinar." },
    { quien: "parce", texto: "Ahora hablamos normalito, sin voltear la cabeza. Mándeselo a su parrillera… y sígame, que en el capítulo tres me cogió el páramo a las cuatro de la mañana." },
  ],
  hl: ["novia", "peleamos", "bajar!", "casar!", "aceleré…", "veinte", "intercomunicador", "adivinar.", "normalito,", "parrillera…", "tres"],
  cover: { title: ["Peleamos en la moto", "Y NO SÉ POR QUÉ 😳"], scene: 0, at: 1.2 },
  scenes: [
    { shot: "c2_gancho", sfx: [["viento", 0, 0.5], ["boom", 0.05, 0.45], ["glitch", "peleamos", 0.4]] },
    { cue: "Ella", shot: "c2_grito", tr: "zoom", sfx: [["viento", 0, 0.6], ["whoosh3", "bajar!", 0.5]] },
    { cue: "Y", shot: "c2_casar", tr: "blur", sfx: [["ding", "casar!", 0.5], ["sube", "aceleré…", 0.45], ["whoosh", "aceleré…", 0.5], ["buzz", "asustada.", 0.35]] },
    { cue: "Cuando", shot: "c2_paro", tr: "barrido", sfx: [["skid", 0, 0.45], ["impact", "¡Llevo", 0.5], ["tick", "veinte", 0.5]] },
    { cue: "Mijo,", shot: "c2_rigo", tr: "giro", sfx: [["boom", 0, 0.4], ["pop", "intercomunicador", 0.5], ["ding", "adivinar.", 0.4]] },
    { cue: "Ahora", shot: "c2_final", tr: "zoom", sfx: [["ding", "normalito,", 0.45], ["pop", "Mándeselo", 0.45], ["whoosh2", "sígame,", 0.4], ["riser", "capítulo", 0.35]] },
  ] };
// Reel 64 · R3 Don Rigo y el calentamiento (tema del Reel 32, 600k): diálogo Rigo + Parce → impermeable como cortaviento
module.exports.t_rigo02 = { html: "escena_toon.html", previews: "auto", merge: [], maxExtra: 20, tempo: 1.08, slug: "serie_rigo02_calentar",
  partes: [
    { quien: "rigo", texto: "¡Ese muchacho lleva diez minutos calentando la moto como si fuera un tamal!" },
    { quien: "parce", texto: "Es que en la mañana hay que calentarla bien, Don Rigo." },
    { quien: "rigo", texto: "¡Botando gasolina, mijo! Las motos de inyección con treinta segundos a un minuto tienen. El motor se calienta mejor andando suavecito que quieto." },
    { quien: "parce", texto: "¿Y el frío qué, pues?" },
    { quien: "rigo", texto: "El frío se lo quita usted, no la moto: abríguese por capas y póngase encima algo que le corte el viento. Mándeselo al que se toma el tinto mientras la moto se calienta." },
  ],
  hl: ["diez", "tamal!", "calentarla", "gasolina,", "inyección", "treinta", "minuto", "suavecito", "frío", "impermeable", "viento", "tinto"],
  cover: { title: ["10 MINUTOS calentando", "LA MOTO 😤"], scene: 0, at: 1.0 },
  scenes: [
    { shot: "r2_gancho", sfx: [["boom", 0.05, 0.45], ["buzz", "diez", 0.35], ["glitch", "tamal!", 0.4]] },
    { cue: "Es", shot: "r2_tinto", tr: "zoom", sfx: [["pop", "calentarla", 0.4]] },
    { cue: "¡Botando", shot: "r2_gasolina", tr: "glitch", sfx: [["impact", 0, 0.5], ["cash", "gasolina,", 0.4], ["pop", "inyección", 0.45], ["ding", "treinta", 0.45]] },
    { cue: "El", shot: "r2_andando", tr: "barrido", sfx: [["whoosh", "andando", 0.4], ["buzz", "quieto.", 0.35]] },
    { cue: "¿Y", shot: "r2_frio", tr: "giro", sfx: [["viento", 0, 0.5], ["gota", "pues?", 0.4]] },
    { cue: "El#2", shot: "r2_cel", tr: "zoom", sfx: [["sube", "impermeable", 0.45], ["pop", "impermeable", 0.45], ["whoosh3", "viento", 0.4]] },
    { cue: "Mándeselo", shot: "r2_cta", tr: "blur", sfx: [["ding", 0, 0.45], ["pop", "tinto", 0.45]] },
  ] };
// Reel 66 · R4 Lo que Don Rigo le pidió al Niño Dios (24-dic) → V10 de regalo
module.exports.t_rigo03 = { html: "escena_toon.html", previews: "auto", merge: [], maxExtra: 20, tempo: 1.05, slug: "serie_rigo03_ninodios",
  partes: [
    { quien: "parce", texto: "Don Rigo le escribió una carta al Niño Dios… y no pidió plata." },
    { quien: "rigo", texto: "Querido Niño Dios: uno, que los muchachos dejen de bajar las lomas en neutro. Dos, que le echen aceite a esa cadena, que chilla desde la esquina. Y tres…" },
    { quien: "rigo", texto: "un intercomunicador, pa' no tener que gritarle a mi señora en la moto." },
    { quien: "parce", texto: "¿Y por qué no se lo compra usted, pues?" },
    { quien: "rigo", texto: "¡Porque es un regalo, mijo! Mándeselo a quien le va a dar el regalo… pa' que capte la indirecta." },
  ],
  hl: ["carta", "Niño", "plata.", "uno,", "neutro.", "Dos,", "aceite", "cadena,", "tres…", "intercomunicador,", "gritarle", "señora", "regalo,", "indirecta."],
  cover: { title: ["La carta de Don Rigo", "AL NIÑO DIOS 🎄"], scene: 0, at: 1.2 },
  scenes: [
    { shot: "c3_gancho", sfx: [["ding", 0.05, 0.4], ["pop", "carta", 0.4], ["buzz", "plata.", 0.35]] },
    { cue: "Querido", shot: "c3_carta", tr: "zoom", sfx: [["whoosh", 0, 0.4], ["pop", "uno,", 0.45], ["pop2", "Dos,", 0.45], ["skid", "chilla", 0.35]] },
    { cue: "Y", shot: "c3_tres", tr: "blur", sfx: [["riser", 0, 0.5], ["boom", "intercomunicador,", 0.5], ["ding", "intercomunicador,", 0.45], ["pop", "señora", 0.4]] },
    { cue: "¿Y", shot: "c3_porque", tr: "barrido", sfx: [["pop", 0, 0.35], ["impact", "¡Porque", 0.5]] },
    { cue: "Mándeselo", shot: "c3_cta", tr: "zoom", sfx: [["ding", 0, 0.45], ["pop3", "indirecta.", 0.45]] },
  ] };
// Reel 67 · P3 El Parce cap. 3 "El páramo a las 4 a. m." → impermeable como cortaviento (la novia sí empacó)
module.exports.t_parce03 = { html: "escena_toon.html", previews: "auto", merge: [], maxExtra: 20, tempo: 1.05, slug: "serie_parce03_paramo",
  partes: [
    { quien: "parce", texto: "Capítulo tres: salí a las cuatro de la mañana en camiseta… porque en tierra caliente hace calor." },
    { quien: "parce", texto: "Pero subiendo el páramo se me congeló hasta el bigote. Y me envolví en una bolsa de basura… otra vez." },
    { quien: "novia", texto: "¡Ay, no, Parce! Yo sí empaqué." },
    { quien: "parce", texto: "Sacó el impermeable de dos piezas: me lo puse encima de la camiseta y se acabó el viento. Mándeselo al que dice que allá hace calor y sale en camiseta. Capítulo cuatro: el retén." },
  ],
  hl: ["tres:", "cuatro", "camiseta…", "calor.", "páramo", "congeló", "bigote.", "bolsa", "basura…", "otra", "empaqué.", "impermeable", "viento.", "calor", "camiseta.", "retén."],
  cover: { title: ["Salí en CAMISETA", "AL PÁRAMO 🥶"], scene: 0, at: 1.2 },
  scenes: [
    { shot: "c4_gancho", sfx: [["boom", 0.05, 0.45], ["pop", "cuatro", 0.4], ["ding", "calor.", 0.4]] },
    { cue: "Pero", shot: "c4_paramo", tr: "blur", sfx: [["viento", 0, 0.6], ["sube", "congeló", 0.4], ["glitch", "bigote.", 0.4]] },
    { cue: "Y", shot: "c4_bolsa", tr: "barrido", sfx: [["whoosh3", "bolsa", 0.4], ["buzz", "otra", 0.4]] },
    { cue: "¡Ay,", shot: "c4_empaque", tr: "giro", sfx: [["impact", 0, 0.4], ["sube", "empaqué.", 0.45], ["ding", "empaqué.", 0.45], ["pop", "dos", 0.4]] },
    { cue: "me", shot: "c4_viento", tr: "zoom", sfx: [["whoosh", 0, 0.45], ["ding", "viento.", 0.45]] },
    { cue: "Mándeselo", shot: "c4_cta", tr: "zoom", sfx: [["ding", 0, 0.45], ["riser", "Capítulo", 0.35]] },
  ] };
