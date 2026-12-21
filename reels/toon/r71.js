// Reel 71 — "¿Frenas encima del policía acostado?" Sin muñeco de la serie, no vende.
// Mundo propio: calle de barrio con el resalto amarillo y negro. Recursos: la barra de la suspensión en rayos X que se hunde,
// el golpe que sube a las muñecas y la espalda, una vista desde ARRIBA del resalto (la llanta que se resbala por el borde)
// y los 3 pasos (frena antes · suelta · derecho).
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420", GY = 1560; // piso de la calle

function barrio(t, o = {}) { // calle de barrio de lado: casas de colores, andén, calle
  const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, "#8fd0ff"); g.addColorStop(1, "#e6f5ff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const off = (o.off || 0) % 1400;
  for (let i = -1; i < 6; i++) { const x = i * 280 - off * 0.5, cols = ["#f4a259", "#5fb4ff", "#f7d35c", "#e76f51", "#8ac926", "#c77dff"], c = cols[((i % 6) + 6) % 6], h = 380 + (i % 3) * 70;
    ctx.fillStyle = OUT; rr(x - 6, 1240 - h - 6, 272, h + 12, 10); ctx.fill(); ctx.fillStyle = c; rr(x, 1240 - h, 260, h, 8); ctx.fill();
    ctx.fillStyle = "#b5482f"; ctx.beginPath(); ctx.moveTo(x - 20, 1240 - h); ctx.lineTo(x + 130, 1240 - h - 90); ctx.lineTo(x + 280, 1240 - h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff6d8"; rr(x + 40, 1240 - h + 70, 70, 80, 8); ctx.fill(); rr(x + 150, 1240 - h + 70, 70, 80, 8); ctx.fill(); ctx.fillStyle = "#6b4a2e"; rr(x + 100, 1100, 70, 140, 8); ctx.fill(); }
  ctx.fillStyle = "#c9ced6"; ctx.fillRect(0, 1240, W, 70); ctx.fillStyle = "#9aa1ad"; ctx.fillRect(0, 1300, W, 12); // andén
  ctx.fillStyle = "#4a4f5a"; ctx.fillRect(0, 1312, W, H - 1312); ctx.fillStyle = "#3c4049"; ctx.fillRect(0, GY + 10, W, H - GY);
}
function resalto(x, y, s = 1) { // policía acostado de lado: joroba con franjas amarillas y negras
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const forma = () => { ctx.beginPath(); ctx.moveTo(-170, 0); ctx.quadraticCurveTo(0, -110, 170, 0); ctx.closePath(); };
  forma(); ctx.fillStyle = "#ffd23f"; ctx.fill(); ctx.save(); forma(); ctx.clip(); ctx.fillStyle = OUT; for (let i = -4; i < 5; i++) { ctx.beginPath(); ctx.moveTo(i * 70, 0); ctx.lineTo(i * 70 + 35, 0); ctx.lineTo(i * 70 + 85, -120); ctx.lineTo(i * 70 + 50, -120); ctx.closePath(); ctx.fill(); } ctx.restore();
  forma(); ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
}
// moto de lado con cabeceo (pitch>0 = se clava de nariz al frenar), salto vertical y luz de freno
function motoPitch(x, gy, s, t, o = {}) {
  ctx.save(); ctx.translate(x - 170 * s, gy - 95 * s + (o.salto || 0)); ctx.rotate(o.pitch || 0); ctx.translate(-(x - 170 * s), -(gy - 95 * s));
  motoSide(x, gy, s, t, {});
  if (o.freno) { glow(x - 296 * s, gy - 252 * s, 110 * o.freno, "rgba(255,40,40,0.7)"); circ(x - 296 * s, gy - 252 * s, 14 * s, "#ff1f1f"); }
  ctx.restore();
}
function rayos(x, y, k, col = "255,60,60") { if (k <= 0) return; const p = (performance.now() / 1000) % 1; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r0 = 30 + 20 * k, r1 = r0 + 70 * k;
  ctx.strokeStyle = `rgba(${col},${0.9 * k})`; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); }
  glow(x, y, 110 * k, `rgba(${col},0.55)`); circ(x, y, 22 * k, `rgb(${col})`); }
function titulo(l1, l2, k, y = 520) { if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "#1e2230"; rr(-440, -150, 880, 300, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff"; ctx.font = `900 60px ${FONT}`; ctx.fillText(l1, 0, -52); ctx.fillStyle = "#ffd23f"; ctx.font = `900 72px ${FONT}`; ctx.fillText(l2, 0, 46); ctx.restore(); }

// 1 · gancho: la moto frena encima del resalto y se da el totazo
SH.r71_gancho = (t, lt, sc) => {
  const kt = tk("totazo.", sc, lt, -0.35, 0.25), av = easeOut(clamp(lt / 1.7)), x = lerp(120, 470, av);
  const sh = kt > 0 && kt < 1 ? Math.sin(lt * 70) * 18 * (1 - kt) : 0, salto = kt > 0 ? -Math.sin(Math.min(1, kt) * Math.PI) * 70 : 0;
  ctx.save(); ctx.translate(sh, sh * 0.5);
  cam(lerp(1.0, 1.12, kt), 600, 1300, () => { barrio(t, { off: av * 300 }); resalto(700, GY, 1); motoPitch(x, GY, 0.95, t, { pitch: lt > 0.8 ? 0.06 : 0, freno: lt > 0.8 ? 1 : 0, salto }); });
  ctx.restore();
  titulo("¿Frenas ENCIMA del", "POLICÍA ACOSTADO?", clamp(lt / 0.2));
  stamp(540, 960, "¡TOTAZO!", "", kt);
};
// 2 · el peso se va pa' delante y la barra de adelante se hunde (rayos X)
SH.r71_peso = (t, lt, sc) => {
  ctx.fillStyle = "#10244a"; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = "rgba(120,180,255,0.14)"; ctx.lineWidth = 2; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const kp = tk("peso", sc, lt, -0.2, 0.6), kh = tk("hunde.", sc, lt, -0.5, 0.6), c = easeInOut(kh);
  // flecha de peso que viaja de atrás pa' delante
  const ax = lerp(200, 760, easeInOut(kp)); if (kp > 0) { ctx.fillStyle = "#ffd23f"; ctx.beginPath(); ctx.moveTo(ax - 120, 600); ctx.lineTo(ax + 40, 600); ctx.lineTo(ax + 40, 560); ctx.lineTo(ax + 120, 640); ctx.lineTo(ax + 40, 720); ctx.lineTo(ax + 40, 680); ctx.lineTo(ax - 120, 680); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `900 42px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("PESO", ax - 30, 640); }
  // rueda y barra con resorte
  const wy = 1520, top = lerp(760, 940, c); circ(540, wy, 250, "#1f2229"); circ(540, wy, 180, "#3a4152"); circ(540, wy, 40, "#9aa1ad");
  ctx.strokeStyle = "#9fd6ff"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(540, wy, 250, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "rgba(159,214,255,0.25)"; rr(480, top - 60, 120, wy - top + 60, 30); ctx.fill(); ctx.strokeStyle = "#9fd6ff"; ctx.lineWidth = 8; rr(480, top - 60, 120, wy - top + 60, 30); ctx.stroke();
  ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 12; ctx.beginPath(); const n = 9, L = wy - 80 - top; for (let i = 0; i <= n * 2; i++) { const y = top + (i / (n * 2)) * L, x = 540 + (i % 2 ? 44 : -44); i ? ctx.lineTo(x, y) : ctx.moveTo(540, y); } ctx.stroke();
  ctx.fillStyle = "#c9ced6"; rr(420, top - 140, 240, 90, 20); ctx.fill(); // tijera / manubrio
  tag(540, 450, "🔍 La suspensión de adelante", clamp(lt / 0.3), { size: 48, bg: "#fff" });
  tag(820, 1100, "⬇️ SE HUNDE", kh, { size: 56, bg: "#e53935", col: "#fff" });
  if (c > 0.1) { ctx.strokeStyle = "#e53935"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(700, 760); ctx.lineTo(700, top); ctx.stroke(); }
};
// 3 · llega hundida al resalto: el golpe sube a las muñecas y a la espalda
SH.r71_golpe = (t, lt, sc) => {
  const kg = tk("golpe", sc, lt, -0.15, 0.3), km = tk("muñecas", sc, lt, -0.15, 0.35), ke = tk("espalda.", sc, lt, -0.15, 0.35), x = 470, s = 1.15;
  const salto = kg > 0 ? -Math.abs(Math.sin(lt * 9)) * 26 * (1 - clamp((lt - tt("golpe", sc)) / 2)) : 0;
  cam(lerp(1.05, 1.35, easeInOut(clamp(lt / 3))), 520, 1200, () => { barrio(t, { off: 300 }); resalto(x + 175 * s, GY, 1); motoPitch(x, GY, s, t, { pitch: 0.05, freno: 1, salto });
    rayos(x + 102 * s, GY - 372 * s + salto, km); rayos(x - 60 * s, GY - 340 * s + salto, ke); });
  tag(540, 560, "🚫 Ya no le queda pa' dónde bajar", clamp(lt / 0.3), { size: 44, bg: "#fff" });
  tag(330, 760, "💥 Muñecas", km, { size: 52, bg: "#e53935", col: "#fff" });
  tag(760, 760, "💥 Espalda", ke, { size: 52, bg: "#e53935", col: "#fff" });
};
// 4 · giro: VISTA DESDE ARRIBA — pasarlo torcido y la llanta se resbala por el borde
function motoArriba(x, y, ang, s, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.25)"; rr(-60, -240, 140, 500, 60); ctx.fill();
  ctx.fillStyle = "#1f2229"; rr(-28, -260, 56, 130, 26); ctx.fill(); rr(-28, 130, 56, 130, 26); ctx.fill(); // llantas
  ctx.fillStyle = "#e53935"; rr(-55, -150, 110, 290, 50); ctx.fill(); ctx.fillStyle = "#23262d"; rr(-40, 20, 80, 120, 30); ctx.fill();
  ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 16; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-120, -150); ctx.lineTo(120, -150); ctx.stroke();
  circ(0, -10, 64, "#16181d"); ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.beginPath(); ctx.ellipse(-20, -30, 24, 12, -0.5, 0, Math.PI * 2); ctx.fill(); [-1, 1].forEach((d) => circ(d * 80, -60, 30, "#1e2230")); ctx.restore(); }
SH.r71_torcido = (t, lt, sc) => {
  ctx.fillStyle = "#4a4f5a"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#c9ced6"; ctx.fillRect(0, 0, 90, H); ctx.fillRect(W - 90, 0, 90, H);
  for (let y = -200; y < H; y += 260) { ctx.fillStyle = "#f2c230"; rr(530, y + ((t * 300) % 260), 20, 130, 10); ctx.fill(); }
  // el resalto visto desde arriba: franja ancha con rayas
  ctx.save(); ctx.translate(0, 980); ctx.fillStyle = "#ffd23f"; ctx.fillRect(90, -60, W - 180, 120); ctx.fillStyle = OUT; for (let x = 90; x < W - 90; x += 80) ctx.fillRect(x, -60, 40, 120); ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.strokeRect(90, -60, W - 180, 120); ctx.restore();
  const kr = tk("resbalar", sc, lt, -0.3, 0.6), av = clamp(lt / 2.2), y = lerp(1700, 1080, easeOut(av)), slide = easeOut(kr) * 160, ang = -0.55 + kr * 0.35;
  if (kr > 0) { ctx.strokeStyle = "rgba(20,20,20,0.6)"; ctx.lineWidth = 22; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(460, 1010); ctx.lineTo(460 + slide, 990); ctx.stroke(); }
  motoArriba(500 + slide, y, ang, 1.1, t);
  ctx.save(); ctx.translate(540, 480); ctx.rotate(-0.04); const k0 = clamp(lt / 0.25); ctx.scale(backOut(k0), backOut(k0)); ctx.fillStyle = "#e53935"; rr(-300, -70, 600, 140, 30); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 72px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Y LO PEOR…", 0, 4); ctx.restore();
  tag(540, 640, "↗️ Pasarlo TORCIDO", tk("torcido,", sc, lt, -0.2, 0.35), { size: 52, bg: "#fff" });
  tag(540, 1420, "⚠️ La llanta se resbala por el borde", kr, { size: 44, bg: "#ffd23f" });
};
// 5 · el truco: 3 pasos con la moto pasando el resalto
SH.r71_truco = (t, lt, sc) => {
  const k1 = tk("antes,", sc, lt, -0.2, 0.35), k2 = tk("suelta", sc, lt, -0.1, 0.35), k3 = tk("derecho.", sc, lt, -0.2, 0.35), ks = tk("suspensión", sc, lt, -0.2, 0.35);
  const fase = k3 > 0 ? 2 : k2 > 0 ? 1 : 0, tr = (k) => easeInOut(clamp(k));
  const x = lerp(lerp(lerp(110, 260, tr(lt / 1)), 360, tr(k2 * 2)), 760, tr(k3 * 0.6 + ks * 0.4)), sobre = x > 380 && x < 700;
  const salto = sobre ? -Math.sin(((x - 380) / 320) * Math.PI) * 34 : 0;
  barrio(t, { off: 600 + x * 0.3 }); resalto(560, GY, 1);
  motoPitch(x, GY, 0.82, t, { pitch: fase === 0 ? 0.06 : -0.02, freno: fase === 0 ? 1 : 0, salto });
  if (sobre || ks > 0) { ctx.strokeStyle = "rgba(47,191,113,0.9)"; ctx.lineWidth = 10; ctx.setLineDash([22, 16]); ctx.beginPath(); ctx.moveTo(140, GY - 420); ctx.quadraticCurveTo(560, GY - 520, 980, GY - 420); ctx.stroke(); ctx.setLineDash([]); }
  const chip = (y, txt, k, on) => tag(540, y, txt, k, { size: 50, bg: on ? "#2fbf71" : "#fff", col: on ? "#fff" : "#1e2230" });
  tag(540, 440, "✅ EL TRUCO", clamp(lt / 0.3), { size: 60, bg: "#ffd23f" });
  chip(570, "1️⃣ Frena ANTES", k1, fase === 0); chip(690, "2️⃣ SUELTA el freno", k2, fase === 1); chip(810, "3️⃣ Pásalo DERECHO", k3, fase === 2);
  tag(540, 1740, "🛞 La suspensión trabaja por ti", ks, { size: 44, bg: "#1e2230", col: "#fff" });
};
// 6 · CTA
SH.r71_cta = (t, lt, sc) => {
  const k = clamp(lt / 0.4); barrio(t, { off: 900 }); resalto(560, GY, 1); motoPitch(300 + lt * 120, GY, 0.7, t, {});
  ctx.fillStyle = `rgba(20,24,40,${0.5 * k})`; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(540, 820); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "#fff"; rr(-430, -200, 860, 400, 50); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 52px ${FONT}`; ctx.fillText("Mándaselo al que", 0, -100); ctx.fillText("siempre se come el", 0, -20); ctx.fillStyle = "#e53935"; ctx.font = `900 64px ${FONT}`; ctx.fillText("POLICÍA ACOSTADO 💥", 0, 80); ctx.restore();
};
})();
