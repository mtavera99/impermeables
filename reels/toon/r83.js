// Reel 83 — "¿Vas a cien para llegar más rápido?" Clásico sin muñeco, no vende.
// Mundo propio: EL VIENTO (nubarrón con cara que sopla) contra la moto: carrera de dos carriles, el mar, el pulso con el motor.
// Recurso central: el soplido que crece. Cierre: el que "ya va llegando"… y sigue acostado con el despertador furioso.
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
// nubarrón con cara; sopla hacia la izquierda si o.sopla
function viento(x, y, s, t, o = {}) { const col = o.col || ["#ffffff", "#b9d4f2"], C = [[-150, 40, 120], [-60, -70, 140], [80, -90, 150], [180, 20, 130], [60, 80, 150], [-70, 90, 120]]; en(x, y, s, Math.sin(t * 2) * 0.03, () => {
  C.forEach(([a, b, r]) => circ(a, b, r + 12, OUT)); C.forEach(([a, b, r]) => circ(a, b, r, col[1])); C.forEach(([a, b, r]) => circ(a - 8, b - 12, r * 0.86, col[0])); [[60, 120, 90], [170, 60, 80]].forEach(([a, b, r]) => alfa(0.45, () => circ(a, b, r, col[1])));
  if (o.sopla) { const cx = -40; [-1, 1].forEach((d) => { const px = cx + d * 62 - 14; elip(px, -60, 34, 40, "#fff", 8); circ(px - 14, -52, 17, OUT); circ(px - 19, -59, 6, "#fff"); en(px, -118, 1, d * 0.4, () => box(-42, -9, 84, 18, 9, OUT, 0)); }); [-1, 1].forEach((d) => elip(cx + d * 105 + 10, 40, 50 + 6 * Math.sin(t * 20), 44, "#ffb3c4", 7)); elip(cx - 30, 50, 34, 42 + 5 * Math.sin(t * 25), "#4a1024", 9); }
  else cara(-10, 0, 140, t, o.mood || "picaro", { look: o.look, piel: "#dbe8f8" }); }); }
function soplo(t, x0, x1, y, alto0, n, k) { if (k <= 0) return; for (let i = 0; i < n; i++) { const u = (t * 1.5 + rnd(i)) % 1, yy = y + (rnd(i + 5) - 0.5) * alto0 * (0.25 + u), x = lerp(x0, x1, u), L = 120 + 120 * rnd(i + 2); alfa(Math.sin(u * Math.PI) * k, () => trazo((c) => { c.moveTo(x, yy); c.bezierCurveTo(x - L * 0.4, yy - 22, x - L * 0.6, yy + 22, x - L, yy); }, 9 + rnd(i) * 8, i % 3 ? "#fff" : "#bfe3ff")); } }
const rayos3 = (c1, c2, y, t, a) => { ctx.fillStyle = lg(0, 0, 0, H, c1, c2); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { ctx.save(); ctx.translate(540, y); ctx.rotate(i * TAU / 14 + t * 0.13); ctx.fillStyle = "rgba(255,230,190," + a + ")"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1800, -190); ctx.lineTo(1800, 190); ctx.fill(); ctx.restore(); } };
const suelo = (y, c1, c2) => { ctx.fillStyle = lg(0, y, 0, H, c1, c2); ctx.fillRect(0, y, W, H); trazo((c) => { c.moveTo(0, y); c.lineTo(W, y); }, 10, OUT); };
const senal = (x, y, r, n) => en(x, y, r / 78, 0, () => { disc(0, 0, 78, "#e53935", 9); disc(0, 0, 58, "#fff", 5); letra(n, 0, 4, n.length > 2 ? 60 : 70, OUT, { borde: 0 }); });
// moto y motero de frente
function frente(x, y, s, t) { en(x, y, s, Math.sin(t * 6) * 0.03, () => { elip(0, 6, 190, 30, "rgba(0,0,0,0.35)"); const v = Math.sin(t * 50) * 3; box(-52, -270, 104, 276, 50, lg(-52, 0, 52, 0, "#1a1c22", "#4a4f5c", "#1a1c22"), 11); for (let i = 0; i < 4; i++) { const q = (i / 4 + t * 4) % 1; trazo((c) => { c.moveTo(-34, -250 + q * 230); c.lineTo(0, -230 + q * 230); c.lineTo(34, -250 + q * 230); }, 9, "#0e0f13"); } ctx.translate(0, v);
  [-1, 1].forEach((d) => tubo([[d * 74, -110], [d * 84, -520]], 30, "#d7dbe2", 9)); box(-74, -330, 148, 130, 50, lg(0, -330, 0, -200, "#ff6b5e", "#c0211f"), 11); [-1, 1].forEach((d) => { P((c) => { c.moveTo(d * 96, -560); c.quadraticCurveTo(d * 210, -500, d * 190, -330); c.lineTo(d * 110, -300); c.closePath(); }, lg(0, -560, 0, -300, "#ff5a4d", "#a3161b"), 11); tubo([[d * 150, -330], [d * 230, -250]], 60, "#1f2330", 9); box(d * 238 - 44, -276, 88, 54, 20, "#14161c", 9); });
  tubo([[-300, -590], [-120, -570], [120, -570], [300, -590]], 26, "#4a4f5c", 9);
  P((c) => { c.moveTo(-170, -540); c.quadraticCurveTo(-220, -760, -150, -860); c.quadraticCurveTo(0, -930, 150, -860); c.quadraticCurveTo(220, -760, 170, -540); c.closePath(); }, lg(0, -900, 0, -540, "#3f6fd6", "#22408c"), 12); [-1, 1].forEach((d) => { tubo([[d * 240, -600], [d * 330, -720]], 10, "#4a4f5c", 6); elip(d * 352, -746, 52, 34, "#9fc4e0", 9); tubo([[d * 170, -820], [d * 290, -740], [d * 292, -610]], 70, "#3463c4", 10); box(d * 290 - 46, -640, 92, 84, 34, "#23262d", 10); });
  P((c) => { c.moveTo(-124, -640); c.quadraticCurveTo(0, -700, 124, -640); c.lineTo(110, -480); c.quadraticCurveTo(0, -400, -110, -480); c.closePath(); }, lg(0, -680, 0, -430, "#ff6b5e", "#b81f1f"), 11); disc(0, -545, 74, "#e7e9ee", 10); disc(0, -545, 54, "#fff9d0", 6); glow(0, -545, 260, "rgba(255,245,180,0.75)");
  en(0, -990, 1, Math.sin(t * 7) * 0.03, () => { disc(0, 0, 150, rg(0, 0, 150, "#fff3c4", "#ffd23f", "#e09a1a"), 13); trazo((c) => { c.moveTo(0, -140); c.lineTo(0, -64); }, 34, "#fff"); box(-116, -56, 232, 108, 48, "#1b2233", 11); trazo((c) => { c.moveTo(-82, -38); c.lineTo(-30, -42); }, 10, "rgba(255,255,255,0.6)"); [-1, 1].forEach((d) => { elip(d * 50, 6, 26, 24, "#fff", 0); circ(d * 50, 10, 11, OUT); trazo((c) => { c.moveTo(d * 82, -26); c.lineTo(d * 24, -10); }, 11, "#fff"); }); box(-60, 76, 120, 30, 14, "rgba(120,70,10,0.4)", 0); }); }); }
function reloj(x, y, s, t, o = {}) { en(x, y, s, o.rot || 0, () => { if (o.campanas) { [-1, 1].forEach((d) => { tubo([[d * 90, 190], [d * 130, 246]], 24, "#8f96a3", 8); en(d * 120, -190, 1, d * 0.6, () => P((c) => { c.arc(0, 0, 78, Math.PI, 0); c.closePath(); }, "#ffd23f", 11)); }); tubo([[0, -200], [Math.sin(t * 60) * 26, -260]], 14, "#8f96a3", 6); } disc(0, 0, 220, rg(0, 0, 220, "#ff8a7a", "#e5383b", "#a3161b"), 13); disc(0, 0, 178, "#fffdf4", 9); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; seg([Math.cos(a) * 146, Math.sin(a) * 146], [Math.cos(a) * 164, Math.sin(a) * 164], i % 3 ? 7 : 13, OUT); } if (o.dentro) o.dentro(); }); }
function surtidor(t) { box(-130, -430, 260, 430, 34, lg(-130, 0, 130, 0, "#ff6b5e", "#c0211f"), 12); box(-150, -466, 300, 56, 18, "#fff", 10); box(-100, -390, 200, 90, 16, "#14202c", 8); letra("$ $ $", 0, -344, 58, "#ffd23f", { borde: 0 }); cara(0, -190, 110, t, "feliz", { look: [-1, 0] }); box(-150, -20, 300, 30, 8, "#3a3f4a", 9); }

// 1 · gancho: la moto se viene encima a cien
SH.r83_gancho = (t, lt, sc) => {
  const k = easeOut(clamp(lt / 0.38)); sacude(lt, 0.25, 0.45, 24, () => { ctx.fillStyle = lg(0, 0, 0, 1000, "#ff5f3d", "#ffd98a"); ctx.fillRect(0, 0, W, H); disc(540, 900, 230, "#fff0b0", 0); glow(540, 900, 520, "rgba(255,230,140,0.7)"); P((c) => { c.moveTo(0, 1010); for (let x = 0; x <= W; x += 20) c.lineTo(x, 990 - 120 * Math.abs(Math.sin(x * 0.0058 + 0.5)) * Math.abs(x - 540) / 540); c.lineTo(W, 1010); }, "#b8453a", 8); ctx.fillStyle = lg(0, 1000, 0, H, "#e88a4a", "#b85a2e"); ctx.fillRect(0, 1000, W, H); poly([[500, 1000], [580, 1000], [1240, H + 10], [-160, H + 10]], lg(0, 1000, 0, H, "#6b7180", "#30343f"), 9);
    for (let i = 0; i < 7; i++) { const z = (i / 7 + t * 2.4) % 1, q = z * z, y = 1000 + q * 920, w = 4 + q * 42; poly([[540 - w, y], [540 + w, y], [540 + w * 1.25, y + 24 + q * 160], [540 - w * 1.25, y + 24 + q * 160]], "#ffd23f", 0); } for (let i = 0; i < 30; i++) { const a = rnd(i) * TAU, u = (t * 2.2 + rnd(i + 3)) % 1, r0 = 330 + u * 900; alfa(u, () => seg([540 + Math.cos(a) * r0, 1050 + Math.sin(a) * r0], [540 + Math.cos(a) * (r0 + 150 + u * 160), 1050 + Math.sin(a) * (r0 + 150 + u * 160)], 5 + u * 12, "#fff")); }
    en(900, 1290, lerp(0.3, 1, k), Math.sin(t * 30) * 0.02, () => { box(-14, 60, 28, 420, 8, "#8f96a3", 8); senal(0, 0, 130, "100"); }); frente(470, lerp(1100, 1730, k), lerp(0.2, 0.98, k), t); });
  letra("¿A 100 PA' LLEGAR", 540, 450, 80, "#fff", { rot: -0.03 }); letra("MÁS RÁPIDO?", 540, 560, 112 + Math.sin(lt * 9) * 3, "#ffd23f", { rot: -0.03 });
};
// 2 · la carrera: 100 contra 80 en veinte kilómetros
SH.r83_carrera = (t, lt, sc) => {
  const a = clamp((lt - 0.25) / 2.7), kk = tk("viaje", sc, lt, -0.2, 0.35); ctx.fillStyle = "#6cc47a"; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) elip(rnd(i) * W, 700 + rnd(i + 7) * 1200, 40, 14, "rgba(40,120,70,0.35)");
  [[960, "#e53935", "#a3161b", "100", a, 26], [1390, "#2f7fd6", "#1c4f94", "80", a * 0.8, 20]].forEach(([y, c1, c2, n, u, v]) => { box(-30, y - 60, 1140, 300, 0, lg(0, y - 60, 0, y + 240, "#5d6373", "#434857"), 10); for (let i = 0; i < 9; i++) box(((i * 150 - lt * v * 26) % 1350 + 1350) % 1350 - 140, y + 196, 90, 14, 6, "#ffd23f", 0); const x = lerp(350, 850, u); for (let i = 0; i < 4; i++) { const q = x - 200 - i * 24 - (t * 400 + i * 60) % 90; seg([q, y + 20 + i * 34], [q - 60 - v * 2, y + 20 + i * 34], 8, "rgba(255,255,255,0.7)"); } moto(x, y + 160, 0.52, { ang: lt * v, piloto: true, luz: true, col: c1, dark: c2, casco: n === "100" ? "#ffd23f" : "#ffffff", casco2: "#fff", agacha: n === "100" ? 0.7 : 0 }); });
  for (let r = 0; r < 20; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = (r + c) % 2 ? "#fff" : OUT; ctx.fillRect(985 + c * 30, 900 + r * 38, 30, 38); } tubo([[985, 1660], [985, 780]], 16, "#c9ced6", 7); P((c) => { const w = Math.sin(t * 7) * 14; c.moveTo(985, 780); c.quadraticCurveTo(900, 760 + w, 790, 790 + w); c.lineTo(790, 895 + w); c.quadraticCurveTo(900, 870 + w, 985, 890); c.closePath(); }, "#ffd23f", 9); letra("META", 886, 836, 50, OUT, { borde: 0 });
  senal(120, 850, 82, "100"); senal(120, 1300, 82, "80");
  letra("20 KILÓMETROS", 540, 480, 96, "#fff", { k: kk, rot: -0.02 }); letra("100 vs 80", 540, 610, 96, "#ffd23f", { k: tk("ochenta", sc, lt, -0.7, 0.35), rot: -0.02 });
};
// 3 · te ahorras… tres minutos: la tajadita en el reloj
SH.r83_tres = (t, lt, sc) => {
  const k = tk("tres", sc, lt, -0.05, 0.4), t0 = tt("minutos.", sc, 0.42), solo = clamp((lt - t0) / 0.35); rayos3("#7a3ff0", "#3a1a8a", 1150, t, 0.08);
  sacude(lt, t0, 0.4, 14, () => { [-1, 1].forEach((d) => { tubo([[540 + d * 110, 1530], [540 + d * 130, 1650]], 34, "#3a3f4a", 9); elip(540 + d * 160, 1656, 70, 34, "#fff", 9); }); reloj(540, 1170, 1.8, t, { dentro: () => { const a0 = -Math.PI / 2, a1 = a0 + TAU * 3 / 60 * easeOut(k); P((c) => { c.moveTo(0, 0); c.arc(0, 0, 150, a0, a1 + 0.001); c.closePath(); }, "#2ee56f", 6); cara(0, 46, 112, t, solo > 0 ? "picaro" : "feliz", { look: [0.3, -1], piel: "#fffdf4" }); } }); });
  if (k > 0) en(740, 690, backOut(k), 0.05, () => { P((c) => { c.moveTo(-90, 50); c.lineTo(-150, 150); c.lineTo(-10, 80); }, "#2ee56f", 9); box(-190, -80, 380, 170, 50, "#2ee56f", 11); letra("3 MIN", 0, 6, 116, "#fff"); });
  letra("¿Y YA? ¿TRES?", 540, 500, 112, "#ffd23f", { k: solo, rot: -0.04 }); if (solo <= 0) letra("TE AHORRAS…", 540, 500, 92, "#fff", { k: clamp(lt / 0.25), rot: -0.03 });
};
// 4 · el viento pasa la cuenta
SH.r83_cuenta = (t, lt, sc) => {
  const kc = tk("cuesta?", sc, lt, -0.5, 0.4); ctx.fillStyle = lg(0, 0, 0, H, "#22507f", "#0f2744"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { const x = ((i * 190 + t * 90) % 1500) - 200; trazo((c) => { c.moveTo(x, 620 + i * 130); c.bezierCurveTo(x + 90, 580 + i * 130, x + 160, 660 + i * 130, x + 270, 620 + i * 130); }, 12, "rgba(255,255,255,0.12)"); }
  viento(530, lerp(200, 940, easeOut(clamp(lt / 0.4))), 1.45, t, { mood: "picaro", look: [0, 0.8] }); if (kc > 0) en(540, 1230, 1, Math.sin(t * 3) * 0.03, () => { const h = 470 * easeOut(kc); ctx.save(); P((c) => { c.moveTo(-210, 0); c.lineTo(210, 0); c.lineTo(210, h); for (let i = 0; i < 10; i++) c.lineTo(210 - (i + 0.5) * 42, h + (i % 2 ? 0 : 24)); c.lineTo(-210, h); c.closePath(); }, "#fffdf4", 11); ctx.clip(); letra("LA CUENTA", 0, 80, 62, OUT, { borde: 0 }); seg([-160, 130], [160, 130], 6, "#c9ced6"); letra("Gasolina", 0, 204, 62, "#e53935", { borde: 0 }); letra("$$$", 0, 330, 150, "#e53935", { borde: 0 }); ctx.restore(); [-1, 1].forEach((d) => disc(d * 214, 20, 44, "#fff", 10)); });
  letra("¿Y CUÁNTO CUESTA?", 540, 500, 88, "#ffd23f", { k: clamp(lt / 0.3), rot: -0.03 });
};
// 5 · 60 contra 100: el mismo viento, casi tres veces más duro
SH.r83_sopla = (t, lt, sc) => {
  const ks = tk("casi", sc, lt, -0.1, 0.4), emp = easeInOut(clamp((lt - 0.5) / 0.7)); ctx.fillStyle = lg(0, 0, 0, 1180, "#ff8a4a", "#ffd9a0"); ctx.fillRect(0, 0, W, 1230); suelo(1180, "#5a606e", "#434857");
  sacude(lt, 0, 9, 5 * emp, () => { soplo(t, 700, -80, 930, 560, 26, 0.4 + 0.6 * emp); viento(830, 910, 0.76 + 0.08 * emp, t, { sopla: true, col: ["#e9e3ff", "#a99be8"] }); en(340 - emp * 30, 1230, 1, -0.05 * emp, () => moto(0, 0, 0.8, { ang: lt * 24, piloto: true, luz: true, cabeza: -0.22 * emp, agacha: 0.1, bob: Math.sin(t * 50) * 4 })); });
  ctx.save(); ctx.beginPath(); ctx.rect(0, 1300, W, H); ctx.clip(); ctx.fillStyle = lg(0, 1300, 0, 1800, "#5fb9ee", "#dff5ff"); ctx.fillRect(0, 1300, W, H); suelo(1700, "#5a606e", "#363a45"); alfa(clamp((lt - 0.2) / 0.3), () => { soplo(t * 0.6, 760, 420, 1560, 120, 4, 0.8); viento(870, 1530, 0.42, t, { sopla: true }); moto(330, 1740, 0.56, { ang: lt * 14, piloto: true, luz: true, col: "#2f7fd6", dark: "#1c4f94" }); }); ctx.restore(); box(-20, 1286, 1120, 26, 0, "#fff", 9);
  senal(130, 730, 78, "100"); senal(600, 1410, 70, "60"); if (ks <= 0) letra("A 100…", 540, 500, 120, "#ffd23f", { k: clamp(lt / 0.25), rot: -0.03 }); letra("¡CASI 3 VECES", 540, 460, 96, "#fff", { k: ks, rot: -0.03 }); letra("MÁS DURO!", 540, 570, 112, "#e53935", { k: tk("duro", sc, lt, -0.3, 0.35), rot: -0.03, bcol: "#fff", borde: 24 });
};
// 6 · tu pecho es la vela: la moto-velero contra el ventarrón
SH.r83_vela = (t, lt, sc) => {
  const kv = tk("vela", sc, lt, -0.35, 0.45), inf = backOut(clamp(0.25 + kv * 0.75)), ola = Math.sin(t * 3); ctx.fillStyle = lg(0, 0, 0, 1300, "#1f8fd0", "#d9f6ff"); ctx.fillRect(0, 0, W, H); nube(180, 760, 0.8); soplo(t, 820, -60, 1020, 560, 18, 0.9); viento(890, 850, 0.68, t, { sopla: true });
  const olas = (y, c1, a, v) => P((c) => { c.moveTo(-20, H + 20); c.lineTo(-20, y); for (let i = 0; i <= 72; i++) { const x = -20 + i * 16; c.lineTo(x, y - Math.abs(Math.sin((x + t * v) * 0.011)) * a); } c.lineTo(W + 20, H + 20); }, c1, 10); olas(1500, "#2f9fd6", 60, 90);
  en(440, 1560 + ola * 14, 1, ola * 0.05 - 0.05, () => { P((c) => { c.moveTo(-340, -110); c.lineTo(360, -110); c.quadraticCurveTo(330, 90, 190, 110); c.lineTo(-210, 110); c.quadraticCurveTo(-320, 60, -340, -110); }, lg(0, -110, 0, 110, "#c97a3a", "#7a4418"), 13); seg([-320, -50], [340, -50], 9, "rgba(60,30,10,0.5)"); en(0, -96, 0.94, 0, () => moto(0, 0, 1, { sombra: false, piloto: true, luz: true, cabeza: -0.12 }));
    // el pecho inflado como vela, empujado hacia atrás
    P((c) => { c.moveTo(52, -590); c.bezierCurveTo(52 - 330 * inf, -640, 40 - 330 * inf, -330, 46, -330); c.quadraticCurveTo(-60 * inf, -460, 52, -590); }, lg(-240, 0, 60, 0, "#ffd9a8", "#fff"), 12); [0.35, 0.65].forEach((q) => trazo((c) => { c.moveTo(48, -590 + q * 260); c.quadraticCurveTo(-90 * inf, -600 + q * 250, -188 * inf, -585 + q * 240); }, 9, "#e53935")); });
  olas(1640, "#1c7fb8", 70, -150); olas(1780, "#135f94", 60, 200); letra("TU PECHO", 540, 470, 104, "#fff", { k: tk("pecho", sc, lt, -0.2, 0.3), rot: -0.03 }); letra("ES LA VELA", 540, 585, 104, "#ffd23f", { k: kv, rot: -0.03 });
};
// 7 · el pulso: el motor contra el viento, pagando con gasolina
SH.r83_pulso = (t, lt, sc) => {
  const kp = tk("pelea", sc, lt, -0.2, 0.35), kg = tk("gasolina.", sc, lt, -0.35, 0.4), bal = Math.sin(lt * 7) * 34 * kp - kg * 40; rayos3("#a3202f", "#3a0a18", 1050, t, 0.1);
  sacude(lt, 0, 9, 4 * kp, () => { viento(805, 990, 0.84, t, { mood: "bravo", look: [-1, 0] }); en(250, 1300, 1.05, Math.sin(t * 40) * 0.01, () => { for (let i = 0; i < 6; i++) box(-130 + (i % 2) * 8, -400 + i * 32, 260 - (i % 2) * 16, 20, 8, i % 2 ? "#7c8390" : "#c3c8d2", 7); box(-46, -446, 92, 50, 12, "#8f96a3", 9); box(-180, -214, 360, 330, 70, lg(0, -214, 0, 116, "#aab0bc", "#565c6a"), 12); cara(0, -80, 134, t, "esfuerzo", {}); });
    [150, 860].forEach((x) => box(x, 1470, 70, 270, 10, "#8a4f1f", 11)); box(60, 1420, 960, 60, 20, lg(0, 1420, 0, 1480, "#c97a3a", "#8a4f1f"), 12); const mx = 545 + bal, my = 1150 + Math.abs(bal) * 0.3; tubo([[400, 1310], [470, 1396], [mx - 10, my]], 58, "#7c8390", 11); tubo([[760, 1180], [690, 1396], [mx + 20, my + 6]], 62, "#e9f2fd", 11); disc(mx - 14, my, 58, "#c3c8d2", 11); disc(mx + 26, my + 6, 56, "#fff", 11); for (let i = 0; i < 4; i++) seg([mx - 34 + i * 24, my - 30], [mx - 34 + i * 24, my + 20], 7, OUT); if (kp > 0) for (let i = 0; i < 7; i++) { const a = -Math.PI * (i + 0.5) / 7, r2 = 150 + Math.sin(t * 20) * 14; seg([mx + Math.cos(a) * 100, my + Math.sin(a) * 100], [mx + Math.cos(a) * r2, my + Math.sin(a) * r2], 13, "#ffd23f"); } });
  const n = lerp(0.85, 0.12, clamp(lt / 1.9)); en(540, 1630, 1, 0, () => { box(-190, -120, 380, 220, 44, "#1d2027", 11); ctx.save(); rr(-172, -102, 344, 184, 32); ctx.clip(); ctx.fillStyle = lg(0, -100, 0, 90, "#ffd23f", "#ff8a1f"); ctx.beginPath(); ctx.moveTo(-180, 100); for (let i = 0; i <= 12; i++) ctx.lineTo(-180 + i * 30, 82 - 184 * n + Math.sin(t * 9 + i) * 6); ctx.lineTo(180, 100); ctx.fill(); ctx.restore(); letra("GASOLINA", 0, -8, 60, "#fff"); });
  letra("MOTOR vs VIENTO", 540, 500, 84, "#fff", { k: clamp(lt / 0.3), rot: -0.03 }); letra("¡PURA GASOLINA!", 540, 615, 86, "#ffd23f", { k: kg, rot: -0.03 });
};
// 8 · la balanza: tres minutos contra tanquear más seguido
SH.r83_balanza = (t, lt, sc) => {
  const kt = tk("tanquear", sc, lt, -0.25, 0.45), a = lerp(-0.13, 0.2, bounce(clamp((kt * 1.6 - 0.95) / 0.6))) + Math.sin(t * 3) * 0.008; ctx.fillStyle = lg(0, 0, 0, H, "#17a398", "#0b5563"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) for (let j = 0; j < 16; j++) circ(i * 130 + (j % 2) * 65, j * 125, 10, "rgba(255,255,255,0.05)"); suelo(1680, "#0a3b46", "#06252d");
  sacude(lt, tt("tanquear", sc, -0.05), 0.5, 18, () => { poly([[540, 780], [500, 1640], [580, 1640]], lg(500, 0, 580, 0, "#ffe066", "#c98a1a"), 11); box(360, 1630, 360, 56, 20, "#c98a1a", 11); const L = 320, pts = [-1, 1].map((d) => [540 + d * Math.cos(a) * L, 790 + d * Math.sin(a) * L]); tubo([pts[0], [540, 790], pts[1]], 26, "#ffd23f", 10); disc(540, 790, 44, "#ffe066", 11);
    pts.forEach(([x, y], i) => { const py = y + 520; seg([x, y], [x - 130, py], 9, OUT); seg([x, y], [x + 130, py], 9, OUT); if (!i) { reloj(x, py - 108, 0.46, t, { dentro: () => { P((c) => { c.moveTo(0, 0); c.arc(0, 0, 150, -Math.PI / 2, -Math.PI / 2 + TAU * 0.05); c.closePath(); }, "#2ee56f", 6); cara(0, 24, 110, t, "susto", { look: [1, 0.4] }); } }); letra("3 MIN", x, py - 262, 62, "#fff"); }
      else if (kt > 0) en(x, py - 4 - (1 - easeIn(clamp(kt * 1.6))) * 360, 0.84, Math.sin(t * 6) * 0.02, () => surtidor(t)); P((c) => { c.moveTo(x - 170, py - 10); c.lineTo(x + 170, py - 10); c.quadraticCurveTo(x + 130, py + 80, x, py + 84); c.quadraticCurveTo(x - 130, py + 80, x - 170, py - 10); }, lg(0, py - 10, 0, py + 84, "#ffe066", "#c98a1a"), 11); }); });
  letra("3 MINUTOS…", 540, 480, 100, "#fff", { k: clamp(lt / 0.25), rot: -0.02 }); letra("¡OTRA VEZ A TANQUEAR!", 540, 600, 66, "#ffd23f", { k: tk("más", sc, lt, -0.2, 0.35), rot: -0.03 });
};
// 9 · cierre: "ya voy llegando"… y sigue en la cama
SH.r83_cta = (t, lt, sc) => {
  const kv = tk("siempre", sc, lt, -0.4, 0.35); ctx.fillStyle = lg(0, 0, 0, 1450, "#3f5fb0", "#6f8fe0"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 10; i++) { ctx.fillStyle = "rgba(255,255,255,0.05)"; ctx.fillRect(i * 120, 0, 60, 1450); } suelo(1450, "#a56a3a", "#6b3f1e"); box(70, 620, 260, 320, 14, "#fff", 11); ctx.fillStyle = lg(0, 640, 0, 920, "#ffd98a", "#ff9f6b"); ctx.fillRect(92, 642, 216, 276); circ(200, 800, 56, "#fff3c0"); seg([200, 640], [200, 920], 12, "#fff"); seg([92, 780], [308, 780], 12, "#fff");
  // cama
  box(60, 1010, 80, 700, 30, "#8a4f1f", 12); box(960, 1290, 70, 420, 26, "#8a4f1f", 12); box(110, 1400, 880, 230, 30, "#fff", 12); en(300, 1310, 1, -0.06, () => box(-170, -90, 340, 190, 70, lg(0, -90, 0, 100, "#fff", "#cfdcf2"), 11));
  const res = Math.sin(t * 2.4) * 8; en(330, 1230, 1, -0.05, () => { disc(0, 0, 138, rg(0, 0, 138, "#ffd7b5", "#f1bf98"), 12); P((c) => { c.moveTo(-136, 10); c.quadraticCurveTo(-170, -160, -20, -170); c.quadraticCurveTo(130, -180, 138, -30); c.quadraticCurveTo(80, -80, 10, -70); c.quadraticCurveTo(-60, -60, -136, 10); }, "#3a2a22", 11); [-60, 0, 60].forEach((x, i) => trazo((c) => { c.moveTo(x, -160); c.lineTo(x - 16 + i * 14, -206); }, 15, "#3a2a22")); cara(6, 26, 104, t, "dormido", {}); });
  // despertador furioso saltando detrás de la cama
  en(850, 1220 - Math.abs(Math.sin(t * 11)) * 50, 1, 0, () => { [-1, 1].forEach((d) => [0, 1].forEach((i) => trazo((c) => c.arc(0, 0, 150 + i * 40, d > 0 ? -0.6 : Math.PI + 0.1, d > 0 ? -0.1 : Math.PI + 0.6), 12, "rgba(255,255,255,0.85)"))); reloj(0, 0, 0.54, t, { campanas: true, rot: Math.sin(t * 50) * 0.08, dentro: () => cara(0, 10, 130, t, "bravo", { look: [-1, 0] }) }); });
  P((c) => { c.moveTo(150, 1400 - res * 0.3); c.quadraticCurveTo(520, 1310 - res * 2, 980, 1400); c.lineTo(1000, 1690); c.lineTo(130, 1690); c.closePath(); }, lg(0, 1300, 0, 1690, "#ff7a5a", "#d9472f"), 13); for (let i = 0; i < 4; i++) trazo((c) => { c.moveTo(300 + i * 180, 1410 - res); c.lineTo(290 + i * 185, 1670); }, 24, "rgba(255,255,255,0.22)"); box(140, 1350 - res * 0.4, 440, 84, 36, "#ffe3d0", 11);
  // brazo con el celular y el mensaje mentiroso
  tubo([[500, 1420], [580, 1330], [590, 1190]], 56, "#f1bf98", 11); en(590, 1080, 1, 0.08 + Math.sin(t * 5) * 0.03, () => { box(-66, -120, 132, 240, 28, "#23262d", 11); box(-52, -100, 104, 200, 16, "#eaf6e6", 0); box(-42, -70, 74, 30, 12, "#fff", 0); box(-28, -20, 72, 44, 12, "#7de08a", 0); disc(-56, 70, 30, "#f1bf98", 8); });
  if (kv > 0) en(690, 760, backOut(kv), -0.02, () => { poly([[-110, 90], [-20, 90], [-90, 190]], "#d9fdd3", 11); box(-320, -110, 640, 220, 60, "#d9fdd3", 12); letra("Ya voy", 0, -40, 78, OUT, { borde: 0 }); letra("llegando", 0, 44, 86, "#1f9d55", { borde: 0 }); });
  for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; alfa(1 - u, () => letra("Z", 420 - u * 60, 1080 - u * 170, 60 + u * 50, "#fff")); } letra("¡RIIIING!", 540, 500, 124, "#ffd23f", { k: clamp(lt / 0.3), rot: -0.04 + Math.sin(t * 50) * 0.01 });
};
sinTitulo("r83_gancho", 0.6);
})();
