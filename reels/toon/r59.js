// Reel 59 — Parquear en loma. Mundo: calle empinada de barrio en vista lateral (la cámara se inclina con la pendiente) → diagrama de fuerzas con flecha gigante → cámara lenta de la pata que se cierra → palanca de cambios N→1 con candado → vista de arriba de cómo orientar la moto.
// Recurso central: la flecha roja de "la loma empuja" y el indicador N / 1.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const ANG = -0.32; // pendiente
function hill(t, o = {}) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#9fd3ff"); g.addColorStop(1, "#e8f5ff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(540, 1300); ctx.rotate(ANG);
  for (let i = -3; i < 4; i++) { const x = i * 300; ctx.fillStyle = ["#f2a65a", "#e9d18a", "#8fb3d9", "#d98b7a", "#b5d98a", "#f2a65a", "#c9a0dc"][i + 3]; rr(x - 120, -460, 240, 460, 8); ctx.fill(); ctx.fillStyle = "#fff"; rr(x - 70, -380, 60, 70, 6); ctx.fill(); rr(x + 10, -380, 60, 70, 6); ctx.fill(); ctx.fillStyle = "#6b4a33"; rr(x - 30, -150, 60, 150, 6); ctx.fill(); }
  ctx.fillStyle = "#c9ccd2"; ctx.fillRect(-1400, 0, 2800, 30); ctx.fillStyle = "#4a4f5a"; ctx.fillRect(-1400, 30, 2800, 1400); for (let i = -6; i < 7; i++) { ctx.fillStyle = "#f2c230"; ctx.fillRect(i * 220, 260, 110, 14); } ctx.restore(); }
// moto parqueada sobre la loma; roll = cuánto rodó (px), tip = caída (0..1), stand = pata (1 abierta, 0 cerrada)
function parked(t, roll, tip, o = {}) { ctx.save(); ctx.translate(540, 1300); ctx.rotate(ANG); ctx.translate(-roll, 26); ctx.save(); ctx.translate(-150, 0); ctx.rotate(-tip * 1.35); ctx.translate(150, 0); motoSide(0, 0, 0.62, 0, { noRider: true });
  const st = o.stand === undefined ? 1 : o.stand; ctx.save(); ctx.translate(-20, -40); ctx.rotate(lerp(-1.4, 0.35, st)); seg([0, 0], [0, 70], 12, "#2b2f38"); ctx.restore(); ctx.restore(); ctx.restore(); }
function gearTag(x, y, g, k, col) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "#14161c"; rr(-110, -110, 220, 220, 30); ctx.fill(); ctx.fillStyle = col; ctx.font = `900 150px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(g, 0, 8); ctx.restore(); }

SH.loma = (t, lt, sc) => {
  const ks = tk("sola.", sc, lt, -0.9, 1.2), roll = easeIn(ks) * 520;
  cam(lerp(1.25, 1, easeOut(clamp(lt / 1.2))), 540, 1150, () => { hill(t); parked(t, roll, 0, { stand: 1 - clamp(ks * 3) }); });
  if (ks > 0) for (let i = 0; i < 4; i++) seg([700 + i * 30 - roll * 0.5, 1180 + i * 40 - roll * 0.3], [800 + i * 30 - roll * 0.5, 1150 + i * 40 - roll * 0.3], 8, `rgba(30,34,48,${0.4 * ks})`);
  const kq = tk("asi", sc, lt, -0.2, 0.3); tag(540, 520, "¿Así la dejas? 😬", kq * (1 - ks), { size: 54, bg: "#fff" });
  gearTag(880, 560, "N", tk("parqueas", sc, lt, -0.2, 0.3), "#2fd27a");
};
SH.fuerza = (t, lt, sc) => {
  ctx.fillStyle = "#f4efe6"; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = "rgba(30,34,48,0.08)"; ctx.lineWidth = 2; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.save(); ctx.translate(540, 1250); ctx.rotate(ANG); ctx.fillStyle = "#4a4f5a"; ctx.fillRect(-1200, 0, 2400, 40); ctx.restore();
  ctx.save(); ctx.translate(540, 1250); ctx.rotate(ANG); motoSide(0, 0, 0.7, 0, { noRider: true }); ctx.restore();
  gearTag(220, 540, "N", tk("neutro", sc, lt, -0.2, 0.3), "#2fd27a"); tag(220, 700, "Neutro", tk("neutro", sc, lt, -0.1, 0.3), { size: 40, bg: "#fff" });
  const kp = tk("pata,", sc, lt, -0.2, 0.3); if (kp > 0) { ctx.save(); ctx.globalAlpha = kp; ctx.strokeStyle = "#3d6fb6"; ctx.lineWidth = 8; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.arc(520, 1230, 90, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); tag(520, 1400, "Solo la pata la sostiene", kp, { size: 40, bg: "#3d6fb6", col: "#fff" }); }
  // flecha gigante de la pendiente
  const ke = easeOut(tk("empuja", sc, lt, -0.3, 0.6)); if (ke > 0) { ctx.save(); ctx.translate(560, 1000); ctx.rotate(Math.PI + ANG); const L = 420 * ke, w = 70 + Math.sin(t * 8) * 6; ctx.fillStyle = "#e53935"; rr(0, -w / 2, L, w, 20); ctx.fill(); ctx.beginPath(); ctx.moveTo(L + 90, 0); ctx.lineTo(L - 10, -w); ctx.lineTo(L - 10, w); ctx.closePath(); ctx.fill(); ctx.restore();
    tag(300, 820, "⬇️ La loma empuja", ke, { size: 48, bg: "#e53935", col: "#fff" }); }
};
SH.cae = (t, lt, sc) => {
  // cámara lenta: la moto rueda, la pata se cierra y se cae
  const t0 = tt("rueda", sc, -0.2), tc = tt("cierra", sc, -0.2), tf = tt("cae.", sc, -0.4);
  const roll = 120 * easeInOut(clamp((lt - t0) / 1.0)), stand = 1 - easeInOut(clamp((lt - tc) / 0.5)), tip = easeIn(clamp((lt - tf) / 0.5));
  const shake = tip >= 1 ? Math.max(0, 0.4 - (lt - tf - 0.5)) * 40 : 0;
  ctx.save(); ctx.translate(Math.sin(t * 60) * shake, 0); cam(lerp(1.0, 1.7, easeInOut(clamp((lt - tc + 0.3) / 0.6))), 470, 1260, () => { hill(t); parked(t, roll, tip, { stand }); }); ctx.restore();
  ctx.save(); ctx.fillStyle = "rgba(20,22,30,0.85)"; rr(60, 360, 300, 90, 30); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `800 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("◉ cámara lenta", 210, 405); ctx.restore();
  if (tip >= 1 && lt - tf < 1.3) { const k = clamp((lt - tf - 0.5) / 0.25); ctx.save(); ctx.translate(560, 860); ctx.scale(backOut(k), backOut(k)); ctx.rotate(-0.1); ctx.fillStyle = "#ffd23f"; ctx.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = i % 2 ? 120 : 220; ctx.lineTo(Math.cos(a) * r * 1.4, Math.sin(a) * r); } ctx.fill(); ctx.fillStyle = "#e53935"; ctx.font = `900 90px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¡PUM!", 0, 8); ctx.restore(); }
  tag(540, 1700, "Pata cerrada = moto al suelo", tk("cierra", sc, lt, -0.1, 0.3) * (tip < 1 ? 1 : 1), { size: 44, bg: "#fff" });
};
SH.primera = (t, lt, sc) => {
  ctx.fillStyle = "#1e2a3a"; ctx.fillRect(0, 0, W, H); glow(540, 900, 700, "rgba(61,111,182,0.35)");
  // pedal de cambios gigante en primer plano + bota
  const sh = easeInOut(tk("primera.", sc, lt, -0.5, 0.4)); ctx.save(); ctx.translate(300, 1150); ctx.fillStyle = "#3a3f4a"; circ(0, 0, 90, "#3a3f4a"); circ(0, 0, 40, "#8f96a3"); ctx.rotate(lerp(-0.1, 0.35, sh)); ctx.fillStyle = "#8f96a3"; rr(0, -26, 420, 52, 26); ctx.fill(); ctx.fillStyle = "#2b2f38"; rr(380, -50, 50, 100, 20); ctx.fill(); ctx.restore();
  const by = lerp(780, 980, sh); ctx.save(); ctx.translate(700, by); ctx.fillStyle = "#14161c"; rr(-90, -360, 200, 380, 40); ctx.fill(); rr(-60, -20, 320, 130, 50); ctx.fill(); ctx.fillStyle = "#2b2f38"; ctx.fillRect(-60, 70, 320, 40); ctx.restore();
  // indicador N → 1 con un candado
  const g = sh > 0.5 ? "1" : "N", col = sh > 0.5 ? ORANGE : "#2fd27a"; gearTag(820, 460, g, tk("cambio", sc, lt, -0.3, 0.3), col);
  const kl = tk("frena", sc, lt, -0.2, 0.4); if (kl > 0) { ctx.save(); ctx.translate(820, 640); ctx.scale(backOut(kl), backOut(kl)); ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, -20, 40, Math.PI, 0); ctx.stroke(); ctx.fillStyle = "#ffd23f"; rr(-60, -20, 120, 90, 14); ctx.fill(); circ(0, 22, 12, "#1e2a3a"); ctx.restore(); }
  // engranajes del motor trabados
  const kg = tk("motor", sc, lt, -0.2, 0.4); if (kg > 0) { [[230, 1560, 110, 1], [400, 1600, 80, -1]].forEach(([x, y, r, d]) => { ctx.save(); ctx.translate(x, y); ctx.scale(backOut(kg), backOut(kg)); ctx.rotate(d * Math.sin(t * 20) * 0.03); ctx.fillStyle = "#c9ced6"; for (let i = 0; i < 10; i++) { ctx.rotate(Math.PI / 5); rr(r - 10, -14, 34, 28, 6); ctx.fill(); } circ(0, 0, r, "#c9ced6"); circ(0, 0, r * 0.35, "#1e2a3a"); ctx.restore(); }); }
  tag(760, 1660, "El motor la frena", kg, { size: 44, bg: "#fff" }); tag(540, 1830, "El truco: primera ✓", tk("truco:", sc, lt, -0.2, 0.35), { size: 50, bg: "#2fbf71", col: "#fff" });
};
SH.orienta = (t, lt, sc) => {
  // vista desde arriba de la calle en loma con curvas de nivel
  ctx.fillStyle = "#4a4f5a"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#c9ccd2"; ctx.fillRect(0, 0, 160, H); ctx.fillRect(920, 0, 160, H);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = "rgba(255,255,255,0.10)"; ctx.fillRect(160, i * 330, 760, 160); }
  ctx.fillStyle = "#fff"; ctx.font = `900 60px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("⬆ ARRIBA", 540, 440); ctx.fillText("⬇ ABAJO", 540, 1800);
  const kr = easeInOut(tk("adelante", sc, lt, -0.3, 0.8)); ctx.save(); ctx.translate(540, 1000); ctx.rotate(lerp(Math.PI, 0, kr)); // moto vista desde arriba: la llanta de adelante hacia arriba
  ctx.fillStyle = "#16181d"; rr(-36, -330, 72, 150, 30); ctx.fill(); rr(-40, 180, 80, 160, 30); ctx.fill(); ctx.fillStyle = "#e53935"; rr(-70, -200, 140, 400, 60); ctx.fill(); seg([-150, -230], [150, -230], 20, "#2b2f38"); ctx.fillStyle = "#14161c"; rr(-50, -60, 100, 200, 40); ctx.fill(); ctx.restore();
  if (kr >= 1) { glow(540, 670, 140, "rgba(47,191,113,0.6)"); tag(540, 500, "Llanta delantera hacia arriba ✓", 1, { size: 42, bg: "#2fbf71", col: "#fff" }); }
  tag(540, 1560, "Si puedes…", tk("puedes,", sc, lt, -0.2, 0.3) * (1 - kr), { size: 46, bg: "#fff" });
  const kc = tk("Mandaselo", sc, lt, -0.1, 0.4); if (kc > 0) { ctx.fillStyle = `rgba(30,34,48,${0.9 * kc})`; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(540, 960); ctx.scale(backOut(kc), backOut(kc)); ctx.rotate(ANG * 0.5); ctx.fillStyle = "#fff"; rr(-420, -150, 840, 300, 60); ctx.fill(); ctx.rotate(-ANG * 0.5);
    ctx.fillStyle = "#1e2230"; ctx.font = `900 62px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Mándaselo al que", 0, -45); ctx.fillStyle = ORANGE; ctx.fillText("vive en una loma ⛰️", 0, 45); ctx.restore(); }
};
})();
