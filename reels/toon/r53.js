// Reel 53 — Así funciona la reserva. Mundo: taller con la moto de lado → el tanque en corte (rayos X) con los dos tubos → la mugre del fondo viaja al filtro y al carburador → la bomba se calienta → bomba de gasolina que llena el tanque.
// Recurso central: el corte del tanque con el líquido que se mueve, burbujas y partículas.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const FUEL = "rgba(255,190,60,0.78)", FUELD = "#d98a1a";
// tanque en corte: nivel 0..1, mugre 0..1, tubos visibles
function tankCut(cx, cy, s, t, o = {}) { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  const shape = () => { ctx.beginPath(); ctx.moveTo(-420, 200); ctx.bezierCurveTo(-460, -40, -300, -260, 0, -270); ctx.bezierCurveTo(300, -260, 470, -60, 430, 200); ctx.closePath(); };
  ctx.shadowColor = "rgba(0,0,0,0.4)"; ctx.shadowBlur = 40; shape(); ctx.fillStyle = "#e7ecf3"; ctx.fill(); ctx.shadowColor = "transparent";
  ctx.save(); shape(); ctx.clip(); ctx.fillStyle = "#dde5ef"; ctx.fillRect(-500, -300, 1000, 520);
  const lvl = lerp(190, -240, o.level || 0); ctx.fillStyle = FUEL; ctx.beginPath(); ctx.moveTo(-500, 220); for (let x = -500; x <= 500; x += 20) ctx.lineTo(x, lvl + Math.sin(t * 3 + x * 0.02) * 8 * (o.slosh || 1)); ctx.lineTo(500, 220); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 14; i++) { const u = ((t * 0.3 + rnd(i)) % 1), x = -380 + rnd(i + 2) * 760, y = lerp(190, lvl + 10, u); if (y > lvl) circ(x, y, 4 + rnd(i) * 5, "rgba(255,255,255,0.45)"); }
  // mugre del fondo
  const m = o.dirt || 0; if (m > 0) { ctx.fillStyle = `rgba(110,70,30,${0.85 * m})`; ctx.beginPath(); ctx.moveTo(-500, 220); for (let x = -500; x <= 500; x += 25) ctx.lineTo(x, 175 - 18 * m + Math.sin(x * 0.05) * 8); ctx.lineTo(500, 220); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 26; i++) { const x = -400 + rnd(i + 30) * 800, y = 165 - rnd(i + 9) * 30 * m; ctx.fillStyle = i % 3 ? `rgba(160,80,30,${m})` : `rgba(60,40,20,${m})`; ctx.save(); ctx.translate(x, y); ctx.rotate(rnd(i) * 3); ctx.fillRect(-7, -4, 14, 8); ctx.restore(); }
    ctx.fillStyle = `rgba(120,190,255,${0.75 * m})`; for (let i = 0; i < 7; i++) { const x = -300 + rnd(i + 50) * 600; ctx.beginPath(); ctx.ellipse(x, 178, 34, 12, 0, 0, Math.PI * 2); ctx.fill(); } }
  // tubos
  const TA = o.tall === undefined ? 1 : o.tall, TB = o.short === undefined ? 1 : o.short;
  if (TA > 0) { ctx.globalAlpha = TA; ctx.fillStyle = "#8f96a3"; rr(-60, -60, 34, 290, 10); ctx.fill(); ctx.fillStyle = o.hiA ? "#2fbf71" : "#5f6672"; rr(-64, -70, 42, 24, 8); ctx.fill(); ctx.globalAlpha = 1; }
  if (TB > 0) { ctx.globalAlpha = TB; ctx.fillStyle = "#8f96a3"; rr(30, 120, 34, 110, 10); ctx.fill(); ctx.fillStyle = o.hiB ? "#ff8a1f" : "#5f6672"; rr(26, 110, 42, 24, 8); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.restore();
  shape(); ctx.strokeStyle = "#1e2230"; ctx.lineWidth = 14; ctx.stroke(); ctx.fillStyle = "#1e2230"; rr(-60, -300, 120, 50, 16); ctx.fill(); // tapa
  ctx.fillStyle = "#c9ced6"; rr(-90, 205, 180, 70, 20); ctx.fill(); ctx.strokeStyle = "#1e2230"; ctx.lineWidth = 8; rr(-90, 205, 180, 70, 20); ctx.stroke(); // llave
  ctx.save(); ctx.translate(0, 240); ctx.rotate(o.res ? -0.9 : 0.9); ctx.fillStyle = "#1e2230"; rr(-14, -80, 28, 80, 10); ctx.fill(); ctx.restore();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 24px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("ON", 70, 300); ctx.fillText("RES", -70, 300);
  seg([0, 275], [0, 420], 22, "#2b2f38"); ctx.restore(); }

// ── 1. La moto en el taller: la aguja cae a E y la llave pasa a RES ──
SH.taller = (t, lt, sc) => {
  ctx.fillStyle = "#3b4356"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#2b3140"; for (let i = 0; i < 7; i++) ctx.fillRect(i * 170, 0, 8, 1300); ctx.fillStyle = "#5a5f6c"; ctx.fillRect(0, 1300, W, 620); ctx.fillStyle = "#4b505c"; for (let i = 0; i < 6; i++) ctx.fillRect(0, 1340 + i * 100, W, 6);
  ctx.fillStyle = "#e53935"; rr(80, 300, 260, 70, 12); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 34px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("TALLER", 210, 348);
  const kz = easeInOut(tk("reserva", sc, lt, -0.3, 1.2)); cam(lerp(1, 2.3, kz), lerp(540, 571, kz), lerp(1100, 1290, kz), () => motoSide(540, 1580, 1.05, t, { noRider: true }));
  // indicador de gasolina
  const kg = clamp(lt / 1.2), ang = lerp(-0.5, -2.6, easeInOut(kg)); ctx.save(); ctx.translate(820, 620); ctx.scale(backOut(clamp(lt / 0.3)), backOut(clamp(lt / 0.3))); circ(0, 0, 130, "#1e2230"); ctx.strokeStyle = "#fff"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 30, 100, -2.7, -0.4); ctx.stroke();
  ctx.fillStyle = "#ff5a4a"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("E", -88, -10); ctx.fillStyle = "#fff"; ctx.fillText("F", 88, -10); seg([0, 30], [Math.cos(ang) * 95, 30 + Math.sin(ang) * 95], 8, "#ff3b3b"); circ(0, 30, 12, "#fff"); ctx.font = `900 34px ${FONT}`; ctx.fillText("⛽", 0, 90); ctx.restore();
  if (kg >= 1) { const b = Math.sin(t * 10) > 0; if (b) glow(820, 620, 200, "rgba(255,60,60,0.5)"); }
  const kv = tk("vivir", sc, lt, -0.2, 0.4); tag(540, 1720, "❌ No vivas en reserva", kv, { size: 50, bg: "#e53935", col: "#fff" });
};
// ── 2. El corte: dos tubos, alto y bajito ──
SH.corte = (t, lt, sc) => {
  ctx.fillStyle = "#16202f"; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = "rgba(120,170,255,0.08)"; ctx.lineWidth = 2; for (let x = 0; x < W; x += 60) seg([x, 0], [x, H], 2, "rgba(120,170,255,0.08)"); for (let y = 0; y < H; y += 60) seg([0, y], [W, y], 2, "rgba(120,170,255,0.08)");
  const kin = easeOut(clamp(lt / 0.7)), ka = tk("alto,", sc, lt, -0.3, 0.4), kb = tk("bajito,", sc, lt, -0.3, 0.4);
  tankCut(540, 1050, lerp(0.6, 1.05, kin), t, { level: 0.75, tall: ka, short: kb, hiA: ka > 0 && kb <= 0, hiB: kb > 0 });
  if (ka > 0) { seg([540 - 45, 1050 - 70], [300, 660], 6, "#fff"); tag(300, 620, "Tubo alto = normal", ka, { size: 40, bg: "#2fbf71", col: "#fff" }); }
  if (kb > 0) { seg([540 + 50, 1050 + 125], [800, 1500], 6, "#fff"); tag(800, 1540, "Tubo bajito = reserva", kb, { size: 40, bg: ORANGE, col: "#fff" }); }
  tag(540, 480, "Llave de gasolina", tk("llave", sc, lt, -0.1, 0.35) * (1 - ka), { size: 44 });
};
// ── 3. El nivel baja: el tubo alto chupa aire, la moto se apaga, pasas a RES ──
SH.apaga = (t, lt, sc) => {
  ctx.fillStyle = "#16202f"; ctx.fillRect(0, 0, W, H);
  const lv = lerp(0.75, 0.18, easeInOut(clamp((lt - tt("baja", sc, -0.2)) / 1.2))), off = tk("apaga", sc, lt, -0.1, 0.3), res = lt > tt("reserva.", sc, -0.3);
  tankCut(540, 1050, 1.05, t, { level: lv, hiA: !off, hiB: res, res });
  if (lv < 0.42 && !res) for (let i = 0; i < 6; i++) { const u = ((t * 1.6 + i / 6) % 1); circ(540 - 45 * 1.05 + Math.sin(t * 9 + i) * 6, 1050 + lerp(-60, 300, u) * 1.05, 10, "rgba(255,255,255,0.8)"); }
  // motor que tose
  ctx.save(); ctx.translate(540, 1620); ctx.fillStyle = "#7c8390"; rr(-140, -70, 280, 140, 24); ctx.fill(); ctx.strokeStyle = "#5f6672"; ctx.lineWidth = 8; for (let i = 0; i < 4; i++) seg([-110, -40 + i * 26], [110, -40 + i * 26], 6, "#5f6672"); ctx.restore();
  if (off > 0 && !res) { for (let i = 0; i < 4; i++) circ(560 + i * 50, 1520 - off * 140 - i * 30, 30 + i * 10, `rgba(80,80,90,${0.7 * (1 - off * 0.5)})`); tag(800, 1460, "…se apaga", off, { size: 44, bg: "#fff" }); }
  if (res) { const k = tk("reserva.", sc, lt, -0.3, 0.4); tag(540, 520, "⛽ Pasas a RESERVA", k, { size: 52, bg: ORANGE, col: "#fff" }); for (let i = 0; i < 5; i++) { const u = ((t * 1.2 + i / 5) % 1); circ(540 + 47 * 1.05, 1050 + lerp(120, 300, u) * 1.05, 8, "rgba(255,200,90,0.9)"); } }
};
// ── 4. El fondo: óxido, sedimento y agua ──
SH.fondo = (t, lt, sc) => {
  ctx.fillStyle = "#16202f"; ctx.fillRect(0, 0, W, H);
  const kz = easeInOut(clamp(lt / 1.0)); cam(lerp(1.05, 1.9, kz), 540, lerp(1050, 1230, kz), () => tankCut(540, 1050, 1.05, t, { level: 0.22, dirt: easeOut(tk("mugre:", sc, lt, -0.6, 0.8)), res: true, hiB: true }));
  [["oxido,", "🟤 Óxido", 230, 760], ["sedimento", "⚫ Sedimento", 540, 640], ["agua.", "💧 Agua", 850, 760]].forEach(([w, txt, x, y]) => tag(x, y, txt, tk(w, sc, lt, -0.1, 0.35), { size: 44, bg: "#fff" }));
};
// ── 5. La mugre viaja al filtro y al carburador ──
SH.viaje = (t, lt, sc) => {
  ctx.fillStyle = "#16202f"; ctx.fillRect(0, 0, W, H);
  tankCut(300, 640, 0.55, t, { level: 0.15, dirt: 1, res: true, hiB: true });
  // manguera
  ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 34; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(300, 870); ctx.bezierCurveTo(300, 1100, 620, 980, 620, 1180); ctx.lineTo(620, 1300); ctx.bezierCurveTo(620, 1450, 540, 1460, 540, 1560); ctx.stroke();
  // filtro
  const fk = clamp((lt - tt("filtro", sc, -0.8)) / 1.6); ctx.save(); ctx.translate(620, 1230); ctx.fillStyle = "rgba(230,240,255,0.85)"; rr(-70, -90, 140, 180, 30); ctx.fill(); ctx.fillStyle = mixC("#fff4d0", "#6e4a22", fk); rr(-50, -70, 100, 140, 20); ctx.fill(); ctx.strokeStyle = "#1e2230"; ctx.lineWidth = 8; rr(-70, -90, 140, 180, 30); ctx.stroke(); ctx.restore();
  tag(830, 1230, "Filtro", tk("filtro", sc, lt, -0.1, 0.35), { size: 40, bg: "#fff" });
  // carburador
  const ck = tk("carburador.", sc, lt, -0.2, 0.4); ctx.save(); ctx.translate(540, 1640); ctx.fillStyle = "#9aa1ad"; rr(-120, -80, 240, 160, 30); ctx.fill(); ctx.fillStyle = "#5f6672"; circ(0, 0, 50, "#5f6672"); ctx.restore();
  if (ck > 0) { for (let i = 0; i < 3; i++) circ(640 + i * 40, 1560 - ck * 120 - i * 25, 26 + i * 8, `rgba(70,70,80,${0.6})`); tag(780, 1760, "Carburador ahogado", ck, { size: 40, bg: "#e53935", col: "#fff" }); }
  // partículas en la manguera
  const P = (u) => { if (u < 0.45) { const k = u / 0.45, a = 1 - k; return [a * a * a * 300 + 3 * a * a * k * 300 + 3 * a * k * k * 620 + k * k * k * 620, a * a * a * 870 + 3 * a * a * k * 1100 + 3 * a * k * k * 980 + k * k * k * 1180]; } const k = (u - 0.45) / 0.55; return [lerp(620, 540, k), lerp(1180, 1560, k)]; };
  const ka = clamp((lt - tt("alimenta", sc, -0.3)) / 0.4); for (let i = 0; i < 12; i++) { const u = ((t * 0.45 + i / 12) % 1); const [x, y] = P(u); ctx.fillStyle = `rgba(${i % 2 ? "140,80,30" : "60,40,20"},${ka})`; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + i); ctx.fillRect(-8, -5, 16, 10); ctx.restore(); }
};
// ── 6. Inyección: la bomba se calienta porque la gasolina la enfría ──
SH.bomba = (t, lt, sc) => {
  ctx.fillStyle = "#16202f"; ctx.fillRect(0, 0, W, H);
  tankCut(540, 1050, 1.05, t, { level: 0.1, tall: 0, short: 0 });
  const heat = easeInOut(tk("calienta,", sc, lt, -0.3, 1.0)), cool = tk("enfria.", sc, lt, -0.6, 0.5);
  ctx.save(); ctx.translate(540 + Math.sin(t * 40) * 3 * heat, 1110); glow(0, 0, 260, `rgba(255,60,40,${0.7 * heat})`); ctx.fillStyle = mixC("#8f96a3", "#ff4a3a", heat); rr(-70, -150, 140, 260, 40); ctx.fill(); ctx.fillStyle = "#2b2f38"; rr(-40, -190, 80, 50, 14); ctx.fill();
  for (let i = 0; i < 3; i++) { const u = ((t * 1.2 + i / 3) % 1); ctx.strokeStyle = `rgba(255,120,80,${heat * (1 - u)})`; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-40 + i * 40, -200 - u * 120); ctx.quadraticCurveTo(-20 + i * 40, -240 - u * 120, -40 + i * 40, -280 - u * 120); ctx.stroke(); } ctx.restore();
  tag(540, 600, "Bomba de gasolina 🔥", tk("bomba", sc, lt, -0.1, 0.35), { size: 46, bg: "#fff" });
  if (cool > 0) { ctx.save(); ctx.globalAlpha = cool; ctx.fillStyle = "rgba(20,22,30,0.85)"; rr(160, 1600, 760, 130, 40); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `800 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("La gasolina la enfría ❄️", 540, 1665); ctx.restore(); }
};
// ── 7. Tanquea: la manguera de la estación llena el tanque y el indicador sube a F ──
SH.tanquea = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#ffcf5c"); g.addColorStop(1, "#ff8a1f"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(255,255,255,0.18)"; for (let i = 0; i < 10; i++) { ctx.save(); ctx.translate(540, 1000); ctx.rotate(i * Math.PI / 5 + t * 0.2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1400, -120); ctx.lineTo(1400, 120); ctx.closePath(); ctx.fill(); ctx.restore(); }
  const fill = easeInOut(clamp((lt - 0.4) / 1.6)); tankCut(540, 1200, 0.85, t, { level: lerp(0.12, 0.92, fill), tall: 1, short: 1, slosh: 2 });
  // pistola de la bomba
  ctx.save(); ctx.translate(lerp(900, 640, easeOut(clamp(lt / 0.4))), 830); ctx.rotate(0.5); ctx.fillStyle = "#1e2230"; rr(-40, -40, 220, 80, 20); ctx.fill(); seg([-30, 0], [-120, 50], 26, "#8f96a3"); ctx.fillStyle = "#2fbf71"; rr(120, -60, 60, 40, 10); ctx.fill(); ctx.restore();
  if (fill > 0 && fill < 1) for (let i = 0; i < 8; i++) { const u = ((t * 3 + i / 8) % 1); circ(560 + Math.sin(i) * 6, lerp(900, 1050, u), 9, "rgba(255,200,90,0.9)"); }
  // aguja del indicador a F y botón de compartir con forma de indicador
  const kf = clamp((lt - tt("Mandaselo", sc, -0.1)) / 0.4); ctx.save(); ctx.translate(540, 520); const s = backOut(clamp(lt / 0.3)); ctx.scale(s, s); ctx.fillStyle = "#1e2230"; ctx.beginPath(); ctx.arc(0, 60, 230, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ff5a4a"; ctx.font = `900 46px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("E", -170, 30); ctx.fillStyle = "#2fbf71"; ctx.fillText("F", 170, 30); const a = lerp(Math.PI + 0.3, -0.3, fill); seg([0, 60], [Math.cos(a) * 180, 60 + Math.sin(a) * 180], 12, "#ffd23f"); circ(0, 60, 18, "#fff");
  if (kf > 0) { ctx.globalAlpha = kf; ctx.fillStyle = "#fff"; rr(-290, 110, 580, 190, 50); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `900 44px ${FONT}`; ctx.fillText("➤ Mándaselo al del", 0, 185); ctx.fillStyle = "#e53935"; ctx.fillText("tanque pelado", 0, 250); }
  ctx.restore();
};
})();
