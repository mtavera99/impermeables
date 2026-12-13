/**
 * Página puente TikTok → WhatsApp.   node test-tiktok-puente.js
 */
const fs = require("fs");
const path = require("path");
const DIR = path.join(__dirname, "data-prueba-tt-puente");
fs.rmSync(DIR, { recursive: true, force: true });
process.env.DATA_DIR = DIR;
const p = require("./src/tiktok-puente");
const tiktokAds = require("./src/tiktok-ads");
let ok = 0, mal = 0;
const chequear = (n, c, d) => { if (c) { console.log(`✅ ${n}`); ok++; } else { console.log(`🔴 ${n}${d ? `\n     ${d}` : ""}`); mal++; } };

chequear("código válido", p.normalizarCodigo("tt-v10e") === "TT-V10E");
chequear("código inválido", p.normalizarCodigo("<script>") === null && p.normalizarCodigo("V10") === null);
const t = p.textoPara("TT-V10E");
chequear("texto lleva el código", /\[TT-V10E\]$/.test(t), t);
const det = tiktokAds.detectar(t);
chequear("el bot detecta el código del texto", det && det.codigo === "TT-V10E" && det.producto === "V10", JSON.stringify(det));
chequear("Q58 lleva texto de Q58", /Q58/.test(p.textoPara("TT-Q58C")));
const e = p.enlaces("TT-V10E");
chequear("intent sin package y con respaldo wa.me", /^intent:\/\/send\?phone=\d+&text=/.test(e.intent) && !/package=/.test(e.intent) && /browser_fallback_url=https%3A%2F%2Fwa\.me/.test(e.intent));
chequear("página Android usa intent", p.pagina("TT-V10E", "Mozilla/5.0 (Linux; Android 14)").includes("intent://"));
chequear("página iPhone usa whatsapp://", p.pagina("TT-V10E", "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)").includes("whatsapp://send"));
p.registrarClic("TT-V10E", { ua: "Android", ttclid: "x" });
p.registrarClic("TT-V10E", { ua: "iPhone" });
const c = Object.values(p.clics())[0]["TT-V10E"];
chequear("cuenta clics por anuncio", c.clics === 2 && c.android === 1 && c.iphone === 1 && c.conTtclid === 1, JSON.stringify(c));
// --- Puente v2 (12-dic): botón sin salto automático + visita + embudo ---
const html = p.pagina("TT-V10D", "Mozilla/5.0 (Linux; Android 14)", "K3F9Q");
chequear("v2: sin salto automático", !/setTimeout\(function\(\)\{location/.test(html) && !/location\.href\s*=/.test(html));
chequear("v2: botón grande de WhatsApp", /Escríbenos por WhatsApp/.test(html));
chequear("v2: tocar cualquier parte de la página abre WhatsApp", /body\.addEventListener\("click"[\s\S]*getElementById\("ir"\)\.click\(\)/.test(html));
chequear("v2: el texto lleva la visita", html.includes(encodeURIComponent("[TT-V10D-K3F9Q]")));
chequear("v2: sin TIKTOK_PIXEL_ID no carga píxel", !/analytics\.tiktok\.com/.test(html));
process.env.TIKTOK_PIXEL_ID = "CABCDEFGHIJ1234567";
chequear("v2: con TIKTOK_PIXEL_ID carga píxel", /analytics\.tiktok\.com/.test(p.pagina("TT-V10D", "", "K3F9Q")) && /CABCDEFGHIJ1234567/.test(p.pagina("TT-V10D", "", "K3F9Q")));
delete process.env.TIKTOK_PIXEL_ID;
const tv = p.textoPara("TT-V10D", "k3f9q");
const dv = tiktokAds.detectar(tv);
chequear("v2: el bot lee código y visita", dv && dv.codigo === "TT-V10D" && dv.visita === "K3F9Q" && !/TT-/.test(dv.limpio), JSON.stringify(dv));
chequear("v2: código viejo sin visita sigue sirviendo", tiktokAds.detectar("hola [TT-V10A]").visita === null);
chequear("v2: visita inválida no entra al texto", /\[TT-V10D\]$/.test(p.textoPara("TT-V10D", "<x>")));
const id = p.registrarClic("TT-V10D", { ua: "Android", ttclid: "CLID123", ip: "1.2.3.4", url: "https://x/tt/TT-V10D?ttclid=CLID123" });
chequear("v2: el clic devuelve id de visita", /^[A-Z0-9]{5}$/.test(id), id);
const vis = p.buscarVisita(id);
chequear("v2: la visita guarda ttclid, ip y navegador", vis && vis.ttclid === "CLID123" && vis.ip === "1.2.3.4" && vis.c === "TT-V10D", JSON.stringify(vis));
chequear("v2: toque cuenta una vez", p.registrarToque(id) === true && p.registrarToque(id) === false);
const ch1 = p.registrarChat("TT-V10D", id);
const ch2 = p.registrarChat("TT-V10D", id);
chequear("v2: chat devuelve la visita y no se repite", ch1 && ch1.ttclid === "CLID123" && !ch1.repetido && ch2 && ch2.repetido === true);
p.registrarChat("TT-V10A", null);
const hoy = Object.values(p.clics()).slice(-1)[0];
chequear("v2: embudo clics→toques→chats", hoy["TT-V10D"].clics === 1 && hoy["TT-V10D"].toques === 1 && hoy["TT-V10D"].chats === 1 && hoy["TT-V10A"].chats === 1, JSON.stringify(hoy));

// --- Events API ---
const ev = require("./src/tiktok-eventos");
const cfg = { pixelId: "CPIX", token: "tok", testEventCode: "" };
chequear("eventos: inactivo sin variables", ev.estaActivo({}) === false && ev.estaActivo({ TIKTOK_PIXEL_ID: "a", TIKTOK_EVENTS_TOKEN: "b" }) === true);
const pl = ev.construirPayload("Contact", { eventId: "chat-" + id, visita: vis, telefono: "573001112233", codigo: "TT-V10D" }, cfg);
const d0 = pl && pl.data[0];
chequear("eventos: Contact con ttclid, ip, ua y teléfono en hash", d0 && d0.event === "Contact" && d0.user.ttclid === "CLID123" && d0.user.ip === "1.2.3.4" && /^[a-f0-9]{64}$/.test(d0.user.phone) && pl.event_source === "web" && pl.event_source_id === "CPIX", JSON.stringify(pl));
chequear("eventos: el teléfono no va en claro", !JSON.stringify(pl).includes("3001112233"));
chequear("eventos: hash = sha256('+573001112233')", ev.telefonoHash("3001112233") === require("crypto").createHash("sha256").update("+573001112233").digest("hex"));
const po = ev.construirPayload("PlaceAnOrder", { eventId: "pedido-1", visita: { ttclid: "Z" }, valor: 125000 }, cfg);
chequear("eventos: PlaceAnOrder con valor en COP", po.data[0].properties.value === 125000 && po.data[0].properties.currency === "COP");
chequear("eventos: sin ttclid ni teléfono no manda nada", ev.construirPayload("Contact", { eventId: "x" }, cfg) === null);

for (const k of Object.keys(tiktokAds.ANUNCIOS)) chequear(`${k} es código válido`, p.normalizarCodigo(k) === k);

fs.rmSync(DIR, { recursive: true, force: true });
console.log(`\n${ok} ok · ${mal} mal`);
process.exit(mal ? 1 : 0);
