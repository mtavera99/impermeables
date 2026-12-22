// Reel 78 — "¿Por qué el neutro está entre primera y segunda, y no abajo del todo?" Clásico sin muñeco, no vende.
// Mundo propio: la caja de cambios como un EDIFICIO en corte; el cambio es el ascensor y el neutro un mezanine verde.
// La bota pisa el ascensor. Cierre: el semáforo en verde y la moto brincando de primera a segunda mientras le pitan.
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
const VERDE = "#2ee56f", PISO = { "1ª": "#ff8a3d", "2ª": "#5fb4ff", "3ª": "#c77dff", "4ª": "#ff6b8a", "5ª": "#ffd23f" };
const BIEN = ["1ª", "N", "2ª", "3ª", "4ª", "5ª"], MAL = ["N", "1ª", "2ª", "3ª", "4ª", "5ª"], BASE = 1650, alto = (p) => (p === "N" ? 118 : 172);
const pisoY = (orden, p) => { let y = BASE; for (const q of orden) { if (q === p) return y; y -= alto(q); } return y; };
function pinon(x, y, r, n, ang, col) { en(x, y, 1, ang, () => { P((c) => { for (let i = 0; i < n; i++) { const a = i / n * TAU, w = TAU / n * 0.25; c.lineTo(Math.cos(a - w * 1.2) * r * 0.82, Math.sin(a - w * 1.2) * r * 0.82); c.lineTo(Math.cos(a - w * 0.7) * r, Math.sin(a - w * 0.7) * r); c.lineTo(Math.cos(a + w * 0.7) * r, Math.sin(a + w * 0.7) * r); c.lineTo(Math.cos(a + w * 1.2) * r * 0.82, Math.sin(a + w * 1.2) * r * 0.82); } c.closePath(); }, col, 6); disc(0, 0, r * 0.45, "rgba(0,0,0,0.18)", 4); disc(0, 0, r * 0.18, "#3a3f4a", 5); }); }
function bota(x, y, s, rot = 0, o = {}) { en(x, y, o.flip ? [-s, s] : s, rot, () => { // punta hacia la izquierda, suela en y = 0
  if (o.pierna) { box(38, -2600, 216, 2260, 20, lg(38, 0, 254, 0, "#3d5fa8", "#27407a"), 10); trazo((c) => { c.moveTo(150, -2580); c.lineTo(150, -420); }, 5, "rgba(255,255,255,0.25)"); }
  P((c) => { c.moveTo(24, -430); c.lineTo(264, -430); c.lineTo(276, -40); c.lineTo(-190, -40); c.quadraticCurveTo(-250, -50, -236, -110); c.quadraticCurveTo(-200, -190, -60, -200); c.quadraticCurveTo(20, -220, 24, -300); c.closePath(); }, lg(0, -430, 0, -40, "#4a3a34", "#1d1715"), 11);
  box(12, -446, 264, 46, 20, "#6b5248", 9); P((c) => { c.moveTo(-236, -48); c.lineTo(282, -48); c.lineTo(282, 0); c.lineTo(180, 0); c.lineTo(172, -14); c.lineTo(110, -14); c.lineTo(100, 0); c.lineTo(-200, 0); c.quadraticCurveTo(-244, -4, -236, -48); }, "#8a5a2e", 9);
  [[-20, -218, 70, -250], [0, -270, 110, -290], [20, -330, 120, -340]].forEach(([a, b, c0, d]) => trazo((c) => { c.moveTo(a, b); c.lineTo(c0, d); }, 13, "#f7e3b0")); trazo((c) => { c.moveTo(-190, -130); c.quadraticCurveTo(-150, -172, -60, -178); }, 12, "rgba(255,255,255,0.28)"); trazo((c) => { c.moveTo(-120, -190); c.quadraticCurveTo(-96, -110, -120, -50); }, 6, "rgba(0,0,0,0.5)"); }); }
function noche(t) { ctx.fillStyle = lg(0, 0, 0, H, "#201a4a", "#5b3b8c", "#ff8a6b"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) circ(rnd(i) * W, rnd(i + 9) * 900, 2 + rnd(i + 2) * 3, `rgba(255,255,255,${0.3 + 0.6 * Math.abs(Math.sin(t * 2 + i))})`);
  for (let i = 0; i < 8; i++) { const h = 380 + rnd(i + 20) * 420; ctx.fillStyle = "rgba(24,16,60,0.55)"; ctx.fillRect(i * 145 - 20, BASE - h, 130, h); for (let j = 0; j < 12; j++) { ctx.fillStyle = rnd(i * 13 + j) > 0.5 ? "rgba(255,220,130,0.5)" : "rgba(255,255,255,0.06)"; ctx.fillRect(i * 145 + 4 + (j % 3) * 34, BASE - h + 30 + Math.floor(j / 3) * 60, 20, 30); } }
  ctx.fillStyle = "#2a2342"; ctx.fillRect(0, BASE, W, H); trazo((c) => { c.moveTo(0, BASE); c.lineTo(W, BASE); }, 10, OUT); }
// edificio en corte: hueco del ascensor a la izquierda, un piso por cambio a la derecha
function edificio(t, orden, carY, o = {}) { const x0 = 170, xs = 440, x1 = 930, top = BASE - orden.reduce((a, p) => a + alto(p), 0);
  box(x0 - 24, top - 34, x1 - x0 + 48, BASE - top + 50, 20, "#e9dcc5", 11);
  orden.forEach((p) => { const y = pisoY(orden, p), h = alto(p), on = o.on === p, N = p === "N"; box(xs, y - h, x1 - xs, h, 4, N ? lg(0, y - h, 0, y, on ? "#1fae56" : "#14703a", on ? "#0d6b31" : "#0b4a25") : lg(0, y - h, 0, y, on ? "#fff3cf" : "#4a3f63", on ? "#ffd98a" : "#352c4c"), 7);
    if (N) { ctx.save(); if (on || o.neon) { ctx.shadowColor = VERDE; ctx.shadowBlur = 40; } letra("N", xs + 90, y - h / 2 + 2, 96, VERDE, { borde: 14 }); ctx.restore(); letra("NEUTRO", xs + 310, y - h / 2 + 2, 56, "#fff"); }
    else { letra(p, xs + 96, y - h / 2, 88, PISO[p]); pinon(xs + 300, y - h / 2, 62, 14, t * (0.6 + 0.25 * orden.indexOf(p)), PISO[p]); pinon(xs + 402, y - h / 2 + 6, 44, 10, -t * 1.4 * (0.6 + 0.25 * orden.indexOf(p)) + 0.2, "#c9ced6"); } });
  box(x0, top, xs - x0, BASE - top, 4, lg(x0, 0, xs, 0, "#17122b", "#2a2342"), 7); for (let y = top + 40; y < BASE; y += 60) { seg([x0 + 14, y], [x0 + 14, y + 26], 6, "#4a3f63"); seg([xs - 14, y], [xs - 14, y + 26], 6, "#4a3f63"); }
  if (o.techo !== false) { P((c) => { c.moveTo(x0 - 50, top - 28); c.lineTo(x1 + 50, top - 28); c.lineTo(x1 + 10, top - 92); c.lineTo(x0 - 10, top - 92); c.closePath(); }, "#c0533f", 10); letra("CAJA DE CAMBIOS", (x0 + x1) / 2, top - 58, 46, "#fff"); }
  const cx = (x0 + xs) / 2; if (!o.bota) seg([cx, top], [cx, carY - 140], 8, "#c9ced6"); // cabina del ascensor con cara
  box(cx - 112, carY - 142, 224, 138, 22, lg(0, carY - 142, 0, carY, "#ffe066", "#f29b1d"), 9); box(cx - 60, carY - 162, 120, 26, 10, "#8f96a3", 7); cara(cx, carY - 74, 76, t, o.mood || "feliz", { look: o.look }); trazo((c) => { c.moveTo(cx - 94, carY - 122); c.lineTo(cx - 40, carY - 122); }, 8, "rgba(255,255,255,0.6)"); }
function loma(t, rt, o = {}) { ctx.fillStyle = lg(0, 0, 0, 1300, "#37a6e6", "#dff5ff"); ctx.fillRect(0, 0, W, H); disc(190, 560, 80, "#ffe066", 0); glow(190, 560, 260, "rgba(255,240,160,0.7)"); for (let i = 0; i < 3; i++) nube(((i * 520 - rt * 160) % 1500 + 1500) % 1500 - 200, 620 + i * 100, 0.9);
  P((c) => { c.moveTo(0, H); for (let x = 0; x <= W; x += 30) c.lineTo(x, 1130 + x * 0.12 - 130 * Math.abs(Math.sin((x + rt * 220) * 0.0045))); c.lineTo(W, H); }, "#7cc58c", 8);
  const g = 0.34, Y = (x) => 1150 + x * Math.tan(g), v = o.v || 900; P((c) => { c.moveTo(-20, H + 20); c.lineTo(-20, Y(-20)); c.lineTo(W + 20, Y(W + 20)); c.lineTo(W + 20, H + 20); }, lg(0, 1150, 0, H, "#5a606e", "#343843"), 10); for (let i = 0; i < 7; i++) { const x = ((i * 240 - rt * v) % 1680 + 1680) % 1680 - 200; en(x, Y(x) + 170, 1, g, () => box(0, 0, 130, 18, 9, "#ffd23f", 0)); }
  for (let i = 0; i < 5; i++) { const x = ((i * 320 - rt * v) % 1600 + 1600) % 1600 - 200; en(x, Y(x), 1, g, () => { box(-10, -80, 24, 84, 6, "#f4f4f4", 6); box(-10, -66, 24, 18, 2, "#e53935", 0); }); } return { g, Y }; }

// 1 · gancho: el edificio de los cambios, el ascensor sube y baja y el mezanine verde titila
SH.r78_gancho = (t, lt, sc) => {
  const kb = tk("abajo", sc, lt, -0.2, 0.4), kn = tk("neutro", sc, lt, -0.2, 0.4); noche(t);
  const y1 = pisoY(BIEN, "1ª"), y2 = pisoY(BIEN, "2ª"), yN = pisoY(BIEN, "N"); let cy = lerp(pisoY(BIEN, "4ª"), yN, bounce(clamp(lt / 0.55))); const kp = tk("primera", sc, lt, -0.1, 0.3), ks = tk("segunda,", sc, lt, -0.1, 0.3); cy = lerp(cy, y1, easeInOut(kp)); cy = lerp(cy, y2, easeInOut(ks)); cy = lerp(cy, yN, easeInOut(kb));
  sacude(lt, 0.2, 0.4, 14, () => cam(lerp(1, 1.07, easeInOut(kn) * (1 - easeInOut(kb))), 550, 600, () => { edificio(t, BIEN, cy, { neon: true, on: kb > 0 ? "N" : ks > 0 ? "2ª" : kp > 0 ? "1ª" : "N", mood: kb > 0 ? "picaro" : "feliz", look: [0.9, 0] });
    if (kb > 0) letra("¿Y no aquí? 👆", 560, BASE + 74, 66, "#ff8a7a", { k: kb }); }));
  letra("¿POR QUÉ EL NEUTRO", 540, 446, 72, "#fff", { rot: -0.02 }); letra("VA EN LA MITAD?", 540, 526, 80 + Math.sin(lt * 7) * 2, VERDE, { rot: -0.02 });
};
// 2 · no es un capricho: la N salvavidas vuela con capa
SH.r78_salva = (t, lt, sc) => {
  const ks = tk("salvar.", sc, lt, -0.35, 0.45), k = easeOut(clamp(lt / 0.5)); ctx.fillStyle = lg(0, 0, 0, H, "#0c7a3d", "#063d22"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { ctx.save(); ctx.translate(540, 1060); ctx.rotate(i * TAU / 14 + t * 0.3); ctx.fillStyle = "rgba(120,255,170,0.13)"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1700, -180); ctx.lineTo(1700, 180); ctx.fill(); ctx.restore(); }
  en(540, lerp(2300, 1080, k) + Math.sin(t * 4) * 18, lerp(0.9, 1.08, ks), -0.08, () => {
    P((c) => { c.moveTo(-190, -260); c.lineTo(200, -260); const w = Math.sin(t * 8) * 34; c.quadraticCurveTo(330 + w, 80, 420 + w, 420); c.quadraticCurveTo(260, 360 - w, 110, 440 + w * 0.5); c.quadraticCurveTo(-60, 370 + w, -230, 440); c.quadraticCurveTo(-300 + w, 80, -190, -260); }, lg(0, -260, 0, 440, "#ff5a5f", "#a3161b"), 11);
    tubo([[230, -20], [350, -170], [360, -330]], 48, VERDE, 9); disc(360, -350, 44, "#fff", 9); tubo([[-230, -20], [-330, 90], [-230, 170]], 48, VERDE, 9); disc(-226, 176, 42, "#fff", 9); [-1, 1].forEach((d) => { tubo([[d * 110, 280], [d * 120, 410]], 52, VERDE, 9); elip(d * 134, 420, 66, 34, "#e53935", 9); });
    box(-250, -300, 500, 600, 70, lg(0, -300, 0, 300, "#7dffae", "#12a34d"), 12); trazo((c) => { c.moveTo(-200, -210); c.lineTo(-200, 120); }, 16, "rgba(255,255,255,0.45)"); cara(0, -120, 190, t, "feliz"); letra("N", 0, 180, 210, "#fff"); });
  letra("NO ES CAPRICHO", 540, 500, 88, "#fff", { k: clamp(lt / 0.3), rot: -0.03 }); letra("¡TE PUEDE SALVAR!", 540, 1690, 92, "#ffd23f", { k: ks, rot: -0.03 });
};
// 3 · bajando una loma, frenando de afán y pateando la palanca
SH.r78_loma = (t, lt, sc) => {
  const kf = tk("frenando", sc, lt, -0.15, 0.35), kp = tk("pateando", sc, lt, -0.35, 0.4); sacude(lt, tt("frenando", sc, -0.1), 0.6, 12, () => {
    const { g, Y } = loma(t, lt, { v: 1100 }); const x = lerp(lerp(-300, 440, easeOut(clamp(lt / 0.7))), 225, easeInOut(kp)); en(x, Y(x) + 40, 1, 0, () => { moto(0, 0, 1.02, { rot: g + kf * 0.05, ang: lt * 14, bob: Math.sin(t * 26) * 4, luz: true, piloto: true, agacha: 0.2 }); if (kf > 0) for (let i = 0; i < 6; i++) { const u = (t * 2 + i / 6) % 1; circ(-190 - u * 160, 0 - u * 90, 16 + u * 40, `rgba(240,240,245,${0.7 * (1 - u)})`); } }); });
  letra("¡LOMA ABAJO!", 560, 500, 100, "#fff", { k: tk("loma,", sc, lt, -0.3, 0.35) * clamp(1 - kp * 3), rot: 0.06 });
  if (kp > 0) { const s = backOut(kp) * 0.82; en(808, 790, s, 0.03, () => { box(-290, -340, 580, 680, 40, "#fff", 11); ctx.save(); rr(-268, -318, 536, 636, 26); ctx.clip(); ctx.fillStyle = lg(0, -318, 0, 318, "#ffb347", "#f0723a"); ctx.fillRect(-268, -318, 536, 636);
      disc(210, 150, 190, lg(0, -40, 0, 340, "#aab0bc", "#5a606c"), 10); const hit = Math.max(0, Math.sin((lt - tt("pateando", sc)) * 13)); en(190, 120, 1, -hit * 0.3, () => { tubo([[0, 0], [-300, 10]], 30, "#c9ced6", 8); disc(0, 0, 34, "#8f96a3", 8); box(-352, -26, 90, 52, 24, "#2b2f38", 8); }); bota(28, 96 + hit * 92, 0.86, -0.16, { pierna: true });
      if (hit > 0.6) for (let i = 0; i < 5; i++) { const a = 2.4 + i * 0.4; seg([-130 + Math.cos(a) * 90, 170 + Math.sin(a) * 90], [-130 + Math.cos(a) * 150, 170 + Math.sin(a) * 150], 12, "#fff"); } ctx.restore(); }); letra("¡PUM! ¡PUM!", 790, 450, 66, "#ffd23f", { k: tk("palanca", sc, lt, -0.1, 0.3), rot: -0.05 }); }
};
// 4 · si el neutro fuera el último: el ascensor cae a la N y la moto queda suelta
SH.r78_mal = (t, lt, sc) => {
  const kq = tk("quedarías", sc, lt, -0.1, 0.25), ks = tk("sin", sc, lt, -0.15, 0.4);
  if (kq <= 0) { noche(t); ctx.fillStyle = "rgba(160,20,30,0.35)"; ctx.fillRect(0, 0, W, H); const kf = clamp(lt / 1.1); edificio(t, MAL, lerp(pisoY(MAL, "4ª"), BASE, bounce(kf)), { on: kf > 0.4 ? "N" : "4ª", mood: "susto" }); letra("SI FUERA EL ÚLTIMO…", 540, 480, 80, "#ff8a7a", { k: clamp(lt / 0.25), rot: -0.02 }); return; }
  const rt = lt - tt("quedarías", sc, -0.1); const { g, Y } = loma(t, lt * 1.5, { v: 1700 }); speedLines(t, 0.8);
  en(500 + Math.sin(t * 14) * 10, Y(500) + 40, 1, 0, () => moto(0, 0, 1.06, { rot: g + Math.sin(t * 11) * 0.05, ang: lt * 26, bob: Math.sin(t * 40) * 6, luz: true, piloto: true, agacha: 0.1, cabeza: Math.sin(t * 18) * 0.12, casco: "#ff8a3d" }));
  en(270, 780, backOut(clamp(rt / 0.35)) * 0.9, 0, () => { disc(0, 0, 215, "#fff", 10); disc(0, 0, 192, "#3a1f2b", 7); pinon(-88, 10, 86, 14, t * 1.5, "#ffd23f"); pinon(104 + Math.sin(t * 20) * 4, 10, 66, 11, -t * 11, "#c9ced6"); trazo((c) => { c.moveTo(18, -120); c.lineTo(4, -70); c.lineTo(28, -30); c.lineTo(6, 20); c.lineTo(28, 70); c.lineTo(10, 130); }, 9, "#ff5a5f"); });
  letra("SIN FRENO", 740, 520, 96, "#fff", { k: ks, rot: 0.04 }); letra("DE MOTOR", 740, 625, 96, "#ff5a5f", { k: tk("freno", sc, lt, -0.05, 0.35), rot: 0.04 });
};
// 5 · por más que patees, abajo siempre está la primera: la bota baja el ascensor a golpes
SH.r78_primera = (t, lt, sc) => {
  const P5 = ["4ª", "3ª", "2ª", "1ª"], T = [tt("más", sc, -0.1), tt("patees,", sc, -0.05), tt("abajo", sc, 0)]; let cy = pisoY(BIEN, "4ª"), on = "4ª", q = 0; T.forEach((x, i) => { const k = clamp((lt - x) / 0.22); if (k > 0) { cy = lerp(pisoY(BIEN, P5[i]), pisoY(BIEN, P5[i + 1]), easeIn(k)); if (k >= 1) on = P5[i + 1]; q = x; } });
  const fin = lt > T[2] + 0.22, reb = fin ? Math.abs(Math.sin((lt - T[2]) * 9)) * 120 * clamp(1.6 - (lt - T[2]) * 0.5) : 0, kp = tk("primera.", sc, lt, -0.25, 0.4);
  noche(t); sacude(lt, q + 0.2, 0.3, 16, () => { edificio(t, BIEN, cy, { on, bota: true, techo: false, mood: fin ? "picaro" : "esfuerzo" });
    const top = pisoY(BIEN, "5ª") - 172; ctx.save(); ctx.beginPath(); ctx.rect(174, 0, 262, BASE); ctx.clip(); bota(292, cy - 162 - reb, 0.44, 0, { pierna: true }); ctx.restore();
    if (fin) for (let i = 0; i < 8; i++) { const u = clamp((lt - T[2] - 0.2) / 0.7), a = Math.PI + i / 7 * Math.PI; alfa(1 - u, () => circ(305 + Math.cos(a) * (120 + u * 170), BASE + Math.sin(a) * u * 90, 26, "#d8c9b0")); } });
  letra("PATEA LO QUE QUIERAS", 540, 480, 72, "#fff", { k: tk("más", sc, lt, -0.2, 0.3), rot: -0.02 }); letra("ABAJO: ¡LA 1ª!", 540, 1730, 92, "#ff8a3d", { k: Math.max(kp, tk("siempre", sc, lt, -0.1, 0.35)) });
};
// 6 · para el neutro: medio toque suavecito con la punta de la bota
SH.r78_medio = (t, lt, sc) => {
  const km = tk("medio", sc, lt, -0.15, 0.7), on = km >= 0.95, u = easeInOut(km); ctx.fillStyle = lg(0, 0, 0, H, "#2a4d7d", "#152945"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) for (let j = 0; j < 16; j++) circ(i * 130 + (j % 2) * 65, j * 125, 9, "rgba(255,255,255,0.05)");
  P((c) => { c.moveTo(560, 940); c.quadraticCurveTo(600, 760, 860, 740); c.lineTo(1120, 740); c.lineTo(1120, 1500); c.lineTo(700, 1500); c.quadraticCurveTo(540, 1460, 560, 940); }, lg(560, 740, 1100, 1500, "#c5cad4", "#626978"), 11); disc(880, 1050, 170, lg(0, 880, 0, 1220, "#aab0bc", "#717887"), 10); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; disc(880 + Math.cos(a) * 138, 1050 + Math.sin(a) * 138, 17, "#5a606c", 5); } trazo((c) => c.arc(880, 1050, 86, 0, TAU), 9, "rgba(255,255,255,0.35)");
  box(760, 1572, 330, 50, 20, "#2b2f38", 10); // reposapiés
  en(720, 1270, 1, u * 0.1, () => { tubo([[0, 0], [-340, 36]], 34, lg(-300, 0, 0, 0, "#eef1f5", "#a0a7b5"), 9); disc(0, 0, 44, "#8f96a3", 10); disc(0, 0, 18, "#3a3f4a", 6); });
  bota(600, 1572, 1.18, u * 0.13, { pierna: true }); en(720, 1270, 1, u * 0.1, () => { disc(-350, 38, 40, "#23262d", 10); disc(-350, 38, 20, "#5a606c", 6); });
  box(80, 640, 210, 640, 40, "#0d1626", 11); [["2ª", 740, PISO["2ª"]], ["N", 960, VERDE], ["1ª", 1180, PISO["1ª"]]].forEach(([s, y, c]) => { const act = s === "N" ? on : s === "1ª" ? !on : false; ctx.save(); if (act) { ctx.shadowColor = c; ctx.shadowBlur = 40; } letra(s, 212, y, act ? 92 : 64, act ? c : "#66708a", { borde: 14 }); ctx.restore(); }); box(104, 720, 30, 480, 15, "#2b3650", 5); const by = lerp(1180, 960, u); box(104, by, 30, 1200 - by, 15, VERDE, 0); disc(119, by, 26, "#fff", 8);
  if (on) glow(200, 960, 320, "rgba(46,229,111,0.5)");
  en(480, 740, backOut(clamp(lt / 0.35)), 0, () => { disc(0, 0, 132, "#23262d", 11); disc(0, 0, 104, on ? VERDE : "#1d3a28", 7); letra("N", 0, 4, 130, on ? "#fff" : "#3f6b50", { borde: on ? 18 : 0 }); if (on) glow(0, 0, 280, "rgba(46,229,111,0.7)"); });
  letra("MEDIO TOQUE", 540, 490, 96, "#ffd23f", { k: tk("medio", sc, lt, -0.2, 0.35), rot: -0.03 }); letra("suavecito…", 540, 1700, 110, "#fff", { k: tk("suavecito.", sc, lt, -0.2, 0.4), rot: -0.03 });
};
// 7 · cierre: el semáforo ya está en verde, brinca de 1ª a 2ª y el de atrás pita
SH.r78_cta = (t, lt, sc) => {
  const kv = tk("nunca", sc, lt, -0.1, 0.3), kp = tk("encuentra", sc, lt, -0.1, 0.3), g = Math.floor(lt * 4.2) % 2 ? "2ª" : "1ª";
  ctx.fillStyle = lg(0, 0, 0, 1400, "#ffb56b", "#ffe9c9"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { box(i * 200 - 40, 860 + (i % 3) * 90, 180, 700, 8, ["#f4a259", "#5fb4ff", "#e76f51", "#8ac926", "#c77dff", "#f7d35c"][i], 7); for (let j = 0; j < 6; j++) box(i * 200 - 10 + (j % 2) * 70, 900 + (i % 3) * 90 + Math.floor(j / 2) * 110, 50, 64, 6, "#fff3cf", 5); }
  ctx.fillStyle = lg(0, 1430, 0, H, "#5a606e", "#363a45"); ctx.fillRect(0, 1430, W, H); trazo((c) => { c.moveTo(0, 1430); c.lineTo(W, 1430); }, 10, OUT); for (let i = 0; i < 4; i++) poly([[820 + i * 70, 1500], [862 + i * 70, 1500], [902 + i * 80, 1760], [848 + i * 80, 1760]], "#f4f4f4", 0);
  tubo([[970, 1440], [970, 1000]], 26, "#4a4f5c", 8); box(880, 560, 180, 470, 40, "#23262d", 11); [["#ff4b4b", 640], ["#ffd23f", 790], ["#2ee56f", 940]].forEach(([c, y], i) => { const on = i === (kv > 0 ? 2 : 0); disc(970, y, 58, on ? c : "#3a3f4a", 7); if (on) glow(970, y, 200, c + "aa"); }); if (kv > 0) cara(970, 942, 48, t, "picaro", { piel: "#2ee56f" }); else cara(970, 642, 48, t, "feliz");
  en(110 + (kp > 0 ? Math.sin(t * 50) * 5 : 0), 1690, 1, 0, () => { elip(-10, 6, 250, 20, "rgba(0,0,0,0.3)"); P((c) => { c.moveTo(-260, -40); c.lineTo(-260, -330); c.lineTo(-30, -330); c.lineTo(60, -200); c.lineTo(150, -190); c.quadraticCurveTo(200, -180, 200, -40); c.closePath(); }, lg(0, -330, 0, -40, "#8b5cf6", "#5b2fb8"), 10); poly([[30, -206], [-44, -306], [-240, -306], [-240, -206]], "#bfe6ff", 7); disc(100, -40, 58, "#23262d", 9); disc(100, -40, 26, "#c9ced6", 6); cara(120, -128, 62, t, "bravo", { look: [1, 0] }); });
  if (kp > 0) letra("¡PIIII!", 200, 1240, 84, "#ff5a5f", { rot: -0.12 + Math.sin(t * 40) * 0.02, k: kp });
  moto(585, 1690, 0.98, { luz: true, bob: Math.max(0, Math.sin(lt * 26)) * 6, piloto: true, cabeza: Math.sin(lt * 13) * 0.14, casco: "#2f7fd6" });
  for (let i = 0; i < 4; i++) { const u = (t * 1.3 + i / 4) % 1; alfa(1 - u, () => P((c) => { const x = 500 - u * 80 + i * 40, y = 1040 - u * 70; c.moveTo(x, y - 22); c.quadraticCurveTo(x + 18, y + 6, x, y + 12); c.quadraticCurveTo(x - 18, y + 6, x, y - 22); }, "#7cc8ff", 5)); }
  en(480, 700, 1 + 0.08 * Math.max(0, 1 - ((lt * 4.2) % 1) * 3), Math.sin(lt * 13) * 0.05, () => { poly([[20, 120], [90, 120], [80, 210]], "#fff", 9); box(-250, -150, 500, 280, 50, "#fff", 11); box(-222, -122, 444, 224, 34, "#101624", 6); letra("1ª", -140, -8, g === "1ª" ? 110 : 70, g === "1ª" ? "#ff8a3d" : "#4a5570", { borde: 0 }); letra("N", 0, -8, 70, "#24513a", { borde: 0 }); letra("2ª", 140, -8, g === "2ª" ? 110 : 70, g === "2ª" ? "#5fb4ff" : "#4a5570", { borde: 0 }); });
  letra("¿Y LA N?", 480, 470, 88, "#ffd23f", { k: clamp(lt / 0.3), rot: -0.04 });
};
sinTitulo("r78_gancho", 0.93);
})();
