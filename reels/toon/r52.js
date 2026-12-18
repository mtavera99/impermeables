// Reel 52 — 2 segundos mirando el celular = 33 m a ciegas. Mundo: avenida vista desde arriba (dron).
// Recurso central: los párpados que cierran la pantalla y una cinta métrica que se desenrolla sobre el carril.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const PXM = 26; // píxeles por metro en la vista de dron
function avenue(t, off) { // off = metros recorridos (el mundo baja)
  ctx.fillStyle = "#7fbf6a"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#c9ccd2"; ctx.fillRect(150, 0, 60, H); ctx.fillRect(870, 0, 60, H); // andenes
  ctx.fillStyle = "#4a4f5a"; ctx.fillRect(210, 0, 660, H);
  const o = (off * PXM) % 120; for (let y = -120 + o; y < H; y += 120) { ctx.fillStyle = "#f2f2f2"; rr(426, y, 14, 64, 6); ctx.fill(); rr(646, y, 14, 64, 6); ctx.fill(); }
  ctx.fillStyle = "#f2c230"; ctx.fillRect(214, 0, 8, H); ctx.fillRect(858, 0, 8, H);
  const ob = (off * PXM) % 300; for (let i = -1; i < 8; i++) { const y = i * 300 + ob - 300; [[0, 140], [930, 150]].forEach(([x, w], j) => { const c = ["#e8b36a", "#d98b7a", "#8fb3d9", "#e9d18a"][(i + j * 2 + 40) % 4]; ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.fillRect(x + 8, y + 18, w, 240); ctx.fillStyle = c; ctx.fillRect(x, y + 10, w, 240); ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(x + 10, y + 20, w - 20, 30); }); }
  for (let i = 0; i < 7; i++) { const y = ((i * 330 + off * PXM * 1.0) % (H + 300)) - 150; circ(185, y, 46, "#3f8f4a"); circ(170, y - 12, 22, "#57a85e"); circ(905, y + 140, 46, "#3f8f4a"); }
}
function motoTop(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(10, 10, 60, 150, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1f2229"; rr(-18, -170, 36, 80, 14); ctx.fill(); rr(-18, 80, 36, 90, 14); ctx.fill();
  ctx.fillStyle = REDM; rr(-40, -110, 80, 200, 36); ctx.fill(); ctx.fillStyle = "#23262d"; rr(-30, 10, 60, 90, 24); ctx.fill();
  seg([-85, -95], [85, -95], 12, "#2b2f38"); circ(-95, -95, 12, "#1b1d22"); circ(95, -95, 12, "#1b1d22");
  ctx.fillStyle = SK; rr(-62, -30, 124, 90, 40); ctx.fill(); seg([-50, -10], [-85, -90], 26, SK); seg([50, -10], [o.phone ? 40 : 85, o.phone ? -60 : -90], 26, SK);
  circ(0, -10, 42, HELM); ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.beginPath(); ctx.ellipse(-12, -24, 16, 8, -0.5, 0, Math.PI * 2); ctx.fill();
  if (o.phone) { ctx.fillStyle = "#14161c"; rr(22, -110, 44, 70, 8); ctx.fill(); ctx.fillStyle = "#8fe3ff"; rr(26, -105, 36, 58, 6); ctx.fill(); glow(44, -76, 80, "rgba(140,220,255,0.6)"); }
  ctx.fillStyle = "#fff6c0"; circ(0, -175, 10, "#fff6c0"); ctx.restore(); }
function carTop(x, y, s, col, brake) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = "rgba(0,0,0,0.25)"; rr(-72, -140, 160, 300, 40); ctx.fill();
  ctx.fillStyle = col; rr(-80, -150, 160, 300, 44); ctx.fill(); ctx.fillStyle = "#2b3a52"; rr(-62, -80, 124, 60, 16); ctx.fill(); rr(-62, 60, 124, 46, 14); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.25)"; rr(-60, -10, 120, 60, 14); ctx.fill();
  [-1, 1].forEach((d) => { ctx.fillStyle = brake ? "#ff2a2a" : "#7a1a1a"; rr(d * 52 - 18, 136, 36, 16, 6); ctx.fill(); if (brake) glow(d * 52, 160, 110, "rgba(255,40,40,0.8)"); }); ctx.restore(); }
function eyelids(k) { if (k <= 0) return; const h = (H / 2 + 120) * easeInOut(k); ctx.save(); ctx.fillStyle = "#0b0b10";
  ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(W + 50, -50); ctx.lineTo(W + 50, h - 140); ctx.quadraticCurveTo(540, h + 140, -50, h - 140); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-50, H + 50); ctx.lineTo(W + 50, H + 50); ctx.lineTo(W + 50, H - h + 140); ctx.quadraticCurveTo(540, H - h - 140, -50, H - h + 140); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#2b1a12"; ctx.lineWidth = 6; for (let i = 0; i < 16; i++) { const x = 100 + i * 58, y = h - 140 + 280 * (1 - Math.pow((x - 540) / 620, 2)) * 0.5; seg([x, y], [x + 4, y + 30], 6, "#2b1a12"); } ctx.restore(); }
function tape(x, y0, y1, k, label) { if (k <= 0) return; const y = lerp(y0, y1, easeOut(k)); ctx.save(); ctx.fillStyle = "#ffd23f"; rr(x - 26, y, 52, y0 - y, 6); ctx.fill(); ctx.strokeStyle = "#1e2230"; ctx.lineWidth = 3;
  for (let m = 0; (y0 - m * PXM) > y; m++) { const yy = y0 - m * PXM; seg([x - 26, yy], [x - (m % 5 ? 12 : 0), yy], m % 5 ? 3 : 5, "#1e2230"); if (m % 10 === 0 && m) { ctx.fillStyle = "#1e2230"; ctx.font = `800 20px ${FONT}`; ctx.textAlign = "left"; ctx.fillText(m, x + 2, yy + 7); } }
  ctx.fillStyle = "#e53935"; rr(x - 50, y - 70, 100, 70, 14); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 30px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(label, x, y - 35); ctx.restore(); }

SH.ciegas = (t, lt, sc) => {
  const off = lt * 16.7; avenue(t, off); motoTop(540, 1450, 1, t, { phone: lt > tt("celular", sc, -0.3) });
  const kd = tk("dos", sc, lt, -0.1, 0.5), m = Math.min(33, Math.round(lerp(0, 33, clamp((lt - tt("dos", sc, 0)) / 3.0))));
  tape(620, 1300, 1300 - 33 * PXM, clamp((lt - tt("dos", sc, 0)) / 3.0), m + " m");
  const ke = tk("ojos", sc, lt, -0.3, 0.5); eyelids(ke * 0.92);
  if (ke > 0.5) { ctx.save(); ctx.globalAlpha = clamp((ke - 0.5) * 2); ctx.fillStyle = "#fff"; ctx.font = `900 150px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("33 m", 540, 960); ctx.font = `800 48px ${FONT}`; ctx.fillStyle = "#ff8a7a"; ctx.fillText("A CIEGAS", 540, 1070); ctx.restore(); }
  tag(300, 620, "📱 2 seg", tk("segundos", sc, lt, -0.1, 0.35) * (1 - ke), { size: 46, bg: "#fff" }); tag(780, 620, "60 km/h", tk("60 km/h", sc, lt, -0.1, 0.35) * (1 - ke), { size: 46, bg: "#ffd23f" });
};
SH.metros = (t, lt, sc) => {
  const off = lt * 16.7; const kz = easeOut(clamp(lt / 0.6)); cam(lerp(1.3, 1, kz), 540, 1300, () => { avenue(t, off); motoTop(540, 1500, 1, t); });
  // cronómetro y cinta por segundo
  const s1 = clamp((lt - tt("recorres", sc, -0.2)) / 1.0), s2 = clamp((lt - tt("segundo.", sc, -0.3)) / 1.0);
  tape(640, 1380, 1380 - 17 * PXM * 1, s1, "17 m"); if (s2 > 0) tape(760, 1380, 1380 - 34 * PXM * 0.98, s2, "33 m");
  const sec = Math.min(2, Math.floor(clamp((lt - tt("recorres", sc, -0.2)) / 1.0) + clamp((lt - tt("segundo.", sc, -0.3)) / 1.0)));
  ctx.save(); ctx.translate(270, 700); ctx.scale(backOut(clamp(lt / 0.3)), backOut(clamp(lt / 0.3))); circ(0, 0, 120, "#fff"); circ(0, -132, 20, "#fff"); ctx.strokeStyle = "#1e2230"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 100, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ((lt * 1) % 1)); ctx.stroke();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 80px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(sec + "s", 0, 6); ctx.restore();
  tag(760, 700, "17 m cada segundo", tk("17 metros", sc, lt, -0.1, 0.35), { size: 44, bg: "#ffd23f" });
};
SH.frena = (t, lt, sc) => {
  const kb = tk("frena", sc, lt, -0.1, 0.2), gap = lerp(800, 330, easeInOut(clamp((lt - tt("frena", sc, 0)) / 1.3)));
  const off = lt * 16.7 * (1 - 0.6 * kb); avenue(t, off); carTop(540, 1450 - gap, 1.15, "#3d6fb6", kb > 0 && Math.sin(t * 14) > -0.6); motoTop(540, 1450, 1, t, { phone: true });
  eyelids(0.55 + 0.1 * Math.sin(t * 3)); const kn = tk("ves.", sc, lt, -0.2, 0.3);
  if (kn > 0) { ctx.save(); ctx.globalAlpha = kn * (0.5 + 0.5 * Math.sin(t * 16)); ctx.strokeStyle = "#ff2a2a"; ctx.lineWidth = 40; ctx.strokeRect(0, 0, W, H); ctx.restore(); tag(540, 960, "⚠️ NO LO VES", kn, { size: 64, bg: "#e53935", col: "#fff" }); }
  tag(540, 820, "Frena el de adelante", kb * (1 - kn), { size: 46, bg: "#fff" });
};
SH.multa = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#21334f"); g.addColorStop(1, "#0f1726"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // semáforo en rojo + moto quieta con el cel
  const ks = tk("semaforo.", sc, lt, -0.8, 0.5); if (ks > 0) { ctx.save(); ctx.globalAlpha = ks; ctx.fillStyle = "#14161c"; rr(860, 300, 130, 340, 30); ctx.fill(); circ(925, 370, 44, "#ff2a2a"); glow(925, 370, 160, "rgba(255,40,40,0.8)"); circ(925, 470, 44, "#3a2a10"); circ(925, 570, 44, "#10301a"); ctx.restore(); }
  // máquina que imprime el comparendo
  ctx.fillStyle = "#2b2f38"; rr(190, 520, 700, 170, 40); ctx.fill(); ctx.fillStyle = "#14161c"; rr(240, 640, 600, 26, 13); ctx.fill(); ctx.fillStyle = "#ffd23f"; circ(260, 580, 18, "#ffd23f"); ctx.fillStyle = "#fff"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "left"; ctx.fillText("TRÁNSITO", 300, 595);
  const kp = clamp((lt - tt("multa:", sc, -0.2)) / 2.2), L = 1000 * easeOut(kp); ctx.save(); ctx.beginPath(); ctx.rect(240, 653, 600, 1300); ctx.clip(); ctx.translate(540, 653 + L - 1000);
  ctx.fillStyle = "#fffdf5"; ctx.fillRect(-280, 0, 560, 1000); ctx.fillStyle = "#1e2230"; ctx.textAlign = "center"; ctx.font = `900 54px ${FONT}`; ctx.fillText("COMPARENDO", 0, 760);
  ctx.font = `700 34px ${FONT}`; ctx.fillText("Usar el celular manejando", 0, 820); ctx.fillStyle = "#e53935"; ctx.font = `900 70px ${FONT}`; ctx.fillText("Tipo C", 0, 900); ctx.fillStyle = "#1e2230"; ctx.font = `800 36px ${FONT}`; ctx.fillText("15 salarios mínimos diarios", 0, 960);
  for (let y = 40; y < 700; y += 50) ctx.fillRect(-240, y, 480 - (y % 100), 14); ctx.restore();
  const kq = tk("aunque", sc, lt, -0.1, 0.35); if (kq > 0) { motoTop(860, 1560, 0.75, t, { phone: true }); tag(540, 1820, "…aunque estés quieto", kq, { size: 40, bg: "#fff" }); }
};
SH.manos = (t, lt, sc) => {
  const off = lt * 14; avenue(t, off); motoTop(540, 1450, 1, t);
  const ki = tk("intercomunicador", sc, lt, -0.3, 0.5); if (ki > 0) { ctx.save(); ctx.translate(540, 1440); for (let i = 0; i < 3; i++) { const u = ((t * 0.9 + i / 3) % 1); ctx.strokeStyle = `rgba(80,170,255,${ki * (1 - u)})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 60 + u * 180, 0, Math.PI * 2); ctx.stroke(); } ctx.restore(); }
  const kb = tk("contestar", sc, lt, -0.1, 0.4); if (kb > 0) { ctx.save(); ctx.translate(700, 1080); ctx.scale(backOut(kb), backOut(kb)); ctx.fillStyle = "#fff"; rr(-220, -80, 440, 160, 40); ctx.fill(); ctx.beginPath(); ctx.moveTo(-120, 70); ctx.lineTo(-170, 140); ctx.lineTo(-60, 76); ctx.fill();
    ctx.fillStyle = "#1e2230"; ctx.font = `800 36px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(lt < tt("ruta,", sc, 0) ? "📞 Contestando…" : "🧭 A 200 m, gira…", 0, 0); ctx.restore(); }
  const ko = tk("ojos", sc, lt, -0.2, 0.4); if (ko > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(backOut(ko), backOut(ko)); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(0, 0, 200, 110, 0, 0, Math.PI * 2); ctx.fill(); circ(Math.sin(t * 2) * 30, 0, 70, "#3d6fb6"); circ(Math.sin(t * 2) * 30, 0, 34, "#14161c"); circ(Math.sin(t * 2) * 30 + 18, -18, 12, "#fff"); ctx.restore();
    tag(540, 920, "Ojos en la vía ✓", ko, { size: 48, bg: "#2fbf71", col: "#fff" }); }
};
SH.chat = (t, lt, sc) => {
  ctx.fillStyle = "#e9e1d6"; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { ctx.fillStyle = "rgba(0,0,0,0.04)"; circ(rnd(i) * W, rnd(i + 3) * H, 30 + rnd(i + 5) * 40, "rgba(0,0,0,0.035)"); }
  ctx.fillStyle = "#1f6f5c"; ctx.fillRect(0, 0, W, 200); circ(110, 120, 50, "#c9ced6"); ctx.fillStyle = "#fff"; ctx.font = `800 44px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText("El que maneja con el cel 🙄", 190, 105); ctx.font = `600 28px ${FONT}`; ctx.fillText(lt > 1.2 ? "escribiendo…" : "en línea", 190, 150);
  const k1 = clamp((lt - 0.2) / 0.35), k2 = clamp((lt - 1.0) / 0.35);
  if (k1 > 0) { ctx.save(); ctx.translate(620, 760); ctx.scale(backOut(k1), backOut(k1)); ctx.fillStyle = "#d9fdd3"; rr(-360, -150, 720, 300, 30); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `800 40px ${FONT}`; ctx.textAlign = "left"; ctx.fillText("Mira esto antes de", -320, -70); ctx.fillText("volver a mirar el cel 👀", -320, -10);
    ctx.fillStyle = "#2b2f38"; rr(-320, 30, 300, 90, 14); ctx.fill(); ctx.fillStyle = "#ffd23f"; ctx.font = `900 40px ${FONT}`; ctx.fillText("▶ 33 m a ciegas", -305, 78); const ticks = lt > 1.4; ctx.fillStyle = ticks ? "#34b7f1" : "#8f96a3"; ctx.font = `900 34px ${FONT}`; ctx.fillText("✓✓", 260, 110); ctx.restore(); }
  if (k2 > 0) { ctx.save(); ctx.translate(380, 1120); ctx.scale(backOut(k2), backOut(k2)); ctx.fillStyle = "#fff"; rr(-280, -70, 560, 140, 30); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `800 40px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText("Uy… 33 metros 😳", -240, 0); ctx.restore(); }
  ctx.fillStyle = "#fff"; rr(40, 1760, 860, 100, 50); ctx.fill(); circ(980, 1810, 52, "#1f6f5c"); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(960, 1785); ctx.lineTo(1005, 1810); ctx.lineTo(960, 1835); ctx.closePath(); ctx.fill();
};
})();
