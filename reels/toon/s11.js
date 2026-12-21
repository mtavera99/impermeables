// Serie · DÚO DON RIGO + EL PARCE — "¿Hasta que se rebose?" (Reel 65 rehecho, sin número de capítulo, SIN producto).
// Mundo: una bomba de gasolina de barrio, de día (marquesina verde y amarilla, islas con surtidores, el de la bomba con gorra).
// Tomas nuevas frente al r65 viejo (que era solo el tanque en corte): plano general con los dos personajes y el de la bomba,
// Don Rigo entrando al cuadro, primer plano del Parce confundido, viñeta doble "6 a. m. / mediodía" con el tanque transparente,
// acercamiento a la tapa con el respiradero que gotea y la mancha, el charco con la plata y el "clic" de la pistola en primer plano.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420", GAS = "#f2b233", GASD = "#d9901a", VERDE = "#1f8a4c", AMA = "#ffd23f";

function bomba(t, o = {}) { // marquesina, cielo, isla y piso de concreto
  const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, "#5fb4f0"); g.addColorStop(1, "#d9efff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (o.sol !== false) { glow(900, 470, 230, "rgba(255,215,90,0.5)"); circ(900, 470, 70, AMA); }
  // edificios de fondo
  [[0, 900, 220, "#e8d6b5"], [200, 960, 180, "#f0b98a"], [760, 930, 200, "#cfe0c8"], [930, 880, 200, "#e7c3c9"]].forEach(([x, y, w, c]) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, 400); ctx.fillStyle = "rgba(40,60,90,0.25)"; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) ctx.fillRect(x + 24 + i * 60, y + 30 + j * 90, 36, 50); });
  ctx.fillStyle = "#c8ced8"; ctx.fillRect(0, 1260, W, H - 1260); // piso
  ctx.strokeStyle = "rgba(0,0,0,0.07)"; ctx.lineWidth = 5; for (let x = -300; x < W + 300; x += 200) { ctx.beginPath(); ctx.moveTo(x, 1260); ctx.lineTo(x + (x - 540) * 0.8, H); ctx.stroke(); }
  ctx.fillStyle = "rgba(60,60,70,0.18)"; ctx.beginPath(); ctx.ellipse(380, 1840, 140, 22, 0, 0, Math.PI * 2); ctx.fill(); // mancha vieja de aceite en el piso
  ctx.fillStyle = "#9aa2ae"; rr(560, 1250, 520, 46, 14); ctx.fill(); ctx.fillStyle = AMA; for (let i = 0; i < 6; i++) ctx.fillRect(580 + i * 86, 1254, 40, 38); // isla
  if (o.techo === false) return;
  // marquesina (verde con franja amarilla), por debajo de los subtítulos
  ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(0, 610, W, 26);
  ctx.fillStyle = VERDE; ctx.fillRect(0, 430, W, 180); ctx.fillStyle = AMA; ctx.fillRect(0, 540, W, 40); ctx.fillStyle = "#14663a"; ctx.fillRect(0, 580, W, 30);
  ctx.fillStyle = "#fff"; ctx.font = `900 64px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("ESTACIÓN DE SERVICIO", 540, 488);
  ctx.fillStyle = "#e6e9ee"; [90, 990].forEach((x) => { ctx.fillRect(x - 28, 610, 56, 660); ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.strokeRect(x - 28, 610, 56, 660); ctx.fillStyle = AMA; ctx.fillRect(x - 28, 1150, 56, 40); ctx.fillStyle = "#e6e9ee"; });
}
function surtidor(x, y, s, t, o = {}) { // máquina dispensadora con pantalla y la manguera
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.beginPath(); ctx.ellipse(0, 4, 170, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = OUT; rr(-140, -700, 280, 710, 30); ctx.fill(); ctx.fillStyle = "#f4f6f9"; rr(-130, -690, 260, 690, 24); ctx.fill();
  ctx.fillStyle = VERDE; rr(-130, -690, 260, 96, 24); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("CORRIENTE", 0, -642);
  ctx.fillStyle = "#14261a"; rr(-100, -570, 200, 120, 12); ctx.fill(); ctx.fillStyle = "#5dff8f"; ctx.font = `800 ${(o.pantalla || "").length > 8 ? 34 : 44}px ${FONT}`; ctx.fillText(o.pantalla || "0,00", 0, -510);
  ctx.fillStyle = "#cfd5de"; rr(-100, -420, 200, 160, 12); ctx.fill(); ctx.fillStyle = "#8a93a1"; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { rr(-80 + i * 60, -404 + j * 50, 40, 36, 6); ctx.fill(); }
  ctx.fillStyle = AMA; rr(-130, -120, 260, 60, 0); ctx.fill();
  ctx.restore();
}
function pistola(x, y, s, rot, o = {}) { // pistola verde: pico hacia la izquierda; (x, y) = punta del pico
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot);
  if (o.manguera) { ctx.strokeStyle = OUT; ctx.lineWidth = 40; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(330, 10); ctx.bezierCurveTo(500, 40, o.manguera[0], o.manguera[1] - 200, o.manguera[0], o.manguera[1]); ctx.stroke(); ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 28; ctx.stroke(); }
  ctx.fillStyle = OUT; rr(0, -20, 190, 40, 16); ctx.fill(); ctx.fillStyle = "#b9c2cf"; rr(6, -14, 180, 28, 12); ctx.fill(); // pico
  rellenoM(() => { ctx.beginPath(); rr(170, -70, 190, 110, 30); }, "#2a9d55", 260, 200, 0.3, 0.15, 10); // cuerpo
  ctx.strokeStyle = OUT; ctx.lineWidth = 14; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(200, 40); ctx.quadraticCurveTo(250, 110 - (o.clic || 0) * 34, 320, 40); ctx.stroke(); // gatillo
  ctx.strokeStyle = "#e2e6ec"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(214, 52); ctx.quadraticCurveTo(250, 100 - (o.clic || 0) * 34, 304, 52); ctx.stroke();
  ctx.restore();
}
function manguera(o = {}) { // de la pistola (en la boca del tanque) al surtidor
  ctx.save(); ctx.strokeStyle = OUT; ctx.lineWidth = 30; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(777, 1385); ctx.bezierCurveTo(880, 1440, 820, 1120, 842, 1040); ctx.stroke(); ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 20; ctx.stroke(); ctx.restore(); }
function boca() { ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(596, 1478, 30, 11, -0.05, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#b9c2cf"; ctx.beginPath(); ctx.ellipse(596, 1476, 24, 7, -0.05, 0, Math.PI * 2); ctx.fill(); }
function chorro(x, y, len, t, k) { // gasolina que se rebosa y escurre por el costado hasta el piso
  if (k <= 0) return; const L = len * k; ctx.save(); ctx.fillStyle = GAS; ctx.strokeStyle = GASD; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x - 22, y); ctx.quadraticCurveTo(x - 70, y + 20, x - 80, y + Math.min(L, 120)); ctx.lineTo(x - 82, y + L); ctx.lineTo(x - 60, y + L); ctx.lineTo(x - 56, y + Math.min(L, 110)); ctx.quadraticCurveTo(x - 50, y + 26, x + 4, y + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) { const p = (t * 1.8 + i / 4) % 1; ctx.beginPath(); ctx.ellipse(x - 72, y + L + p * 160, 10, 16, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore(); }
function charco(x, y, r, k, t) { if (k <= 0) return; ctx.save(); ctx.fillStyle = "rgba(242,178,51,0.8)"; ctx.beginPath(); ctx.ellipse(x, y, r * k, r * 0.22 * k, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.beginPath(); ctx.ellipse(x - r * 0.25 * k, y - 6, r * 0.4 * k, 6, 0, 0, Math.PI * 2); ctx.fill();
  const grad = ctx.createLinearGradient(x - r, y, x + r, y); grad.addColorStop(0, "rgba(255,80,200,0.25)"); grad.addColorStop(0.5, "rgba(80,220,255,0.25)"); grad.addColorStop(1, "rgba(255,240,80,0.25)"); ctx.fillStyle = grad; ctx.beginPath(); ctx.ellipse(x + r * 0.2 * k, y + 4, r * 0.5 * k, r * 0.08 * k, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
function billete(x, y, rot, a = 1, s = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = OUT; rr(-66, -34, 132, 68, 10); ctx.fill(); ctx.fillStyle = "#7fd38a"; rr(-60, -28, 120, 56, 8); ctx.fill(); ctx.fillStyle = "#2f7d3b"; ctx.font = `900 36px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("$", 0, 2); ctx.restore(); }
function olor(x, y, t, k, n = 3, col = "120,200,90") { if (k <= 0) return; for (let i = 0; i < n; i++) { const p = (t * 0.6 + i / n) % 1; ctx.strokeStyle = `rgba(${col},${0.85 * (1 - p) * k})`; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); const x0 = x + (i - (n - 1) / 2) * 90; for (let j = 0; j <= 10; j++) { const yy = y - p * 260 - j * 20; ctx[j ? "lineTo" : "moveTo"](x0 + Math.sin(j * 0.9 + t * 4 + i) * 22, yy); } ctx.stroke(); } }
function estrella(x, y, k, txt, col = "#e53935", s = 1) { if (k <= 0 || k >= 1.6) return; ctx.save(); ctx.translate(x, y); const e = backOut(Math.min(1, k)) * s; ctx.scale(e, e); ctx.fillStyle = "#fff"; ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = i % 2 ? 78 : 120; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.font = `900 50px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, 0, 4); ctx.restore(); }
function cartel(y, l1, l2, k, o = {}) { if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.rotate(o.rot ?? -0.03); const e = backOut(Math.min(1, k)); ctx.scale(e, e);
  ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-440, -128, 900, 276, 44); ctx.fill(); ctx.fillStyle = o.bg || "#1e2230"; rr(-450, -138, 900, 276, 44); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = o.c1 || "#fff"; ctx.font = `900 ${o.s1 || 60}px ${FONT}`; ctx.fillText(l1, 0, -48); ctx.fillStyle = o.c2 || AMA; ctx.font = `900 ${o.s2 || 70}px ${FONT}`; ctx.fillText(l2, 0, 48); ctx.restore(); }
function sello(k) { // identidad del dúo (sin número de capítulo)
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(0, 1570 + (1 - easeOut(k)) * 120);
  ctx.fillStyle = "rgba(0,0,0,0.35)"; rr(70, 96, 940, 150, 34); ctx.fill(); ctx.fillStyle = AMA; rr(60, 84, 940, 150, 34); ctx.fill();
  ctx.fillStyle = "#1e2230"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = `900 50px ${FONT}`; ctx.fillText("DON RIGO & EL PARCE", 100, 132);
  ctx.font = `700 38px ${FONT}`; ctx.fillText("En la bomba ⛽", 100, 196); ctx.restore(); }
function gorraBomba(hx, hy, s) { ctx.save(); ctx.translate(hx, hy); ctx.scale(s, s); ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(0, 0, 150, 92, 0, Math.PI, Math.PI * 2); ctx.fill(); ctx.fillStyle = VERDE; ctx.beginPath(); ctx.ellipse(0, 0, 140, 84, 0, Math.PI, Math.PI * 2); ctx.fill(); ctx.fillStyle = OUT; rr(-160, -10, 320, 26, 13); ctx.fill(); ctx.fillStyle = "#14663a"; rr(40, -6, 180, 20, 10); ctx.fill(); ctx.fillStyle = AMA; circ(0, -52, 22, AMA); ctx.restore(); }
// el de la bomba: muñeco "cliente" con gorra verde (no habla)
function elDeLaBomba(x, y, s, t, o = {}) { rigoPro(x, y, s, t, Object.assign({ cliente: true, mood: "feliz", armL: "abajo", armR: "abajo", look: [-0.6, 0], talk: 0 }, o)); }
// tanque transparente (para la viñeta): forma de tanque de moto, nivel 0..1 (1 = hasta la tapa), rebose 0..1
function tanqueVidrio(x, y, s, t, nivel, reb, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const cuerpo = () => { ctx.beginPath(); ctx.moveTo(-260, 80); ctx.bezierCurveTo(-300, -10, -250, -110, -160, -140); ctx.bezierCurveTo(-40, -180, 120, -200, 230, -170); ctx.bezierCurveTo(300, -150, 320, -50, 290, 60); ctx.bezierCurveTo(180, 120, 60, 80, -20, 110); ctx.bezierCurveTo(-120, 140, -200, 120, -260, 80); ctx.closePath(); };
  ctx.save(); cuerpo(); ctx.clip(); ctx.fillStyle = "rgba(220,240,255,0.55)"; ctx.fillRect(-320, -240, 660, 400);
  const ny = lerp(120, -196, nivel); ctx.fillStyle = GAS; ctx.beginPath(); ctx.moveTo(-330, ny); for (let xx = -330; xx <= 330; xx += 30) ctx.lineTo(xx, ny + Math.sin(xx / 50 + t * 5) * 7); ctx.lineTo(330, 200); ctx.lineTo(-330, 200); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 7; i++) { const bx = -220 + rnd(i + 2) * 440, by = ny + 20 + ((t * 90 + i * 40) % 120); if (by < 120) circ(bx, by, 6 + rnd(i) * 7, "rgba(255,255,255,0.45)"); }
  ctx.restore();
  ctx.strokeStyle = OUT; ctx.lineWidth = 12; cuerpo(); ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.beginPath(); ctx.ellipse(40, -150, 150, 16, -0.08, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = OUT; rr(-60, -232, 120, 50, 14); ctx.fill(); ctx.fillStyle = "#b9c2cf"; rr(-52, -226, 104, 38, 10); ctx.fill(); // tapa
  if (o.marca) { ctx.setLineDash([16, 12]); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-250, -150); ctx.lineTo(290, -150); ctx.stroke(); ctx.setLineDash([]); }
  ctx.restore();
  if (reb > 0) chorro(x - 30 * s, y - 210 * s, 300 * s, t, reb);
}

// 1 · gancho: plano general en la bomba. El Parce, brazo arriba: "¡hasta arriba, hasta que se rebose!"; el de la bomba echándole.
SH.d1_gancho = (t, lt, sc) => {
  const z = lerp(1.14, 1.0, easeOut(clamp(lt / 1.5))), kr = tk("rebose!", sc, lt, -0.35, 0.6);
  cam(z, 540, 1500, () => { bomba(t);
    surtidor(960, 1290, 0.82, t, { pantalla: (Math.floor(1000 + lt * 1700)).toLocaleString("es-CO") });
    motoSide(560, 1760, 0.95, t, { noRider: true });
    // el de la bomba detrás de la moto, con la pistola en el tanque
    elDeLaBomba(915, 2010, 0.56, t, { armL: "sostiene" }); gorraBomba(915, 2010 - 0.56 * 1175, 0.56);
    boca(); manguera(); pistola(590, 1468, 0.62, -0.45);
    chorro(600, 1468, 250, t, kr); charco(520, 1772, 190, kr, t);
    parcePro(230, 1990, 0.66, t, { mood: "feliz", armL: "jarra", armR: "arriba", look: [0.5, -0.2] }); });
  cartel(800, "¿Hasta que", "SE REBOSE? ⛽", clamp(lt / 0.25));
};
// 2 · Don Rigo entra al cuadro regañando; la plata vuela del surtidor
SH.d1_quieto = (t, lt, sc) => {
  const kw = easeOut(clamp(lt / 0.7)), kp = tk("plata", sc, lt, -0.25, 0.4), kb = tk("bomba?", sc, lt, -0.3, 0.4);
  bomba(t); surtidor(960, 1290, 0.82, t, { pantalla: "LLENANDO" });
  motoSide(470, 1760, 0.9, t, { noRider: true });
  parcePro(200, 1990, 0.62, t, { mood: "susto", armL: "abajo", armR: "abajo", look: [0.8, 0] });
  rigoPro(lerp(1250, 790, kw), 2030, 0.66, t, { mood: "bravo", armL: "regana", armR: kp > 0 ? "senala" : "jarra", look: [-0.8, 0], walk: kw < 1 ? lt * 9 : null });
  if (kp > 0) for (let i = 0; i < 6; i++) { const p = (t * 0.7 + i / 6) % 1; billete(960 - 40 + Math.sin(t * 2 + i) * 160 - p * 260, 820 + p * 520 - Math.sin(p * Math.PI) * 120, Math.sin(t * 4 + i) * 0.6, kp * (1 - p * 0.5), 0.9); }
  tag(540, 760, "✋ “¡Quieto ahí, mijo!”", clamp(lt / 0.3) * (1 - kp), { size: 52, bg: "#e53935", col: "#fff" });
  tag(540, 760, "💸 ¿Regalarle plata al de la bomba?", kp, { size: 46, bg: AMA });
  sello(clamp((lt - 0.3) / 0.4) * (1 - kb));
};
// 3 · primer plano del Parce confundido: "si así me rinde más"
SH.d1_rinde = (t, lt, sc) => {
  const km = tk("rinde", sc, lt, -0.3, 0.4);
  cam(1.55, 360, 1400, () => { bomba(t, { techo: false }); motoSide(700, 1760, 0.9, t, { noRider: true }); parcePro(330, 1990, 0.66, t, { mood: "guino", armL: "jarra", armR: "pulgar", look: [0.3, -0.2] }); });
  ctx.save(); ctx.translate(760, 780); const e = backOut(km); ctx.scale(e, e); ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(10, 14, 250, 150, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#fff"; ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, 0, 250, 150, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  [[-200, 160, 34], [-250, 230, 20]].forEach(([bx, by, r]) => { ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
  ctx.fillStyle = "#1e2230"; ctx.font = `900 50px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Más gasolina =", 0, -36); ctx.fillStyle = "#2a9d55"; ctx.fillText("¿me rinde más? 🤔", 0, 36); ctx.restore();
};
// 4 · Don Rigo explica: viñeta doble (6 a. m. / mediodía) → respiradero que gotea → mancha → olor
SH.d1_expande = (t, lt, sc) => {
  const kc = tk("calor", sc, lt, -0.2, 1.6), kt = tk("tapa,", sc, lt, -0.1, 0.35), ke = tk("espacio", sc, lt, -0.2, 0.35), kr = tk("respiradero:", sc, lt, -0.35, 0.4),
    km = tk("pintura", sc, lt, -0.3, 0.9), ko = tk("oliendo", sc, lt, -0.35, 0.4);
  if (kr <= 0) { // viñeta doble
    ctx.fillStyle = "#1e2230"; ctx.fillRect(0, 0, W, H);
    const pan = (x0, titulo, col, cuerpo) => { ctx.save(); ctx.beginPath(); rr(x0, 430, 500, 1060, 30); ctx.clip(); const g = ctx.createLinearGradient(0, 430, 0, 1490); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); ctx.fillStyle = g; ctx.fillRect(x0, 430, 500, 1060); cuerpo(x0 + 250); ctx.restore();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 10; rr(x0, 430, 500, 1060, 30); ctx.stroke(); ctx.fillStyle = "#fff"; rr(x0 + 60, 470, 380, 90, 24); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `900 52px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(titulo, x0 + 250, 516); };
    ctx.save(); const zp = lerp(1, 1.16, easeInOut(clamp((lt - tt("tapa,", sc, -0.3)) / 1.2))); ctx.translate(800, 800); ctx.scale(zp, zp); ctx.translate(-800, -800);
    pan(30, "6 a. m. 🌅", ["#ffcf9e", "#ffe9cf"], (cx) => { circ(cx + 150, 680, 50, "#ffb347"); tanqueVidrio(cx, 1060, 0.72, t, 0.97, 0, { marca: true }); });
    const sube = easeInOut(kc);
    pan(550, "Mediodía ☀️", ["#ffb03a", "#ffe08a"], (cx) => { glow(cx + 130, 700, 200, "rgba(255,240,120,0.8)"); circ(cx + 130, 700, 70, "#fff2a8");
      for (let i = 0; i < 3; i++) { const p = (t * 0.8 + i / 3) % 1; ctx.strokeStyle = `rgba(255,90,30,${0.7 * (1 - p)})`; ctx.lineWidth = 9; ctx.beginPath(); const x1 = cx - 120 + i * 120; ctx.moveTo(x1, 1400 - p * 120); ctx.bezierCurveTo(x1 + 26, 1370 - p * 120, x1 - 26, 1340 - p * 120, x1, 1310 - p * 120); ctx.stroke(); }
      tanqueVidrio(cx, 1060, 0.72, t, lerp(0.97, 1.08, sube), clamp(sube * 1.4 - 0.4)); });
    ctx.restore();
    tag(540, 1620, "🌡️ Con el calor, la gasolina SE EXPANDE", tk("expande", sc, lt, -0.2, 0.4), { size: 44, bg: "#ff8a3d", col: "#fff" });
    estrella(800, 1270, kt * (1 - ke * 0.0), "¡LLENO!", "#e53935", 0.9);
    tag(540, 1760, "❌ Sin espacio pa' crecer", ke, { size: 46, bg: "#fff" });
  } else { // acercamiento a la tapa del tanque de la moto: gotea por el respiradero, mancha y olor
    const z = lerp(2.3, 2.0, easeOut(clamp((lt - tt("respiradero:", sc, -0.4)) / 3)));
    cam(ko > 0 ? 1.0 : z, ko > 0 ? 560 : 639, ko > 0 ? 1500 : 1730, () => { bomba(t); motoSide(560, 1760, 0.95, t, { noRider: true });
      const mx = 560 + 20 * 0.95, my = 1760 - 290 * 0.95; // tapa del tanque
      chorro(mx + 30, my + 6, 140, t, kr); // escurre por el respiradero
      if (km > 0) { ctx.fillStyle = `rgba(150,90,20,${0.6 * km})`; ctx.beginPath(); ctx.ellipse(mx - 10, my + 40, 70 * km, 28 * km, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${0.25 * km})`; ctx.beginPath(); ctx.ellipse(mx - 30, my + 34, 30 * km, 8, 0, 0, Math.PI * 2); ctx.fill(); }
      charco(500, 1772, 150, kr, t);
      if (ko > 0) { parcePro(220, 1990, 0.62, t, { mood: "susto", armL: "abajo", armR: "ojo", look: [0.4, 0] }); rigoPro(880, 2030, 0.62, t, { mood: "bravo", armL: "senala", armR: "jarra", look: [-0.8, 0] }); } });
    if (ko <= 0) { tag(540, 780, "💧 Se sale por el respiradero", kr * clamp(1 - km * 4), { size: 50, bg: "#fff" }); tag(540, 780, "🎨 Le mancha la pintura del tanque", clamp(km * 1.6 - 0.4), { size: 46, bg: "#ff8a3d", col: "#fff" }); }
    olor(220, 1180, t, ko, 3); olor(560, 1300, t, ko, 2);
    tag(540, 780, "👃 Oliendo a gasolina TODO el día", ko, { size: 46, bg: "#2fbf71", col: "#fff" });
  }
};
// 5 · el charco con la plata: "…ya la pagó, mijo"
SH.d1_plata = (t, lt, sc) => {
  const kq = clamp(lt / 0.35), kg = tk("pagó,", sc, lt, -0.3, 0.4);
  ctx.fillStyle = "#c8ced8"; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = "rgba(0,0,0,0.07)"; ctx.lineWidth = 6; for (let y = 0; y < H; y += 220) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y + 60); ctx.stroke(); }
  // vista desde arriba: charco grande con billetes que se hunden
  ctx.save(); ctx.translate(540, 1150); ctx.fillStyle = "rgba(242,178,51,0.85)"; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, r = 400 + Math.sin(a * 5 + 1) * 40 + Math.sin(a * 3) * 30; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.75); } ctx.closePath(); ctx.fill();
  const grad = ctx.createLinearGradient(-300, -200, 300, 200); grad.addColorStop(0, "rgba(255,80,200,0.25)"); grad.addColorStop(0.5, "rgba(80,220,255,0.25)"); grad.addColorStop(1, "rgba(255,240,80,0.25)"); ctx.fillStyle = grad; ctx.beginPath(); ctx.ellipse(40, 20, 260, 130, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  for (let i = 0; i < 7; i++) { const p = clamp(lt / 3 + rnd(i) * 0.3), hx = 300 + rnd(i + 3) * 480, hy = 940 + rnd(i + 7) * 400; billete(hx, hy, rnd(i) * 3 + Math.sin(t * 2 + i) * 0.2, lerp(1, 0.25, p) , lerp(1.2, 0.8, p)); }
  for (let i = 0; i < 6; i++) { const p = (t * 0.9 + i / 6) % 1; ctx.strokeStyle = `rgba(255,255,255,${0.6 * (1 - p)})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(360 + rnd(i) * 360, 1000 + rnd(i + 2) * 300, 20 + p * 70, (20 + p * 70) * 0.4, 0, 0, Math.PI * 2); ctx.stroke(); }
  tag(540, 640, "🤔 “¿Y esa gasolina que se rebosa…?”", kq * (1 - kg), { size: 44, bg: "#fff" });
  cartel(660, "…ya la PAGÓ,", "mijo 💸", kg, { bg: "#e53935", c2: "#fff", s1: 66, s2: 74 });
  // caras en las esquinas (reacción)
  ctx.save(); ctx.beginPath(); ctx.arc(200, 1690, 150, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = OUT; ctx.stroke(); ctx.clip(); parcePro(200, 2400, 0.7, t, { mood: "susto", look: [0.6, -0.3] }); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(880, 1690, 150, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = OUT; ctx.stroke(); ctx.clip(); rigoPro(880, 2470, 0.7, t, { mood: "bravo", look: [-0.6, -0.3] }); ctx.restore();
};
// 6 · el truco: primer plano de la pistola en el tanque; "¡CLIC!" en el primer corte; ✋ no siga apretando
SH.d1_truco = (t, lt, sc) => {
  const kl = clamp(lt / 1.4), kc = tk("corta", sc, lt, -0.15, 0.3), ka = tk("apretando.", sc, lt, -0.35, 0.4);
  bomba(t, { sol: false });
  cam(2.0, 600, 1400, () => { motoSide(560, 1760, 0.95, t, { noRider: true });
    boca(); manguera(); pistola(590, 1468, 0.62, -0.45, { clic: kc > 0 ? 1 : 0 }); });
  // indicador de nivel (vista en corte pequeña)
  ctx.save(); ctx.translate(160, 1060); ctx.fillStyle = "#fff"; rr(-90, -260, 180, 520, 30); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 8; rr(-90, -260, 180, 520, 30); ctx.stroke();
  const niv = lerp(0.35, 0.85, easeOut(Math.min(kl, kc > 0 ? 1 : 0.95))); ctx.fillStyle = GAS; rr(-74, 244 - niv * 488, 148, niv * 488, 20); ctx.fill();
  ctx.setLineDash([12, 10]); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-90, -220); ctx.lineTo(90, -220); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = "#e53935"; ctx.font = `900 30px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("TAPA", 0, -292); ctx.restore();
  estrella(820, 900, kc, "¡CLIC!", "#2a9d55", 1.15);
  tag(540, 700, "✅ Hasta el PRIMER corte", kc * (1 - ka), { size: 52, bg: "#2fbf71", col: "#fff" });
  if (ka > 0) { ctx.save(); ctx.translate(540, 1500); const e = backOut(ka); ctx.scale(e, e); ctx.fillStyle = "#1e2230"; rr(-420, -90, 840, 180, 40); ctx.fill(); ctx.fillStyle = AMA; ctx.font = `900 58px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("✋ No siga apretando", 0, 4); ctx.restore(); }
};
// 7 · CTA: los dos en la moto saliendo de la bomba
SH.d1_cta = (t, lt, sc) => {
  const k = clamp(lt / 0.35), ka = tk("¡hasta", sc, lt, -0.2, 0.35);
  bomba(t); surtidor(960, 1290, 0.82, t, { pantalla: "GRACIAS" });
  motoSide(520, 1760, 0.95, t, { noRider: true }); jineteParce(520, 1760, 0.95, t, { mood: "feliz" });
  rigoPro(860, 2030, 0.6, t, { mood: "feliz", armL: "pulgar", armR: "jarra", look: [-0.7, 0] });
  ctx.save(); ctx.translate(540, 760); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-440, -150, 900, 320, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-450, -160, 900, 320, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 48px ${FONT}`; ctx.fillText("Mándeselo al que le dice", 0, -80); ctx.fillText("al de la bomba:", 0, -20); ctx.fillStyle = "#e53935"; ctx.font = `900 66px ${FONT}`; ctx.fillText("¡HASTA ARRIBA! ⛽", 0, 62); ctx.restore();
  sello(clamp((lt - 0.2) / 0.4));
};
})();
