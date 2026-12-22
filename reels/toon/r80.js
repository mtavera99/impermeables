// Reel 80 — "¿Has sentido que el camión te chupa cuando lo pasas?" Clásico sin muñeco, no vende.
// Mundo propio: la carretera y LA MULA (camión con cara) vista desde atrás, desde arriba y de lado; el aire se dibuja.
// Recurso central: chupón y empujón de aire. Cierre: la moto pegada al tráiler como imán de nevera.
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
const AZ = "#8fe3ff";
const flecha = (x, y, ang, L, w, col, lw = 9) => en(x, y, 1, ang, () => poly([[0, -w / 2], [L - w, -w / 2], [L - w, -w], [L, 0], [L - w, w], [L - w, w / 2], [0, w / 2]], col, lw));
// moto y motero desde atrás
function motoTras(x, y, s, lean, t, o = {}) { en(x, y, s, 0, () => { elip(0, 4, 130, 22, "rgba(0,0,0,0.35)"); ctx.rotate(lean); ctx.translate(0, Math.sin(t * 24) * 3);
  box(-42, -190, 84, 194, 40, "#23262d", 9); for (let i = 0; i < 5; i++) { const q = ((i / 5 + t * 3) % 1); seg([-24, -170 + q * 160], [24, -170 + q * 160], 7, "#4a4f5c"); } tubo([[70, -110], [96, -150]], 34, "#c9ced6", 7); disc(98, -140, 26, "#6f7683", 7); circ(98, -140, 13, "#14161c");
  P((c) => { c.moveTo(-60, -250); c.lineTo(60, -250); c.lineTo(46, -170); c.lineTo(-46, -170); c.closePath(); }, "#ffd23f", 8); letra("BKR 80", 0, -210, 24, OUT, { borde: 0 }); P((c) => { c.moveTo(-90, -330); c.lineTo(90, -330); c.lineTo(66, -248); c.lineTo(-66, -248); c.closePath(); }, lg(0, -330, 0, -248, "#e53935", "#a3161b"), 9); box(-44, -298, 88, 26, 12, "#ff6b5e", 6); glow(0, -286, 110, "rgba(255,70,60,0.5)");
  [-1, 1].forEach((d) => { tubo([[d * 60, -350], [d * 128, -260], [d * 104, -150]], 50, "#1f2330"); box(d * 104 - 34, -170, 68, 36, 14, "#14161c", 6); });
  tubo([[-215, -470], [215, -470]], 16, "#4a4f5c"); [-1, 1].forEach((d) => { tubo([[d * 200, -470], [d * 226, -540]], 8, "#4a4f5c", 5); elip(d * 236, -560, 42, 27, "#9fc4e0", 7); tubo([[d * 112, -520], [d * 190, -540 + 40], [d * 206, -466]], 42, o.ch || "#2f5fc4"); disc(d * 208, -464, 24, "#14161c", 6); });
  P((c) => { c.moveTo(-104, -330); c.quadraticCurveTo(-120, -440, -132, -540); c.quadraticCurveTo(0, -610, 132, -540); c.quadraticCurveTo(120, -440, 104, -330); c.quadraticCurveTo(0, -300, -104, -330); }, lg(-130, 0, 130, 0, "#4b7be0", "#2a52ab"), 10); trazo((c) => { c.moveTo(-104, -420); c.lineTo(104, -420); }, 16, "#ffd23f");
  en(0, -640, 1, (o.cabeza || 0), () => { disc(0, 0, 90, rg(0, 0, 90, "#fff", "#ff8a3d", "#d9601a"), 10); trazo((c) => { c.moveTo(0, -84); c.lineTo(0, 66); }, 20, "#fff"); box(-60, 56, 120, 22, 10, "#23262d", 6); trazo((c) => c.arc(0, 0, 68, -2.7, -1.9), 10, "rgba(255,255,255,0.7)"); }); }); }
function via(t, vx, v = 1.2) { const hy = 860; ctx.fillStyle = lg(0, 0, 0, hy, "#2b8fdc", "#ffe9c4"); ctx.fillRect(0, 0, W, hy + 2); for (let i = 0; i < 3; i++) nube(150 + i * 380 + Math.sin(t * 0.3 + i) * 20, 560 + (i % 2) * 90, 0.8); P((c) => { c.moveTo(0, hy + 4); for (let x = 0; x <= W; x += 30) c.lineTo(x, hy - 130 * Math.abs(Math.sin(x * 0.005 + 1)) - 20); c.lineTo(W, hy + 4); }, "#5fae7c", 8);
  ctx.fillStyle = lg(0, hy, 0, H, "#9bd68a", "#5da85a"); ctx.fillRect(0, hy, W, H); const X = (f, q) => vx + f * q; poly([[X(-30, 1), hy], [X(30, 1), hy], [1500, H], [-560, H]], lg(0, hy, 0, H, "#7a8090", "#3a3e4a"), 9);
  for (let i = 0; i < 7; i++) { const z = (i / 7 + t * v) % 1, q = z * z, y = hy + q * 1060, cx = lerp(vx, 560, q), w = 3 + q * 26; poly([[cx - w, y], [cx + w, y], [cx + w * 1.4 + 2, y + 20 + q * 150], [cx - w * 1.2, y + 20 + q * 150]], "#ffd23f", 0); }
  for (let i = 0; i < 6; i++) { const z = (i / 6 + t * v) % 1, q = z * z; en(lerp(vx - 40, -420, q), hy + q * 900, 0.12 + q * 1.3, 0, () => { box(-14, -170, 28, 170, 8, "#fff", 8); box(-14, -140, 28, 40, 4, "#e53935", 0); }); } }
// camión desde atrás con el costado izquierdo a la vista y cara en el costado
function mulaTras(t, k, dx = 0) { ctx.save(); ctx.translate(dx, Math.sin(t * 13) * 3); elip(880, 1640, 330, 34, "rgba(0,0,0,0.35)"); poly([[700, 560], [470, 740], [470, 1130], [700, 1520]], lg(470, 0, 700, 0, "#c93a2e", "#ff6b4a"), 11); [[505, 1118, 34], [560, 1210, 46], [636, 1350, 66]].forEach(([x, y, r]) => { elip(x, y + r * 0.6, r * 0.62, r, "#1d2027", 9); elip(x, y + r * 0.6, r * 0.3, r * 0.5, "#c9ced6", 5); });
  box(700, 560, 460, 960, 14, lg(700, 0, 1160, 0, "#ff8a5e", "#d9472f"), 12); box(726, 600, 196, 840, 8, "rgba(255,255,255,0.16)", 7); box(936, 600, 196, 840, 8, "rgba(255,255,255,0.16)", 7); [780, 990].forEach((x) => { tubo([[x, 620], [x, 1420]], 10, "#c9ced6", 5); }); box(700, 1500, 460, 60, 8, "#3a3f4a", 10); for (let i = 0; i < 6; i++) box(712 + i * 74, 1512, 44, 34, 4, i % 2 ? "#fff" : "#e53935", 0); [745, 1050].forEach((x) => { box(x - 45, 1540, 120, 110, 30, "#1d2027", 10); }); letra("CARGA LARGA", 846, 1360, 34, "#fff");
  // cara en el costado (comprimida por la perspectiva): chupa con la boca
  en(592, 890, [0.62, 1], -0.0, () => { [-1, 1].forEach((d) => { elip(d * 66 - 10, -60 + d * 8, 50, 66, "#fff", 9); circ(d * 66 - 28, -44 + d * 8, 24, OUT); circ(d * 66 - 34, -54 + d * 8, 8, "#fff"); }); [-1, 1].forEach((d) => en(d * 66 - 10, -150 + d * 10, 1, d * 0.3, () => box(-48, -9, 96, 18, 9, OUT, 0))); const r = 44 + 34 * k; elip(-24, 140, r * 1.25, r * 1.5 + Math.sin(t * 22) * 6 * k, "#ff9ab0", 10); elip(-24, 140, r * 0.8, r * 1.0, "#3a0d18", 7); }); ctx.restore(); }
function succion(t, k, x0, y0, x1, y1) { if (k <= 0) return; for (let i = 0; i < 16; i++) { const u = (t * 1.7 + i / 16) % 1, off = (rnd(i) - 0.5) * 560 * (1 - u), a = Math.sin(u * Math.PI) * k; alfa(a, () => trazo((c) => { const px = lerp(x0, x1, u), py = lerp(y0, y1, u) + off; c.moveTo(px, py); c.quadraticCurveTo(px + 50, py - off * 0.12 + 16, px + 95 * (1 - u * 0.5), py - off * 0.26); }, 17 - u * 8, i % 3 ? "#fff" : AZ)); } }
// vistas desde arriba
function motoTop(x, y, s, ang, t, o = {}) { en(x, y, s, ang, () => { box(-52, -196, 130, 420, 60, "rgba(0,0,0,0.25)", 0); box(-24, -214, 48, 120, 24, "#1d2027", 8); box(-26, 100, 52, 120, 24, "#1d2027", 8); P((c) => { c.moveTo(-34, -120); c.quadraticCurveTo(0, -160, 34, -120); c.lineTo(46, -20); c.lineTo(26, 150); c.lineTo(-26, 150); c.lineTo(-46, -20); c.closePath(); }, lg(-46, 0, 46, 0, "#ff5a4d", "#b81f1f"), 9); tubo([[-110, -104], [-40, -128], [40, -128], [110, -104]], 14, "#4a4f5c"); [-1, 1].forEach((d) => { elip(d * 128, -140, 26, 14, "#9fc4e0", 6, d * 0.2); tubo([[d * 58, 10], [d * 104, -44], [d * 100, -100]], 34, "#2f5fc4"); disc(d * 100, -104, 20, "#14161c", 6); tubo([[d * 34, 70], [d * 70, 30], [d * 56, 90]], 34, "#1f2330"); });
  elip(0, 26, 78, 52, "#3b6bd6", 9); box(-22, 70, 44, 90, 14, "#23262d", 7); disc(0, 0, 50, rg(0, 0, 50, "#fff", "#ff8a3d", "#d9601a"), 9); trazo((c) => { c.moveTo(0, -44); c.lineTo(0, 44); }, 13, "#fff"); P((c) => c.arc(0, -6, 42, -2.5, -0.64), null, 12, "#232a38"); }); }
function mulaTop(x, y, s, t, mood, o = {}) { en(x, y, s, o.ang || 0, () => { // frente en y = 0, tráiler hacia abajo
  box(-150, 20, 350, 1340, 40, "rgba(0,0,0,0.25)", 0); [[330], [470], [980], [1120]].forEach(([q]) => [-1, 1].forEach((d) => box(d * 172 - 20, q, 40, 110, 14, "#1d2027", 7))); box(-60, 240, 120, 120, 10, "#3a3f4a", 8);
  box(-160, 330, 320, 980, 22, lg(-160, 0, 160, 0, "#ff8a5e", "#e0523a", "#c93a2e"), 11); for (let i = 0; i < 7; i++) seg([-140, 420 + i * 130], [140, 420 + i * 130], 8, "rgba(120,20,10,0.35)"); trazo((c) => { c.moveTo(-128, 366); c.lineTo(-128, 1270); }, 12, "rgba(255,255,255,0.3)");
  box(-150, 10, 300, 270, 54, lg(0, 10, 0, 280, "#ffb13d", "#e07a12"), 11); box(-120, 26, 240, 110, 34, "#fff", 8); [-1, 1].forEach((d) => { box(d * 168 - 24, 70, 48, 34, 12, "#23262d", 7); circ(d * 118, 18, 17, "#fff6c4"); }); cara(0, 86, 100, t, mood, { look: o.look || [0, -0.6] }); box(-100, 170, 200, 80, 18, "rgba(255,255,255,0.28)", 6); }); }
function viaTop(scroll, x0 = 120, x1 = 960) { ctx.fillStyle = "#79c56e"; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { const y = ((i * 190 + scroll * 1) % 2280) - 200; [30, 1050].forEach((x, j) => { disc(x + (i % 3) * 12 * (j ? 1 : -1), y + j * 90, 58, rg(x, y + j * 90, 58, "#8ee089", "#3f9a51"), 8); }); }
  ctx.fillStyle = lg(x0, 0, x1, 0, "#4a4f5c", "#5d6373", "#4a4f5c"); ctx.fillRect(x0, 0, x1 - x0, H); [x0, x1].forEach((x) => { seg([x, 0], [x, H], 16, OUT); seg([x, 0], [x, H], 8, "#fff"); }); for (let i = -1; i < 11; i++) box(500, i * 200 + (scroll % 200), 18, 110, 8, "#ffd23f", 0); }

// 1 · gancho: la mula con boca de aspiradora jala a la moto
SH.r80_gancho = (t, lt, sc) => {
  const osc = 0.55 + 0.45 * Math.sin(lt * 4.4), kc = clamp(lt / 0.35), kn = tk("imaginando.", sc, lt, -0.3, 0.35), pull = kc * (0.55 + 0.45 * osc) * (1 - kn * 0.2);
  sacude(lt, 0.15, 0.4, 14, () => cam(lerp(1, 1.09, easeInOut(clamp(lt / 3.5))), 480, 1100, () => { via(t, 420); mulaTras(t, pull); const mx = lerp(215, 318, pull); motoTras(mx, 1700, 1.02, 0.05 + pull * 0.15, t, { cabeza: pull * 0.25 }); succion(t, pull, 60, 960, 560, 1030); }));
  if (kn <= 0) { letra("¿EL CAMIÓN", 470, 450, 84, "#fff", { rot: -0.03 }); letra("TE CHUPA?", 470, 560, 124 + Math.sin(lt * 9) * 3, "#ffd23f", { rot: -0.03 }); } else letra("¡NO ES TU IMAGINACIÓN!", 540, 500, 72, "#ffd23f", { k: kn, rot: -0.03 });
};
// 2 · adelante: desde arriba, el camión empuja una ola de aire
SH.r80_adelante = (t, lt, sc) => {
  const ke = tk("empuja", sc, lt, -0.15, 0.4), ka = tk("avienta", sc, lt, -0.1, 0.45), sc0 = t * 900; viaTop(sc0); const mx = lerp(330, 205, backOut(ka));
  mulaTop(730, 1000, 1, t, "esfuerzo"); // ola de aire en la trompa
  if (ke > 0) for (let i = 0; i < 4; i++) { const u = (t * 1.3 + i / 4) % 1, r = 150 + u * 330; alfa((1 - u) * ke, () => { trazo((c) => c.arc(730, 1090, r, Math.PI * 1.08, Math.PI * 1.92), 30 - u * 14, AZ); trazo((c) => c.arc(730, 1090, r + 4, Math.PI * 1.15, Math.PI * 1.6), 8, "#fff"); }); }
  if (ke > 0) [[-2.5, 610], [-1.57, 730], [-0.64, 850]].forEach(([a, x], i) => { const k = backOut(clamp(ke * 1.6 - i * 0.2)), p = Math.sin(t * 14) * 10; if (k > 0) en(x, 930 + (i === 1 ? -20 : 0), k, 0, () => flecha(Math.cos(a) * (40 + p), Math.sin(a) * (40 + p), a, 170, 46, "#fff")); });
  if (ka > 0) flecha(lerp(560, 470, ka), 860, Math.PI, 190, 60, "#ff5a5f"); motoTop(mx, 850, 0.98, -ka * 0.2 + Math.sin(t * 30) * 0.05 * ka, t);
  letra("ADELANTE:", 540, 470, 76, "#fff", { k: clamp(lt / 0.25), rot: -0.02 }); letra("¡TE EMPUJA!", 540, 580, 112, "#ff8a7a", { k: ka, rot: -0.03 });
};
// 3 · al lado: el aire pasa rapidísimo, baja la presión y te jala
SH.r80_lado = (t, lt, sc) => {
  const kr = tk("rapidísimo,", sc, lt, -0.3, 0.4), kp = tk("presión,", sc, lt, -0.3, 0.4), kj = tk("jala", sc, lt, -0.15, 0.45); cam(1.16, 470, 1200, () => { viaTop(t * 1100, 90, 980); mulaTop(770, 530, 1.08, t, "picaro", { look: [-1, 0] }); const g = ctx.createLinearGradient(300, 0, 600, 0); g.addColorStop(0, "rgba(90,200,255,0)"); g.addColorStop(1, `rgba(90,200,255,${0.15 + 0.5 * kr})`); ctx.fillStyle = g; ctx.fillRect(300, 640, 297, 1280);
    for (let i = 0; i < 28; i++) { const x = 440 + rnd(i) * 145, L = 130 + rnd(i + 1) * 190, y = ((rnd(i + 2) * 1600 + t * (1500 + 1500 * kr)) % 1700) + 420; alfa(0.35 + 0.6 * kr, () => trazo((c) => { c.moveTo(x, y); c.lineTo(x, y + L); }, 7 + rnd(i + 3) * 7, i % 3 ? AZ : "#fff")); }
    const mx = lerp(290, 425, easeInOut(kj)) + Math.sin(t * 26) * 5 * kj; if (kj > 0) [980, 1200, 1420].forEach((y, i) => flecha(lerp(70, 150, kj) + Math.sin(t * 12 + i) * 12, y, 0, 130, 40, "#ff5a5f")); motoTop(mx, 1200, 1.02, kj * 0.2, t); });
  letra("AL LADO:", 300, 470, 72, "#fff", { k: clamp(lt / 0.25), rot: -0.02 }); if (kj <= 0) { letra("MENOS", 300, 590, 100, AZ, { k: kp, rot: -0.03 }); letra("PRESIÓN", 300, 700, 100, AZ, { k: kp, rot: -0.03 }); } else letra("¡TE JALA!", 300, 600, 102, "#ff8a7a", { k: kj, rot: -0.03 });
};
// 4 · los dos golpes, en horizontal, como un combo de boxeo
SH.r80_golpes = (t, lt, sc) => {
  const k1 = tk("chupa,", sc, lt, -0.3, 0.4), kv = clamp((lt - tt("chupa,", sc, 0.1)) / 1.5), k2 = tk("empujón.", sc, lt, -0.45, 0.35), kd = tk("Dos", sc, lt, -0.1, 0.35); ctx.fillStyle = "#79c56e"; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) { const x = ((i * 220 - t * 700) % 1760 + 1760) % 1760 - 250; disc(x, 690, 66, rg(x, 690, 66, "#8ee089", "#3f9a51"), 8); disc(x + 90, 1700, 72, rg(x + 90, 1700, 72, "#8ee089", "#3f9a51"), 8); }
  ctx.fillStyle = lg(0, 780, 0, 1600, "#4a4f5c", "#5d6373", "#4a4f5c"); ctx.fillRect(0, 780, W, 820); [780, 1600].forEach((y) => { seg([0, y], [W, y], 16, OUT); seg([0, y], [W, y], 8, "#fff"); }); for (let i = 0; i < 7; i++) box(((i * 220 - t * 900) % 1540 + 1540) % 1540 - 200, 1130, 120, 18, 8, "#ffd23f", 0);
  sacude(lt, tt("empujón.", sc, -0.35), 0.5, 20, () => { mulaTop(850, 1370, 0.86, t, k2 > 0 ? "bravo" : "picaro", { ang: Math.PI / 2, look: [-0.8, -0.8] }); const mx = lerp(250, 905, easeInOut(kv)), my = 990 + Math.sin(clamp(k1) * Math.PI * 0.5) * 90 * (1 - clamp(kv * 1.4)) - backOut(k2) * 95;
    if (k1 > 0 && kv < 0.8) for (let i = 0; i < 3; i++) flecha(mx - 90 + i * 90, 830 + Math.sin(t * 14 + i) * 10, Math.PI / 2, 90, 32, AZ);
    motoTop(mx, my, 0.8, Math.PI / 2 + (k1 > 0 && kv < 0.6 ? 0.16 : 0) - k2 * 0.24, t);
    if (k2 > 0) en(960, lerp(1330, 1130, backOut(k2)), 1.05, 0, () => { P((c) => { c.moveTo(-56, 60); c.quadraticCurveTo(-96, -60, -10, -84); c.quadraticCurveTo(92, -80, 74, 16); c.lineTo(58, 60); c.closePath(); }, rg(0, -10, 100, "#fff", AZ, "#3fa8dc"), 10); box(-50, 54, 104, 38, 12, "#fff", 8); }); });
  const num = (n, s, x, y, k, col) => { if (k <= 0) return; en(x, y, backOut(k), -0.03, () => { disc(0, 0, 70, col, 11); letra(n, 0, 4, 96, "#fff"); letra(s, 0, 116, 58, "#fff"); }); }; if (kd <= 0) { num("1", "TE CHUPA", 270, 500, k1, "#2f8fd6"); num("2", "TE EMPUJA", 780, 500, k2, "#e53935"); } else letra("¡2 GOLPES SEGUIDOS!", 540, 520, 84 + Math.sin(t * 18) * 4, "#ffd23f", { k: kd, rot: -0.04 });
};
// 5 · pásalo con espacio
SH.r80_espacio = (t, lt, sc) => {
  const ke = tk("espacio,", sc, lt, -0.35, 0.4), mx = lerp(300, 175, easeInOut(clamp(lt / 0.8))); via(t, 420, 1.5); mulaTras(t, 0.1, 60); motoTras(mx, 1690, 0.98, -0.05 * Math.sin(clamp(lt / 0.8) * Math.PI), t);
  if (ke > 0) { const y = 1450, a = 350, b = lerp(a, 690, easeOut(ke)); ctx.save(); trazo((c) => { c.moveTo(a, y); c.lineTo(b, y); }, 34, OUT); trazo((c) => { c.moveTo(a, y); c.lineTo(b, y); }, 18, "#2ee56f"); flecha(a + 60, y, Math.PI, 90, 40, "#2ee56f"); flecha(b - 60, y, 0, 90, 40, "#2ee56f"); ctx.restore(); }
  letra("PÁSALO CON", 540, 460, 80, "#fff", { k: clamp(lt / 0.25), rot: -0.02 }); letra("ESPACIO", 540, 575, 128, "#2ee56f", { k: ke, rot: -0.03 });
};
// 6 · manubrio firme pero sin apretarlo: el puño y el "apretómetro"
SH.r80_firme = (t, lt, sc) => {
  const ks = tk("apretarlo,", sc, lt, -0.7, 0.6), ap = lerp(0.95, 0.42, easeInOut(ks)), tb = (1 - ks) * 5; ctx.fillStyle = lg(0, 0, 0, H, "#0f6a72", "#083a48"); ctx.fillRect(0, 0, W, H); speedLines(t, 0.35); ctx.save(); ctx.translate(Math.sin(t * 70) * tb, Math.cos(t * 61) * tb);
  tubo([[1140, 1180], [820, 1200]], 60, lg(0, 1150, 0, 1240, "#e6e9ef", "#7c8390"), 10); box(130, 1120, 700, 160, 60, lg(0, 1120, 0, 1280, "#4a4f5c", "#1d2027"), 12); for (let i = 0; i < 12; i++) seg([170 + i * 54, 1150], [170 + i * 54, 1250], 9, "#14161c"); disc(130, 1200, 88, "#5a606c", 11); tuboP((c) => { c.moveTo(860, 1130); c.quadraticCurveTo(700, 960, 330, 985); }, 26, "#c9ced6", 8); // maneta
  P((c) => { c.moveTo(250, 1920); c.lineTo(300, 1480); c.lineTo(690, 1480); c.lineTo(780, 1920); }, lg(250, 0, 780, 0, "#4b7be0", "#2a52ab"), 12); box(278, 1430, 436, 90, 30, "#ffd23f", 10); box(270, 1110, 450, 360, 110, lg(0, 1110, 0, 1470, "#6b7285", "#363c4c"), 12); // guante
  const c1 = lerp(26, 0, ks); for (let i = 0; i < 4; i++) { const x = 284 + i * 108; box(x + c1 * 0.2, 1040 + (1 - ap) * 30, 104 - c1 * 0.3, 250, 50, lg(0, 1040, 0, 1290, "#838ba0", "#4a5166"), 11); box(x + 20, 1086 + (1 - ap) * 30, 62, 50, 18, "#a7aec0", 6); } box(620, 1270, 230, 100, 50, lg(0, 1270, 0, 1370, "#838ba0", "#4a5166"), 11);
  cara(490, 1385, 84, t, ks > 0.5 ? "feliz" : "esfuerzo", { ink: "#fff" }); ctx.restore(); letra("FUERZA", 950, 1090, 42, "#fff"); if (ks < 0.5) for (let i = 0; i < 6; i++) { const a = Math.PI + (i + 0.5) / 6 * Math.PI; seg([490 + Math.cos(a) * 330, 1120 + Math.sin(a) * 170], [490 + Math.cos(a) * 400, 1120 + Math.sin(a) * 230], 13, "#ff8a7a"); }
  // medidor de apretón
  box(900, 640, 100, 520 - 120, 36, "#0b1626", 10); [["#ff5a5f", 0], ["#2ee56f", 1], ["#5fb4ff", 2]].forEach(([c, i]) => box(916, 660 + i * 122, 68, 114, 14, c, 0)); const py = lerp(690, 838, easeInOut(ks)); poly([[890, py], [830, py - 34], [830, py + 34]], "#fff", 8);
  letra("FIRME", 440, 490, 130, "#fff", { k: tk("firme", sc, lt, -0.5, 0.35), rot: -0.03 }); letra("SIN APRETAR", 440, 630, 88, "#2ee56f", { k: ks, rot: -0.03 });
};
// 7 · nunca te quedes al lado: la zona roja
SH.r80_nunca = (t, lt, sc) => {
  viaTop(t * 1000); mulaTop(730, 610, 1, t, "bravo", { look: [-1, 0.6] }); const p = Math.sin(t * 12) > 0; ctx.save(); rr(150, 860, 390, 950, 40); ctx.clip(); ctx.fillStyle = p ? "rgba(229,57,53,0.55)" : "rgba(229,57,53,0.35)"; ctx.fillRect(150, 860, 390, 950); for (let i = -2; i < 14; i++) { ctx.fillStyle = "rgba(255,210,63,0.35)"; ctx.beginPath(); const y = 860 + i * 120 + (t * 120) % 120; ctx.moveTo(150, y); ctx.lineTo(540, y - 200); ctx.lineTo(540, y - 150); ctx.lineTo(150, y + 50); ctx.fill(); } ctx.restore(); box(150, 860, 390, 950, 40, null, 12, "#ff5a5f");
  const k = easeIn(clamp((lt - 0.35) / 0.8)), y = lerp(1480, 330, k); if (k > 0) for (let i = 0; i < 4; i++) trazo((c) => { c.moveTo(270 + i * 48, y + 260); c.lineTo(270 + i * 48, y + 420 + rnd(i) * 160); }, 10, "rgba(255,255,255,0.75)"); motoTop(342, y, 0.98, 0, t);
  letra("AQUÍ NO", 345, 1290, 84, "#fff", { k: clamp((lt - 0.45) / 0.3), rot: -0.04 }); if (y > 650) letra("NO TE QUEDES", 540, 500, 100, "#ff8a7a", { k: clamp(lt / 0.25), rot: -0.03 }); else letra("¡PASA Y YA!", 700, 440, 84, "#2ee56f", { k: clamp((lt - 0.95) / 0.3), rot: -0.03 });
};
// 8 · cierre: la mula con orejas y la moto pegada como imán de nevera
SH.r80_cta = (t, lt, sc) => {
  const kp = tk("pega", sc, lt, -0.3, 0.3); ctx.fillStyle = lg(0, 0, 0, 1400, "#ff9f6b", "#ffe9b8"); ctx.fillRect(0, 0, W, H); disc(200, 640, 90, "#fff3c0", 0); P((c) => { c.moveTo(0, H); for (let x = 0; x <= W; x += 30) c.lineTo(x, 1290 - 130 * Math.abs(Math.sin((x + lt * 200) * 0.005))); c.lineTo(W, H); }, "#d9825b", 8); ctx.fillStyle = lg(0, 1520, 0, H, "#5a606e", "#363a45"); ctx.fillRect(0, 1520, W, H); trazo((c) => { c.moveTo(0, 1520); c.lineTo(W, 1520); }, 10, OUT); for (let i = 0; i < 6; i++) box(((i * 260 - lt * 1100) % 1560 + 1560) % 1560 - 220, 1740, 150, 18, 9, "#ffd23f", 0);
  ctx.save(); ctx.translate(0, Math.sin(t * 16) * 4); elip(500, 1660, 560, 26, "rgba(0,0,0,0.35)"); trazo((c) => { c.moveTo(20, 1180); c.quadraticCurveTo(-70, 1240 + Math.sin(t * 9) * 40, 10, 1360); }, 34, OUT); trazo((c) => { c.moveTo(20, 1180); c.quadraticCurveTo(-70, 1240 + Math.sin(t * 9) * 40, 10, 1360); }, 18, "#7a4a2a"); // cola de mula
  box(30, 1510, 960, 44, 10, "#3a3f4a", 9); box(20, 830, 680, 680, 26, lg(0, 830, 0, 1510, "#ff8a5e", "#d9472f"), 12); for (let i = 1; i < 6; i++) seg([20 + i * 113, 860], [20 + i * 113, 1480], 8, "rgba(120,20,10,0.25)");
  P((c) => { c.moveTo(730, 1520); c.lineTo(730, 1010); c.quadraticCurveTo(740, 960, 800, 960); c.lineTo(900, 960); c.quadraticCurveTo(940, 970, 960, 1120); c.lineTo(1000, 1240); c.quadraticCurveTo(1030, 1260, 1028, 1320); c.lineTo(1028, 1520); c.closePath(); }, lg(0, 960, 0, 1520, "#ffb13d", "#e07a12"), 12); poly([[800, 1000], [896, 1000], [936, 1190], [800, 1190]], "#dff4ff", 9); cara(866, 1094, 74, t, "picaro", { look: [-1, 0], piel: "#ffb13d" }); box(940, 1340, 100, 60, 14, "#fff", 8); for (let i = 1; i < 5; i++) seg([940 + i * 20, 1346], [940 + i * 20, 1394], 5, OUT); circ(1004, 1290, 22, "#fff6c4");
  [[800, -0.25], [868, 0.12]].forEach(([x, a]) => en(x, 960, 1, a + Math.sin(t * 6 + x) * 0.1, () => { P((c) => { c.moveTo(-28, 10); c.quadraticCurveTo(-52, -140, 0, -200); c.quadraticCurveTo(52, -140, 28, 10); }, "#8a5a34", 10); P((c) => { c.moveTo(-10, -10); c.quadraticCurveTo(-24, -110, 0, -150); c.quadraticCurveTo(24, -110, 10, -10); }, "#ffb8a0", 0); }));
  [130, 270, 560, 690, 900].forEach((x) => { disc(x, 1580, 82, "#1d2027", 11); disc(x, 1580, 40, "#c9ced6", 8); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + lt * 12; circ(x + Math.cos(a) * 24, 1580 + Math.sin(a) * 24, 6, "#3a3f4a"); } });
  const mk = easeIn(clamp(lt / 0.35)); en(355, lerp(1900, 1420, mk), lerp(1.3, 0.8, mk), -0.14 + Math.sin(t * 20) * 0.02, () => { moto(0, 0, 1, { sombra: false, ang: lt * 16, piloto: true, luz: true, cabeza: -0.3, col: "#2f7fd6", dark: "#1c4f94", casco: "#ffd23f" }); }); ctx.restore();
  // imán de herradura gigante detrás del chiste
  en(355, 720, backOut(clamp((lt - 0.3) / 0.35)), Math.PI + Math.sin(t * 7) * 0.05, () => { trazo((c) => { c.moveTo(-96, -70); c.lineTo(-96, 0); c.arc(0, 0, 96, Math.PI, 0, true); c.lineTo(96, -70); }, 80, OUT); trazo((c) => { c.moveTo(-96, -40); c.lineTo(-96, 0); c.arc(0, 0, 96, Math.PI, 0, true); c.lineTo(96, -40); }, 60, "#e53935"); [-96, 96].forEach((x) => box(x - 31, -104, 62, 60, 4, "#eef1f5", 0)); });
  letra("¡PEGADO!", 700, 540, 104, "#fff", { k: kp, rot: 0.05 });
};
sinTitulo("r80_gancho", 0.6);
})();
