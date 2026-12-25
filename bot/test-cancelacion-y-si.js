// 25-dic: cancelaciones que seguían en LISTO, "sí" que no se reconocían y
// ciudades con una letra de más.
const fs = require("fs"), os = require("os"), path = require("path");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "cancel-"));
process.env.GEMINI_API_KEY = process.env.GEMINI_API_KEY || "x";
const store = require("./src/store");
const atencion = require("./src/atencion");
const { pideCancelar } = require("./src/cancelacion");
const { estadoDeConfirmacion, confirmaDespues } = require("./src/confirmacion");
const cot = require("./src/cotizacion");
let malas = 0;
const ok = (n, c, d) => { if (!c) malas++; console.log(`${c ? "PASS" : "FAIL"} ${n}${c ? "" : " → " + JSON.stringify(d)}`); };

for (const t of ["Cancelar pedido, muchas gracias", "Hola buenas noches los podrías cancelar por favor sucedió un imprevisto",
  "deseo cancelar el pedido", "Cancelar", "Si mejor cancelar", "Si cancelalo", "Canceló pedido", "Para cancelar",
  "Entonces cancelen eso por favor", "Ya no lo necesito, gracias", "no los envíen",
  "Dejemos yo me asesoro por otro lado", "La verdad dejemos así ya porque los necesitaba para mañana", "Ya los compré en otro lado gracias",
  "Ya no estoy interesado en los Intercomunicadores", "Disculpa ya no los nesecito qué pena", "Entonces no me interesa gracias",
  "Por el momento no voy a hacer el pedido", "Oye cancela el pedido la verdad yo quería la guía"])
  ok(`cancela: ${t}`, pideCancelar(t));
for (const t of ["Los puedo mirar antes de cancelar", "A q número le cancelo x nequi", "al recibir recibimos y ahí mismo cancelamos",
  "Si no llega mañana tendré q cancelar el pedido", "De lo contrario cancelaría el pedido", "apenas el pedido me llegue yo lo cancelo aquí",
  "No lo cancelen", "Cuánto tengo que cancelar", "cuando llegue el pedido lo cancelo", "Si confirmo", "No me lo envíen por Servientrega", "Quiero dos", "No gracias",
  "Lo dejamos en M", "Dejemos la talla L", "Entonces dejemos para mañana sábado en la tarde", "o si no para comprar x otro lado espero tu respuesta",
  "a mí no me interesa el sonido, me interesa el casco", "Ya les dejé los datos"])
  ok(`NO cancela: ${t}`, !pideCancelar(t));

const cuadro = { role: "assistant", content: "Confirmemos tu pedido ✅\n¿Está todo bien? Respóndeme SÍ CONFIRMO" };
const est = (t) => estadoDeConfirmacion([cuadro, { role: "user", content: t }]);
for (const t of ["Esta todo bien", "Todo esta muy bien", "negro franjas blancas, negro con franjas blancas, así es.", "Confirmó el pedido", "Confimado", "Pago la recibir porfavor"])
  ok(`es sí: ${t}`, est(t) === "si", est(t));
for (const t of ["¿Está todo bien con mi pedido?", "Me confirmas el precio", "Lo dejamos en M", "No es así, así es"])
  ok(`no es sí: ${t}`, est(t) !== "si", est(t));
ok("«No» sigue siendo no", est("No") === "no");

ok("sí después: responde SÍ", confirmaDespues("Si", "Son $73.000. ¿Me respondes SÍ para despacharlo mañana?"));
ok("sí después: confirmo el pedido", confirmaDespues("Confirmó el pedido y los recojo en la oficina", "Solo me falta la dirección"));
ok("sí a otra pregunta no confirma", !confirmaDespues("Si", "Sirven para ambos. ¿Te cuento algo más del producto?"));
ok("sí a la dirección no confirma", !confirmaDespues("Si", "¿Es la Calle 9 # 8-04?"));

const P = "573001112233";
const base = { nombre: "Prueba Uno", ciudad: "Medellín", direccion: "Calle 45 # 12-30 barrio Centro", total: 122000, pago: "contraentrega",
  talla: "", color: "", producto: "intercomunicador_v10", telefono_chat: P, celular: "3001112233" };
store.pushMsg(P, "user", "Si"); store.pushMsg(P, "assistant", "Listo");
store.saveOrder({ ...base });
const mio = (p) => store.todosLosPedidos().filter((o) => o.telefono_chat === p).pop();
ok("arranca en LISTO", store.listoParaDespachar(mio(P)), store.textoDeRevision(mio(P)));
ok("marca 1 pedido", store.marcarCancelacionPedida(P, "Cancelar pedido") === 1);
ok("sale de LISTO", !store.listoParaDespachar(mio(P)));
ok("no se anula solo", !mio(P).anulado);
ok("dice por qué", /CANCELAR/.test(store.textoDeRevision(mio(P))));
ok("el bot no lo trata como «falta un detalle»", store.pedidoEnRevisionDe(P) === null);
ok("el chat queda pendiente", atencion.evaluar(P, store.getConv(P)).nivel === "alta", atencion.evaluar(P, store.getConv(P)));
store.marcarAtendido(P, "x");
ok("al atenderlo sale de pendientes", atencion.evaluar(P, store.getConv(P)).nivel === null);
ok("se puede aprobar si se arrepiente", store.aprobarRevision(mio(P).id || mio(P).fecha, "x") && store.listoParaDespachar(mio(P)));
ok("una cancelación nueva vuelve a frenarlo", store.marcarCancelacionPedida(P, "ya no lo quiero") === 1 && !store.listoParaDespachar(mio(P)));

const G = "573001112244";
store.saveOrder({ ...base, telefono_chat: G, celular: "3001112244", nombre: "Prueba Dos", guia: "123" });
ok("con guía no se toca", store.marcarCancelacionPedida(G, "Cancelar") === 0);

const Q = "573001112255";
store.saveOrder({ ...base, telefono_chat: Q, celular: "3001112255", nombre: "Prueba Tres", sin_confirmar: true, motivo_sin_confirmar: "x" });
ok("sin confirmar está en REVISAR", !store.listoParaDespachar(mio(Q)));
ok("el sí de después lo pasa a LISTO", store.confirmarPedidoPendiente(Q) && store.listoParaDespachar(mio(Q)), store.textoDeRevision(mio(Q)));
ok("sin pendiente no hace nada", store.confirmarPedidoPendiente(Q) === null);

for (const [t, r] of [["medelliin", /medell/i], ["Barranquila", /barranquilla/i], ["Bogotaa", /bogota/i], ["Medellim", /medell/i]]) {
  const d = cot.resolverDestino(t);
  ok(`ciudad ${t}`, d.estado === "reconocida" && r.test(d.ciudad), d);
}
for (const t of ["Palermo", "Doradal", "Gracias", "Girardott"]) ok(`no inventa ciudad: ${t}`, !cot.resolverDestino(t).corregidaDe, cot.resolverDestino(t));
console.log(malas ? `\n${malas} FALLAS` : "\nTODO OK");
process.exit(malas ? 1 : 0);
