// Reel 58 — Aguacero en carretera: 4 pasos. Mundo: carretera de montaña bajo tormenta. Estructura de "vallas" — cada paso es una valla verde de carretera que se acerca, y luego se ve la acción.
// Recurso central: la nube negra que persigue al motero y las vallas numeradas.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
function sky(dark) { const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, mixC("#8cc8f0", "#2a3140", dark)); g.addColorStop(1, mixC("#d8efff", "#4a5466", dark)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function cloud(x, y, s, col) { ctx.fillStyle = col; [[0, 0, 120], [110, 20, 100], [-110, 25, 95], [50, -60, 100], [-50, -50, 90]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill(); }); }
function road3(t, speed, o = {}) { // carretera en perspectiva desde atrás
  ctx.fillStyle = o.grass || "#4f7a46"; ctx.fillRect(0, 1000, W, H - 1000); ctx.fillStyle = "#3a3f4a"; ctx.beginPath(); ctx.moveTo(500, 1000); ctx.lineTo(580, 1000); ctx.lineTo(1200, H); ctx.lineTo(-120, H); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 10; i++) { const u = ((i / 10 + t * speed) % 1), z = u * u, y = 1000 + z * 920, w = 4 + z * 30, h = 10 + z * 120; ctx.fillStyle = "#f2c230"; ctx.fillRect(540 - w / 2, y, w, h * 0.6); }
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(510, 1000); ctx.lineTo(-40, H); ctx.moveTo(570, 1000); ctx.lineTo(1120, H); ctx.stroke(); }
function sign(x, y, s, num, txt, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * backOut(clamp(k)), s * backOut(clamp(k))); seg([-200, 0], [-200, 500], 22, "#8f96a3"); seg([200, 0], [200, 500], 22, "#8f96a3");
  ctx.fillStyle = "#0e7a3e"; rr(-330, -200, 660, 320, 24); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 8; rr(-312, -182, 624, 284, 16); ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.font = `900 60px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("PASO " + num, 0, -110); ctx.font = `800 44px ${FONT}`; txt.split("\n").forEach((l, i) => ctx.fillText(l, 0, -20 + i * 56)); ctx.restore(); }

SH.bajopuente = (t, lt, sc) => {
  sky(0.85); rain(t, 0.9, 0.3); // puente de carretera
  ctx.fillStyle = "#4f7a46"; ctx.fillRect(0, 1250, W, H); ctx.fillStyle = "#3a3f4a"; ctx.fillRect(0, 1450, W, 400); for (let i = 0; i < 8; i++) { const x = ((i * 200 - t * 500) % 1600 + 1600) % 1600 - 200; ctx.fillStyle = "#f2c230"; ctx.fillRect(x, 1640, 110, 14); }
  ctx.fillStyle = "#8f96a3"; rr(-60, 820, W + 120, 120, 6); ctx.fill(); ctx.fillStyle = "#6b727e"; rr(120, 940, 70, 510, 6); ctx.fill(); rr(890, 940, 70, 510, 6); ctx.fill(); ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(190, 940, 700, 510);
  // motos paradas bajo el puente
  [[360, 1560], [620, 1580]].forEach(([x, y], i) => { ctx.save(); ctx.translate(x, y); ctx.scale(0.42, 0.42); motoSide(0, 0, 1, 0, { suit: i ? "#3d6fb6" : "#7b4fd6" }); ctx.restore(); });
  const kd = tk("ven", sc, lt, -0.9, 1.1), cx = lerp(1500, 760, easeIn(kd)); // carro que llega rápido
  if (kd > 0) { ctx.save(); ctx.translate(cx, 1690); ctx.fillStyle = "#e53935"; rr(-230, -140, 460, 110, 36); ctx.fill(); ctx.beginPath(); ctx.moveTo(-140, -140); ctx.lineTo(-80, -220); ctx.lineTo(100, -220); ctx.lineTo(170, -140); ctx.fill(); ctx.fillStyle = "#bfe3ff"; rr(-100, -210, 180, 60, 10); ctx.fill(); wheel(-140, -30, 52, t * 8); wheel(140, -30, 52, t * 8); glow(-240, -90, 160, "rgba(255,250,200,0.8)"); ctx.restore();
    for (let i = 0; i < 6; i++) seg([cx + 260 + i * 50, 1580 + i * 14], [cx + 420 + i * 70, 1580 + i * 14], 6, "rgba(255,255,255,0.5)"); }
  const kw = tk("ven", sc, lt, -0.2, 0.3); if (kw > 0) { ctx.save(); ctx.translate(540, 560); ctx.scale(backOut(kw), backOut(kw)); ctx.fillStyle = "#ffd23f"; ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(170, 130); ctx.lineTo(-170, 130); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#1e2230"; ctx.lineWidth = 12; ctx.stroke(); ctx.fillStyle = "#1e2230"; ctx.font = `900 150px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("!", 0, 40); ctx.restore(); }
  const kn = tk("puente.", sc, lt, -0.3, 0.35); tag(540, 760, "🚫 Debajo del puente NO", kn, { size: 50, bg: "#e53935", col: "#fff" });
  if (lt < 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.8 * (1 - lt / 0.3)})`; ctx.fillRect(0, 0, W, H); } // relámpago de apertura
};
SH.paso1 = (t, lt, sc) => {
  sky(0.6); rain(t, 0.5, 0.2); road3(t, 0.6); const kz = easeInOut(clamp((lt - 1.4) / 0.8));
  sign(540, lerp(700, 720, kz), lerp(0.7, 1.0, clamp(lt / 1)), 1, "Bahía, estación o\nfuera de la vía", tk("uno:", sc, lt, -0.3, 0.4) * (1 - kz));
  if (kz > 0) { ctx.save(); ctx.globalAlpha = kz; ctx.fillStyle = "#3a3f4a"; ctx.fillRect(0, 0, W, H); // vista desde arriba: bahía
    ctx.fillStyle = "#4f7a46"; ctx.fillRect(0, 0, 220, H); ctx.fillRect(860, 0, 220, H); ctx.fillStyle = "#4a505c"; ctx.beginPath(); ctx.moveTo(860, 500); ctx.quadraticCurveTo(1060, 700, 1060, 960); ctx.quadraticCurveTo(1060, 1220, 860, 1420); ctx.fill();
    for (let y = 0; y < H; y += 140) { ctx.fillStyle = "#f2c230"; ctx.fillRect(536, (y + t * 300) % H, 10, 70); }
    const p = clamp((lt - 1.6) / 1.5); ctx.save(); ctx.translate(lerp(700, 960, easeInOut(p)), lerp(1700, 960, p)); ctx.rotate(lerp(-Math.PI / 2, 0, easeInOut(p)) * 0.3 - Math.PI / 2 + Math.PI / 2); ctx.fillStyle = "#1e2230"; rr(-28, -90, 56, 180, 28); ctx.fill(); circ(0, -20, 30, "#e53935"); ctx.restore();
    tag(720, 420, "✓ Fuera de la vía", clamp((lt - 2.6) / 0.4), { size: 44, bg: "#2fbf71", col: "#fff" }); ctx.restore(); }
};
SH.paso2 = (t, lt, sc) => {
  const dark = clamp(lt / 3); sky(0.2 + dark * 0.5); road3(t, 0.5);
  const kn = tk("nube", sc, lt, -0.4, 0.8); cloud(lerp(-200, 540, easeOut(kn)), 520, 1.8, "#2b3140"); if (kn > 0.5) rain(t, (kn - 0.5), 0.1);
  sign(540, 760, 0.85, 2, "Póntelo ANTES\nde que llueva duro", tk("dos:", sc, lt, -0.3, 0.4) * (1 - tk("nube", sc, lt, -0.6, 0.3)));
  // motero de espaldas que se pone el impermeable
  const ki = easeInOut(tk("antes", sc, lt, -0.2, 0.8)); ctx.save(); ctx.translate(540, 1620); ctx.scale(1.1, 1.1); motoRear(0, 0, 1, t, 0, { suit: mixC("#3d6fb6", "#1e2230", ki), stripe: ki > 0.5 ? ORANGE : "none" }); ctx.restore();
  if (ki > 0 && ki < 1) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + t * 4; circ(540 + Math.cos(a) * 260, 1300 + Math.sin(a) * 120, 10, "#ffd23f"); }
  tag(540, 1840, "☁️ Nube negra = póntelo ya", tk("veas", sc, lt, -0.2, 0.35), { size: 44, bg: "#fff" });
};
SH.paso3 = (t, lt, sc) => {
  sky(0.85); rain(t, 0.9, 0.2); road3(t, 0.35 - 0.2 * tk("velocidad", sc, lt, -0.2, 0.8));
  sign(540, 620, 0.75, 3, "Baja la velocidad\ny ojo con las rayas", tk("tres:", sc, lt, -0.3, 0.4) * (1 - tk("rayas", sc, lt, -0.2, 0.3)));
  // primer plano de la raya pintada: espuma de jabón
  const kj = tk("jabon.", sc, lt, -0.8, 0.6); if (kj > 0) { ctx.save(); ctx.globalAlpha = clamp(kj * 1.5); ctx.fillStyle = "#3a3f4a"; rr(60, 520, 960, 900, 40); ctx.fill(); ctx.fillStyle = "#f4f4f0"; ctx.fillRect(420, 520, 240, 900);
    for (let i = 0; i < 40; i++) { const x = 420 + rnd(i) * 240, y = 560 + rnd(i + 3) * 820 - (t * 40 * rnd(i + 5)) % 60, r = 10 + rnd(i + 7) * 26; ctx.strokeStyle = "rgba(160,200,255,0.9)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r * kj, 0, Math.PI * 2); ctx.stroke(); circ(x - r * 0.3, y - r * 0.3, r * 0.15, "#fff"); }
    // llanta que patina
    const sl = Math.sin(t * 9) * 40 * kj; ctx.save(); ctx.translate(540 + sl, 1000); ctx.rotate(sl * 0.004); ctx.fillStyle = "#16181d"; rr(-80, -230, 160, 460, 60); ctx.fill(); for (let i = 0; i < 6; i++) { ctx.fillStyle = "#2c3038"; rr(-60, -200 + i * 70, 120, 24, 8); ctx.fill(); } ctx.restore(); ctx.restore();
    tag(540, 1520, "🧼 Raya mojada = jabón", kj, { size: 50, bg: "#ffd23f" }); }
  const kv = tk("velocidad", sc, lt, -0.1, 0.35); if (kv > 0 && kj <= 0) { ctx.save(); ctx.translate(540, 1500); ctx.scale(backOut(kv), backOut(kv)); circ(0, 0, 140, "#fff"); circ(0, 0, 120, "#e53935"); circ(0, 0, 96, "#fff"); ctx.fillStyle = "#1e2230"; ctx.font = `900 96px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("↓", 0, 6); ctx.restore(); }
};
SH.paso4 = (t, lt, sc) => {
  const kl = tk("luces,", sc, lt, -0.2, 0.3); sky(0.95); ctx.fillStyle = "rgba(10,12,20,0.5)"; ctx.fillRect(0, 0, W, H); rain(t, 1, 0.25); road3(t, 0.5, { grass: "#2f4a2a" });
  sign(540, 620, 0.7, 4, "Prende las luces", tk("cuatro:", sc, lt, -0.3, 0.4) * (1 - tk("vean.", sc, lt, -0.2, 0.3)));
  // motero de espaldas con luz trasera y vista del carro detrás
  ctx.save(); ctx.translate(540, 1560); motoRear(0, 0, 0.9, t, 0, { suit: "#1e2230", stripe: ORANGE }); ctx.restore();
  if (kl > 0) { glow(540, 1360, 260 * kl, "rgba(255,40,40,0.8)", 0.7 + 0.3 * Math.sin(t * 8)); for (let i = 0; i < 2; i++) { const x = 450 + i * 180; ctx.save(); ctx.globalAlpha = 0.25 * kl; ctx.fillStyle = "#fff6c0"; ctx.beginPath(); ctx.moveTo(x, 1200); ctx.lineTo(x - 300, 600); ctx.lineTo(x + 300, 600); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  const ke = tk("vean.", sc, lt, -0.1, 0.4); if (ke > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(backOut(ke), backOut(ke)); ctx.fillStyle = "#fff"; rr(-300, -110, 600, 220, 60); ctx.fill(); [-90, 90].forEach((dx) => { ctx.fillStyle = "#1e2230"; ctx.beginPath(); ctx.ellipse(dx, 0, 60, 40, 0, 0, Math.PI * 2); ctx.fill(); circ(dx, 0, 22, "#fff"); }); ctx.restore(); tag(540, 720, "Que te vean 👀", ke, { size: 50, bg: "#ffd23f" }); }
  const kc = tk("Mandaselo", sc, lt, -0.1, 0.4); if (kc > 0) { ctx.fillStyle = `rgba(14,122,62,${0.92 * kc})`; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(540, 900); ctx.scale(backOut(kc), backOut(kc)); ctx.fillStyle = "#fff"; ctx.font = `900 70px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Mándaselo al que", 0, -60); ctx.fillStyle = "#ffd23f"; ctx.fillText("viaja en vacaciones 🏍️", 0, 40);
    [1, 2, 3, 4].forEach((n, i) => { ctx.fillStyle = "#fff"; rr(-360 + i * 190, 200, 150, 150, 24); ctx.fill(); ctx.fillStyle = "#0e7a3e"; ctx.font = `900 80px ${FONT}`; ctx.fillText(n, -285 + i * 190, 280); }); ctx.restore(); }
};
})();
