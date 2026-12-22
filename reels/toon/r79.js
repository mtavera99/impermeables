// Reel 79 — "¿Llevas el celular en el manubrio?" Clásico sin muñeco. VENDE el V10 2X ($99.900, envío NO incluido).
// Mundo propio: EL CELULAR con cara, montado en el manubrio, y el viaje adentro de su lente (piezas que flotan).
// Cierre: el celular gigante tiritando en el manubrio, con los dientes castañeteando.
(() => {
let PORTADA = false; // true solo en el instante exacto de la portada (el motor pone su propia tarjeta de título)
const sinTitulo = (n, at) => { const f = SH[n]; SH[n] = (t, lt, sc) => { PORTADA = Math.abs(lt - (sc.e - sc.s) * at) < 1e-6; try { f(t, lt, sc); } finally { PORTADA = false; } }; };
// ── ayudas de dibujo (contorno grueso, degradados, caras) ──
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420", TAU = Math.PI * 2;
const lg = (x0, y0, x1, y1, ...c) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); c.forEach((k, i) => g.addColorStop(i / (c.length - 1), k)); return g; };
const rg = (x, y, r, ...c) => { const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.05, x, y, r); c.forEach((k, i) => g.addColorStop(i / (c.length - 1), k)); return g; };
const P = (fn, fill, lw = 8, col = OUT) => { ctx.beginPath(); fn(ctx); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); } };
const box = (x, y, w, h, r, fill, lw = 8, col = OUT) => { rr(x, y, w, h, Math.min(r, w / 2, h / 2)); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = "round"; ctx.stroke(); } };
const disc = (x, y, r, fill, lw = 8, col = OUT) => P((c) => c.arc(x, y, Math.max(0, r), 0, TAU), fill, lw, col);
const elip = (x, y, rx, ry, fill, lw = 0, rot = 0) => P((c) => c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU), fill, lw);
const poly = (pts, fill, lw = 8, col = OUT) => P((c) => { pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); }, fill, lw, col);
const trazo = (fn, w, col) => P(fn, null, w, col);
const tuboP = (fn, w, col, lw = 7) => { trazo(fn, w + lw * 2, OUT); trazo(fn, w, col); };
const tubo = (pts, w, col, lw = 7) => tuboP((c) => pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))), w, col, lw);
const en = (x, y, s, rot, fn) => { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
const alfa = (a, fn) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(a); fn(); ctx.restore(); };
// texto con borde (sin tarjeta): el estilo de letrero de estos Reels
const letra = (s, x, y, size, col = "#fff", o = {}) => { ctx.save(); ctx.translate(x, y); if (PORTADA) { const m = ctx.getTransform(), yy = m.f * H / ctx.canvas.height; if (yy > 330 && yy < 670 && size > 50) { ctx.restore(); return; } } if (o.rot) ctx.rotate(o.rot); if (o.k !== undefined) { if (o.k <= 0) { ctx.restore(); return; } const z = backOut(o.k); ctx.scale(z, z); }
  ctx.font = `900 ${size}px ${FONT}`; ctx.textAlign = o.align || "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round"; if (o.borde !== 0) { ctx.strokeStyle = o.bcol || OUT; ctx.lineWidth = o.borde || size * 0.24; ctx.strokeText(s, 0, 0); } ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
const parp = (t, seed = 0) => ((t + seed) % 3.1) < 0.11;
// cara de caricatura centrada en (x, y), r = medio ancho. mood: feliz susto bravo triste muerto picaro dormido esfuerzo
function cara(x, y, r, t, mood = "feliz", o = {}) { const lk = o.look || [0, 0], e = r * 0.3, ex = r * 0.44, ey = -r * 0.12, ink = o.ink || OUT; ctx.save(); ctx.translate(x, y);
  [-1, 1].forEach((d) => { const px = d * ex;
    if (mood === "muerto") { trazo((c) => { c.moveTo(px - e * 0.6, ey - e * 0.6); c.lineTo(px + e * 0.6, ey + e * 0.6); c.moveTo(px + e * 0.6, ey - e * 0.6); c.lineTo(px - e * 0.6, ey + e * 0.6); }, r * 0.11, ink); return; }
    if (mood === "dormido" || (parp(t, o.seed || 0) && mood !== "esfuerzo" && mood !== "susto")) { trazo((c) => c.arc(px, ey - e * 0.2, e * 0.7, 0.3, Math.PI - 0.3), r * 0.1, ink); return; }
    if (mood === "esfuerzo") { trazo((c) => { c.moveTo(px + d * e * 0.7, ey - e * 0.6); c.lineTo(px - d * e * 0.5, ey); c.lineTo(px + d * e * 0.7, ey + e * 0.6); }, r * 0.11, ink); return; }
    const ry = mood === "susto" ? e * 1.35 : e * 1.1; elip(px, ey, e, ry, "#fff", r * 0.05); const pr = mood === "susto" ? e * 0.34 : e * 0.52; circ(px + lk[0] * e * 0.4, ey + lk[1] * e * 0.4, pr, OUT); circ(px + lk[0] * e * 0.4 - pr * 0.35, ey + lk[1] * e * 0.4 - pr * 0.4, pr * 0.34, "#fff");
    if (mood === "picaro") { ctx.save(); ctx.beginPath(); ctx.ellipse(px, ey, e * 1.06, ry * 1.06, 0, 0, TAU); ctx.clip(); ctx.fillStyle = o.piel || "#333"; ctx.fillRect(px - e * 1.2, ey - ry * 1.2, e * 2.4, ry * 1.1); ctx.restore(); trazo((c) => { c.moveTo(px - e, ey - ry * 0.1); c.lineTo(px + e, ey - ry * 0.1); }, r * 0.05, OUT); } });
  const ca = { bravo: -0.42, susto: 0.35, triste: 0.42, esfuerzo: -0.35, picaro: -0.18 }[mood]; if (ca !== undefined) [-1, 1].forEach((d) => en(d * ex, ey - e * (mood === "susto" ? 1.95 : 1.55), 1, d * ca, () => { box(-e * 0.95, -r * 0.05, e * 1.9, r * 0.1, r * 0.05, ink, 0); }));
  const my = r * 0.42, mw = r * 0.4;
  if (mood === "feliz") P((c) => { c.moveTo(-mw, my - r * 0.06); c.quadraticCurveTo(0, my + r * 0.06, mw, my - r * 0.06); c.quadraticCurveTo(mw * 0.7, my + r * 0.38, 0, my + r * 0.38); c.quadraticCurveTo(-mw * 0.7, my + r * 0.38, -mw, my - r * 0.06); }, "#7a2230", r * 0.06, ink);
  else if (mood === "susto") { const h = r * (0.22 + 0.05 * Math.sin(t * 30)); elip(0, my + r * 0.12, r * 0.2, h, "#7a2230", r * 0.06); }
  else if (mood === "esfuerzo") { box(-mw, my - r * 0.06, mw * 2, r * 0.28, r * 0.08, "#fff", r * 0.06, ink); for (let i = 1; i < 5; i++) seg([-mw + i * mw * 0.4, my - r * 0.03], [-mw + i * mw * 0.4, my + r * 0.19], r * 0.03, ink); }
  else if (mood === "picaro") trazo((c) => { c.moveTo(-mw * 0.8, my + r * 0.08); c.quadraticCurveTo(mw * 0.3, my + r * 0.3, mw, my - r * 0.08); }, r * 0.09, ink);
  else if (mood === "dormido") elip(0, my + r * 0.08, r * 0.1, r * 0.08, "#7a2230", r * 0.05);
  else trazo((c) => { c.moveTo(-mw * 0.8, my + r * 0.2); c.quadraticCurveTo(0, my - r * 0.12, mw * 0.8, my + r * 0.2); }, r * 0.09, ink);
  if (mood === "triste") { const u = (t * 0.8) % 1; alfa(1 - u * 0.6, () => P((c) => { const gx = ex + e * 0.7, gy = ey + e * 1.2 + u * r * 0.5; c.moveTo(gx, gy - r * 0.13); c.quadraticCurveTo(gx + r * 0.12, gy + r * 0.04, gx, gy + r * 0.08); c.quadraticCurveTo(gx - r * 0.12, gy + r * 0.04, gx, gy - r * 0.13); }, "#7cc8ff", r * 0.03)); }
  ctx.restore(); }
const rayo = (x, y, s, rot = 0, col = "#ffd23f", lw = 8) => en(x, y, s, rot, () => poly([[14, -100], [-52, 14], [-8, 14], [-24, 100], [54, -22], [8, -22], [44, -100]], col, lw));
const nube = (x, y, s, col = "#fff") => en(x, y, s, 0, () => { [[-70, 10, 50], [0, -20, 70], [75, 8, 52], [0, 20, 60]].forEach(([dx, dy, r]) => circ(dx, dy, r, col)); });
const sacude = (lt, t0, dur, amp, fn) => { const k = (lt - t0) / dur; ctx.save(); if (k > 0 && k < 1) { const q = amp * (1 - k), z = 1 + 2.3 * q / W; ctx.translate(W / 2 + Math.sin(lt * 90) * q, H / 2 + Math.cos(lt * 77) * q * 0.9); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); } fn(); ctx.restore(); };
// moto de lado con contorno (mira a la derecha). Origen: piso, entre las llantas.
function rueda(x, y, r, ang, o = {}) { disc(x, y, r, rg(x, y, r, "#4a4e5a", "#22242c"), 8); trazo((c) => c.arc(x, y, r * 0.86, 0, TAU), 3, "#5a5f6c"); disc(x, y, r * 0.66, "#14161c", 6);
  for (let i = 0; i < 5; i++) { const a = ang + i * TAU / 5; ctx.save(); ctx.translate(x, y); ctx.rotate(a); P((c) => { c.moveTo(r * 0.1, -r * 0.1); c.lineTo(r * 0.62, -r * 0.05); c.lineTo(r * 0.62, r * 0.05); c.lineTo(r * 0.1, r * 0.1); }, o.rin || "#d7dbe2", 4); ctx.restore(); }
  trazo((c) => c.arc(x, y, r * 0.64, 0, TAU), 5, o.rin || "#d7dbe2"); disc(x, y, r * 0.36, "rgba(200,205,214,0.55)", 4); for (let i = 0; i < 8; i++) { const a = ang + i * TAU / 8; circ(x + Math.cos(a) * r * 0.27, y + Math.sin(a) * r * 0.27, r * 0.035, "#2b2f38"); } disc(x, y, r * 0.13, "#8f96a3", 5); }
function moto(x, gy, s, o = {}) { const c1 = o.col || "#e53935", c2 = o.dark || "#a3161b", ang = o.ang || 0, bob = o.bob || 0, h = {}; ctx.save(); ctx.translate(x, gy); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s);
  if (o.sombra !== false) elip(5, 4, 330, 20, "rgba(0,0,0,0.3)");
  const R = o.r2 || 104; o.sinTrasera || rueda(-200, -R, R, ang, o); rueda(208, -104, 104, ang, o);
  ctx.translate(0, bob);
  tubo([[208, -104 - bob], [150, -345]], 22, "#c9ced6"); tubo([[176, -236], [150, -345]], 30, "#3a3f4a"); // barra
  P((c) => { c.arc(208, -104, 128, -2.75, -0.62); c.arc(208, -104, 112, -0.62, -2.75, true); c.closePath(); }, c1, 7); // guardabarros
  tubo([[-200, -104 - bob], [-30, -150]], 26, lg(0, -160, 0, -90, "#8f96a3", "#4a4f5c")); trazo((c) => { c.moveTo(-200, -128 - bob); c.lineTo(-40, -172); }, 5, "#14161c"); // basculante y cadena
  disc(-200, -104 - bob, 16, "#c9ced6", 5);
  for (let i = 0; i < 6; i++) { const k = i / 5; tubo([[-128 + k * 26, -262 + k * 112], [-98 + k * 26, -254 + k * 112]], 8, "#ffd23f", 4); } // amortiguador
  tubo([[138, -330], [72, -118], [-40, -112], [-78, -268]], 18, "#2b2f38", 6); // chasis
  P((c) => { c.moveTo(-62, -210); c.lineTo(40, -222); c.quadraticCurveTo(92, -170, 74, -112); c.quadraticCurveTo(20, -78, -46, -92); c.quadraticCurveTo(-84, -140, -62, -210); }, lg(0, -220, 0, -80, "#aab0bc", "#5a606c"), 7); // cárter
  en(52, -222, 1, 0.35, () => { for (let i = 0; i < 5; i++) box(-42, -78 + i * 18, 84, 11, 5, i % 2 ? "#7c8390" : "#9aa1ae", 4); }); // cilindro con aletas
  disc(-4, -150, 40, "#7c8390", 6); trazo((c) => c.arc(-4, -150, 24, 0, TAU), 5, "#c9ced6");
  tuboP((c) => { c.moveTo(96, -196); c.bezierCurveTo(140, -90, 60, -62, -60, -78); }, 18, "#b98a4a", 6); // exosto
  en(-70, -84, 1, 0.16, () => { box(-232, -28, 236, 52, 24, lg(0, -28, 0, 24, "#e6e9ef", "#6f7683"), 7); box(-240, -20, 26, 36, 8, "#14161c", 5); box(-150, -14, 90, 10, 5, "rgba(255,255,255,0.55)", 0); });
  P((c) => { c.moveTo(-60, -258); c.lineTo(-250, -306); c.lineTo(-318, -330); c.lineTo(-296, -278); c.lineTo(-196, -238); c.lineTo(-70, -222); c.closePath(); }, lg(0, -320, 0, -230, c1, c2), 7); // cola
  box(-322, -326, 34, 30, 8, o.luz ? "#ff4b4b" : "#8a1f24", 5); if (o.luz) glow(-318, -310, 110 * (o.luzK || 1), "rgba(255,60,60,0.7)");
  P((c) => { c.moveTo(-250, -318); c.quadraticCurveTo(-170, -316, -120, -288); c.quadraticCurveTo(-90, -276, -46, -286); c.lineTo(-52, -256); c.lineTo(-150, -262); c.lineTo(-256, -296); c.closePath(); }, "#23262d", 7); // sillín
  P((c) => { c.moveTo(-58, -258); c.bezierCurveTo(-44, -350, 70, -372, 138, -336); c.lineTo(118, -262); c.quadraticCurveTo(40, -232, -58, -258); }, lg(0, -365, 0, -240, c1, c1, c2), 7); // tanque
  P((c) => { c.moveTo(-20, -304); c.quadraticCurveTo(20, -344, 92, -336); }, null, 12, "rgba(255,255,255,0.5)");
  tubo([[150, -345], [112, -398], [86, -396]], 14, "#4a4f5c", 6); tubo([[100, -398], [70, -394]], 22, "#14161c", 5); // manubrio
  tubo([[118, -396], [128, -452]], 6, "#4a4f5c", 4); elip(126, -466, 30, 19, "#9fc4e0", 6, -0.15); // espejo
  P((c) => { c.arc(178, -322, 38, -Math.PI / 2, Math.PI / 2); c.quadraticCurveTo(138, -300, 140, -324); c.quadraticCurveTo(144, -356, 178, -360); }, "#2b2f38", 7); elip(202, -322, 13, 30, o.luz ? "#fff6c4" : "#dfe5ee", 5);
  if (o.luz) glow(212, -322, 170 * (o.luzK || 1), "rgba(255,240,170,0.75)");
  if (o.piloto) piloto(o); o.extra && o.extra(); ctx.restore(); }
function piloto(o = {}) { const J = o.chaqueta || "#2a3350", Jl = o.chaquetaL || "#3c4870", Pn = o.pant || "#1f2330", lean = o.agacha || 0; const sh = [lerp(-20, 40, lean), lerp(-520, -470, lean)], hd = [lerp(12, 100, lean), lerp(-622, -560, lean)];
  tubo([[-104, -316], [38, -282], [2, -140]], 50, Pn); box(-24, -158, 88, 36, 16, "#14161c", 6); // pierna y bota
  tubo([[-108, -330], sh], 88, J); trazo((c) => { c.moveTo(-124, -370); c.lineTo(sh[0] - 28, sh[1] + 20); }, 12, Jl); // torso
  const el = [lerp(66, 90, lean), lerp(-420, -400, lean)]; tubo([[sh[0] + 6, sh[1] + 12], el, [90, -402]], 38, J); disc(88, -400, 23, "#14161c", 6); // brazo y guante
  const [hx, hy] = hd; en(hx, hy, 1, (o.cabeza || 0) + lean * 0.1, () => { disc(0, 0, 76, rg(0, 0, 76, o.casco2 || "#ffffff", o.casco || "#ffd23f"), 8); P((c) => { c.moveTo(10, 60); c.quadraticCurveTo(80, 66, 82, 24); c.lineTo(66, -4); c.lineTo(10, 14); c.closePath(); }, o.casco || "#ffd23f", 7);
    P((c) => { c.moveTo(6, -30); c.quadraticCurveTo(64, -40, 76, -8); c.quadraticCurveTo(82, 16, 62, 22); c.lineTo(8, 20); c.closePath(); }, "#232a38", 7); trazo((c) => { c.moveTo(26, -18); c.lineTo(56, -14); }, 8, "rgba(255,255,255,0.6)"); trazo((c) => c.arc(-6, -4, 56, -2.6, -1.5), 9, "rgba(255,255,255,0.65)"); }); }
const PAR = "img_ads/v10_par.jpg"; load(PAR); // foto real del par
const redondo = (x, y, w, h, r, fn) => { ctx.save(); rr(x, y, w, h, r); ctx.clip(); fn(); ctx.restore(); };
function mapa(x, y, w, h, t, a = 1) { redondo(x, y, w, h, 30, () => { ctx.fillStyle = "#dff0d8"; ctx.fillRect(x, y, w, h); const o = (t * 60) % 160; ctx.strokeStyle = "#fff"; ctx.lineWidth = 26; for (let i = -1; i < 7; i++) { ctx.beginPath(); ctx.moveTo(x, y + i * 160 + o); ctx.lineTo(x + w, y + i * 160 + o - 60); ctx.stroke(); } [0.22, 0.8].forEach((k) => { ctx.beginPath(); ctx.moveTo(x + w * k, y); ctx.lineTo(x + w * k, y + h); ctx.stroke(); });
  ctx.fillStyle = "#a9d8f5"; ctx.fillRect(x + w * 0.86, y, w * 0.14, h); trazo((c) => { c.moveTo(x + w * 0.22, y + h); c.lineTo(x + w * 0.22, y + h * 0.45); c.lineTo(x + w * 0.8, y + h * 0.38); c.lineTo(x + w * 0.8, y); }, 18, "#2f7fd6"); }); }
// celular de frente con cara; o.atras dibuja la espalda con las cámaras
function cel(x, y, s, t, o = {}) { en(x, y, Array.isArray(s) ? s : s, o.rot || 0, () => {
  if (o.brazos) [-1, 1].forEach((d) => { const w = Math.sin(t * 40 + d) * 8; tubo([[d * 150, 40], [d * 220, 10 + w], [d * 190, -80 + w]], 20, "#3a3f4a", 7); disc(d * 190, -86 + w, 24, "#fff", 7); });
  box(-162, -300, 324, 600, 56, lg(-162, 0, 162, 0, "#4a5066", "#23262f"), 10); box(164, -150, 12, 90, 6, "#5a606c", 4);
  if (o.atras) { box(-146, -284, 292, 568, 44, lg(-146, -284, 146, 284, "#7fd1ff", "#2f6fd6"), 0); box(-130, -268, 200, 206, 50, lg(-130, -268, 70, -62, "#5aa5ea", "#2456ad"), 8);
    [[-80, -214], [18, -164], [-80, -112]].forEach(([cx, cy], i) => { disc(cx, cy, 42, "#14161c", 7); disc(cx, cy, 29, rg(cx, cy, 29, "#3b4c7a", "#0c1020"), 4); if (o.mareo) trazo((c) => { for (let j = 0; j < 26; j++) { const a = j * 0.5 + t * 8 + i, r = j * 0.95; c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } }, 5, "#fff"); else { circ(cx + 6, cy + 4, 12, "#9fd0ff"); circ(cx - 8, cy - 8, 6, "#fff"); } }); circ(18, -226, 11, "#fff6c4");
    if (o.mareo) { trazo((c) => { c.moveTo(-60, 100); c.quadraticCurveTo(-30, 70, 0, 100); c.quadraticCurveTo(30, 130, 60, 100); }, 13, OUT); } }
  else { box(-146, -284, 292, 568, 44, "#101624", 0); if (o.pantalla) o.pantalla(); else mapa(-146, -284, 292, 568, t); box(-46, -272, 92, 24, 12, "#101624", 0); if (o.velo !== false) box(-122, -140, 244, 260, 60, "rgba(255,255,255,0.82)", 7); cara(0, 0, 112, t, o.mood || "susto", { look: o.look }); }
  trazo((c) => { c.moveTo(-128, 220); c.lineTo(-128, 40); }, 9, "rgba(255,255,255,0.35)"); }); }
// puesto de mando visto por el motero: vía, tablero y manubrio
function mando(t, vib) { ctx.fillStyle = lg(0, 0, 0, 1000, "#3ba7e8", "#ffe7c2"); ctx.fillRect(0, 0, W, H); disc(230, 640, 70, "#ffe066", 0); glow(230, 640, 240, "rgba(255,235,150,0.7)");
  P((c) => { c.moveTo(0, 1010); for (let x = 0; x <= W; x += 30) c.lineTo(x, 960 - 150 * Math.abs(Math.sin(x * 0.0042 + 0.6))); c.lineTo(W, 1010); }, "#6fbf86", 7); ctx.fillStyle = "#8ed08f"; ctx.fillRect(0, 1000, W, H);
  poly([[500, 1000], [580, 1000], [1240, H], [-160, H]], lg(0, 1000, 0, H, "#6b7180", "#3a3e4a"), 8); for (let i = 0; i < 6; i++) { const z = (i / 6 + t * 1.1) % 1, q = z * z, y = 1000 + q * 920, w = 4 + q * 40; poly([[540 - w, y], [540 + w, y], [540 + w * 1.25, y + 20 + q * 130], [540 - w * 1.25, y + 20 + q * 130]], "#ffd23f", 0); }
  for (let i = 0; i < 8; i++) { const z = (i / 8 + t * 1.1) % 1, q = z * z, d = i % 2 ? 1 : -1, x = 540 + d * (70 + q * 900), y = 1000 + q * 700; en(x, y, 0.15 + q * 1.2, 0, () => { box(-14, -170, 28, 170, 8, "#fff", 8); box(-14, -140, 28, 40, 4, "#e53935", 0); }); }
  ctx.save(); ctx.translate(vib, vib * 0.7); // manubrio
  tuboP((c) => { c.moveTo(-40, 1530); c.lineTo(180, 1500); c.quadraticCurveTo(330, 1480, 400, 1580); c.lineTo(680, 1580); c.quadraticCurveTo(750, 1480, 900, 1500); c.lineTo(1120, 1530); }, 46, lg(0, 1480, 0, 1600, "#d7dbe2", "#7c8390"), 9);
  [[-1, 130], [1, 950]].forEach(([d, x]) => { en(x, 1510, 1, d * 0.12, () => { box(-190, -48, 330, 96, 44, "#23262d", 10); for (let i = 0; i < 7; i++) seg([-150 + i * 40, -30], [-150 + i * 40, 30], 7, "#4a4f5c"); // puño y guante
    tuboP((c) => { c.moveTo(-20 - d * 10, 260); c.lineTo(-10, 90); }, 130, "#2f5fc4", 10); box(-92, -74, 176, 160, 54, "#3a3f4a", 10); for (let i = 0; i < 4; i++) box(-86 + i * 42, -92, 40, 92, 20, "#565c6b", 8); }); });
  disc(540, 1690, 190, "#23262d", 11); disc(540, 1690, 158, "#f6f7fb", 6); for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.8 + i / 10 * Math.PI * 1.4; seg([540 + Math.cos(a) * 118, 1690 + Math.sin(a) * 118], [540 + Math.cos(a) * 142, 1690 + Math.sin(a) * 142], 9, i > 7 ? "#e53935" : OUT); } const an = Math.PI * 1.5 + Math.sin(t * 3) * 0.12; seg([540, 1690], [540 + Math.cos(an) * 116, 1690 + Math.sin(an) * 116], 12, "#e53935"); disc(540, 1690, 20, OUT, 0);
  ctx.restore(); }
function soporte(x, y) { box(x - 30, y + 150, 60, 230, 18, "#5a606c", 9); box(x - 74, y + 330, 148, 66, 24, "#23262d", 10); }
function pinzas(x, y) { [-1, 1].forEach((d) => box(x + d * 178 - 26, y + 20, 52, 150, 16, "#23262d", 9)); }

// 1 · gancho: el celular con cara tiembla en el manubrio; se voltea y las cámaras quedan mareadas
SH.r79_gancho = (t, lt, sc) => {
  const vib = Math.sin(t * 75) * 7, kd = tk("dañando", sc, lt, -0.2, 0.4), fl = Math.cos(easeInOut(kd) * Math.PI), z = lerp(1.05, 1.16, easeInOut(clamp(lt / 3))); sacude(lt, 0.05, 0.4, 16, () => cam(z, 540, 1180, () => { mando(t, vib * 0.5); soporte(540 + vib * 0.5, 1140);
    alfa(0.25, () => cel(540 - vib * 4, 1060, [1.05 * fl, 1.05], t, { atras: fl < 0, mareo: true })); cel(540 + vib, 1060 + Math.cos(t * 63) * 6, [1.05 * (Math.abs(fl) < 0.04 ? 0.04 : Math.abs(fl)), 1.05], t, { atras: fl < 0, mareo: true, mood: "susto", rot: Math.sin(t * 58) * 0.02 }); pinzas(540 + vib, 1060);
    for (let i = 0; i < 3; i++) [-1, 1].forEach((d) => trazo((c) => c.arc(540, 1060, 270 + i * 52 + Math.sin(t * 40) * 6, d > 0 ? -0.4 : Math.PI - 0.4, d > 0 ? 0.4 : Math.PI + 0.4), 12, `rgba(255,255,255,${0.85 - i * 0.25})`)); }));
  if (kd < 0.4) { letra("¿CELULAR EN EL", 540, 448, 76, "#fff", { rot: -0.03 }); letra("MANUBRIO?", 540, 550, 112, "#ffd23f", { rot: -0.03 }); } else letra("¡ADIÓS CÁMARA!", 540, 510, 96, "#ff6b5e", { k: tk("cámara.", sc, lt, -0.3, 0.35), rot: -0.04 });
};
// 2 · lo advirtió Apple: una manzana con megáfono
SH.r79_aviso = (t, lt, sc) => {
  const ka = tk("advirtió", sc, lt, -0.15, 0.4); ctx.fillStyle = lg(0, 0, 0, H, "#ffe39a", "#ffb547"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 16; i++) { ctx.save(); ctx.translate(400, 1150); ctx.rotate(i * TAU / 16 + t * 0.2); ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1700, -160); ctx.lineTo(1700, 160); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = "#c9782a"; ctx.fillRect(0, 1560, W, H); trazo((c) => { c.moveTo(0, 1560); c.lineTo(W, 1560); }, 10, OUT);
  en(380, lerp(2300, 1210, easeOut(clamp(lt / 0.4))) - Math.abs(Math.sin(t * 7)) * 14, 1, Math.sin(t * 7) * 0.03, () => { elip(0, 358, 260, 28, "rgba(0,0,0,0.25)"); [-1, 1].forEach((d) => { tubo([[d * 90, 240], [d * 96, 340]], 30, "#8a2a20", 8); elip(d * 116, 346, 56, 28, "#fff", 8); });
    tubo([[0, -250], [26, -350]], 24, "#7a4a24", 8); P((c) => { c.moveTo(30, -300); c.quadraticCurveTo(110, -400, 200, -340); c.quadraticCurveTo(140, -260, 30, -300); }, "#5fbf5a", 9);
    P((c) => { c.moveTo(0, -240); c.bezierCurveTo(150, -340, 330, -210, 290, 20); c.bezierCurveTo(260, 200, 130, 310, 0, 270); c.bezierCurveTo(-130, 310, -260, 200, -290, 20); c.bezierCurveTo(-330, -210, -150, -340, 0, -240); }, rg(-20, 0, 330, "#ff8a7a", "#e5383b", "#a3161b"), 12); trazo((c) => { c.moveTo(-216, -120); c.quadraticCurveTo(-200, -190, -130, -206); }, 22, "rgba(255,255,255,0.6)");
    cara(-20, 10, 190, t, "bravo", { look: [0.7, 0] }); [-1, 1].forEach((d) => trazo((c) => c.arc(-20 + d * 84, -13, 74, 0, TAU), 10, OUT)); trazo((c) => { c.moveTo(-30, -20); c.lineTo(-10, -20); }, 10, OUT);
    tubo([[270, 60], [340, 90], [352, 10]], 28, "#a3161b", 8); en(400, -40, 1 + 0.05 * Math.sin(t * 30), -0.12, () => { P((c) => { c.moveTo(-70, -34); c.lineTo(150, -120); c.lineTo(150, 120); c.lineTo(-70, 34); c.closePath(); }, lg(0, -120, 0, 120, "#fff", "#cfd4dc"), 10); elip(152, 0, 34, 120, "#e53935", 10); box(-104, -34, 44, 68, 12, "#e53935", 8); }); disc(356, 6, 34, "#fff", 8); });
  for (let i = 0; i < 3; i++) { const u = (t * 1.5 + i / 3) % 1; alfa(1 - u, () => trazo((c) => c.arc(880, 1150, 60 + u * 190, -0.7, 0.5), 14, "#fff")); }
  letra("NO LO DIGO YO…", 540, 500, 80, "#fff", { k: clamp(lt / 0.3), rot: -0.02 }); letra("LO ADVIRTIÓ APPLE", 540, 640, 82, "#e53935", { k: ka, bcol: "#fff", borde: 22, rot: -0.03 });
};
// corte del lente: tubo, vidrio con cara que flota entre resortes, y el sensor
function lente(t, o = {}) { const g = o.golpe || 0; ctx.save(); ctx.translate(g * 26, 0);
  box(120, 700, 840, 120, 30, lg(0, 700, 0, 820, "#6b7388", "#2b3040"), 11); box(120, 1360, 840, 120, 30, lg(0, 1360, 0, 1480, "#6b7388", "#2b3040"), 11); box(880, 800, 80, 580, 14, "#2b3040", 11); box(846, 880, 46, 420, 8, lg(0, 880, 0, 1300, "#ff8ad0", "#7a5cff", "#3ad0ff"), 8);
  P((c) => { c.moveTo(150, 818); c.quadraticCurveTo(70, 1090, 150, 1362); c.quadraticCurveTo(232, 1090, 150, 818); }, lg(90, 0, 220, 0, "rgba(220,245,255,0.95)", "rgba(120,190,240,0.75)"), 9); // vidrio de afuera
  const fx = (o.dx || 0), fy = (o.dy || 0); [[-1, 822], [1, 1358]].forEach(([d, y]) => [420, 640].forEach((x) => { const y2 = 1090 + fy + d * 178; P((c) => { c.moveTo(x, y); for (let i = 1; i <= 8; i++) c.lineTo(x + (i % 2 ? 22 : -22) + fx * i / 8, lerp(y, y2, i / 8)); }, null, 17, OUT); P((c) => { c.moveTo(x, y); for (let i = 1; i <= 8; i++) c.lineTo(x + (i % 2 ? 22 : -22) + fx * i / 8, lerp(y, y2, i / 8)); }, null, 8, "#ffd23f"); }));
  ctx.restore(); en(530 + fx + g * 10, 1090 + fy, 1, o.rot || 0, () => { box(-170, -180, 340, 360, 40, lg(0, -180, 0, 180, "#414a63", "#242a3a"), 10); elip(0, 0, 146, 160, rg(0, 0, 165, "#f3fdff", "#9bdcff", "#4aa3e0"), 9); trazo((c) => c.ellipse(0, 0, 122, 136, 0, -2.7, -1.7), 14, "rgba(255,255,255,0.9)"); cara(0, 6, 108, t, o.mood || "feliz", { look: o.look }); });
}
function rayosLuz(t, y1) { for (let i = 0; i < 3; i++) { const y = 960 + i * 130; trazo((c) => { c.moveTo(-20, y); c.lineTo(150, y); c.lineTo(530, 1090 + (y - 1090) * 0.7); c.lineTo(846, 1090 + y1 + (1090 - y) * 0.5); }, 14, "rgba(255,240,140,0.55)"); } }
// 3 · adentro del lente: las piezas flotan tranquilas
SH.r79_adentro = (t, lt, sc) => {
  const kf = tk("flotan", sc, lt, -0.2, 0.4), kfo = tk("foto", sc, lt, -0.2, 0.4), z = lerp(0.3, 1, easeOut(clamp(lt / 0.55))); ctx.fillStyle = lg(0, 0, 0, H, "#1a1450", "#3a1f7a"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { const u = (rnd(i) + t * 0.05) % 1; circ(rnd(i + 5) * W, H - u * H, 8 + rnd(i) * 26, "rgba(160,200,255,0.10)"); }
  cam(z, 540, 1090, () => { rayosLuz(t, 0); lente(t, { dx: Math.sin(t * 1.7) * 12, dy: Math.sin(t * 2.3) * 26, rot: Math.sin(t * 1.4) * 0.04, mood: kf > 0 ? "feliz" : "feliz", look: [Math.sin(t), 0] }); });
  letra("PIEZAS DIMINUTAS", 540, 500, 86, "#fff", { k: tk("piezas", sc, lt, -0.15, 0.35), rot: -0.02 }); letra("que FLOTAN", 540, 610, 86, "#7fe0ff", { k: kf, rot: -0.02 });
  if (kfo > 0) en(540, 1630, backOut(kfo), -0.04, () => { box(-210, -115, 420, 230, 16, "#fff", 9); redondo(-192, -98, 384, 170, 6, () => { ctx.fillStyle = lg(0, -98, 0, 72, "#4cc3ff", "#d6f6ff"); ctx.fillRect(-192, -98, 384, 170); P((c) => { c.moveTo(-192, 80); c.lineTo(-70, -50); c.lineTo(20, 40); c.lineTo(90, -20); c.lineTo(200, 80); }, "#5fbf7a", 6); }); en(20, 72, 0.22, 0, () => moto(0, 0, 1, { sombra: false })); letra("NÍTIDA ✓", 0, 96, 34, "#1f9d55", { borde: 0 }); });
};
// 4 · la vibración: el motor con guantes de boxeo golpea el lente
SH.r79_golpes = (t, lt, sc) => {
  const kg = tk("golpea", sc, lt, -0.35, 0.3), f = kg > 0 ? 5.5 : 2.5, ph = (lt * f) % 1, lado = Math.floor(lt * f) % 2, hit = ph < 0.35 ? easeOut(ph / 0.35) : 1 - easeInOut((ph - 0.35) / 0.65), imp = ph > 0.25 && ph < 0.6 ? 1 : 0;
  ctx.fillStyle = lg(0, 0, 0, H, "#5a1230", "#2a0a1c"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { ctx.save(); ctx.translate(530, 1000); ctx.rotate(i * TAU / 12 + 0.2); ctx.fillStyle = "rgba(255,120,90,0.10)"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1700, -190); ctx.lineTo(1700, 190); ctx.fill(); ctx.restore(); }
  const sx = Math.sin(t * 80) * 10 * (0.4 + imp), sy = Math.cos(t * 71) * 10 * (0.4 + imp); cam(0.8, 540, 760, () => { ctx.save(); ctx.translate(sx, sy); rayosLuz(t, Math.sin(t * 50) * 120); lente(t, { golpe: Math.sin(t * 60) * 0.4, dx: Math.sin(t * 47) * 60, dy: Math.cos(t * 39) * 66 - hit * 30, rot: Math.sin(t * 33) * 0.2, mood: "esfuerzo" }); ctx.restore(); });
  // motor boxeador
  const by = 1800; en(540, by, 1, Math.sin(t * 30) * 0.015, () => { for (let i = 0; i < 6; i++) box(-150 + (i % 2) * 8, -330 + i * 30, 300 - (i % 2) * 16, 18, 8, i % 2 ? "#7c8390" : "#b8bec9", 6); box(-210, -160, 420, 220, 60, lg(0, -160, 0, 60, "#9aa1ae", "#4a4f5c"), 11); cara(0, -90, 120, t, "bravo", { look: [0, -1] }); });
  [-1, 1].forEach((d, i) => { const h = i === lado ? hit : 0, x = 540 + d * lerp(330, 210, h), y = lerp(1560, 1200, h); P((c) => { c.moveTo(540 + d * 190, 1690); for (let j = 1; j <= 7; j++) c.lineTo(lerp(540 + d * 190, x, j / 7) + (j % 2 ? 24 : -24), lerp(1690, y + 70, j / 7)); }, null, 24, OUT); P((c) => { c.moveTo(540 + d * 190, 1690); for (let j = 1; j <= 7; j++) c.lineTo(lerp(540 + d * 190, x, j / 7) + (j % 2 ? 24 : -24), lerp(1690, y + 70, j / 7)); }, null, 11, "#c9ced6");
    en(x, y, [d, 1], -0.1, () => { box(-56, 40, 112, 50, 14, "#fff", 9); P((c) => { c.moveTo(-70, 50); c.quadraticCurveTo(-104, -80, -10, -96); c.quadraticCurveTo(96, -92, 84, 6); c.lineTo(66, 50); c.closePath(); }, rg(0, -20, 110, "#ff8a7a", "#e5383b", "#a3161b"), 10); P((c) => { c.ellipse(-66, -4, 32, 46, 0.4, 0, TAU); }, "#e5383b", 9); }); if (h > 0.75) for (let j = 0; j < 7; j++) { const a = -Math.PI * (j / 6); seg([x + Math.cos(a) * 110, y - 60 + Math.sin(a) * 90], [x + Math.cos(a) * 170, y - 60 + Math.sin(a) * 150], 13, "#ffd23f"); } });
  letra("¡MILES DE VECES", 540, 480, 86, "#ffd23f", { k: tk("miles", sc, lt, -0.15, 0.35), rot: -0.03 }); letra("POR MINUTO!", 540, 585, 92, "#fff", { k: tk("minuto,", sc, lt, -0.2, 0.35), rot: -0.03 });
};
// 5 · y un día todo sale borroso: la foto del paseo se desenfoca
SH.r79_borroso = (t, lt, sc) => {
  const kb = tk("sale", sc, lt, -0.1, 0.6); ctx.fillStyle = lg(0, 0, 0, H, "#22314f", "#0d1424"); ctx.fillRect(0, 0, W, H); const esc = () => { ctx.fillStyle = lg(0, 560, 0, 1300, "#ff9f6b", "#ffe3b0"); ctx.fillRect(150, 520, 780, 1100); disc(760, 760, 80, "#fff3c0", 0); P((c) => { c.moveTo(150, 1330); c.lineTo(330, 960); c.lineTo(500, 1180); c.lineTo(690, 900); c.lineTo(930, 1290); c.lineTo(930, 1640); c.lineTo(150, 1640); }, "#5a7fb0", 8); ctx.fillStyle = "#6fbf7a"; ctx.fillRect(150, 1300, 780, 340); moto(520, 1530, 0.98, { piloto: true, col: "#2f7fd6", dark: "#1c4f94" }); };
  en(540, 1090, lerp(0.85, 1, backOut(clamp(lt / 0.35))), Math.sin(t * 2) * 0.01, () => { ctx.translate(-540, -1090); box(116, 470, 848, 1230, 90, lg(116, 0, 964, 0, "#4a5066", "#1a1c24"), 12); redondo(150, 510, 780, 1150, 56, () => { const b = easeIn(kb) * 22; if (b > 0.5) ctx.filter = `blur(${b}px)`; ctx.save(); if (kb > 0) ctx.translate(Math.sin(t * 30) * 8 * kb, 0); esc(); if (kb > 0) { ctx.globalAlpha = 0.45 * kb; ctx.translate(36 * kb, 14 * kb); esc(); } ctx.restore(); ctx.filter = "none"; });
    trazo((c) => { [[210, 590, 1, 1], [870, 590, -1, 1], [210, 1580, 1, -1], [870, 1580, -1, -1]].forEach(([x, y, a, b]) => { c.moveTo(x + a * 80, y); c.lineTo(x, y); c.lineTo(x, y + b * 80); }); }, 9, "#fff"); box(480, 990, 120, 120, 10, null, 8, kb > 0.4 ? "#ff5a5f" : "#ffd23f"); });
  letra("¡BORROSO!", 540, 830, 128, "#ff5a5f", { k: tk("borroso.", sc, lt, -0.25, 0.35), rot: -0.08 });
};
// 6 · guárdalo: el celular se duerme en el bolsillo y el mapa te habla
SH.r79_guarda = (t, lt, sc) => {
  const kg = tk("Guarda", sc, lt, -0.1, 0.7), kh = tk("hable.", sc, lt, -0.35, 0.4), y = lerp(860, 1290, easeInOut(kg)); ctx.fillStyle = lg(0, 0, 0, H, "#33415f", "#1c2438"); ctx.fillRect(0, 0, W, H);
  P((c) => { c.moveTo(-60, H + 40); c.lineTo(-60, 1010); c.quadraticCurveTo(160, 740, 700, 640); c.lineTo(1140, 640); c.lineTo(1140, H + 40); }, lg(0, 600, 0, H, "#3f62b5", "#22386f"), 12); trazo((c) => { c.moveTo(150, 900); c.quadraticCurveTo(230, 1300, 190, H); }, 8, "rgba(10,20,50,0.35)");
  P((c) => { c.moveTo(-60, 1010); c.quadraticCurveTo(60, 880, 210, 806); c.lineTo(960, 806); c.lineTo(960, 876); c.lineTo(180, 876); c.quadraticCurveTo(40, 950, -60, 1080); }, "#ffd23f", 8); P((c) => { c.moveTo(740, 632); c.lineTo(960, 800); c.lineTo(1140, 700); c.lineTo(1140, 600); c.lineTo(760, 600); c.closePath(); }, "#2c468a", 10); seg([960, 800], [960, H], 26, OUT); ctx.setLineDash([12, 12]); trazo((c) => { c.moveTo(960, 806); c.lineTo(960, H); }, 13, "#c9ced6"); ctx.setLineDash([]); box(938, 830, 44, 90, 14, "#ffd23f", 8);
  box(322, 1290, 436, 70, 24, "#14203f", 10); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1420); ctx.clip(); cel(540, y - (kg < 1 ? Math.abs(Math.sin(kg * Math.PI)) * 90 : 0), 0.92, t, { mood: kg >= 1 ? "dormido" : "feliz", rot: Math.sin(t * 3) * 0.02 }); ctx.restore();
  P((c) => { c.moveTo(310, 1330); c.quadraticCurveTo(540, 1366, 770, 1330); c.lineTo(770, 1700); c.quadraticCurveTo(540, 1770, 310, 1700); c.closePath(); }, lg(0, 1330, 0, 1740, "#4d73cc", "#2c468a"), 12); ctx.setLineDash([20, 14]); trazo((c) => { c.moveTo(336, 1374); c.quadraticCurveTo(540, 1406, 744, 1374); c.moveTo(336, 1372); c.lineTo(336, 1684); c.quadraticCurveTo(540, 1740, 744, 1684); c.lineTo(744, 1372); }, 6, "rgba(255,255,255,0.6)"); ctx.setLineDash([]); letra("BOLSILLO", 540, 1560, 50, "rgba(255,255,255,0.9)");
  if (lt < tt("Guarda", sc, -0.1)) letra("¿Y EL MAPA?", 540, 500, 110, "#ffd23f", { k: clamp(lt / 0.3), rot: -0.04 });
  if (kh > 0) en(540, 640, backOut(kh), -0.02, () => { poly([[60, 90], [150, 90], [40, 200]], "#fff", 10); box(-420, -110, 840, 220, 70, "#fff", 11); box(-394, -84, 168, 168, 40, "#2f7fd6", 7); P((c) => { c.moveTo(-346, 50); c.lineTo(-346, -6); c.lineTo(-294, -6); c.lineTo(-294, -36); c.lineTo(-246, 8); c.lineTo(-294, 50); c.lineTo(-294, 26); c.lineTo(-320, 26); c.lineTo(-320, 50); c.closePath(); }, "#fff", 0); letra("Gira a la derecha", 98, 4, 66, OUT, { borde: 0 }); });
  if (kg >= 1) for (let i = 0; i < 2; i++) { const u = (t * 0.6 + i / 2) % 1; alfa(1 - u, () => letra("z", 740 + u * 70, 1120 - u * 170, 56 + u * 40, "#fff")); }
};
// 7 · la foto real: el V10 en el casco
SH.r79_v10 = (t, lt, sc) => {
  const z = lerp(1.12, 1.34, easeInOut(clamp(lt / 2.7))), im = I("real_v10_casco.jpg"), ko = tk("oyes", sc, lt, -0.15, 0.35), fx = 440, fy = 880; if (im) ctx.save(), ctx.translate(fx, fy), ctx.scale(z, z), ctx.translate(-fx, -fy), ctx.drawImage(im, 0, 0, W, H), ctx.restore();
  ctx.fillStyle = lg(0, 0, 0, 700, "rgba(8,10,22,0.8)", "rgba(8,10,22,0)"); ctx.fillRect(0, 0, W, 700); ctx.fillStyle = lg(0, 1250, 0, H, "rgba(8,10,22,0)", "rgba(8,10,22,0.85)"); ctx.fillRect(0, 1250, W, 670);
  const k = clamp(lt / 0.4); ctx.save(); ctx.globalAlpha = clamp(k); trazo((c) => c.ellipse(fx, fy, lerp(420, 225, easeOut(k)), lerp(380, 175, easeOut(k)), -0.35, 0, TAU), 13, "#ffd23f"); ctx.restore();
  if (ko > 0) for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i / 3) % 1; alfa((1 - u) * ko, () => trazo((c) => c.arc(fx + 60, fy - 60, 250 + u * 230, -1.0, 0.1), 13, "#fff")); }
  letra("V10 EN EL CASCO", 540, 480, 92, "#ffd23f", { k, rot: -0.02 }); [["GPS", "GPS", 300, "#2f7fd6", (x, y) => { P((c) => { c.moveTo(x, y + 56); c.bezierCurveTo(x - 66, y - 14, x - 46, y - 64, x, y - 64); c.bezierCurveTo(x + 46, y - 64, x + 66, y - 14, x, y + 56); }, "#e53935", 8); disc(x, y - 18, 17, "#fff", 6); }], ["música.", "MÚSICA", 760, "#7a3ff0", (x, y) => { trazo((c) => { c.moveTo(x - 24, y + 34); c.lineTo(x - 24, y - 44); c.lineTo(x + 34, y - 56); c.lineTo(x + 34, y + 22); }, 14, "#fff"); circ(x - 38, y + 36, 20, "#fff"); circ(x + 20, y + 24, 20, "#fff"); }]].forEach(([w, s, x, col, ico]) => { const kk = tk(w, sc, lt, -0.2, 0.35); if (kk <= 0) return; en(x, 1580 + Math.sin(t * 5 + x) * 6, backOut(kk), 0, () => { disc(0, -30, 100, col, 11); ico(0, -28); letra(s, 0, 118, 64, "#fff"); }); });
};
// 8 · el precio, con el envío bien claro
SH.r79_precio = (t, lt, sc) => {
  ctx.fillStyle = lg(0, 0, 0, H, "#ff9a2e", "#e5521f"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 16; i++) { ctx.save(); ctx.translate(540, 820); ctx.rotate(i * TAU / 16 + t * 0.15); ctx.fillStyle = "rgba(255,255,255,0.10)"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1700, -170); ctx.lineTo(1700, 170); ctx.fill(); ctx.restore(); }
  const im = IMGS[PAR], k0 = clamp(lt / 0.35), kp = tk("noventa", sc, lt, -0.15, 0.4), ke = tk("envío", sc, lt, -0.15, 0.35), kr = tk("pagas", sc, lt, -0.15, 0.35);
  en(540, 750, lerp(0.6, 1, backOut(k0)), -0.02 + Math.sin(t * 2) * 0.008, () => { box(-460, -212, 920, 424, 44, "#fff", 12); redondo(-440, -192, 880, 384, 30, () => { if (im && im.naturalWidth) ctx.drawImage(im, -461, -192, 922, 384); }); });
  letra("EL PAR", 540, 478, 84, "#fff", { k: k0, rot: -0.02 });
  en(540, 1190, 1, 0, () => { const s = kp > 0 ? backOut(kp) : 0; if (!s) return; ctx.scale(s, s); ctx.rotate(-0.035); P((c) => { c.moveTo(-400, -140); c.lineTo(330, -140); c.lineTo(440, 0); c.lineTo(330, 140); c.lineTo(-400, 140); c.closePath(); }, lg(0, -140, 0, 140, "#fff27a", "#ffc31f"), 13); disc(362, 0, 24, "#e5521f", 9); letra("$99.900", -42, 8, 148, "#1e2230", { borde: 0 }); });
  if (ke > 0) en(540, 1450, backOut(ke), 0.015, () => { box(-420, -72, 840, 144, 36, "#1e2230", 11); letra("Envío NO incluido", 0, 4, 82, "#fff", { borde: 0 }); });
  if (kr > 0) en(540, 1640, backOut(kr), -0.015, () => { box(-400, -72, 800, 144, 36, "#2fbf71", 11); letra("Pagas al recibir", 0, 4, 82, "#fff", { borde: 0 }); });
};
// 9 · cierre: el celular tiritando en el manubrio, con dientes que castañetean
SH.r79_cta = (t, lt, sc) => {
  const kt = tk("temblando.", sc, lt, -0.3, 0.3), v = 1 + kt * 1.2, dx = Math.sin(t * 85) * 9 * v, dy = Math.cos(t * 73) * 7 * v; ctx.fillStyle = lg(0, 0, 0, 1400, "#6a5cff", "#ffb3c7"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { const x = ((i * 240 - lt * 260) % 1440 + 1440) % 1440 - 220; box(x, 820 + (i % 3) * 110, 200, 700, 8, "rgba(60,40,130,0.55)", 0); }
  ctx.fillStyle = lg(0, 1440, 0, H, "#5a606e", "#363a45"); ctx.fillRect(0, 1440, W, H); trazo((c) => { c.moveTo(0, 1440); c.lineTo(W, 1440); }, 10, OUT); for (let i = 0; i < 6; i++) box(((i * 260 - lt * 1100) % 1560 + 1560) % 1560 - 220, 1740, 150, 18, 9, "#ffd23f", 0);
  moto(410, 1690, 1.14, { ang: lt * 14, bob: Math.sin(t * 40) * 5, piloto: true, luz: true, col: "#2fbf71", dark: "#187a45", casco: "#ff8a3d" });
  tubo([[540, 1240], [680, 1180]], 22, "#5a606c", 8); [0.22, 0.4].forEach((a, i) => alfa(a, () => cel(735 - dx * (5 - i * 2), 985 + dy * 2, 0.86, t, { mood: "esfuerzo" }))); cel(735 + dx, 985 + dy, 0.86, t, { mood: "esfuerzo", rot: Math.sin(t * 61) * 0.04 * v, brazos: true });
  for (let i = 0; i < 3; i++) [-1, 1].forEach((d) => trazo((c) => { const x = 735 + d * (240 + i * 34); for (let j = 0; j < 6; j++) c.lineTo(x + (j % 2 ? 14 : -14), 860 + j * 48); }, 10, `rgba(255,255,255,${0.9 - i * 0.28})`));
  letra("¡TRRRRRR!", 520, 560, 128, "#ffd23f", { k: clamp(lt / 0.3), rot: -0.05 + Math.sin(t * 60) * 0.012 });
};
sinTitulo("r79_gancho", 0.45);
})();
