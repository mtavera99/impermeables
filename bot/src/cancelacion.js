// ============================================================================
// 🚫 25-dic: EL CLIENTE CANCELA Y EL PEDIDO SEGUÍA LISTO PARA DESPACHAR
//
// El bot contestaba "cancelo tu pedido" y nadie tocaba el pedido: salía con guía
// igual. Acá se reconoce la cancelación; el pedido sin guía pasa a REVISAR (no se
// anula solo: lo decide una persona, y se puede deshacer).
//
// ⚠️ En Colombia "cancelar" también es PAGAR: "¿lo puedo ver antes de cancelar?",
// "a qué Nequi cancelo", "cuando llegue lo cancelo". Eso NO es una cancelación.
// ============================================================================
const { limpiar } = require("./confirmacion");

const RE_PAGAR = new RegExp(
  "\\b(?:nequi|daviplata|bre-?b|transferencia|transfiero|consignar|efectivo|contra ?entrega" +
    "|antes de cancelar|al recibir|al momento|al llegar|a que (?:numero|cuenta)|cuanto (?:debo|tengo que|hay que) cancelar" +
    "|(?:cuando|apenas|en cuanto) (?:me |lo |los |el |ya )*(?:pedido )?(?:me )?(?:llegue|lleguen|reciba|entreguen|vaya|recoja)" +
    "|cancel\\w* (?:el |los |la )?(?:valor|total|dinero|plata|saldo|envio|\\d)" +
    "|cancel\\w* (?:aqui|aca|alla|ahi|en la oficina|al mensajero)|ahi mismo cancel\\w*)\\b"
);
// "Si no llega mañana tendré que cancelar", "de lo contrario cancelaría": avisa, no cancela.
const RE_CONDICION = /\b(?:si no (?:me |lo |los )?(?:lleg|envi|mand|entreg|sal)\w*|de lo contrario|cancelaria|tendria|tendre)\b/;

const RE_CON_PEDIDO =
  /\b(?:cancel|anul)(?:ar|arlo|arlos|arme|a|alo|alos|ame|ame lo|amelo|amelos|e|en|enlo|eme|o|ado|emos)\b(?: \w+){0,3} (?:pedido|pedidos|compra|orden|despacho|servicio|eso)\b/;
const RE_PEDIDO_CANCELAR = /\b(?:pedido|compra|orden)\b(?: \w+){0,4} (?:cancelarlo|cancelelo|cancelenlo|cancelalo|anularlo|anulelo|cancelado)\b/;
// El mensaje es solo eso: "Cancelar", "Para cancelar", "Si cancelalo", "los podrías cancelar por favor…".
const RE_SOLO =
  /^(?:(?:hola|buenas|buenos|dias|tardes|noches|si|no|oye|mejor|por favor|porfavor|porfa|para|entonces|quiero|quisiera|deseo|necesito|me|lo|los|la|puede|puedes|pueden|podria|podrias|podrian|favor)\s+)*(?:cancelar|cancelarlo|cancelarlos|cancelalo|cancelalos|cancelelo|cancelelos|cancelenlo|cancelamelo|cancela|cancelen|anularlo|anulalo|anulelo)(?:$|\s+(?:por favor|porfa|gracias|muchas|ya|mejor|sucedio|surgio|tuve|es que|porque)\b)/;
const RE_NO_ENVIAR =
  /\b(?:(?:ya )?no (?:me )?(?:lo|los|la|las) (?:envie|envien|envies|mande|manden|mandes|despache|despachen|despaches)|no (?:me )?(?:envie|envien|mande|manden|despache|despachen) (?:el|mi|ese|nada)|ya no (?:lo |los |la |las )?(?:quiero|necesito|voy a (?:querer|necesitar|comprar)))\b/;

/** ¿El cliente está pidiendo cancelar su pedido? */
function pideCancelar(texto) {
  const t = limpiar(texto);
  if (!t || t.length > 600) return false;
  if (RE_NO_ENVIAR.test(t) && !/\bhasta\b|\bpor (?:inter|servi|envia|coordi|tcc)/.test(t)) return true;
  if (RE_CONDICION.test(t)) return false;
  if (/\bno (?:lo |los |me lo )?(?:cancel|anul)/.test(t)) return false; // "no lo cancelen"
  if (/\b(?:puedo|se puede|como) (?:lo |los )?cancel/.test(t) && !/pedido/.test(t)) return false;
  if (RE_PAGAR.test(t)) return false;
  return RE_CON_PEDIDO.test(t) || RE_PEDIDO_CANCELAR.test(t) || RE_SOLO.test(t);
}

module.exports = { pideCancelar };
