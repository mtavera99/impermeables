// QR de pago y avisos de comprobante (6-dic).
const assert = require("assert");
const pagoQr = require("./src/pago-qr");
const comprobante = require("./src/comprobante");

// El QR sale solo con los datos de pago.
assert.ok(pagoQr.traeDatosDePago("Estos son los datos para el pago anticipado:\n• Llave: *3001234567*", []));
assert.ok(pagoQr.traeDatosDePago("Paga a la llave 300 123 4567", ["3001234567"]));
assert.ok(!pagoQr.traeDatosDePago("Para Medellín te queda en $82.000 al recibir", ["3001234567"]));
assert.strictEqual(pagoQr.urlPublica({ RENDER_EXTERNAL_URL: "https://x.onrender.com/" }), "https://x.onrender.com/pago-qr.png");
assert.strictEqual(pagoQr.urlPublica({}), "");

// Un comprobante por el total con descuento anticipado cuadra.
const pedido = { nombre: "Demo", ciudad: "Cali", total: 82000 };
const ok = comprobante.avisoParaDueno({
  de: "573000000000",
  datos: comprobante.normalizar({ es_comprobante: true, monto: "77000", banco: "Nequi" }),
  pedido,
});
assert.ok(/PAGO ANTICIPADO · REVISA EL BANCO/.test(ok), ok);
assert.ok(/monto cuadra/.test(ok) && !/NO CUADRA/.test(ok), ok);

// Un monto distinto sí se marca.
const mal = comprobante.avisoParaDueno({
  de: "573000000000",
  datos: comprobante.normalizar({ es_comprobante: true, monto: "50000" }),
  pedido,
});
assert.ok(/NO CUADRA/.test(mal), mal);

console.log("✅ test-pago-qr-y-avisos: ok");
