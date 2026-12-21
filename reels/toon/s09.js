// Serie · EL PARCE · Cap. 5 — "El aguacero que nadie esperaba" (VENDE el impermeable). Mundo: carretera de regreso, de día.
// Tomas nuevas frente al cap. 4: primer plano al sol, plano general con la nube negra solo encima de él, de pie en la orilla empapados,
// la tarjeta con el clip REAL (se monta en post dentro de PARCE5_REAL) y él cantando seco mientras ella escurre.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420";
window.PARCE5_REAL = { x: 300, y: 520, w: 480, h: 853 };

function cielo(t, gris) { const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, mixC("#4fa8ec", "#5d6675", gris)); g.addColorStop(1, mixC("#bfe3ff", "#9aa4b3", gris)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1300);
  if (gris < 0.6) { glow(880, 260, 260, `rgba(255,230,120,${0.6 * (1 - gris)})`); circ(880, 260, 90, mixC("#ffd23f", "#9aa4b3", gris)); } }
function campo(t, gris, d = 0) { ctx.fillStyle = mixC("#6db35a", "#4f6e4d", gris); ctx.fillRect(0, 1150, W, 400);
  for (let i = 0; i < 6; i++) { const x = ((i * 230 - d * 500) % (W + 300) + W + 300) % (W + 300) - 150; seg([x, 1260], [x, 1180], 16, "#7a5a3a"); circ(x, 1150, 60, mixC("#3f8f4a", "#2f5a38", gris)); }
  ctx.fillStyle = "#4a4f5a"; ctx.fillRect(0, 1500, W, 330); ctx.fillStyle = "#e9e9e9"; ctx.fillRect(0, 1500, W, 8);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = "#f2c230"; rr(((i * 260 - d * 900) % 1400 + 1400) % 1400 - 160, 1660, 130, 16, 8); ctx.fill(); }
  ctx.fillStyle = "#3c4049"; ctx.fillRect(0, 1830, W, 100); }
function nube(x, y, s, t, llueve = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (llueve > 0) for (let i = 0; i < 26; i++) { const p = (t * 2.4 + i / 26) % 1, xx = -200 + (i * 37) % 400; seg([xx - 10 * p, 60 + p * 700], [xx - 16 * p, 100 + p * 700], 6, `rgba(170,210,255,${0.8 * llueve})`); }
  [[-130, 10, 100], [-40, -50, 130], [80, -30, 120], [170, 20, 90], [0, 40, 140]].forEach(([cx, cy, r]) => { circ(cx, cy + 6, r + 8, OUT); });
  [[-130, 10, 100], [-40, -50, 130], [80, -30, 120], [170, 20, 90], [0, 40, 140]].forEach(([cx, cy, r]) => { circ(cx, cy, r, "#3b4256"); });
  ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.beginPath(); ctx.ellipse(-60, -90, 90, 26, -0.2, 0, Math.PI * 2); ctx.fill();
  if (Math.sin(t * 3.1) > 0.93) { ctx.strokeStyle = "#ffe86a"; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(40, 100); ctx.lineTo(0, 220); ctx.lineTo(50, 220); ctx.lineTo(10, 340); ctx.stroke(); }
  ctx.restore(); }
function notas(x, y, t, k) { if (k <= 0) return; ["♪", "♫", "♪"].forEach((n, i) => { const p = (t * 0.8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - p) * k; ctx.fillStyle = "#ffd23f"; ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.font = `900 90px ${FONT}`; ctx.textAlign = "center";
  ctx.strokeText(n, x + 40 + i * 50 + Math.sin(t * 4 + i) * 30, y - p * 260); ctx.fillText(n, x + 40 + i * 50 + Math.sin(t * 4 + i) * 30, y - p * 260); ctx.restore(); }); }
function rebote(x, y, t) { for (let i = 0; i < 12; i++) { const k = (t * 2.2 + i / 12) % 1, a = -Math.PI / 2 + (rnd(i) - 0.5) * 2.6; circ(x + Math.cos(a) * k * 170, y + Math.sin(a) * k * 120 + k * k * 120, 8, `rgba(190,225,255,${1 - k})`); } }
function badge(k) { capitulo("EL PARCE", 5, "El aguacero que nadie esperaba", k); }

SH.p5_gancho = (t, lt, sc) => { // primer plano al sol: el Parce muy seguro: "en diciembre no llueve"
  const kl = tk("llueve.", sc, lt, -0.3, 0.35), z = lerp(1.15, 1.0, easeOut(clamp(lt / 1.6)));
  cam(z, 540, 1200, () => { cielo(t, 0); campo(t, 0); parcePro(540, 2450, 1.1, t, { mood: "guino", cubo: false, armR: "pulgar", look: [0.2, 0] }); });
  ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.03); ctx.fillStyle = "#1e2230"; rr(-420, -140, 840, 280, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 64px ${FONT}`; ctx.fillText("“En diciembre", 0, -48); ctx.fillStyle = "#ffd23f"; ctx.font = `900 74px ${FONT}`; ctx.fillText("NO LLUEVE” 😎", 0, 48); ctx.restore();
  badge(tk("cinco:", sc, lt, 0.1, 0.4) * (1 - tk("diciembre", sc, lt, 0, 0.3)));
};
SH.p5_nube = (t, lt, sc) => { // plano general: todos secos al sol y una nube negra solo encima de ellos
  const kn = tk("nube", sc, lt, -0.3, 0.5), ks = tk("secos.", sc, lt, -0.3, 0.35), gris = 0.15 * kn;
  cielo(t, gris); campo(t, gris, t * 0.6);
  [[180, 1790, "#2f5fb0"], [880, 1790, "#2fbf71"]].forEach(([x, y, col]) => motoSide(x, y, 0.42, t, { suit: col }));
  motoSide(540, 1700, 0.55, t, { noRider: true }); jineteParce(540 - 196 * 0.55, 1700 - 62 * 0.55, 0.55 * 0.93, t, { parcera: true, mood: kn > 0 ? "susto" : "feliz", wet: kn }); jineteParce(540, 1700, 0.55, t, { mood: kn > 0 ? "susto" : "feliz", wet: kn });
  nube(500, lerp(-300, 900, easeOut(kn)), 0.95, t, kn);
  tag(540, 1180, "☁️ Solo encima de MÍ", tk("encima", sc, lt, -0.2, 0.35), { size: 52, bg: "#1e2230", col: "#fff" });
  tag(180, 1430, "😎 Seco", ks, { size: 40, bg: "#ffd23f" }); tag(880, 1430, "😎 Seco", ks, { size: 40, bg: "#ffd23f" });
};
SH.p5_novia = (t, lt, sc) => { // de pie en la orilla, empapados; ella brava
  cielo(t, 0.7); campo(t, 0.7); nube(540, 560, 1.3, t, 1); motoSide(860, 1720, 0.6, t, { noRider: true });
  parcePro(300, 1980, 0.66, t, { mood: "susto", wet: 1, cubo: true, look: [0.5, -0.3] });
  parceraPro(640, 1980, 0.64, t, { mood: "bravo", wet: 1, armL: "jarra", armR: "senala", look: [-0.6, 0] });
  tag(640, 980, "💦 “¿Y ahora qué hacemos?”", clamp((lt - tt("¿Y", sc, -0.2)) / 0.3), { size: 46, bg: "#ff6fa5", col: "#fff" });
};
SH.p5_empaque = (t, lt, sc) => { // él saca el impermeable del cubo; tarjeta con el clip REAL; luego aparece con él puesto
  const ky = tk("empaqué", sc, lt, -0.2, 0.35), kc = tk("impermeable", sc, lt, -0.35, 0.35), ko = tk("encima", sc, lt, -0.35, 0.35), puesto = ko > 0.5;
  cielo(t, 0.7); campo(t, 0.7); nube(540, 420, 1.1, t, 1);
  parceraPro(820, 1990, 0.6, t, { mood: "serio", wet: 1, armL: "jarra", armR: "jarra", look: [-0.6, 0] });
  parcePro(330, 1990, 0.7, t, { mood: puesto ? "feliz" : "guino", wet: puesto ? 0 : 1, impermeable: puesto, cubo: !puesto, armR: puesto ? "pulgar" : "arriba", look: [0.3, 0] });
  if (puesto) rebote(330, 1990 - 1090 * 0.7 - 60, t);
  if (ko > 0 && ko < 1) for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + t * 5; circ(330 + Math.cos(a) * 240, 1500 + Math.sin(a) * 330, 10, "#ffd23f"); }
  tag(450, 760, "🎒 “Esta vez empaqué YO”", ky * (1 - kc), { size: 46, bg: "#fff" });
  const kr = kc * (1 - tk("ropa,", sc, lt, -0.1, 0.3)); if (kr > 0) { const R = PARCE5_REAL, e = easeOut(kr); ctx.fillStyle = `rgba(14,16,24,${0.6 * e})`; ctx.fillRect(0, 0, W, H); glow(R.x + R.w / 2, R.y + R.h / 2, 520 * e, "rgba(255,210,63,0.4)");
    ctx.save(); ctx.translate(R.x + R.w / 2, R.y + R.h / 2); ctx.scale(lerp(0.4, 1, e), lerp(0.4, 1, e)); ctx.fillStyle = OUT; rr(-R.w / 2 - 22, -R.h / 2 - 22, R.w + 44, R.h + 44, 44); ctx.fill(); ctx.fillStyle = "#fff"; rr(-R.w / 2 - 12, -R.h / 2 - 12, R.w + 24, R.h + 24, 36); ctx.fill(); ctx.fillStyle = "#0e1118"; rr(-R.w / 2, -R.h / 2, R.w, R.h, 24); ctx.fill(); ctx.restore();
    tag(R.x + R.w / 2, R.y - 60, "• REAL · Impermeable BikerPro", e, { size: 38, bg: "#e53935", col: "#fff" }); tag(R.x + R.w / 2, R.y + R.h + 70, "✅ Dos piezas", tk("piezas,", sc, lt, -0.3, 0.3) * e, { size: 46, bg: "#2fbf71", col: "#fff" }); }
  tag(420, 760, "🧥 Encima de la ropa", ko * (1 - kr), { size: 46, bg: "#ffd23f" });
};
SH.p5_canta = (t, lt, sc) => { // él seco cantando bajo el aguacero; ella escurriendo a su lado
  cam(1.35, 520, 1350, () => { cielo(t, 0.75); campo(t, 0.75); rain(t, 0.9, 0.3);
    parceraPro(760, 1990, 0.62, t, { mood: "bravo", wet: 1, armL: "jarra", armR: "jarra", look: [-0.7, 0] });
    parcePro(360, 1990, 0.68, t, { mood: "feliz", impermeable: true, cubo: false, armL: "arriba", armR: "saludo", look: [0, -0.3] }); rebote(360, 1990 - 1090 * 0.68 - 60, t); notas(360, 1990 - 1090 * 0.68 - 120, t, 1); });
  tag(540, 640, "🎶 Seco y cantando", clamp(lt / 0.3), { size: 52, bg: "#2fbf71", col: "#fff" });
};
SH.p5_cta = (t, lt, sc) => { // cierre: escampa con arcoíris; CTA y pregunta a la comunidad
  const k = clamp(lt / 0.4), kq = tk("¿Y", sc, lt, -0.2, 0.4);
  cielo(t, 0.3); for (let i = 0; i < 6; i++) { ctx.strokeStyle = ["#e53935", "#ff8a1f", "#ffd23f", "#2fbf71", "#2f8fe0", "#7b4fd6"][i]; ctx.globalAlpha = 0.55; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(540, 1500, 780 - i * 26, Math.PI, Math.PI * 2); ctx.stroke(); } ctx.globalAlpha = 1;
  campo(t, 0.2, t * 0.4); motoSide(560, 1760, 1.0, t, { noRider: true }); jineteParce(560 - 196, 1760 - 62, 0.93, t, { parcera: true, mood: "feliz" }); jineteParce(560, 1760, 1.0, t, { mood: "guino", impermeable: true });
  ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 290, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -140, 880, 280, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.fillText("Mándeselo al que nunca", 0, -66); ctx.fillText("carga impermeable porque", 0, -8); ctx.fillStyle = "#e53935"; ctx.font = `900 58px ${FONT}`; ctx.fillText("“NO VA A LLOVER” ☔", 0, 62); ctx.restore();
  tag(540, 860, "👇 ¿Qué le pasa al Parce en el cap. 6?", kq, { size: 42, bg: "#1e2230", col: "#ffd23f" });
};
})();
