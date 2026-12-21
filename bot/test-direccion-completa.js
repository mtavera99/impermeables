// 20-dic: el cliente manda la dirección que le faltaba al pedido y el bot la guarda.
// Casos reales del día (sin datos de clientes): mandaban "Calle 5#7-12" o "recojo
// en oficina" y el bot les repetía "me falta tu dirección completa" hasta 5 veces.
const fs = require("fs");
const path = require("path");
const os = require("os");
const DIR = fs.mkdtempSync(path.join(os.tmpdir(), "direccion-completa-"));
process.on("exit", () => fs.rmSync(DIR, { recursive: true, force: true })); // no dejar temporales en el disco
process.env.DATA_DIR = DIR;
process.env.AI_PROVIDER = "gemini";
process.env.GEMINI_API_KEY = "clave-falsa-de-prueba";
process.env.SOMBRA_ACTIVA = "0";
process.env.REPARADOR_ACTIVO = "0";
delete process.env.ANTHROPIC_API_KEY;
delete process.env.OWNER_PHONE;

let geminiDice = [];
let llamadasGemini = 0;
global.fetch = async () => {
  llamadasGemini++;
  const texto = geminiDice.length ? geminiDice.shift() : "¡Listo! Tu pedido quedó registrado ✅ Te mando la guía por acá.";
  return { ok: true, status: 200, async json() { return { candidates: [{ content: { parts: [{ text: texto }] } }] }; }, async text() { return texto; } };
};

const store = require("./src/store");
const agent = require("./src/agent");
let mal = 0;
const chequear = (n, c, d) => { console.log(`${c ? "✅" : "🔴"} ${n}${c ? "" : "\n     " + d}`); if (!c) mal++; };

function pedido(tel, ciudad, direccion, extra = {}) {
  return {
    id: `p-${tel}`, fecha: new Date().toISOString(), telefono_chat: tel, nombre: "Cliente Prueba",
    celular: "3104567890", ciudad, direccion, producto: "intercom_v10_2x", unidades: 2,
    total: 122000, pago: "contraentrega", ...extra,
  };
}
const delChat = (tel) => store.todosLosPedidos().find((o) => o.telefono_chat === tel);
const claves = (o) => store.motivosDeRevision(o).map((m) => m.clave);

(async () => {
  store.reemplazarPedidos([
    pedido("573000000101", "Medellín", "La Divisa"),
    pedido("573000000102", "Calamar", "Barrio Centro"),
    pedido("573000000103", "Itagüí", "Loma sector los mingos"),
    pedido("573000000104", "Medellín", "La Divisa", { sin_confirmar: true }),
    pedido("573000000105", "Cali", "Barrio Centro"),
  ]);
  chequear("los pedidos de prueba arrancan frenados solo por la dirección",
    ["573000000101", "573000000102", "573000000103", "573000000105"].every((t) => claves(delChat(t)).join() === "direccion_incompleta"),
    JSON.stringify(store.todosLosPedidos().map(claves)));

  // 1. Manda la calle con el número → queda guardada y LISTO, sin llamar al modelo.
  llamadasGemini = 0;
  let r = await agent.generateReply("573000000101", "Calle 48C#97A10 la pradera medellin");
  let o = delChat("573000000101");
  chequear("la dirección nueva queda en el pedido, con la referencia de antes", /^Calle 48C#97A10 .*, La Divisa$/.test(o.direccion), o.direccion);
  chequear("el pedido queda listo para despachar", !store.requiereRevision(o), JSON.stringify(claves(o)));
  chequear("se le confirma con el total y sin repetir la pregunta", /\$122\.000/.test(r.reply) && !/me falta/i.test(r.reply), r.reply);
  chequear("no hizo falta el modelo", llamadasGemini === 0, String(llamadasGemini));

  // 2. "Recojo en oficina" → oficina de Interrapidísimo de su ciudad.
  r = await agent.generateReply("573000000102", "Recojo en oficina de interrapidisimo");
  o = delChat("573000000102");
  chequear("'recojo en oficina' queda como oficina de su ciudad", o.entrega === "oficina" && /OFICINA Interrapid.*Calamar/.test(o.direccion), JSON.stringify([o.entrega, o.direccion]));
  chequear("y el pedido queda listo", !store.requiereRevision(o), JSON.stringify(claves(o)));
  chequear("la respuesta dice que es para recoger en oficina", /oficina de Interrapidísimo de Calamar/.test(r.reply), r.reply);

  // 3. Con faltas de ortografía ("ofisina") también.
  r = await agent.generateReply("573000000103", "Enla ofisina x fabor");
  o = delChat("573000000103");
  chequear("'ofisina' también se entiende como oficina", o.entrega === "oficina" && !store.requiereRevision(o), JSON.stringify([o.entrega, o.direccion, claves(o)]));

  // 4. Si el pedido tiene OTRO problema (no dijo "sí" claro), no se toca: lo mira una persona.
  await agent.generateReply("573000000104", "Calle 48C#97A10 la pradera medellin");
  o = delChat("573000000104");
  chequear("con otro motivo de revisión no se completa solo", o.direccion === "La Divisa", o.direccion);

  // 5. Una pregunta no es una dirección.
  geminiDice = ["Sí, tenemos envío a toda Colombia. ¿Me confirmas tu dirección completa?"];
  await agent.generateReply("573000000105", "¿tienen oficina en Cali?");
  o = delChat("573000000105");
  chequear("una pregunta con la palabra oficina no cambia la dirección", o.direccion === "Barrio Centro", o.direccion);

  // 6. El bot no manda dos veces seguidas la misma pregunta.
  const r1 = await agent.generateReply("573000000105", "ok listo");
  const r2 = await agent.generateReply("573000000105", "listo pues");
  chequear("la primera vez pide la dirección", /me falta/i.test(r1.reply), r1.reply);
  chequear("la segunda vez no repite: pasa a una persona", r2.reply !== r1.reply && !/me falta/i.test(r2.reply) && r2.revisionHumana && !r2.revisionHumana.silencioso,
    JSON.stringify({ reply: r2.reply, rh: r2.revisionHumana }));

  console.log(mal ? `\n🔴 ${mal} fallaron` : "\n🟢 todo bien");
  process.exit(mal ? 1 : 0);
})();
