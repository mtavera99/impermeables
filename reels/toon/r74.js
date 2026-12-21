// Reel 74 — "¿Llevas la direccional prendida tres cuadras?" Sin muñeco de la serie, no vende.
// Mundo propio: la ciudad VISTA DESDE ARRIBA (cuadras, esquinas y cebras) y la mirada del conductor desde la esquina.
// Recursos: la direccional que titila, el contador de cuadras, el carro que arranca, el casco en corte que no deja oír el
// clic y el tablero con el dedo que la apaga.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420", NAR = "#ffa21a";
const titila = (t) => Math.floor(t * 3) % 2 === 0;

function ciudadArriba(t, scroll) { // calle vertical con cuadras; scroll en px hacia abajo (la moto sube)
  ctx.fillStyle = "#4a4f5a"; ctx.fillRect(0, 0, W, H);
  const B = 760, off = ((scroll % B) + B) % B;
  for (let i = -1; i < 4; i++) { const y = i * B + off; // cada cuadra: manzana a los lados y calle cruzando
    [[0, 330], [750, 330]].forEach(([x, w], j) => { ctx.fillStyle = "#c9ced6"; ctx.fillRect(x, y + 120, w, B - 240); const cols = ["#f4a259", "#5fb4ff", "#e76f51", "#8ac926", "#c77dff", "#f7d35c"]; ctx.fillStyle = cols[(i + 2 + j * 3 + 12) % 6]; rr(x + (j ? 40 : 30), y + 150, w - 70, B - 300, 16); ctx.fill(); ctx.fillStyle = "rgba(0,0,0,0.15)"; rr(x + (j ? 40 : 30), y + B - 190, w - 70, 40, 10); ctx.fill(); });
    ctx.fillStyle = "#f4f4f4"; for (let k = 0; k < 6; k++) ctx.fillRect(360 + k * 64, y + 70, 36, 30); for (let k = 0; k < 6; k++) ctx.fillRect(360 + k * 64, y + B - 100, 36, 30); }
  for (let y = -200; y < H; y += 200) { ctx.fillStyle = "#f2c230"; rr(530, y + (off % 200), 20, 100, 10); ctx.fill(); }
}
function motoArriba(x, y, ang, s, t, blink) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.25)"; rr(-60, -240, 140, 500, 60); ctx.fill();
  ctx.fillStyle = "#1f2229"; rr(-28, -260, 56, 130, 26); ctx.fill(); rr(-28, 130, 56, 130, 26); ctx.fill();
  ctx.fillStyle = "#2f7fd6"; rr(-55, -150, 110, 290, 50); ctx.fill(); ctx.fillStyle = "#23262d"; rr(-40, 20, 80, 120, 30); ctx.fill();
  ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 16; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-120, -150); ctx.lineTo(120, -150); ctx.stroke();
  circ(0, -10, 64, "#16181d"); ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.beginPath(); ctx.ellipse(-20, -30, 24, 12, -0.5, 0, Math.PI * 2); ctx.fill(); [-1, 1].forEach((d) => circ(d * 80, -60, 30, "#1e2230"));
  [[60, -200], [60, 200]].forEach(([bx, by]) => { circ(bx, by, 18, blink && titila(t) ? NAR : "#7a5a20"); if (blink && titila(t)) glow(bx, by, 90, "rgba(255,170,30,0.75)"); });
  ctx.restore(); }
function carroArriba(x, y, ang, s, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.25)"; rr(-110, -200, 240, 420, 50); ctx.fill(); ctx.fillStyle = OUT; rr(-118, -218, 236, 436, 56); ctx.fill(); ctx.fillStyle = col; rr(-110, -210, 220, 420, 50); ctx.fill();
  ctx.fillStyle = "#9fd6ff"; rr(-86, -140, 172, 90, 20); ctx.fill(); rr(-80, 90, 160, 60, 18); ctx.fill(); ctx.fillStyle = "rgba(0,0,0,0.15)"; rr(-86, -40, 172, 120, 16); ctx.fill();
  ctx.fillStyle = "#fff6c4"; circ(-70, -205, 16, "#fff6c4"); circ(70, -205, 16, "#fff6c4"); ctx.restore(); }
function contador(n, k) { if (k <= 0) return; ctx.save(); ctx.translate(860, 1640); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = OUT; rr(-150, -80, 300, 160, 30); ctx.fill(); ctx.fillStyle = "#fff"; rr(-142, -72, 284, 144, 26); ctx.fill();
  ctx.fillStyle = NAR; ctx.font = `900 80px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(n, -70, 4); ctx.fillStyle = "#1e2230"; ctx.font = `900 34px ${FONT}`; ctx.fillText("cuadra" + (n > 1 ? "s" : ""), 50, 4); ctx.restore(); }

// 1 · gancho: la moto sube tres cuadras con la direccional prendida… y un carro arranca desde la esquina
SH.r74_gancho = (t, lt, sc) => {
  const ka = tk("atraviesa.", sc, lt, -0.8, 0.6), scroll = Math.min(lt, tt("atraviesa.", sc, -0.9)) * 520;
  ciudadArriba(t, scroll);
  const n = 1 + Math.min(2, Math.floor(scroll / 760));
  const cx = lerp(-200, 380, easeOut(ka)), my = 1380 - easeOut(ka) * 60;
  if (ka > 0) carroArriba(cx, 980, Math.PI / 2, 0.95, "#e53935");
  motoArriba(560, my, ka > 0.6 ? Math.sin(lt * 40) * 0.05 : 0, 0.95, t, true);
  if (ka > 0.5) { ctx.strokeStyle = "rgba(20,20,20,0.5)"; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(560, my + 260); ctx.lineTo(560, my + 520); ctx.stroke(); }
  ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.03); ctx.fillStyle = "#1e2230"; rr(-440, -150, 880, 300, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 58px ${FONT}`; ctx.fillText("¿La direccional prendida", 0, -52); ctx.fillStyle = NAR; ctx.font = `900 76px ${FONT}`; ctx.fillText("TRES CUADRAS? 🟠", 0, 46); ctx.restore();
  contador(n, clamp(lt / 0.3) * (1 - clamp(ka * 3)));
  stamp(540, 1700, "¡SE TE", "ATRAVIESA!", tk("atraviesa.", sc, lt, -0.2, 0.5));
};
// 2 · tú vas derecho, pero tu moto dice otra cosa (de frente, con la direccional)
function motoFrente(x, y, s, t, blink) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.ellipse(0, 10, 200, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1f2229"; rr(-50, -230, 100, 240, 40); ctx.fill(); ctx.fillStyle = "#2f7fd6"; rr(-120, -420, 240, 200, 60); ctx.fill();
  ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 24; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-280, -470); ctx.lineTo(280, -470); ctx.stroke();
  circ(0, -380, 70, "#e7e9ee"); circ(0, -380, 52, "#fffbe0"); glow(0, -380, 160, "rgba(255,250,210,0.5)");
  [-1, 1].forEach((d) => { const on = d === 1 && blink && titila(t); ctx.fillStyle = on ? NAR : "#7a5a20"; rr(d * 230 - 34, -440, 68, 40, 14); ctx.fill(); if (on) glow(d * 230, -420, 150, "rgba(255,170,30,0.8)"); seg([d * 200, -470], [d * 250, -560], 10, "#2b2f38"); ctx.fillStyle = "#111"; ctx.beginPath(); ctx.ellipse(d * 260, -590, 50, 34, 0, 0, Math.PI * 2); ctx.fill(); });
  ctx.fillStyle = "#1e2230"; ctx.beginPath(); ctx.moveTo(-150, -470); ctx.lineTo(150, -470); ctx.lineTo(120, -720); ctx.quadraticCurveTo(0, -760, -120, -720); ctx.closePath(); ctx.fill();
  circ(0, -840, 110, "#16181d"); ctx.fillStyle = "#3c4454"; rr(-80, -860, 160, 60, 26); ctx.fill(); ctx.restore(); }
SH.r74_derecho = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1c2a4a"); g.addColorStop(1, "#3a4a6e"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const kd = tk("derecho,", sc, lt, -0.2, 0.35), ko = tk("otra", sc, lt, -0.2, 0.35);
  cam(lerp(1.0, 1.08, clamp(lt / 3)), 540, 1300, () => { ctx.fillStyle = "#4a4f5a"; ctx.beginPath(); ctx.moveTo(380, 1000); ctx.lineTo(700, 1000); ctx.lineTo(W + 200, H); ctx.lineTo(-200, H); ctx.closePath(); ctx.fill(); motoFrente(540, 1800, 1.0, t, true); });
  if (kd > 0) { ctx.save(); ctx.globalAlpha = kd; ctx.fillStyle = "#2fbf71"; ctx.beginPath(); ctx.moveTo(250, 640); ctx.lineTo(330, 520); ctx.lineTo(410, 640); ctx.lineTo(365, 640); ctx.lineTo(365, 760); ctx.lineTo(295, 760); ctx.lineTo(295, 640); ctx.closePath(); ctx.fill(); ctx.restore(); }
  if (ko > 0 && titila(t)) { ctx.save(); ctx.globalAlpha = ko; ctx.fillStyle = NAR; ctx.beginPath(); ctx.moveTo(680, 580); ctx.lineTo(820, 580); ctx.lineTo(820, 530); ctx.lineTo(900, 620); ctx.lineTo(820, 710); ctx.lineTo(820, 660); ctx.lineTo(680, 660); ctx.closePath(); ctx.fill(); ctx.restore(); }
  tag(540, 860, "🧍 Tú: DERECHO", kd, { size: 48, bg: "#2fbf71", col: "#fff" });
  tag(540, 970, "🏍️ Tu moto: VOLTEA", ko, { size: 48, bg: NAR, col: "#1e2230" });
};
// 3 · la mirada del conductor en la esquina: ve la luz, cree que voltea y arranca
SH.r74_pov = (t, lt, sc) => {
  const kp = tk("piensa", sc, lt, -0.2, 0.4), ka = tk("arranca.", sc, lt, -0.2, 0.35), acerca = easeIn(clamp(lt / 3.2));
  const sh = ka > 0 && ka < 1 ? Math.sin(lt * 60) * 10 * (1 - ka) : 0;
  ctx.save(); ctx.translate(0, sh);
  const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, "#9fd6ff"); g.addColorStop(1, "#e6f5ff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#c9ced6"; ctx.fillRect(0, 900, W, 260); ctx.fillStyle = "#4a4f5a"; ctx.beginPath(); ctx.moveTo(-100, 1250); ctx.lineTo(W + 100, 1250); ctx.lineTo(W + 100, 1050); ctx.lineTo(-100, 1050); ctx.fill();
  for (let i = 0; i < 5; i++) { ctx.fillStyle = ["#f4a259", "#5fb4ff", "#e76f51", "#8ac926", "#c77dff"][i]; rr(i * 240 - 40, 560 - (i % 2) * 80, 220, 380 + (i % 2) * 80, 10); ctx.fill(); }
  const mx = lerp(900, 640, acerca), ms = lerp(0.22, 0.62, acerca); motoFrente(mx, 1240, ms, t, true);
  // marco del parabrisas, tablero y timón
  ctx.fillStyle = "#14161c"; ctx.fillRect(0, 0, W, 170); ctx.fillRect(0, 0, 60, H); ctx.fillRect(W - 60, 0, 60, H); ctx.beginPath(); ctx.moveTo(0, 1300); ctx.quadraticCurveTo(540, 1180, W, 1300); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  ctx.fillStyle = "#262a33"; ctx.beginPath(); ctx.moveTo(0, 1380); ctx.quadraticCurveTo(540, 1290, W, 1380); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  ctx.strokeStyle = "#0d0f13"; ctx.lineWidth = 46; ctx.beginPath(); ctx.arc(360, 1800, 300, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.restore();
  if (kp > 0) { ctx.save(); ctx.translate(330, 640); ctx.scale(backOut(kp), backOut(kp)); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(0, 0, 280, 120, 0, 0, Math.PI * 2); ctx.fill(); circ(150, 150, 30, "#fff"); circ(200, 200, 18, "#fff");
    ctx.fillStyle = "#1e2230"; ctx.font = `900 54px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Va a voltear 👉", 0, 4); ctx.restore(); }
  tag(540, 440, "👀 El que va a salir de la esquina", clamp(lt / 0.3), { size: 44, bg: "#fff" });
  stamp(440, 1080, "¡ARRANCA!", "", ka);
};
// 4 · giro: dentro del casco no se oye el clic
SH.r74_casco = (t, lt, sc) => {
  ctx.fillStyle = "#1e2230"; ctx.fillRect(0, 0, W, H);
  const kc = tk("clic.", sc, lt, -0.3, 0.4), kn = tk("sabes", sc, lt, -0.2, 0.35);
  ctx.save(); ctx.translate(540, 1150);
  ctx.fillStyle = "#2b2f38"; ctx.beginPath(); ctx.arc(0, 0, 420, Math.PI * 0.85, Math.PI * 2.15); ctx.closePath(); ctx.fill(); // casco en corte
  ctx.fillStyle = "#e8e2d4"; ctx.beginPath(); ctx.arc(0, 0, 360, Math.PI * 0.85, Math.PI * 2.15); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f1bf98"; ctx.beginPath(); ctx.ellipse(0, 60, 230, 270, 0, 0, Math.PI * 2); ctx.fill(); circ(-215, 60, 40, "#e9a97f"); // cabeza y oreja
  ctx.fillStyle = "#3a2a22"; ctx.beginPath(); ctx.ellipse(-20, -150, 200, 90, 0, Math.PI, Math.PI * 2); ctx.fill(); // pelo
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(120, 10, 34, 26, 0, 0, Math.PI * 2); ctx.fill(); circ(132, 12, 14, "#3a2a22"); ctx.strokeStyle = "#3a2a22"; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(90, -40); ctx.lineTo(150, -46); ctx.stroke(); // ojo y ceja
  ctx.strokeStyle = "#c98a63"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(215, 40); ctx.quadraticCurveTo(250, 110, 205, 125); ctx.stroke(); ctx.strokeStyle = "#8a3a2a"; ctx.beginPath(); ctx.moveTo(150, 200); ctx.quadraticCurveTo(180, 215, 205, 196); ctx.stroke(); // nariz y boca
  ctx.fillStyle = "#3c4454"; ctx.beginPath(); ctx.moveTo(150, -40); ctx.quadraticCurveTo(440, 20, 420, 200); ctx.lineTo(220, 200); ctx.closePath(); ctx.fill(); ctx.restore();
  for (let i = 0; i < 7; i++) { const p = (t * 1.4 + i / 7) % 1, y = 700 + i * 120; ctx.strokeStyle = `rgba(180,220,255,${0.8 * (1 - p)})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(W - p * 1100, y); ctx.lineTo(W - p * 1100 + 200, y); ctx.stroke(); }
  // el "clic clic" que choca contra el casco
  const xs = lerp(-60, 60, (t * 1.5) % 1); ctx.save(); ctx.globalAlpha = titila(t) ? 1 : 0.35; ctx.fillStyle = NAR; ctx.font = `900 60px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("clic", 130 + xs, 820); ctx.fillText("clic", 170 + xs, 920); ctx.restore(); circ(60, 870, 34, titila(t) ? NAR : "#7a5a20"); if (titila(t)) glow(60, 870, 100, "rgba(255,170,30,0.7)");
  if (kc > 0) { ctx.save(); ctx.translate(200, 870); ctx.scale(backOut(kc), backOut(kc)); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, 110, 0, Math.PI * 2); ctx.moveTo(-78, -78); ctx.lineTo(78, 78); ctx.stroke(); ctx.restore(); }
  ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.04); const k0 = clamp(lt / 0.25); ctx.scale(backOut(k0), backOut(k0)); ctx.fillStyle = "#e53935"; rr(-300, -70, 600, 140, 30); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 72px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Y LO PEOR…", 0, 4); ctx.restore();
  tag(540, 620, "🤷 Tú ni sabes que la llevas prendida", kn, { size: 42, bg: "#fff" });
  tag(540, 1700, "🔇 Con el casco NO se oye el clic", kc, { size: 46, bg: "#ffd23f" });
};
// 5 · el truco: después de cada giro, mira el tablero y apágala
SH.r74_truco = (t, lt, sc) => {
  ctx.fillStyle = "#0f1116"; ctx.fillRect(0, 0, W, H);
  const km = tk("tablero", sc, lt, -0.3, 0.4), kap = tk("apágala.", sc, lt, -0.3, 0.4), ksola = tk("sola,", sc, lt, -0.3, 0.35), kcos = tk("costumbre.", sc, lt, -0.3, 0.35);
  const on = kap < 0.5;
  // tablero redondo
  ctx.save(); ctx.translate(540, 920); circ(0, 0, 330, "#2b2f38"); circ(0, 0, 300, "#14161c"); ctx.strokeStyle = "#e9e9e9"; ctx.lineWidth = 8;
  for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.8 + i / 10 * Math.PI * 1.4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 250, Math.sin(a) * 250); ctx.lineTo(Math.cos(a) * 280, Math.sin(a) * 280); ctx.stroke(); }
  ctx.strokeStyle = "#e53935"; ctx.lineWidth = 10; const na = Math.PI * 0.8 + 0.45 * Math.PI * 1.4 + Math.sin(t * 2) * 0.02; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(na) * 230, Math.sin(na) * 230); ctx.stroke(); circ(0, 0, 24, "#e9e9e9");
  const ver = on && titila(t); ctx.fillStyle = ver ? "#3ee07a" : "#24402e"; ctx.beginPath(); ctx.moveTo(60, 150); ctx.lineTo(150, 150); ctx.lineTo(150, 110); ctx.lineTo(220, 180); ctx.lineTo(150, 250); ctx.lineTo(150, 210); ctx.lineTo(60, 210); ctx.closePath(); ctx.fill(); if (ver) glow(140, 180, 140, "rgba(62,224,122,0.6)");
  ctx.restore();
  if (km > 0) { ctx.strokeStyle = `rgba(255,210,63,${km})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(540, 920, 350, 0, Math.PI * 2); ctx.stroke(); }
  // manubrio izquierdo con el suiche y el pulgar
  ctx.fillStyle = "#2b2f38"; rr(-40, 1380, 640, 120, 50); ctx.fill(); ctx.fillStyle = "#1e2230"; rr(380, 1300, 230, 280, 40); ctx.fill();
  const sx = lerp(530, 495, easeOut(kap)); ctx.fillStyle = "#c9ced6"; rr(sx - 30, 1420, 60, 50, 14); ctx.fill(); ctx.fillStyle = NAR; ctx.font = `900 30px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("◀ ▶", 495, 1400);
  ctx.save(); ctx.translate(sx + 30 + (1 - kap) * 40, 1450); ctx.rotate(-0.2); ctx.fillStyle = OUT; rr(-20, -60, 260, 120, 60); ctx.fill(); ctx.fillStyle = "#f1bf98"; rr(-12, -52, 244, 104, 52); ctx.fill(); ctx.restore();
  tag(540, 440, "✅ EL TRUCO", clamp(lt / 0.3), { size: 60, bg: "#ffd23f" });
  tag(540, 555, "🔁 Después de cada giro", tk("giro,", sc, lt, -0.2, 0.35), { size: 48, bg: "#fff" });
  tag(540, 1310, "👆 ¡APÁGALA!", kap, { size: 56, bg: "#2fbf71", col: "#fff" });
  tag(540, 1700, "¿No se apaga sola? → ¡COSTUMBRE!", Math.max(ksola, kcos) > 0 ? Math.max(ksola, kcos) : 0, { size: 44, bg: NAR, col: "#1e2230" });
};
// 6 · CTA: la moto sale del garaje ya con la direccional prendida
SH.r74_cta = (t, lt, sc) => {
  const k = clamp(lt / 0.4); ciudadArriba(t, 1500 + lt * 300); motoArriba(560, 1500, 0, 0.8, t, true);
  ctx.fillStyle = `rgba(20,24,40,${0.5 * k})`; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(540, 820); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "#fff"; rr(-430, -200, 860, 400, 50); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 50px ${FONT}`; ctx.fillText("Mándaselo al que lleva", 0, -100); ctx.fillStyle = NAR; ctx.font = `900 62px ${FONT}`; ctx.fillText("LA DIRECCIONAL", 0, -10); ctx.fillStyle = "#1e2230"; ctx.font = `900 50px ${FONT}`; ctx.fillText("prendida desde la casa 🏠", 0, 80); ctx.restore();
};
})();
