/**
 * UNA FOTO QUE NO ES COMPROBANTE NO PUEDE QUEDAR COMO "POSIBLE COMPROBANTE".
 *
 * 10-dic: un cliente con pedido contraentrega mandó la foto de la caja de
 * radios ("¿viene todo como en la caja?"). El historial la guardó como
 * "posible comprobante de pago", la IA lo leyó y reemitió el pedido como pago
 * anticipado: quedó un pedido duplicado. Si la lectura dice que no es un pago,
 * el historial se corrige.
 *
 *   node test-imagen-no-comprobante.js      (sin credenciales, sin red)
 */
const fs = require("fs");
const path = require("path");
const os = require("os");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "img-no-comp-"));
const store = require("./src/store");

let ok = 0, mal = 0;
const chequear = (n, c, d) => { if (c) { console.log(`✅ ${n}`); ok++; } else { console.log(`🔴 ${n}${d ? `\n     ${d}` : ""}`); mal++; } };

const TEL = "573009998877";
store.pushMsg(TEL, "user", "[el cliente mandó una imagen: posible comprobante de pago]", { tipo: "image", mediaId: "M1", comprobante: true });
store.pushMsg(TEL, "user", "[el cliente mandó una imagen: posible comprobante de pago]", { tipo: "image", mediaId: "M2", comprobante: true });

chequear("re-etiqueta la imagen indicada", store.reetiquetarImagenNoComprobante(TEL, "M2", "caja de radios con accesorios"));
const ms = store.getConv(TEL).messages;
chequear("la imagen M2 ya no dice comprobante", /NO es un comprobante/.test(ms[1].content) && !/posible comprobante/.test(ms[1].content), ms[1].content);
chequear("conserva lo que se ve", ms[1].content.includes("caja de radios"), ms[1].content);
chequear("quita la marca 💸 del panel", ms[1].comprobante === false);
chequear("no toca otra imagen", ms[0].comprobante === true && /posible comprobante/.test(ms[0].content));
chequear("chat inexistente → false, sin romper", store.reetiquetarImagenNoComprobante("570000000000", "X", "") === false);

console.log(`\n${ok} bien · ${mal} mal`);
process.exit(mal ? 1 : 0);
