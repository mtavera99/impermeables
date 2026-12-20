// ============================================================================
// 20-dic: el cliente paga el contraentrega por el enlace de Coordinadora y manda
// el comprobante acá. Al dueño solo le interesan los pagos a SU cuenta.
// Números y nombres inventados.   node test-pago-a-transportadora.js
// ============================================================================
const fs = require("fs");
const path = require("path");
const os = require("os");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "pagotransp-"));
process.env.PAGO_LLAVE = "3001112233";
process.env.PAGO_TITULAR = "Pepito Ejemplo";
const c = require("./src/comprobante");
const store = require("./src/store");
const server = fs.readFileSync(path.join(__dirname, "src/server.js"), "utf8");

let mal = 0;
const ok = (n, v, d) => {
  console.log(`${v ? "✅" : "🔴"} ${n}${v ? "" : `\n     ${d}`}`);
  if (!v) mal++;
};
const es = (d, quien) =>
  ok(`${quien} ← ${JSON.stringify(d)}`, c.aQuienLePago({ esComprobante: true, ...d }) === quien, c.aQuienLePago({ esComprobante: true, ...d }));

console.log("\n— ¿A quién le pagó? —");
es({ destino: "Coo*********", llave: "@Coordina12345678", bancoDestino: "Kamin S.A" }, "transportadora");
es({ destino: "COORDINADORA MERCANTIL S.A." }, "transportadora");
es({ destino: "Inter Rapidísimo S.A." }, "transportadora");
es({ destino: "OnePay", bancoDestino: "" }, "transportadora");
es({ destino: "300 111 2233" }, "nosotros");
es({ destino: "Pep*** Eje***", llave: "3001112233" }, "nosotros");
es({ destino: "Pepito Ejemplo" }, "nosotros");
es({ destino: "Otra Persona 310 999 8877" }, "otra_cuenta");
// Ante la duda, se avisa como siempre.
es({ destino: "" }, "no_se_sabe");
es({ destino: "Pep*** Eje***" }, "no_se_sabe");
es({ destino: "Coordinador de ventas" }, "no_se_sabe");
ok("una imagen que no es comprobante no se clasifica", c.aQuienLePago({ esComprobante: false, destino: "Coordinadora" }) === "no_se_sabe", "");

for (const [v, n] of [["11300000", 113000], ["$ 113.000,00", 113000], ["117000", 117000], ["$85.000", 85000], ["", null]])
  ok(`monto ${v || "vacío"} → ${n}`, c.normalizar({ monto: v }).monto === n, String(c.normalizar({ monto: v }).monto));

console.log("\n— Aviso al dueño —");
const propio = c.avisoParaDueno({ de: "57300", datos: { esComprobante: true, monto: 113000, destino: "3001112233" } });
ok("un pago a la cuenta sigue avisando igual", /REVISA EL BANCO/.test(propio) && /NO SE DESPACHA/.test(propio), propio);
const ajeno = c.avisoParaDueno({ de: "57300", datos: { esComprobante: true, monto: 113000, destino: "3109998877" } });
ok("un pago a otra cuenta lo dice en el título", /OTRA CUENTA/.test(ajeno) && !/REVISA EL BANCO/.test(ajeno), ajeno);

console.log("\n— Respuesta al cliente —");
const r = c.respuestaPagoATransportadora({ monto: 113000, llave: "@Coordina123" }, { guia: "64500000001" });
ok("dice a quién pagó, la guía y que no paga dos veces", /Coordinadora/.test(r) && /64500000001/.test(r) && /otra vez/.test(r), r);
ok("no dice que el equipo lo va a verificar", !/verificar/.test(r), r);
const y = c.respuestaYaPagoContraentrega({ guia: "64500000001" });
ok("al «ya pagué» sin comprobante le explica los dos casos", /Coordinadora/.test(y) && /comprobante/.test(y), y);

console.log("\n— En el servidor, antes de avisar —");
const i = server.indexOf('aQuienLePago(datos) === "transportadora"');
ok("el filtro va antes de marcar el pago y de avisar", i > 0 && i < server.indexOf("store.marcarComprobanteEnChat(from, datos)") && i < server.indexOf("comprobante.avisoParaDueno("), String(i));

console.log("\n— El comprobante que llegó antes que los datos —");
const TEL = "573000000401";
store.pushMsg(TEL, "user", "hola");
store.marcarComprobanteEnChat(TEL, { monto: 117000, banco: "Nequi", referencia: "M1" });
const base = { nombre: "Ana Ejemplo", celular: "3000000401", ciudad: "Cali", direccion: "Calle 1 # 2-3", telefono_chat: TEL, producto: "intercom_v10_2x", unidades: 2 };
const p = store.saveOrder({ ...base, pago: "anticipado", total: 117000 });
ok("el pedido anticipado hereda el comprobante", p.comprobante_recibido === true && p.comprobante_monto === 117000, JSON.stringify(p));
ok("y sigue frenado hasta que el dueño lo verifique", store.requiereRevision(p), "");
const T2 = "573000000402";
store.pushMsg(T2, "user", "hola");
store.marcarComprobanteEnChat(T2, { monto: 117000 });
const q = store.saveOrder({ ...base, telefono_chat: T2, celular: "3000000402", pago: "contraentrega", total: 122000 });
ok("un contraentrega no hereda nada", q.comprobante_recibido === undefined, JSON.stringify(q));

console.log(mal ? `\n🔴 ${mal} fallas` : "\n✅ Todo bien");
process.exit(mal ? 1 : 0);
