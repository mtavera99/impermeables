// 🔔 Avisos al celular: pedidos contraentrega y pagos anticipados.
//   node test-avisos-celular.js   (sin credenciales, sin red)
const assert = require("assert");
const crypto = require("crypto");
const fs = require("fs");
const DIR = "/tmp/prueba-avisos-celular";
fs.rmSync(DIR, { recursive: true, force: true });
process.env.DATA_DIR = DIR;
const callar = (f) => { const l = console.log, w = console.warn; console.log = console.warn = () => {}; try { return f(); } finally { console.log = l; console.warn = w; } };

const store = callar(() => require("./src/store"));
const avisos = require("./src/avisos");
const app = require("./src/panel-app");
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const de64 = (s) => Buffer.from(s, "base64url");

// Un "celular" de mentira que descifra lo que le llega
const cel = crypto.createECDH("prime256v1"); cel.generateKeys();
const auth = crypto.randomBytes(16);
const sub = { endpoint: "https://web.push.apple.com/prueba", keys: { p256dh: cel.getPublicKey().toString("base64url"), auth: auth.toString("base64url") } };
function descifrar(b) {
  const salt = b.subarray(0, 16), n = b[20], as = b.subarray(21, 21 + n), c = b.subarray(21 + n);
  const hk = (s, i, f, l) => Buffer.from(crypto.hkdfSync("sha256", i, s, f, l));
  const ikm = hk(auth, cel.computeSecret(as), Buffer.concat([Buffer.from("WebPush: info\0"), cel.getPublicKey(), as]), 32);
  const d = crypto.createDecipheriv("aes-128-gcm", hk(salt, ikm, Buffer.from("Content-Encoding: aes128gcm\0"), 16), hk(salt, ikm, Buffer.from("Content-Encoding: nonce\0"), 12));
  d.setAuthTag(c.subarray(c.length - 16));
  const t = Buffer.concat([d.update(c.subarray(0, c.length - 16)), d.final()]);
  return JSON.parse(t.subarray(0, t.length - 1).toString());
}
let llegan = [], estadoHttp = 201;
avisos._prueba(async (url, op) => { llegan.push({ url, op, d: descifrar(op.body) }); return { ok: estadoHttp < 300, status: estadoHttp, text: async () => "" }; }, 20);
avisos.conToken("clave de prueba");

const base = { nombre: "Cliente Prueba", celular: "3000000000", ciudad: "Medellín, Antioquia", direccion: "Calle 10 # 20-30 barrio Centro", pago: "contraentrega", producto: "v10", unidades: 2, total: 122000 };
const pedir = (tel, mas = {}) => callar(() => store.saveOrder({ ...base, telefono_chat: tel, celular: tel, nombre: `Cliente ${tel}`, ...mas }));
const esperar = async () => { llegan = []; await dormir(60); };

(async () => {
  // Ejemplo oficial del estándar (RFC 8291, apéndice A)
  const rfc = avisos.cifrar("When I grow up, I want to be a watermelon",
    { p256dh: "BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4", auth: "BTBZMqHH6r4Tts7J_aSIgg" },
    { privada: "yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw", salt: "DGv6ra1nlYgDCS1FRnbzlw" });
  assert.strictEqual(rfc.toString("base64url"), "DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN");

  // Sin celulares: no hace nada ni crea archivos
  pedir("573000000001"); await dormir(60);
  assert.strictEqual(llegan.length, 0);
  assert.ok(!fs.existsSync(`${DIR}/avisos.json`), "sin celulares no se crea el archivo");

  assert.strictEqual(avisos.suscribir({ endpoint: "http://malo", keys: sub.keys }), false);
  assert.strictEqual(avisos.suscribir({ endpoint: "https://x.y", keys: {} }), false);
  assert.strictEqual(avisos.suscribir(null), false);
  assert.ok(avisos.suscribir(sub, "iPhone"));

  // Contraentrega: UN aviso con el monto, sin datos del cliente
  await esperar(); const p = pedir("573000000002"); await dormir(60);
  const uno = llegan.filter((x) => x.d.etiqueta === `pedido-${p.id}`);
  assert.strictEqual(uno.length, 1);
  assert.strictEqual(uno[0].d.titulo, "✅ Pedido contraentrega"); assert.strictEqual(uno[0].d.texto, "$122.000");
  assert.strictEqual(uno[0].d.url, "/panel?token=clave%20de%20prueba#pendientes");
  assert.ok(!/Cliente|3000000002|Medell/.test(JSON.stringify(uno[0].d)), "el aviso no lleva datos del cliente");

  // Firma VAPID válida
  const [t, k] = uno[0].op.headers.Authorization.replace("vapid t=", "").split(", k="); const [h, c, s] = t.split(".");
  const pub = de64(k), llave = crypto.createPublicKey({ key: { kty: "EC", crv: "P-256", x: pub.subarray(1, 33).toString("base64url"), y: pub.subarray(33).toString("base64url") }, format: "jwk" });
  assert.ok(crypto.verify("sha256", Buffer.from(`${h}.${c}`), { key: llave, dsaEncoding: "ieee-p1363" }, de64(s)));
  assert.strictEqual(JSON.parse(de64(c)).aud, "https://web.push.apple.com");

  // Volver a escribir la lista (guía, recordatorio, bloque repetido) no repite el aviso
  await esperar(); callar(() => { store.reemplazarPedidos(store.todosLosPedidos({ incluirAnulados: true }).reverse()); }); pedir("573000000002"); await dormir(60);
  assert.strictEqual(llegan.length, 0, "no repite");

  // Le falta la dirección completa: igual es un pedido hecho
  await esperar(); pedir("573000000003", { direccion: "barrio Centro" }); await dormir(60);
  assert.deepStrictEqual(llegan.map((x) => x.d.titulo), ["✅ Pedido contraentrega"]);

  // Sin un sí claro: amarillo; cuando confirma, verde
  await esperar(); pedir("573000000004", { sin_confirmar: true }); await dormir(60);
  assert.deepStrictEqual(llegan.map((x) => x.d.titulo), ["🟡 Pedido por revisar"]);
  await esperar(); callar(() => store.confirmarPedidoPendiente("573000000004")); await dormir(60);
  assert.deepStrictEqual(llegan.map((x) => x.d.titulo), ["✅ Pedido contraentrega"]);

  // Anulado antes de que salga el aviso: no avisa
  await esperar(); const an = pedir("573000000005"); callar(() => store.anularPedido(an.fecha, "prueba")); await dormir(60);
  assert.strictEqual(llegan.length, 0);

  // Anticipado: avisa al llegar el pago, no al anotar el pedido; el comprobante repetido no
  await esperar(); pedir("573000000006", { pago: "nequi", total: 117000 }); await dormir(60);
  assert.strictEqual(llegan.length, 0);
  callar(() => { store.marcarComprobanteEnChat("573000000006", { monto: 117000 }); store.marcarComprobanteRecibido("573000000006", { monto: 117000 }); store.marcarComprobanteEnChat("573000000006", { monto: 117000 }); });
  await dormir(60);
  assert.strictEqual(llegan.length, 1);
  assert.strictEqual(llegan[0].d.titulo, "💸 Pago anticipado por verificar"); assert.strictEqual(llegan[0].d.texto, "$117.000");
  assert.ok(llegan[0].d.url.startsWith("/chat?token=") && llegan[0].d.url.endsWith("id=573000000006"));
  // Pago antes del pedido, ilegible
  await esperar(); callar(() => store.marcarComprobanteEnChat("573000000007", null)); await dormir(60);
  assert.strictEqual(llegan[0].d.texto, "No se pudo leer el monto");

  // Un pedido viejo no avisa aunque se vuelva a escribir
  assert.strictEqual(avisos.avisoDePedido({ ...base, id: "viejo", fecha: new Date(Date.now() - 3600e3).toISOString() }), null);

  // Panel: ícono, manifiesto y botón
  for (const n of [180, 192, 512]) { const png = app.icono(n); assert.strictEqual(png.readUInt32BE(16), n); }
  assert.strictEqual(app.icono(7), null);
  const m = app.manifiesto("a b"); assert.strictEqual(m.start_url, "/panel?token=a%20b"); assert.strictEqual(m.display, "standalone");
  const html = callar(() => require("./src/panel").render("", {}));
  assert.ok(html.includes('rel="apple-touch-icon"') && html.includes('id="avisosBoton"'));
  for (const s of html.match(/<script>[\s\S]*?<\/script>/g)) new Function(s.replace(/<\/?script>/g, ""));
  new Function(app.SW);
  assert.ok(!html.includes(JSON.parse(fs.readFileSync(`${DIR}/avisos.json`)).vapid.jwk.d), "la llave privada nunca sale al panel");

  // El celular borró la app: se olvida
  estadoHttp = 410; await avisos.probar(); assert.strictEqual(avisos.hayCelulares(), false);
  // Si los avisos fallan, el pedido se guarda igual
  assert.ok(avisos.suscribir(sub)); avisos._prueba(() => { throw new Error("sin red"); }, 0);
  const g = pedir("573000000008"); assert.ok(store.todosLosPedidos().some((x) => x.id === g.id));
  console.log("✅ avisos-celular: todo bien");
  process.exit(0);
})().catch((e) => { console.error("❌", e.message, e.stack); process.exit(1); });
