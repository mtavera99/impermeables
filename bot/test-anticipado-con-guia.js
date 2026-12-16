// Guía contraentrega ya hecha: no se ofrece pago anticipado (16-dic).
const assert = require("assert");
const { sinOfertaAnticipado } = require("./src/datos-de-pago");

const pedido = { guia: "64500000000", total: 73000 };

// El caso real: el cliente pregunta "¿Recibes Nequi?" y el bot le da descuento y llave.
const real =
  "¡Claro que sí! Si prefieres pagar por Nequi, lo puedes hacer de forma anticipada.\n" +
  "Como el pago es por adelantado, te queda en **$68.000** (te aplicamos un descuento de $5.000).\n" +
  "Los datos para el pago son:\n" +
  "**Nequi / Daviplata / Bre-B:** 3000000000\n" +
  "Apenas realices el pago, porfa envíame el comprobante o la captura por aquí.";
const r1 = sinOfertaAnticipado(real, pedido);
assert.ok(r1.cambiado);
assert.ok(!/3000000000|68\.000|Nequi/.test(r1.texto), r1.texto);
assert.ok(/64500000000/.test(r1.texto) && /73\.000/.test(r1.texto), r1.texto);

// Un texto sin nada de pago anticipado no se toca.
const normal = "¡Hola! Tu pedido va en camino, cualquier cosa me escribís 🏍️";
const r2 = sinOfertaAnticipado(normal, pedido);
assert.ok(!r2.cambiado);
assert.strictEqual(r2.texto, normal);

// Si queda contenido útil, se conserva y se agrega el aviso.
const mixto =
  "El V10 2X tiene 1 mes de garantía por defectos de funcionamiento y se instala en cualquier casco sin modificarlo.\n" +
  "💸 Si prefieres pagar antes (Nequi, Daviplata o Bre-B con llave o QR), te queda en *$68.000*.";
const r3 = sinOfertaAnticipado(mixto, pedido);
assert.ok(r3.cambiado);
assert.ok(/garantía/.test(r3.texto) && !/68\.000/.test(r3.texto) && /64500000000/.test(r3.texto), r3.texto);

console.log("✅ test-anticipado-con-guia: ok");
