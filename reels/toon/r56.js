// Reel 56 — La fecha escondida en la llanta. Mundo: macro del costado de una llanta con una lupa gigante → tarjetas de dígitos que voltean → corte del caucho que se cuartea al sol → línea de tiempo de 10 años → linterna buscando el código.
// Recurso central: la lupa que revela lo que no se ve a simple vista.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const RUB = "#202329", RUBL = "#2c3038";
// costado de llanta gigante (arco) con texto en relieve; rot = giro lento
function sidewall(t, cx, cy, R, rot, o = {}) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  circ(0, 0, R, RUB); circ(0, 0, R - 40, RUBL); circ(0, 0, R * 0.62, "#3a3f4a"); circ(0, 0, R * 0.55, "#c9ced6"); circ(0, 0, R * 0.5, "#8f96a3");
  for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30; ctx.save(); ctx.rotate(a); ctx.fillStyle = "#181a1f"; rr(R - 30, -16, 40, 32, 6); ctx.fill(); ctx.restore(); }
  const txt = o.text || "DOT  4B7X  XJ2R  1522", r0 = R * 0.79; ctx.font = `900 ${o.size || 58}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; let a = -Math.PI / 2 - 0.9;
  for (const ch of txt) { const w = ctx.measureText(ch).width; a += w / 2 / r0; ctx.save(); ctx.rotate(a); ctx.translate(r0, 0); ctx.rotate(Math.PI / 2); ctx.fillStyle = "#16181d"; ctx.fillText(ch, 2, 3); ctx.fillStyle = "#3d424d"; ctx.fillText(ch, 0, 0); ctx.restore(); a += w / 2 / r0; }
  ctx.fillStyle = "#3d424d"; ctx.font = `900 ${R * 0.09}px ${FONT}`; ctx.save(); ctx.rotate(Math.PI * 0.35); ctx.fillText("110/90-17", 0, R * 0.7); ctx.restore(); ctx.restore(); }
// lupa: dibuja fn() aumentado dentro del lente
function lens(x, y, r, z, fn, o = {}) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip(); ctx.translate(x, y); ctx.scale(z, z); ctx.translate(-x, -y); fn(); ctx.restore();
  if (o.glowText) glow(x, y, r, "rgba(255,210,63,0.25)"); ctx.save(); ctx.strokeStyle = "#e9edf3"; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#8f96a3"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, r + 14, 0, Math.PI * 2); ctx.stroke();
  const a = o.handle === undefined ? 0.8 : o.handle; ctx.translate(x + Math.cos(a) * (r + 10), y + Math.sin(a) * (r + 10)); ctx.rotate(a); ctx.fillStyle = "#6b4a33"; rr(0, -34, 260, 68, 34); ctx.fill(); ctx.restore();
  ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.45, r * 0.35, r * 0.12, -0.6, 0, Math.PI * 2); ctx.fill(); }

SH.lupa = (t, lt, sc) => {
  ctx.fillStyle = "#e8e2d6"; ctx.fillRect(0, 0, W, H); const rot = -0.15 + Math.sin(t * 0.3) * 0.05;
  const drawT = () => sidewall(t, 540, 1150, 820, rot);
  drawT(); const kl = easeOut(clamp(lt / 0.5)), lx = lerp(1300, 430, kl) + Math.sin(t * 1.5) * 30 * (1 - tk("fabrico.", sc, lt, -0.5, 0.4)), ly = lerp(300, 500, kl);
  lens(lx, ly, 230, 2.1, drawT, { glowText: lt > tt("fecha", sc, 0) });
  const kf = tk("fecha", sc, lt, -0.1, 0.35); tag(lx, ly + 330, "📅 Fecha escondida", kf, { size: 46, bg: "#ffd23f" });
  const kv = tk("vieja", sc, lt, -0.1, 0.35); if (kv > 0) { ctx.save(); ctx.globalAlpha = kv; ctx.fillStyle = "rgba(20,22,30,0.85)"; rr(140, 1620, 800, 150, 40); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `800 46px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Se ve nueva… ¿pero es vieja?", 540, 1695); ctx.restore(); }
};
SH.dot = (t, lt, sc) => {
  ctx.fillStyle = "#16181d"; ctx.fillRect(0, 0, W, H);
  // franja del costado en recto, grande
  ctx.fillStyle = RUBL; rr(-40, 700, W + 80, 520, 30); ctx.fill(); for (let i = 0; i < 30; i++) { ctx.fillStyle = "#181a1f"; ctx.fillRect(i * 40, 700, 20, 26); ctx.fillRect(i * 40 + 20, 1194, 20, 26); }
  const chars = ["D", "O", "T", " ", " ", "1", "5", "2", "2"], X = (i) => 140 + i * 100; ctx.font = `900 150px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const kD = [tk("D,", sc, lt, -0.1, 0.3), tk("O,", sc, lt, -0.1, 0.3), tk("T.", sc, lt, -0.1, 0.3)], k4 = tk("numeros:", sc, lt, -0.3, 0.4), kS = tk("semana,", sc, lt, -0.3, 0.4), kA = tk("ano.", sc, lt, -0.3, 0.4);
  chars.forEach((c, i) => { if (c === " ") return; const hi = i < 3 ? kD[i] : k4; ctx.fillStyle = "#16181d"; ctx.fillText(c, X(i) + 4, 965); ctx.fillStyle = mixC("#3d424d", i < 3 ? "#ffd23f" : "#ffffff", hi); ctx.fillText(c, X(i), 960); });
  if (kS > 0) { ctx.save(); ctx.globalAlpha = kS; ctx.strokeStyle = "#2fd27a"; ctx.lineWidth = 10; rr(X(5) - 60, 860, 220, 200, 20); ctx.stroke(); ctx.restore(); tag(X(5) + 50, 1300, "Semana", kS, { size: 46, bg: "#2fd27a", col: "#fff" }); }
  if (kA > 0) { ctx.save(); ctx.globalAlpha = kA; ctx.strokeStyle = ORANGE; ctx.lineWidth = 10; rr(X(7) - 60, 860, 220, 200, 20); ctx.stroke(); ctx.restore(); tag(X(7) + 50, 1300, "Año", kA, { size: 46, bg: ORANGE, col: "#fff" }); }
  // lupa que recorre las letras
  const targets = [[0, X(0)], [tt("D,", sc, 0), X(0)], [tt("O,", sc, 0), X(1)], [tt("T.", sc, 0), X(2)], [tt("numeros:", sc, 0), X(6.5)]]; let lx = X(0);
  targets.forEach(([tm, x], i) => { if (i && lt > tm - 0.3) lx = lerp(lx, x, easeInOut(clamp((lt - tm + 0.3) / 0.4))); });
  if (k4 < 1) lens(lx, 960, 150, 1.4, () => { ctx.font = `900 150px ${FONT}`; chars.forEach((c, i) => { if (c === " ") return; ctx.fillStyle = "#ffd23f"; ctx.fillText(c, X(i), 960); }); }, { handle: 1.2 });
  tag(540, 560, "Busca en el costado: DOT", tk("costado", sc, lt, -0.1, 0.35), { size: 46, bg: "#fff" });
};
function flipCard(x, y, ch, k, col) { const s = Math.cos((1 - easeOut(k)) * Math.PI / 2); ctx.save(); ctx.translate(x, y); ctx.scale(1, Math.max(0.02, s)); ctx.fillStyle = "#1e2230"; rr(-90, -130, 180, 260, 20); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(-90, -2, 180, 4);
  ctx.fillStyle = col; ctx.font = `900 190px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(ch, 0, 10); ctx.restore(); }
SH.ejemplo = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2b3554"); g.addColorStop(1, "#141a2e"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const ws = ["uno", "cinco", "dos", "dos#2"]; const ks = ws.map((w, i) => { const [ww, n] = w.split("#"); let tm = tt(ww, sc, 0); if (n) tm = wt(ww, sc.s + tt(ww, sc, 0) + 0.15) - sc.s; return clamp((lt - tm + 0.1) / 0.35); });
  ["1", "5", "2", "2"].forEach((c, i) => flipCard(225 + i * 210, 760, c, ks[i], i < 2 ? "#2fd27a" : ORANGE));
  const kw = tk("semana#2", sc, lt, 0, 0.4) || 0, kq = tk("quince", sc, lt, -0.1, 0.4), ky = tk("veintidos.", sc, lt, -0.4, 0.4);
  if (kq > 0) { ctx.save(); ctx.translate(320, 1260); ctx.scale(backOut(kq), backOut(kq)); ctx.fillStyle = "#fff"; rr(-220, -170, 440, 340, 30); ctx.fill(); ctx.fillStyle = "#2fd27a"; rr(-220, -170, 440, 80, 30); ctx.fill(); ctx.fillRect(-220, -110, 440, 20);
    ctx.fillStyle = "#fff"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("SEMANA", 0, -128); ctx.fillStyle = "#1e2230"; ctx.font = `900 150px ${FONT}`; ctx.fillText("15", 0, 40); ctx.fillStyle = "#6b7280"; ctx.font = `700 30px ${FONT}`; ctx.fillText("≈ mediados de abril", 0, 135); ctx.restore(); }
  if (ky > 0) { ctx.save(); ctx.translate(780, 1260); ctx.scale(backOut(ky), backOut(ky)); ctx.fillStyle = "#fff"; rr(-220, -170, 440, 340, 30); ctx.fill(); ctx.fillStyle = ORANGE; rr(-220, -170, 440, 80, 30); ctx.fill(); ctx.fillRect(-220, -110, 440, 20);
    ctx.fillStyle = "#fff"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("AÑO", 0, -128); ctx.fillStyle = "#1e2230"; ctx.font = `900 130px ${FONT}`; ctx.fillText("2022", 0, 40); ctx.restore(); }
  if (kq > 0) seg([330, 900], [330, 1080], 6, "rgba(47,210,122,0.8)"); if (ky > 0) seg([750, 900], [770, 1080], 6, "rgba(255,138,31,0.8)");
};
SH.caucho = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#ffcf6b"); g.addColorStop(1, "#ff9a3c"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const ks = tk("sol,", sc, lt, -0.3, 0.5); glow(880, 380, 380, "rgba(255,255,200,0.9)", 0.5 + ks * 0.5); circ(880, 380, 110, "#fff3b0"); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * 0.3; seg([880 + Math.cos(a) * 140, 380 + Math.sin(a) * 140], [880 + Math.cos(a) * 200, 380 + Math.sin(a) * 200], 12, "#fff3b0"); }
  // reloj del tiempo
  const kt = tk("tiempo", sc, lt, -0.2, 0.4); if (kt > 0) clockRing(220, 420, 110, ((lt - tt("tiempo", sc, 0)) * 0.5) % 1, "⏳", kt);
  // pedazo de caucho que se endurece y cuartea
  const hard = easeInOut(tk("endurece", sc, lt, -0.2, 1.4)), crack = easeInOut(tk("cuartea.", sc, lt, -0.9, 1.0));
  ctx.save(); ctx.translate(540, 1180); const sq = 1 + Math.sin(t * 4) * 0.04 * (1 - hard); ctx.scale(1, sq); ctx.fillStyle = mixC("#2c3038", "#4a4540", hard); rr(-380, -200, 760, 400, 60); ctx.fill();
  for (let i = 0; i < 7; i++) { ctx.fillStyle = "#1b1d22"; rr(-340 + i * 105, -200, 60, 90, 10); ctx.fill(); }
  if (crack > 0) { ctx.strokeStyle = "#0b0c0f"; ctx.lineWidth = 7; ctx.lineJoin = "round"; for (let i = 0; i < 9; i++) { ctx.beginPath(); let x = -300 + rnd(i) * 600, y = -80 + rnd(i + 4) * 200; ctx.moveTo(x, y); for (let j = 0; j < 5 * crack; j++) { x += (rnd(i * 13 + j) - 0.5) * 90; y += (rnd(i * 7 + j) - 0.3) * 50; ctx.lineTo(x, y); } ctx.stroke(); } }
  ctx.restore();
  // medidor de agarre
  const grip = lerp(1, 0.35, easeInOut(tk("agarra", sc, lt, -0.2, 0.8))); ctx.save(); ctx.fillStyle = "rgba(20,22,30,0.85)"; rr(160, 1500, 760, 120, 40); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `800 36px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText("Agarre", 200, 1560);
  ctx.fillStyle = "rgba(255,255,255,0.15)"; rr(370, 1540, 500, 40, 20); ctx.fill(); ctx.fillStyle = mixC("#e53935", "#2fbf71", grip); rr(370, 1540, 500 * grip, 40, 20); ctx.fill(); ctx.restore();
  tag(540, 1720, "…aunque no la uses", tk("uses:", sc, lt, -0.2, 0.35), { size: 44, bg: "#fff" });
};
SH.vida = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#e9f3ff"); g.addColorStop(1, "#c7dcf3"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const prog = easeInOut(clamp((lt - 0.3) / (tt("maximo.", sc, 0) - 0.3))), X0 = 140, X1 = 940, Y = 1100;
  seg([X0, Y], [X1, Y], 24, "#c9d3e0"); const gg = ctx.createLinearGradient(X0, 0, X1, 0); gg.addColorStop(0, "#2fbf71"); gg.addColorStop(0.5, "#ffd23f"); gg.addColorStop(1, "#e53935"); ctx.strokeStyle = gg; ctx.lineWidth = 24; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(X0, Y); ctx.lineTo(lerp(X0, X1, prog), Y); ctx.stroke();
  [[0, "0"], [5, "5 años"], [10, "10 años"]].forEach(([y, l]) => { const x = lerp(X0, X1, y / 10); circ(x, Y, 30, "#fff"); circ(x, Y, 18, prog * 10 >= y ? "#1e2230" : "#c9d3e0"); ctx.fillStyle = "#1e2230"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.fillText(l, x, Y + 90); });
  // llanta que rueda por la línea y envejece
  const x = lerp(X0, X1, prog); ctx.save(); ctx.translate(x, Y - 150); ctx.rotate(prog * 12); circ(0, 0, 110, mixC("#202329", "#5a534a", prog)); circ(0, 0, 70, "#c9ced6"); circ(0, 0, 55, "#8f96a3"); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; seg([Math.cos(a) * 85, Math.sin(a) * 85], [Math.cos(a) * 110, Math.sin(a) * 110], 8, "#16181d"); } ctx.restore();
  const k5 = tk("revisarla", sc, lt, -0.2, 0.4), k10 = tk("cambiarla", sc, lt, -0.2, 0.4);
  if (k5 > 0) { ctx.save(); ctx.translate(lerp(X0, X1, 0.5), 700); ctx.scale(backOut(k5), backOut(k5)); ctx.fillStyle = "#fff"; rr(-220, -90, 440, 180, 30); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("🔍 Revisar", 0, -20); ctx.font = `700 32px ${FONT}`; ctx.fillText("a fondo", 0, 36); ctx.restore(); seg([lerp(X0, X1, 0.5), 790], [lerp(X0, X1, 0.5), Y - 40], 5, "#1e2230"); }
  if (k10 > 0) { ctx.save(); ctx.translate(X1 - 150, 1460); ctx.scale(backOut(k10), backOut(k10)); ctx.fillStyle = "#e53935"; rr(-230, -90, 460, 180, 30); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 46px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("⚠️ Cambiar", 0, -20); ctx.font = `700 32px ${FONT}`; ctx.fillText("como máximo", 0, 36); ctx.restore(); seg([X1, Y + 120], [X1 - 40, 1370], 5, "#1e2230"); }
  tag(540, 560, "Lo que recomiendan los fabricantes", clamp(lt / 0.4), { size: 40, bg: "#1e2230", col: "#fff" });
};
SH.tuya = (t, lt, sc) => {
  ctx.fillStyle = "#0d1018"; ctx.fillRect(0, 0, W, H);
  // linterna que barre la llanta de la moto parqueada
  const bx = 540 + Math.sin(t * 1.4) * 260, by = 1250 + Math.cos(t * 1.1) * 120;
  ctx.save(); ctx.globalAlpha = 0.25; sidewall(t, 540, 1250, 520, 0.2, { size: 40 }); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(bx, by, 220, 0, Math.PI * 2); ctx.clip(); sidewall(t, 540, 1250, 520, 0.2, { size: 40 }); ctx.restore(); glow(bx, by, 260, "rgba(255,245,200,0.35)");
  ctx.save(); ctx.translate(900, 1800); ctx.rotate(-2.4); ctx.fillStyle = "#14161c"; rr(-40, -10, 80, 160, 14); ctx.fill(); ctx.restore();
  const kc = clamp((lt - 0.3) / 0.4); if (kc > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(backOut(kc), backOut(kc)); ctx.fillStyle = "#fff"; rr(-420, -120, 840, 240, 60); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `900 54px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¿De qué año es", 0, -36); ctx.fillStyle = ORANGE; ctx.fillText("la tuya? 👇", 0, 38); ctx.restore();
    // año que rueda como tragamonedas
    const roll = lt * 6, years = ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"]; ctx.save(); ctx.translate(540, 800); ctx.fillStyle = "#1e2230"; rr(-170, -70, 340, 140, 24); ctx.fill(); ctx.beginPath(); rr(-170, -70, 340, 140, 24); ctx.clip();
    const i0 = Math.floor(roll), f = roll - i0; for (let j = -1; j <= 1; j++) { ctx.fillStyle = "#ffd23f"; ctx.font = `900 90px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(years[((i0 + j) % 8 + 8) % 8], 0, (j - f) * 120 + 6); } ctx.restore(); }
};
})();
