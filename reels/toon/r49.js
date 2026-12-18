// Reel 49 — Mojado sientes más frío. Mundo: páramo con niebla → corte del cuerpo (aire vs agua) → mano congelada → el traje vuela y se pone → charco que salpica y abre el "mándaselo".
// Recurso central: termómetro gigante y partículas de calor que se escapan del cuerpo.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const ICE = "#9fd8ff";
function fog(t, a) { ctx.save(); for (let i = 0; i < 7; i++) { const x = ((rnd(i) * W * 1.5 + t * (20 + i * 6)) % (W + 700)) - 350, y = 900 + rnd(i + 2) * 600; const g = ctx.createRadialGradient(x, y, 10, x, y, 360); g.addColorStop(0, `rgba(235,242,250,${0.45 * a})`); g.addColorStop(1, "rgba(235,242,250,0)"); ctx.fillStyle = g; ctx.fillRect(x - 360, y - 360, 720, 720); } ctx.restore(); }
function thermo(x, y, s, temp, k, t) { if (k <= 0) return; const sc = backOut(k); ctx.save(); ctx.translate(x, y); ctx.scale(s * sc, s * sc);
  ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 24; ctx.fillStyle = "#fff"; rr(-60, -520, 120, 560, 60); ctx.fill(); circ(0, 60, 100, "#fff"); ctx.shadowColor = "transparent";
  const f = clamp((temp - 0) / 25), col = mixC("#3aa0ff", "#ff5a4a", f); circ(0, 60, 74, col); ctx.fillStyle = col; rr(-26, lerp(20, -470, f), 52, lerp(20, -470, f) * -1 + 40, 26); ctx.fill();
  for (let d = 0; d <= 25; d += 5) { const yy = lerp(20, -470, d / 25); seg([34, yy], [56, yy], 5, "#1e2230"); ctx.fillStyle = "#1e2230"; ctx.font = `800 34px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(d + "°", 70, yy); }
  ctx.fillStyle = "#fff"; ctx.font = `900 64px ${FONT}`; ctx.textAlign = "center"; ctx.fillText(Math.round(temp) + "°", 0, 64); ctx.restore(); }
function frost(x, y, r, k, t) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = `rgba(230,246,255,${0.9 * k})`; ctx.lineWidth = 4; ctx.lineCap = "round";
  for (let i = 0; i < 9; i++) { const a = rnd(i) * Math.PI * 2, d = r * (0.3 + rnd(i + 4) * 0.7) * k, cx = x + Math.cos(a) * d, cy = y + Math.sin(a) * d, L = 10 + 14 * k;
    for (let j = 0; j < 3; j++) { const b = j * Math.PI / 3 + t * 0.2; seg([cx - Math.cos(b) * L, cy - Math.sin(b) * L], [cx + Math.cos(b) * L, cy + Math.sin(b) * L], 4, `rgba(230,246,255,${0.9 * k})`); } } ctx.restore(); }

// ── 1. PÁRAMO: el termómetro baja de 15 a 12 cuando la moto llega a 60 ──
SH.paramo = (t, lt, sc) => {
  TOD = 0.3; let Hh = [0, 0]; const kz = easeInOut(clamp(lt / 3)); cam(lerp(1.15, 1, kz), 600, 1300, () => { sideWorld(t); fog(t, 1); motoSide(560, 1560, 0.95, t, { helmet: (x, y) => (Hh = [x, y]) }); });
  ctx.fillStyle = "rgba(150,190,230,0.18)"; ctx.fillRect(0, 0, W, H);
  const k60 = tk("sesenta", sc, lt, -0.2, 0.9), temp = lerp(15, 12, easeInOut(tk("doce.", sc, lt, -0.6, 0.8))); thermo(170, 1000, 0.95, temp, clamp(lt / 0.35), t);
  gauge(880, 640, 120, lerp(0, 60, easeOut(k60)), 140, clamp((lt - tt("sesenta", sc, -0.4)) / 0.3), t);
  // viento helado que atraviesa al motero
  const kw = tk("sesenta", sc, lt, 0, 0.5); if (kw > 0) { ctx.save(); ctx.lineCap = "round"; for (let i = 0; i < 12; i++) { const u = ((t * 1.4 + rnd(i)) % 1), x = lerp(W + 100, -200, u), y = Hh[1] - 120 + rnd(i + 2) * 420; ctx.strokeStyle = `rgba(200,235,255,${kw * Math.sin(u * Math.PI)})`; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 70, y - 20 + Math.sin(t * 5 + i) * 15, x - 160, y); ctx.stroke(); } ctx.restore(); }
  frost(Hh[0], Hh[1], 110, tk("siente", sc, lt, 0, 1.2), t);
  const kf = tk("doce.", sc, lt, -0.1, 0.35); tag(560, 1760, "Sensación: 12°", kf, { size: 46, bg: ICE });
};

// ── 2. CORTE DEL CUERPO: seco vs mojado, el calor se escapa ×25 ──
function body(x, y, warm, wet, t) { ctx.save(); ctx.translate(x, y);
  const col = mixC("#4a8fe0", "#ff7a3a", warm); ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 20; ctx.fillStyle = "#1e2230"; ctx.beginPath(); ctx.ellipse(0, -330, 95, 105, 0, 0, Math.PI * 2); ctx.fill(); rr(-150, -220, 300, 430, 90); ctx.fill(); ctx.shadowColor = "transparent";
  const g = ctx.createRadialGradient(0, -20, 10, 0, -20, 260); g.addColorStop(0, col); g.addColorStop(1, mixC("#2a5fa8", "#d1402a", warm)); ctx.fillStyle = g; rr(-128, -200, 256, 390, 76); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -330, 75, 85, 0, 0, Math.PI * 2); ctx.fill();
  if (wet > 0) for (let i = 0; i < 14; i++) { const u = ((t * 0.8 + rnd(i)) % 1), dx = (rnd(i + 3) - 0.5) * 260, dy = -200 + u * 420; ctx.fillStyle = `rgba(160,215,255,${wet * (1 - u * 0.6)})`; ctx.beginPath(); ctx.moveTo(dx, dy - 22); ctx.quadraticCurveTo(dx + 12, dy, dx, dy + 6); ctx.quadraticCurveTo(dx - 12, dy, dx, dy - 22); ctx.fill(); }
  ctx.restore(); }
function heatOut(x, y, n, speed, t, a) { if (a <= 0) return; for (let i = 0; i < n; i++) { const u = ((t * speed + rnd(i) ) % 1), ang = rnd(i + 9) * Math.PI * 2, d = 60 + u * 380, px = x + Math.cos(ang) * d + Math.sin(t * 4 + i) * 12, py = y - 60 + Math.sin(ang) * d * 0.9;
  glow(px, py, 34 * (1 - u) + 6, `rgba(255,140,60,${0.8 * a * (1 - u)})`); circ(px, py, 9 * (1 - u) + 2, `rgba(255,200,120,${a * (1 - u)})`); } }
SH.cuerpos = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1b2a44"); g.addColorStop(1, "#0d1424"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const kw = tk("mojado", sc, lt, -0.2, 0.5), k25 = tk("veinticinco", sc, lt, -0.3, 0.4), run = Math.max(0, lt - tt("roba", sc, -0.2));
  rain(t, kw * 0.6); ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); rain(t + 3, kw); ctx.restore();
  seg([540, 640], [540, 1760], 6, "rgba(255,255,255,0.25)");
  const warmL = clamp(1 - run * 0.02), warmR = clamp(1 - run * 0.5);
  body(280, 1250, warmL, 0, t); body(800, 1250, warmR, kw, t);
  heatOut(280, 1250, 4, 0.35, t, clamp(lt / 0.4)); heatOut(800, 1250, 26, 1.4, t, k25 > 0 ? 1 : clamp(lt / 0.4) * 0.3);
  tag(280, 1640, "🌬️ Seco", clamp(lt / 0.3), { size: 44 }); tag(800, 1640, "💧 Mojado", kw, { size: 44, bg: ICE });
  // barras de calor
  [[280, warmL], [800, warmR]].forEach(([x, w]) => { ctx.fillStyle = "rgba(255,255,255,0.15)"; rr(x - 150, 1720, 300, 34, 17); ctx.fill(); ctx.fillStyle = mixC("#3aa0ff", "#ff7a3a", w); rr(x - 150, 1720, 300 * Math.max(0.06, w), 34, 17); ctx.fill(); });
  if (k25 > 0) { ctx.save(); ctx.translate(800, 720); const s = backOut(k25) * (1 + 0.04 * Math.sin(t * 8)); ctx.scale(s, s); ctx.fillStyle = "#ff5a3a"; ctx.beginPath(); ctx.arc(0, 0, 130, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = `900 110px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("×25", 0, 8); ctx.restore(); }
};

// ── 3. MANO CONGELADA en el manubrio, la reacción llega tarde ──
function gripHand(x, y, s, cold, t, squeeze) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.1);
  const OL = "#111318"; ctx.lineJoin = "round"; ctx.lineWidth = 8; ctx.strokeStyle = OL;
  // manubrio, mando y espejo
  seg([-900, 60], [700, -60], 54, OL); seg([-900, 60], [700, -60], 40, "#5f6672");
  ctx.fillStyle = "#2b2f38"; rr(-470, -40, 150, 150, 30); ctx.fill(); ctx.stroke(); circ(-395, 10, 22, "#e53935");
  // palanca del freno
  ctx.save(); ctx.translate(260, -150); ctx.rotate(lerp(-0.42, -0.08, squeeze)); ctx.fillStyle = "#c9ced6"; rr(-560, -16, 560, 34, 17); ctx.fill(); ctx.stroke(); circ(0, 0, 38, "#8f96a3"); ctx.stroke(); ctx.restore();
  // puño de goma
  ctx.fillStyle = "#1b1d22"; rr(-300, -70, 560, 130, 60); ctx.fill(); ctx.stroke(); for (let i = 0; i < 9; i++) seg([-260 + i * 60, -60], [-250 + i * 60, 50], 6, "#2c2f37");
  // guante: palma por debajo, pulgar, 4 dedos curvados por encima del puño
  const gl = mixC("#2f343e", "#7fb4e6", cold), gh = mixC("#454b57", "#b9dcff", cold);
  ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(-320, -120); ctx.bezierCurveTo(-200, -190, 160, -190, 250, -120); ctx.lineTo(260, 70); ctx.bezierCurveTo(120, 150, -200, 150, -330, 60); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) { const fx = -170 + i * 110, cl = squeeze * 24; ctx.fillStyle = gl; ctx.beginPath(); ctx.ellipse(fx, -95 + cl, 62, 78, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = gh; ctx.beginPath(); ctx.ellipse(fx - 14, -128 + cl, 26, 14, -0.3, 0, Math.PI * 2); ctx.fill(); seg([fx - 30, -40 + cl], [fx + 30, -40 + cl], 6, OL); }
  ctx.fillStyle = gl; ctx.beginPath(); ctx.ellipse(-250, 60, 90, 55, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); // pulgar
  // puño de la chaqueta
  ctx.fillStyle = mixC("#22252c", "#4f7fae", cold * 0.6); ctx.beginPath(); ctx.moveTo(-330, -170); ctx.lineTo(-700, -260); ctx.lineTo(-760, 190); ctx.lineTo(-340, 120); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore(); }
SH.mano = (t, lt, sc) => {
  ctx.save(); ctx.filter = "blur(16px)"; TOD = 0.35; sideWorld(t); ctx.restore(); ctx.filter = "none"; rain(t, 0.8, 0.15);
  const cold = easeInOut(tk("temblar,", sc, lt, -0.3, 1.2)), sh = cold * 9, react = tk("reaccionas", sc, lt, -0.2, 0.3);
  ctx.fillStyle = `rgba(120,180,240,${0.12 + cold * 0.2})`; ctx.fillRect(0, 0, W, H);
  // luz de freno del carro de adelante
  if (react > 0) { glow(540, 560, 300, "rgba(255,40,40,0.7)", react * (0.7 + 0.3 * Math.sin(t * 10))); ctx.fillStyle = "#2b2f38"; rr(330, 500, 420, 120, 30); ctx.fill(); [380, 700].forEach((x) => { ctx.fillStyle = "#ff3030"; rr(x - 40, 530, 80, 50, 14); ctx.fill(); }); }
  const delay = Math.max(0, lt - tt("lento.", sc, 0.1)), squeeze = easeOut(clamp(delay / 0.5));
  gripHand(600 + Math.sin(t * 47) * sh, 1180 + Math.cos(t * 39) * sh, 1.0, cold, t, squeeze);
  frost(620, 1100, 340, cold, t);
  const km = tk("manos", sc, lt, -0.1, 0.35); tag(540, 1600, "🥶 Manos entumidas", km, { size: 44, bg: ICE });
  if (react > 0) { ctx.save(); ctx.fillStyle = "rgba(20,22,30,0.85)"; rr(190, 780, 700, 120, 40); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `800 36px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText("Reacción", 230, 840);
    const f = clamp((lt - tt("reaccionas", sc, 0)) / 2.2); ctx.fillStyle = "rgba(255,255,255,0.15)"; rr(420, 822, 430, 36, 18); ctx.fill(); ctx.fillStyle = "#ff5a3a"; rr(420, 822, 430 * f, 36, 18); ctx.fill(); ctx.restore(); }
};

// ── 4. EL TRAJE: el impermeable vuela y se pone; chequeo de cuello, puños y botas ──
SH.traje = (t, lt, sc) => {
  TOD = 0.35; let Hh = [0, 0]; const kt = easeInOut(tk("impermeable", sc, lt, -0.3, 0.7)), suit = kt >= 1;
  const zoomTo = [["cuello,", [600, 1020], 1.6], ["punos", [700, 1240], 1.7], ["botas", [560, 1420], 1.6]];
  let fz = [540, 1200], z = 1; zoomTo.forEach(([w, p, zz]) => { const k = easeInOut(tk(w, sc, lt, -0.2, 0.45)); fz = [lerp(fz[0], p[0], k), lerp(fz[1], p[1], k)]; z = lerp(z, zz, k); });
  const back = easeInOut(tk("seco", sc, lt, -0.2, 0.6)); z = lerp(z, 1, back); fz = [lerp(fz[0], 540, back), lerp(fz[1], 1200, back)];
  cam(z, fz[0], fz[1], () => { sideWorld(t); rain(t, 1); motoSide(560, 1560, 0.95, t, { helmet: (x, y) => (Hh = [x, y]), suit: suit ? "#22252c" : "#4a78c2", stripe: suit ? "#ff8a1f" : "none" });
    if (!suit) for (let i = 0; i < 8; i++) { const u = ((t * 1.2 + rnd(i)) % 1), x = Hh[0] - 80 + rnd(i + 2) * 200, y = Hh[1] + 90 + u * 260; circ(x, y, 7, `rgba(170,215,255,${1 - u})`); }
    if (!suit) { // el impermeable vuela desde la derecha, girando
      const x = lerp(1300, 520, kt), y = lerp(700, 1200, kt) - Math.sin(kt * Math.PI) * 300; ctx.save(); ctx.translate(x, y); ctx.rotate(lerp(1.5, 0, kt)); ctx.fillStyle = "#22252c"; rr(-110, -160, 220, 300, 50); ctx.fill(); seg([-110, -120], [-200, 40], 60, "#22252c"); seg([110, -120], [200, 40], 60, "#22252c");
        ctx.strokeStyle = "#ff8a1f"; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-110, -20); ctx.lineTo(110, -20); ctx.stroke(); ctx.restore(); }
    if (suit) { // la lluvia rebota
      for (let i = 0; i < 10; i++) { const u = ((t * 2 + rnd(i)) % 1), x = 420 + rnd(i + 2) * 260 + u * 60, y = Hh[1] + 60 + rnd(i + 5) * 380 - Math.sin(u * Math.PI) * 40; circ(x, y, 6 * (1 - u) + 2, `rgba(200,230,255,${1 - u})`); } } });
  sparks(540, 1200, tk("impermeable", sc, lt, 0.35, 0.5), 30, "200,230,255");
  [["cuello,", 300, "✓ Cuello cerrado"], ["punos", 300, "✓ Puños ajustados"], ["botas", 300, "✓ Botas por dentro"]].forEach(([w, y, txt], i) => { const k = tk(w, sc, lt, 0.1, 0.3), off = tk(zoomTo[i + 1] ? zoomTo[i + 1][0] : "seco", sc, lt, -0.2, 0.3); if (k > 0 && off < 1) tag(540, 1680, txt, k * (1 - off), { size: 50, bg: "#2fbf71", col: "#fff" }); });
  const ks = tk("seco", sc, lt, 0, 0.35); tag(360, 640, "Seco ☔", ks, { size: 54, bg: "#fff" }); tag(740, 640, "Despierto 👀", tk("despierto.", sc, lt, -0.1, 0.35), { size: 54, bg: "#ffd23f" });
};

// ── 5. CIERRE: la moto pasa por un charco, la salpicada tapa la pantalla y abre el botón de enviar ──
SH.charco = (t, lt, sc) => {
  TOD = 0.6; const kx = clamp(lt / 1.1), mx = lerp(-300, 900, easeIn(kx) * 0.6 + kx * 0.4);
  sideWorld(t); rain(t, 1); ctx.fillStyle = "rgba(120,170,220,0.45)"; ctx.beginPath(); ctx.ellipse(540, 1470, 260, 34, 0, 0, Math.PI * 2); ctx.fill();
  motoSide(mx, 1560, 0.95, t, { suit: "#22252c", stripe: "#ff8a1f" });
  const ksp = clamp((lt - 0.55) / 0.5); if (ksp > 0) { ctx.save(); for (let i = 0; i < 40; i++) { const a = -Math.PI * (0.1 + 0.8 * rnd(i)), d = ksp * (200 + rnd(i + 3) * 1600), x = 540 + Math.cos(a) * d * 0.7, y = 1470 + Math.sin(a) * d - (ksp * ksp) * -300;
      circ(x, y, 30 + rnd(i + 1) * 90 * ksp, `rgba(150,200,245,${0.9})`); } ctx.restore(); }
  const kw = clamp((lt - 0.8) / 0.35); if (kw > 0) { ctx.save(); ctx.globalAlpha = kw; ctx.fillStyle = "#e9f4ff"; ctx.fillRect(0, 0, W, H); ctx.restore();
    // tarjeta de enviar
    const kc = clamp((lt - 1.0) / 0.4), s = backOut(kc); ctx.save(); ctx.translate(540, 1020); ctx.scale(s, s); ctx.shadowColor = "rgba(0,0,0,0.2)"; ctx.shadowBlur = 30; ctx.fillStyle = "#fff"; rr(-400, -280, 800, 560, 50); ctx.fill(); ctx.shadowColor = "transparent";
      ctx.fillStyle = "#1e2230"; ctx.font = `900 50px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Mándaselo a:", 0, -190);
      circ(-250, -40, 64, "#c9ced6"); ctx.font = `800 38px ${FONT}`; ctx.textAlign = "left"; ctx.fillText("El que dice que", -160, -62); ctx.fillText("la lluvia no le hace nada", -160, -12);
      const kb = clamp((lt - 1.5) / 0.3); ctx.fillStyle = mixC("#ff8a1f", "#2fbf71", kb); rr(-300, 110, 600, 110, 55); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 46px ${FONT}`; ctx.textAlign = "center"; ctx.fillText(kb >= 1 ? "ENVIADO ✓" : "ENVIAR ➤", 0, 167); ctx.restore();
    const kp = clamp((lt - 1.55) / 1.0); if (kp > 0 && kp < 1) { ctx.save(); ctx.translate(lerp(700, 1200, kp), lerp(1180, 500, kp)); ctx.rotate(-0.6); ctx.fillStyle = "#2fbf71"; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(60, -40); ctx.lineTo(20, 40); ctx.closePath(); ctx.fill(); ctx.restore(); } }
};
})();
