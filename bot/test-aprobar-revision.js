/**
 * "YA LO REVISÉ": PASAR UN PEDIDO DE REVISAR A LISTO (10-dic)
 *
 * Pedidos reales quedaban trabados en REVISAR ("no dijo un sí claro") sin forma
 * de liberarlos desde el panel.
 *
 *   node test-aprobar-revision.js      (sin credenciales ni IA)
 */
const fs = require("fs");
const DIR = "/tmp/prueba-aprobar-revision";
fs.rmSync(DIR, { recursive: true, force: true });
process.env.DATA_DIR = DIR;
process.env.PANEL_TOKEN = "clave_de_prueba";
const store = require("./src/store");

let mal = 0;
const chequear = (n, c, d) => { console.log(`${c ? "✅" : "🔴"} ${n}${!c && d ? "\n     " + d : ""}`); if (!c) mal++; };
const base = { nombre: "Cliente Prueba", ciudad: "Topagá, Boyacá", direccion: "Oficina Interrapidísimo",
  pago: "contraentrega", total: 125000, unidades: 2, producto: "intercom_v10_2x" };

store.saveOrder({ ...base, celular: "3001110001", telefono_chat: "573001110001", sin_confirmar: true });
let p = store.todosLosPedidos().find((o) => o.celular === "3001110001");
chequear("arranca en REVISAR", store.requiereRevision(p), store.textoDeRevision(p));
const r = store.aprobarRevision(p.id || p.fecha, "test");
chequear("aprobar devuelve el pedido", !!r);
p = store.todosLosPedidos().find((o) => o.celular === "3001110001");
chequear("queda LISTO", store.listoParaDespachar(p), store.textoDeRevision(p));
chequear("queda firmado", p.revision_aprobada_por === "test" && !!p.revision_aprobada_el);
chequear("aprobar otra vez no hace nada", store.aprobarRevision(p.id || p.fecha, "test") === null);

// El pago anticipado NO se aprueba por acá.
store.saveOrder({ ...base, celular: "3001110002", telefono_chat: "573001110002", pago: "transferencia" });
let q = store.todosLosPedidos().find((o) => o.celular === "3001110002");
chequear("anticipado arranca en REVISAR", store.requiereRevision(q));
chequear("anticipado no se aprueba con este botón", store.aprobarRevision(q.id || q.fecha, "test") === null);
q = store.todosLosPedidos().find((o) => o.celular === "3001110002");
chequear("anticipado sigue en REVISAR", store.requiereRevision(q));

// Un pedido sin motivos no se "aprueba".
store.saveOrder({ ...base, celular: "3001110003", telefono_chat: "573001110003", total: 125000 });
const z = store.todosLosPedidos().find((o) => o.celular === "3001110003");
if (store.listoParaDespachar(z)) chequear("pedido LISTO no tiene nada que aprobar", store.aprobarRevision(z.id || z.fecha) === null);

console.log(mal ? `\n🔴 ${mal} fallaron` : "\n✅ todo bien");
process.exit(mal ? 1 : 0);
