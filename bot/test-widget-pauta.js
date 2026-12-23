// Gasto y saldo de Meta para el widget: sin token, con datos, con Meta caída.
const assert = require("assert");
const p = require("./src/pauta-meta");
(async () => {
  delete process.env.META_ADS_TOKEN;
  assert.strictEqual(await p.deHoy("2026-12-23"), null, "sin token devuelve null");
  assert.strictEqual(p.conectada(), false);

  process.env.META_ADS_TOKEN = "secreto-de-prueba";
  let llamadas = 0, caida = false;
  const urls = [];
  const reloj = Date.now;
  global.fetch = async (url, o) => {
    llamadas++; urls.push(String(url));
    assert.strictEqual(o.headers.Authorization, "Bearer secreto-de-prueba");
    if (caida) return { ok: false, status: 500, json: async () => ({ error: { code: 1 } }) };
    return { ok: true, status: 200, json: async () => (String(url).includes("/insights") ? { data: [{ spend: "75722" }] } : { spend_cap: "1000000", amount_spent: "860555" }) };
  };
  const [a, b] = await Promise.all([p.deHoy("2026-12-23"), p.deHoy("2026-12-23")]);
  assert.strictEqual(a.gastado, 75722); assert.strictEqual(a.saldo, 139445);
  assert.strictEqual(a, b); assert.strictEqual(llamadas, 2, "dos pedidos juntos comparten la consulta");
  assert.ok(!urls.join().includes("secreto"), "el token no va en la URL");
  assert.ok(!JSON.stringify(a).includes("secreto"));
  await p.deHoy("2026-12-23"); assert.strictEqual(llamadas, 2, "dentro del minuto no vuelve a Meta");

  caida = true; const antes = a.at;
  Date.now = () => reloj() + 5 * 60 * 1000;
  assert.strictEqual((await p.deHoy("2026-12-23")).at, antes, "con Meta caída deja el último dato con su hora");
  assert.strictEqual(await p.deHoy("2026-12-24"), null, "no usa el gasto de ayer como el de hoy");
  Date.now = reloj;
  console.log("✅ widget-pauta: todo bien");
})().catch((e) => { console.error("❌", e.message); process.exit(1); });
