/**
 * PEDIDOS SIN DIRECCIÓN COMPLETA NO QUEDAN LISTOS, Y AL CLIENTE SE LE RECUERDA (15-dic)
 *
 * "CC Plaza Central, Puente Aranda" (sin local) y "Toberín" (solo el barrio)
 * llegaron a LISTO con la marca roja pintada pero sin frenar nada. Ahora quedan
 * en REVISAR con el motivo "direccion_incompleta", la respuesta de estado le
 * pide el dato al cliente y el recordatorio automático se lo vuelve a pedir.
 *
 *   node test-direccion-incompleta.js      (sin credenciales ni IA)
 */
const fs = require("fs");
const DIR = "/tmp/prueba-direccion-incompleta";
fs.rmSync(DIR, { recursive: true, force: true });
process.env.DATA_DIR = DIR;
process.env.PANEL_TOKEN = "clave_de_prueba";
const store = require("./src/store");
const direccion = require("./src/direccion");
const posventa = require("./src/posventa");
const recordatorio = require("./src/recordatorio-direccion");

let mal = 0;
const chequear = (n, c, d) => {
  console.log(`${c ? "✅" : "🔴"} ${n}${!c && d ? "\n     " + d : ""}`);
  if (!c) mal++;
};

// ── Clasificación ──────────────────────────────────────────────────────────
for (const x of ["CC Plaza Central, Puente Aranda", "Toberín", "Zona norte, barrio Reposo 1", "Cl. 42 C", "Calle 12",
  "Barrio 9 de Marzo", "Vereda La Clara"])
  chequear(`"${x}" NO alcanza`, !direccion.revisar(x).despachable);
for (const x of ["Calle 46 # 51A-26, San Andresito Principal, local 416A", "Cc plaza central local 2-45",
  "Centro Comercial Santa Lucía, sótano 1, local Prontowash", "AV COLON 28-50", "Cra. 61 # 37a 43", "Mz-12 Cs-6 barrio Málaga",
  "Tvs 69A #3232", "Crra 12 # 10-44", "C29 #26A-31", "Barrio Casique manzana B casa 12", "Km 27 vía Barbosa",
  "Calle 2 #1041", "Mz 28 casa 6, barrio Villa Flor 2", "Mz C casa 18 Villa Ejemplo", "MZ. B CASA 4", "Carrera 4 5-50", "Oficina Interrapidísimo",
  "Honterrapidicimo de ginebra valle"])
  chequear(`"${x}" sí alcanza`, direccion.revisar(x).despachable, JSON.stringify(direccion.revisar(x)));

// ── Candado en el panel ────────────────────────────────────────────────────
const base = { nombre: "Cliente Prueba", ciudad: "Bogotá", pago: "contraentrega", total: 113000, unidades: 2,
  producto: "intercom_v10_2x" };
store.saveOrder({ ...base, direccion: "CC Plaza Central, Puente Aranda", celular: "3001110001", telefono_chat: "573001110001" });
let p = store.todosLosPedidos().find((o) => o.celular === "3001110001");
chequear("CC sin local queda en REVISAR", store.motivosDeRevision(p).some((m) => m.clave === "direccion_incompleta"),
  store.textoDeRevision(p));
chequear("el motivo dice qué falta", /local/.test(store.textoDeRevision(p)), store.textoDeRevision(p));

store.saveOrder({ ...base, direccion: "Oficina principal Interrapidísimo", entrega: "oficina", celular: "3001110002",
  telefono_chat: "573001110002" });
p = store.todosLosPedidos().find((o) => o.celular === "3001110002");
chequear("oficina sin calle queda LISTO", !store.motivosDeRevision(p).some((m) => m.clave === "direccion_incompleta"),
  store.textoDeRevision(p));

store.saveOrder({ ...base, direccion: "Carrera 87 # 41-22 sur, Patio Bonito", celular: "3001110003", telefono_chat: "573001110003" });
p = store.todosLosPedidos().find((o) => o.celular === "3001110003");
chequear("dirección completa queda LISTO", store.listoParaDespachar(p), store.textoDeRevision(p));

store.saveOrder({ ...base, direccion: "Toberín", celular: "3001110004", telefono_chat: "573001110004" });
p = store.todosLosPedidos().find((o) => o.celular === "3001110004");
store.aprobarRevision(p.id || p.fecha, "test");
p = store.todosLosPedidos().find((o) => o.celular === "3001110004");
chequear("el dueño lo puede aprobar a mano", !store.motivosDeRevision(p).some((m) => m.clave === "direccion_incompleta"),
  store.textoDeRevision(p));

// ── Lo que el bot le contesta al cliente ───────────────────────────────────
const resp = posventa.respuestaDeEstado({ nombre: "Cliente Uno", direccion: "CC Plaza Central, Puente Aranda" });
chequear('no le dice "en fila para despacho"', !/en fila/.test(resp), resp);
chequear("le pide el local", /local/.test(resp), resp);
chequear("con dirección completa sí dice en fila",
  /en fila/.test(posventa.respuestaDeEstado({ nombre: "Ana", direccion: "Calle 5 # 4-3" })));

// ── Recordatorio automático ────────────────────────────────────────────────
const ahora = Date.now();
const ped = { fecha: new Date(ahora - 3 * 3600 * 1000).toISOString(), direccion: "Toberín", nombre: "Ana Prueba",
  producto: "intercom_q58_max", total: 143000 };
chequear("le toca recordatorio", recordatorio.evaluar(ped, ahora).toca);
chequear("no le toca si ya tiene guía", !recordatorio.evaluar({ ...ped, guia: "123" }, ahora).toca);
chequear("no le toca si está anulado", !recordatorio.evaluar({ ...ped, anulado: true }, ahora).toca);
chequear("no le toca si va a oficina", !recordatorio.evaluar({ ...ped, entrega: "oficina" }, ahora).toca);
chequear("no le toca después de 2 veces",
  !recordatorio.evaluar({ ...ped, recordatorio_direccion: { veces: 2, ultimo: new Date(ahora - 10 * 3600 * 1000).toISOString() } }, ahora).toca);
chequear("no le toca a las 2 horas del anterior",
  !recordatorio.evaluar({ ...ped, recordatorio_direccion: { veces: 1, ultimo: new Date(ahora - 2 * 3600 * 1000).toISOString() } }, ahora).toca);
chequear("no le toca a un pedido de hace 4 días",
  !recordatorio.evaluar({ ...ped, fecha: new Date(ahora - 96 * 3600 * 1000).toISOString() }, ahora).toca);
const txt = recordatorio.textoDelRecordatorio(ped);
chequear("el texto nombra al cliente y pide la dirección", /Ana/.test(txt) && /direcci[oó]n completa/.test(txt), txt);

// Reclamo: máximo 2 y con separación.
store.saveOrder({ ...base, direccion: "Toberín", celular: "3001110005", telefono_chat: "573001110005" });
p = store.todosLosPedidos().find((o) => o.celular === "3001110005");
const ref = p.id || p.fecha;
chequear("1er reclamo ok", store.reclamarRecordatorioDireccion(ref, ahora));
chequear("2do reclamo inmediato NO", !store.reclamarRecordatorioDireccion(ref, ahora + 60 * 1000));
chequear("2do reclamo a las 5h ok", store.reclamarRecordatorioDireccion(ref, ahora + 5 * 3600 * 1000));
chequear("3er reclamo NO", !store.reclamarRecordatorioDireccion(ref, ahora + 20 * 3600 * 1000));

console.log(mal ? `\n🔴 ${mal} fallaron` : "\n✅ todo bien");
process.exit(mal ? 1 : 0);
