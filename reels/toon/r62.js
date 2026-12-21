// Reel 62 — "¿Buzo de algodón en carretera de madrugada?" (S7 del BANCO-GUIONES). Sin muñeco de la serie.
// Mundo propio: páramo al amanecer (frailejones, neblina, aliento que humea). Recurso central: flechas de viento que
// atraviesan la tela, un termómetro-cara que se congela, y el impermeable que hace rebotar el viento.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const BUZO = "#8a8f99", BUZOM = "#5d6470", OUT = "#1a1420";
function paramo(t, o = {}) { // cielo de madrugada, montañas, frailejones y neblina
  const dawn = o.dawn ?? 0.5, g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, mixC("#1b2340", "#6f8fc0", dawn)); g.addColorStop(0.7, mixC("#3a3f66", "#f2b98a", dawn)); g.addColorStop(1, mixC("#4b4f70", "#ffd9a8", dawn)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  glow(760, 1000, 420, `rgba(255,190,120,${0.5 * dawn})`);
  [[0.25, "#4a5a6e", 880], [0.5, "#3c4c5c", 960]].forEach(([p, col, y], j) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W + 40; x += 40) ctx.lineTo(x, y - 120 * Math.abs(Math.sin((x + (o.dist || 0) * p * 300 + j * 300) / 260)) - 60 * Math.sin(x / 90 + j)); ctx.lineTo(W, H); ctx.fill(); });
  ctx.fillStyle = "#5b6b45"; ctx.fillRect(0, 1080, W, H - 1080);
  for (let i = 0; i < 9; i++) { const x = ((i * 170 - (o.dist || 0) * 420) % (W + 200) + W + 200) % (W + 200) - 100, y = 1100 + (i % 3) * 40, s = 0.7 + (i % 3) * 0.2; // frailejones
    seg([x, y], [x, y - 110 * s], 26 * s, "#6b5a3e"); for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.35; ctx.save(); ctx.translate(x, y - 110 * s); ctx.rotate(a + Math.PI / 2); ctx.fillStyle = k % 2 ? "#b9c49a" : "#a3b083"; ctx.beginPath(); ctx.ellipse(0, -40 * s, 13 * s, 44 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    circ(x, y - 116 * s, 12 * s, "#e8d26a"); }
  if (o.road !== false) { ctx.fillStyle = "#3e434d"; ctx.fillRect(0, 1380, W, 260); ctx.fillStyle = "#e9e9e9"; ctx.fillRect(0, 1380, W, 8); ctx.fillRect(0, 1632, W, 8); for (let i = 0; i < 8; i++) { const x = ((i * 220 - (o.dist || 0) * 900) % (W + 220) + W + 220) % (W + 220) - 110; ctx.fillStyle = "#f2c230"; rr(x, 1500, 110, 16, 8); ctx.fill(); } ctx.fillStyle = "#363a43"; ctx.fillRect(0, 1640, W, H - 1640); }
  for (let i = 0; i < 4; i++) { const x = ((i * 420 + t * 40) % (W + 600)) - 300; ctx.fillStyle = "rgba(235,240,250,0.22)"; ctx.beginPath(); ctx.ellipse(x, 1150 + i * 60, 360, 60, 0, 0, Math.PI * 2); ctx.fill(); } // neblina
}
function aliento(x, y, t, k = 1) { for (let i = 0; i < 3; i++) { const p = (t * 0.9 + i / 3) % 1; circ(x + p * 90, y - p * 40, (14 + p * 40) * k, `rgba(255,255,255,${0.55 * (1 - p) * k})`); } }
function flecha(x, y, len, a, col, w = 16) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(len + w * 1.6, 0); ctx.lineTo(len - w * 0.6, -w * 1.5); ctx.lineTo(len - w * 0.6, w * 1.5); ctx.closePath(); ctx.fill(); ctx.restore(); }
function viento(t, y0, y1, k, o = {}) { // flechas de viento que cruzan de derecha a izquierda (contra el motero)
  for (let i = 0; i < 7; i++) { const p = ((t * 1.3 + i * 0.37) % 1), x = lerp(W + 100, o.stop ?? -200, p), y = lerp(y0, y1, (i * 0.618) % 1);
    if (o.stop != null && p > 0.92) { flecha(o.stop + 40, y, 80, -2.5 + (i % 3) * 0.5, `rgba(180,225,255,${0.8 * k})`, 10); continue; } // rebota
    ctx.save(); ctx.globalAlpha = 0.85 * k; flecha(x, y, -150, 0, "#b7e2ff", 12); ctx.restore(); }
}
function motero(x, y, s, t, o = {}) { // motero de lado en la moto, con buzo o impermeable
  motoSide(x, y, s, t, { suit: o.imp ? "#1d2026" : (o.mojado ? BUZOM : BUZO), stripe: o.imp ? ORANGE : "none" });
  if (!o.imp) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = "rgba(255,255,255,0.25)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-40, -300); ctx.quadraticCurveTo(-30, -250, -10, -230); ctx.stroke(); // cordón de la capucha
    ctx.fillStyle = o.mojado ? BUZOM : BUZO; ctx.beginPath(); ctx.ellipse(-60, -455, 46, 30, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } // capucha bajo el casco
  if (o.tiembla) { ctx.save(); ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x - 60 * s, y - 380 * s, (130 + i * 26) * s, -2.6 + Math.sin(t * 40) * 0.05, -1.9); ctx.stroke(); } ctx.restore(); }
}

// 1 · gancho: buzo de algodón a las 4 a. m., tiritando en el páramo
SH.r62_gancho = (t, lt, sc) => {
  paramo(t, { dawn: 0.15, dist: t * 0.5 });
  const jit = Math.sin(t * 46) * 5; motero(560 + jit, 1720, 1.25, t, { tiembla: true }); aliento(770, 1020, t, 1.2);
  const k0 = clamp(lt / 0.25); ctx.save(); ctx.translate(540, 520); ctx.scale(lerp(1.15, 1, k0), lerp(1.15, 1, k0)); ctx.rotate(-0.03); // gancho escrito desde el cuadro 0
  ctx.fillStyle = "#1e2230"; rr(-440, -150, 880, 300, 50); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 66px ${FONT}`; ctx.fillText("¿Buzo de algodón", 0, -62); ctx.fillStyle = "#ffd23f"; ctx.font = `900 84px ${FONT}`; ctx.fillText("A LAS 4 A.M.?", 0, 40);
  ctx.fillStyle = "#9fd6ff"; ctx.font = `800 40px ${FONT}`; ctx.fillText("🏔️ páramo · carretera", 0, 112); ctx.restore();
  const kb = tk("algodón?", sc, lt, -0.5, 0.35); if (kb > 0) { tag(330, 880, "🧶 Buzo de algodón", kb, { size: 50, bg: "#fff" }); flecha(420, 940, 110, 1.1, "#fff", 10); }
  const kt = tk("tiritando.", sc, lt, -0.3, 0.35); tag(540, 1840, "🥶 Vas a llegar TIRITANDO", kt, { size: 56, bg: "#2f8fe0", col: "#fff" });
  if (lt < 0.25) { ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - lt / 0.25)})`; ctx.fillRect(0, 0, W, H); }
};
// 2 · el viento atraviesa el algodón: corte de la tela con flechas que pasan
SH.r62_tela = (t, lt, sc) => {
  ctx.fillStyle = "#1c2236"; ctx.fillRect(0, 0, W, H);
  const kz = easeOut(clamp(lt / 0.5)); ctx.save(); ctx.translate(540, 1000); ctx.scale(lerp(0.6, 1, kz), lerp(0.6, 1, kz));
  ctx.fillStyle = "#f1bf98"; rr(-470, 80, 940, 520, 40); ctx.fill(); // piel
  for (let i = 0; i < 18; i++) { const x = -420 + (i % 6) * 168, y = 200 + Math.floor(i / 6) * 150; circ(x + rnd(i) * 40, y + rnd(i + 4) * 30, 6 + Math.abs(Math.sin(t * 8 + i)) * 4, "#e0a07a"); } // piel de gallina
  for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) { const x = -440 + c * 80, y = -330 + r * 70; ctx.fillStyle = (r + c) % 2 ? "#9aa0aa" : "#868c97"; rr(x, y, 70, 56, 18); ctx.fill(); } // tejido de algodón con huecos
  ctx.restore();
  for (let i = 0; i < 6; i++) { const p = ((t * 1.1 + i / 6) % 1), x = lerp(-150, 1230, p), y = 500 + i * 130; ctx.save(); ctx.globalAlpha = 0.9; flecha(x, y + Math.sin(p * 8) * 20, 170, Math.PI * 0.32, "#b7e2ff", 14); ctx.restore(); } // el viento entra por los huecos hasta la piel
  tag(540, 480, "🌬️ El viento lo ATRAVIESA", tk("atraviesa", sc, lt, -0.2, 0.35), { size: 56, bg: "#fff" });
};
// 3 · llovizna: el buzo se empapa y no se seca
SH.r62_llovizna = (t, lt, sc) => {
  paramo(t, { dawn: 0.3, dist: t * 0.5 }); const kl = tk("llovizna,", sc, lt, -0.3, 0.6); rain(t, 0.5 * kl, 0.4);
  const km = tk("empapa", sc, lt, -0.2, 0.8); motero(560, 1720, 1.25, t, { mojado: km > 0.4, tiembla: km > 0.6 }); aliento(770, 1020, t, 0.8);
  if (km > 0) { ctx.fillStyle = `rgba(120,180,255,${0.8 * km})`; for (let i = 0; i < 6; i++) { const p = (t * 1.6 + i / 6) % 1; ctx.beginPath(); ctx.ellipse(440 + i * 40, 1220 + p * 220, 8, 15, 0, 0, Math.PI * 2); ctx.fill(); } }
  ctx.save(); ctx.translate(540, 640); const ks = tk("seca.", sc, lt, -0.4, 0.4); if (ks > 0) { ctx.scale(backOut(ks), backOut(ks)); ctx.fillStyle = "#fff"; rr(-330, -120, 660, 240, 40); ctx.fill();
    ctx.fillStyle = "#1e2230"; ctx.font = `900 56px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Algodón mojado =", 0, -36); ctx.fillStyle = "#2f8fe0"; ctx.fillText("NO SE SECA 💧", 0, 40); } ctx.restore();
};
// 4 · giro: lo peor no es el frío, es el viento → manos tiesas, freno tarde
SH.r62_giro = (t, lt, sc) => {
  const kg = clamp(lt / 0.3); ctx.fillStyle = "#11141d"; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = kg; ctx.fillStyle = "#ffd23f"; ctx.font = `900 84px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("PERO ESPERA…", 540, 520 + Math.sin(t * 30) * 3 * (1 - kg)); ctx.restore();
  const kv = tk("viento", sc, lt, -0.2, 0.4); // mano congelada en el manubrio
  ctx.save(); ctx.translate(250, 1150); ctx.scale(1.35, 1.35); ctx.fillStyle = "#2b2f38"; rr(-500, -40, 1000, 80, 40); ctx.fill(); ctx.fillStyle = "#16181d"; rr(150, -50, 300, 100, 40); ctx.fill(); // manubrio y puño
    const lev = tk("frenas", sc, lt, -0.1, 0.9), ang = -0.35 + 0.3 * easeIn(lev); ctx.save(); ctx.translate(140, -40); ctx.rotate(ang); ctx.fillStyle = "#9aa1ad"; rr(0, -16, 360, 32, 16); ctx.fill(); ctx.restore(); // palanca que baja lenta
    const hc = mixC("#f1bf98", "#bcd8f5", kv); ctx.fillStyle = hc; rr(120, -110, 330, 150, 60); ctx.fill(); for (let i = 0; i < 4; i++) { ctx.fillStyle = mixC("#e0a07a", "#9fc2e8", kv); rr(150 + i * 72, 10, 62, 120, 30); ctx.fill(); }
    if (kv > 0) for (let i = 0; i < 9; i++) { ctx.save(); ctx.translate(140 + rnd(i) * 320, -110 + rnd(i + 2) * 240); ctx.rotate(rnd(i + 5) * 3); ctx.strokeStyle = `rgba(230,245,255,${kv})`; ctx.lineWidth = 4; for (let k = 0; k < 3; k++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
  viento(t, 900, 1450, kv);
  tag(540, 760, "🥶 Manos tiesas", tk("tiesas", sc, lt, -0.2, 0.35), { size: 54, bg: "#bfe3ff" });
  tag(540, 1560, "⚠️ …y FRENAS MÁS TARDE", tk("frenas", sc, lt, -0.1, 0.35), { size: 54, bg: "#e53935", col: "#fff" });
};
// 5 · el truco: impermeable por encima de la chaqueta; el viento rebota. Luego tarjeta para el clip REAL (se monta en post)
window.R62_REAL = { x: 250, y: 520, w: 580, h: 1030 };
SH.r62_truco = (t, lt, sc) => {
  const ki = easeInOut(tk("encima", sc, lt, -0.2, 0.7)), kc = 0;
  paramo(t, { dawn: 0.75, dist: t * 0.5 }); motero(560, 1720, 1.25, t, { imp: ki > 0.5 }); aliento(770, 1020, t, 0.6 * (1 - ki));
  if (ki > 0 && ki < 1) for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + t * 5; circ(520 + Math.cos(a) * 360, 1150 + Math.sin(a) * 210, 10, "#ffd23f"); }
  viento(t, 900, 1300, 1, ki > 0.5 ? { stop: 760 } : {});
  tag(540, 640, "🧅 Vístete por CAPAS", tk("capas,", sc, lt, -0.2, 0.35), { size: 52, bg: "#ffd23f" });
  tag(540, 760, "🛡️ Encima, algo que CORTE EL VIENTO", tk("encima", sc, lt, -0.2, 0.35), { size: 44, bg: "#2fbf71", col: "#fff" });
  tag(540, 880, "🧤 Y guantes", tk("guantes.", sc, lt, -0.2, 0.35), { size: 50, bg: "#fff" });
  if (kc > 0) { // la cámara entra a una tarjeta: el clip real del impermeable BikerPro (se monta en post dentro de R62_REAL)
    const R = R62_REAL, e = easeOut(kc); ctx.fillStyle = `rgba(14,16,24,${0.75 * e})`; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(R.x + R.w / 2, R.y + R.h / 2); ctx.scale(lerp(0.3, 1, e), lerp(0.3, 1, e)); ctx.rotate((1 - e) * -0.2);
    ctx.fillStyle = OUT; rr(-R.w / 2 - 22, -R.h / 2 - 22, R.w + 44, R.h + 44, 44); ctx.fill(); ctx.fillStyle = "#fff"; rr(-R.w / 2 - 12, -R.h / 2 - 12, R.w + 24, R.h + 24, 36); ctx.fill(); ctx.fillStyle = "#11141d"; rr(-R.w / 2, -R.h / 2, R.w, R.h, 26); ctx.fill(); ctx.restore();
    tag(540, R.y - 50, "• ASÍ SE VE DE VERDAD", e, { size: 42, bg: "#e53935", col: "#fff" }); }
};
// 6 · CTA: mándaselo al que va a viajar
SH.r62_cta = (t, lt, sc) => {
  paramo(t, { dawn: 1, dist: t * 0.5 }); motero(560, 1720, 1.25, t, { imp: true });
  const k = clamp(lt / 0.4); ctx.fillStyle = `rgba(20,24,40,${0.55 * k})`; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(540, 820); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "#fff"; rr(-420, -200, 840, 400, 50); ctx.fill();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 58px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Mándaselo al que", 0, -90); ctx.fillStyle = "#e53935"; ctx.fillText("VA A VIAJAR", 0, -10); ctx.fillStyle = "#1e2230"; ctx.fillText("este diciembre 🏍️", 0, 70);
  ctx.save(); ctx.translate(300, 150 + Math.sin(t * 6) * 8); ctx.rotate(-0.3); ctx.fillStyle = "#2f8fe0"; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, -40); ctx.lineTo(10, 50); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.restore();
};
})();
