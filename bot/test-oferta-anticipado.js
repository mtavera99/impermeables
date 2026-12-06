// La oferta de pago anticipado sale con el total, una sola vez y sin insistir (6-dic).
const assert = require("assert");
const c = require("./src/cotizacion");

const cot = { ok: true, total: 82000 };
const msg = "Para Medellín te queda en $82.000 al recibir 📦 Pásame nombre, dirección y celular.";

// 1. Mensaje con total y sin oferta → se agrega la línea con -$5.000.
const r1 = c.asegurarOfertaAnticipado(msg, msg, cot, [{ role: "user", content: "Medellín" }]);
assert.ok(r1.includes("$77.000"), r1);
assert.ok(r1.includes("ahorras $5.000"), r1);
assert.ok(r1.startsWith(msg), "la contraentrega va primero");

// 2. Desde $150.000 el descuento es de $7.000.
const r2 = c.asegurarOfertaAnticipado("Total $155.000 al recibir", "Total $155.000 al recibir", { ok: true, total: 155000 }, []);
assert.ok(r2.includes("$148.000") && r2.includes("$7.000"), r2);

// 3. Si la IA ya lo ofreció en este mensaje, no se duplica.
const ya = msg + " Si pagas por Nequi te queda en $77.000.";
assert.strictEqual(c.asegurarOfertaAnticipado(ya, ya, cot, []), ya);

// 4. Si ya se ofreció antes en el hilo, no se repite.
const hilo = [{ role: "assistant", content: "Por transferencia te queda en $77.000" }];
assert.strictEqual(c.asegurarOfertaAnticipado(msg, msg, cot, hilo), msg);

// 5. Si el cliente ya eligió contraentrega, no se insiste.
const eligio = [{ role: "user", content: "lo pago contraentrega" }];
assert.strictEqual(c.asegurarOfertaAnticipado(msg, msg, cot, eligio), msg);

// 6. Sin total en el mensaje o sin cotización válida, no se toca.
assert.strictEqual(c.asegurarOfertaAnticipado("¿De qué ciudad nos escribes?", "¿De qué ciudad nos escribes?", cot, []), "¿De qué ciudad nos escribes?");
assert.strictEqual(c.asegurarOfertaAnticipado(msg, msg, { ok: false }, []), msg);

// 7. El texto agregado pasa la validación de importes.
const cotReal = c.calcular("Medellín", "un impermeable", {});
if (cotReal && cotReal.ok) {
  const base = `Para Medellín el total es ${require("./src/fletes").fmt(cotReal.total)} al recibir.`;
  const out = c.asegurarOfertaAnticipado(base, base, cotReal, []);
  assert.notStrictEqual(out, base, "debió agregar la oferta");
  assert.ok(c.validarRespuesta(out, cotReal, {}).ok, JSON.stringify(c.validarRespuesta(out, cotReal, {}).problemas));
}

console.log("✅ test-oferta-anticipado: 7/7");
