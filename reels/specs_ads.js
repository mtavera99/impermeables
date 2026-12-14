// Anuncios para pauta (TikTok Ads), estilo vectorial + foto real del producto.
// spec.ad = true → zona segura TikTok (nada en el 20 % inferior ni en el 15 % derecho),
// subtítulos grandes, gancho en los primeros 2 s, sin logo ni marca de agua.
// NO se publican orgánicos: salen a ~/Movies/BikerPro-TikTok/creativos/.
const HEADS = [460, 760, 1.9], WIDE = [540, 1150, 1.1], HANDS = [720, 930, 2.2];
const Q58 = "img_ads/q58_par.jpg", V10 = "img_ads/v10_par.jpg";
const MERGES = [
  [["Q", "cincuenta", "y", "ocho", "Max"], "Q58 MAX"],
  [["ciento", "veintinueve", "mil", "novecientos", "pesos"], "$129.900"],
  [["V", "diez", "dos", "equis"], "V10 2X"],
  [["noventa", "y", "nueve", "mil", "novecientos", "pesos"], "$99.900"],
  [["ele", "ce", "de"], "LCD"],
  [["efe", "eme"], "FM"],
  [["ge", "pe", "ese"], "GPS"],
];

module.exports = {
  tt_q58_son_dos: {
    html: "escena_vector.html", slug: "TT_Q58_SON_DOS", ad: true, tempo: 1.0, previews: "auto", merge: MERGES, world: "night",
    hook: { top: "SÍ, LEÍSTE BIEN", bottom: "SON DOS.", color: "#ffd23f" },
    cover: { top: "SÍ, LEÍSTE BIEN", bottom: "SON DOS.", color: "#ffd23f", y: 640, scene: 0, at: 0.6 },
    texto:
      "Son dos. Sí, leíste bien: dos intercomunicadores Q cincuenta y ocho Max por ciento veintinueve mil novecientos pesos. " +
      "Uno para tu casco y otro para el de tu acompañante. " +
      "Hablan de casco a casco sin gritar, comparten la música, y cada uno trae pantalla ele ce de y radio efe eme. " +
      "El envío va aparte según tu ciudad, y pagas contraentrega. " +
      "Escríbenos por WhatsApp y pide tu combo.",
    scenes: [
      { camFrom: [460, 700, 2.4], cam: HEADS, passenger: true, intercom: true, fx: ["waves"], sfx: [["impact", 0.05, 0.5]] },
      { cue: "intercomunicadores", img: Q58, card: { type: "photo", img: Q58, title: "COMBO Q58 MAX", sub: "2 INTERCOMUNICADORES", price: "$129.900", note: "Envío adicional" }, sfx: [["cash", 0.4, 0.5]] },
      { cue: "Uno", cam: HEADS, passenger: true, intercom: true, fx: ["waves"], pill: { text: "UNO PARA CADA CASCO", color: "#ffd23f" } },
      { cue: "Hablan", cam: WIDE, passenger: true, intercom: true, fx: ["waves"], pill: { text: "CASCO A CASCO, SIN GRITAR", color: "#3ee07a" } },
      { cue: "música,", cam: HEADS, passenger: true, intercom: true, fx: ["waves"], pill: { text: "MÚSICA COMPARTIDA", color: "#3ee07a" }, sfx: [["ding", 0.3, 0.45]] },
      { cue: "pantalla", img: Q58, card: { type: "photo", img: Q58, title: "PANTALLA LCD + RADIO FM", note: "Uno para ti · uno para tu acompañante" } },
      { cue: "envío", img: Q58, card: { type: "photo", img: Q58, title: "COMBO x2 Q58 MAX", sub: "2 INTERCOMUNICADORES", price: "$129.900", note: "Envío aparte · Pago contraentrega" }, pill: { text: "PAGO CONTRAENTREGA", color: "#3ee07a" } },
      { cue: "Escríbenos", cam: WIDE, passenger: true, intercom: true, fx: ["waves"], pill: { text: "ESCRÍBENOS POR WHATSAPP", color: "#3ee07a" }, pill2: { text: "PIDE TU COMBO", color: "#ffd23f", at: 0.9 } },
    ],
  },
  tt_v10_la_ruta: {
    html: "escena_vector.html", slug: "TT_V10_LA_RUTA", ad: true, tempo: 1.0, previews: "auto", merge: MERGES, world: "dusk",
    hook: { top: "LA RUTA ES MEJOR", bottom: "CUANDO PUEDEN HABLAR", color: "#3ee07a" },
    cover: { top: "LA RUTA ES MEJOR", bottom: "CUANDO PUEDEN HABLAR", color: "#3ee07a", y: 640, scene: 0, at: 0.6 },
    texto:
      "La ruta es mejor cuando pueden hablar. " +
      "Uno para ti, y otro para tu acompañante: con este combo hablan de casco a casco todo el recorrido. " +
      "Escuchan música, el mapa, y contestan llamadas sin soltar el manubrio. " +
      "Llevas los dos por noventa y nueve mil novecientos pesos. " +
      "Eso sí, no incluye cascos, y el envío depende de tu destino. " +
      "Envíos a toda Colombia con pago contraentrega. " +
      "Escríbenos por WhatsApp y pide tu combo.",
    scenes: [
      { camFrom: [700, 1000, 0.8], cam: [520, 900, 1.3], spd: 1.4, passenger: true, intercom: true, fx: ["waves"] },
      { cue: "Uno", cam: HEADS, passenger: true, intercom: true, fx: ["waves"], pill: { text: "UNO PARA CADA CASCO", color: "#ffd23f" } },
      { cue: "combo", img: V10, card: { type: "photo", img: V10, title: "COMBO V10 2X", sub: "2 INTERCOMUNICADORES", note: "Casco a casco todo el recorrido" } },
      { cue: "Escuchan", cam: HEADS, passenger: true, intercom: true, fx: ["waves"], pill: { text: "MÚSICA · GPS · LLAMADAS", color: "#3ee07a" }, sfx: [["ding", 0.3, 0.45]] },
      { cue: "manubrio.", cam: HANDS, passenger: true, intercom: true, pill: { text: "SIN SOLTAR EL MANUBRIO", color: "#3ee07a" } },
      { cue: "Llevas", img: V10, card: { type: "photo", img: V10, title: "COMBO x2", sub: "2 INTERCOMUNICADORES", price: "$99.900" }, sfx: [["cash", 0.3, 0.5]] },
      { cue: "Eso", img: V10, cardKeep: true, card: { type: "photo", img: V10, title: "COMBO x2", sub: "2 INTERCOMUNICADORES", price: "$99.900" }, pill: { text: "NO INCLUYE CASCOS", color: "#ff5a5f" }, pill2: { text: "ENVÍO SEGÚN DESTINO", color: "#ffd23f", at: 1.0 } },
      { cue: "Envíos", cam: WIDE, spd: 1.2, passenger: true, intercom: true, pill: { text: "ENVÍOS A TODA COLOMBIA", color: "#ffd23f" }, pill2: { text: "PAGO CONTRAENTREGA", color: "#3ee07a", at: 0.8 } },
      { cue: "Escríbenos", cam: WIDE, passenger: true, intercom: true, fx: ["waves"], pill: { text: "ESCRÍBENOS POR WHATSAPP", color: "#3ee07a" }, pill2: { text: "PIDE TU COMBO", color: "#ffd23f", at: 0.9 } },
    ],
  },
};
