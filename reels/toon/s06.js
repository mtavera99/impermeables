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
  const HN = jineteParce(x - 196 * s, gy - 62 * s, s * 0.93, t, { parcera: true, mood: o.moodN || "feliz" });
  ctx.save(); ctx.translate(HN[0] - 150 * s, HN[1] + 260 * s); ctx.scale(s, s); ctx.fillStyle = OUT; rr(-70, -90, 140, 180, 30); ctx.fill(); ctx.fillStyle = "#7b4fd6"; rr(-62, -82, 124, 164, 26); ctx.fill(); ctx.restore(); // morral
  const HP = jineteParce(x, gy, s, t, { mood: o.mood || "feliz", camiseta: !o.imp, impermeable: !!o.imp, tilt: o.tilt || 0 });
  return { HP, HN };
}
function carambanos(h, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(h[0] + 40 * s, h[1] + 70 * s); ctx.scale(s, s);
  for (let i = 0; i < 4; i++) { const L = (30 + (i % 2) * 22) * k; ctx.fillStyle = "rgba(200,235,255,0.95)"; ctx.strokeStyle = OUT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-30 + i * 22, 0); ctx.lineTo(-20 + i * 22, 0); ctx.lineTo(-25 + i * 22, L); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function vientoFlechas(t, k, rebota) { for (let i = 0; i < 6; i++) { const p = (t * 1.2 + i * 0.37) % 1, y = 1000 + (i * 0.618 % 1) * 500, x = lerp(W + 100, rebota ? 760 : -200, p);
  ctx.save(); ctx.globalAlpha = 0.85 * k; ctx.strokeStyle = "#b7e2ff"; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 140, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 34, y - 24); ctx.moveTo(x, y); ctx.lineTo(x + 34, y + 24); ctx.stroke(); ctx.restore(); } }
function badge(k) { capitulo("EL PARCE", 3, "El páramo a las 4 a. m.", k); }
function casaNoche(t) { // frente de la casa a las 4 a. m. en tierra caliente: bombillo del corredor, palmas y la moto parqueada
  const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, "#141a33"); g.addColorStop(1, "#3a3a5e"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 16; i++) circ(rnd(i + 3) * W, rnd(i + 7) * 500 + 40, 3, `rgba(255,255,255,${0.5 + 0.4 * Math.sin(t * 2 + i)})`); circ(860, 200, 60, "#f4f0d8");
  ctx.fillStyle = "#e8c27a"; ctx.fillRect(0, 760, W, 900); ctx.fillStyle = "#c79a52"; ctx.fillRect(0, 760, W, 40); // pared
  ctx.fillStyle = "#b5482f"; ctx.beginPath(); ctx.moveTo(-40, 780); ctx.lineTo(W + 40, 780); ctx.lineTo(W - 60, 640); ctx.lineTo(60, 640); ctx.closePath(); ctx.fill(); // tejas
  ctx.fillStyle = OUT; rr(90, 960, 230, 470, 20); ctx.fill(); ctx.fillStyle = "#7a4a2a"; rr(100, 970, 210, 460, 16); ctx.fill(); circ(280, 1210, 10, "#ffd23f"); // puerta
  ctx.fillStyle = OUT; rr(760, 930, 220, 200, 16); ctx.fill(); ctx.fillStyle = "#ffe9a8"; rr(770, 940, 200, 180, 12); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(870, 940); ctx.lineTo(870, 1120); ctx.moveTo(770, 1030); ctx.lineTo(970, 1030); ctx.stroke(); // ventana
  glow(540, 840, 300 + Math.sin(t * 9) * 8, "rgba(255,226,150,0.5)"); circ(540, 840, 26, "#fff3c4"); // bombillo
  ctx.fillStyle = "#8c8f96"; ctx.fillRect(0, 1640, W, 300); ctx.fillStyle = "#6f7279"; ctx.fillRect(0, 1640, W, 14); // andén
  for (let i = 0; i < 2; i++) { const x = i ? 1010 : 40; seg([x, 1660], [x + 10, 1100], 26, "#7a5a3a"); for (let k = 0; k < 6; k++) { ctx.save(); ctx.translate(x + 10, 1100); ctx.rotate(-Math.PI / 2 + (k - 2.5) * 0.55 + Math.sin(t * 2 + k) * 0.03); ctx.fillStyle = "#2f8a3e"; ctx.beginPath(); ctx.ellipse(90, 0, 100, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } }
  ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.font = `900 54px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("🌡️ 26°", 870, 900);
}
function montanaLejos(t, k) { // plano general: la carretera en zigzag subiendo al páramo y la moto chiquitica
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2b3556"); g.addColorStop(0.55, "#8c9ab8"); g.addColorStop(1, "#c8d2e2"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  [["#55617a", 700, 0.8], ["#6b7790", 950, 1.1], ["#7f8ba3", 1250, 1.5]].forEach(([c, y, a]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, y - 260 * Math.abs(Math.sin(x / (300 * a) + a))); ctx.lineTo(W, H); ctx.fill(); });
  const P = [[140, 1820], [880, 1640], [200, 1440], [860, 1260], [300, 1080], [760, 930]]; ctx.strokeStyle = "#3e434d"; ctx.lineWidth = 46; ctx.lineJoin = "round"; ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
  ctx.strokeStyle = "#f2c230"; ctx.lineWidth = 5; ctx.setLineDash([18, 16]); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < 14; i++) { const x = rnd(i + 30) * W, y = 1000 + rnd(i + 40) * 900; seg([x, y], [x, y - 40], 12, "#6b5a3e"); circ(x, y - 46, 16, "#a9b88a"); }
  const u = clamp(k) * (P.length - 1), i0 = Math.min(P.length - 2, Math.floor(u)), f = u - i0, mx = lerp(P[i0][0], P[i0 + 1][0], f), my = lerp(P[i0][1], P[i0 + 1][1], f);
  ctx.save(); ctx.translate(mx, my); ctx.scale(P[i0 + 1][0] < P[i0][0] ? -1 : 1, 1); motoSide(0, 18, 0.16, t, { noRider: true }); jineteParce(-32, 8, 0.16, t, { parcera: true }); jineteParce(0, 18, 0.16, t, { camiseta: true }); ctx.restore();
  glow(mx + 40, my - 20, 60, "rgba(255,240,180,0.6)");
  for (let i = 0; i < 5; i++) { const x = ((i * 300 + t * 40) % (W + 600)) - 300; ctx.fillStyle = "rgba(235,240,250,0.35)"; ctx.beginPath(); ctx.ellipse(x, 800 + i * 230, 420, 70, 0, 0, Math.PI * 2); ctx.fill(); }
}

SH.c4_gancho = (t, lt, sc) => { // frente a la casa a las 4 a. m.: el Parce en camiseta abanicándose; ella con chaqueta, morral y cara de "¿en serio?"
  const kc = tk("calor.", sc, lt, -0.2, 0.35), z = lerp(1.12, 1.0, easeOut(clamp(lt / 1.5)));
  cam(z, 540, 1300, () => { casaNoche(t); motoSide(560, 1700, 0.5, t, { noRider: true });
    parcePro(300, 1960, 0.62, t, { mood: "feliz", camiseta: true, cubo: false, armR: kc > 0 ? "pulgar" : "saludo", look: [0.3, 0] });
    ctx.save(); ctx.translate(990, 1880); ctx.fillStyle = OUT; rr(-70, -90, 140, 180, 30); ctx.fill(); ctx.fillStyle = "#7b4fd6"; rr(-62, -82, 124, 164, 26); ctx.fill(); ctx.fillStyle = "#5a35a8"; rr(-40, -20, 80, 60, 14); ctx.fill(); ctx.restore(); // morral en el piso
    parceraPro(790, 1960, 0.6, t, { mood: kc > 0 ? "bravo" : "serio", armL: "jarra", armR: "jarra", look: [-0.6, 0] }); });
  ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.03); ctx.fillStyle = "#1e2230"; rr(-440, -150, 880, 300, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 62px ${FONT}`; ctx.fillText("Salí en CAMISETA", 0, -52); ctx.fillStyle = "#ffd23f"; ctx.font = `900 74px ${FONT}`; ctx.fillText("AL PÁRAMO 🥶", 0, 46); ctx.restore();
  tag(300, 1080, "🕓 4:00 a. m.", clamp((lt - tt("cuatro", sc, -0.2)) / 0.35), { size: 48, bg: "#fff" });
  tag(300, 1190, "🌴 “Allá hace calor”", kc, { size: 46, bg: "#ff8a3d", col: "#fff" });
  badge(tk("tres:", sc, lt, 0.1, 0.4) * (1 - tk("camiseta…", sc, lt, 0, 0.3)));
};
SH.c4_paramo = (t, lt, sc) => { // plano general de la subida; en "congeló" corte a primer plano de la cara con carámbanos
  const kc = tk("congeló", sc, lt, -0.15, 0.3), kb = tk("bigote.", sc, lt, -0.4, 0.5);
  if (kc <= 0) { montanaLejos(t, clamp(lt / 1.6)); tag(540, 560, "🏔️ Subiendo al páramo", tk("páramo", sc, lt, -0.3, 0.35), { size: 54, bg: "#5fb4ff", col: "#fff" }); return; }
  let H2 = null; cam(2.3, 600, 1020, () => { camino(t, 1, { dist: t * 0.4 }); ctx.save(); ctx.translate(Math.sin(t * 50) * 4, 0); H2 = pareja(560, 1760, 1.25, t, { mood: "frio", moodN: "frio" }); ctx.restore(); carambanos(H2.HP, 1.25 * 0.62, kb); });
  for (let i = 0; i < 30; i++) circ(rnd(i + 9) * W, ((rnd(i + 3) * H + t * 120 * (0.5 + rnd(i))) % H), 4 + rnd(i) * 5, "rgba(255,255,255,0.8)");
  tag(540, 1700, "🧊 ¡Hasta el bigote!", kb, { size: 54, bg: "#fff" });
};
SH.c4_bolsa = (t, lt, sc) => { // se orillan en el páramo: el Parce de pie, envuelto en la bolsa de basura que aletea… otra vez
  const kb = tk("bolsa", sc, lt, -0.3, 0.5), ko = tk("otra", sc, lt, -0.1, 0.35), z = lerp(1.0, 1.25, easeInOut(clamp(lt / 2.5)));
  cam(z, 470, 1250, () => { camino(t, 1); motoSide(860, 1720, 0.6, t, { noRider: true });
    parcePro(460, 1990, 0.7, t, { mood: "frio", camiseta: true, cubo: false, bolsa: kb > 0.05, look: [0.2, -0.2], armL: "abajo", armR: "abajo" }); vientoFlechas(t, 1, false); });
  tag(540, 640, "🗑️ La bolsa de basura…", kb, { size: 52, bg: "#1e2230", col: "#fff" });
  if (ko > 0) { ctx.save(); ctx.translate(760, 860); ctx.rotate(0.14); ctx.scale(backOut(ko), backOut(ko)); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 12; rr(-200, -70, 400, 140, 20); ctx.stroke(); ctx.fillStyle = "#e53935"; ctx.font = `900 64px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¡OTRA VEZ!", 0, 4); ctx.restore(); }
};
SH.c4_empaque = (t, lt, sc) => { // ella llega, se ríe y saca el impermeable (dibujado) del morral
  const ke = tk("empaqué.", sc, lt, -0.3, 0.45), ki = tk("impermeable", sc, lt, -0.2, 0.4);
  camino(t, 1); motoSide(880, 1720, 0.6, t, { noRider: true });
  parcePro(235, 1960, 0.58, t, { mood: "frio", camiseta: true, cubo: false, bolsa: true, look: [0.6, 0] });
  parceraPro(470, 1960, 0.62, t, { mood: ke > 0 ? "guino" : "bravo", armL: "jarra", armR: ke > 0 ? "arriba" : "senala", look: [-0.5, 0] });
  if (ke > 0) { const e = backOut(ke) * 0.72; glow(760, 1050, 300 * easeOut(ke), "rgba(255,210,63,0.4)"); ctx.save(); ctx.translate(760, 1050); ctx.scale(e, e); ctx.rotate(Math.sin(t * 3) * 0.04);
    // chaqueta y pantalón del impermeable, dibujados (negro con franja reflectiva)
    ctx.fillStyle = OUT; rr(-250, -260, 300, 330, 40); ctx.fill(); ctx.fillStyle = "#1d2026"; rr(-242, -252, 284, 314, 34); ctx.fill();
    ctx.fillStyle = OUT; rr(-310, -240, 80, 250, 30); ctx.fill(); rr(30, -240, 80, 250, 30); ctx.fill(); ctx.fillStyle = "#1d2026"; rr(-304, -234, 68, 238, 26); ctx.fill(); rr(36, -234, 68, 238, 26); ctx.fill();
    ctx.fillStyle = "#ff8a1f"; ctx.fillRect(-242, -60, 284, 22); ctx.fillStyle = "#3a3f4a"; ctx.fillRect(-102, -252, 6, 314);
    ctx.fillStyle = OUT; rr(110, -200, 220, 420, 30); ctx.fill(); ctx.fillStyle = "#1d2026"; rr(118, -192, 204, 404, 26); ctx.fill(); ctx.fillStyle = OUT; ctx.fillRect(216, -40, 8, 252); ctx.fillStyle = "#ff8a1f"; ctx.fillRect(118, 120, 204, 20);
    ctx.restore(); }
  tag(300, 700, "🎒 “Yo SÍ empaqué”", tk("Yo", sc, lt, -0.1, 0.35), { size: 46, bg: "#fff" });
  tag(760, 1290, "✅ Chaqueta + pantalón", ki, { size: 46, bg: "#2fbf71", col: "#fff" });
};
SH.c4_viento = (t, lt, sc) => { // con el impermeable encima: el viento rebota y el Parce feliz otra vez
  const kv = tk("viento.", sc, lt, -0.3, 0.4);
  cam(lerp(1.15, 1.0, easeOut(clamp(lt / 1.2))), 540, 1300, () => { camino(t, 1, { dist: t * 0.6 }); pareja(560, 1760, 1.25, t, { mood: "feliz", moodN: "feliz", imp: true }); vientoFlechas(t, 1, true); speedLines(t, 0.3); });
  tag(540, 700, "🧥 Encima de la camiseta", clamp(lt / 0.3), { size: 50, bg: "#ffd23f" });
  tag(540, 820, "🌬️ ¡Se acabó el viento!", kv, { size: 52, bg: "#2fbf71", col: "#fff" });
};
SH.c4_cta = (t, lt, sc) => { // CTA en un mirador al amanecer, de pie: él ya con el impermeable, ella feliz; adelanto del cap. 4
  const k = clamp(lt / 0.4), k4 = tk("cuatro:", sc, lt, -0.3, 0.4);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#f7a95c"); g.addColorStop(0.5, "#fbd39a"); g.addColorStop(1, "#9fb3c9"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  glow(540, 1150, 420, "rgba(255,230,160,0.7)"); circ(540, 1150, 120, "#ffe9a8");
  [["#7d8aa3", 1200], ["#5e6a82", 1380]].forEach(([c, y]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, y - 200 * Math.abs(Math.sin(x / 260 + y))); ctx.lineTo(W, H); ctx.fill(); });
  ctx.fillStyle = "#6b5a3e"; ctx.fillRect(0, 1700, W, 260); ctx.fillStyle = "#8a7552"; for (let x = 0; x < W; x += 120) ctx.fillRect(x, 1640, 16, 80); ctx.fillRect(0, 1650, W, 14); // baranda del mirador
  parcePro(330, 1960, 0.6, t, { mood: "guino", impermeable: true, cubo: false, armR: "pulgar", look: [0.3, 0] });
  parceraPro(720, 1960, 0.58, t, { mood: "feliz", armL: "jarra", armR: "saludo", look: [-0.4, 0] });
  ctx.save(); ctx.translate(540, 520); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 290, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -140, 880, 280, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.fillText("Mándeselo al que dice", 0, -70); ctx.fillStyle = "#e53935"; ctx.font = `900 62px ${FONT}`; ctx.fillText("“ALLÁ HACE CALOR”", 0, -4); ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.fillText("y sale en camiseta 👕", 0, 66); ctx.restore();
  tag(540, 860, "🚔 CAP. 4: el retén", k4, { size: 52, bg: "#1e2230", col: "#ffd23f" });
};
})();
