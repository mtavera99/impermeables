// Serie · DON RIGO · Cap. 3 — "La carta al Niño Dios" (24-dic). Mundo: el taller de noche con luces de Navidad.
// Recurso central: la carta escrita a mano que se va llenando, y el regalo (foto real del combo V10) con moño.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420", PAPEL = "#fbf6e8", TINTA = "#23305e";

function tallerNoche(t) { // pared del taller de noche, herramientas y luces de Navidad
  ctx.fillStyle = "#2a2438"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#3a3350"; ctx.fillRect(0, 0, W, 1500);
  ctx.fillStyle = "#5a4a3a"; rr(60, 560, 960, 420, 24); ctx.fill(); // tablero de herramientas
  for (let i = 0; i < 9; i++) { const x = 130 + i * 102; ctx.fillStyle = "#c9ced6"; rr(x - 8, 610, 16, 140 + (i % 3) * 40, 6); ctx.fill(); ctx.fillStyle = ["#e53935", "#ffd23f", "#2f5fb0"][i % 3]; rr(x - 14, 600, 28, 50, 8); ctx.fill(); }
  ctx.fillStyle = "#4a3b2c"; ctx.fillRect(0, 1500, W, H - 1500); // piso / mesa
  // guirnalda de luces que titilan
  ctx.strokeStyle = "#1d3a24"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-20, 420); for (let x = 0; x <= W + 40; x += 60) ctx.lineTo(x, 420 + Math.sin(x / 90) * 40); ctx.stroke();
  for (let i = 0; i < 19; i++) { const x = i * 60, y = 440 + Math.sin(x / 90) * 40, on = Math.sin(t * 5 + i * 1.7) > -0.2, col = ["#ff5a5f", "#ffd23f", "#3ee07a", "#5fb4ff"][i % 4];
    if (on) glow(x, y + 14, 46, col + "88"); ctx.fillStyle = on ? col : "#55505e"; ctx.beginPath(); ctx.ellipse(x, y + 16, 12, 18, 0, 0, Math.PI * 2); ctx.fill(); }
}
function carta(x, y, s, t, items, lt, sc) { // hoja de carta con líneas; items: [[texto, k, color]]
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.025);
  ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-404, -536, 820, 1090, 20); ctx.fill(); ctx.fillStyle = PAPEL; rr(-410, -550, 820, 1090, 20); ctx.fill();
  ctx.strokeStyle = "rgba(90,120,180,0.3)"; ctx.lineWidth = 3; for (let yy = -440; yy < 520; yy += 74) { ctx.beginPath(); ctx.moveTo(-370, yy); ctx.lineTo(370, yy); ctx.stroke(); }
  ctx.strokeStyle = "rgba(220,80,80,0.4)"; ctx.beginPath(); ctx.moveTo(-320, -550); ctx.lineTo(-320, 540); ctx.stroke();
  ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
  items.forEach(([txt, k, col, yy, size]) => { if (k <= 0) return; const n = Math.ceil(txt.length * clamp(k)); ctx.fillStyle = col || TINTA; ctx.font = `italic 800 ${size || 46}px ${FONT}`; ctx.fillText(txt.slice(0, n), -300, yy); });
  ctx.restore();
}
function lapiz(x, y, t, k) { if (k <= 0) return; ctx.save(); ctx.translate(x + Math.sin(t * 18) * 6, y + Math.cos(t * 14) * 3); ctx.rotate(-0.7);
  ctx.fillStyle = OUT; rr(-20, -200, 40, 220, 8); ctx.fill(); ctx.fillStyle = "#ffd23f"; rr(-14, -194, 28, 190, 6); ctx.fill(); ctx.fillStyle = "#f2c6a0"; ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(14, -4); ctx.lineTo(0, 40); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#333"; ctx.beginPath(); ctx.moveTo(-5, 26); ctx.lineTo(5, 26); ctx.lineTo(0, 40); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#ff8aa0"; rr(-14, -220, 28, 26, 6); ctx.fill(); ctx.restore(); }
function regalo(X, Y, w, k, t) { // foto real del combo V10 con moño de regalo
  if (k <= 0) return; const im = I("real_v10_combo.jpg"); if (!im || !im.naturalWidth) return; const h = im.naturalHeight * w / im.naturalWidth, e = backOut(Math.min(1, k));
  ctx.save(); ctx.translate(X, Y); ctx.scale(e, e); ctx.rotate(0.03 * Math.sin(t * 2));
  ctx.fillStyle = "rgba(0,0,0,0.4)"; rr(-w / 2 - 4, -h / 2 + 16, w + 24, h + 24, 34); ctx.fill(); ctx.fillStyle = "#fff"; rr(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 34); ctx.fill();
  ctx.save(); rr(-w / 2, -h / 2, w, h, 24); ctx.clip(); ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore();
  ctx.fillStyle = "#e53935"; ctx.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, 30); // cinta
  ctx.save(); ctx.translate(0, -h / 2 - 20); ctx.scale(w / 560, w / 560); [[-1], [1]].forEach(([sd]) => { ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(sd * 70, -20, 82, 52, sd * 0.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#e53935"; ctx.beginPath(); ctx.ellipse(sd * 70, -20, 72, 42, sd * 0.5, 0, Math.PI * 2); ctx.fill(); }); circ(0, 0, 34, OUT); circ(0, 0, 26, "#c62828"); ctx.restore();
  ctx.restore();
}
function badge(k) { capitulo("DON RIGO", 3, "La carta al Niño Dios", k); }

SH.c3_gancho = (t, lt, sc) => { // Don Rigo escribiendo en la mesa del taller; el Parce lo chismosea
  const kp = tk("plata.", sc, lt, -0.15, 0.35), z = lerp(1.08, 1.0, easeOut(clamp(lt / 1.5)));
  cam(z, 540, 1250, () => { tallerNoche(t);
    rigoPro(620, 2000, 0.82, t, { mood: "serio", armR: "sostiene", look: [-0.2, 0.6], objeto: (hL, hR) => lapiz(hR[0], hR[1], t, 1) });
    ctx.fillStyle = "#6b4a2e"; rr(120, 1560, 840, 70, 16); ctx.fill(); ctx.fillStyle = PAPEL; ctx.save(); ctx.translate(420, 1540); ctx.rotate(-0.08); rr(-150, -30, 300, 60, 6); ctx.fill(); ctx.restore();
    parcePro(200, 2010, 0.58, t, { mood: "guino", armR: "dedo", look: [0.6, 0], cubo: false }); });
  ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.03); ctx.fillStyle = "#1e2230"; rr(-440, -140, 880, 280, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 62px ${FONT}`; ctx.fillText("La carta de Don Rigo", 0, -48); ctx.fillStyle = "#ffd23f"; ctx.font = `900 72px ${FONT}`; ctx.fillText("AL NIÑO DIOS 🎄", 0, 48); ctx.restore();
  tag(540, 860, "❌💰 Y NO pidió plata", kp, { size: 52, bg: "#e53935", col: "#fff" });
  badge(tk("Dios…", sc, lt, 0.3, 0.5) * (1 - tk("plata.", sc, lt, 0, 0.3)));
};
SH.c3_carta = (t, lt, sc) => { // la carta en primer plano: se escriben el saludo y los deseos 1 y 2 (la cámara baja por la hoja)
  tallerNoche(t); ctx.fillStyle = "rgba(20,16,30,0.45)"; ctx.fillRect(0, 0, W, H);
  const k0 = clamp((lt - tt("Querido", sc, -0.1)) / 1.2), k1 = clamp((lt - tt("uno,", sc, -0.1)) / 3.4), k2 = clamp((lt - tt("Dos,", sc, -0.1)) / 3.2);
  const camY = lerp(1080, 1180, easeInOut(clamp((lt - tt("Dos,", sc, -0.3)) / 0.8)));
  cam(1.0, 540, camY, () => {
    carta(540, 1180, 1.05, t, [["Querido Niño Dios:", k0, TINTA, -420, 56],
      ["1. Que los muchachos dejen", k1, TINTA, -270], ["de bajar las lomas en", clamp(k1 * 1.6 - 0.6), TINTA, -196], ["NEUTRO. 🙄", clamp(k1 * 2 - 1), "#c62828", -122, 52],
      ["2. Que le echen aceite", k2, TINTA, 26], ["a esa cadena, que chilla", clamp(k2 * 1.6 - 0.6), TINTA, 100], ["desde la esquina. ⛓️", clamp(k2 * 2 - 1), "#c62828", 174]], lt, sc);
    const kx = k2 > 0 ? k2 : k1, py = k2 > 0 ? 1180 + 100 + (k2 > 0.6 ? 74 : 0) : 1180 - 196 + (k1 > 0.6 ? 74 : 0);
    lapiz(lerp(260, 800, (kx * 2.2) % 1), py, t, 1); });
  // golpecitos visuales: chillido de la cadena
  const kch = tk("chilla", sc, lt, -0.05, 0.3); if (kch > 0) { ctx.save(); ctx.translate(880, 1500); ctx.rotate(0.15); ctx.scale(backOut(kch), backOut(kch)); ctx.fillStyle = "#ffd23f"; ctx.font = `900 64px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("¡CHIII!", 0, 0); ctx.restore(); }
};
SH.c3_tres = (t, lt, sc) => { // el tercer deseo: redoble, la carta se ilumina y aparece el regalo (foto real del combo V10)
  tallerNoche(t); ctx.fillStyle = "rgba(10,8,20,0.6)"; ctx.fillRect(0, 0, W, H);
  const k3 = tk("tres…", sc, lt, -0.1, 0.4), ki = tk("intercomunicador,", sc, lt, -0.3, 0.5), ks = tk("señora", sc, lt, -0.2, 0.35);
  if (ki <= 0) { ctx.save(); ctx.translate(540, 700 + Math.sin(t * 30) * 4); ctx.scale(backOut(k3), backOut(k3)); ctx.fillStyle = "#ffd23f"; ctx.font = `900 220px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("3.", 0, 0); ctx.restore();
    rigoPro(540, 2000, 0.8, t, { mood: "guino", armR: "dedo", look: [0, -0.3] }); return; }
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + t * 0.4; ctx.strokeStyle = "rgba(255,210,63,0.18)"; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(540, 1000); ctx.lineTo(540 + Math.cos(a) * 900, 1000 + Math.sin(a) * 900); ctx.stroke(); }
  regalo(540, 1000, 560, ki, t);
  tag(540, 420, "🎁 Un INTERCOMUNICADOR", ki, { size: 56, bg: "#ffd23f" });
  tag(540, 1560, "🗣️ pa' no gritarle a mi señora", ks, { size: 48, bg: "#e53935", col: "#fff" });
  tag(540, 1660, "• REAL · Combo V10 BikerPro", ki, { size: 38, bg: "#fff" });
};
SH.c3_porque = (t, lt, sc) => { // el Parce pregunta; Don Rigo se pone bravo: ¡es un regalo!
  const kr = tk("¡Porque", sc, lt, -0.1, 0.3), z = kr > 0 ? 1.0 + 0.08 * easeOut(kr) : 1.0;
  cam(z, 540, 1300, () => { tallerNoche(t);
    parcePro(280, 2000, 0.7, t, { mood: kr > 0 ? "susto" : "feliz", armR: "senala", look: [0.6, 0], cubo: false, talk: kr > 0 ? 0 : undefined });
    rigoPro(780, 2000, 0.76, t, { mood: kr > 0 ? "bravo" : "serio", armL: kr > 0 ? "regana" : "jarra", armR: "jarra", look: [-0.6, 0] }); });
  tag(540, 760, "🤔 ¿Y por qué no se lo compra?", clamp(lt / 0.3) * (1 - kr), { size: 44, bg: "#fff" });
  tag(540, 760, "🎁 ¡Es un REGALO, mijo!", kr, { size: 52, bg: "#e53935", col: "#fff" });
};
SH.c3_cta = (t, lt, sc) => { // cierre: la indirecta, con guiño de Don Rigo y el regalo
  const k = clamp(lt / 0.4), ki = tk("indirecta.", sc, lt, -0.2, 0.35);
  tallerNoche(t); regalo(800, 1260, 300, 1, t);
  rigoPro(300, 2000, 0.74, t, { mood: "guino", armR: "pulgar", look: [0.5, 0] });
  ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -120, 880, 270, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -130, 880, 260, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.fillText("Mándeselo a quien le va a", 0, -52); ctx.fillText("dar el regalo… pa' que capte", 0, 4); ctx.fillStyle = "#e53935"; ctx.font = `900 62px ${FONT}`; ctx.fillText("LA INDIRECTA 😏", 0, 72); ctx.restore();
  if (ki > 0) { ctx.save(); ctx.translate(800, 1000); ctx.scale(backOut(ki), backOut(ki)); ctx.font = `120px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("😏", 0, 0); ctx.restore(); }
};
})();
