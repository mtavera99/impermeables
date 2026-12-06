// ============================================================================
// 📲 QR DE PAGO BRE-B (6-dic)
//
// Pedido del dueño: cuando el cliente elige pago anticipado y el bot le manda
// los datos, que también le llegue el QR para pagar fácil desde la app del banco.
//
// ⚠️ El QR NO va en el repo (es público): se sube al disco de Render con
// POST /pago/qr?token=… y se sirve en GET /pago-qr.png para que WhatsApp lo
// descargue. Si no está subido, no se manda nada y todo sigue como antes.
// ============================================================================
const fs = require("fs");
const path = require("path");

const DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");
const ARCHIVO = path.join(DIR, "pago-qr.png");

function existe() {
  try {
    return fs.statSync(ARCHIVO).size > 0;
  } catch {
    return false;
  }
}

function guardar(buffer) {
  fs.mkdirSync(DIR, { recursive: true });
  fs.writeFileSync(ARCHIVO, buffer);
}

function urlPublica(env = process.env) {
  const base = String(env.PUBLIC_URL || env.RENDER_EXTERNAL_URL || "").replace(/\/$/, "");
  return base ? `${base}/pago-qr.png` : "";
}

/** ¿Este mensaje del bot le está dando al cliente los datos para pagar? */
function traeDatosDePago(texto, digitos) {
  const t = String(texto || "");
  if (/datos para el pago anticipado/i.test(t)) return true;
  const soloDig = t.replace(/\D/g, "");
  for (const d of digitos || []) if (d && d.length >= 6 && soloDig.includes(d)) return true;
  return false;
}

const CAPTION =
  "📲 También puedes pagar escaneando este QR desde la app de tu banco (Bre-B). " +
  "Cuando pagues, mándame la captura del comprobante por acá 🙌";

module.exports = { ARCHIVO, existe, guardar, urlPublica, traeDatosDePago, CAPTION };
