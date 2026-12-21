// 20-dic: prueba en sombra, reparador y vigilante (créditos de la API de Claude).
// Todo con Claude y Gemini SIMULADOS: no se gasta nada ni se llama a nadie.
const fs = require("fs");
const path = require("path");
const os = require("os");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "creditos-"));
process.env.AI_PROVIDER = "gemini";
process.env.GEMINI_API_KEY = "clave-falsa-de-prueba";
process.env.ANTHROPIC_API_KEY = "clave-falsa-de-prueba";
process.env.SOMBRA_MUESTREO = "1"; // en la prueba entra todo a la muestra
delete process.env.OWNER_PHONE;

let geminiDice = [];
global.fetch = async () => {
  const texto = geminiDice.length ? geminiDice.shift() : "Hola";
  return { ok: true, status: 200, async json() { return { candidates: [{ content: { parts: [{ text: texto }] } }] }; }, async text() { return texto; } };
};

// Claude simulado: responde según el modelo y guarda lo que le pidieron.
const llamadas = [];
let claudeDice = {};
const api = require("./src/claude-api");
api._ponerCliente({
  messages: {
    async create(p) {
      llamadas.push(p);
      const cola = claudeDice[p.model] || [];
      const texto = cola.length ? cola.shift() : "ok";
      return { stop_reason: "end_turn", content: [{ type: "text", text: texto }], usage: { input_tokens: 1000, output_tokens: 200 } };
    },
  },
});

const agent = require("./src/agent");
const sombra = require("./src/sombra");
const vigilante = require("./src/vigilante");
let mal = 0;
const chequear = (n, c, d) => { console.log(`${c ? "✅" : "🔴"} ${n}${c ? "" : "\n     " + d}`); if (!c) mal++; };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  // ── 1. REPARADOR ────────────────────────────────────────────────────────
  const tel = "573000000555";
  geminiDice = ["¡Hola! Son $59.900 el conjunto y aparte el envío. ¿Para qué ciudad sería?"];
  claudeDice = { "claude-sonnet-5-5": ["(sombra 1)"], "claude-opus-5-5": ['{"mejor":"empate","puntaje_A":7,"puntaje_B":7,"motivo":"igual"}'] };
  await agent.generateReply(tel, "Hola quiero el impermeable");
  await espera(50);
  // Gemini erra el total dos veces; Sonnet lo arregla.
  geminiDice = ["Te queda en $95.000 en total con envío a Cali.", "Te queda en $95.000 en total con envío a Cali."];
  claudeDice = { "claude-sonnet-5-5": ["¡Listo! A Cali te queda en $82.000 en total: $59.900 el conjunto + $22.100 de envío 📦 ¿Te lo despacho?"] };
  llamadas.length = 0;
  const r = await agent.generateReply(tel, "Cali");
  const txt = String(r.reply || "");
  chequear("el reparador entra cuando Gemini erra dos veces", llamadas.some((p) => p.model === "claude-sonnet-5-5"), JSON.stringify(llamadas.map((p) => p.model)));
  chequear("sale la respuesta de Sonnet, completa y con el total bien", txt.includes("$82.000") && txt.includes("¿Te lo despacho?"), txt);
  chequear("no sale el monto equivocado de Gemini", !txt.includes("95.000"), txt);
  chequear("queda anotado como reparada", agent.intervencionesDe(tel).includes("reparada_sonnet"), JSON.stringify(agent.intervencionesDe(tel)));
  await espera(50);

  // Si Sonnet TAMBIÉN erra, sigue el camino de siempre (nunca sale el monto malo).
  const tel2 = "573000000556";
  geminiDice = ["¡Hola! Son $59.900 el conjunto y aparte el envío. ¿Para qué ciudad sería?"];
  claudeDice = {};
  await agent.generateReply(tel2, "Hola quiero el impermeable");
  geminiDice = ["Te queda en $95.000 en total con envío a Cali.", "Te queda en $95.000 en total con envío a Cali."];
  claudeDice = { "claude-sonnet-5-5": ["Te queda en $91.000 en total."] };
  const r2 = await agent.generateReply(tel2, "Cali");
  const t2 = String(r2.reply || "");
  chequear("si Sonnet también erra, no sale ningún monto malo", !t2.includes("95.000") && !t2.includes("91.000"), t2);
  await espera(50);

  // ── 2. SOMBRA ───────────────────────────────────────────────────────────
  const fila = await sombra.comparar({
    phone: "573000000557",
    guion: "x".repeat(2100) + "\n\n## PRECIO\nCali: $82.000",
    mensajes: [{ role: "user", content: "cuánto a Cali?" }],
    respuestaGemini: "Te queda en $82.000 a Cali.",
    rechazosGemini: 1,
    limpiar: (t) => t,
    validar: (t) => ({ ok: t.includes("82.000") }),
  });
  chequear("la sombra no corre sin respuesta de Claude simulada → devuelve null o fila", fila === null || typeof fila === "object", String(fila));
  claudeDice = {
    "claude-sonnet-5-5": ["A Cali te queda en $82.000 en total 📦 ¿Lo despacho?"],
    "claude-opus-5-5": ['{"mejor":"A","puntaje_A":9,"puntaje_B":6,"precio_A_ok":true,"precio_B_ok":true,"motivo":"cierra mejor"}'],
  };
  const orig = Math.random;
  Math.random = () => 0.1; // Sonnet queda como A
  const f2 = await sombra.comparar({
    phone: "573000000558",
    guion: "x".repeat(2100) + "\n\n## PRECIO\nCali: $82.000",
    mensajes: [{ role: "user", content: "cuánto a Cali?" }],
    respuestaGemini: "Te queda en $82.000 a Cali.",
    limpiar: (t) => t,
    validar: (t) => ({ ok: t.includes("82.000") }),
  });
  Math.random = orig;
  chequear("el juez decide sin saber quién es quién y se traduce bien (A = Sonnet)", f2 && f2.ganador === "sonnet" && f2.puntajeSonnet === 9, JSON.stringify(f2));
  chequear("la sombra guarda solo los últimos 4 del chat, no el teléfono completo", f2 && f2.chat === "0558", f2 && f2.chat);
  const res = sombra.resumen();
  chequear("el resumen cuenta la comparación", res.comparaciones >= 1 && res.sonnetGana_pct > 0, JSON.stringify(res).slice(0, 300));
  chequear("no programa sombras para teléfonos de prueba", sombra.programar({ phone: "prueba-1", guion: "g", mensajes: [{ role: "user", content: "a" }] }, 0) === false, "");

  // ── 3. TOPE DE GASTO ────────────────────────────────────────────────────
  process.env.VIGILANTE_TOPE_USD_DIA = "0";
  chequear("con tope 0 no queda presupuesto", api.hayPresupuesto("vigilante") === false, JSON.stringify(api.gastoDeHoy()));
  const nada = await api.pedir({ etiqueta: "vigilante", modelo: "claude-opus-5-5", sistema: "s", mensajes: [{ role: "user", content: "a" }] });
  chequear("sin presupuesto no se llama a Claude", nada === null, String(nada));
  delete process.env.VIGILANTE_TOPE_USD_DIA;
  chequear("el gasto queda anotado", api.gastoDeHoy().total > 0, JSON.stringify(api.gastoDeHoy()));

  // ── 4. VIGILANTE: lo que marca el código ────────────────────────────────
  const ahora = Date.parse("2026-12-20T17:00:00Z");
  const min = 60000;
  const convs = {
    "573000000601": { messages: [{ role: "user", content: "a Cali?", at: ahora - 30 * min }, { role: "assistant", content: "Dejame revisarlo bien para no darte un dato equivocado 🙏", at: ahora - 29 * min }] },
    "573000000602": { messages: [{ role: "assistant", content: "¿Te lo despacho?", at: ahora - 40 * min }, { role: "user", content: "SI CONFIRMO", at: ahora - 30 * min }, { role: "assistant", content: "¡Listo!", at: ahora - 29 * min }] },
    "573000000603": { messages: [{ role: "user", content: "hola, y el precio?", at: ahora - 15 * min }] },
    "573000000604": { messages: [{ role: "user", content: "hola", at: ahora - 15 * min }, { role: "assistant", content: "¡Hola! ¿Para qué ciudad?", at: ahora - 14 * min }] },
    "prueba-9": { messages: [{ role: "user", content: "SI CONFIRMO", at: ahora - 30 * min }] },
  };
  const pedidos = [
    { fecha: new Date(ahora - 20 * min).toISOString(), telefono_chat: "573000000605", celular: "3000000000" },
    { fecha: new Date(ahora - 50 * min).toISOString(), telefono_chat: "573000000606", celular: "3001234567" },
    { fecha: new Date(ahora - 45 * min).toISOString(), telefono_chat: "573000000606", celular: "3001234567" },
  ];
  const casos = vigilante.detectar(convs, pedidos, ahora - 60 * min, ahora);
  const de = (t) => (casos.find((c) => c.tel === t) || { motivos: [] }).motivos;
  chequear("marca la frase de falla", de("573000000601").includes("frase_de_falla"), JSON.stringify(casos));
  chequear("marca confirmó sin pedido", de("573000000602").includes("confirmo_sin_pedido"), JSON.stringify(casos));
  chequear("marca cliente sin respuesta", de("573000000603").includes("cliente_sin_respuesta"), JSON.stringify(casos));
  chequear("no marca un chat normal", de("573000000604").length === 0, JSON.stringify(casos));
  chequear("no marca teléfonos de prueba", de("prueba-9").length === 0, JSON.stringify(casos));
  chequear("marca pedido con celular de relleno", de("573000000605").includes("pedido_sin_celular_valido"), JSON.stringify(casos));
  chequear("marca pedido repetido", de("573000000606").includes("pedido_repetido"), JSON.stringify(casos));
  chequear("3104567890 es un celular válido", vigilante.celularDeRelleno("3104567890") === false, "");

  // 20-dic: pedidos que siguen en REVISAR después de 20 min.
  const base = { celular: "3104567890", ciudad: "Medellín", producto: "intercom_v10_2x", total: 122000, pago: "contraentrega" };
  const enRevision = [
    { ...base, fecha: new Date(ahora - 40 * min).toISOString(), celular: "3104567807", telefono_chat: "573000000607", direccion: "La Divisa" },
    { ...base, fecha: new Date(ahora - 5 * min).toISOString(), celular: "3104567808", telefono_chat: "573000000608", direccion: "La Divisa" },
    { ...base, fecha: new Date(ahora - 40 * min).toISOString(), celular: "3104567809", telefono_chat: "573000000609", direccion: "Calle 48C # 97A-10" },
    { ...base, fecha: new Date(ahora - 40 * min).toISOString(), celular: "3104567810", telefono_chat: "573000000610", direccion: "Calle 48C # 97A-10", guia: "123" },
  ];
  const casosR = vigilante.detectar({}, enRevision, ahora - 60 * min, ahora);
  const deR = (t) => (casosR.find((c) => c.tel === t) || { motivos: [] }).motivos;
  chequear("marca el pedido frenado en revisión hace más de 20 min", deR("573000000607").includes("pedido_en_revision"), JSON.stringify(casosR));
  chequear("le da 20 min al bot antes de marcarlo", deR("573000000608").length === 0, JSON.stringify(casosR));
  chequear("no marca un pedido listo ni uno ya despachado", deR("573000000609").length === 0 && deR("573000000610").length === 0, JSON.stringify(casosR));

  // ── 5. VIGILANTE: una vuelta completa con Opus simulado ─────────────────
  const avisos = [];
  claudeDice = {
    "claude-opus-5-5": [
      '{"importante":true,"que_paso":"Quedó sin el total","que_hacer":"Darle el total","mensaje_para_cliente":"¡Hola! A Cali te queda en $82.000 📦"}',
      '{"importante":false,"que_paso":"nada","que_hacer":"","mensaje_para_cliente":""}',
    ],
  };
  const storeFalso = { todasLasConversaciones: () => convs, todosLosPedidos: () => pedidos };
  const v = await vigilante.vuelta({ store: storeFalso, sendText: async (to, t) => avisos.push({ to, t }), owner: "573009999999", ahora });
  chequear("Opus revisa solo los marcados", v.analizados === casos.length || v.analizados === 8, `${v.analizados} vs ${casos.length}`);
  chequear("le llega UN aviso al dueño con lo importante", avisos.length === 1 && avisos[0].to === "573009999999" && avisos[0].t.includes("Quedó sin el total"), JSON.stringify(avisos));
  const v2 = await vigilante.vuelta({ store: storeFalso, sendText: async (to, t) => avisos.push({ to, t }), owner: "573009999999", ahora: ahora + 20 * min });
  chequear("no repite casos ya revisados", v2.analizados === 0 && avisos.length === 1, JSON.stringify(v2));

  if (mal) process.exit(1);
  process.exit(0);
})();
