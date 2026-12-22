// Reel 77 — "¿Prendes la moto dos minutos para que no se le baje la batería?" Clásico sin muñeco, no vende.
// Mundo propio: el garaje de la casa y LA PILA con cara, que vive debajo del sillín. Recurso central: su nivel de carga.
// Cierre: la moto empolvada bajo la carpa, con telarañas, mientras en la pared cuelga la postal de la playa.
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
const nivelCol = (n) => (n > 0.55 ? ["#7bf08f", "#1f9d55"] : n > 0.28 ? ["#ffe066", "#e09a1a"] : ["#ff8a7a", "#c62828"]);
function pila(x, y, s, t, o = {}) { const n = clamp(o.n === undefined ? 0.8 : o.n), [c1, c2] = nivelCol(n), g = o.gris; en(x, y, s, o.rot || 0, () => {
  if (o.sombra !== false) elip(0, 8, 210, 24, "rgba(0,0,0,0.3)");
  if (o.patas !== false) [-1, 1].forEach((d) => { tubo([[d * 80, -40], [d * 84, 0]], 18, "#3a3f4a", 6); elip(d * 96, 4, 34, 16, "#23262d", 6); });
  if (o.brazos) [-1, 1].forEach((d) => { const up = o.brazos === "arriba", w = Math.sin(t * 9 + d) * 10; tubo([[d * 186, -170], [d * 240, up ? -230 : -120], [d * (up ? 262 : 214), (up ? -300 : -60) + w]], 18, "#3a3f4a", 6); disc(d * (up ? 262 : 214), (up ? -306 : -52) + w, 22, "#f4f4f4", 6); });
  box(-190, -330, 380, 300, 28, lg(-190, 0, 190, 0, g ? "#8b8f98" : "#5a6272", g ? "#6b6f78" : "#2f3542"), 9);
  box(-204, -350, 408, 62, 18, lg(0, -350, 0, -288, g ? "#9a9ea8" : "#e5484d", g ? "#777b85" : "#9d1c22"), 9);
  [[-120, "#d23b3b", "+"], [120, "#2b2f38", "−"]].forEach(([bx, col, sg]) => { if (o.bornes !== false) { box(bx - 26, -392, 52, 46, 10, "#c9ced6", 7); } letra(sg, bx, -318, 46, "#fff", { borde: 0 }); });
  box(-162, -262, 324, 206, 20, "#14161c", 7); ctx.save(); rr(-156, -256, 312, 194, 16); ctx.clip(); const h = 194 * n; ctx.fillStyle = lg(0, -62 - h, 0, -62, c1, c2);
  ctx.beginPath(); ctx.moveTo(-160, -50); for (let i = 0; i <= 16; i++) ctx.lineTo(-160 + i * 20, -62 - h + Math.sin(t * 5 + i * 0.7) * 5); ctx.lineTo(160, -50); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(-140, -256, 26, 194); ctx.restore();
  cara(0, -160, 118, t, o.mood || "feliz", { ink: "#fff", look: o.look, piel: "#39404e" }); trazo((c) => { c.moveTo(-172, -240); c.lineTo(-172, -90); }, 8, "rgba(255,255,255,0.25)"); }); }
function garaje(t, o = {}) { ctx.fillStyle = lg(0, 0, 0, 1420, o.noche ? "#1c2238" : "#e08e57", o.noche ? "#2c3553" : "#f0b27e"); ctx.fillRect(0, 0, W, 1420);
  ctx.strokeStyle = o.noche ? "rgba(255,255,255,0.05)" : "rgba(120,50,20,0.22)"; ctx.lineWidth = 6; for (let r = 0; r < 18; r++) { const y = r * 80; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); for (let c = 0; c < 8; c++) { const x = c * 160 + (r % 2) * 80; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 80); ctx.stroke(); } }
  if (!o.liso) { box(500, 620, 640, 800, 14, o.noche ? "#39425f" : "#cfd6de", 9); for (let i = 0; i < 9; i++) { box(512, 640 + i * 86, 640, 74, 6, lg(0, 640 + i * 86, 0, 714 + i * 86, o.noche ? "#465070" : "#eef2f6", o.noche ? "#333c58" : "#b9c2cc"), 4); } }
  ctx.fillStyle = lg(0, 1420, 0, H, o.noche ? "#2a2f3f" : "#8d93a0", o.noche ? "#161a26" : "#565b68"); ctx.fillRect(0, 1420, W, H); trazo((c) => { c.moveTo(0, 1420); c.lineTo(W, 1420); }, 10, OUT);
  ctx.strokeStyle = "rgba(0,0,0,0.14)"; ctx.lineWidth = 6; [-700, -300, 100, 540, 980, 1380, 1780].forEach((x) => { ctx.beginPath(); ctx.moveTo(540 + (x - 540) * 0.6, 1420); ctx.lineTo(x, H); ctx.stroke(); }); }
function estante(x, y) { box(x, y, 330, 26, 8, "#8a5a2e", 7); box(x + 20, y - 96, 66, 96, 10, "#2f7fd6", 6); box(x + 30, y - 116, 46, 24, 6, "#c9ced6", 5); box(x + 104, y - 70, 84, 70, 8, "#e5484d", 6); letra("TUERCAS", x + 146, y - 34, 16, "#fff", { borde: 0 }); disc(x + 256, y - 48, 46, "#23262d", 7); disc(x + 256, y - 48, 22, "#f0b27e", 6); }
function humo(x, y, t, n = 6) { for (let i = 0; i < n; i++) { const u = (t * 0.9 + i / n) % 1; circ(x - u * 210, y - u * 90 + Math.sin(i * 2 + t * 3) * 12, 14 + u * 44, `rgba(235,238,245,${0.75 * (1 - u)})`); } }
function crono(x, y, r, txt, frac, t, col = ORANGE) { en(x, y, 1, Math.sin(t * 18) * 0.02, () => { box(-20, -r - 40, 40, 44, 8, "#8f96a3", 7); box(-34, -r - 56, 68, 24, 10, "#c9ced6", 7); disc(0, 0, r, lg(0, -r, 0, r, "#f4f6fa", "#b9bfca"), 9); disc(0, 0, r * 0.82, "#fff", 6);
  ctx.fillStyle = col; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.78, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(frac)); ctx.fill(); ctx.globalAlpha = 1; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; seg([Math.cos(a) * r * 0.66, Math.sin(a) * r * 0.66], [Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.76], 6, OUT); }
  const a = -Math.PI / 2 + TAU * frac; seg([0, 0], [Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62], 9, "#e53935"); circ(0, 0, 10, OUT); letra(txt, 0, r * 0.36, r * 0.36, "#fff"); }); }

// 1 · gancho: la moto en ralentí, y debajo del sillín la pila que se asusta
SH.r77_gancho = (t, lt, sc) => {
  const kd = tk("descargando", sc, lt, -0.15, 0.5), z = lerp(1, 1.1, easeInOut(kd)), n = lerp(0.7, 0.2, easeOut(tk("descargando", sc, lt, -0.1, 0.9)));
  sacude(lt, tt("descargando", sc, -0.1), 0.5, 14, () => cam(z, 540, 1050, () => { garaje(t); estante(80, 1010);
    const vib = Math.sin(t * 60) * 2.5; humo(150, 1500, t); moto(560, 1650, 1.28, { bob: vib, luz: true });
    for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3) % 1; alfa(1 - u, () => trazo((c) => c.arc(600, 1470, 80 + u * 120, -2.4, -0.8), 8, "#fff")); }
    // lupa hacia la pila, debajo del sillín
    const k = lerp(0.8, 1, backOut(clamp(lt / 0.35))); poly([[400, 1200], [300, 1080], [500, 1080]], "#fff", 8); disc(390, 940, 268 * k, "#fff", 10); disc(390, 940, 244 * k, lg(0, 700, 0, 1180, kd > 0 ? "#7a1f2b" : "#2b6cb0", kd > 0 ? "#3a0f18" : "#1a3f70"), 8);
    pila(390, 1120, 0.88 * k, t, { n, mood: kd > 0 ? "susto" : "feliz", brazos: kd > 0 ? "arriba" : "abajo" });
    if (kd > 0) for (let i = 0; i < 4; i++) { const u = ((lt * 1.5 + i / 4) % 1); alfa(1 - u, () => rayo(390 + Math.cos(i * 1.6 + 0.5) * (230 + u * 120), 940 + Math.sin(i * 1.6 + 0.5) * (220 + u * 100), 0.55, i)); }
    crono(850, 930, 140, "2 min", clamp(lt / 2.4), t); }));
   const s1 = 1 + 0.05 * Math.sin(lt * 7);
  if (kd <= 0) { letra("¿2 MINUTOS PRENDIDA?", 540, 500, 70, "#ffd23f", { rot: -0.03, k: clamp(0.6 + lt / 0.25) }); letra("pa' la batería", 540, 600, 62 * s1, "#fff", { rot: -0.03 }); }
  else letra("¡LA DESCARGAS MÁS!", 540, 540, 84, "#ff6b5e", { rot: -0.04, k: kd });
};
// 2 · el arranque: la pila le manda un corrientazo al motor de arranque, que engrana con el volante
SH.r77_arranque = (t, lt, sc) => {
  const ks = tk("corrientazo", sc, lt, -0.15, 0.5), go = ks > 0, gir = go ? (lt - tt("corrientazo", sc, -0.15)) * 9 : Math.max(0, lt) * 0.2, n = lerp(0.72, 0.34, easeOut(tk("corrientazo", sc, lt, -0.1, 0.8)));
  ctx.fillStyle = lg(0, 0, 0, H, "#143a52", "#0c1f33"); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { ctx.save(); ctx.translate(540, 1150); ctx.rotate(i * TAU / 12 + t * 0.15); ctx.fillStyle = "rgba(255,210,63,0.07)"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1500, -150); ctx.lineTo(1500, 150); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = "#0a1626"; ctx.fillRect(0, 1640, W, H); trazo((c) => { c.moveTo(0, 1640); c.lineTo(W, 1640); }, 8, OUT);
  sacude(lt, tt("corrientazo", sc, -0.1), 0.7, 18, () => { ctx.translate(0, 80);
    // volante dentado (sale por el borde derecho) y motor de arranque
    en(1040, 830, 1, gir * 0.25, () => { P((c) => { for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, r = i % 2 ? 300 : 268; c.lineTo(Math.cos(a - 0.026) * r, Math.sin(a - 0.026) * r); c.lineTo(Math.cos(a + 0.026) * r, Math.sin(a + 0.026) * r); } c.closePath(); }, rg(0, 0, 300, "#d7dbe2", "#6f7683"), 7); disc(0, 0, 190, "#8f96a3", 7); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; disc(Math.cos(a) * 130, Math.sin(a) * 130, 24, "#3a3f4a", 6); } });
    const px = 760, py = 1010; en(px, py, 1, -gir * 0.9, () => P((c) => { for (let i = 0; i < 20; i++) { const a = i / 20 * TAU, r = i % 2 ? 84 : 58; c.lineTo(Math.cos(a - 0.08) * r, Math.sin(a - 0.08) * r); c.lineTo(Math.cos(a + 0.08) * r, Math.sin(a + 0.08) * r); } c.closePath(); }, "#ffd23f", 7)); disc(px, py, 22, "#3a3f4a", 6);
    box(640, 1090, 330, 330, 40, lg(640, 0, 970, 0, "#9aa1ae", "#4a4f5c"), 9); box(720, 1050, 84, 60, 12, "#c9ced6", 7); for (let i = 0; i < 5; i++) box(664, 1130 + i * 26, 100, 12, 6, "#3a3f4a", 0); cara(830, 1250, 100, t, go ? "bravo" : "feliz", { look: [-0.8, 0.2] });
    letra("MOTOR DE ARRANQUE", 805, 1476, 38, "#fff"); box(620, 1420, 370, 20, 6, "#2b2f38", 6);
    // cable grueso pila → arranque
    const cab = (c) => { c.moveTo(196, 1106); c.bezierCurveTo(180, 820, 520, 860, 540, 1100); c.bezierCurveTo(550, 1210, 590, 1220, 642, 1220); }; tuboP(cab, 30, "#d23b3b", 8); trazo(cab, 7, "rgba(255,255,255,0.35)");
    pila(330, 1560, 1.12, t, { n, mood: go ? (lt > tt("batería.", sc, -0.1) ? "triste" : "esfuerzo") : "feliz", look: [0.8, 0] });
    if (go) { for (let i = 0; i < 5; i++) { const u = ((lt * 2.2 + i / 5) % 1), v = 1 - u, q = (a, b, c, d) => v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c + u * u * u * d; const bx = q(196, 180, 520, 600), by = q(1106, 820, 860, 1200); glow(bx, by, 130, "rgba(255,220,80,0.8)"); rayo(bx, by, 0.75, u * 2 + i); } } });
  letra("1 ARRANQUE", 540, 520, 78, "#fff", { k: tk("arranque", sc, lt, -0.2, 0.3) }); letra("¡CORRIENTAZO!", 540, 630, 100, "#ffd23f", { k: ks, rot: -0.04 });
};
// 3 · en ralentí vuelve a goticas: el balde que salió contra el goteo que entra
SH.r77_ralenti = (t, lt, sc) => {
  ctx.fillStyle = lg(0, 0, 0, H, "#0f5e59", "#0a3b3f"); ctx.fillRect(0, 0, W, H); for (let r = 0; r < 16; r++) for (let c = 0; c < 9; c++) { box(c * 124 + (r % 2 ? -62 : 0) + 4, r * 100 + 4, 116, 92, 10, "rgba(255,255,255,0.045)", 0); }
  ctx.fillStyle = "#082a2e"; ctx.fillRect(0, 1640, W, H); trazo((c) => { c.moveTo(0, 1640); c.lineTo(W, 1640); }, 8, OUT); const n = 0.3 + 0.05 * clamp(lt / 2);
  // tubo y llave
  tubo([[1140, 640], [640, 640]], 74, lg(0, 600, 0, 680, "#dfe4ec", "#7d8492"), 9); tubo([[640, 640], [560, 640], [560, 740]], 74, "#b3b9c5", 9); box(508, 730, 104, 44, 14, "#8f96a3", 8); box(730, 560, 60, 50, 10, "#8f96a3", 7); en(760, 550, 1, Math.sin(lt * 2) * 0.1, () => { box(-100, -22, 200, 40, 20, "#e53935", 8); }); letra("RALENTÍ", 890, 640, 54, "#fff");
  pila(560, 1640, 1.55, t, { n, mood: lt > tt("alcanzan", sc, -0.2) ? "triste" : "feliz", look: [0, -1], bornes: false });
  for (let i = 0; i < 2; i++) { const u = (lt * 0.85 + i / 2) % 1; if (u < 0.8) rayo(560, lerp(800, 1090, easeIn(u / 0.8)), 0.32 + 0.1 * u, 0.1, "#ffd23f", 12); else circ(560, 1100, (u - 0.8) * 160, `rgba(255,230,120,${(1 - u) * 3})`); }
  // la marca de donde estaba
  const km = tk("alcanzan", sc, lt, -0.25, 0.4); alfa(km, () => { ctx.setLineDash([22, 16]); trazo((c) => { c.moveTo(300, 1306); c.lineTo(820, 1306); }, 9, "#fff"); ctx.setLineDash([]); trazo((c) => { c.moveTo(884, 1310); c.lineTo(908, 1310); c.lineTo(908, 1448); c.lineTo(884, 1448); }, 12, "#ff6b5e"); });
  letra("antes", 150, 1306, 50, "#fff", { k: km }); letra("FALTA", 962, 1350, 40, "#ff8a7a", { k: tk("devolvérselo.", sc, lt, -0.15, 0.35) }); letra("ESTO", 962, 1400, 40, "#ff8a7a", { k: tk("devolvérselo.", sc, lt, -0.05, 0.35) });
  letra("Entra a goticas", 330, 500, 58, "#ffd23f", { k: clamp((lt - 0.2) / 0.3), rot: -0.03 });
};
// 4 · todos los días: el calendario se va tachando y la pila se apaga de a poquitos
SH.r77_dias = (t, lt, sc) => {
  const km = tk("matando", sc, lt, -0.1, 0.5), noche = clamp(lt / 3.4); garaje(t, { noche: true, liso: true }); ctx.fillStyle = `rgba(6,8,20,${0.35 * noche})`; ctx.fillRect(0, 0, W, H);
  const p = clamp((lt - 0.4) / (tt("poquitos.", sc, 0) - 0.4)), d = Math.floor(p * 14), n = lerp(0.42, 0.0, p);
  en(540, 780, 1, Math.sin(lt * 2) * 0.012, () => { box(-400, -300, 800, 600, 26, "#f7f3e8", 10); box(-400, -300, 800, 120, 26, lg(0, -300, 0, -180, "#ff6b5e", "#c62828"), 10); letra("TODOS LOS DÍAS", 0, -238, 68, "#fff"); [-250, 250].forEach((x) => { trazo((c) => { c.moveTo(x, -330); c.lineTo(x, -276); }, 26, OUT); trazo((c) => { c.moveTo(x, -330); c.lineTo(x, -276); }, 12, "#c9ced6"); });
    for (let i = 0; i < 14; i++) { const x = -330 + (i % 7) * 110, y = -70 + Math.floor(i / 7) * 220; box(x - 48, y - 92, 96, 190, 14, i < d ? "#ffe1dc" : "#fff", 5); letra("LMMJVSD"[i % 7], x, y - 58, 34, "#8a8f9c", { borde: 0 }); rayo(x, y + 26, 0.55, 0.1, i < d ? "#ffd23f" : "#e3e5ea", 9);
      if (i < d) { const k = clamp((p * 14 - i - 1) / 0.5 + 0.35); trazo((c) => { c.moveTo(x - 38, y - 30); c.lineTo(x - 38 + 76 * k, y - 30 + 116 * k); c.moveTo(x + 38, y - 30); c.lineTo(x + 38 - 76 * k, y - 30 + 116 * k); }, 12, "#e53935"); } } });
  pila(540, 1700, lerp(1.35, 1.25, km), t, { n, mood: km > 0 ? "muerto" : "triste", gris: km > 0.5, brazos: km > 0 ? undefined : "abajo", rot: km * 0.06 });
  if (km > 0) { alfa(km, () => { trazo((c) => c.ellipse(560, 1170 - Math.sin(t * 3) * 8, 110, 26, 0, 0, TAU), 26, OUT); trazo((c) => c.ellipse(560, 1170 - Math.sin(t * 3) * 8, 110, 26, 0, 0, TAU), 14, "#ffd23f"); glow(560, 1170, 180, "rgba(255,220,100,0.4)"); }); }
};
// 5 · sí sirve: sácala a rodar veinte minutos; la pila se llena
SH.r77_rodar = (t, lt, sc) => {
  const kr = tk("Sácala", sc, lt, -0.15, 0.45);
  if (kr <= 0) { garaje(t, { noche: true }); estante(80, 1010); moto(560, 1650, 1.28, {}); letra("¿QUIETA?", 540, 600, 130, "#ffd23f", { k: clamp(lt / 0.3), rot: -0.05 }); for (let i = 0; i < 3; i++) { const u = (t * 0.5 + i / 3) % 1; alfa(1 - u, () => letra("z", 760 + u * 130, 1120 - u * 260, 60 + u * 60, "#fff")); } return; }
  const rt = lt - tt("Sácala", sc, -0.15); ctx.fillStyle = lg(0, 0, 0, 1250, "#2f9be0", "#d3f1ff"); ctx.fillRect(0, 0, W, H); glow(860, 520, 320, "rgba(255,240,160,0.8)"); disc(860, 520, 82, "#ffe066", 0);
  for (let i = 0; i < 4; i++) nube(((i * 420 - rt * 70) % 1500 + 1500) % 1500 - 200, 640 + (i % 2) * 130, 0.9);
  [[1210, "#8ccf9a", 90, 0.004, 0.2], [1290, "#4fa86a", 130, 0.006, 0.6]].forEach(([y, c1, a, f, v]) => P((c) => { c.moveTo(0, H); for (let x = 0; x <= W; x += 30) c.lineTo(x, y - a * Math.abs(Math.sin((x + rt * 900 * v) * f))); c.lineTo(W, H); }, c1, 7));
  for (let i = 0; i < 5; i++) { const x = ((i * 300 - rt * 700) % 1500 + 1500) % 1500 - 200; tubo([[x, 1400], [x, 1290]], 20, "#8a5a2e", 6); disc(x, 1230, 78, rg(x, 1230, 78, "#7bd47f", "#2f8f4a"), 7); }
  ctx.fillStyle = lg(0, 1400, 0, H, "#5a606e", "#363a45"); ctx.fillRect(0, 1400, W, H); trazo((c) => { c.moveTo(0, 1400); c.lineTo(W, 1400); }, 9, OUT); for (let i = 0; i < 6; i++) box(((i * 260 - rt * 1100) % 1560 + 1560) % 1560 - 220, 1720, 150, 18, 9, "#ffd23f", 0);
  moto(lerp(-400, 510, easeOut(clamp(rt / 0.6))), 1690, 1.08, { ang: rt * 13, bob: Math.sin(t * 24) * 3, luz: true, piloto: true });
  const kc = tk("veinte", sc, lt, -0.2, 0.35); if (kc > 0) { en(300, 640, backOut(kc), 0, () => crono(0, 0, 160, "20 min", clamp((lt - tt("veinte", sc)) / 1.2), t, "#2fbf71")); }
  const mx = lerp(-400, 510, easeOut(clamp(rt / 0.6))); pila(mx - 272, 1362 + Math.sin(t * 24) * 3, 0.56, t, { sombra: false, n: lerp(0.15, 1, easeInOut(clamp(rt / 2))), mood: "feliz", brazos: "arriba", patas: false }); letra("CADA SEMANA", 640, 480, 72, "#fff", { k: tk("semana,", sc, lt, -0.25, 0.35), rot: 0.03 });
};
// 6 · o desconéctale el negativo: la llave afloja el borne negro y el cable se levanta
SH.r77_negativo = (t, lt, sc) => {
  const ka = clamp((lt - 0.05) / 0.6), kl = tk("negativo.", sc, lt, -0.3, 0.5), up = easeOut(kl) * 190; ctx.fillStyle = lg(0, 0, 0, H, "#ffb347", "#f0723a"); ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) { ctx.save(); ctx.translate(540, 1100); ctx.rotate(i * TAU / 14); ctx.fillStyle = "rgba(255,255,255,0.09)"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1600, -150); ctx.lineTo(1600, 150); ctx.fill(); ctx.restore(); }
  // pila grande vista de frente, con los dos bornes
  box(90, 1180, 900, 760, 50, lg(90, 0, 990, 0, "#5a6272", "#2f3542"), 11); box(60, 1110, 960, 130, 34, lg(0, 1110, 0, 1240, "#e5484d", "#9d1c22"), 11); letra("+", 290, 1178, 100, "#fff", { borde: 14 }); letra("−", 770, 1178, 100, "#fff", { borde: 14 });
  cara(540, 1490, 270, t, kl > 0.5 ? "dormido" : "feliz", { ink: "#fff", look: [0.8, -0.8], piel: "#39404e" });
  const borne = (x) => { box(x - 50, 1030, 100, 84, 14, lg(x - 50, 0, x + 50, 0, "#eef1f5", "#8f96a3"), 9); };
  borne(290); borne(770); tuboP((c) => { c.moveTo(290, 990); c.bezierCurveTo(280, 800, 120, 800, -60, 840); }, 52, "#d23b3b", 9); box(216, 960, 148, 96, 22, "#e5484d", 9); disc(290, 1008, 26, "#c9ced6", 7);
  const cy = 1008 - up; tuboP((c) => { c.moveTo(770, cy - 20); c.bezierCurveTo(780, cy - 220, 960, cy - 220, 1160, 820 - up * 0.4); }, 52, "#2b2f38", 9); box(696, cy - 48, 148, 96, 22, "#3a3f4a", 9); disc(770, cy, 26, "#c9ced6", 7);
  // llave de boca girando la tuerca
  if (kl < 1) alfa(1 - kl * 1.6, () => en(770, 1008, 1, lerp(0.9, 0.35, easeInOut((lt * 1.7) % 1)) + (1 - ka) * 1.2, () => { box(40, -26, 330, 52, 24, lg(0, -26, 0, 26, "#eef1f5", "#8f96a3"), 8); P((c) => { c.arc(0, 0, 66, 0.55, TAU - 0.55); c.lineTo(30, -28); c.lineTo(-14, -28); c.lineTo(-14, 28); c.lineTo(30, 28); c.closePath(); }, "#c9ced6", 8); }));
  letra("O QUÍTALE EL", 540, 510, 70, "#fff", { k: clamp(lt / 0.25) }); letra("NEGATIVO (−)", 540, 620, 104, "#1e2230", { k: tk("cable", sc, lt, -0.1, 0.35), bcol: "#fff", borde: 20, rot: -0.03 });
  if (kl > 0.5) for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; alfa(1 - u, () => letra("z", 640 + u * 60, 1330 - u * 190, 50 + u * 50, "#fff")); }
};
// 7 · cierre: la moto olvidada bajo la carpa, con telarañas; la postal de la playa en la pared
SH.r77_cta = (t, lt, sc) => {
  garaje(t, { noche: true, liso: true }); glow(540, 420, 700, "rgba(255,220,140,0.25)"); const kg = tk("guardada", sc, lt, -0.2, 0.4), kv = tk("vacaciones.", sc, lt, -0.35, 0.4);
  // postal de vacaciones
  en(760, 760, lerp(1, 1.18, backOut(kv)), 0.07 + Math.sin(t * 2) * 0.02, () => { box(-230, -170, 460, 340, 12, "#fff", 9); ctx.save(); rr(-206, -146, 412, 292, 6); ctx.clip(); ctx.fillStyle = lg(0, -146, 0, 40, "#4cc3ff", "#d6f6ff"); ctx.fillRect(-206, -146, 412, 292); circ(110, -80, 40, "#ffe066"); ctx.fillStyle = "#1c9bc4"; ctx.fillRect(-206, 10, 412, 60); ctx.fillStyle = "#ffe0a0"; ctx.fillRect(-206, 62, 412, 90); trazo((c) => { c.moveTo(-120, 110); c.quadraticCurveTo(-90, 0, -130, -70); }, 16, "#8a5a2e"); for (let i = 0; i < 5; i++) { const a = -2.8 + i * 0.65; trazo((c) => { c.moveTo(-130, -72); c.quadraticCurveTo(-130 + Math.cos(a) * 50, -72 + Math.sin(a) * 60 - 14, -130 + Math.cos(a) * 92, -60 + Math.sin(a) * 46); }, 16, "#2f8f4a"); }
    // el dueño en la hamaca (gafas y sonrisa)
    disc(70, 66, 34, SKIN, 6); box(38, 52, 64, 18, 8, OUT, 0); trazo((c) => c.arc(70, 72, 16, 0.3, 2.8), 5, OUT); trazo((c) => { c.moveTo(-10, 40); c.quadraticCurveTo(80, 160, 180, 40); }, 26, "#ff6b5e"); ctx.restore(); disc(0, -176, 16, "#e53935", 6); });
  // moto tapada: carpa con forma de moto, llantas asomadas
  const ba = 1650, br = 1 + Math.sin(t * 2) * 0.008; elip(500, ba + 6, 430, 26, "rgba(0,0,0,0.4)"); rueda(250, ba - 116, 116, 0); rueda(748, ba - 116, 116, 0);
  en(500, ba, [1, br], 0, () => { P((c) => { c.moveTo(-430, -60); c.quadraticCurveTo(-410, -290, -330, -390); c.quadraticCurveTo(-190, -400, -110, -350); c.quadraticCurveTo(-20, -430, 90, -440); c.quadraticCurveTo(150, -540, 190, -520); c.quadraticCurveTo(230, -430, 300, -370); c.quadraticCurveTo(390, -230, 420, -70); for (let i = 0; i < 8; i++) { const x = 420 - (i + 1) * 106; c.quadraticCurveTo(x + 53, -120 + (i % 2) * 36, x, -66); } }, lg(0, -520, 0, -40, "#8ea0c4", "#4a5a80"), 11);
    [[-300, -360, -340, -110], [-110, -340, -150, -110], [90, -430, 60, -120], [190, -500, 250, -120], [300, -360, 340, -120]].forEach(([a, b, c0, d]) => trazo((c) => { c.moveTo(a, b); c.quadraticCurveTo((a + c0) / 2 + 24, (b + d) / 2, c0, d); }, 7, "rgba(20,24,50,0.35)")); trazo((c) => { c.moveTo(-90, -345); c.quadraticCurveTo(0, -410, 84, -420); }, 12, "rgba(255,255,255,0.35)"); cara(-10, -235, 130, t, "triste", { look: [0.8, -1] }); });
  // telarañas y araña
  const tela = (x, y, s, fl) => en(x, y, [s * fl, s], 0, () => { for (let i = 0; i < 5; i++) { const a = i * Math.PI / 8; seg([0, 0], [Math.cos(a) * 250, Math.sin(a) * 250], 4, "rgba(255,255,255,0.6)"); } for (let j = 1; j < 5; j++) trazo((c) => { for (let i = 0; i < 5; i++) { const a = i * Math.PI / 8, r = j * 55; i ? c.quadraticCurveTo(Math.cos(a - 0.196) * r * 0.84, Math.sin(a - 0.196) * r * 0.84, Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(r, 0); } }, 4, "rgba(255,255,255,0.6)"); });
  tela(0, 430, 1.25, 1); alfa(kg, () => { tela(1080, 1000, 1.1, -1); }); const ay = 980 + Math.sin(t * 1.6) * 70; seg([170, 430], [170, ay], 4, "rgba(255,255,255,0.7)"); for (let i = 0; i < 4; i++) [-1, 1].forEach((d) => trazo((c) => { c.moveTo(170, ay + 10); c.quadraticCurveTo(170 + d * 60, ay - 40 + i * 24, 170 + d * 66, ay + 10 + i * 24); }, 7, OUT)); disc(170, ay + 14, 40, "#6b3fa0", 7); cara(170, ay + 12, 32, t, "picaro", { piel: "#6b3fa0" });
  for (let i = 0; i < 14; i++) { const u = (t * 0.12 + rnd(i)) % 1; circ(rnd(i + 3) * W, 600 + u * 1000, 4 + rnd(i) * 4, "rgba(255,255,255,0.28)"); }
};
sinTitulo("r77_gancho", 0.95);
})();
