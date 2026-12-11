/**
 * PEDIDOS SIN MUNICIPIO NO QUEDAN LISTOS (11-dic)
 *
 * 12 pedidos llegaron a LISTO con ciudad "Exacto", "Llegar", "No especificada",
 * el nombre del cliente o solo el departamento, y se frenaron recién al sacar
 * la guía. Ahora quedan en REVISAR con el motivo "ciudad_sin_municipio".
 *
 *   node test-ciudad-sin-municipio.js      (sin credenciales ni IA)
 */
const fs = require("fs");
const DIR = "/tmp/prueba-ciudad-sin-municipio";
fs.rmSync(DIR, { recursive: true, force: true });
process.env.DATA_DIR = DIR;
process.env.PANEL_TOKEN = "clave_de_prueba";
const store = require("./src/store");
const cotizacion = require("./src/cotizacion");

let mal = 0;
const chequear = (n, c, d) => { console.log(`${c ? "✅" : "🔴"} ${n}${!c && d ? "\n     " + d : ""}`); if (!c) mal++; };

for (const c of ["Exacto", "Llegar", "No especificada", "Juan David", "Huila (Vereda Ygeron)", "Santander", "", "Ubicado"])
  chequear(`"${c}" no es municipio`, !cotizacion.ciudadEsMunicipio(c));
for (const c of ["La Vega, Cundinamarca", "Bogotá D.C.", "Medellín", "Peque, Antioquia", "Fonseca", "Suba", "Medellim",
  "Suacha", "Cartagena de Indias", "Paipa", "El Peñol, Antioquia", "Topagá, Boyacá"])
  chequear(`"${c}" es municipio`, cotizacion.ciudadEsMunicipio(c));

const base = { nombre: "Cliente Prueba", direccion: "Calle 1 # 2-3", pago: "contraentrega", total: 125000,
  unidades: 2, producto: "intercom_v10_2x" };
store.saveOrder({ ...base, ciudad: "Exacto", celular: "3001110001", telefono_chat: "573001110001" });
let p = store.todosLosPedidos().find((o) => o.celular === "3001110001");
chequear("ciudad 'Exacto' queda en REVISAR", store.motivosDeRevision(p).some((m) => m.clave === "ciudad_sin_municipio"),
  store.textoDeRevision(p));
store.aprobarRevision(p.id || p.fecha, "test");
p = store.todosLosPedidos().find((o) => o.celular === "3001110001");
chequear("el dueño lo puede aprobar a mano", store.listoParaDespachar(p), store.textoDeRevision(p));

store.saveOrder({ ...base, ciudad: "Medellín", celular: "3001110002", telefono_chat: "573001110002" });
p = store.todosLosPedidos().find((o) => o.celular === "3001110002");
chequear("Medellín queda LISTO", store.listoParaDespachar(p), store.textoDeRevision(p));

store.saveOrder({ ...base, ciudad: "Cali", celular: "0000000000", telefono_chat: "573001110003" });
p = store.todosLosPedidos().find((o) => o.telefono_chat === "573001110003");
chequear("celular 0000000000 queda en REVISAR", store.motivosDeRevision(p).some((m) => m.clave === "sin_telefono"),
  store.textoDeRevision(p));

console.log(mal ? `\n🔴 ${mal} fallas` : "\n✅ todo bien");
process.exit(mal ? 1 : 0);
