// Reel 57 — 0 a 400 km/h en 26 segundos. Mundo: semáforo de arrancada → ficha de la H2R con el compresor en rayos X → puente colgante de noche → carrera en pantalla partida → señal "solo pista" → podio de la audiencia.
// Recurso central: el contador de velocidad gigante y el cronómetro.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const KG = "#5fe03a", KGD = "#2f9a1a";
// la H2R de lado (dibujada, estilo caricatura): carenado verde/negro, compresor con brillo
function h2r(x, gy, s, t, o = {}) { const ang = (o.spin || 0); ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.ellipse(0, 4, 320, 20, 0, 0, Math.PI * 2); ctx.fill();
  if (o.blur) { ctx.strokeStyle = `rgba(95,224,58,${0.5 * o.blur})`; ctx.lineWidth = 8; for (let i = 0; i < 7; i++) seg([-340 - i * 40, -120 - i * 40], [-340 - i * 40 - 300 * o.blur, -120 - i * 40], 8, `rgba(95,224,58,${0.4 * o.blur})`); }
  wheel(-190, -95, 98, ang); wheel(200, -95, 98, ang); seg([200, -95], [140, -300], 18, "#c9ced6"); seg([-190, -95], [-40, -170], 26, "#2b2f38");
  ctx.fillStyle = "#14161c"; ctx.beginPath(); ctx.moveTo(-260, -230); ctx.lineTo(-60, -300); ctx.lineTo(120, -330); ctx.lineTo(260, -260); ctx.lineTo(220, -150); ctx.lineTo(-40, -130); ctx.lineTo(-200, -170); ctx.closePath(); ctx.fill();
  ctx.fillStyle = KG; ctx.beginPath(); ctx.moveTo(-40, -300); ctx.lineTo(140, -335); ctx.lineTo(270, -255); ctx.lineTo(160, -250); ctx.lineTo(60, -280); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#8f96a3"; circ(0, -190, 46, "#8f96a3"); if (o.boost) glow(0, -190, 110, `rgba(120,200,255,${0.7 * o.boost})`); ctx.save(); ctx.translate(0, -190); ctx.rotate(t * 30 * (o.boost || 0.2)); for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.fillStyle = "#c9ced6"; rr(4, -6, 36, 12, 4); ctx.fill(); } ctx.restore();
  ctx.fillStyle = "#23262d"; rr(-260, -275, 170, 34, 16); ctx.fill(); ctx.fillStyle = "#3a3f4a"; ctx.beginPath(); ctx.moveTo(150, -335); ctx.lineTo(230, -380); ctx.lineTo(260, -330); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#e53935"; rr(-300, -250, 40, 16, 6); ctx.fill(); if (o.rider !== false) { seg([-120, -300], [40, -360], 70, "#14161c"); circ(80, -400, 56, "#14161c"); ctx.fillStyle = KG; ctx.beginPath(); ctx.ellipse(100, -405, 34, 20, 0, -1.2, 1.2); ctx.fill(); seg([40, -360], [160, -320], 26, "#14161c"); }
  ctx.restore(); }
function bigSpeed(x, y, v, k, col = "#fff") { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); ctx.fillStyle = col; ctx.font = `900 200px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(Math.round(v), 0, 0); ctx.font = `800 50px ${FONT}`; ctx.fillText("km/h", 0, 120); ctx.restore(); }
function stopwatch(x, y, r, sec, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(backOut(k), backOut(k)); circ(0, 0, r, "#fff"); circ(0, -r - 14, 18, "#fff"); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, r - 16, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ((sec % 60) / 60)); ctx.stroke();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 ${r * 0.5}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(sec.toFixed(1) + "s", 0, 4); ctx.restore(); }
function strip(t, off, y0, h, col) { ctx.fillStyle = col; ctx.fillRect(0, y0, W, h); const o = (off % 200); for (let x = -200 - o; x < W + 200; x += 200) { ctx.fillStyle = "rgba(255,255,255,0.7)"; rr(x, y0 + h / 2 - 6, 100, 12, 6); ctx.fill(); } }

SH.salida = (t, lt, sc) => {
  ctx.fillStyle = "#0c0f18"; ctx.fillRect(0, 0, W, H); const go = 0.45, run = Math.max(0, lt - go), dur = Math.max(1, tt("segundos.", sc, 0) - go);
  strip(t, run * run * 900, 1350, 330, "#2b2f38"); for (let i = 0; i < 8; i++) { const x = ((i * 180 - run * run * 900 * 0.3) % (W + 200) + W + 200) % (W + 200) - 100; glow(x, 1200, 120, "rgba(255,200,120,0.35)"); seg([x, 1350], [x, 1180], 8, "#3a3f4a"); }
  const boost = clamp(run / 0.5), shake = run > 0 && run < 0.4 ? (0.4 - run) * 30 : 0; ctx.save(); ctx.translate(Math.sin(t * 70) * shake, 0); h2r(540, 1620, 1.1, t, { spin: run * run * 20, boost, blur: clamp(run / 2) }); ctx.restore();
  // semáforo de arrancada
  const kl = clamp(1 - run / 0.6); if (kl > 0) { ctx.save(); ctx.globalAlpha = kl; ctx.fillStyle = "#14161c"; rr(330, 420, 420, 160, 40); ctx.fill(); [0, 1, 2].forEach((i) => { const on = lt > i * 0.15; const green = lt > go; const col = green ? "#2fe06a" : on ? "#ff2a2a" : "#3a1a1a"; circ(410 + i * 130, 500, 50, col); if (on || green) glow(410 + i * 130, 500, 120, green ? "rgba(47,224,106,0.7)" : "rgba(255,40,40,0.6)"); }); ctx.restore(); }
  const v = lerp(0, 400, easeIn(clamp(run / dur)) * 0.4 + clamp(run / dur) * 0.6); bigSpeed(540, 820, v, clamp(run / 0.2), v > 380 ? KG : "#fff"); stopwatch(860, 1100, 110, Math.min(26, 26 * clamp(run / dur)), clamp(run / 0.3));
};
SH.ficha = (t, lt, sc) => {
  const g = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1200); g.addColorStop(0, "#1f3a1a"); g.addColorStop(1, "#070a06"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 12; i++) { ctx.save(); ctx.translate(540, 1300); ctx.rotate(i * Math.PI / 6 + t * 0.1); ctx.fillStyle = "rgba(95,224,58,0.05)"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1400, -100); ctx.lineTo(1400, 100); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = "#0f140c"; ctx.beginPath(); ctx.ellipse(540, 1660, 480, 70, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = KG; ctx.lineWidth = 6; ctx.stroke();
  const kc = tk("compresor", sc, lt, -0.2, 0.5); h2r(540, 1640, 1.15, t, { boost: 0.3 + kc * 0.7, rider: false });
  // aire a presión hacia el compresor
  if (kc > 0) for (let i = 0; i < 10; i++) { const u = ((t * 1.4 + i / 10) % 1), x = lerp(1100, 540, u), y = 1421 + Math.sin(u * 8 + i) * 30 * (1 - u); ctx.strokeStyle = `rgba(150,210,255,${kc * (1 - u)})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60, y); ctx.stroke(); }
  ctx.fillStyle = "#fff"; ctx.font = `900 90px ${FONT}`; ctx.textAlign = "center"; ctx.globalAlpha = tk("Kawasaki", sc, lt, -0.1, 0.4); ctx.fillText("NINJA H2R", 540, 640); ctx.globalAlpha = 1;
  tag(300, 860, "1.000 cc", tk("mil", sc, lt, -0.1, 0.35), { size: 50, bg: KG, col: "#0c0f18" }); tag(780, 860, "Compresor 🌀", kc, { size: 50, bg: "#8fd0ff", col: "#0c0f18" });
};
SH.puente = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0d1433"); g.addColorStop(1, "#3b3f8f"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 50; i++) circ(rnd(i) * W, rnd(i + 3) * 900, 1.5 + rnd(i + 1) * 2, "rgba(255,255,255,0.7)");
  ctx.fillStyle = "#1a2a55"; ctx.fillRect(0, 1450, W, H - 1450); for (let i = 0; i < 30; i++) { ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(rnd(i) * W, 1480 + rnd(i + 2) * 400, 80, 4); }
  // puente colgante
  [200, 880].forEach((x) => { ctx.fillStyle = "#c9ced6"; rr(x - 26, 600, 52, 900, 10); ctx.fill(); rr(x - 60, 760, 120, 26, 8); ctx.fill(); });
  ctx.strokeStyle = "#c9ced6"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-100, 900); ctx.quadraticCurveTo(-40, 1150, 200, 620); ctx.quadraticCurveTo(540, 1350, 880, 620); ctx.quadraticCurveTo(1120, 1150, 1180, 900); ctx.stroke();
  for (let x = 220; x < 880; x += 40) { const u = (x - 200) / 680, y = (1 - u) * (1 - u) * 620 + 2 * (1 - u) * u * 1350 + u * u * 620; seg([x, y], [x, 1300], 3, "rgba(201,206,214,0.7)"); }
  ctx.fillStyle = "#2b2f38"; ctx.fillRect(-40, 1300, W + 80, 50); for (let x = 0; x < W; x += 60) circ(x, 1295, 6, "#ffd77a");
  const kx = clamp((lt - 1.2) / 1.0), mx = lerp(-200, 1400, kx); if (kx > 0 && kx < 1) { ctx.save(); ctx.translate(mx, 1300); ctx.scale(0.25, 0.25); h2r(0, 0, 1, t, { blur: 1, spin: t * 40 }); ctx.restore(); for (let i = 0; i < 6; i++) seg([mx - 40 - i * 60, 1260 - i * 6], [mx - 200 - i * 120, 1260 - i * 6], 6, `rgba(95,224,58,${0.6 - i * 0.08})`); }
  tag(540, 560, "2016 · Turquía", tk("Turquia,", sc, lt, -0.2, 0.35), { size: 50, bg: "#fff" }); tag(540, 700, "🏁 Kenan Sofuoglu", tk("Kenan", sc, lt, -0.1, 0.35), { size: 46, bg: KG, col: "#0c0f18" });
  bigSpeed(540, 1650, lerp(0, 400, clamp((lt - tt("cuatrocientos", sc, -0.4)) / 0.8)), tk("cuatrocientos", sc, lt, -0.4, 0.3), KG);
};
SH.versus = (t, lt, sc) => {
  ctx.fillStyle = "#0c0f18"; ctx.fillRect(0, 0, W, H); const run = Math.max(0, lt - 0.6), T = Math.max(1, tt("cien.", sc, 0) - 0.6), k = clamp(run / T);
  const vA = 400 * (k * 0.6 + easeIn(k) * 0.4), vB = 100 * easeOut(k);
  // carril de arriba: H2R
  strip(t, run * vA * 2, 640, 420, "#1d2a1a"); h2r(lerp(300, 820, k), 990, 0.6, t, { spin: run * 30, blur: k, rider: true }); ctx.fillStyle = KG; ctx.font = `900 120px ${FONT}`; ctx.textAlign = "left"; ctx.fillText(Math.round(vA), 60, 760);
  // carril de abajo: nuestra 125
  strip(t, run * vB * 2, 1160, 420, "#2b2f38"); motoSide(lerp(300, 420, k), 1520, 0.6, t); ctx.fillStyle = "#fff"; ctx.font = `900 120px ${FONT}`; ctx.fillText(Math.round(vB), 60, 1280);
  seg([0, 1110], [W, 1110], 8, "#ffd23f"); tag(900, 600, "H2R", 1, { size: 44, bg: KG, col: "#0c0f18" }); tag(900, 1120 + 40, "125 cc", 1, { size: 44, bg: REDM, col: "#fff" });
  stopwatch(540, 1760, 110, 26 * k, clamp(lt / 0.3));
};
SH.pista = (t, lt, sc) => {
  // calle a la izquierda (prohibido) → pista a la derecha (permitido) — barrido de cámara
  const pan = easeInOut(tk("pista.", sc, lt, -0.6, 0.8)), off = -pan * W; ctx.save(); ctx.translate(off, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#8cc8f0"); g.addColorStop(1, "#e2f3ff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W * 2, H);
  for (let i = 0; i < 5; i++) { ctx.fillStyle = ["#e8b36a", "#d98b7a", "#8fb3d9", "#e9d18a", "#b5d98a"][i]; ctx.fillRect(40 + i * 200, 900 - (i % 2) * 160, 180, 500 + (i % 2) * 160); }
  ctx.fillStyle = "#4a4f5a"; ctx.fillRect(0, 1400, W, 520); ctx.fillStyle = "#c9ccd2"; ctx.fillRect(0, 1380, W, 30);
  ctx.save(); ctx.translate(540, 1000); circ(0, 0, 150, "#fff"); circ(0, 0, 130, "#e53935"); circ(0, 0, 96, "#fff"); h2r(0, 40, 0.18, t, { rider: false }); seg([-70, -70], [70, 70], 22, "#e53935"); ctx.restore(); seg([540, 1150], [540, 1400], 16, "#8f96a3");
  tag(540, 640, "🚫 En la calle no", tk("calle:", sc, lt, -0.2, 0.35), { size: 50, bg: "#e53935", col: "#fff" });
  // pista
  ctx.fillStyle = "#2a2f3a"; ctx.fillRect(W, 1200, W, 720); for (let i = 0; i < 20; i++) { ctx.fillStyle = i % 2 ? "#e53935" : "#fff"; ctx.fillRect(W + i * 60, 1180, 60, 30); }
  for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = (i + j) % 2 ? "#14161c" : "#fff"; ctx.fillRect(W + 700 + i * 30, 1210 + j * 30, 30, 30); }
  h2r(W + 400 + pan * 200, 1700, 0.75, t, { spin: t * 10 }); tag(W + 540, 700, "✓ Solo en pista", pan, { size: 56, bg: "#2fbf71", col: "#fff" }); ctx.restore();
};
SH.podio = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#5fe03a"); g.addColorStop(1, "#1f7a10"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { const u = ((t * 0.3 + rnd(i)) % 1); ctx.fillStyle = ["#ffd23f", "#fff", "#e53935", "#3d6fb6"][i % 4]; ctx.save(); ctx.translate(rnd(i + 2) * W, u * H); ctx.rotate(t * 3 + i); ctx.fillRect(-8, -14, 16, 28); ctx.restore(); }
  const P = [[540, 1350, 420, "1", "?"], [250, 1450, 320, "2", "?"], [830, 1520, 250, "3", "?"]];
  P.forEach(([x, y, h, n, l], i) => { const k = clamp((lt - 0.2 - i * 0.2) / 0.4), hh = h * easeOut(k); ctx.fillStyle = ["#ffd23f", "#c9ced6", "#d98a4a"][i]; rr(x - 140, y + h - hh + 160, 280, hh, 16); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `900 120px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; if (k > 0.5) ctx.fillText(n, x, y + h - hh + 280);
    if (k >= 1) { const b = Math.sin(t * 3 + i) * 8; ctx.fillStyle = "#fff"; ctx.font = `900 140px ${FONT}`; ctx.fillText(l, x, y + h - hh + 60 + b); } });
  const kq = clamp((lt - 0.6) / 0.4); if (kq > 0) { ctx.save(); ctx.translate(540, 600); ctx.scale(backOut(kq), backOut(kq)); ctx.fillStyle = "#fff"; rr(-430, -130, 860, 260, 60); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `900 54px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¿La más rápida que", 0, -40); ctx.fillStyle = KGD; ctx.fillText("has manejado? 👇", 0, 40); ctx.restore(); }
};
})();
