/**
 * 🤖 Chat con Claude y respaldo con Gemini (9-dic).
 *   node test-claude-respaldo.js
 *
 * Con AI_PROVIDER=claude el chat sale por Claude. Si Claude falla (sin saldo,
 * llave mala, caída), la misma llamada responde con Gemini: el cliente nunca se
 * queda sin respuesta. Audios y comprobantes siguen en Gemini.
 * No llama a ninguna API real: el SDK de Anthropic y fetch están simulados.
 */
process.env.AI_PROVIDER = "claude";
process.env.ANTHROPIC_API_KEY = "sk-ant-prueba";
process.env.ANTHROPIC_MODEL = "claude-haiku-5-5";
process.env.GEMINI_API_KEY = "gemini-prueba";
process.env.WHATSAPP_TOKEN = "wa-prueba";

let ok = 0, mal = 0;
const chequear = (n, x, d) => (x ? (console.log(`✅ ${n}`), ok++) : (console.log(`🔴 ${n}${d ? `\n     ${d}` : ""}`), mal++));

// SDK simulado: guarda la última petición y responde según `modo`.
let modo = "ok", ultima = null;
class FalsoAnthropic {
  constructor() {
    this.messages = {
      create: async (req) => {
        ultima = req;
        if (modo === "falla") { const e = new Error("credit balance too low"); e.status = 400; throw e; }
        if (modo === "refusal") return { stop_reason: "refusal", content: [], usage: {} };
        return { stop_reason: "end_turn", content: [{ type: "text", text: "Hola desde Claude" }], usage: { input_tokens: 10, output_tokens: 5 } };
      },
    };
  }
}
const ruta = require.resolve("@anthropic-ai/sdk");
require.cache[ruta] = { id: ruta, filename: ruta, loaded: true, exports: FalsoAnthropic };

let llamadasGemini = 0;
global.fetch = async (url) => {
  if (String(url).includes("generateContent")) llamadasGemini++;
  return { ok: true, status: 200, json: async () => ({ candidates: [{ content: { parts: [{ text: "Hola desde Gemini" }] } }] }), text: async () => "" };
};

(async () => {
  const { callIA } = require("./src/agent");
  const hist = [
    { role: "assistant", content: "saludo previo" },
    { role: "user", content: "hola" },
    { role: "user", content: "precio?" },
  ];

  let r = await callIA("PROMPT", hist);
  chequear("con Claude disponible, responde Claude", r === "Hola desde Claude", r);
  chequear("no llama a Gemini", llamadasGemini === 0);
  chequear("usa el modelo de ANTHROPIC_MODEL", ultima.model === "claude-haiku-5-5", ultima.model);
  chequear("el prompt de sistema va con caché", ultima.system[0].cache_control?.type === "ephemeral");
  chequear("el historial empieza por el cliente", ultima.messages[0].role === "user");
  chequear("no borra el mensaje previo del bot", ultima.messages[1].role === "assistant" && ultima.messages[1].content === "saludo previo", JSON.stringify(ultima.messages));
  chequear("junta mensajes seguidos del mismo rol", ultima.messages.length === 3 && ultima.messages[2].content === "hola\nprecio?", JSON.stringify(ultima.messages));
  chequear("no manda temperature (la API la rechaza)", !("temperature" in ultima));

  modo = "falla";
  r = await callIA("PROMPT", hist);
  chequear("si Claude falla, responde Gemini", r === "Hola desde Gemini", r);
  chequear("Gemini se llamó una vez", llamadasGemini === 1, String(llamadasGemini));

  modo = "refusal";
  r = await callIA("PROMPT", hist);
  chequear("si Claude rechaza, responde Gemini", r === "Hola desde Gemini", r);

  const audio = require("./src/audio");
  chequear("audios siguen activos con AI_PROVIDER=claude", audio.disponible() === true);

  console.log(`\n${ok} bien · ${mal} mal`);
  process.exit(mal ? 1 : 0);
})();
