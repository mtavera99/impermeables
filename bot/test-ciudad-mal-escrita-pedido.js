// Pedidos confirmados que quedaban en REVISAR porque la cotización guardaba la
// ciudad mal escrita y el pedido la traía bien. Si la ciudad del pedido da el
// mismo total, no hay problema de precio.
const assert = require("assert");
const c = require("./src/cotizacion");

const casos = [
  // [ciudad de la cotización, ciudad del pedido, producto, uds, debe quedar ok]
  ["Abejoral", "Abejorral, Antioquia", "intercom_q58_max", 2, true],
  ["Fontibon", "Bogotá (Fontibón)", "intercom_q58_max", 2, true],
  ["el municipio de Suárez", "Suárez, Cauca", "intercom_q58_max", 2, true],
  ["Sanbisente Ferrer", "San Vicente Ferrer, Antioquia", "intercom_v10_2x", 2, true],
  // Cambio real de destino con otro precio: SIGUE marcando.
  ["Bogota", "Medellín", "intercom_q58_max", 2, false],
  // Mismo precio pero OTRO municipio real: SIGUE marcando.
  ["Santa Rosa de Cabal", "Santa Rosa de Osos", "impermeable", 1, false],
];

let fallas = 0;
for (const [cotCiudad, pedCiudad, producto, uds, debeOk] of casos) {
  const cot = c.calcular(cotCiudad, "", { producto, cantidad: { uds } });
  if (!cot.ok) {
    console.log("⚠️  la cotización de prueba no se resolvió:", cotCiudad, cot.motivo);
    continue;
  }
  const order = { ciudad: pedCiudad, total: cot.total, unidades: uds, pago: "contraentrega" };
  const v = c.verificarPedido(order, cot, { messages: [] });
  const ciudadMal = v.problemas.some((p) => p.tipo === "ciudad_distinta");
  const ok = debeOk ? !ciudadMal : ciudadMal;
  if (!ok) fallas++;
  console.log(ok ? "✅" : "❌", cotCiudad, "→", pedCiudad, cot.total, v.problemas.map((p) => p.tipo).join(",") || "sin problemas");
}
assert.strictEqual(fallas, 0, `${fallas} casos fallaron`);
console.log("OK");

// San Andrés de Sotavento (Córdoba, banda E) no es la isla de San Andrés.
const f = require("./src/fletes");
assert.strictEqual(f.zonaDificilDe("San Andrés de Sotavento, Córdoba"), null);
assert.ok(f.zonaDificilDe("San Andrés"), "la isla sigue siendo difícil acceso");
assert.strictEqual(c.calcular("San Andres de Sotavento", "", { producto: "intercom_q58_max", cantidad: { uds: 2 } }).total, 155000);
console.log("OK Sotavento");
