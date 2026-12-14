/*
 * Escenas de PANTALLA COMPLETA para escena_vector.html (parrilla 36+, dic-2026).
 * Regla del dueño: ningún video abre con la misma toma. Cada escena = sc.full = {type, ...}.
 * Se dibujan en coordenadas de pantalla (1080×1920) con un zoom continuo suave.
 * Usa los globales de escena_vector.html: ctx, W, H, FONT, WD, clamp, lerp, ease*, rr, lg, seg, rnd, txt, checkX, mix, INK, GREEN, RED, YEL, CARDS, sprocket, topMoto.
 */
const FULL = {};
function skyBg(h) { ctx.fillStyle = lg(0, 0, 0, h || 1100, [[0, WD.sky[0]], [0.6, WD.sky[1]], [1, WD.sky[2]]]); ctx.fillRect(0, 0, W, H); }
function glow(x, y, r, col) { const g = ctx.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
function big(s, x, y, size, col, stroke, align) {
  ctx.font = `900 ${size}px ${FONT}`; ctx.textAlign = align || "center"; ctx.textBaseline = "middle";
  if (stroke) { ctx.lineJoin = "round"; ctx.lineWidth = Math.max(6, size * 0.12); ctx.strokeStyle = stroke; ctx.strokeText(s, x, y); }
  ctx.fillStyle = col; ctx.fillText(s, x, y);
}
function poly(pts, col) { ctx.fillStyle = col; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); }
function circ(x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
const money = (v) => "$" + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// Carretera en perspectiva (fondo de varias escenas)
function roadPersp(t, vy, spd, col) {
  const vx = 540;
  poly([[vx - 40, vy], [vx + 40, vy], [W + 700, H], [-700, H]], col || WD.road[1]);
  ctx.fillStyle = "rgba(255,255,255,0.08)"; poly([[vx - 40, vy], [vx - 34, vy], [-640, H], [-700, H]], "rgba(240,240,240,0.5)"); poly([[vx + 34, vy], [vx + 40, vy], [W + 700, H], [W + 640, H]], "rgba(240,240,240,0.5)");
  for (let i = 0; i < 12; i++) { // líneas del centro que vienen hacia la cámara
    const p = ((i / 12) + t * 0.55 * (spd === undefined ? 1 : spd)) % 1, z0 = Math.pow(p, 2.2), z1 = Math.pow(Math.min(1, p + 0.035), 2.2);
    const y0 = lerp(vy, H, z0), y1 = lerp(vy, H, z1), w0 = lerp(2, 40, z0), w1 = lerp(2, 40, z1);
    poly([[vx - w0 / 2, y0], [vx + w0 / 2, y0], [vx + w1 / 2, y1], [vx - w1 / 2, y1]], "#e9c46a");
  }
}

// ── 1. Surtidor: pistola macro + pantalla de pesos girando ──
FULL.pump = function (t, k, o) {
  ctx.fillStyle = lg(0, 0, 0, H, [[0, "#0e1424"], [1, "#1c2740"]]); ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#e9ecf1"; ctx.fillRect(0, 0, W, 150); ctx.fillStyle = "#d8343d"; ctx.fillRect(0, 150, W, 26);
  for (let i = 0; i < 4; i++) glow(140 + i * 270, 190, 190, "rgba(255,255,240,0.35)");
  // cuerpo del surtidor
  ctx.fillStyle = "#e7ebf0"; rr(110, 380, 860, 760, 40); ctx.fill(); ctx.fillStyle = "#c9ced6"; rr(110, 1060, 860, 80, 0); ctx.fill();
  ctx.fillStyle = "#101624"; rr(160, 430, 760, 400, 26); ctx.fill();
  const run = o.mode === "stop" ? 0.6 : (o.run === false ? 0 : clamp(k * 1.3));
  const pesos = (o.from || 1200) + run * (o.amount || 48000), gal = pesos / 16200;
  ctx.fillStyle = "#1a2236"; rr(190, 470, 700, 150, 18); ctx.fill(); rr(190, 650, 700, 150, 18); ctx.fill();
  txt("PESOS", 240, 500, 30, "#7fa0c8", "left", 800); txt("GALONES", 240, 680, 30, "#7fa0c8", "left", 800);
  ctx.shadowColor = "#ff5a3c"; ctx.shadowBlur = 24; txt(money(pesos), 860, 560, 96, "#ff6b4a", "right", 900); txt(gal.toFixed(3), 860, 740, 96, "#ff6b4a", "right", 900); ctx.shadowBlur = 0;
  // botones de octanaje
  const pick = o.pick || "extra", pulse = 0.5 + 0.5 * Math.sin(t * 7);
  [["CORRIENTE", 330, "#2fbf71"], ["EXTRA", 750, "#f2b632"]].forEach(([lab, x, col]) => {
    const on = lab.toLowerCase() === pick;
    ctx.fillStyle = col; rr(x - 190, 880, 380, 140, 30); ctx.fill();
    if (on) { ctx.strokeStyle = `rgba(255,255,255,${0.5 + 0.5 * pulse})`; ctx.lineWidth = 12; rr(x - 200, 870, 400, 160, 36); ctx.stroke(); }
    txt(lab, x, 952, 58, INK);
    if (on && o.cross && k > 0.35) checkX(x + 170, 880, false, 1.2);
    if (on && o.ok && k > 0.35) checkX(x + 170, 880, true, 1.2);
  });
  // tanque rojo con la pistola metida (abajo)
  ctx.fillStyle = lg(0, 1300, 0, 1920, [[0, "#f04650"], [0.6, "#c8232c"], [1, "#7a141b"]]); ctx.beginPath(); ctx.ellipse(470, 1900, 640, 520, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(330, 1500, 240, 36, -0.12, 0, Math.PI * 2); ctx.fill();
  circ(560, 1560, 92, "#9aa1ad"); circ(560, 1560, 70, "#2a2e36");
  ctx.save(); ctx.translate(600, 1500); ctx.rotate(-0.55 + Math.sin(t * 3) * 0.01);
  ctx.fillStyle = "#c9ced6"; rr(-30, -10, 260, 46, 20); ctx.fill(); // pico
  ctx.fillStyle = "#16181e"; rr(200, -70, 330, 150, 50); ctx.fill(); ctx.fillStyle = "#2fbf71"; rr(240, -60, 120, 26, 12); ctx.fill();
  ctx.strokeStyle = "#16181e"; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(310, 80); ctx.quadraticCurveTo(360, 150, 460, 80); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = "#16181e"; ctx.lineWidth = 46; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(1010, 1180); ctx.quadraticCurveTo(1100, 1500, 1000, 1700); ctx.stroke();
  for (let i = 0; i < 3; i++) { const p = (t * 1.4 + i / 3) % 1; ctx.fillStyle = `rgba(255,215,120,${0.9 * (1 - p)})`; ctx.beginPath(); ctx.ellipse(590, 1590 + p * 90, 9, 14, 0, 0, Math.PI * 2); ctx.fill(); }
};

// ── 2. Patios: letrero + grúa entrando con la moto ──
FULL.patios = function (t, k, o) {
  ctx.fillStyle = lg(0, 0, 0, H, [[0, "#0d1226"], [0.55, "#1f2747"], [1, "#2c2f3a"]]); ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) circ(rnd(i) * W, rnd(i + 3) * 700, 2.5, "rgba(255,255,255,0.6)");
  glow(540, 1150, 700, "rgba(255,190,90,0.18)");
  // reja
  ctx.fillStyle = "#3a4152"; ctx.fillRect(0, 1180, W, 16); ctx.fillRect(0, 1560, W, 16);
  ctx.strokeStyle = "rgba(170,180,200,0.45)"; ctx.lineWidth = 4;
  for (let x = -400; x < W + 400; x += 46) { ctx.beginPath(); ctx.moveTo(x, 1196); ctx.lineTo(x + 364, 1560); ctx.moveTo(x + 364, 1196); ctx.lineTo(x, 1560); ctx.stroke(); }
  for (let x = 40; x < W; x += 250) { ctx.fillStyle = "#2b3140"; ctx.fillRect(x - 10, 1150, 20, 440); }
  // letrero
  const drop = backOut(clamp(k / 0.25));
  ctx.save(); ctx.translate(540, lerp(300, 720, drop)); ctx.rotate(Math.sin(t * 2) * 0.01);
  ctx.fillStyle = "#2b3140"; ctx.fillRect(-300, 120, 22, 480); ctx.fillRect(278, 120, 22, 480);
  ctx.fillStyle = "#f2b632"; rr(-420, -150, 840, 300, 26); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 14; rr(-400, -130, 800, 260, 18); ctx.stroke();
  big("PATIOS", 0, -20, 170, INK); txt("VEHÍCULOS INMOVILIZADOS", 0, 85, 40, INK);
  ctx.restore();
  // grúa con la moto
  const gx = lerp(-900, 120, easeOut(clamp((k - 0.15) / 0.6))), gy = 1700, blink = Math.sin(t * 12) > 0;
  ctx.save(); ctx.translate(gx, gy);
  ctx.fillStyle = "#e0a526"; rr(0, -150, 560, 90, 10); ctx.fill(); // plataforma
  ctx.fillStyle = "#e9ecf1"; rr(560, -300, 230, 240, 28); ctx.fill(); ctx.fillStyle = "#7fb0dd"; rr(610, -270, 150, 100, 16); ctx.fill();
  ctx.fillStyle = blink ? "#ffb02e" : "#8a5a10"; rr(640, -330, 90, 30, 10); ctx.fill(); if (blink) glow(685, -315, 140, "rgba(255,176,46,0.45)");
  for (const wx of [110, 420, 680]) { circ(wx, -50, 62, "#14161b"); circ(wx, -50, 28, "#9aa1ad"); }
  ctx.save(); ctx.translate(140, -160); ctx.scale(0.42, 0.42); ctx.translate(0, -150); const s0 = ST; ST = Object.assign({}, ST, { flash: 0 }); drawMoto(t * 0); ST = s0; ctx.restore();
  ctx.strokeStyle = "#2b3140"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(560, -260); ctx.lineTo(380, -330); ctx.lineTo(300, -250); ctx.stroke();
  ctx.restore();
};

// ── 3. Piloto de espaldas haciendo señas (rodada en grupo) ──
function glove(x, y, ang, pose, s) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s || 1, s || 1);
  ctx.fillStyle = "#16181e";
  if (pose === "point") { rr(-10, -16, 120, 32, 16); ctx.fill(); circ(0, 0, 48, "#16181e"); rr(-20, 22, 70, 28, 14); ctx.fill(); }
  else if (pose === "palm") { ctx.beginPath(); ctx.ellipse(0, 0, 58, 46, 0, 0, Math.PI * 2); ctx.fill(); for (let i = 0; i < 4; i++) { rr(30, -40 + i * 22, 90 - Math.abs(i - 1.5) * 12, 20, 10); ctx.fill(); } rr(-10, -66, 26, 60, 12); ctx.fill(); }
  else { circ(0, 0, 50, "#16181e"); ctx.strokeStyle = "#2c3039"; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(10 + i * 12, -30); ctx.lineTo(10 + i * 12, 30); ctx.stroke(); } }
  ctx.fillStyle = "#3a3f4a"; rr(-70, -30, 34, 60, 10); ctx.fill();
  ctx.restore();
}
function motoRear(cx, cy, s, lit) { // moto vista de atrás (pequeña)
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = "#14161b"; rr(-60, -40, 120, 260, 50); ctx.fill();
  ctx.fillStyle = "#2b2f38"; rr(-150, -260, 300, 90, 40); ctx.fill();
  ctx.fillStyle = "#3d5f8f"; poly([[-170, -270], [170, -270], [120, -560], [-120, -560]], "#3d5f8f");
  circ(0, -650, 110, "#f4f5f7"); ctx.fillStyle = "#d8343d"; ctx.fillRect(-18, -760, 36, 220);
  ctx.fillStyle = "#ff3b47"; rr(-70, -170, 140, 40, 14); ctx.fill(); if (lit) glow(0, -150, 260, "rgba(255,40,60,0.55)");
  ctx.fillStyle = "#f2d24b"; rr(-60, -120, 120, 60, 8); ctx.fill();
  ctx.restore();
}
FULL.rear = function (t, k, o) {
  skyBg(1000); ctx.fillStyle = WD.hill; ctx.beginPath(); ctx.moveTo(0, 820); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 760 + Math.sin(x * 0.006) * 40); ctx.lineTo(W, 900); ctx.lineTo(0, 900); ctx.fill();
  ctx.fillStyle = "#6c9a5c"; ctx.fillRect(0, 800, W, H); roadPersp(t, 800, 0.8);
  if (o.group !== false) { motoRear(470, 900, 0.16, true); motoRear(620, 860, 0.12, true); }
  if (WD.sun) glow(820, 420, 260, WD.sun + "88");
  // moto propia de atrás
  ctx.fillStyle = "#14161b"; rr(470, 1500, 140, 460, 60); ctx.fill();
  ctx.fillStyle = "#2b2f38"; rr(330, 1420, 420, 110, 50); ctx.fill();
  ctx.fillStyle = "#ff3b47"; rr(450, 1470, 180, 48, 16); ctx.fill(); glow(540, 1494, 200, "rgba(255,40,60,0.35)");
  ctx.fillStyle = "#f2d24b"; rr(465, 1540, 150, 80, 10); ctx.fill(); txt("BKR 38", 540, 1582, 36, INK);
  seg([200, 1250], [880, 1250], 22, "#2b2f38"); circ(205, 1250, 30, "#16181e"); seg([235, 1160], [250, 1250], 8, "#2b2f38"); ctx.fillStyle = "#2b2f38"; ctx.beginPath(); ctx.ellipse(230, 1140, 46, 30, -0.2, 0, Math.PI * 2); ctx.fill();
  seg([845, 1160], [830, 1250], 8, "#2b2f38"); ctx.beginPath(); ctx.ellipse(850, 1140, 46, 30, 0.2, 0, Math.PI * 2); ctx.fill();
  // piloto de espaldas
  const jacket = o.jacket || "#3d5f8f";
  poly([[350, 1010], [730, 1010], [700, 1440], [380, 1440]], jacket);
  ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(380, 1180, 320, 26);
  ctx.fillStyle = "#33405a"; rr(360, 1380, 360, 90, 30); ctx.fill();
  circ(540, 900, 132, "#f4f5f7"); ctx.fillStyle = "#d8343d"; ctx.fillRect(518, 768, 44, 264); circ(540, 1015, 60, "#2b2f38");
  // brazo derecho al manubrio
  seg([700, 1030], [800, 1150], 66, jacket); seg([800, 1150], [860, 1250], 58, jacket); glove(860, 1250, 1.2, "fist", 0.9);
  // brazo izquierdo: la seña
  const P = { izq: [[230, 1030], [60, 1030], 3.14, "point"], der: [[200, 1040], [205, 850], -1.57, "fist"], bajar: [[250, 1110], [110, 1210 + Math.sin(t * 9) * 40], 2.6, "palm"],
    piso: [[300, 1170], [250, 1390], 1.75, "point"], tanque: [[300, 1170], [420, 1330], 0.75, "point"], none: [[300, 1140], [230, 1250], 2.2, "fist"] }[o.sign || "none"];
  const appear = easeOut(clamp(k / 0.2)), Sh = [380, 1030];
  const E = [lerp(300, P[0][0], appear), lerp(1140, P[0][1], appear)], Hn = [lerp(230, P[1][0], appear), lerp(1250, P[1][1], appear)];
  seg(Sh, E, 66, jacket); seg(E, Hn, 58, jacket); glove(Hn[0], Hn[1], P[2], P[3]);
  if (o.sign && o.sign !== "none" && k > 0.2) { ctx.strokeStyle = `rgba(255,210,63,${0.6 + 0.4 * Math.sin(t * 8)})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(Hn[0], Hn[1], 110, 0, Math.PI * 2); ctx.stroke(); }
  if (o.num) { ctx.fillStyle = "#ffd23f"; circ(150, 560, 90, "#ffd23f"); big(String(o.num), 150, 566, 110, INK); }
};

// ── 4. Primera persona: manubrio, tablero y tanque ──
FULL.pov = function (t, k, o) {
  skyBg(900); if (WD.sun) glow(700, 560, 300, WD.sun + "99");
  ctx.fillStyle = WD.hill; ctx.beginPath(); ctx.moveTo(0, 760); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 700 + Math.sin(x * 0.007 + 1) * 50); ctx.lineTo(W, 800); ctx.lineTo(0, 800); ctx.fill();
  ctx.fillStyle = WD.night ? "#24302a" : "#7aa865"; ctx.fillRect(0, 760, W, H);
  roadPersp(t, 760, o.spd === undefined ? 1 : o.spd);
  for (let i = 0; i < 6; i++) { // postes que pasan
    const p = ((i / 6) + t * 0.4 * (o.spd === undefined ? 1 : o.spd)) % 1, z = Math.pow(p, 2.4), side = i % 2 ? 1 : -1, x = 540 + side * lerp(70, 1100, z), y = lerp(760, 1500, z), h = lerp(20, 700, z);
    ctx.fillStyle = "#2b3242"; ctx.fillRect(x - lerp(2, 18, z), y - h, lerp(4, 36, z), h);
  }
  if (o.traffic) for (let i = 0; i < 3; i++) { const x = [430, 610, 520][i], y = [860, 880, 950][i], s = [0.5, 0.45, 0.7][i]; ctx.fillStyle = ["#3f7cc9", "#e0e3e8", "#c8463d"][i]; rr(x - 90 * s, y - 80 * s, 180 * s, 110 * s, 18 * s); ctx.fill(); ctx.fillStyle = "#ff3b47"; rr(x - 80 * s, y - 10 * s, 40 * s, 16 * s, 4 * s); ctx.fill(); rr(x + 40 * s, y - 10 * s, 40 * s, 16 * s, 4 * s); ctx.fill(); }
  // tanque
  ctx.fillStyle = lg(0, 1500, 0, 1920, [[0, "#f04650"], [1, "#7a141b"]]); ctx.beginPath(); ctx.ellipse(540, 1960, 330, 300, 0, 0, Math.PI * 2); ctx.fill();
  circ(540, 1760, 58, "#9aa1ad"); circ(540, 1760, 40, "#4a505c");
  // manubrio y espejos
  ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 34; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(40, 1470); ctx.quadraticCurveTo(540, 1380, 1040, 1470); ctx.stroke();
  for (const s of [-1, 1]) { seg([540 + s * 300, 1420], [540 + s * 360, 1180], 10, "#2b2f38"); ctx.fillStyle = "#2b2f38"; ctx.beginPath(); ctx.ellipse(540 + s * 380, 1150, 80, 52, s * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = WD.sky[1]; ctx.beginPath(); ctx.ellipse(540 + s * 380, 1150, 66, 40, s * 0.2, 0, Math.PI * 2); ctx.fill(); }
  // tablero
  circ(540, 1470, 170, "#16181e"); circ(540, 1470, 150, "#0c0f16");
  const KM = o.kmh === undefined ? 60 : o.kmh; const kmh = lerp(o.kmhFrom === undefined ? KM : o.kmhFrom, KM, easeInOut(clamp(k / 0.5))), a0 = Math.PI * 0.8, a1 = Math.PI * 2.2, ang = a0 + (a1 - a0) * clamp(kmh / 140);
  for (let v = 0; v <= 140; v += 20) { const a = a0 + (a1 - a0) * v / 140; seg([540 + Math.cos(a) * 118, 1470 + Math.sin(a) * 118], [540 + Math.cos(a) * 140, 1470 + Math.sin(a) * 140], 5, v >= 100 ? "#ff5a5f" : "#e8edf3"); }
  ctx.save(); ctx.translate(540, 1470); ctx.rotate(ang); ctx.fillStyle = "#ff5a3c"; ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(130, 0); ctx.lineTo(-14, 8); ctx.closePath(); ctx.fill(); ctx.restore();
  circ(540, 1470, 16, "#e8edf3"); txt(Math.round(kmh) + "", 540, 1540, 56, "#e8edf3"); txt("km/h", 540, 1585, 24, "#8a93a3", "center", 700);
  // manos y palanca de embrague
  const pull = o.clutch === undefined ? 0 : (Array.isArray(o.clutch) ? lerp(o.clutch[0], o.clutch[1], easeInOut(clamp(k / 0.4))) : o.clutch);
  ctx.save(); ctx.translate(250, 1430); ctx.rotate(0.12 + pull * 0.32);
  ctx.fillStyle = "#c9ced6"; rr(-230, -14, 240, 26, 12); ctx.fill(); ctx.restore();
  if (o.glow) { ctx.strokeStyle = `rgba(255,90,95,${0.5 + 0.5 * Math.sin(t * 8)})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(150, 1440, 150, 0, Math.PI * 2); ctx.stroke(); }
  glove(110, 1478, 3.0, "fist", 1.05); glove(970, 1478, 0.15, "fist", 1.05);
  if (pull > 0.05) { ctx.save(); ctx.translate(250, 1430); ctx.rotate(0.12 + pull * 0.32); ctx.fillStyle = "#16181e"; rr(-170, -34, 46, 40, 14); ctx.fill(); rr(-120, -34, 46, 40, 14); ctx.fill(); ctx.restore(); }
};

// ── 5. Línea de tiempo con el año gigante ──
FULL.year = function (t, k, o) {
  ctx.fillStyle = lg(0, 0, 0, H, [[0, "#f3e6c8"], [1, "#d9c29a"]]); ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 260; i++) circ(rnd(i) * W, rnd(i + 7) * H, 1.5 + rnd(i + 2) * 2, "rgba(120,90,50,0.12)");
  const y0 = o.from || o.year - 30, yr = Math.round(lerp(y0, o.year, easeOut(clamp(k / 0.45))));
  big(String(yr), 540, 690, 280, INK, "#f3e6c8");
  if (o.sub) txt(o.sub, 540, 860, 46, "#7a4f1d", "center", 800);
  // línea de tiempo
  const ticks = o.ticks || [], xs = (v) => { const i = ticks.findIndex((q) => q[0] === v); return lerp(170, 910, i / Math.max(1, ticks.length - 1)); };
  if (ticks.length) { seg([100, 1010], [980, 1010], 10, INK);
    ticks.forEach(([v, lab]) => { const on = v <= yr; circ(xs(v), 1010, on ? 26 : 18, on ? "#d8343d" : "#b9a27a"); txt(String(v), xs(v), 950, 34, INK); txt(lab, xs(v), 1072, 28, on ? "#7a1d1d" : "#9a8460", "center", 800); }); }
  // ilustración
  const pic = o.pic || "ship";
  if (pic === "ship") {
    ctx.fillStyle = "#4a7fb0"; ctx.fillRect(0, 1450, W, H); for (let i = 0; i < 9; i++) { ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 6; ctx.beginPath(); const yy = 1490 + i * 50; for (let x = 0; x <= W; x += 30) ctx.lineTo(x, yy + Math.sin(x * 0.03 + t * 3 + i) * 8); ctx.stroke(); }
    const sx = lerp(1250, 520, easeOut(clamp(k / 0.7)));
    ctx.save(); ctx.translate(sx, 1460 + Math.sin(t * 2) * 6);
    poly([[-380, -40], [380, -40], [300, 90], [-330, 90]], "#2f3a4d"); ctx.fillStyle = "#d8343d"; ctx.fillRect(-350, 40, 670, 18);
    ctx.fillStyle = "#e9ecf1"; rr(180, -230, 150, 190, 10); ctx.fill(); ctx.fillStyle = "#2f3a4d"; for (let i = 0; i < 3; i++) rr(198 + i * 44, -200, 28, 28, 4), ctx.fill();
    ctx.fillStyle = "#c8463d"; rr(230, -300, 50, 80, 6); ctx.fill();
    for (let i = 0; i < 3; i++) { ctx.fillStyle = ["#c9853c", "#a86a2c", "#d49a50"][i]; rr(-320 + i * 160, -170, 150, 130, 8); ctx.fill(); txt("MOTOS", -245 + i * 160, -105, 30, "#3b2410"); }
    ctx.restore();
  } else if (pic === "factory") {
    ctx.fillStyle = "#9a8460"; ctx.fillRect(0, 1560, W, H);
    ctx.fillStyle = "#6e5a3c"; poly([[150, 1560], [150, 1340], [300, 1260], [300, 1340], [450, 1260], [450, 1340], [600, 1260], [600, 1340], [750, 1260], [750, 1560]], "#7a6444");
    ctx.fillStyle = "#5a4a32"; ctx.fillRect(800, 1150, 70, 410); for (let i = 0; i < 4; i++) { const p = (t * 0.5 + i / 4) % 1; circ(835 + p * 60, 1130 - p * 260, 30 + p * 50, `rgba(90,80,70,${0.5 * (1 - p)})`); }
    txt("ITAGÜÍ", 450, 1460, 56, "#f3e6c8");
  } else if (pic === "count") {
    const n = Math.floor(lerp(0, 60, easeOut(clamp(k / 0.6))));
    for (let i = 0; i < n; i++) { const c = i % 10, r = Math.floor(i / 10); topMoto(150 + c * 87, 1230 + r * 95, Math.PI / 2, i % 3 ? "#d8343d" : "#3f7cc9", false); }
  }
};

// ── 6. Desde adentro del carro, de noche y con lluvia ──
FULL.carpov = function (t, k, o) {
  ctx.fillStyle = lg(0, 0, 0, H, [[0, "#070a14"], [0.5, "#121a30"], [1, "#0a0d16"]]); ctx.fillRect(0, 0, W, H);
  roadPersp(t, 820, 0.5, "#161a24");
  for (let i = 0; i < 26; i++) { const x = rnd(i) * W, y = 700 + rnd(i + 4) * 500, r = 20 + rnd(i + 2) * 50; glow(x, y, r * 2, i % 3 ? "rgba(255,190,120,0.35)" : "rgba(255,60,60,0.35)"); }
  const bright = o.mode === "bright";
  ctx.save(); ctx.globalAlpha = bright ? 1 : 0.22 + 0.06 * Math.sin(t * 3); motoRear(540, 1180, 0.42, bright); ctx.restore();
  if (bright) { ctx.save(); ctx.globalAlpha = 0.85 + 0.15 * Math.sin(t * 6); ctx.fillStyle = "#f6ffb0"; for (const y of [1000, 1060]) { rr(480, y, 120, 16, 6); ctx.fill(); } glow(540, 1030, 220, "rgba(246,255,176,0.45)"); ctx.restore(); }
  // gotas en el vidrio
  for (let i = 0; i < 120; i++) { const x = rnd(i * 3) * W, y = rnd(i * 3 + 1) * 1500, r = 5 + rnd(i * 3 + 2) * 12; ctx.fillStyle = "rgba(200,215,240,0.22)"; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.3, 0, Math.PI * 2); ctx.fill(); }
  // limpiabrisas
  const a = -2.9 + (0.5 - 0.5 * Math.cos(t * 2.4)) * 1.9;
  ctx.save(); ctx.translate(250, 1560); ctx.rotate(a); ctx.fillStyle = "#0b0c10"; rr(0, -10, 900, 20, 10); ctx.fill(); rr(80, -18, 780, 12, 6); ctx.fill(); ctx.restore();
  // marco del carro
  poly([[0, 0], [150, 0], [0, 1500]], "#05060a"); poly([[W, 0], [W - 150, 0], [W, 1500]], "#05060a");
  ctx.fillStyle = "#0b0d13"; ctx.fillRect(0, 1540, W, 400); ctx.fillStyle = "#1a1e28"; rr(0, 1520, W, 60, 20); ctx.fill();
  ctx.strokeStyle = "#1c2029"; ctx.lineWidth = 60; ctx.beginPath(); ctx.arc(330, 2050, 380, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  circ(760, 1700, 70, "#11141b"); glow(760, 1700, 90, "rgba(80,160,255,0.25)");
};

// ── 7. Macro de la cadena con el chorro de agua ──
function chainMacro(t, y0, y1, xR, R) {
  ctx.save(); ST.rust = 0; ST.grease = 1; sprocket([xR, (y0 + y1) / 2], R - 20, 42, t * 0.5, true); ctx.restore();
  const link = (x, y, a, i) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = i % 2 ? "#8a6a28" : "#d9b04e"; rr(-30, -18, 60, 36, 16); ctx.fill(); circ(-15, 0, 6, "rgba(0,0,0,0.5)"); circ(15, 0, 6, "rgba(0,0,0,0.5)"); ctx.restore(); };
  const off = (t * 60) % 56;
  for (let x = -60 + off; x < xR; x += 56) { link(x, y0, 0, Math.round(x)); link(x, y1, 0, Math.round(x) + 1); }
  for (let i = 0; i <= 14; i++) { const a = -Math.PI / 2 + Math.PI * i / 14; link(xR + Math.cos(a) * R, (y0 + y1) / 2 + Math.sin(a) * R, a + Math.PI / 2, i); }
}
FULL.jet = function (t, k, o) {
  ctx.fillStyle = lg(0, 0, 0, H, [[0, "#cdd6df"], [1, "#8d99a8"]]); ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { ctx.fillStyle = "rgba(255,255,255,0.15)"; ctx.fillRect(rnd(i) * W, 0, 2, H); }
  chainMacro(t, 900, 1400, 720, 250);
  const soft = o.mode === "soft", tx = 520, ty = 920;
  if (!soft) {
    ctx.fillStyle = "#3a3f4a"; ctx.save(); ctx.translate(70, 420); ctx.rotate(0.85); rr(-40, -26, 420, 52, 18); ctx.fill(); ctx.fillStyle = "#f2b632"; rr(-130, -50, 120, 100, 20); ctx.fill(); ctx.restore();
    ctx.fillStyle = "rgba(225,240,255,0.85)"; poly([[330, 680], [350, 660], [tx + 10, ty - 10], [tx - 10, ty + 10]], "rgba(225,240,255,0.85)");
    for (let i = 0; i < 46; i++) { const p = (t * 2.6 + rnd(i)) % 1, a = -Math.PI * (0.1 + rnd(i + 1) * 1.2); circ(tx + Math.cos(a) * p * 320, ty + Math.sin(a) * p * 220 + p * p * 260, 4 + rnd(i + 2) * 6, `rgba(220,240,255,${0.9 * (1 - p)})`); }
    for (let i = 0; i < 12; i++) { const p = (t * 0.9 + rnd(i + 50)) % 1; ctx.fillStyle = `rgba(110,70,25,${0.95 * (1 - p)})`; ctx.beginPath(); ctx.ellipse(380 + rnd(i) * 300, 930 + p * 420, 8, 13, 0, 0, Math.PI * 2); ctx.fill(); }
  } else {
    ctx.strokeStyle = "rgba(190,225,255,0.7)"; ctx.lineWidth = 26; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(40, 520); ctx.quadraticCurveTo(320, 460, 460, 880); ctx.stroke();
    ctx.fillStyle = "#2fbf71"; ctx.save(); ctx.translate(40, 520); ctx.rotate(-0.2); rr(-120, -30, 150, 60, 20); ctx.fill(); ctx.restore();
    for (let i = 0; i < 26; i++) { const p = (t * 0.6 + rnd(i)) % 1; ctx.strokeStyle = `rgba(255,255,255,${0.8 * (1 - p)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(200 + rnd(i + 1) * 650, 1100 - p * 400, 10 + rnd(i + 2) * 20, 0, Math.PI * 2); ctx.stroke(); }
  }
};

// ── 8. Semáforo gigante ──
FULL.semaforo = function (t, k, o) {
  ctx.fillStyle = lg(0, 0, 0, H, [[0, "#0b1022"], [0.6, "#1a2140"], [1, "#2a2e3a"]]); ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 50; i++) circ(rnd(i) * W, rnd(i + 3) * 900, 2, "rgba(255,255,255,0.5)");
  ctx.fillStyle = "#2a2e3a"; ctx.fillRect(0, 1450, W, H);
  for (let i = 0; i < 7; i++) { ctx.fillStyle = "rgba(240,240,240,0.85)"; poly([[60 + i * 140, 1560], [150 + i * 140, 1560], [175 + i * 150, 1760], [70 + i * 150, 1760]], "rgba(240,240,240,0.85)"); }
  ctx.fillStyle = "#f2f2f2"; ctx.fillRect(0, 1500, W, 22);
  ctx.fillStyle = "#2b3140"; ctx.fillRect(520, 1240, 40, 300);
  ctx.fillStyle = "#1c1f26"; rr(370, 420, 340, 840, 60); ctx.fill(); ctx.fillStyle = "#f2b632"; rr(370, 420, 340, 30, 15); ctx.fill();
  let light = o.light || "yellow"; if (o.light === "cycle") light = k < 0.33 ? "green" : k < 0.7 ? "yellow" : "red";
  [["red", 590, "#ff3b3b"], ["yellow", 840, "#ffc21a"], ["green", 1090, "#2fe07a"]].forEach(([n, y, col]) => {
    ctx.fillStyle = "#0b0c10"; ctx.beginPath(); ctx.arc(540, y, 115, Math.PI, 0); ctx.lineTo(655, y - 40); ctx.lineTo(425, y - 40); ctx.fill();
    const on = n === light; circ(540, y, 100, on ? col : "#2a2d33");
    if (on) { glow(540, y, 330, col + "88"); circ(510, y - 30, 26, "rgba(255,255,255,0.5)"); }
  });
  if (o.stamp && k > 0.4) { const p = backOut(clamp((k - 0.4) / 0.2)); ctx.save(); ctx.translate(540, 1380); ctx.rotate(-0.12); ctx.scale(p, p); let fs = 96; ctx.font = `900 ${fs}px ${FONT}`; while (ctx.measureText(o.stamp).width > 620 && fs > 40) { fs -= 4; ctx.font = `900 ${fs}px ${FONT}`; } const sw = ctx.measureText(o.stamp).width + 80; ctx.strokeStyle = RED; ctx.lineWidth = 14; rr(-sw / 2, -80, sw, 160, 24); ctx.stroke(); big(o.stamp, 0, 6, fs, RED); ctx.restore(); }
};

// ── 9. Mapa de Colombia con ruta ──
const COL = [[-77.36, 8.67], [-76.86, 8.62], [-76.75, 8.0], [-76.42, 8.6], [-75.9, 9.1], [-75.6, 9.45], [-75.55, 10.4], [-75.25, 10.8], [-74.85, 11.1], [-74.25, 11.25], [-73.3, 11.3], [-72.6, 11.7], [-72.15, 12.2], [-71.7, 12.45], [-71.15, 12.1], [-71.3, 11.8], [-72.25, 11.15], [-72.5, 10.4], [-72.95, 9.8], [-73.05, 9.15], [-72.75, 8.6], [-72.45, 7.9], [-72.2, 7.35], [-71.65, 7.05], [-70.65, 7.08], [-69.95, 6.95], [-69.35, 6.1], [-68.5, 6.2], [-67.5, 6.2], [-67.6, 5.6], [-67.85, 4.7], [-67.75, 3.85], [-67.3, 3.4], [-67.85, 2.85], [-67.35, 2.25], [-67.1, 1.75], [-66.87, 1.22], [-67.6, 2.0], [-68.2, 1.75], [-69.45, 1.07], [-69.12, 0.65], [-70.05, 0.6], [-70.05, -0.15], [-69.4, -1.15], [-69.95, -4.22], [-70.72, -3.78], [-70.05, -2.7], [-71.5, -2.3], [-72.9, -2.45], [-73.6, -1.3], [-74.8, -0.3], [-75.3, -0.1], [-77.0, 0.4], [-77.65, 0.82], [-78.85, 1.45], [-78.4, 2.6], [-77.75, 3.35], [-77.3, 3.9], [-77.45, 4.6], [-77.35, 5.6], [-77.55, 6.6], [-77.9, 7.2], [-77.75, 7.7]];
const CITY = { bogota: [-74.07, 4.71, "Bogotá"], medellin: [-75.57, 6.24, "Medellín"], cali: [-76.53, 3.45, "Cali"], cartagena: [-75.51, 10.39, "Cartagena"], santamarta: [-74.2, 11.24, "Santa Marta"], barranquilla: [-74.8, 10.96, "Barranquilla"], bucaramanga: [-73.12, 7.12, "Bucaramanga"], villavicencio: [-73.63, 4.14, "Villavicencio"], pasto: [-77.28, 1.21, "Pasto"], itagui: [-75.6, 6.17, "Itagüí"] };
const mp = (lon, lat) => [140 + (lon + 79) * 62, 380 + (12.6 - lat) * 62];
FULL.map = function (t, k, o) {
  ctx.fillStyle = lg(0, 0, 0, H, [[0, "#1d5d8f"], [1, "#0f3a5f"]]); ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) { ctx.strokeStyle = "rgba(255,255,255,0.07)"; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, i * 140 + Math.sin(x * 0.02 + t + i) * 6); ctx.stroke(); }
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.4)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; poly(COL.map(([a, b]) => mp(a, b)), "#cfe3b0"); ctx.restore();
  ctx.strokeStyle = "#7da35f"; ctx.lineWidth = 6; ctx.beginPath(); COL.forEach(([a, b], i) => { const [x, y] = mp(a, b); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.stroke();
  const route = (o.route || []).map((c) => mp(CITY[c][0], CITY[c][1]));
  const pins = o.pins || o.route || [];
  pins.forEach((c) => { const [x, y] = mp(CITY[c][0], CITY[c][1]); circ(x, y, 16, "#d8343d"); circ(x, y, 7, "#fff"); ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = "#fff"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.strokeText(CITY[c][2], x + 28, y); ctx.restore(); txt(CITY[c][2], x + 28, y, 40, INK, "left", 900); });
  if (route.length > 1) {
    const segs = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1])), tot = segs.reduce((a, b) => a + b, 0); let d = easeInOut(clamp(k / 0.8)) * tot;
    ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 12; ctx.setLineDash([22, 14]); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(...route[0]); let pos = route[0], ang = 0;
    for (let i = 0; i < segs.length; i++) { const a = route[i], b = route[i + 1]; const f = clamp(d / segs[i]); pos = [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; ang = Math.atan2(b[1] - a[1], b[0] - a[0]); ctx.lineTo(...pos); d -= segs[i]; if (d <= 0) break; }
    ctx.stroke(); ctx.setLineDash([]); topMoto(pos[0], pos[1], ang + Math.PI / 2, "#d8343d");
  }
};

// ── 10. Ventanilla de aceite: moto en la pata vs derecha ──
FULL.oil = function (t, k, o) {
  ctx.fillStyle = lg(0, 0, W, H, [[0, "#4a505c"], [0.5, "#7d8592"], [1, "#3a3f49"]]); ctx.fillRect(0, 0, W, H);
  const tilt = (o.tilt === undefined ? 0 : o.tilt) * Math.PI / 180 * easeInOut(clamp(k / 0.35)), cx = 540, cy = 1000, R = 270;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt);
  ctx.fillStyle = lg(-500, -500, 500, 500, [[0, "#b8c0cb"], [1, "#6e7682"]]); ctx.beginPath(); ctx.ellipse(0, 0, 470, 430, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; circ(Math.cos(a) * 410, Math.sin(a) * 370, 22, "#4a505c"); circ(Math.cos(a) * 410, Math.sin(a) * 370, 10, "#2b2f38"); }
  circ(0, 0, R + 28, "#d7dce3"); circ(0, 0, R + 10, "#5d6470");
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = "#e9eef3"; ctx.fillRect(-R, -R, 2 * R, 2 * R);
  // el aceite queda horizontal en el mundo: se contra-rota
  const level = (o.level === undefined ? 10 : o.level) + (o.tilt ? Math.abs(o.tilt) * 9 * easeInOut(clamp(k / 0.35)) : 0);
  ctx.save(); ctx.rotate(-tilt); ctx.fillStyle = lg(0, level, 0, R, [[0, "#f2b632"], [1, "#a66a10"]]); ctx.fillRect(-2 * R, level + Math.sin(t * 3) * 3, 4 * R, 3 * R);
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(-2 * R, level + Math.sin(t * 3) * 3, 4 * R, 8); ctx.restore();
  ctx.restore();
  for (const [y, lab] of [[-80, "MAX"], [80, "MIN"]]) { seg([-R * 0.55, y], [R * 0.55, y], 8, "#d8343d"); txt(lab, R * 0.7, y, 40, "#d8343d"); }
  ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.beginPath(); ctx.ellipse(-110, -150, 90, 30, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  if (o.verdict && k > 0.45) checkX(880, 1420, o.verdict === "ok", 1.6);
  if (o.label) { ctx.save(); ctx.fillStyle = "rgba(16,22,36,0.85)"; rr(190, 560, 700, 110, 30); ctx.fill(); txt(o.label, 540, 616, 56, o.labelCol || "#fff"); ctx.restore(); }
};

// ── 11. Showroom: dos motos naked frente a frente ──
const NAKED = {
  ns: { body: "#4b5262", accent: "#e5484d", fork: "#d7dce3", frame: "#7d8592", trellis: false, lamp: "wolf", exh: "belly", tank: "#5c6476" },
  duke: { body: "#eef0f3", accent: "#2b2f38", fork: "#d9a63a", frame: "#3a3f49", trellis: true, lamp: "split", exh: "side", tank: "#f7f8fa" },
};
function nakedMoto(x, y, s, st, flip) {
  const S2 = NAKED[st] || NAKED.ns; ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  for (const wx of [0, 560]) { circ(wx, 0, 128, "#121418"); circ(wx, 0, 98, "#20232a"); ctx.strokeStyle = S2.accent; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(wx, 0, 96, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 + 0.3; seg([wx, 0], [wx + Math.cos(a) * 92, Math.sin(a) * 92], 12, "#3a3f4a"); } circ(wx, 0, 22, "#c9ced6"); }
  ctx.fillStyle = lg(470, -60, 640, 60, [[0, "#e7ebf0"], [1, "#8e96a2"]]); ctx.beginPath(); ctx.arc(560, 0, 70, 0, Math.PI * 2); ctx.arc(560, 0, 40, 0, Math.PI * 2, true); ctx.fill("evenodd");
  seg([0, 0], [250, -120], 30, "#3a3f49");
  poly([[200, -190], [380, -210], [410, -70], [240, -40]], "#2f333c"); ctx.strokeStyle = "#555c68"; ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(300 + i * 10, -200 + i * 26); ctx.lineTo(395, -190 + i * 26); ctx.stroke(); }
  if (S2.trellis) { ctx.strokeStyle = S2.frame; ctx.lineWidth = 12; ctx.beginPath(); const top = [[470, -340], [400, -300], [330, -270], [250, -240]], bot = [[455, -260], [390, -200], [320, -150], [250, -130]]; ctx.moveTo(...top[0]); top.forEach((p) => ctx.lineTo(...p)); ctx.moveTo(...bot[0]); bot.forEach((p) => ctx.lineTo(...p)); for (let i = 0; i < 4; i++) { ctx.moveTo(...top[i]); ctx.lineTo(...bot[Math.min(3, i)]); if (i < 3) { ctx.moveTo(...top[i + 1]); ctx.lineTo(...bot[i]); } } ctx.stroke(); }
  else seg([470, -340], [250, -140], 34, S2.frame);
  seg([480, -360], [560, 0], 30, S2.fork);
  poly([[250, -300], [320, -385], [470, -385], [500, -320], [470, -280], [300, -265]], S2.tank);
  poly([[470, -385], [530, -330], [500, -230], [430, -250], [470, -280]], S2.body);
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(390, -360, 70, 10, -0.05, 0, Math.PI * 2); ctx.fill();
  poly([[-90, -400], [100, -345], [250, -305], [240, -280], [60, -312], [-60, -360]], S2.body);
  poly([[60, -330], [250, -305], [255, -290], [70, -318]], "#15171c");
  seg([-40, -360], [-20, -210], 8, "#2b2f38"); ctx.fillStyle = "#ff3b47"; rr(-100, -405, 40, 18, 6); ctx.fill();
  if (S2.exh === "belly") poly([[250, -45], [420, -40], [410, 0], [260, -5]], "#1b1d22"); else { poly([[120, -190], [250, -170], [245, -120], [130, -140]], "#8e96a2"); }
  seg([440, -430], [520, -410], 12, "#2b2f38"); seg([470, -425], [450, -490], 6, "#2b2f38"); ctx.fillStyle = "#2b2f38"; ctx.beginPath(); ctx.ellipse(445, -505, 26, 16, -0.3, 0, Math.PI * 2); ctx.fill();
  if (S2.lamp === "wolf") { poly([[505, -340], [560, -330], [550, -290], [510, -300]], "#dfe8f5"); glow(545, -315, 80, "rgba(220,235,255,0.45)"); }
  else { ctx.fillStyle = "#dfe8f5"; rr(520, -360, 22, 40, 8); ctx.fill(); rr(520, -312, 22, 40, 8); ctx.fill(); glow(540, -320, 90, "rgba(220,235,255,0.45)"); }
  ctx.strokeStyle = "#1f232b"; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(560, 0, 150, -2.4, -1.0); ctx.stroke();
  ctx.restore();
}
FULL.vs = function (t, k, o) {
  ctx.fillStyle = lg(0, 0, 0, H, [[0, "#05070d"], [0.7, "#121827"], [1, "#0a0d15"]]); ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) circ(rnd(i) * W, rnd(i + 5) * 1200, 1.6, "rgba(255,255,255,0.35)");
  const single = o.single, xs = single ? [540] : [270, 810];
  xs.forEach((x) => { ctx.fillStyle = lg(0, 0, 0, 1400, [[0, "rgba(255,240,200,0.28)"], [1, "rgba(255,240,200,0)"]]); poly([[x - 60, 0], [x + 60, 0], [x + 360, 1400], [x - 360, 1400]], ctx.fillStyle); });
  ctx.fillStyle = lg(0, 1330, 0, H, [[0, "#1d2232"], [1, "#07090f"]]); ctx.fillRect(0, 1330, W, H);
  xs.forEach((x) => { ctx.fillStyle = "rgba(255,220,150,0.22)"; ctx.beginPath(); ctx.ellipse(x, 1340, 300, 40, 0, 0, Math.PI * 2); ctx.fill(); });
  const ent = easeOut(clamp(k / 0.3)), sc = single ? 0.95 : 0.62;
  const motos = single ? [[o.a || "ns", 540, false]] : [[o.a || "ns", lerp(-300, 270, ent), false], [o.b || "duke", lerp(1380, 810, ent), true]];
  motos.forEach(([st, x]) => glow(x, 1050, 420, "rgba(255,225,160,0.32)"));
  motos.forEach(([st, x, flip]) => {
    const ox = 280 * sc; nakedMoto(x + (flip ? ox : -ox), 1210, sc, st, flip);
    ctx.save(); ctx.globalAlpha = 0.14; ctx.translate(0, 1340 * 2 + 0); ctx.scale(1, -1); nakedMoto(x + (flip ? ox : -ox), 1340 + 130 * sc, sc, st, flip); ctx.restore();
  });
  const labs = single ? [o.la] : [o.la, o.lb];
  labs.forEach((l, i) => { if (l) { ctx.fillStyle = "rgba(16,22,36,0.85)"; rr(xs[i] - 220, 1430, 440, 100, 26); ctx.fill(); txt(l, xs[i], 1482, 52, "#fff"); } });
  if (o.stats) o.stats.forEach((s, i) => { if (k > 0.35 + i * 0.15) big(s, xs[i], 760, 110, "#ffd23f", "#0a0d15"); });
  if (!single && o.vs !== false) { const p = backOut(clamp((k - 0.2) / 0.2)); if (p > 0) { ctx.save(); ctx.translate(540, 1000); ctx.scale(p, p); circ(0, 0, 95, "#ffd23f"); big("VS", 0, 6, 86, INK); ctx.restore(); } }
  if (o.owner && k > 0.25) { const p = backOut(clamp((k - 0.25) / 0.2)); ctx.save(); ctx.translate(540, 700); ctx.scale(p, p); ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-270, 200); ctx.lineTo(-270, 120); ctx.lineTo(270, 120); ctx.lineTo(270, 200); ctx.stroke(); ctx.fillStyle = "#ffd23f"; rr(-230, 0, 460, 110, 30); ctx.fill(); big(o.owner, 0, 58, 70, INK); ctx.restore(); }
};

// ── 12. Casco con viento + decibelímetro ──
FULL.db = function (t, k, o) {
  skyBg(1300); if (WD.sun) glow(820, 380, 260, WD.sun + "88");
  ctx.save(); ctx.strokeStyle = "rgba(235,245,255,0.7)"; ctx.lineWidth = 8; ctx.lineCap = "round";
  for (let i = 0; i < 12; i++) { const y = 600 + rnd(i) * 650, x = W - ((t * 1600 + rnd(i + 1) * 2200) % 2200), l = 220 + rnd(i + 2) * 220; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + l * 0.4, y - 20, x + l * 0.7, y + 20, x + l, y); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.translate(430, 880); ctx.rotate(Math.sin(t * 20) * 0.006);
  ctx.fillStyle = lg(0, -280, 0, 280, [[0, "#f4f5f7"], [1, "#c3c8d0"]]); ctx.beginPath(); ctx.arc(0, 0, 280, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#d8343d"; ctx.beginPath(); ctx.moveTo(-270, -40); ctx.quadraticCurveTo(-30, -220, 260, -110); ctx.lineTo(272, -50); ctx.quadraticCurveTo(-30, -150, -265, 40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#1b2433"; ctx.beginPath(); ctx.moveTo(70, -50); ctx.quadraticCurveTo(300, -50, 280, 80); ctx.quadraticCurveTo(220, 150, 50, 110); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#2b2f38"; rr(-80, 190, 260, 90, 34); ctx.fill();
  ctx.restore();
  for (let i = 0; i < 4; i++) { const p = (t * 1.5 + i / 4) % 1; ctx.strokeStyle = `rgba(255,90,95,${1 - p})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(250, 900, 60 + p * 260, Math.PI * 0.7, Math.PI * 1.3); ctx.stroke(); }
  // decibelímetro
  const cx = 540, cy = 1470, R = 220, a0 = Math.PI, a1 = Math.PI * 2, mn = 40, mx = 120, ang = (v) => a0 + (a1 - a0) * (v - mn) / (mx - mn);
  ctx.fillStyle = "rgba(16,22,36,0.9)"; rr(cx - 280, cy - 270, 560, 330, 40); ctx.fill();
  ctx.lineWidth = 36; for (const [f, to, col] of [[40, 70, GREEN], [70, 85, YEL], [85, 120, RED]]) { ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(cx, cy, R - 20, ang(f), ang(to)); ctx.stroke(); }
  const v = lerp(o.from || 50, o.to || 92, easeInOut(clamp(k / 0.6))) + Math.sin(t * 25) * 1.2;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang(v)); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(-14, -9); ctx.lineTo(R - 30, 0); ctx.lineTo(-14, 9); ctx.closePath(); ctx.fill(); ctx.restore();
  circ(cx, cy, 22, "#fff"); txt(Math.round(v) + " dB", cx, cy - 80, 72, v >= 85 ? "#ff8a8a" : "#fff");
};
FULL.blank = function () { ctx.fillStyle = "#0d1220"; ctx.fillRect(0, 0, W, H); };

// ───────── Tarjetas nuevas (860×860) ─────────
CARDS.ladder = function (k, t, o) {
  ctx.fillStyle = "#e9e0cc"; ctx.fillRect(0, 0, 860, 860);
  if (o.title) txt(o.title, 430, 70, 46, INK);
  const items = o.items || [], n = items.length, maxV = Math.max(...items.map((i) => i[1])), bw = 680 / n;
  items.forEach(([lab, v, txtv, col], i) => {
    const p = easeOut(clamp((k - i * 0.12) / 0.25)), h = 520 * v / maxV * p, x = 90 + i * bw + bw * 0.12, w = bw * 0.76;
    ctx.fillStyle = col || (o.hi === i ? RED : "#4a6fa5"); rr(x, 720 - h, w, h, 14); ctx.fill();
    txt(lab, x + w / 2, 770, 32, INK, "center", 800);
    if (p > 0.6) txt(txtv, x + w / 2, 720 - h - 34, n > 4 ? 30 : 38, o.hi === i ? RED : INK);
  });
  seg([70, 722], [790, 722], 6, INK);
};
CARDS.ticket = function (k, t, o) {
  ctx.fillStyle = "#fbfaf5"; ctx.fillRect(0, 0, 860, 860);
  ctx.fillStyle = "#1d2a44"; ctx.fillRect(0, 0, 860, 140); txt("ORDEN DE COMPARENDO", 430, 72, 48, "#fff");
  for (let i = 0; i < 8; i++) { ctx.fillStyle = "#dcdbd3"; ctx.fillRect(60, 200 + i * 60, 740, 4); }
  txt("CÓDIGO " + (o.code || "D04"), 70, 230, 40, INK, "left"); ctx.font = `700 34px ${FONT}`;
  (o.desc || []).forEach((l, i) => txt(l, 70, 310 + i * 52, 34, "#3a4152", "left", 700));
  txt("VALOR", 70, 560, 34, "#7a8292", "left", 800); txt(o.value || "", 70, 640, 92, RED, "left");
  if (o.discount && k > 0.5) { const p = backOut(clamp((k - 0.5) / 0.2)); ctx.save(); ctx.translate(690, 470); ctx.scale(p, p); circ(0, 0, 100, GREEN); big(o.discount, 0, 6, 60, "#fff"); ctx.restore(); }
  if (o.stamp && k > 0.35) { const p = backOut(clamp((k - 0.35) / 0.15)); ctx.save(); ctx.translate(560, 420); ctx.rotate(-0.25); ctx.scale(p, p); ctx.strokeStyle = "rgba(229,72,77,0.85)"; ctx.lineWidth = 12; rr(-200, -70, 400, 140, 20); ctx.stroke(); big(o.stamp, 0, 6, 70, "rgba(229,72,77,0.85)"); ctx.restore(); }
};
CARDS.checklist = function (k, t, o) {
  ctx.fillStyle = "#e9e0cc"; ctx.fillRect(0, 0, 860, 860);
  if (o.title) txt(o.title, 430, 80, 50, INK);
  (o.items || []).forEach((it, i) => {
    const y = 190 + i * 128, on = i < (o.n || 0), cur = i === (o.n || 0) - 1;
    ctx.fillStyle = cur ? "#fff6d6" : "rgba(255,255,255,0.55)"; rr(50, y - 52, 760, 104, 24); ctx.fill();
    if (cur) { ctx.strokeStyle = YEL; ctx.lineWidth = 6; rr(50, y - 52, 760, 104, 24); ctx.stroke(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 6; rr(80, y - 30, 60, 60, 12); ctx.stroke();
    if (on) { const p = cur ? easeOut(clamp(k / 0.3)) : 1; ctx.save(); ctx.globalAlpha = p; ctx.strokeStyle = GREEN; ctx.lineWidth = 14; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(90, y); ctx.lineTo(108, y + 20); ctx.lineTo(140, y - 26); ctx.stroke(); ctx.restore(); }
    txt(it, 175, y + 2, 44, on ? INK : "#9a917f", "left", 900);
  });
};
CARDS.stats = function (k, t, o) {
  ctx.fillStyle = "#101624"; ctx.fillRect(0, 0, 860, 860);
  txt(o.a || "", 230, 90, 50, "#fff"); txt(o.b || "", 630, 90, 50, "#fff"); circ(430, 90, 44, YEL); txt("VS", 430, 94, 40, INK);
  (o.rows || []).forEach(([lab, va, vb, na, nb], i) => {
    const y = 250 + i * 190, p = easeOut(clamp((k - i * 0.15) / 0.3)), mxv = Math.max(na, nb);
    txt(lab, 430, y - 50, 36, "#9fb0c8", "center", 800);
    ctx.fillStyle = na >= nb ? "#3ee07a" : "#4a6fa5"; rr(410 - 330 * na / mxv * p, y, 330 * na / mxv * p, 56, 18); ctx.fill();
    ctx.fillStyle = nb >= na ? "#3ee07a" : "#4a6fa5"; rr(450, y, 330 * nb / mxv * p, 56, 18); ctx.fill();
    if (p > 0.7) { txt(va, 410 - 330 * na / mxv - 10, y + 100, 44, "#fff", "left"); txt(vb, 450 + 330 * nb / mxv + 10, y + 100, 44, "#fff", "right"); }
  });
};
CARDS.clutch = function (k, t, o) {
  ctx.fillStyle = o.mode === "slip" ? "#2a1616" : "#e9e0cc"; ctx.fillRect(0, 0, 860, 860);
  const slip = o.mode === "slip", heat = slip ? clamp(k * 1.4) : 0;
  for (let i = 0; i < 9; i++) { const x = 170 + i * 60 + (slip && i % 2 ? Math.sin(t * 40 + i) * 6 : 0), fr = i % 2 === 1;
    ctx.fillStyle = fr ? mix("#8a5a32", "#ff5a2a", heat) : mix("#c9ced6", "#ff9a6a", heat * 0.6); rr(x, 200, fr ? 40 : 28, 420, 10); ctx.fill(); }
  if (slip) { glow(430, 410, 360, `rgba(255,90,40,${0.45 * heat})`); for (let i = 0; i < 14; i++) { const p = (t * 2 + rnd(i)) % 1; circ(200 + rnd(i + 1) * 460, 620 - p * 480, 5, `rgba(255,200,90,${1 - p})`); } }
  txt(slip ? "LOS DISCOS PATINAN" : "DISCOS APRETADOS", 430, 720, 52, slip ? "#ffb0a0" : INK);
  txt(slip ? "SE CALIENTAN Y SE CRISTALIZAN" : "TRANSMITEN TODA LA FUERZA", 430, 790, 34, slip ? "#ff8a8a" : "#178a4f", "center", 800);
  if (k > 0.6) checkX(760, 130, !slip, 1.1);
};
CARDS.bearing = function (k, t, o) {
  const wet = o.mode === "water"; ctx.fillStyle = wet ? "#d3e6f5" : "#e9e0cc"; ctx.fillRect(0, 0, 860, 860);
  ctx.save(); ctx.translate(430, 420); ctx.rotate(t * 0.6);
  circ(0, 0, 300, "#8e96a2"); circ(0, 0, 250, wet ? "#7fb2e0" : "#e0b552"); circ(0, 0, 160, "#b5bcc7"); circ(0, 0, 110, wet ? "#d3e6f5" : "#e9e0cc");
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; circ(Math.cos(a) * 205, Math.sin(a) * 205, 40, "#dfe4ea"); if (wet && k > 0.3) circ(Math.cos(a) * 205 + 10, Math.sin(a) * 205 + 8, 16 * clamp((k - 0.3) * 2), "#a4532a"); }
  ctx.restore();
  txt(wet ? "ENTRA AGUA = ÓXIDO" : "RODAMIENTO CON GRASA", 430, 790, 46, wet ? "#0d3f73" : INK);
  if (wet) for (let i = 0; i < 8; i++) { const p = (t * 1.5 + rnd(i)) % 1; circ(200 + rnd(i + 2) * 460, 60 + p * 300, 10, `rgba(60,140,220,${1 - p})`); }
};
CARDS.octane = function (k, t, o) {
  ctx.fillStyle = "#e9e0cc"; ctx.fillRect(0, 0, 860, 860);
  [["TU MOTO 125", 230, 0.55, "CORRIENTE", GREEN], ["ALTA COMPRESIÓN", 630, 0.82, "EXTRA", "#c98a12"]].forEach(([lab, x, comp, fuel, col], i) => {
    const p = easeOut(clamp((k - i * 0.2) / 0.3)), py = lerp(560, 560 - 300 * comp, (Math.sin(t * 4 + i) * 0.5 + 0.5) * p);
    ctx.fillStyle = "#6e7682"; rr(x - 120, 160, 240, 520, 20); ctx.fill(); ctx.fillStyle = "#f4f6f9"; rr(x - 95, 180, 190, 480, 14); ctx.fill();
    ctx.fillStyle = "rgba(242,182,50,0.35)"; ctx.fillRect(x - 95, 180, 190, py - 180);
    ctx.fillStyle = "#9aa1ad"; rr(x - 95, py, 190, 90, 10); ctx.fill(); seg([x, py + 90], [x, 690], 26, "#6e7682");
    txt(lab, x, 110, 34, INK); ctx.fillStyle = col; rr(x - 150, 720, 300, 80, 24); ctx.fill(); txt(fuel, x, 762, 42, "#fff");
  });
};
