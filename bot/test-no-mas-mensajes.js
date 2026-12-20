// ============================================================================
// 20-dic: "No más mensajes por favor" no lo detectaba nadie y el seguimiento
// seguía saliendo. Frases reales, sin datos de clientes.
//   node test-no-mas-mensajes.js      (sin red)
// ============================================================================
const fs = require("fs");
const os = require("os");
const path = require("path");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "nomas-"));
process.env.SEGUIMIENTO_ACTIVO = "1";
process.env.WHATSAPP_TOKEN = "falso";
process.env.WHATSAPP_PHONE_NUMBER_ID = "1";
let enviados = [];
process.env.PANEL_TOKEN = "clave_de_prueba";
process.env.WHATSAPP_VERIFY_TOKEN = "verify_de_prueba";
process.env.PORT = "3941";
const fetchReal = global.fetch;
global.fetch = async (u, o) => {
  if (String(u).startsWith("http://localhost:3941")) return fetchReal(u, o);
  enviados.push(String((o && o.body) || ""));
  return { ok: true, status: 200, json: async () => ({ messages: [{ id: "wamid.x" }] }), text: async () => "{}" };
};
const r = require("./src/rechazo");
const seg = require("./src/seguimiento");
const store = require("./src/store");
let mal = 0;
const ok = (n, v, d) => { console.log(`${v ? "✅" : "🔴"} ${n}${v ? "" : `\n     ${d || ""}`}`); if (!v) mal++; };

console.log("\n— Molesto: no se le escribe nunca más —");
for (const t of [
  "No más mensajes por favor", "Por Favor no más mensajes, si quiero compra me comunico yo misma", "No jodan",
  "Papi un mensaje más y reporto el número por spam", "Ya me tiene aburrido con tanta insistencia no estoy interesado",
  "Uy no brother tu eres muy cansón", "Va tocar bloquearlo", "no me gusta que me insistan en las ventas",
  "Ya no me mande más mensajes", "no me manden más nada", "Dejen de mandar mensajes", "No me envíen publicidad",
]) ok(t, r.evaluar(t).fastidio === true, JSON.stringify(r.evaluar(t)));

console.log("\n— No tranquilo: se corta el seguimiento —");
for (const t of ["No gracias", "No, gracias.", "No, mami, gracias", "No gracias ya los conseguí mas económicos", "No estoy interesado gracias", "Ya no gracias", "Que no gracias"])
  ok(t, r.esNoSuave(t) && !r.evaluar(t).fastidio);

console.log("\n— Sigue comprando o es posventa: NO se corta —");
for (const t of [
  "Bueno gracias", "No quiero rojo, quiero azul", "No, gracias, en realidad estoy buscando los dos", "Calle 69 #7-60, bloque 10 apto 124",
  "No gracias, pago contra entrega", "No me ha llegado el pedido", "No me mandes el rojo, mandame el azul", "No me lo pueden enviar con el otro pedido?",
  "Q bueno gracias", "Me interesa bastante", "No me has enviado el catálogo", "Cancelar el pago al recibir",
]) ok(t, !r.esNoSuave(t) && !r.evaluar(t).fastidio, JSON.stringify([r.esNoSuave(t), r.evaluar(t)]));

console.log("\n— El historial manda —");
const u = (c) => ({ role: "user", content: c }), a = (c) => ({ role: "assistant", content: c });
ok("«no gracias» y después «ok» sigue cortado", r.cortaSeguimiento([u("No gracias"), a("Dale 👍"), u("Ok")]) !== "");
ok("«no gracias» y después vuelve a preguntar: se levanta", r.cortaSeguimiento([u("No gracias"), u("Cuánto vale a Cali?")]) === "");
ok("el que se molestó no se levanta solo", r.cortaSeguimiento([u("No más mensajes"), u("Cuánto vale?")]) !== "");
ok("si el bot lo prometió, se cumple", r.cortaSeguimiento([u("Ya déjeme"), a("Entendido, no te vuelvo a escribir.")]) !== "");
ok("un chat normal no se corta", r.cortaSeguimiento([u("Hola"), a("¿Para qué ciudad?"), u("Cali")]) === "");

(async () => {
  console.log("\n— El seguimiento de verdad —");
  const V = "¡Hola! Quiero la promo de intercomunicadores!";
  store.pushMsg("573000000501", "user", V);
  store.pushMsg("573000000501", "assistant", "¡Hola! ¿Para qué ciudad?");
  store.pushMsg("573000000502", "user", V);
  store.pushMsg("573000000502", "user", "No gracias");
  store.pushMsg("573000000503", "user", "No más mensajes por favor");
  const f = path.join(process.env.DATA_DIR, "conversations.json");
  const all = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const k of Object.keys(all)) all[k].ultimoDelCliente = Date.now() - 3 * 3600 * 1000;
  fs.writeFileSync(f, JSON.stringify(all));
  enviados = [];
  const res = await seg.correrSeguimientos();
  ok("solo le escribe al que no dijo que no", res.enviados === 1 && enviados.length === 1 && enviados[0].includes("573000000501"), JSON.stringify([res, enviados]));
  const ult = store.getConv("573000000501").messages.slice(-1)[0];
  ok("y el seguimiento queda en el historial", ult.role === "assistant" && ult.por === "seguimiento", JSON.stringify(ult));

  console.log("\n— El mensaje entrando por WhatsApp —");
  process.env.SEGUIMIENTO_ACTIVO = "0";
  require("./src/server");
  await new Promise((s) => setTimeout(s, 700));
  const TEL = "573000000601";
  const entra = async (texto) => {
    enviados = [];
    await fetch("http://localhost:3941/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entry: [{ changes: [{ value: {
        messaging_product: "whatsapp",
        metadata: { display_phone_number: "573227545695", phone_number_id: "1" },
        contacts: [{ profile: { name: "Cliente" }, wa_id: TEL }],
        messages: [{ from: TEL, id: "wamid." + Math.random(), timestamp: "1", type: "text", text: { body: texto } }],
      } }] }] }),
    });
    await new Promise((s) => setTimeout(s, 900));
    return enviados.filter((e) => e.includes(TEL) && e.includes('"text"'));
  };
  const uno = await entra("No más mensajes por favor");
  ok("contesta una sola vez, sin vender", uno.length === 1 && uno[0].includes("no te escribimos más"), JSON.stringify(uno));
  ok("queda marcado no molestar", store.getConv(TEL).noMolestar === true);
  const dos = await entra("No jodan");
  ok("si insiste en su molestia, silencio", dos.length === 0, JSON.stringify(dos));
  console.log(mal ? `\n🔴 ${mal} fallas` : "\n✅ Todo bien");
  process.exit(mal ? 1 : 0);
})();
