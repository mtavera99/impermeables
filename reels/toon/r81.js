// Reel 81 — "¿Apagas la moto con el botón rojo?" Clásico sin muñeco, no vende.
// Mundo propio: EL BOTÓN ROJO con cara, en el mando derecho del manubrio, y la llave olvidada en ON.
// Recurso central: primeros planos del mando + la calle de noche a día. Cierre: el botón chismoso y el motero con la boca de cremallera.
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
const mezcla = (a, b, k) => "#" + [1, 3, 5].map((i) => { const p = parseInt(a.slice(i, i + 2), 16), q = parseInt(b.slice(i, i + 2), 16); return Math.round(p + (q - p) * clamp(k)).toString(16).padStart(2, "0"); }).join("");
function boton(x, y, s, t, o = {}) { const p = o.press || 0; en(x, y, s, o.rot || 0, () => { box(-152, -176, 304, 352, 56, lg(0, -176, 0, 176, "#3a3f4a", "#121419"), 11); const d = 16 * (1 - p);
  box(-122, -140, 244, 290, 44, "#6d0f14", 9); box(-122, -148 - d + 14, 244, 280, 44, lg(0, -150, 0, 140, "#ff7468", "#e5282c", "#b0171c"), 10); trazo((c) => { c.moveTo(-92, -112 - d + 14); c.lineTo(20, -112 - d + 14); }, 14, "rgba(255,255,255,0.6)"); cara(0, 4 - d, 108, t, o.mood || "feliz", { look: o.look, piel: "#e5282c" });
  if (o.pena) [-1, 1].forEach((k) => elip(k * 82, 34 - d, 24, 15, "rgba(255,190,190,0.85)")); }); }
// mando derecho visto por el motero: tubo, carcasa con el botón, puño del acelerador y maneta
function mandoDer(t, o = {}) { tubo([[-60, 1180], [330, 1200]], 74, lg(0, 1140, 0, 1240, "#e6e9ef", "#7c8390"), 11); tuboP((c) => { c.moveTo(470, 1010); c.quadraticCurveTo(620, 860, 1130, 850); }, 34, lg(0, 850, 0, 1010, "#eef1f5", "#9aa1ae"), 9); disc(470, 1010, 44, "#5a606c", 10);
  box(690, 1100, 460, 210, 70, lg(0, 1100, 0, 1310, "#4a4f5c", "#1d2027"), 12); for (let i = 0; i < 9; i++) seg([740 + i * 44, 1134], [740 + i * 44, 1276], 10, "#14161c"); box(640, 1076, 66, 258, 26, "#5a606c", 11);
  box(210, 930, 440, 540, 70, lg(210, 930, 650, 1470, "#4d5362", "#1f222b"), 13); trazo((c) => { c.moveTo(250, 1000); c.lineTo(250, 1390); }, 12, "rgba(255,255,255,0.2)"); [[258, 976], [602, 976], [258, 1424], [602, 1424]].forEach(([x, y]) => { disc(x, y, 16, "#8f96a3", 5); seg([x - 8, y - 6], [x + 8, y + 6], 5, OUT); });
  boton(430, 1190, 1.12, t, o.boton || {}); }
function guante(t, k, o = {}) { const c1 = o.c1 || "#6b7285", c2 = o.c2 || "#363c4c", x0 = lerp(420, 0, k); en(x0, 0, 1, 0, () => { P((c) => { c.moveTo(1180, 1960); c.lineTo(820, 1960); c.lineTo(800, 1500); c.lineTo(1180, 1440); }, o.manga || "#2f5fc4", 12); box(770, 1120, 330, 400, 110, lg(0, 1120, 0, 1520, c1, c2), 12); for (let i = 0; i < 4; i++) box(778 + i * 82, 1040, 80, 230, 40, lg(0, 1040, 0, 1270, "#838ba0", c1), 10);
    const px = lerp(720, 545, o.dedo === undefined ? 1 : o.dedo), py = lerp(1420, 1300, o.dedo === undefined ? 1 : o.dedo); tubo([[850, 1430], [px, py]], 78, c1, 10); trazo((c) => { c.moveTo(px + 6, py - 18); c.lineTo(px + 46, py - 2); }, 12, "rgba(255,255,255,0.35)"); }); }
const fondoRayos = (c1, c2, x, y, t, a = 0.1) => { ctx.fillStyle = lg(0, 0, 0, H, c1, c2); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { ctx.save(); ctx.translate(x, y); ctx.rotate(i * TAU / 14 + t * 0.12); ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1800, -190); ctx.lineTo(1800, 190); ctx.fill(); ctx.restore(); } };
function calle(t, pan, dia, cielo) { const N = (d, n) => mezcla(n, d, dia); ctx.fillStyle = lg(0, 0, 0, 1350, N("#4aaeea", "#0f1538"), N("#ffe3b8", "#3b3470")); ctx.fillRect(0, 0, W, H); if (dia < 0.6) alfa(1 - dia * 1.6, () => { for (let i = 0; i < 46; i++) circ(rnd(i) * W, rnd(i + 9) * 900, 2 + rnd(i + 2) * 3, "#fff"); });
  if (cielo) cielo(); for (let i = -1; i < 5; i++) { const b = Math.floor(pan / 370) + i, x = b * 370 - pan, j = ((b % 5) + 5) % 5, h = 480 + (j % 3) * 70, col = ["#f4a259", "#5fb4ff", "#e76f51", "#8ac926", "#c77dff"][j]; box(x, 1400 - h, 350, h, 8, N(col, "#3a3a66"), 9); poly([[x - 20, 1400 - h], [x + 370, 1400 - h], [x + 340, 1330 - h], [x + 10, 1330 - h]], N("#a8452f", "#2a2244"), 9); box(x + 40, 1230, 100, 170, 8, N("#7a4a2a", "#241c38"), 8); circ(x + 122, 1320, 7, "#ffd23f"); [[190, 1220], [60, 1440 - h], [200, 1440 - h]].forEach(([dx, y], q) => { box(x + dx, y, 104, 96, 6, dia < 0.5 && (q + j) % 2 ? "#ffd98a" : N("#dff4ff", "#20264a"), 7); seg([x + dx + 52, y], [x + dx + 52, y + 96], 6, OUT); }); }
  ctx.fillStyle = N("#d5d9e0", "#4a4a70"); ctx.fillRect(0, 1400, W, 90); trazo((c) => { c.moveTo(0, 1400); c.lineTo(W, 1400); }, 9, OUT); ctx.fillStyle = lg(0, 1490, 0, H, N("#5d6373", "#2c2e4a"), N("#363a45", "#171830")); ctx.fillRect(0, 1490, W, H); trazo((c) => { c.moveTo(0, 1490); c.lineTo(W, 1490); }, 9, OUT); for (let i = 0; i < 6; i++) box(((i * 260 - pan) % 1560 + 1560) % 1560 - 220, 1740, 150, 18, 9, N("#ffd23f", "#8a7a3a"), 0); }
// el motero sin casco, de lado; pose: "empuja" | "camina"
function tipo(x, y, s, t, o = {}) { const paso = Math.sin(t * (o.v || 8)); en(x, y, s, 0, () => { elip(0, 4, 120, 16, "rgba(0,0,0,0.3)"); const em = o.pose === "empuja", hx = em ? 70 : 0, cad = [0, -300]; [[-1, "#1f3a70"], [1, "#2f5aa8"]].forEach(([d, col]) => { const q = paso * d; tubo([cad, [cad[0] + 40 * q + (em ? 22 : 10), -160], [cad[0] + 100 * q - (em ? 40 : 0), -22]], 52, col); box(cad[0] + 100 * q - (em ? 74 : 34), -40, 108, 42, 18, "#f4f4f4", 7); });
  tubo([[0, -320], [hx, -530]], 100, "#ff8a3d"); trazo((c) => { c.moveTo(-26, -340); c.lineTo(hx - 34, -510); }, 12, "rgba(255,255,255,0.35)"); if (em) { tubo([[hx, -520], [hx + 80, -450], [hx + 170, -440]], 38, "#f1bf98"); disc(hx + 172, -440, 22, "#f1bf98", 6); } else { tubo([[0, -510], [40 + paso * 30, -410], [80 + paso * 40, -330]], 38, "#f1bf98"); disc(100 + paso * 40, -262, 66, "#ffd23f", 9); box(100 + paso * 40, -290, 62, 36, 14, "#232a38", 6); }
  tubo([[hx + 6, -560], [hx + 14, -590]], 46, "#d9966f"); disc(hx + 24, -660, 82, rg(hx + 24, -660, 82, "#ffd7b5", "#f1bf98"), 9); P((c) => { c.moveTo(hx - 58, -640); c.quadraticCurveTo(hx - 76, -760, hx + 30, -762); c.quadraticCurveTo(hx + 110, -756, hx + 104, -700); c.quadraticCurveTo(hx + 40, -716, hx + 10, -690); c.quadraticCurveTo(hx - 20, -660, hx - 58, -640); }, "#3a2a22", 8); disc(hx - 18, -650, 18, "#e9a97f", 6); elip(hx + 104, -646, 17, 13, "#f1bf98", 6); cara(hx + 54, -650, 56, t, o.mood || "feliz", { look: [1, 0] }); }); }

// 1 · gancho: el pulgar aplasta el botón; el botón tranquilo… y luego la sospecha
SH.r81_gancho = (t, lt, sc) => {
  const pr = clamp((lt - 0.12) / 0.14), kt = tk("Tranquilo,", sc, lt, -0.1, 0.35), kp = tk("problema", sc, lt, -0.25, 0.4), hunde = lt < 0.26 ? pr : 1 - clamp((lt - tt("Tranquilo,", sc, -0.2)) / 0.3); const c1 = mezcla(mezcla("#ffb02e", "#37c978", kt), "#4a1030", kp), c2 = mezcla(mezcla("#ff6a2e", "#0f8a52", kt), "#1a0616", kp);
  sacude(lt, 0.2, 0.45, 26, () => cam(lerp(1, 1.24, easeInOut(kp)), 430, 1190, () => { fondoRayos(c1, c2, 430, 1190, t); mandoDer(t, { boton: { press: hunde, mood: kp > 0 ? "picaro" : kt > 0 ? "feliz" : hunde > 0.5 ? "esfuerzo" : "susto", look: [0.7, 0.2] } }); guante(t, 1, { dedo: lerp(0.55, 1, hunde) * (1 - kt * 0.9) });
    if (lt > 0.2 && lt < 1.6) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.2, r = 240 + ((lt * 2) % 1) * 70; seg([430 + Math.cos(a) * r, 1190 + Math.sin(a) * r * 1.1], [430 + Math.cos(a) * (r + 60), 1190 + Math.sin(a) * (r + 60) * 1.1], 15, "#fff"); } }));
  if (kt <= 0) { letra("¿LA APAGAS CON", 540, 450, 82, "#fff", { rot: -0.03 }); letra("EL BOTÓN ROJO?", 540, 560, 106 + Math.sin(lt * 9) * 2, "#e5282c", { rot: -0.03, bcol: "#fff", borde: 24 }); } else if (kp <= 0) letra("NO LE DAÑA NADA ✓", 540, 540, 78, "#fff", { k: tk("daña", sc, lt, -0.2, 0.35), rot: -0.03 }); else letra("LO MALO VIENE DESPUÉS", 540, 540, 62, "#ff8a7a", { k: tk("haces", sc, lt, -0.2, 0.35), rot: -0.03 });
};
// 2 · emergencia: acelerador pegado, la moto desbocada; un toque y se calma
SH.r81_emergencia = (t, lt, sc) => {
  const kp = tk("pega", sc, lt, -0.2, 0.35), ka = tk("apagas", sc, lt, -0.1, 0.25), rt = lt; if (ka <= 0) {
    sacude(lt, 0, 9, 3 + kp * 16, () => { ctx.fillStyle = lg(0, 0, 0, 1400, kp > 0 ? "#ff5a3d" : "#ff9f4a", "#ffe0a0"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { const x = ((i * 260 - rt * (800 + kp * 1500)) % 1560 + 1560) % 1560 - 240; box(x, 980 - (i % 3) * 90, 210, 600, 8, "rgba(150,50,40,0.45)", 0); } ctx.fillStyle = lg(0, 1440, 0, H, "#5a606e", "#363a45"); ctx.fillRect(0, 1440, W, H); trazo((c) => { c.moveTo(0, 1440); c.lineTo(W, 1440); }, 10, OUT); for (let i = 0; i < 6; i++) box(((i * 260 - rt * (1200 + kp * 1600)) % 1560 + 1560) % 1560 - 220, 1740, 150 + kp * 60, 18, 9, "#ffd23f", 0); if (kp > 0) speedLines(t, 0.9);
      const wh = -easeOut(kp) * 0.3; en(330, 1690, 1, wh, () => { if (kp > 0) for (let i = 0; i < 6; i++) { const u = (t * 5 + i / 6) % 1; elip(-250 - 60 - u * 150, -140 + Math.sin(i * 3 + t * 30) * 10, 60 * (1 - u) + 12, 36 * (1 - u) + 6, ["#fff3a0", "#ffb02e", "#ff5a2e"][i % 3]); } moto(225, 0, 1.12, { ang: rt * 24, piloto: true, luz: true, bob: Math.sin(t * 50) * 4, cabeza: kp * -0.25, casco: "#2f7fd6", sombra: kp <= 0 }); }); });
    letra("EMERGENCIA", 540, 490, 124, "#fff", { k: tk("emergencia:", sc, lt, -0.25, 0.35), rot: -0.03 }); if (kp > 0) { en(830, 760, backOut(kp), Math.sin(t * 50) * 0.03, () => { disc(0, 0, 150, "#1d2027", 11); disc(0, 0, 124, "#fff", 6); trazo((c) => c.arc(0, 0, 100, -0.5, 0.75), 22, "#e53935"); for (let i = 0; i <= 8; i++) { const a = Math.PI * 0.75 + i / 8 * Math.PI * 1.5; seg([Math.cos(a) * 84, Math.sin(a) * 84], [Math.cos(a) * 108, Math.sin(a) * 108], 8, OUT); } const a = 0.55 + Math.sin(t * 60) * 0.1; seg([0, 0], [Math.cos(a) * 92, Math.sin(a) * 92], 13, "#e53935"); disc(0, 0, 15, OUT, 0); }); } return; }
  const r2 = lt - tt("apagas", sc, -0.1), ks = tk("soltar", sc, lt, -0.2, 0.35); sacude(r2, 0, 0.4, 30, () => { fondoRayos("#37b6c9", "#0c4a66", 430, 1190, t); mandoDer(t, { boton: { press: 1, mood: "bravo", look: [0, 0.2] } }); guante(t, 1, { dedo: 1 }); if (r2 < 0.5) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = 230 + r2 * 500; seg([430 + Math.cos(a) * r, 1190 + Math.sin(a) * r], [430 + Math.cos(a) * (r + 90), 1190 + Math.sin(a) * (r + 90)], 18, "#ffd23f"); } });
  letra("¡APAGADA!", 540, 500, 130, "#fff", { k: clamp(r2 / 0.25), rot: -0.04 }); if (ks > 0) { letra("sin soltar el manubrio", 540, 640, 70, "#ffd23f", { k: ks, rot: -0.02 }); alfa(ks, () => P((c) => c.ellipse(930, 1230, 240, 260, 0, 0, TAU), null, 14, "#ffd23f")); }
};
// 3 · te bajas feliz y la llave se queda en ON
SH.r81_llave = (t, lt, sc) => {
  const kd = tk("dejas", sc, lt, -0.15, 0.3); if (kd <= 0) { calle(t, 0, 0.35); const kb = tk("bajas,", sc, lt, -0.3, 0.3); moto(400, 1690, 1.12, { luz: true }); const x = lerp(560, 1010, clamp((lt - 0.2) / 1.9)); tipo(x, 1716, 0.94, t, { pose: "camina", mood: "feliz", v: 9 }); letra("¡LISTO, CHAO!", 520, 520, 104, "#ffd23f", { k: kb, rot: -0.04 }); for (let i = 0; i < 2; i++) { const u = (t * 0.8 + i / 2) % 1; alfa(1 - u, () => letra("♪", x + 40 + Math.sin(u * 8) * 26, 960 - u * 160, 80, "#fff")); } return; }
  const r2 = lt - tt("dejas", sc, -0.15), kl = tk("llave", sc, lt, -0.25, 0.35), ko = tk("on.", sc, lt, -0.2, 0.35); cam(lerp(1, 1.12, easeInOut(clamp(r2 / 1.0))), 540, 1080, () => { ctx.fillStyle = lg(0, 0, 0, H, "#3b2a6b", "#160f33"); ctx.fillRect(0, 0, W, H); box(-40, 700, 1160, 860, 80, lg(0, 700, 0, 1560, "#3a3f4a", "#1a1c24"), 12); disc(540, 1080, 330, lg(0, 750, 0, 1410, "#c9ced6", "#6f7683"), 13); disc(540, 1080, 262, "#23262d", 10); [["OFF", -1.0, "#8f96a3"], ["ON", 0.0, "#2ee56f"]].forEach(([s, a, c]) => { ctx.save(); if (s === "ON" && ko > 0) { ctx.shadowColor = c; ctx.shadowBlur = 40; } letra(s, 540 + Math.sin(a) * 206 - (s === "OFF" ? 20 : 0), 1080 - Math.cos(a) * 206, s === "ON" ? 88 : 62, c); ctx.restore(); });
    // llave metida, apuntando a ON, con llavero
    en(540, 1090, 1, Math.sin(t * 5) * 0.012, () => { disc(0, 0, 120, "#8f96a3", 10); box(-24, -128, 48, 256, 18, "#5a606c", 9); poly([[0, -166], [-30, -118], [30, -118]], "#ffd23f", 8); box(-104, -86, 208, 230, 66, lg(0, -86, 0, 144, "#3f7fe0", "#1f4a9c"), 11); cara(0, 26, 92, t, kl > 0 ? "triste" : "feliz", { look: [0, -0.8], ink: "#fff" }); trazo((c) => c.arc(0, 170, 40, 0, TAU), 22, OUT); trazo((c) => c.arc(0, 170, 40, 0, TAU), 9, "#ffd23f"); en(0, 208, 1, Math.sin(t * 4) * 0.22, () => { box(-14, 0, 28, 90, 10, "#a3161b", 8); box(-88, 84, 176, 96, 24, "#ff8a3d", 9); letra("MI MOTO", 0, 134, 38, "#fff"); }); });
    if (ko > 0) glow(540, 870, 300, "rgba(46,229,111,0.55)"); });
  letra("¿Y LA LLAVE?", 540, 490, 110, "#ffd23f", { k: kl, rot: -0.04 });
};
// 4 · la luz prendida toda la noche; al otro día, sin batería
SH.r81_luz = (t, lt, sc) => {
  const p = clamp((lt - 0.3) / (tt("día", sc, 0.1) - 0.3)), dia = easeInOut(clamp((p - 0.55) / 0.45)), kn = tk("no", sc, lt, -0.15, 0.4), n = kn > 0 ? 0 : lerp(1, 0.04, p); calle(t, 0, dia, () => { const q = clamp(p / 0.62); if (p < 0.64) en(lerp(650, 1010, q), 900 - Math.sin(q * Math.PI) * 240, 1, 0, () => { disc(0, 0, 74, "#fdf3c8", 9); circ(-20, -14, 13, "#e6d9a0"); circ(24, 20, 17, "#e6d9a0"); }); if (dia > 0.02) en(790, lerp(1200, 690, dia), 1, 0, () => { glow(0, 0, 280, "rgba(255,230,120,0.8)"); disc(0, 0, 90, "#ffe066", 9); cara(0, 0, 70, t, "feliz"); }); });
  const L = n; moto(470, 1690, 1.12, { luz: L > 0.03, luzK: 0.4 + L }); if (L > 0.03) alfa(L * 0.8, () => { const g = lg(700, 0, 1080, 0, "rgba(255,240,170,0.75)", "rgba(255,240,170,0)"); poly([[700, 1330], [1100, 1180], [1100, 1700], [700, 1350]], g, 0); });
  // pila indicadora
  en(330, 700, 1 + kn * 0.12 * Math.sin(kn * Math.PI), kn > 0 && kn < 1 ? Math.sin(lt * 60) * 0.05 : 0, () => { box(-210, -100, 420, 200, 36, "#14161c", 12); box(208, -44, 36, 88, 12, "#14161c", 10); if (n > 0.02) box(-186, -76, 372 * n, 152, 18, n > 0.5 ? "#2ee56f" : n > 0.25 ? "#ffd23f" : "#ff5a5f", 0); cara(0, -4, 96, t, kn > 0 ? "muerto" : n > 0.5 ? "feliz" : "triste", { ink: "#fff" }); });
  letra("TODA LA NOCHE", 540, 490, 90, "#fff", { k: tk("prendida,", sc, lt, -0.3, 0.35) * (kn > 0 ? 0 : 1), rot: -0.02 }); letra("¡SIN BATERÍA!", 540, 490, 104, "#ff5a5f", { k: kn, rot: -0.03, bcol: "#fff", borde: 24 });
};
// 5 · el clásico: empujándola tres cuadras
SH.r81_empuja = (t, lt, sc) => {
  const ke = tk("empujas", sc, lt, -0.3, 0.3), rt = Math.max(0, lt - tt("empujas", sc, -0.3)), pan = 600 + rt * 330; calle(t, ke > 0 ? pan : 600, 1); if (ke <= 0) { moto(470, 1690, 1.12, { bob: Math.sin(t * 34) * 5 * (Math.sin(lt * 8) > 0 ? 1 : 0) }); letra("EL CLÁSICO", 540, 500, 120, "#ffd23f", { k: clamp(lt / 0.3), rot: -0.04 }); const kn = tk("no", sc, lt, -0.1, 0.3); if (kn > 0) letra("ñi… ñi… ñi…", 560, 1010, 92, "#fff", { k: kn, rot: 0.04 + Math.sin(t * 40) * 0.02 }); return; }
  moto(700, 1700, 0.98, { ang: rt * 3.4 }); tipo(330, 1716, 1.0, t, { pose: "empuja", mood: "esfuerzo", v: 9 }); for (let i = 0; i < 6; i++) { const u = (t * 1.4 + i / 6) % 1, x = 400 - u * 150 - (i % 3) * 20, y = 960 - Math.sin(u * Math.PI) * 90 + u * 60; alfa(1 - u, () => P((c) => { c.moveTo(x, y - 24); c.quadraticCurveTo(x + 20, y + 6, x, y + 14); c.quadraticCurveTo(x - 20, y + 6, x, y - 24); }, "#7cc8ff", 5)); }
  const kt = tk("tres", sc, lt, -0.5, 0.9); [1, 2, 3].forEach((n, i) => { const k = clamp((kt * 3 - i) * 1.4); en(280 + i * 260, 640, k > 0 ? backOut(k) : 0.001, -0.04, () => { box(-104, -80, 208, 160, 24, "#1f8a4c", 10); box(-90, -66, 180, 132, 16, null, 6, "#fff"); letra("CDRA " + n, 0, 4, 40, "#fff", { borde: 0 }); }); if (k > 0) seg([280 + i * 260, 722], [280 + i * 260, 780], 12, OUT); });
};
// 6 · llega el mecánico: ERA EL BOTÓN
SH.r81_mecanico = (t, lt, sc) => {
  const km = tk("mecánico,", sc, lt, -0.35, 0.45), ke = tk("era", sc, lt, -0.1, 0.2), kb = tk("botón.", sc, lt, -0.15, 0.35); sacude(lt, tt("era", sc, 0), 0.7, 18, () => { fondoRayos("#6a5cff", "#2a1f7a", 430, 1190, t); mandoDer(t, { boton: { press: ke > 0 ? 0 : 1, mood: ke > 0 ? "picaro" : "susto", pena: ke > 0, look: [0.8, 0.3] } });
    // mano engrasada con el índice
    en(lerp(700, 0, easeOut(km)), 0, 1, 0, () => { P((c) => { c.moveTo(1180, 1980); c.lineTo(850, 1980); c.lineTo(830, 1560); c.lineTo(1180, 1500); }, "#2b6fae", 12); box(800, 1230, 330, 360, 100, lg(0, 1230, 0, 1590, "#f1bf98", "#d9966f"), 12); for (let i = 0; i < 3; i++) box(806 + i * 20, 1330 + i * 78, 190, 82, 40, "#f1bf98", 9); const tx = lerp(700, 585, ke > 0 ? 1 - clamp((lt - tt("era", sc, 0.1)) / 0.2) * 0.5 : clamp(km * 1.2)); tubo([[880, 1290], [tx, 1265]], 74, "#f1bf98", 10); box(tx - 34, 1240, 44, 34, 14, "#ffe3cf", 5); [[900, 1390, 40], [1010, 1300, 28], [790, 1286, 20], [1040, 1480, 34]].forEach(([x, y, r]) => elip(x, y, r, r * 0.6, "rgba(30,24,30,0.55)", 0, 0.4)); });
    if (ke > 0) for (let i = 0; i < 5; i++) { const u = (t * 2 + i / 5) % 1; alfa(1 - u, () => trazo((c) => c.arc(430, 1190, 230 + u * 260, 2.4, 3.9), 14, "#ffd23f")); } });
  if (ke <= 0) letra("LLEGA EL MECÁNICO…", 540, 500, 72, "#fff", { k: km, rot: -0.03 }); else { letra("CLIC… ¡BRUUUM!", 540, 470, 92, "#ffd23f", { k: clamp(ke), rot: -0.03 }); letra("¡ERA EL BOTÓN!", 540, 620, 116, "#fff", { k: kb, rot: -0.03 }); }
};
// 7 · cierre: el botón chismoso en el hombro y el motero con la boca de cremallera
SH.r81_cta = (t, lt, sc) => {
  const kn = tk("no", sc, lt, -0.15, 0.4), kc = tk("contar.", sc, lt, -0.2, 0.3), br = Math.sin(t * 3) * 6; fondoRayos("#ff9ab0", "#d9476b", 460, 1100, t, 0.12); en(430, br, 1, 0, () => { P((c) => { c.moveTo(-430, H + 60); c.quadraticCurveTo(-420, 1560, -170, 1500); c.lineTo(170, 1500); c.quadraticCurveTo(420, 1560, 470, H + 60); }, lg(0, 1500, 0, H, "#ff9a4d", "#d9601a"), 13); seg([0, 1540], [0, H], 12, OUT); box(-110, 1380, 220, 170, 50, "#e9a97f", 11);
    disc(0, 1130, 330, rg(0, 1130, 330, "#fff3c4", "#ffd23f", "#e09a1a"), 14); trazo((c) => { c.moveTo(0, 806); c.lineTo(0, 900); }, 50, "#fff"); P((c) => { c.ellipse(0, 1190, 262, 226, 0, 0, TAU); }, "#f1bf98", 12); [-1, 1].forEach((d) => elip(d * 170, 1262, 46, 28, "rgba(255,90,90,0.55)")); cara(0, 1180, 205, t, "susto", { look: [kn > 0 ? -1 : 1, 0.3] }); elip(0, 1312, 96, 84, "#f1bf98"); P((c) => { c.moveTo(-300, 1040); c.quadraticCurveTo(0, 860, 300, 1040); c.quadraticCurveTo(250, 960, 0, 940); c.quadraticCurveTo(-250, 960, -300, 1040); }, "#232a38", 10);
    // cremallera en la boca
    const z = lerp(-120, 120, easeInOut(kn)); trazo((c) => { c.moveTo(-126, 1316); c.quadraticCurveTo(0, 1334, 126, 1316); }, 12, OUT); for (let i = 0; i < 12; i++) { const x = -116 + i * 21; if (x < z) seg([x, 1300], [x, 1342], 9, "#c9ced6"); } box(z - 20, 1296, 40, 56, 10, "#ffd23f", 7); en(z, 1350, 1, Math.sin(t * 6) * 0.2, () => box(-9, 0, 18, 46, 8, "#ffd23f", 6)); });
  for (let i = 0; i < 4; i++) { const u = (t * 0.8 + i / 4) % 1, x = 150 + (i % 2) * 570, y = 980 + u * 260; alfa(1 - u, () => P((c) => { c.moveTo(x, y - 30); c.quadraticCurveTo(x + 24, y + 8, x, y + 18); c.quadraticCurveTo(x - 24, y + 8, x, y - 30); }, "#7cc8ff", 6)); }
  const kb = clamp((lt - 0.15) / 0.35); en(860, 1470 - Math.abs(Math.sin(t * 9)) * 24, backOut(kb) * 0.98, 0.08, () => { [-1, 1].forEach((d) => tubo([[d * 60, 170], [d * 66, 232]], 24, "#23262d", 7)); tubo([[-150, 30], [-240, -20], [-300, -70 + Math.sin(t * 14) * 12]], 26, "#23262d", 7); disc(-306, -78 + Math.sin(t * 14) * 12, 30, "#fff", 8); boton(0, 0, 0.96, t, { mood: "feliz", look: [-1, -0.2] }); });
  letra("¡FUE ÉL, FUE ÉL!", 560, 480, 96, "#ffd23f", { k: tk("pasó", sc, lt, -0.3, 0.3), rot: -0.04 }); letra("shhh…", 850, 640, 90, "#fff", { k: kc, rot: 0.08 });
};
sinTitulo("r81_gancho", 0.88);
})();
