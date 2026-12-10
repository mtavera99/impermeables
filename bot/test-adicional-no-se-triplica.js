/**
 * "SI LAS COSAS SALEN BIEN NECESITO OTROS" NO TRIPLICA EL PEDIDO (10-dic)
 *
 * Caso radios: el cliente confirmó y después escribió una intención a futuro.
 * Se leyó como compra adicional (exenta del antiduplicados) y la IA reemitió el
 * bloque dos veces: 3 pedidos y 3 avisos por una venta.
 *
 *   node test-adicional-no-se-triplica.js      (sin credenciales ni IA)
 */
const fs = require("fs");
const DIR = "/tmp/prueba-adicional-triplicado";
fs.rmSync(DIR, { recursive: true, force: true });
process.env.DATA_DIR = DIR;
process.env.PANEL_TOKEN = "clave_de_prueba";

const store = require("./src/store");
const posventa = require("./src/posventa");

let mal = 0;
const chequear = (n, c, d) => { console.log(`${c ? "✅" : "🔴"} ${n}${!c && d ? "\n     " + d : ""}`); if (!c) mal++; };

const pedido = (extra = {}) => ({
  nombre: "Cliente Radios", celular: "3001234567", ciudad: "Alvarado, Tolima",
  direccion: "Cra 2 # 4-34", pago: "contraentrega", total: 169000, unidades: 2,
  producto: "radio_bf777s", telefono_chat: "573001234567", ...extra,
});
const cuantos = () => store.todosLosPedidos().filter((o) => o.celular === "3001234567" && !o.anulado).length;

// 1. La frase condicional no es compra adicional.
chequear("condicional no es compra", !posventa.pideOtraCompra("Muchas gracias, si las cosas salen bien necesito otros"));
chequear("pedido explícito sí es compra", posventa.pideOtraCompra("quiero otros dos para mi hermano"));

// 2. Pedido original + 2 reemisiones normales = 1 pedido.
store.saveOrder(pedido());
store.saveOrder(pedido());
store.saveOrder(pedido());
chequear("reemisiones normales no duplican", cuantos() === 1, `hay ${cuantos()}`);

// 3. Compra adicional real: entra UNA vez, y su reemisión no entra.
store.saveOrder(pedido({ compra_adicional: true }));
chequear("compra adicional real entra", cuantos() === 2, `hay ${cuantos()}`);
store.saveOrder(pedido({ compra_adicional: true }));
store.saveOrder(pedido({ compra_adicional: true }));
chequear("la adicional reemitida no se repite", cuantos() === 2, `hay ${cuantos()}`);

console.log(mal ? `🔴 ${mal} fallas` : "🟢 test-adicional-no-se-triplica.js: todas las pruebas pasaron.");
process.exit(mal ? 1 : 0);
