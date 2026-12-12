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
for (const k of Object.keys(tiktokAds.ANUNCIOS)) chequear(`${k} es código válido`, p.normalizarCodigo(k) === k);

fs.rmSync(DIR, { recursive: true, force: true });
console.log(`\n${ok} ok · ${mal} mal`);
process.exit(mal ? 1 : 0);
