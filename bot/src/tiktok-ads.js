// ============================================================================
// 🎯 DE QUÉ ANUNCIO DE TIKTOK VINO EL CLIENTE
//
// Meta manda el anuncio gratis en `messages[].referral`. TikTok NO: un anuncio
// de TikTok que lleva a WhatsApp solo abre el chat, sin decir de dónde viene.
//
// La única forma de saberlo es el MENSAJE PRELLENADO. Cada anuncio de TikTok
// apunta a un enlace `wa.me/<número>?text=...` distinto, y ese texto termina en
// un código entre corchetes: `[TT-V10A]`. El cliente toca "Enviar mensaje", el
// chat se abre con el texto ya escrito, y el primer mensaje trae el código.
//
// Con ese código se guarda la atribución igual que la de Meta
// (`store.guardarAtribucion`), así que el pedido la recoge al cerrarse y el CPA
// por anuncio sale solo, con `source_id = "tiktok:TT-V10A"`.
//
// 🔑 El `titulo` nombra el producto a propósito: `catalogo.productoDelAnuncio`
// lee el título para saber de qué producto es el chat. Con dos
// intercomunicadores, el título tiene que decir CUÁL (V10 o Q58).
//
// Para agregar un anuncio nuevo: sumar su código acá y usar el mismo código en
// el enlace de ese anuncio en TikTok Ads Manager. Un código que no esté en la
// lista igual se guarda como TikTok, solo que sin producto.
// ============================================================================

const ANUNCIOS = {
  "TT-V10A": { titulo: "TikTok · V10 2X · parrillero", producto: "V10" },
  "TT-V10B": { titulo: "TikTok · V10 2X · $100K vs $800K", producto: "V10" },
  "TT-V10C": { titulo: "TikTok · V10 2X · la ruta", producto: "V10" },
  "TT-V10D": { titulo: "TikTok · V10 2X · video real", producto: "V10" },
  "TT-Q58A": { titulo: "TikTok · Q58 Max · son dos", producto: "Q58" },
  "TT-Q58B": { titulo: "TikTok · Q58 Max · verde lima", producto: "Q58" },
  // Anuncios del grupo con página puente (11-dic): un código por video.
  "TT-V10E": { titulo: "TikTok · V10 2X · video real (puente)", producto: "V10" },
  "TT-V10F": { titulo: "TikTok · V10 2X · parrillero (puente)", producto: "V10" },
  "TT-V10G": { titulo: "TikTok · V10 2X · la ruta (puente)", producto: "V10" },
  "TT-V10H": { titulo: "TikTok · V10 2X · $100K vs $800K (puente)", producto: "V10" },
  "TT-Q58C": { titulo: "TikTok · Q58 Max · son dos (puente)", producto: "Q58" },
  // Enlace de la bio del perfil de TikTok (orgánico, 18-dic): /tt/TT-PERFIL.
  "TT-PERFIL": { titulo: "TikTok · perfil (bio)", producto: null },
};

// `[TT-V10A]`, `[tt-v10a]`, `[ TT-V10A ]`. Exige los corchetes para no
// confundir con algo que el cliente escriba suelto. Desde el puente v2 (12-dic)
// puede traer el id de la visita: `[TT-V10D-K3F9Q]` (ver tiktok-puente.js).
const PATRON = /\[\s*(TT-[A-Z0-9]{2,8})(?:-([A-Z0-9]{5}))?\s*\]/i;

/**
 * Busca el código de anuncio de TikTok en un mensaje.
 * @param {string} texto primer mensaje del cliente
 * @returns {null | {codigo:string, titulo:string, producto:string|null, limpio:string}}
 *   `limpio` es el mismo mensaje sin el código, para que la IA no lo lea.
 */
function detectar(texto) {
  const m = String(texto || "").match(PATRON);
  if (!m) return null;
  const codigo = m[1].toUpperCase();
  const visita = m[2] ? m[2].toUpperCase() : null;
  const ficha = ANUNCIOS[codigo] || null;
  const limpio = String(texto)
    .replace(PATRON, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return {
    codigo,
    titulo: ficha ? ficha.titulo : `TikTok · ${codigo}`,
    producto: ficha ? ficha.producto : null,
    visita,
    limpio,
  };
}

/**
 * Registro de atribución con la misma forma que el referral de Meta.
 * @param {{codigo:string, titulo:string}} hallado resultado de `detectar`
 */
function atribucion(hallado, visita = null) {
  return {
    source_id: `tiktok:${hallado.codigo}`,
    source_url: null,
    source_type: "tiktok",
    canal: "tiktok",
    titulo: hallado.titulo,
    body: null,
    ctwa_clid: null,
    // Puente v2: con esto se le avisa a TikTok el chat y la compra de este clic.
    tt_visita: hallado.visita || null,
    ttclid: (visita && visita.ttclid) || null,
  };
}

// ============================================================================
// 🎯 TIKTOK POR DESCARTE (11-dic)
//
// El anuncio de TikTok ahora abre WhatsApp NATIVO: el enlace wa.me con código
// mandaba al cliente a una página intermedia en inglés ("Open app") y de 105
// clics llegó 1 chat. Pero WhatsApp nativo no deja mensaje prellenado, así que
// el código TT- ya no llega.
//
// Queda marcar por DESCARTE: un chat NUEVO (sin historia, ni archivada) que no
// trae referral de Meta y no empieza con un texto prellenado de Meta
// ("¡Hola! Quiero la promo…", "¡Hola! Quiero más información…") es
// probablemente de TikTok. Es una estimación: Meta deja una base de chats "sin
// anuncio" escritos a mano (~5/día). Por eso va con su propio source_id
// (`tiktok:descarte`) y NO fija producto: el producto se sigue sacando de lo
// que diga el cliente, nunca de una heurística.
//
// Apagar con TIKTOK_DESCARTE=0 en Render cuando TikTok no esté pautando.
// ============================================================================

// Los prellenados de los anuncios de Meta (medidos en 2.784 chats, 9 al 11-dic).
// Sin ancla al inicio: a veces llega con algo antes ("Enlace: ¡Hola! Quiero…").
const PRELLENADO_META = /[¡!]?\s*hola[!.,]?\s*(quiero (la promo|m[aá]s informaci[oó]n)|me gustar[ií]a conseguir m[aá]s informaci[oó]n)/i;
// Spam de cadenas ("Regalo Navideño…", "acepta mi invitación…") y enlaces.
const SPAM = /(regalo|invitaci[oó]n|https?:\/\/|www\.)/i;

// Posventa: un cliente viejo que escribe desde otro número no es TikTok.
const POSVENTA = /(me (lleg[oó]|lleg[oó])|mi pedido|pedido que hice|ya (lo )?(recib|compr)|gu[ií]a|garant[ií]a|devoluci[oó]n)/i;

const SOURCE_DESCARTE = "tiktok:descarte";

/**
 * ¿Este primer mensaje es probablemente de un anuncio de TikTok?
 * @param {{texto:string, conv:object, tieneReferral:boolean, env?:object}} p
 */
function esProbableTikTok({ texto, conv, tieneReferral, env = process.env }) {
  if (String(env.TIKTOK_DESCARTE || "1") === "0") return false;
  if (tieneReferral) return false;
  const t = String(texto || "").trim();
  if (!t) return false;
  // Solo el PRIMER mensaje de un número que nunca escribió.
  if (conv && ((conv.messages && conv.messages.length) || conv.anuncio)) return false;
  if (PRELLENADO_META.test(t)) return false;
  if (SPAM.test(t)) return false;
  if (POSVENTA.test(t)) return false;
  return true;
}

function atribucionDescarte() {
  return {
    source_id: SOURCE_DESCARTE,
    source_url: null,
    source_type: "tiktok-descarte",
    canal: "tiktok",
    // Sin nombre de producto a propósito: ver arriba.
    titulo: "TikTok (probable, por descarte)",
    body: null,
    ctwa_clid: null,
  };
}

module.exports = {
  ANUNCIOS,
  detectar,
  atribucion,
  esProbableTikTok,
  atribucionDescarte,
  SOURCE_DESCARTE,
  PRELLENADO_META,
};
