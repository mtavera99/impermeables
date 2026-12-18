// Reel 55 — Sin señal en la montaña. Mundo: mapa topográfico desde arriba con la ruta y el parche (puntos) → corte lateral de montañas con la antena → dos radios-personaje que se hablan por encima de la montaña → el botón PTT → canal y reencuentro.
// Recurso central: el parche como puntitos en el mapa que se parte en dos y vuelve a juntarse.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
// ruta: tronco + desvío. u en [0,1]; rama 0 = principal, 1 = desvío
const MAIN = [[540, 1950], [520, 1700], [640, 1500], [600, 1250], [470, 1080], [520, 860], [650, 700], [600, 480], [520, 250], [560, -50]];
const ALT = [[470, 1080], [330, 960], [250, 760], [300, 560], [200, 350], [160, -50]];
function along(P, u) { const segs = P.length - 1, f = clamp(u) * segs, i = Math.min(segs - 1, Math.floor(f)), k = f - i; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; }
function topo(t) { ctx.fillStyle = "#cfe3b4"; ctx.fillRect(0, 0, W, H);
  const peaks = [[230, 520, 330], [860, 380, 300], [820, 1250, 360], [200, 1450, 300], [560, 820, 200]]; peaks.forEach(([x, y, r], j) => { for (let i = 7; i > 0; i--) { ctx.fillStyle = mixC("#cfe3b4", "#8aa56a", (8 - i) / 8); ctx.beginPath(); for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.2) { const rr2 = r * i / 7 * (1 + 0.12 * Math.sin(a * 3 + j)); ctx.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2 * 0.85); } ctx.fill(); ctx.strokeStyle = "rgba(90,110,60,0.35)"; ctx.lineWidth = 3; ctx.stroke(); } ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(x - 20, y + 8); ctx.lineTo(x, y - 22); ctx.lineTo(x + 20, y + 8); ctx.fill(); });
  const road = (P, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
  road(MAIN, 54, "#8a7a5a"); road(ALT, 46, "#8a7a5a"); road(MAIN, 40, "#4a4f5a"); road(ALT, 32, "#4a4f5a"); ctx.setLineDash([18, 18]); road(MAIN, 4, "#f2c230"); ctx.setLineDash([]); }
function dot(x, y, col, t, i, o = {}) { glow(x, y, 50, `rgba(${o.glow || "255,255,255"},0.5)`); circ(x, y, 22, "#fff"); circ(x, y, 16, col); if (o.mark) { ctx.fillStyle = "#e53935"; ctx.font = `900 34px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("?", x + 26, y - 22 + Math.sin(t * 5 + i) * 4); } if (o.ok) { circ(x + 24, y - 24, 14, "#2fbf71"); } }
const COLS = ["#e53935", "#3d6fb6", "#ff8a1f", "#7b4fd6", "#2fbf71"];
function phoneBadge(x, y, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "#14161c"; rr(-110, -190, 220, 380, 30); ctx.fill(); ctx.fillStyle = "#f4f5f8"; rr(-95, -170, 190, 340, 20); ctx.fill();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = "#c9ced6"; rr(-60 + i * 30, -110 - i * 18, 20, 30 + i * 18, 4); ctx.fill(); } seg([-70, -150], [60, -70], 10, "#e53935");
  ctx.fillStyle = "#1e2230"; ctx.font = `900 30px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("Sin", 0, 10); ctx.fillText("servicio", 0, 48); ctx.restore(); }

SH.ruta = (t, lt, sc) => {
  const split = tk("partio", sc, lt, -0.4, 1.4), kz = easeInOut(clamp(lt / 3.5));
  cam(lerp(1.5, 1, kz), 540, lerp(1300, 960, kz), () => { topo(t);
    for (let i = 0; i < 5; i++) { const base = 0.18 + lt * 0.06 - i * 0.035; const takeAlt = i < 2; let p;
      if (takeAlt && base > 0.4) p = along(ALT, (base - 0.4) / 0.6 * 1.2 * lerp(0, 1, split > 0 ? 1 : 0) + 0.001); else p = along(MAIN, Math.min(base, takeAlt && split <= 0 ? 0.4 : 1));
      dot(p[0], p[1], COLS[i], t, i, { mark: split > 0.6 && !takeAlt }); }
    if (split > 0) { ctx.save(); ctx.globalAlpha = split; ctx.setLineDash([14, 12]); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(470, 1080, 90, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); } });
  phoneBadge(860, 560, tk("servicio", sc, lt, -0.6, 0.4), t);
  const k2 = tk("dos.", sc, lt, -0.2, 0.4); tag(540, 1700, "💔 El parche se partió", k2, { size: 50, bg: "#e53935", col: "#fff" });
};
SH.desvio = (t, lt, sc) => {
  cam(1.7, 400, 900, () => { topo(t); const k = clamp(lt / 4.5);
    for (let i = 0; i < 2; i++) { const p = along(ALT, 0.15 + k * 0.6 - i * 0.07); dot(p[0], p[1], COLS[i], t, i); }
    for (let i = 2; i < 5; i++) { const p = along(MAIN, 0.38 + k * 0.25 - (i - 2) * 0.03); dot(p[0], p[1], COLS[i], t, i, { mark: lt > tt("enteran,", sc, -0.2) }); } });
  tag(280, 560, "Adelante: cogen el desvío ↖", tk("desvio,", sc, lt, -0.2, 0.35), { size: 40, bg: "#fff" }); tag(700, 1500, "Atrás: no se enteran 🤷", tk("enteran,", sc, lt, -0.2, 0.35), { size: 40, bg: "#fff" });
  const kn = tk("llamar.", sc, lt, -0.5, 0.4); if (kn > 0) { ctx.save(); ctx.globalAlpha = kn; ctx.fillStyle = "rgba(20,22,30,0.85)"; rr(160, 1640, 760, 120, 40); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `800 44px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("📵 Nadie tiene señal", 540, 1700); ctx.restore(); }
};
// ── corte lateral: la antena queda detrás de la montaña ──
function sideMountains(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#7fc3f0"); g.addColorStop(1, "#d9f0ff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#6e9a5e"; ctx.beginPath(); ctx.moveTo(-50, H); ctx.lineTo(-50, 1500); ctx.quadraticCurveTo(150, 1300, 300, 1420); ctx.quadraticCurveTo(540, 500, 780, 1400); ctx.quadraticCurveTo(940, 1300, W + 50, 1450); ctx.lineTo(W + 50, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(470, 800); ctx.quadraticCurveTo(540, 700, 610, 800); ctx.lineTo(580, 830); ctx.lineTo(540, 800); ctx.lineTo(500, 835); ctx.closePath(); ctx.fill(); }
SH.antena = (t, lt, sc) => {
  sideMountains(t); // antena a la derecha, motero a la izquierda
  ctx.save(); ctx.translate(950, 1380); seg([0, 0], [-60, -420], 10, "#8f96a3"); seg([0, 0], [60, -420], 10, "#8f96a3"); seg([-60, -420], [60, -420], 10, "#8f96a3"); for (let i = 1; i < 6; i++) seg([-60 + i * 10, -420 + i * 70], [60 - i * 10, -420 + i * 70], 6, "#8f96a3"); circ(0, -440, 18, "#e53935"); ctx.restore();
  for (let i = 0; i < 4; i++) { const u = ((t * 0.7 + i / 4) % 1), r = 80 + u * 520; ctx.save(); ctx.beginPath(); ctx.rect(560, 0, W, H); ctx.clip(); ctx.strokeStyle = `rgba(255,255,255,${0.9 * (1 - u)})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(950, 940, r, Math.PI * 0.8, Math.PI * 1.4); ctx.stroke(); ctx.restore(); }
  const kb = tk("antenas.", sc, lt, -0.3, 0.4); if (kb > 0) { ctx.save(); ctx.translate(600, 900); ctx.scale(backOut(kb), backOut(kb)); circ(0, 0, 60, "#e53935"); ctx.fillStyle = "#fff"; rr(-34, -10, 68, 20, 8); ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(170, 1420); ctx.scale(0.4, 0.4); motoSide(0, 0, 1, t); ctx.restore(); phoneBadge(200, 1040, tk("celular", sc, lt, -0.2, 0.4) * 0.7, t);
  tag(540, 480, "El celular depende de las antenas", tk("depende", sc, lt, -0.2, 0.35), { size: 40, bg: "#fff" });
};
// radio-personaje
function radio(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0); seg([50, -190], [50, -330], 22, "#1b1d22"); circ(50, -335, 16, "#1b1d22");
  ctx.fillStyle = o.col || "#ff8a1f"; rr(-100, -200, 200, 380, 40); ctx.fill(); ctx.fillStyle = "#1e2230"; rr(-70, -160, 140, 90, 16); ctx.fill();
  ctx.fillStyle = "#7dffb0"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(o.ch || "CH 07", 0, -114);
  // ojos y boca
  const bl = Math.abs(Math.sin(t * 0.8 + (o.seed || 0))) > 0.985 ? 0.2 : 1; [-35, 35].forEach((dx) => { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(dx, -10, 22, 26 * bl, 0, 0, Math.PI * 2); ctx.fill(); circ(dx + (o.look || 0) * 6, -6, 10 * bl, "#14161c"); });
  ctx.fillStyle = "#1e2230"; ctx.beginPath(); if (o.talk) ctx.ellipse(0, 60, 26, 10 + 14 * Math.abs(Math.sin(t * 14)), 0, 0, Math.PI * 2); else ctx.arc(0, 50, 24, 0.2, Math.PI - 0.2); ctx.fill();
  for (let i = 0; i < 3; i++) seg([-60, 120 + i * 18], [60, 120 + i * 18], 6, "rgba(0,0,0,0.25)"); ctx.fillStyle = "#1b1d22"; rr(-130, -110, 30, 120, 10); ctx.fill(); ctx.restore(); }
SH.radios = (t, lt, sc) => {
  sideMountains(t); const kr = easeOut(clamp(lt / 0.5));
  radio(lerp(-200, 170, kr), 1240, 0.75, t, { talk: Math.sin(t * 2) > 0, look: 1, col: "#ff8a1f" }); radio(lerp(1300, 910, kr), 1240, 0.75, t, { talk: Math.sin(t * 2) <= 0, look: -1, col: "#3d6fb6", seed: 2 });
  const kd = tk("directo,", sc, lt, -0.3, 0.5); if (kd > 0) { ctx.save(); ctx.setLineDash([30, 20]); ctx.lineDashOffset = -t * 120; ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(210, 990); ctx.quadraticCurveTo(540, 200 + 300 * (1 - easeOut(kd)), 870, 990); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 3; i++) { const u = ((t * 0.8 + i / 3) % 1), a = u; const x = lerp(210, 870, a), y = (1 - a) * (1 - a) * 990 + 2 * (1 - a) * a * 200 + a * a * 990; glow(x, y, 50, "rgba(255,210,63,0.8)"); } }
  [["senal", "Sin señal ✓", 280], ["datos.", "Sin plan de datos ✓", 400]].forEach(([w, txt, y]) => tag(540, y + 1400, txt, tk(w, sc, lt, -0.1, 0.35), { size: 44, bg: "#2fbf71", col: "#fff" }));
};
SH.boton = (t, lt, sc) => {
  ctx.fillStyle = "#1e2a3a"; ctx.fillRect(0, 0, W, H); const press = tk("boton,", sc, lt, -0.15, 0.2), rel = tk("todo", sc, lt, 0, 0.2);
  const p = press * (1 - rel * 0.0);
  cam(1, 540, 960, () => { radio(540, 1050, 1.6, t, { talk: press > 0, col: "#ff8a1f" }); });
  // pulgar presionando el PTT
  ctx.save(); ctx.translate(lerp(150, 270, p), 980); ctx.fillStyle = SKIN; rr(-200, -70, 260, 140, 70); ctx.fill(); ctx.fillStyle = SKIND; rr(-200, -70, 80, 140, 40); ctx.fill(); ctx.restore();
  if (press > 0) for (let i = 0; i < 4; i++) { const u = ((t * 0.9 + i / 4) % 1); ctx.strokeStyle = `rgba(255,210,63,${1 - u})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(620, 520, 60 + u * 500, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
  const kg = tk("grupo", sc, lt, -0.3, 0.5); if (kg > 0) for (let i = 0; i < 5; i++) { const k = clamp(kg * 1.5 - i * 0.12), x = 160 + i * 190, y = 1800; ctx.save(); ctx.translate(x, y); ctx.scale(backOut(k), backOut(k)); circ(0, 0, 60, COLS[i]); ctx.fillStyle = "#fff"; ctx.font = `900 50px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("✓", 0, 4); ctx.restore(); }
  tag(540, 1640, "Todo el grupo te oye", kg, { size: 46, bg: "#fff" });
};
SH.canal = (t, lt, sc) => {
  const kz = easeInOut(clamp((lt - 1.2) / 1.2)); topo(t);
  ctx.save(); ctx.fillStyle = `rgba(15,20,30,${0.7 * (1 - kz)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
  const ch = lt < 0.8 ? ["CH 03", "CH 05", "CH 07"][Math.floor(lt * 4) % 3] : "CH 07";
  if (kz < 1) { ctx.save(); ctx.globalAlpha = 1 - kz; [[200, "#ff8a1f"], [540, "#3d6fb6"], [880, "#7b4fd6"]].forEach(([x, col], i) => radio(x, 1150, 0.7, t, { ch: i === 1 ? ch : "CH 07", col, seed: i })); ctx.restore(); tag(540, 600, "Cuadren el canal antes de salir", tk("canal,", sc, lt, -0.3, 0.35) * (1 - kz), { size: 44, bg: "#ffd23f" }); }
  if (kz > 0) { for (let i = 0; i < 5; i++) { const p = along(MAIN, 0.55 + lt * 0.03 - i * 0.03); dot(p[0], p[1], COLS[i], t, i, { ok: true }); }
    const kp = tk("Mandaselo", sc, lt, -0.1, 0.4); if (kp > 0) { ctx.save(); ctx.translate(540, 560); ctx.scale(backOut(kp), backOut(kp)); ctx.fillStyle = "#fff"; rr(-400, -110, 800, 220, 50); ctx.fill(); radio(-310, 10, 0.32, t, { col: "#ff8a1f", talk: true });
      ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText("Mándaselo al que", -220, -30); ctx.fillStyle = "#e53935"; ctx.fillText("organiza la rodada", -220, 35); ctx.restore(); } }
};
})();
