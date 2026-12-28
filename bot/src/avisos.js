// ============================================================================
// 🔔 AVISOS AL CELULAR (28-dic, pedido del dueño): un aviso en la barra de
// notificaciones cuando entra un pedido contraentrega o llega un pago anticipado.
//
// Web Push estándar (RFC 8291 + VAPID) con el crypto de Node, sin librerías: el
// mismo mecanismo que ya funciona en el panel de Novika. Las llaves y los
// celulares suscritos viven en DATA_DIR/avisos.json, nunca en Git.
//
// 🔒 El texto solo dice qué pasó y el monto: nunca nombre, teléfono ni ciudad,
// porque se lee con la pantalla bloqueada.
//
// ⚠️ Nada de acá puede tumbar un pedido: si no hay celulares suscritos no hace
// nada, y si algo falla se anota en el log y el bot sigue.
// ============================================================================
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");
const ARCHIVO = path.join(DIR, "avisos.json");
const RECIENTE_MS = 10 * 60 * 1000; // una escritura vieja (guías, reparaciones) no avisa pedidos de ayer
const REPETIDO_MS = 30 * 60 * 1000; // el mismo comprobante reenviado: un solo aviso
let ESPERA_MS = 4000; // el pedido se corrige en los segundos siguientes a guardarse

const b64 = (b) => Buffer.from(b).toString("base64url");
const de64 = (s) => Buffer.from(String(s || ""), "base64url");
const cop = (n) => "$" + String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

let E = null;
function guardar() {
  try {
    fs.writeFileSync(`${ARCHIVO}.tmp`, JSON.stringify(E), { mode: 0o600 });
    fs.renameSync(`${ARCHIVO}.tmp`, ARCHIVO);
  } catch (e) {
    console.warn(`⚠️ Avisos: no se pudo guardar (${e.message})`);
  }
}

function estado() {
  if (E) return E;
  try {
    E = JSON.parse(fs.readFileSync(ARCHIVO, "utf8"));
  } catch {
    E = null;
  }
  if (!E || !E.vapid) {
    const { privateKey } = crypto.generateKeyPairSync("ec", { namedCurve: "prime256v1" });
    const jwk = privateKey.export({ format: "jwk" });
    E = { vapid: { jwk, publica: b64(Buffer.concat([Buffer.from([4]), de64(jwk.x), de64(jwk.y)])) }, subs: [], dichos: [] };
    fs.mkdirSync(DIR, { recursive: true });
    guardar();
  }
  if (!Array.isArray(E.subs)) E.subs = [];
  if (!Array.isArray(E.dichos)) E.dichos = [];
  return E;
}

/** ¿Hay algún celular suscrito? No crea el archivo si nadie ha activado nada. */
function hayCelulares() {
  return (E !== null || fs.existsSync(ARCHIVO)) && estado().subs.length > 0;
}

/** Cifra el aviso para un celular (aes128gcm). `fijo` es solo para probarlo contra el ejemplo del estándar. */
function cifrar(texto, { p256dh, auth }, fijo = {}) {
  const ua = de64(p256dh);
  const ecdh = crypto.createECDH("prime256v1");
  if (fijo.privada) ecdh.setPrivateKey(de64(fijo.privada));
  else ecdh.generateKeys();
  const as = ecdh.getPublicKey();
  const salt = fijo.salt ? de64(fijo.salt) : crypto.randomBytes(16);
  const hk = (sal, ikm, info, n) => Buffer.from(crypto.hkdfSync("sha256", ikm, sal, info, n));
  const ikm = hk(de64(auth), ecdh.computeSecret(ua), Buffer.concat([Buffer.from("WebPush: info\0"), ua, as]), 32);
  const cek = hk(salt, ikm, Buffer.from("Content-Encoding: aes128gcm\0"), 16);
  const nonce = hk(salt, ikm, Buffer.from("Content-Encoding: nonce\0"), 12);
  const c = crypto.createCipheriv("aes-128-gcm", cek, nonce);
  const cuerpo = Buffer.concat([c.update(Buffer.concat([Buffer.from(texto), Buffer.from([2])])), c.final(), c.getAuthTag()]);
  const rs = Buffer.alloc(4);
  rs.writeUInt32BE(4096);
  return Buffer.concat([salt, rs, Buffer.from([as.length]), as, cuerpo]);
}

/** Firma VAPID: le demuestra a Apple o Google que quien envía es este bot. */
function firma(endpoint) {
  const v = estado().vapid;
  const sub = process.env.RENDER_EXTERNAL_URL || "https://bikerpro-bot.onrender.com";
  const cab = b64(JSON.stringify({ typ: "JWT", alg: "ES256" }));
  const dat = b64(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub }));
  const s = crypto.sign("sha256", Buffer.from(`${cab}.${dat}`), {
    key: crypto.createPrivateKey({ key: v.jwk, format: "jwk" }),
    dsaEncoding: "ieee-p1363",
  });
  return `vapid t=${cab}.${dat}.${b64(s)}, k=${v.publica}`;
}

let enviarHttp = (url, op) => fetch(url, { ...op, signal: AbortSignal.timeout(10000) });

async function aUno(s, aviso) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await enviarHttp(s.endpoint, {
        method: "POST",
        headers: {
          Authorization: firma(s.endpoint),
          "Content-Encoding": "aes128gcm",
          "Content-Type": "application/octet-stream",
          TTL: "43200",
          Urgency: "high",
        },
        body: cifrar(JSON.stringify(aviso), s.keys),
      });
      // El celular quitó el permiso o borró la app: se deja de intentar.
      if (r.status === 404 || r.status === 410) {
        E.subs = E.subs.filter((x) => x.endpoint !== s.endpoint);
        guardar();
        return { ok: false, error: "ese celular ya no recibe avisos" };
      }
      if (r.ok) {
        delete s.error;
        return { ok: true };
      }
      s.error = `${r.status} ${String(await r.text().catch(() => "")).slice(0, 120)}`;
      if (r.status < 500 && r.status !== 429) break;
    } catch (e) {
      s.error = e.message;
    }
    if (i < 2) await new Promise((x) => setTimeout(x, 1500 * (i + 1)));
  }
  console.warn(`⚠️ Avisos: no salió uno al celular (${s.error})`);
  return { ok: false, error: s.error };
}

async function enviar(aviso) {
  if (!hayCelulares()) return [];
  return Promise.all(estado().subs.slice().map((s) => aUno(s, aviso)));
}

function suscribir(sub, equipo = "") {
  const k = (sub && sub.keys) || {};
  let u;
  try {
    u = new URL(sub.endpoint);
  } catch {
    return false;
  }
  if (u.protocol !== "https:" || de64(k.p256dh).length !== 65 || de64(k.auth).length !== 16) return false;
  const e = estado();
  e.subs = e.subs.filter((s) => s.endpoint !== sub.endpoint);
  e.subs.push({ endpoint: sub.endpoint, keys: { p256dh: k.p256dh, auth: k.auth }, equipo: String(equipo).slice(0, 40), at: Date.now() });
  e.subs = e.subs.slice(-10);
  guardar();
  return true;
}

function quitar(endpoint) {
  const e = estado();
  const antes = e.subs.length;
  e.subs = e.subs.filter((s) => s.endpoint !== endpoint);
  guardar();
  return e.subs.length !== antes;
}

// ============================================================================
// QUÉ SE AVISA
// ============================================================================

// Estos motivos dicen "falta un dato", no "quizá no es una venta": el pedido sí
// se hizo. Los demás (sin un sí claro, total que no cuadra, posible repetido…)
// avisan en amarillo.
const SOLO_FALTA_UN_DATO = new Set(["direccion_incompleta", "ciudad_sin_municipio", "sin_telefono", "sede_especifica_pedida"]);

/** El aviso que le toca a este pedido, o null. Los anticipados avisan cuando llega el pago, no antes. */
function avisoDePedido(o, ahora = Date.now()) {
  const store = require("./store");
  if (!o || !o.id || o.anulado || o.guia || o.cancelacion_pedida) return null;
  if (store.esPagoAnticipado(o) || o.comprobante_recibido === true) return null;
  const cuando = Math.max(Date.parse(o.fecha) || 0, Date.parse(o.confirmado_despues_el) || 0);
  if (ahora - cuando > RECIENTE_MS) return null;
  const revisar = store.motivosDeRevision(o).some((m) => !SOLO_FALTA_UN_DATO.has(m.clave));
  return {
    clave: `${o.id}|${revisar ? "revisar" : "ok"}`,
    titulo: revisar ? "🟡 Pedido por revisar" : "✅ Pedido contraentrega",
    texto: cop(o.total),
    ancla: "#pendientes",
    etiqueta: `pedido-${o.id}`,
  };
}

const enCamino = new Set();

function yaDicho(clave) {
  const d = estado().dichos;
  // Uno que ya se avisó en verde no vuelve a avisar en amarillo.
  return d.includes(clave) || d.includes(clave.replace(/\|revisar$/, "|ok"));
}
function anotarDicho(clave) {
  E.dichos = [...estado().dichos, clave].slice(-300);
  guardar();
}

/**
 * Lo llama store.js cada vez que se escribe la lista de pedidos, sin importar por
 * qué camino. Espera unos segundos y decide con el pedido como haya quedado.
 */
function pedidosEscritos(lista) {
  if (!Array.isArray(lista) || !hayCelulares()) return;
  for (const o of lista.slice(-40)) {
    const a = avisoDePedido(o);
    if (!a || enCamino.has(o.id) || yaDicho(a.clave)) continue;
    enCamino.add(o.id);
    const t = setTimeout(() => {
      enCamino.delete(o.id);
      try {
        const final = avisoDePedido(require("./store").todosLosPedidos().find((p) => p.id === o.id));
        if (!final || yaDicho(final.clave)) return;
        anotarDicho(final.clave);
        enviar(conEnlace(final)).catch(() => {});
      } catch (e) {
        console.warn(`⚠️ Avisos: ${e.message}`);
      }
    }, ESPERA_MS);
    if (t.unref) t.unref();
  }
}

/** Llegó un comprobante de pago anticipado (haya o no pedido guardado todavía). */
const pagos = new Map();
function pagoRecibido(phone, datos) {
  if (!hayCelulares()) return;
  const monto = Number((datos && datos.monto) || 0);
  const clave = `${phone}|${monto}`;
  const ahora = Date.now();
  if (ahora - (pagos.get(clave) || 0) < REPETIDO_MS) return;
  for (const [k, t] of pagos) if (ahora - t > REPETIDO_MS) pagos.delete(k);
  pagos.set(clave, ahora);
  enviar(
    conEnlace({
      // El bot lee la captura, no el banco: por eso dice "por verificar".
      titulo: "💸 Pago anticipado por verificar",
      texto: monto > 0 ? cop(monto) : "No se pudo leer el monto",
      chat: String(phone),
      etiqueta: `pago-${crypto.createHash("sha256").update(clave).digest("hex").slice(0, 10)}`,
    })
  ).catch(() => {});
}

// El aviso va cifrado de punta a punta, así que el enlace del panel puede ir adentro.
let TOKEN = "";
function conToken(token) {
  TOKEN = String(token || "");
}
function conEnlace({ titulo, texto, etiqueta, ancla = "", chat = "" }) {
  const t = encodeURIComponent(TOKEN);
  const url = chat ? `/chat?token=${t}&id=${encodeURIComponent(chat)}` : `/panel?token=${t}${ancla}`;
  return { titulo, texto, etiqueta, url };
}

function probar() {
  return enviar(conEnlace({ titulo: "✅ Pedido contraentrega", texto: "$99.900 (prueba)", etiqueta: "prueba" }));
}

module.exports = {
  cifrar, firma, suscribir, quitar, enviar, probar, conToken,
  avisoDePedido, pedidosEscritos, pagoRecibido, hayCelulares,
  llavePublica: () => estado().vapid.publica,
  _prueba: (http, espera) => {
    enviarHttp = http;
    ESPERA_MS = espera;
  },
};
