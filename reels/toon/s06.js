// Serie · EL PARCE · Cap. 3 — "El páramo a las 4 a. m.". Mundo: de tierra caliente (palmas) al páramo (frailejones y neblina).
// Recurso central: el Parce en camiseta que se congela (carámbanos en el bigote), la bolsa de basura otra vez (callback del cap. 1)
// y la novia que SÍ empacó: saca el impermeable real (clip montado en post dentro de PARCE3_REAL).
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420";
window.PARCE3_REAL = { x: 520, y: 560, w: 440, h: 782 };

function camino(t, frio, o = {}) { // carretera de madrugada que pasa de palmas (frio 0) a páramo (frio 1)
  const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, mixC("#1d2440", "#3b4a6e", frio)); g.addColorStop(1, mixC("#e98a5a", "#b9c6dc", frio)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1300);
  for (let i = 0; i < 12; i++) circ(rnd(i + 2) * W, rnd(i + 5) * 400 + 60, 3, `rgba(255,255,255,${0.5 + 0.4 * Math.sin(t * 2 + i)})`);
  ctx.fillStyle = mixC("#3c5a3a", "#55606e", frio); ctx.beginPath(); ctx.moveTo(0, 1100); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, 960 - 140 * Math.abs(Math.sin(x / 260 + 1)) * (0.5 + frio)); ctx.lineTo(W, 1300); ctx.lineTo(0, 1300); ctx.fill();
  ctx.fillStyle = mixC("#5d8a45", "#6b7a52", frio); ctx.fillRect(0, 1150, W, 400);
  const d = (o.dist || 0); for (let i = 0; i < 7; i++) { const x = ((i * 200 - d * 600) % (W + 300) + W + 300) % (W + 300) - 150, y = 1230 + (i % 2) * 40;
    if (frio < 0.5) { seg([x, y], [x + 10, y - 260], 22, "#7a5a3a"); for (let k = 0; k < 6; k++) { ctx.save(); ctx.translate(x + 10, y - 260); ctx.rotate(-Math.PI / 2 + (k - 2.5) * 0.55); ctx.fillStyle = "#2f8a3e"; ctx.beginPath(); ctx.ellipse(70, 0, 80, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } }
    else { seg([x, y], [x, y - 120], 30, "#6b5a3e"); for (let k = 0; k < 8; k++) { ctx.save(); ctx.translate(x, y - 125); ctx.rotate(-Math.PI / 2 + (k - 3.5) * 0.32); ctx.fillStyle = "#a9b88a"; ctx.beginPath(); ctx.ellipse(40, 0, 46, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } circ(x, y - 130, 12, "#e8d26a"); } }
  ctx.fillStyle = "#3e434d"; ctx.fillRect(0, 1500, W, 330); ctx.fillStyle = "#e9e9e9"; ctx.fillRect(0, 1500, W, 8);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = "#f2c230"; rr(((i * 260 - d * 900) % 1400 + 1400) % 1400 - 160, 1660, 130, 16, 8); ctx.fill(); }
  if (frio > 0.4) for (let i = 0; i < 4; i++) { const x = ((i * 420 + t * 50) % (W + 600)) - 300; ctx.fillStyle = `rgba(235,240,250,${0.3 * frio})`; ctx.beginPath(); ctx.ellipse(x, 1250 + i * 70, 380, 70, 0, 0, Math.PI * 2); ctx.fill(); }
}
function pareja(x, gy, s, t, o = {}) { // Parce manejando y la novia atrás (con su chaqueta y morral)
  motoSide(x, gy, s, t, { noRider: true });
  const HN = jineteParce(x - 200 * s, gy - 60 * s, s, t, { parcera: true, mood: o.moodN || "feliz" });
  ctx.save(); ctx.translate(HN[0] - 150 * s, HN[1] + 260 * s); ctx.scale(s, s); ctx.fillStyle = OUT; rr(-70, -90, 140, 180, 30); ctx.fill(); ctx.fillStyle = "#7b4fd6"; rr(-62, -82, 124, 164, 26); ctx.fill(); ctx.restore(); // morral
  const HP = jineteParce(x, gy, s, t, { mood: o.mood || "feliz", camiseta: !o.imp, impermeable: !!o.imp, tilt: o.tilt || 0 });
  if (o.bolsa) { ctx.save(); ctx.translate(x - 40 * s, gy - 360 * s); ctx.scale(s, s); ctx.rotate(Math.sin(t * 12) * 0.04); ctx.fillStyle = "#0f1116"; ctx.beginPath(); ctx.moveTo(-150, -150); ctx.quadraticCurveTo(40, -230, 120, -120); ctx.quadraticCurveTo(170, 20, 110, 120); ctx.quadraticCurveTo(-20, 170, -150, 100); ctx.quadraticCurveTo(-200, -20, -150, -150); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.beginPath(); ctx.ellipse(-20, -90, 90, 20, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  return { HP, HN };
}
function carambanos(h, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(h[0] + 40 * s, h[1] + 70 * s); ctx.scale(s, s);
  for (let i = 0; i < 4; i++) { const L = (30 + (i % 2) * 22) * k; ctx.fillStyle = "rgba(200,235,255,0.95)"; ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-30 + i * 22, 0); ctx.lineTo(-20 + i * 22, 0); ctx.lineTo(-25 + i * 22, L); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function vientoFlechas(t, k, rebota) { for (let i = 0; i < 6; i++) { const p = (t * 1.2 + i * 0.37) % 1, y = 1000 + (i * 0.618 % 1) * 500, x = lerp(W + 100, rebota ? 760 : -200, p);
  ctx.save(); ctx.globalAlpha = 0.85 * k; ctx.strokeStyle = "#b7e2ff"; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 140, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 34, y - 24); ctx.moveTo(x, y); ctx.lineTo(x + 34, y + 24); ctx.stroke(); ctx.restore(); } }
function badge(k) { capitulo("EL PARCE", 3, "El páramo a las 4 a. m.", k); }

SH.c4_gancho = (t, lt, sc) => { // tierra caliente, 4 a. m.: el Parce en camiseta, feliz; ella con chaqueta y morral
  const kc = tk("calor.", sc, lt, -0.2, 0.35), z = lerp(1.1, 1.0, easeOut(clamp(lt / 1.5)));
  cam(z, 540, 1300, () => { camino(t, 0, { dist: t * 0.6 }); pareja(560, 1760, 1.25, t, { mood: "feliz", moodN: "serio" }); speedLines(t, 0.3); });
  ctx.save(); ctx.translate(540, 540); ctx.rotate(-0.03); ctx.fillStyle = "#1e2230"; rr(-440, -150, 880, 300, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 62px ${FONT}`; ctx.fillText("Salí en CAMISETA", 0, -52); ctx.fillStyle = "#ffd23f"; ctx.font = `900 74px ${FONT}`; ctx.fillText("AL PÁRAMO 🥶", 0, 46); ctx.restore();
  tag(540, 840, "🕓 4:00 a. m.", clamp((lt - tt("cuatro", sc, -0.2)) / 0.35), { size: 50, bg: "#fff" });
  tag(540, 960, "🌴 “Allá hace calor”", kc, { size: 50, bg: "#ff8a3d", col: "#fff" });
  badge(tk("tres:", sc, lt, 0.1, 0.4) * (1 - tk("camiseta…", sc, lt, 0, 0.3)));
};
SH.c4_paramo = (t, lt, sc) => { // sube al páramo: neblina, frailejones; se le congela hasta el bigote
  const kf = clamp(lt / 1.2), kb = tk("bigote.", sc, lt, -0.4, 0.5), zc = easeInOut(tk("congeló", sc, lt, -0.2, 0.6));
  let H2 = null; const z = lerp(1.0, 2.2, zc);
  cam(z, lerp(540, 600, zc), lerp(1300, 1020, zc), () => { camino(t, kf, { dist: t * 0.4 }); ctx.save(); ctx.translate(Math.sin(t * 50) * 4 * kf, 0); H2 = pareja(560, 1760, 1.25, t, { mood: "frio", moodN: "frio" }); ctx.restore(); carambanos(H2.HP, 1.25 * 0.62, kb); });
  tag(540, 680, "🏔️ Páramo", tk("páramo", sc, lt, -0.2, 0.35) * (1 - zc), { size: 54, bg: "#5fb4ff", col: "#fff" });
  tag(540, 1700, "🧊 ¡Hasta el bigote!", kb, { size: 54, bg: "#fff" });
};
SH.c4_bolsa = (t, lt, sc) => { // se envuelve en una bolsa de basura… otra vez (callback del cap. 1)
  const kb = tk("bolsa", sc, lt, -0.3, 0.5), ko = tk("otra", sc, lt, -0.1, 0.35);
  camino(t, 1, { dist: t * 0.3 }); pareja(560, 1760, 1.25, t, { mood: "frio", moodN: "susto", bolsa: kb > 0 }); vientoFlechas(t, 1, false);
  tag(540, 700, "🗑️ La bolsa de basura…", kb, { size: 52, bg: "#1e2230", col: "#fff" });
  if (ko > 0) { ctx.save(); ctx.translate(780, 920); ctx.rotate(0.14); ctx.scale(backOut(ko), backOut(ko)); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 12; rr(-200, -70, 400, 140, 20); ctx.stroke(); ctx.fillStyle = "#e53935"; ctx.font = `900 64px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¡OTRA VEZ!", 0, 4); ctx.restore(); }
};
SH.c4_empaque = (t, lt, sc) => { // paran en la orilla: ella saca el impermeable del morral (clip real en la tarjeta)
  const ke = tk("empaqué.", sc, lt, -0.3, 0.45), ki = tk("impermeable", sc, lt, -0.2, 0.4);
  camino(t, 1); motoSide(820, 1720, 0.7, t, { noRider: true });
  parcePro(250, 1960, 0.6, t, { mood: "frio", camiseta: true, cubo: false, look: [0.6, 0] });
  parceraPro(560, 1960, 0.62, t, { mood: ke > 0 ? "guino" : "bravo", armL: "jarra", armR: ke > 0 ? "arriba" : "senala", look: [-0.5, 0] });
  if (ke > 0) { const R = PARCE3_REAL, e = easeOut(ke); glow(R.x + R.w / 2, R.y + R.h / 2, 420 * e, "rgba(255,210,63,0.45)");
    ctx.save(); ctx.globalAlpha = e; ctx.fillStyle = "#fff"; rr(R.x - 14, R.y - 14, R.w + 28, R.h + 28, 34); ctx.fill(); ctx.fillStyle = "#0e1118"; rr(R.x, R.y, R.w, R.h, 24); ctx.fill(); ctx.restore();
    tag(R.x + R.w / 2, R.y - 50, "• REAL · BikerPro", ke, { size: 40, bg: "#e53935", col: "#fff" }); }
  tag(300, 700, "🎒 “Yo SÍ empaqué”", tk("Yo", sc, lt, -0.1, 0.35), { size: 46, bg: "#fff" });
  tag(300, 1500, "✅ De dos piezas", ki, { size: 46, bg: "#2fbf71", col: "#fff" });
};
SH.c4_viento = (t, lt, sc) => { // con el impermeable encima: el viento rebota y el Parce feliz otra vez
  const kv = tk("viento.", sc, lt, -0.3, 0.4);
  cam(lerp(1.15, 1.0, easeOut(clamp(lt / 1.2))), 540, 1300, () => { camino(t, 1, { dist: t * 0.6 }); pareja(560, 1760, 1.25, t, { mood: "feliz", moodN: "feliz", imp: true }); vientoFlechas(t, 1, true); speedLines(t, 0.3); });
  tag(540, 700, "🧥 Encima de la camiseta", clamp(lt / 0.3), { size: 50, bg: "#ffd23f" });
  tag(540, 820, "🌬️ ¡Se acabó el viento!", kv, { size: 52, bg: "#2fbf71", col: "#fff" });
};
SH.c4_cta = (t, lt, sc) => { // CTA + adelanto del cap. 4: el retén
  const k = clamp(lt / 0.4), k4 = tk("cuatro:", sc, lt, -0.3, 0.4);
  camino(t, 1, { dist: t * 0.2 }); pareja(560, 1760, 1.1, t, { mood: "guino", moodN: "feliz", imp: true });
  ctx.save(); ctx.translate(540, 620); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 290, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -140, 880, 280, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.fillText("Mándeselo al que dice", 0, -70); ctx.fillStyle = "#e53935"; ctx.font = `900 62px ${FONT}`; ctx.fillText("“ALLÁ HACE CALOR”", 0, -4); ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.fillText("y sale en camiseta 👕", 0, 66); ctx.restore();
  tag(540, 960, "🚔 CAP. 4: el retén", k4, { size: 52, bg: "#1e2230", col: "#ffd23f" });
};
})();
