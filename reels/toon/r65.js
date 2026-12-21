// Reel 65 — "¿Llenas la moto hasta que se rebosa?" (S1 del BANCO-GUIONES). Sin muñeco de la serie.
// Mundo propio: la bomba de gasolina en primer plano. Recurso central: el tanque gigante en corte (la gasolina que sube
// con el calor y se rebosa), billetes que se escurren al charco y el "clic" de la pistola.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420", GAS = "#f2b233", GASD = "#d9901a";
function relleno(f, col, cx, cy, sh, hl, lw) { // relleno con sombra suave abajo y luz arriba (versión local)
  f(); ctx.fillStyle = col; ctx.fill(); ctx.save(); f(); ctx.clip(); const g = ctx.createLinearGradient(0, (cy || 0) - 260, 0, (cy || 0) + 120);
  g.addColorStop(0, `rgba(255,255,255,${hl || 0.15})`); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, `rgba(0,0,0,${sh || 0.25})`); ctx.fillStyle = g; ctx.fillRect(-2000, -2000, 4000, 4000); ctx.restore();
  if (lw) { f(); ctx.strokeStyle = OUT; ctx.lineWidth = lw; ctx.stroke(); } }

function estacion(t, o = {}) { // techo de la bomba, columnas, piso de concreto
  const g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, "#7fc8f5"); g.addColorStop(1, "#e8f4ff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#cfd6df"; ctx.fillRect(0, 1240, W, H - 1240); ctx.strokeStyle = "rgba(0,0,0,0.08)"; ctx.lineWidth = 4; for (let x = -200; x < W + 200; x += 180) { ctx.beginPath(); ctx.moveTo(x, 1240); ctx.lineTo(x - 300, H); ctx.stroke(); }
  ctx.fillStyle = "#e53935"; ctx.fillRect(0, 0, W, 110); ctx.fillStyle = "#fff"; ctx.fillRect(0, 110, W, 22); ctx.fillStyle = "#b71c1c"; ctx.fillRect(0, 132, W, 16); // techo (arriba de los subtítulos)
  ctx.fillStyle = "#e6e9ee"; [120, 960].forEach((x) => { ctx.fillRect(x - 30, 148, 60, 1096); ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.strokeRect(x - 30, 148, 60, 1096); });
  if (o.sol) { glow(880, 420, 260, "rgba(255,210,80,0.55)"); circ(880, 420, 80, "#ffd23f"); }
}
function surtidor(x, y, s, o = {}) { // la máquina dispensadora con su pantalla
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = OUT; rr(-130, -620, 260, 640, 30); ctx.fill(); ctx.fillStyle = "#f4f6f9"; rr(-120, -610, 240, 620, 24); ctx.fill();
  ctx.fillStyle = "#e53935"; rr(-120, -610, 240, 90, 24); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("GASOLINA", 0, -566);
  ctx.fillStyle = "#14261a"; rr(-90, -500, 180, 120, 12); ctx.fill(); ctx.fillStyle = "#5dff8f"; ctx.font = `800 ${(o.pantalla || "").length > 7 ? 34 : 46}px ${FONT}`; ctx.fillText(o.pantalla || "$ 0", 0, -440);
  ctx.restore();
}
// tanque de moto de lado (grande), con corte que deja ver el nivel. nivel 0..1 (1 = hasta la tapa), rebose 0..1
function tanque(x, y, s, t, o = {}) {
  const nivel = o.nivel ?? 0.6, reb = o.rebose || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const cuerpo = () => { ctx.beginPath(); ctx.moveTo(-360, 70); ctx.bezierCurveTo(-400, -20, -340, -120, -230, -150); ctx.bezierCurveTo(-80, -200, 150, -235, 300, -200); ctx.bezierCurveTo(400, -175, 420, -60, 380, 60); ctx.bezierCurveTo(250, 130, 120, 70, 20, 110); ctx.bezierCurveTo(-120, 150, -260, 130, -360, 70); ctx.closePath(); };
  // asiento (atrás), cuello de la dirección, barras de la suspensión y manubrio (adelante): que se lea "tanque de moto"
  relleno(() => { ctx.beginPath(); ctx.moveTo(-330, -40); ctx.bezierCurveTo(-500, -110, -800, -90, -900, -40); ctx.lineTo(-900, 70); ctx.bezierCurveTo(-700, 90, -480, 90, -330, 80); ctx.closePath(); }, "#26262c", -600, 0, 0.3, 0.1, 10);
  ctx.save(); ctx.strokeStyle = OUT; ctx.lineWidth = 46; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(430, -150); ctx.lineTo(560, 380); ctx.stroke(); ctx.strokeStyle = "#b9c2cf"; ctx.lineWidth = 32; ctx.stroke();
  ctx.strokeStyle = OUT; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(420, -190); ctx.quadraticCurveTo(470, -300, 600, -330); ctx.stroke(); ctx.strokeStyle = "#3a3f4b"; ctx.lineWidth = 18; ctx.stroke(); ctx.restore();
  ctx.fillStyle = "#7a808b"; ctx.fillRect(-300, 90, 620, 300); ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.strokeRect(-300, 90, 620, 300); // motor debajo
  for (let i = 0; i < 5; i++) { ctx.fillStyle = "#5d636e"; ctx.fillRect(-280, 120 + i * 52, 580, 20); }
  ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.save(); ctx.translate(14, 22); cuerpo(); ctx.fill(); ctx.restore();
  relleno(cuerpo, "#e53935", -60, 420, 0.35, 0.18);
  if (o.corte) { // ventana de corte: se ve la gasolina adentro
    ctx.save(); cuerpo(); ctx.clip(); ctx.fillStyle = "#2a2f3a"; ctx.fillRect(-420, -260, 840, 460);
    const ny = lerp(120, -205, nivel), ola = Math.sin(t * 5) * 8; ctx.fillStyle = GAS; ctx.beginPath(); ctx.moveTo(-430, ny + ola); for (let xx = -430; xx <= 430; xx += 40) ctx.lineTo(xx, ny + Math.sin(xx / 60 + t * 5) * 8); ctx.lineTo(430, 220); ctx.lineTo(-430, 220); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 8; i++) { const bx = -320 + rnd(i + 4) * 640, by = ny + 30 + ((t * 120 + i * 60) % 140); if (by < 160) circ(bx, by, 8 + rnd(i) * 8, "rgba(255,255,255,0.35)"); }
    if (o.vacio) { ctx.setLineDash([18, 14]); ctx.strokeStyle = "#5dff8f"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-380, -140); ctx.lineTo(400, -140); ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore();
  }
  ctx.strokeStyle = OUT; ctx.lineWidth = 12; cuerpo(); ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(60, -170, 190, 24, -0.08, 0, Math.PI * 2); ctx.fill(); // brillo
  ctx.strokeStyle = "rgba(0,0,0,0.18)"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-200, 40); ctx.quadraticCurveTo(-80, -40, 60, 40); ctx.stroke(); // hundido para la rodilla
  if (o.mancha) { ctx.fillStyle = `rgba(150,90,20,${0.55 * o.mancha})`; ctx.beginPath(); ctx.ellipse(120, -40, 90 * o.mancha, 130 * o.mancha, 0.2, 0, Math.PI * 2); ctx.fill(); }
  // boca del tanque con tapa abierta
  ctx.fillStyle = OUT; rr(-70, -250, 140, 54, 16); ctx.fill(); ctx.fillStyle = "#b9c2cf"; rr(-60, -244, 120, 42, 12); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.beginPath(); ctx.ellipse(0, -226, 40, 12, 0, 0, Math.PI * 2); ctx.fill();
  // rebose: chorro por el costado + gotas + charco
  if (reb > 0) { ctx.fillStyle = GAS; ctx.strokeStyle = GASD; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-44, -232); ctx.quadraticCurveTo(-110, -230, -160, -200); ctx.quadraticCurveTo(-230, -140, -250, 40 + reb * 120); ctx.lineTo(-216, 40 + reb * 120); ctx.quadraticCurveTo(-190, -130, -120, -196); ctx.quadraticCurveTo(-80, -214, -40, -214); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 5; i++) { const p = (t * 1.6 + i / 5) % 1; ctx.fillStyle = GAS; ctx.beginPath(); ctx.ellipse(-232, 160 + p * 340, 12, 18, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "rgba(242,178,51,0.75)"; ctx.beginPath(); ctx.ellipse(-232, 520, 60 + reb * 200, 22 + reb * 30, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.beginPath(); ctx.ellipse(-260, 512, 40 + reb * 80, 6, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}
function pistola(x, y, s, t, o = {}) { // pistola del surtidor entrando a la boca del tanque, con manguera
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? 0.5);
  ctx.strokeStyle = OUT; ctx.lineWidth = 46; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(150, -40); ctx.bezierCurveTo(400, -60, 520, -300, 700, -500); ctx.stroke();
  ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 34; ctx.stroke();
  relleno(() => { ctx.beginPath(); rr(-20, -70, 200, 110, 30); }, "#1e7a3c", 80, 120, 0.3, 0.15, 10); // cuerpo verde
  ctx.fillStyle = OUT; rr(-170, -40, 180, 36, 16); ctx.fill(); ctx.fillStyle = "#b9c2cf"; rr(-164, -34, 168, 24, 12); ctx.fill(); // pico
  ctx.strokeStyle = OUT; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(30, 40); ctx.quadraticCurveTo(80, 110 - (o.clic || 0) * 30, 150, 40); ctx.stroke(); // gatillo
  ctx.restore();
}
function billetes(x, y, t, k) { // billetes que se escurren
  for (let i = 0; i < 6; i++) { const p = (t * 0.7 + i / 6) % 1; ctx.save(); ctx.globalAlpha = k * (1 - p * 0.6); ctx.translate(x + Math.sin(t * 3 + i) * 50, y + p * 420); ctx.rotate(Math.sin(t * 4 + i) * 0.5);
    ctx.fillStyle = OUT; rr(-62, -32, 124, 64, 10); ctx.fill(); ctx.fillStyle = "#7fd38a"; rr(-56, -26, 112, 52, 8); ctx.fill(); ctx.fillStyle = "#2f7d3b"; ctx.font = `900 34px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("$", 0, 2); ctx.restore(); }
}

// 1 · gancho: la pistola sigue echando y el tanque se rebosa; billetes al charco
SH.r65_gancho = (t, lt, sc) => {
  estacion(t); surtidor(880, 1240, 0.9, { pantalla: "$ " + (Math.floor(18000 + lt * 3100)).toLocaleString("es-CO") });
  const kp = tk("plata.", sc, lt, -0.2, 0.4), reb = clamp(0.35 + lt / 2.2);
  tanque(560, 1360, 0.95, t, { rebose: reb }); pistola(560 + 66, 1360 - 238, 0.85, t, { rot: 0.45 });
  billetes(360, 1500, t, kp);
  const k0 = clamp(lt / 0.25); ctx.save(); ctx.translate(540, 560); ctx.scale(lerp(1.15, 1, k0), lerp(1.15, 1, k0)); ctx.rotate(-0.03);
  ctx.fillStyle = "#1e2230"; rr(-450, -150, 900, 300, 50); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 64px ${FONT}`; ctx.fillText("¿Llenas la moto", 0, -56); ctx.fillStyle = "#ffd23f"; ctx.font = `900 70px ${FONT}`; ctx.fillText("HASTA QUE SE REBOSA?", 0, 44); ctx.restore();
  tag(330, 1080, "💸 Botando plata", kp, { size: 52, bg: "#e53935", col: "#fff" });
};
// 2 · la gasolina se expande con el calor: corte del tanque, el nivel sube solo
SH.r65_expande = (t, lt, sc) => {
  estacion(t, { sol: true });
  const kc = tk("calor", sc, lt, -0.2, 2.4), kt = tk("tapa,", sc, lt, -0.1, 0.4), ke = tk("espacio:", sc, lt, -0.2, 0.35);
  ctx.fillStyle = "rgba(255,140,60,0.12)"; ctx.fillRect(0, 0, W, H);
  tanque(560, 1220, 1.1, t, { corte: true, nivel: lerp(0.78, 1.0, easeInOut(kc)) });
  for (let i = 0; i < 4; i++) { const p = (t * 0.8 + i / 4) % 1; ctx.strokeStyle = `rgba(255,120,40,${0.7 * (1 - p)})`; ctx.lineWidth = 10; ctx.beginPath(); const x0 = 300 + i * 170; ctx.moveTo(x0, 1700 - p * 120); ctx.bezierCurveTo(x0 + 30, 1660 - p * 120, x0 - 30, 1620 - p * 120, x0, 1580 - p * 120); ctx.stroke(); }
  tag(540, 720, "🌡️ Con el calor, SE EXPANDE", tk("expande", sc, lt, -0.2, 0.4), { size: 52, bg: "#ff8a3d", col: "#fff" });
  if (kt > 0) { ctx.save(); ctx.translate(820, 930); ctx.rotate(0.08); ctx.scale(backOut(kt), backOut(kt)); ctx.fillStyle = "#1e2230"; rr(-170, -56, 340, 112, 28); ctx.fill(); ctx.fillStyle = "#ffd23f"; ctx.font = `900 46px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¡SIN ESPACIO!", 0, 2); ctx.restore(); }
  tag(540, 1800, "⬆️ El nivel sube solo", ke, { size: 46, bg: "#fff" });
};
// 3 · se sale por el respiradero, mancha la pintura y huele todo el día
SH.r65_rebose = (t, lt, sc) => {
  estacion(t, { sol: true });
  const kr = tk("respiradero,", sc, lt, -0.2, 0.5), km = tk("pintura", sc, lt, -0.2, 0.8), kh = tk("huele", sc, lt, -0.2, 0.4);
  cam(lerp(1.0, 1.25, easeInOut(clamp(lt / 3))), 470, 1300, () => tanque(580, 1300, 1.0, t, { rebose: kr, mancha: km }));
  if (kh > 0) for (let i = 0; i < 3; i++) { const p = (t * 0.6 + i / 3) % 1; ctx.strokeStyle = `rgba(120,200,90,${0.8 * (1 - p) * kh})`; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); const x0 = 560 + i * 120; for (let k = 0; k <= 10; k++) { const yy = 1040 - p * 300 - k * 22; ctx[k ? "lineTo" : "moveTo"](x0 + Math.sin(k * 0.9 + t * 4) * 24, yy); } ctx.stroke(); }
  tag(300, 760, "💦 Por el respiradero", kr, { size: 46, bg: "#fff" });
  tag(760, 880, "🎨 Mancha la pintura", km, { size: 46, bg: "#ff8a3d", col: "#fff" });
  tag(540, 1720, "👃 Olor a gasolina TODO el día", kh, { size: 46, bg: "#2fbf71", col: "#fff" });
};
// 4 · giro: lo peor, la plata ya pagada se va al charco
SH.r65_giro = (t, lt, sc) => {
  ctx.fillStyle = "#14171f"; ctx.fillRect(0, 0, W, H);
  const kp = tk("peor:", sc, lt, -0.15, 0.3), kb = tk("plata", sc, lt, -0.3, 0.5), kpg = tk("pagaste.", sc, lt, -0.2, 0.4);
  if (kp > 0) { ctx.save(); ctx.translate(540, 560); ctx.scale(backOut(kp), backOut(kp)); ctx.fillStyle = "#ffd23f"; ctx.font = `900 92px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Y LO PEOR…", 0, 0); ctx.restore(); }
  tanque(600, 1100, 0.75, t, { rebose: 1 }); billetes(426, 1240, t, kb);
  tag(540, 1840, "💸 Plata que YA pagaste", kpg, { size: 54, bg: "#e53935", col: "#fff" });
};
// 5 · el truco: hasta donde corta la pistola (clic) y no sigas apretando
SH.r65_truco = (t, lt, sc) => {
  estacion(t);
  const kl = tk("llena", sc, lt, -0.2, 0.5), kc = tk("corta", sc, lt, -0.1, 0.25), ka = tk("apretando.", sc, lt, -0.3, 0.4);
  tanque(560, 1260, 1.05, t, { corte: true, nivel: lerp(0.4, 0.8, easeOut(kl)), vacio: kc > 0 });
  pistola(560 + 73, 1260 - 263, 0.95, t, { rot: 0.45, clic: kc });
  if (kc > 0 && kc < 1) { ctx.save(); ctx.translate(780, 860); ctx.scale(backOut(kc) * 1.2, backOut(kc) * 1.2); ctx.fillStyle = "#fff"; ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 70 : 110; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#e53935"; ctx.font = `900 50px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¡CLIC!", 0, 4); ctx.restore(); }
  tag(540, 720, "✅ Hasta donde CORTA la pistola", kc, { size: 50, bg: "#2fbf71", col: "#fff" });
  tag(540, 1720, "✋ Y no sigas apretando", ka, { size: 50, bg: "#ffd23f" });
};
// 6 · CTA
SH.r65_cta = (t, lt, sc) => {
  estacion(t); surtidor(830, 1500, 1.1, { pantalla: "LLENO" }); tanque(420, 1560, 0.6, t, { rebose: 0.6 });
  const k = clamp(lt / 0.35); ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -120, 880, 270, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -130, 880, 260, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 48px ${FONT}`; ctx.fillText("Mándaselo al que le dice", 0, -50); ctx.fillStyle = "#1e2230"; ctx.fillText("al bombero:", 0, 6); ctx.fillStyle = "#e53935"; ctx.font = `900 64px ${FONT}`; ctx.fillText("¡HASTA ARRIBA! ⛽", 0, 74); ctx.restore();
};
})();
