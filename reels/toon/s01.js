// Serie · EL PARCE · Cap. 1 — "La bolsa de basura". Mundo: autopista de ciudad bajo aguacero.
// Recurso central: la bolsa negra que se infla como paracaídas detrás del Parce y revienta.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420";

function tormenta(a) { ctx.fillStyle = `rgba(32,40,56,${0.55 * a})`; ctx.fillRect(0, 0, W, H); }
function relampago(lt, t0) { const k = lt - t0; if (k > 0 && k < 0.35) { ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - k / 0.35) * (Math.sin(k * 60) > -0.3 ? 1 : 0.3)})`; ctx.fillRect(0, 0, W, H); } }
// cabeza del Parce de perfil (mira a la derecha), sobre el motero de motoSide
function cabezaLado(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.tilt || 0);
  const talk = o.talk === undefined ? hablando(t) : o.talk, mood = o.mood || "feliz";
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(0, 0, 92, 98, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#f0b98d"; ctx.beginPath(); ctx.ellipse(0, 0, 82, 88, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f0b98d"; ctx.strokeStyle = OUT; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(86, 14, 22, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); // nariz
  // casco abierto rojo
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(-6, -10, 104, Math.PI * 0.95, Math.PI * 1.92); ctx.lineTo(60, -30); ctx.quadraticCurveTo(-20, -40, -40, 40); ctx.lineTo(-104, 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#e53935"; ctx.beginPath(); ctx.arc(-6, -10, 94, Math.PI * 0.96, Math.PI * 1.9); ctx.lineTo(52, -36); ctx.quadraticCurveTo(-26, -46, -46, 30); ctx.lineTo(-96, 24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffd23f"; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 8 : 18; ctx.lineTo(-50 + Math.cos(a) * r, -60 + Math.sin(a) * r); } ctx.fill();
  ctx.fillStyle = OUT; rr(-10, -112, 90, 40, 18); ctx.fill(); circ(46, -92, 16, "#5fb4ff"); // gafas arriba
  // ojo
  if (mood === "frio" || (t % 3.7) < 0.1) { seg([30, -4], [62, -4], 9, OUT); } else { const r = mood === "susto" ? 30 : 24; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(46, -6, r * 0.85, r, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 7; ctx.stroke(); circ(54, -4, mood === "susto" ? 8 : 12, OUT); }
  ctx.save(); ctx.translate(46, -40); ctx.rotate(mood === "susto" ? -0.3 : mood === "bravo" ? 0.3 : 0); ctx.fillStyle = "#2a1d17"; rr(-26, -8, 52, 16, 8); ctx.fill(); ctx.restore();
  ctx.fillStyle = "rgba(42,29,23,0.85)"; rr(44, 40, 46, 10, 5); ctx.fill(); // bigote
  const open = mood === "susto" ? Math.max(0.8, talk) : talk;
  if (mood === "frio") { ctx.fillStyle = OUT; rr(40, 54, 50, 26, 8); ctx.fill(); ctx.fillStyle = "#fff"; for (let i = 0; i < 3; i++) { rr(44 + i * 15, 57 + Math.sin(t * 50) * 2, 11, 9, 2); ctx.fill(); rr(44 + i * 15, 68, 11, 9, 2); ctx.fill(); } }
  else if (open > 0.08) { ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(64, 66, 22, 8 + open * 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#e2566a"; ctx.beginPath(); ctx.ellipse(64, 72 + open * 8, 12, 5 + open * 6, 0, 0, Math.PI * 2); ctx.fill(); }
  else { ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(42, 60); ctx.quadraticCurveTo(64, 76, 86, 58); ctx.stroke(); }
  if (o.wet) { ctx.fillStyle = "rgba(140,200,255,0.85)"; for (let i = 0; i < 4; i++) { const yy = ((t * 260 + i * 50) % 160) - 40; ctx.beginPath(); ctx.ellipse(-60 + i * 30, yy, 6, 10, 0, 0, Math.PI * 2); ctx.fill(); } }
  ctx.restore();
}
// el Parce en su moto de lado, con el cubo de domicilios; bolsa: 0 nada, >0 inflada (tamaño), rota: 0..1
function parceMoto(x, gy, s, t, o = {}) {
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  // cubo naranja detrás
  ctx.fillStyle = OUT; rr(-330, -560, 190, 170, 20); ctx.fill(); ctx.fillStyle = "#ff8a1f"; rr(-322, -552, 174, 154, 16); ctx.fill(); ctx.fillStyle = "#ffb15c"; rr(-322, -552, 174, 34, 14); ctx.fill();
  // bolsa negra inflada (paracaídas)
  const b = o.bolsa || 0, rota = o.rota || 0;
  if (b > 0 && rota < 1) { const R = 60 + b * 330, cx = -70 - R * 0.95, cy = -470 - R * 0.25, wob = Math.sin(t * 18) * 0.05 * b;
    ctx.save(); ctx.globalAlpha = 1 - rota; ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(-40, -440); ctx.quadraticCurveTo(cx + R * 0.4, cy - R * (0.9 + wob), cx - R * 0.3, cy - R * 0.6); ctx.quadraticCurveTo(cx - R * 1.15, cy, cx - R * 0.4, cy + R * (0.75 - wob)); ctx.quadraticCurveTo(cx + R * 0.5, cy + R * 0.9, -40, -380); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#2b2f38"; ctx.beginPath(); ctx.moveTo(-50, -434); ctx.quadraticCurveTo(cx + R * 0.4, cy - R * (0.82 + wob), cx - R * 0.28, cy - R * 0.52); ctx.quadraticCurveTo(cx - R * 1.05, cy, cx - R * 0.36, cy + R * (0.66 - wob)); ctx.quadraticCurveTo(cx + R * 0.45, cy + R * 0.8, -50, -388); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.beginPath(); ctx.ellipse(cx - R * 0.1, cy - R * 0.4, R * 0.35, R * 0.1, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.15)"; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-60, -420 + i * 14); ctx.quadraticCurveTo(cx, cy - R * 0.2 + i * R * 0.25, cx - R * 0.7, cy - R * 0.1 + i * R * 0.3); ctx.stroke(); } ctx.restore(); }
  if (rota > 0 && rota < 1) { for (let i = 0; i < 16; i++) { const a = rnd(i + 3) * Math.PI * 2, d = 120 + easeOut(rota) * (400 + rnd(i) * 500); ctx.save(); ctx.translate(-380 + Math.cos(a) * d - rota * 400, -560 + Math.sin(a) * d * 0.7); ctx.rotate(a + rota * 8); ctx.globalAlpha = 1 - rota; ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(70, 20); ctx.lineTo(30, 60); ctx.closePath(); ctx.fill(); ctx.restore(); } }
  ctx.restore();
  let HP = null; motoSide(x, gy, s, t, { suit: o.suit || "#23262e", stripe: o.stripe || "#ff8a1f", helmet: (hx, hy) => (HP = [hx, hy]) });
  if (HP) cabezaLado(HP[0] + 6 * s, HP[1] + 10 * s, s * 0.72, t, { mood: o.mood, wet: o.wet, tilt: o.tilt, talk: o.talk });
  return HP;
}
function ciudad(t, dark, o = {}) { // calle de ciudad de frente: edificios de ladrillo, andén y vía
  const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, mixC("#7fc3f0", "#3a4352", dark)); g.addColorStop(1, mixC("#d7efff", "#5a6474", dark)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const B = [[-40, 520, 300, "#b5533c"], [250, 380, 260, "#c9a27a"], [500, 600, 280, "#a5452f"], [770, 440, 340, "#d0b48c"]];
  B.forEach(([x, y, w, col], i) => { ctx.fillStyle = mixC(col, "#3b3f4a", dark * 0.6); ctx.fillRect(x, y, w, 1500 - y); for (let r = 0; r < 12; r++) for (let c = 0; c < 3; c++) { const wx = x + 34 + c * (w - 60) / 3, wy = y + 40 + r * 90; if (wy > 1380) continue; ctx.fillStyle = (rnd(i * 50 + r * 3 + c) > 0.6) ? mixC("#ffe9a0", "#ffd36b", dark) : mixC("#9fc7e6", "#2b3340", dark); rr(wx, wy, (w - 120) / 3, 56, 6); ctx.fill(); } });
  ctx.fillStyle = mixC("#bfbfbf", "#5b5f66", dark); ctx.fillRect(0, 1480, W, 120); ctx.fillStyle = mixC("#4a4f5a", "#2a2d34", dark); ctx.fillRect(0, 1600, W, H - 1600);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = "#f2c230"; rr(((i * 240 - t * (o.vel || 0)) % 1300 + 1300) % 1300 - 120, 1750, 120, 18, 9); ctx.fill(); }
  if (dark > 0.4) { ctx.fillStyle = `rgba(160,190,230,${(dark - 0.4) * 0.5})`; ctx.fillRect(0, 1600, W, 320); for (let i = 0; i < 10; i++) { const x = rnd(i + 30) * W, y = 1640 + rnd(i + 31) * 260, k = (t * 1.5 + rnd(i)) % 1; ctx.strokeStyle = `rgba(220,235,255,${0.6 * (1 - k)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, 10 + k * 50, (10 + k * 50) * 0.3, 0, 0, Math.PI * 2); ctx.stroke(); } }
}
function check(x, y, txt, k, lado = 1) { if (k <= 0) return; const s = backOut(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circ(0, 0, 46, "#fff"); circ(0, 0, 38, "#2fbf71"); line2([[-16, 0], [-4, 14], [18, -12]], 10, "#fff"); ctx.restore();
  if (txt) tag(x + lado * (60 + txt.length * 11), y, txt, k, { size: 40, bg: "#fff" }); }
function line2(pts, w, col) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
function badge(k) { capitulo("EL PARCE", 1, "La bolsa de basura", k); }

SH.p_bolsa = (t, lt, sc) => { // gancho: el Parce en la autopista con la bolsa inflada como globo, cara de susto, de una
  TOD = 0.35; const z = lerp(1.95, 1.6, easeOut(clamp(lt / 2.5)));
  cam(z, 470, 1180, () => { sideWorld(t); tormenta(1); rain(t, 1, 0.45); parceMoto(560, 1560, 0.95, t, { bolsa: 0.85 + 0.15 * Math.sin(t * 6), mood: "susto", wet: 1, tilt: -0.08 }); speedLines(t, 0.6); });
  relampago(lt, 0.9);
  const k0 = 1; ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.05 + Math.sin(t * 5) * 0.02); ctx.scale(lerp(1.08, 1, clamp(lt / 0.3)), lerp(1.08, 1, clamp(lt / 0.3)));
  ctx.fillStyle = "rgba(0,0,0,0.35)"; rr(-420, -96, 852, 210, 36); ctx.fill(); ctx.fillStyle = "#ffd23f"; rr(-430, -110, 860, 210, 36); ctx.fill();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 64px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("BOLSA DE BASURA", 0, -46); ctx.fillStyle = "#e53935"; ctx.font = `900 58px ${FONT}`; ctx.fillText("de impermeable 😱", 0, 34); ctx.restore();
  badge(1); void k0;
};
SH.p_intro = (t, lt, sc) => { // se presenta de frente junto a su moto; cae el aguacero y saca la bolsa
  const ka = tk("aguacero", sc, lt, -0.3, 0.8), dark = 0.15 + 0.7 * ka;
  ciudad(t, dark); if (ka > 0) { tormenta(ka * 0.6); rain(t, ka, 0.3); } relampago(lt, tt("aguacero", sc, 0));
  const saluda = lt < tt("mensajero,", sc, 0.4), bolsa = tk("aguacero", sc, lt, 0.2, 0.5);
  parce(470, 1840, 0.95, t, { mood: ka > 0.3 ? "susto" : "feliz", armR: saluda ? "saludo" : bolsa > 0 ? "sostiene" : "abajo", look: ka > 0.3 ? [0.3, -0.8] : [0, 0], wet: ka,
    objeto: (hL, hR) => { if (bolsa <= 0) return; ctx.save(); ctx.translate(hR[0], hR[1] + 40); ctx.scale(backOut(bolsa), backOut(bolsa)); ctx.rotate(Math.sin(t * 4) * 0.08); ctx.fillStyle = "#0f1116"; ctx.beginPath(); ctx.moveTo(-20, 30); ctx.lineTo(-150, 120); ctx.quadraticCurveTo(-200, 300, -110, 400); ctx.quadraticCurveTo(0, 440, 110, 400); ctx.quadraticCurveTo(200, 300, 150, 120); ctx.lineTo(20, 30); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#3a3f4a"; ctx.lineWidth = 6; [[-90, 160, -60, 380], [0, 120, 0, 410], [90, 160, 60, 380]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2 + 20, (b + d) / 2, c, d); ctx.stroke(); }); ctx.fillStyle = "#0f1116"; ctx.beginPath(); ctx.ellipse(-30, 10, 34, 22, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(30, 10, 34, 22, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.beginPath(); ctx.ellipse(-70, 260, 18, 70, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#ffd23f"; ctx.font = `900 34px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("🗑️", 40, 300); ctx.restore(); } });
  const kn = tk("Parce,", sc, lt, -0.1, 0.35); if (kn > 0 && lt < tt("aguacero", sc, -0.2)) { ctx.save(); ctx.translate(800, 620); ctx.rotate(0.06); ctx.scale(backOut(kn), backOut(kn)); ctx.fillStyle = "#1e2230"; rr(-230, -90, 460, 180, 30); ctx.fill(); ctx.fillStyle = "#ffd23f"; ctx.font = `900 62px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("EL PARCE", 0, -24); ctx.fillStyle = "#fff"; ctx.font = `700 38px ${FONT}`; ctx.fillText("mensajero 📦", 0, 38); ctx.restore(); }
  tag(800, 620, "🌧️ ¡AGUACERO!", tk("aguacero", sc, lt, 0, 0.3), { size: 54, bg: "#e53935", col: "#fff" });
};
SH.p_paracaidas = (t, lt, sc) => { // de lado a 60: la bolsa se infla, lo frena, revienta y el agua entra por el cuello
  TOD = 0.4; const ki = easeOut(tk("inflo", sc, lt, -0.2, 0.9)), kr = tk("revento,", sc, lt, -0.05, 0.7), kc = easeInOut(tk("cuello.", sc, lt, -0.5, 0.6));
  const z = lerp(1, 2.3, kc), fx = lerp(540, 520, kc), fy = lerp(1100, 1030, kc);
  let HP = null;
  cam(z, fx, fy, () => { sideWorld(t); tormenta(1); rain(t, 1, 0.5); HP = parceMoto(lerp(600, 680, ki) - (kr > 0 ? 0 : Math.sin(t * 20) * 8 * ki), 1560, 0.95, t, { bolsa: kr > 0 ? 1 : ki, rota: kr, mood: kr > 0 ? (kc > 0.3 ? "frio" : "susto") : "susto", wet: 1, tilt: lerp(0, -0.22, ki) * (1 - kr) });
    if (kc > 0 && HP) { for (let i = 0; i < 9; i++) { const k = (t * 1.6 + i / 9) % 1, sx = HP[0] - 120 + i * 10, sy = HP[1] - 160 + k * 220; ctx.fillStyle = "rgba(120,190,255,0.95)"; ctx.beginPath(); ctx.ellipse(sx + k * 40, sy, 9, 18, -0.4, 0, Math.PI * 2); ctx.fill(); } } });
  ctx.save(); const kg = backOut(tk("sesenta,", sc, lt, -0.1, 0.4)); if (kg > 0 && kc < 0.5) gauge(870, 620, 120, 60, 120, kg, t, "km/h"); ctx.restore();
  tag(380, 700, "🪂 ¡PARACAÍDAS!", ki * (1 - kr), { size: 52, bg: "#ffd23f" });
  if (kr > 0 && kr < 1) { ctx.save(); ctx.translate(420, 820); const s = backOut(clamp(kr * 3)); ctx.scale(s, s); ctx.rotate(-0.1); ctx.fillStyle = "#fff"; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 110 : 190; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.fill(); ctx.fillStyle = "#e53935"; ctx.font = `900 92px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("PUM!", 0, 6); ctx.restore(); }
  tag(540, 760, "💧 Agua por el cuello", kc, { size: 50, bg: "#2f7fd6", col: "#fff" });
};
SH.p_entrega = (t, lt, sc) => { // llega empapado a la puerta; el cliente sale bravo
  ciudad(t, 0.75); tormenta(0.4); rain(t, 0.7, 0.2);
  ctx.fillStyle = "#6b4a32"; rr(560, 760, 420, 760, 12); ctx.fill(); ctx.fillStyle = "#3a2a1e"; rr(590, 790, 360, 730, 8); ctx.fill(); // puerta
  const kb = tk("bravisimo.", sc, lt, -0.6, 0.5), ko = tk("cliente", sc, lt, -0.3, 0.5);
  if (ko > 0) { ctx.save(); ctx.translate(770, 1520); ctx.scale(0.8, 0.8); ctx.globalAlpha = clamp(ko * 2); // cliente bravo en la puerta
    ctx.fillStyle = "#1a1420"; rr(-150, -620, 300, 560, 60); ctx.fill(); ctx.fillStyle = "#5b8c5a"; rr(-138, -608, 276, 540, 54); ctx.fill();
    circ(0, -760, 150, "#1a1420"); circ(0, -760, 138, "#c98a64"); ctx.fillStyle = "#2a1d17"; ctx.beginPath(); ctx.arc(0, -790, 140, Math.PI, Math.PI * 2); ctx.fill();
    [-50, 50].forEach((dx) => { circ(dx, -760, 22, "#fff"); circ(dx, -756, 11, "#1a1420"); ctx.save(); ctx.translate(dx, -805); ctx.rotate(dx > 0 ? -0.45 : 0.45); ctx.fillStyle = "#2a1d17"; rr(-34, -9, 68, 18, 8); ctx.fill(); ctx.restore(); });
    ctx.strokeStyle = "#1a1420"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-45, -680); ctx.quadraticCurveTo(0, -705, 45, -680); ctx.stroke();
    if (kb > 0) { ctx.fillStyle = `rgba(255,90,70,${0.35 * kb})`; circ(0, -760, 138, `rgba(255,90,70,${0.35 * kb})`); for (let i = 0; i < 3; i++) { const k = (t * 1.5 + i / 3) % 1; ctx.fillStyle = `rgba(240,240,240,${0.8 * (1 - k)})`; circ(-140 + i * 140, -930 - k * 120, 30 + k * 30, `rgba(240,240,240,${0.8 * (1 - k)})`); } }
    ctx.restore(); }
  // charco y Parce mojado temblando con la caja empapada
  ctx.fillStyle = "rgba(150,190,240,0.5)"; ctx.beginPath(); ctx.ellipse(330, 1850, 260 + Math.sin(t * 3) * 10, 46, 0, 0, Math.PI * 2); ctx.fill();
  parce(330, 1840, 0.9, t, { mood: "frio", wet: 1, armL: "sostiene", armR: "sostiene", cubo: true,
    objeto: (hL, hR) => { ctx.save(); ctx.translate((hL[0] + hR[0]) / 2, (hL[1] + hR[1]) / 2 + 10); ctx.rotate(0.05 + Math.sin(t * 40) * 0.02); ctx.fillStyle = "#1a1420"; rr(-150, -100, 300, 200, 14); ctx.fill(); ctx.fillStyle = "#a87b4f"; rr(-140, -90, 280, 180, 10); ctx.fill(); ctx.fillStyle = "#8a6038"; ctx.beginPath(); ctx.ellipse(-40, 20, 70, 40, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(70, -30, 50, 30, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `800 30px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("PEDIDO", 0, -40); for (let i = 0; i < 4; i++) { const k = (t * 2 + i / 4) % 1; circ(-100 + i * 66, 100 + k * 120, 9, `rgba(120,190,255,${1 - k})`); } ctx.restore(); } });
  tag(330, 520, "🥶 Empapado", tk("empapado,", sc, lt, -0.1, 0.3), { size: 50, bg: "#2f7fd6", col: "#fff" });
  tag(330, 630, "📦 Pedido mojado", tk("pedido", sc, lt, -0.1, 0.3), { size: 46, bg: "#fff" });
};
SH.p_aprendi = (t, lt, sc) => { // 1,7 s de video real del impermeable (se monta en posproducción en el marco) y luego el chequeo en el Parce
  const REAL = 1.7, kr = clamp(lt / 0.25), out = clamp((lt - REAL) / 0.3);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2f7fd6"); g.addColorStop(1, "#163b6e"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); rain(t, 0.5, 0.2);
  if (out < 1) { ctx.save(); ctx.globalAlpha = 1 - out; const s = backOut(kr); ctx.translate(540, 1080); ctx.scale(s, s); ctx.fillStyle = "#fff"; rr(-372, -572, 744, 1144, 40); ctx.fill(); ctx.fillStyle = "#000"; rr(-352, -552, 704, 1104, 28); ctx.fill();
    ctx.fillStyle = "#e53935"; rr(-150, -650, 300, 70, 35); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("● REAL", 0, -615); ctx.restore(); }
  if (out <= 0) return;
  ctx.save(); ctx.globalAlpha = out;
  parce(540, 1820, 0.95, t, { mood: "feliz", impermeable: true, armL: "abajo", armR: "abajo", look: [0, 0] });
  check(540 + 130, 1820 - 860 * 0.95, "Cuello", tk("cuello,", sc, lt, -0.1, 0.35), 1);
  check(540 - 225, 1820 - 380 * 0.95, "Puños", tk("punos", sc, lt, -0.1, 0.35), -1);
  check(540 + 225, 1820 - 380 * 0.95, null, tk("punos", sc, lt, -0.05, 0.35));
  check(540 - 90, 1820 - 70 * 0.95, "Tobillos", tk("tobillos.", sc, lt, -0.1, 0.35), -1);
  check(540 + 90, 1820 - 70 * 0.95, null, tk("tobillos.", sc, lt, -0.05, 0.35));
  tag(540, 560, "✅ Dos piezas", tk("dos", sc, lt, -0.1, 0.35), { size: 54, bg: "#ffd23f" });
  ctx.restore();
};
SH.p_seco = (t, lt, sc) => { // llega seco bajo la lluvia, feliz; pregunta y anuncia el capítulo 2
  TOD = 0.35; const kq = tk("Cual", sc, lt, -0.2, 0.5), k2 = tk("sigame,", sc, lt, -0.1, 0.45);
  cam(lerp(1.15, 1, easeOut(clamp(lt / 1.5))), 540, 1200, () => { sideWorld(t); tormenta(0.8); rain(t, 0.9, 0.35); const HP = parceMoto(560, 1560, 0.95, t, { suit: "#16181d", stripe: "#ff8a1f", mood: "feliz" });
    if (HP) for (let i = 0; i < 10; i++) { const k = (t * 2.2 + i / 10) % 1, a = -Math.PI / 2 + (rnd(i) - 0.5) * 2.4; circ(HP[0] - 60 + rnd(i + 2) * 120 + Math.cos(a) * k * 90, HP[1] - 60 + Math.sin(a) * k * 90 + k * k * 60, 7, `rgba(190,225,255,${1 - k})`); } });
  tag(540, 720, "☀️ Llego SECO", tk("seco.", sc, lt, -0.15, 0.35) * (1 - kq), { size: 58, bg: "#2fbf71", col: "#fff" });
  if (kq > 0 && k2 <= 0) { ["El de la autopista 🌧️", "Yo en el páramo 🥶", "Me cogió en Chía 😂"].forEach((s, i) => { const k = clamp((lt - tt("Cual", sc, 0) - i * 0.35) / 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540 + (i % 2 ? 60 : -60), 640 + i * 150); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "#fff"; rr(-300, -54, 600, 108, 54); ctx.fill(); circ(-240, 0, 34, ["#e53935", "#2f7fd6", "#2fbf71"][i]); ctx.fillStyle = "#1e2230"; ctx.font = `700 38px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(s, -190, 0); ctx.restore(); }); }
  if (k2 > 0) { ctx.fillStyle = `rgba(20,24,34,${0.85 * k2})`; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(540, 900); ctx.scale(backOut(k2), backOut(k2)); ctx.fillStyle = "#ffd23f"; rr(-400, -230, 800, 460, 44); ctx.fill();
    ctx.fillStyle = "#1e2230"; ctx.font = `900 62px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("EL PARCE", 0, -130); ctx.fillStyle = "#e53935"; ctx.font = `900 110px ${FONT}`; ctx.fillText("CAP. 2", 0, -10); ctx.fillStyle = "#1e2230"; ctx.font = `800 46px ${FONT}`; ctx.fillText("está peor 👀  ¡Sígame!", 0, 120); ctx.restore();
    parce(540, 1900, 0.55, t, { mood: "guino", armR: "saludo", impermeable: true }); }
};
})();
