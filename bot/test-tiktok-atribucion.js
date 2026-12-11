/**
 * Atribución de anuncios de TikTok (sin referral: va en el mensaje prellenado).
 *
 *   node test-tiktok-atribucion.js      (no necesita credenciales ni IA)
 */
const fs = require("fs");
const path = require("path");

const DIR = path.join(__dirname, "data-prueba-tiktok");
fs.rmSync(DIR, { recursive: true, force: true });
process.env.DATA_DIR = DIR;

const store = require("./src/store");
const catalogo = require("./src/catalogo");
const tiktokAds = require("./src/tiktok-ads");

let ok = 0;
let mal = 0;
function chequear(nombre, cond, detalle) {
  if (cond) {
    console.log(`✅ ${nombre}`);
    ok++;
  } else {
    console.log(`🔴 ${nombre}${detalle ? `\n     ${detalle}` : ""}`);
    mal++;
  }
}

// 1. Detección del código
const v10 = tiktokAds.detectar("Hola, vi el combo V10 en TikTok 🏍️ [TT-V10A]");
chequear("detecta TT-V10A", v10 && v10.codigo === "TT-V10A");
chequear("quita el código del texto", v10 && v10.limpio === "Hola, vi el combo V10 en TikTok 🏍️", v10 && v10.limpio);
chequear("minúsculas y espacios", (tiktokAds.detectar("hola [ tt-q58a ]") || {}).codigo === "TT-Q58A");
chequear("sin corchetes no cuenta", tiktokAds.detectar("vi TT-V10A en tiktok") === null);
chequear("mensaje normal no cuenta", tiktokAds.detectar("Hola, quiero información") === null);
const raro = tiktokAds.detectar("hola [TT-ZZ9]");
chequear("código desconocido se guarda igual como TikTok", raro && raro.titulo === "TikTok · TT-ZZ9" && raro.producto === null);

// 2. Producto del anuncio: con dos intercomunicadores el título tiene que decir CUÁL
const prodV10 = catalogo.productoDelAnuncio(tiktokAds.atribucion(v10));
const q58 = tiktokAds.detectar("Hola, vi el combo Q58 en TikTok [TT-Q58A]");
const prodQ58 = catalogo.productoDelAnuncio(tiktokAds.atribucion(q58));
chequear("TT-V10A -> producto V10", /v10/i.test(String(prodV10)), `salió ${prodV10}`);
chequear("TT-Q58A -> producto Q58", /q58/i.test(String(prodQ58)), `salió ${prodQ58}`);
for (const [codigo, f] of Object.entries(tiktokAds.ANUNCIOS)) {
  const p = catalogo.productoDelAnuncio(tiktokAds.atribucion({ codigo, titulo: f.titulo }));
  chequear(`${codigo} -> ${f.producto}`, new RegExp(f.producto, "i").test(String(p)), `salió ${p}`);
}

// 3. Se guarda en la conversación como la atribución de Meta
const tel = "573000000001";
store.guardarAtribucion(tel, tiktokAds.atribucion(v10));
const a = store.atribucionDe(tel);
chequear("atribución guardada", a && a.source_id === "tiktok:TT-V10A" && a.canal === "tiktok", JSON.stringify(a));

// 4. TikTok por descarte (WhatsApp nativo, sin código)
const nuevo = { messages: [], paused: false };
const e = (texto, extra = {}) => tiktokAds.esProbableTikTok({ texto, conv: nuevo, tieneReferral: false, env: {}, ...extra });
chequear("descarte: 'Hola' nuevo -> TikTok", e("Hola"));
chequear("descarte: 'Buenas, precio?' -> TikTok", e("Buenas, cuánto vale el combo?"));
chequear("descarte: prellenado Meta intercom -> no", !e("¡Hola! Quiero la promo de intercomunicadores!"));
chequear("descarte: prellenado Meta Q58 -> no", !e("¡Hola! Quiero la promo del Q58MAX"));
chequear("descarte: prellenado Meta info -> no", !e("¡Hola! Quiero más información."));
chequear("descarte: prellenado Meta radios -> no", !e("¡Hola! Quiero más información de la promo RADIOS!"));
chequear("descarte: prellenado Meta genérico -> no", !e("¡Hola! Me gustaría conseguir más información sobre esto."));
chequear("descarte: prellenado Meta con 'Enlace:' -> no", !e("Enlace:   ¡Hola! Quiero más información."));
chequear("descarte: posventa -> no", !e("Me llegó el impermeable pero llegó roto"));
chequear("descarte: pedido que hice -> no", !e("Por favor. Un pedido que hice no ha llegado"));
chequear("descarte: spam regalo -> no", !e("Presidente X: Regalo Navideño de $300.000 para ti"));
chequear("descarte: con referral -> no", !e("Hola", { tieneReferral: true }));
chequear("descarte: chat con historia -> no", !e("Hola", { conv: { messages: [{ role: "user" }] } }));
chequear("descarte: apagado con env -> no", !e("Hola", { env: { TIKTOK_DESCARTE: "0" } }));
chequear("descarte: no fija producto", catalogo.productoDelAnuncio(tiktokAds.atribucionDescarte()) == null);

const tel2 = "573000000002";
store.guardarAtribucion(tel2, tiktokAds.atribucionDescarte());
store.guardarAtribucion(tel2, { source_id: "120249619616140390", source_type: "ad", titulo: "Intercom" });
const conv2 = store.getConv(tel2);
chequear(
  "descarte: un anuncio real de Meta reemplaza la suposición",
  conv2.anuncio.source_id === "120249619616140390" && conv2.anuncioDescartado && conv2.anuncioDescartado.source_id === "tiktok:descarte",
  JSON.stringify(conv2)
);

fs.rmSync(DIR, { recursive: true, force: true });
console.log(`\n${ok} ok · ${mal} mal`);
process.exit(mal ? 1 : 0);
