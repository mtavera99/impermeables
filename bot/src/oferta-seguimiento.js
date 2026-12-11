// ============================================================================
// 🧪 PRUEBA: DESCUENTO EN EL SEGUIMIENTO DE 20 H (11-dic, decisión del dueño)
//
// LA IDEA. El toque de 2 h es el único que vende (268 enviados → 8 compras) y
// se deja IGUAL, sin descuento: el que compra ahí iba a comprar a precio lleno.
// El de 20 h vende 0 (309 → 0) porque solo recuerda. La prueba es ver si una
// promo "solo por hoy" en ESE toque recupera a los que ya se iban a perder.
//
// CÓMO SE MIDE. Mitad y mitad, fijo por cliente (hash del teléfono):
//   A → el texto de siempre (control)
//   B → la promo con su precio exacto
// Solo entran a la prueba los que ya tienen cotización (sabemos su ciudad): a
// los demás no se les puede dar un precio y reciben el texto de siempre.
// Resultados en GET /prueba-descuento: envíos, compras y plata por grupo.
//
// LA PROMO.
//   · Impermeable: el combo de DOS al precio de rescate ya aprobado por banda.
//     En una unidad casi no hay margen; en dos sí (la segunda no paga pauta).
//   · Intercomunicadores (V10 / Q58): el combo con $5.000 menos.
//   · Radios: no entran (envío gratis, otra cuenta).
// Siempre contraentrega. El anticipado conserva su propio descuento aparte.
//
// 🔑 Y EL BOT LA RESPETA. Si el cliente contesta "dale", el agente autoriza ese
// total (ver `ofertaVigente`): sin esto el validador lo borraría por no estar en
// la cotización normal.
//
// Interruptores en Render:
//   SEGUIMIENTO_PRUEBA_DESCUENTO=0   apaga la prueba (todos reciben el texto normal)
//   SEGUIMIENTO_DESCUENTO_INTERCOM   descuento del combo de intercomunicadores (5000)
// ============================================================================
const crypto = require("crypto");
const cotizacion = require("./cotizacion");
const catalogo = require("./catalogo");

const APAGADO = new Set(["0", "no", "off", "false", "apagado"]);
const ACTIVA = () =>
  !APAGADO.has(String(process.env.SEGUIMIENTO_PRUEBA_DESCUENTO ?? "1").trim().toLowerCase());
const DESCUENTO_INTERCOM = () => {
  const n = Number(process.env.SEGUIMIENTO_DESCUENTO_INTERCOM ?? 5000);
  return Number.isFinite(n) && n > 0 && n <= 10000 ? n : 5000;
};
// "Solo por hoy": la oferta vale 30 h desde que se manda (cubre el día siguiente
// si contesta de madrugada). Después el bot vuelve a los precios normales.
const VIGENCIA_MS = 30 * 60 * 60 * 1000;

const fmt = (n) => "$" + Number(n).toLocaleString("es-CO");

/** "A" (control) o "B" (descuento). Fijo para el mismo cliente. */
function grupoDe(phone) {
  const h = crypto.createHash("sha1").update(String(phone)).digest();
  return h[0] % 2 === 0 ? "A" : "B";
}

/**
 * La promo que le tocaría a esta conversación, o null si no aplica.
 * @returns {{uds:number, total:number, normal:number, ciudad:string, producto:string}|null}
 */
function ofertaPara(conv, productoId) {
  const cot = conv && conv.cotizacion;
  if (!cot || !cot.ciudad || !cot.total) return null;
  const ficha = catalogo.de(productoId) || {};
  if (ficha.categoria === "radio" || /radio/.test(String(productoId))) return null;

  let q;
  try {
    q = cotizacion.calcular(cot.ciudad, "dos", { producto: productoId });
  } catch {
    return null;
  }
  if (!q || !q.ok || q.uds !== 2 || !q.total) return null;

  let total;
  if (ficha.categoria === "intercomunicador" || /^intercom/.test(String(productoId))) {
    total = q.total - DESCUENTO_INTERCOM();
  } else {
    if (!q.rescate) return null;
    total = q.rescate;
  }
  if (!(total > 0 && total < q.total)) return null;
  // Si ese número ya se le dijo (rescate en la conversación), no se repite.
  if (cotizacion.yaSeOfrecioElRescate(conv.messages, total)) return null;

  return { uds: 2, total, normal: q.total, ciudad: q.ciudad || cot.ciudad, producto: productoId };
}

/** El texto de la promo. */
function textoDeOferta(o) {
  const lugar = String(o.ciudad || "").replace(/\s*\(.*\)\s*$/, "");
  if (/^intercom/.test(String(o.producto))) {
    return (
      "Hola 👋 Te escribo por los intercomunicadores que estabas mirando.\n\n" +
      `Solo por hoy te dejo el combo de los dos en *${fmt(o.total)} en total* puestos en ${lugar} ` +
      `(normal ${fmt(o.normal)}) 🏍️\n\n` +
      "Pagás contraentrega, cuando los tenés en la mano. ¿Te los despacho?"
    );
  }
  return (
    "Hola 👋 Te escribo por el impermeable que estabas mirando.\n\n" +
    `Solo por hoy: si te llevás *dos conjuntos*, te los dejo en *${fmt(o.total)} en total* puestos ` +
    `en ${lugar} (normal ${fmt(o.normal)}). Van en el mismo paquete y pagás un solo envío 🏍️\n\n` +
    "Pagás contraentrega, cuando los tenés en la mano. ¿Te los despacho? Decime las dos tallas y los colores de franja."
  );
}

/**
 * Qué mandar en el toque de 20 h. Devuelve el texto y lo que hay que anotar.
 * @returns {{texto:string|null, registro:object|null}}
 *   texto null → usar el texto de siempre.
 */
function decidirPaso2(phone, conv, productoId) {
  if (!ACTIVA()) return { texto: null, registro: null };
  const o = ofertaPara(conv, productoId);
  if (!o) return { texto: null, registro: null }; // fuera de la prueba
  const grupo = grupoDe(phone);
  const registro = { grupo, enviadoEl: Date.now(), producto: productoId, ciudad: o.ciudad };
  if (grupo === "A") return { texto: null, registro };
  return {
    texto: textoDeOferta(o),
    registro: { ...registro, total: o.total, normal: o.normal, uds: o.uds },
  };
}

/**
 * La promo que el bot tiene que respetar en este turno, o null.
 * Solo grupo B, dentro de la vigencia, mismo producto y misma ciudad.
 */
function ofertaVigente(conv, productoId, cot, ahora = Date.now()) {
  const p = conv && conv.pruebaDescuento;
  if (!p || p.grupo !== "B" || !p.total) return null;
  if (ahora - Number(p.enviadoEl || 0) > VIGENCIA_MS) return null;
  if (p.producto && productoId && p.producto !== productoId) return null;
  if (!cot || !cot.ok || cot.uds !== p.uds) return null;
  const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s*\(.*\)/, "").trim();
  if (norm(cot.ciudad) !== norm(p.ciudad)) return null;
  if (Number(cot.total) !== Number(p.normal)) return null; // cambió la tarifa: no se arrastra
  return { total: Number(p.total), uds: p.uds };
}

/** ¿Tiene una promo del grupo B vigente para este producto? (sin mirar la cotización) */
function promoActiva(conv, productoId, ahora = Date.now()) {
  const p = conv && conv.pruebaDescuento;
  if (!p || p.grupo !== "B" || !p.total) return null;
  if (ahora - Number(p.enviadoEl || 0) > VIGENCIA_MS) return null;
  if (p.producto && productoId && p.producto !== productoId) return null;
  return { total: Number(p.total), uds: p.uds };
}

module.exports = { promoActiva, grupoDe, ofertaPara, textoDeOferta, decidirPaso2, ofertaVigente, VIGENCIA_MS };
