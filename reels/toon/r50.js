// Reel 50 — Tu velocímetro te miente. Mundo: POV de noche desde el puesto del motero → balanza de la norma → banco de calibración → GPS en el manubrio → llanta y piñón → el velocímetro-personaje pregunta.
// Recurso central: el velocímetro es un personaje con ojos al que le crece la nariz cuando "miente"; dos agujas (marca / real).
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const GREEN = "#2fd27a";
// velocímetro con cara: val (aguja roja = lo que marca), real (aguja verde, opcional), nose 0..1, look (-1..1)
function speedo(x, y, r, val, o = {}) { const t = NOW; ctx.save(); ctx.translate(x, y);
  ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 40; circ(0, 0, r + 26, "#14161c"); ctx.shadowColor = "transparent"; circ(0, 0, r + 12, "#3a3f4a"); circ(0, 0, r, "#0f1830");
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2, A = (v) => lerp(a0, a1, clamp(v / 140));
  glow(0, 0, r * 1.1, "rgba(80,160,255,0.25)");
  for (let v = 0; v <= 140; v += 10) { const a = A(v), big = v % 20 === 0; seg([Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9], [Math.cos(a) * r * (big ? 0.76 : 0.82), Math.sin(a) * r * (big ? 0.76 : 0.82)], big ? 8 : 4, v >= 110 ? "#ff5a4a" : "#cfe3ff");
    if (big) { ctx.fillStyle = "#cfe3ff"; ctx.font = `800 ${r * 0.11}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(v, Math.cos(a) * r * 0.64, Math.sin(a) * r * 0.64); } }
  // agujas
  if (o.real !== undefined) { const a = A(o.real); ctx.save(); ctx.globalAlpha = o.realA === undefined ? 1 : o.realA; seg([0, 0], [Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8], 12, GREEN); glow(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8, 50, "rgba(47,210,122,0.6)"); ctx.restore(); }
  const a = A(val) + Math.sin(t * 25) * 0.006; seg([0, 0], [Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86], 12, "#ff3b3b"); glow(Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86, 50, "rgba(255,60,60,0.6)"); circ(0, 0, r * 0.07, "#cfe3ff");
  // ojos
  const ey = r * 0.2, look = (o.look || 0) * r * 0.03, blink = Math.abs(Math.sin(t * 0.9)) > 0.985 ? 0.15 : 1;
  [-1, 1].forEach((d) => { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(d * r * 0.17, ey, r * 0.09, r * 0.11 * blink * (o.wink && d === 1 ? 0.15 : 1), 0, 0, Math.PI * 2); ctx.fill(); circ(d * r * 0.17 + look, ey + r * 0.02, r * 0.045 * blink, "#14161c"); });
  if (o.brow) [-1, 1].forEach((d) => seg([d * r * 0.25, ey - r * 0.16 - d * r * 0.03 * o.brow], [d * r * 0.08, ey - r * 0.14 + d * r * 0.03 * o.brow], 8, "#cfe3ff"));
  // nariz de Pinocho
  const nl = (o.nose || 0) * r * 0.9; if (nl > 2) { ctx.fillStyle = "#e9aa82"; ctx.beginPath(); ctx.moveTo(-r * 0.04, ey + r * 0.06); ctx.lineTo(-r * 0.04 - nl, ey + r * 0.11); ctx.lineTo(-r * 0.02, ey + r * 0.18); ctx.closePath(); ctx.fill(); if (nl > r * 0.4) { seg([-r * 0.04 - nl * 0.6, ey + r * 0.09], [-r * 0.04 - nl * 0.6 - 10, ey - r * 0.02], 5, "#5d9a5f"); circ(-r * 0.04 - nl * 0.6 - 14, ey - r * 0.05, 12, "#7dcf5a"); } }
  else { ctx.fillStyle = "#e9aa82"; circ(0, ey + r * 0.1, r * 0.035, "#e9aa82"); }
  // boca
  ctx.strokeStyle = "#cfe3ff"; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.beginPath(); if (o.smile) ctx.arc(0, ey + r * 0.2, r * 0.08, 0.2, Math.PI - 0.2); else { ctx.moveTo(-r * 0.06, ey + r * 0.25); ctx.lineTo(r * 0.06, ey + r * 0.23); } ctx.stroke();
  // lectura digital
  ctx.fillStyle = "#0a0f1e"; rr(-r * 0.2, r * 0.56, r * 0.4, r * 0.2, 12); ctx.fill(); ctx.fillStyle = "#ff6a5a"; ctx.font = `900 ${r * 0.15}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(Math.round(val), 0, r * 0.665);
  ctx.restore(); }
function nightPOV(t, spd) { // la vía de noche vista desde el puesto del motero
  const hor = 760, g = ctx.createLinearGradient(0, 0, 0, hor); g.addColorStop(0, "#070b1d"); g.addColorStop(1, "#24305e"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, hor);
  for (let i = 0; i < 50; i++) circ(rnd(i) * W, rnd(i + 3) * hor * 0.7, 1.5 + rnd(i + 1) * 2, `rgba(255,255,255,${0.4 + 0.5 * Math.abs(Math.sin(t + i))})`);
  for (let i = 0; i < 14; i++) { const x = rnd(i + 20) * W, h = 120 + rnd(i + 4) * 260; ctx.fillStyle = "#121a38"; ctx.fillRect(x - 50, hor - h, 100, h); for (let j = 0; j < 6; j++) if (rnd(i * 7 + j) > 0.5) { ctx.fillStyle = "#ffd77a"; ctx.fillRect(x - 35 + (j % 2) * 40, hor - h + 20 + Math.floor(j / 2) * 40, 20, 18); } }
  ctx.fillStyle = "#1b1e26"; ctx.beginPath(); ctx.moveTo(500, hor); ctx.lineTo(580, hor); ctx.lineTo(W + 600, H); ctx.lineTo(-600, H); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 12; i++) { const z = ((i - t * spd * 3) % 12 + 12) % 12 + 0.5, y0 = hor + 500 / z, y1 = hor + 500 / (z + 0.4); if (y0 > H) continue; const X = (y) => 540 + (y - hor) * 0.04; ctx.fillStyle = "#f2c230"; ctx.beginPath(); ctx.moveTo(X(y1) - (y1 - hor) * 0.02, y1); ctx.lineTo(X(y1) + (y1 - hor) * 0.02, y1); ctx.lineTo(X(y0) + (y0 - hor) * 0.02, y0); ctx.lineTo(X(y0) - (y0 - hor) * 0.02, y0); ctx.fill(); }
  for (let i = 0; i < 8; i++) { const z = ((i * 1.5 - t * spd * 3) % 12 + 12) % 12 + 0.5, y = hor + 500 / z, s = (y - hor) / 500; if (y > H) continue; [-1, 1].forEach((d) => { const x = 540 + d * (y - hor) * 1.2; seg([x, y], [x, y - 260 * s], 8 * s, "#3a3f4a"); glow(x - d * 30 * s, y - 260 * s, 90 * s, "rgba(255,210,120,0.6)"); }); }
  glow(540, hor + 150, 420, "rgba(255,245,200,0.18)");
}
function cockpit() { ctx.fillStyle = "#14161c"; ctx.beginPath(); ctx.moveTo(-50, H); ctx.lineTo(-50, 1150); ctx.quadraticCurveTo(540, 900, W + 50, 1150); ctx.lineTo(W + 50, H); ctx.closePath(); ctx.fill();
  seg([-80, 1220], [W + 80, 1220], 40, "#2b2f38"); ctx.fillStyle = "#1b1d22"; rr(-40, 1180, 200, 90, 40); ctx.fill(); rr(W - 160, 1180, 200, 90, 40); ctx.fill(); }

SH.tablero = (t, lt, sc) => {
  const v = lerp(0, 70, easeOut(clamp(lt / 2.4))), kn = tk("miente.", sc, lt, -0.15, 0.5), kr = tk("sesenta.", sc, lt, -0.5, 0.7);
  nightPOV(t, v / 70); cockpit(); const zz = lerp(1.25, 1, easeOut(clamp(lt / 1))); cam(zz, 540, 1350, () => speedo(540, 1400, 330, v, { nose: backOut(kn) * (lt < tt("miente.", sc, 0.9) ? 1 : 0.55), real: lerp(v, 60, easeInOut(kr)), realA: kr, look: Math.sin(t * 1.5) }));
  if (kn > 0 && kn < 1) { ctx.save(); ctx.globalAlpha = 1 - kn; ctx.fillStyle = "#ff3b3b"; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  tag(300, 880, "Marca 70", tk("setenta,", sc, lt, -0.1, 0.35), { size: 46, bg: "#ff3b3b", col: "#fff" }); tag(790, 880, "Vas a 60", kr, { size: 46, bg: GREEN, col: "#fff" });
};
SH.norma = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#f3ead8"); g.addColorStop(1, "#e2d2b3"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // ¿dañado? llave tachada
  const kd = tk("danado", sc, lt, -0.1, 0.35), kdOff = tk("Las", sc, lt, -0.2, 0.3); if (kd > 0 && kdOff < 1) { ctx.save(); ctx.globalAlpha = 1 - kdOff; ctx.translate(540, 900); ctx.scale(backOut(kd), backOut(kd)); ctx.rotate(-0.6); ctx.fillStyle = "#8f96a3"; rr(-30, -220, 60, 360, 20); ctx.fill(); circ(0, -230, 80, "#8f96a3"); circ(0, -260, 44, "#f3ead8"); ctx.restore();
    const kx = tk("proposito", sc, lt, -0.2, 0.3); if (kx > 0) { ctx.save(); ctx.globalAlpha = 1 - kdOff; seg([380, 720], [380 + 320 * kx, 720 + 320 * kx], 26, "#e53935"); seg([700, 720], [700 - 320 * kx, 720 + 320 * kx], 26, "#e53935"); ctx.restore(); }
    speedo(540, 1450, 200, 70, { wink: lt > tt("proposito", sc, 0) ? 1 : 0, smile: true, nose: 0.3 }); }
  // balanza de la norma
  const kb = tk("Las", sc, lt, -0.1, 0.5); if (kb > 0) { const tilt = lerp(0, 0.22, easeInOut(tk("mas.", sc, lt, -0.3, 0.8))) - lerp(0, 0.1, easeInOut(tk("menos", sc, lt, -0.2, 0.5))) * (1 - tk("mas.", sc, lt, -0.3, 0.3)); const s = backOut(kb);
    ctx.save(); ctx.translate(540, 1000); ctx.scale(s, s); ctx.fillStyle = "#6b4a33"; rr(-30, 0, 60, 640, 20); ctx.fill(); ctx.fillStyle = "#4a3324"; rr(-200, 600, 400, 60, 30); ctx.fill(); circ(0, 0, 40, "#c9a24a");
      ctx.rotate(tilt); ctx.fillStyle = "#c9a24a"; rr(-420, -18, 840, 36, 18); ctx.fill();
      [-1, 1].forEach((d) => { ctx.save(); ctx.translate(d * 380, 0); ctx.rotate(-tilt); seg([0, 0], [-120, 260], 5, "#8a6a2a"); seg([0, 0], [120, 260], 5, "#8a6a2a"); ctx.fillStyle = "#c9a24a"; ctx.beginPath(); ctx.ellipse(0, 270, 160, 40, 0, 0, Math.PI); ctx.fill();
        ctx.fillStyle = "#1e2230"; ctx.font = `900 48px ${FONT}`; ctx.textAlign = "center"; ctx.fillText(d < 0 ? "MENOS" : "DE MÁS", 0, 230); ctx.restore(); }); ctx.restore();
    ctx.fillStyle = "#1e2230"; ctx.font = `900 70px ${FONT}`; ctx.textAlign = "center"; ctx.globalAlpha = kb; ctx.fillText("📘 LA NORMA", 540, 640); ctx.globalAlpha = 1;
    const km = tk("menos", sc, lt, 0, 0.35); if (km > 0) { ctx.save(); ctx.translate(540 - 380, 1130); ctx.scale(backOut(km), backOut(km)); circ(0, 0, 90, "#e53935"); seg([-40, -40], [40, 40], 20, "#fff"); seg([40, -40], [-40, 40], 20, "#fff"); ctx.restore(); }
    const kp = tk("mas.", sc, lt, 0, 0.35); if (kp > 0) { ctx.save(); ctx.translate(540 + 380, 1230); ctx.scale(backOut(kp), backOut(kp)); circ(0, 0, 90, GREEN); ctx.strokeStyle = "#fff"; ctx.lineWidth = 20; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-10, 32); ctx.lineTo(44, -34); ctx.stroke(); ctx.restore(); } }
};
SH.calibra = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#3b4356"); g.addColorStop(1, "#1d222e"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#8a5a3a"; ctx.fillRect(0, 1500, W, 420); ctx.fillStyle = "#6e4630"; ctx.fillRect(0, 1500, W, 30); // mesa
  glow(540, 500, 600, "rgba(255,240,200,0.25)"); seg([540, 0], [540, 300], 8, "#14161c"); ctx.fillStyle = "#e53935"; ctx.beginPath(); ctx.moveTo(420, 400); ctx.lineTo(660, 400); ctx.lineTo(600, 300); ctx.lineTo(480, 300); ctx.closePath(); ctx.fill();
  const kc = easeInOut(tk("calibran", sc, lt, -0.2, 1.4)), off = lerp(0, 6, kc); speedo(540, 1100, 300, 60 + off, { real: 60, realA: 1, smile: lt > tt("nadie", sc, 0), look: -0.6 });
  // destornillador que gira
  const turn = lt > tt("calibran", sc, -0.2) && lt < tt("encima:", sc, 0.4); ctx.save(); ctx.translate(890, 1370); ctx.rotate(-0.7); ctx.fillStyle = "#c9ced6"; rr(-14, -200, 28, 200, 8); ctx.fill(); ctx.fillStyle = "#ff8a1f"; ctx.save(); ctx.translate(0, 70); ctx.rotate(turn ? t * 6 : 0); rr(-40, -80, 80, 160, 30); ctx.fill(); ctx.restore(); ctx.restore();
  tag(540, 1620, "+ un poquito", tk("poquito", sc, lt, -0.1, 0.35), { size: 54, bg: "#ffd23f" });
  const ks = tk("nadie", sc, lt, -0.1, 0.4); if (ks > 0) { ctx.save(); ctx.translate(540, 650); const s = backOut(ks); ctx.scale(s, s); ctx.fillStyle = GREEN; ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(110, -70); ctx.lineTo(95, 50); ctx.quadraticCurveTo(0, 140, -95, 50); ctx.lineTo(-110, -70); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 18; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-8, 34); ctx.lineTo(48, -32); ctx.stroke(); ctx.restore(); tag(540, 820, "Te cuida de pasarte", ks, { size: 40 }); }
};
SH.gps = (t, lt, sc) => {
  nightPOV(t, 1); cockpit(); speedo(300, 1450, 220, 70, { real: 60, realA: tk("compara.", sc, lt, -0.2, 0.5), look: 1 });
  // celular en el soporte
  const kp = easeOut(tk("GPS", sc, lt, -0.6, 0.6)), x = lerp(1300, 790, kp); ctx.save(); ctx.translate(x, 1330); ctx.rotate(0.05); seg([0, 260], [0, 420], 30, "#2b2f38"); ctx.fillStyle = "#14161c"; rr(-170, -300, 340, 600, 40); ctx.fill();
  ctx.fillStyle = "#cfe8d0"; rr(-150, -275, 300, 550, 28); ctx.fill(); ctx.save(); ctx.beginPath(); rr(-150, -275, 300, 550, 28); ctx.clip();
  for (let i = 0; i < 6; i++) { seg([-200, -300 + i * 120 + ((t * 60) % 120)], [200, -260 + i * 120 + ((t * 60) % 120)], 14, "#fff"); } seg([0, 300], [20, -300], 26, "#ffd23f"); glow(0, 150, 50, "rgba(66,133,244,0.8)"); circ(0, 150, 20, "#4285f4");
  ctx.restore(); ctx.fillStyle = "#fff"; rr(-130, -255, 260, 120, 24); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `900 70px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("60", -20, -195); ctx.font = `700 26px ${FONT}`; ctx.fillText("km/h", 80, -180);
  ctx.fillStyle = GREEN; ctx.font = `800 26px ${FONT}`; ctx.fillText("GPS real", 0, -110); ctx.restore();
  const kv = tk("compara.", sc, lt, -0.1, 0.4); tag(540, 900, "70 vs 60 → marca de más", kv, { size: 46, bg: "#fff" });
};
SH.llanta = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#ffd9a8"); g.addColorStop(1, "#ffb36b"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const kl = easeInOut(tk("llanta", sc, lt, -0.2, 0.6)), kp = easeInOut(tk("pinon,", sc, lt, -0.2, 0.6)), r = lerp(260, 320, kl) + Math.sin(t * 3) * 8 * kl;
  ctx.save(); ctx.translate(380, 1250); ctx.rotate(t * 2); circ(0, 0, r, "#1f2229"); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; ctx.save(); ctx.rotate(a); ctx.fillStyle = "#2c2f37"; rr(r - 26, -14, 30, 28, 6); ctx.fill(); ctx.restore(); }
  circ(0, 0, r * 0.7, "#d7dbe2"); circ(0, 0, r * 0.6, "#2b2f38"); for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; seg([0, 0], [Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6], 16, "#d7dbe2"); } ctx.restore();
  // piñón
  const pr = lerp(110, 80, kp); ctx.save(); ctx.translate(800, 1250); ctx.rotate(-t * 3); ctx.fillStyle = "#9aa1ad"; ctx.beginPath(); const n = Math.round(pr / 7); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr2 = i % 2 ? pr : pr + 22; ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } ctx.closePath(); ctx.fill(); circ(0, 0, pr * 0.4, "#5f6672"); ctx.restore();
  ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 14; ctx.setLineDash([22, 10]); ctx.lineDashOffset = t * 80; ctx.beginPath(); ctx.moveTo(380, 1250 - r * 0.3); ctx.lineTo(800, 1250 - pr - 10); ctx.moveTo(380, 1250 + r * 0.3); ctx.lineTo(800, 1250 + pr + 10); ctx.stroke(); ctx.setLineDash([]);
  tag(380, 1250 - r - 80, "Llanta más grande", tk("llanta", sc, lt, 0, 0.35), { size: 40 }); tag(800, 1250 - pr - 100, "Otro piñón", tk("pinon,", sc, lt, 0, 0.35), { size: 40 });
  const ke = tk("error", sc, lt, -0.1, 0.4); speedo(540, 700, 170, 70 + Math.sin(t * 7) * 8 * ke, { real: 60, realA: 1, brow: ke, look: Math.sin(t * 4) });
  tag(540, 950, "El error cambia ⚠️", ke, { size: 44, bg: "#e53935", col: "#fff" });
};
SH.pregunta = (t, lt, sc) => {
  const g = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1200); g.addColorStop(0, "#26345f"); g.addColorStop(1, "#0a0f22"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const kz = easeOut(clamp(lt / 0.6)); speedo(540, lerp(1500, 1150, kz), lerp(200, 340, kz), 70, { real: 60, realA: 1, nose: 0.5 + 0.1 * Math.sin(t * 3), smile: true, look: 0 });
  const kb = clamp((lt - 0.4) / 0.4); if (kb > 0) { ctx.save(); ctx.translate(540, 640); const s = backOut(kb); ctx.scale(s, s); ctx.fillStyle = "#fff"; rr(-400, -110, 800, 220, 60); ctx.fill(); ctx.beginPath(); ctx.moveTo(-40, 105); ctx.lineTo(40, 105); ctx.lineTo(0, 170); ctx.fill();
    ctx.fillStyle = "#1e2230"; ctx.font = `900 56px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¿Cuánto te marca", 0, -30); ctx.fillStyle = "#e53935"; ctx.fillText("de más la tuya? 👇", 0, 40); ctx.restore(); }
  const kc = clamp((lt - 0.9) / 0.4); if (kc > 0) { ctx.save(); ctx.globalAlpha = kc; ctx.fillStyle = "rgba(255,255,255,0.12)"; rr(120, 1640, 840, 100, 50); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.font = `700 38px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText("Escribe un comentario…" .slice(0, Math.floor((lt - 0.9) * 18)), 170, 1692); ctx.restore(); }
};
})();
