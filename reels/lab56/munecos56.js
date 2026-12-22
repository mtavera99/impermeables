// GENERADO por build_munecos.js — no editar
// Personajes de la serie BikerPro (estilo elegido por el dueño el 21-dic: caricatura 2D animada por código).
// EL PARCE (mensajero joven, chaqueta de jean o impermeable BIKERPRO) y DON RIGO (mecánico paisa de 65 años).
// Sombreado por volumen, ojos con iris y párpado, quijada que baja al hablar, brazos y piernas articulados.
// API: parcePro(x, y, s, t, o) / rigoPro(x, y, s, t, o), pies en (x, y). Alto ≈ 1350·s.
// o: { mood: "feliz"|"susto"|"frio"|"guino"|"bravo"|"serio", talk: número (fija la boca; 0 = callado),
//      armL / armR: "abajo"|"saludo"|"arriba"|"senala"|"regana"|"ojo"|"pulgar"|"jarra"|"sostiene"|"tiembla",
//      walk: fase de paso (rad) o null, look: [-1..1, -1..1], wet: 0..1, impermeable: bool (Parce),
//      cubo: bool (Parce), llave: bool (Rigo), objeto(hL, hR) (coordenadas locales), tilt }
// window.parce y window.rigo quedan apuntando a estas versiones (las escenas viejas las usan sin cambios).
(() => {
const OUT = "#17121c", lw = 9;
const clamp01 = (k) => Math.max(0, Math.min(1, k));

// ── utilidades de dibujo con volumen (luz arriba a la izquierda) ──
function sombreado(path, cx, w, sombra = 0.3, brillo = 0.16) {
  ctx.save(); path(); ctx.clip();
  const g = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
  g.addColorStop(0, `rgba(255,255,255,${brillo})`); g.addColorStop(0.4, "rgba(255,255,255,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(0.85, `rgba(60,20,30,${sombra * 0.8})`); g.addColorStop(1, `rgba(40,15,30,${sombra})`);
  ctx.fillStyle = g; ctx.fillRect(cx - w, -3000, w * 2, 6000); ctx.restore();
}
function relleno(path, col, cx, w, sombra = 0.3, brillo = 0.14, borde = lw) { ctx.save(); path(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); sombreado(path, cx, w, sombra, brillo); if (borde) { ctx.save(); path(); ctx.strokeStyle = OUT; ctx.lineWidth = borde; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); ctx.restore(); } }
function capsula(a, b, w, w2 = w * 0.92) { return () => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), an = Math.atan2(dy, dx); ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(0, -w / 2); ctx.lineTo(L, -w2 / 2); ctx.arc(L, 0, w2 / 2, -Math.PI / 2, Math.PI / 2); ctx.lineTo(0, w / 2); ctx.arc(0, 0, w / 2, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.restore(); }; }
function extremidad(a, b, w, col, sombra = 0.3, w2) { relleno(capsula(a, b, w, w2), col, (a[0] + b[0]) / 2, w * 1.3, sombra, 0.14); }
function franja(a, b, w, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore(); }
const lerpP = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

// ── boca y voz ──
// apertura según la sílaba (envolvente por palabra) y ancho según la vocal (o/u redonda, e/i ancha)
// lip-sync por sílabas: cada palabra se parte en sílabas (grupos de vocales); la boca abre según la vocal fuerte
// (a > e/o > i/u), se cierra en m/b/p y en las pausas, y queda quieta cuando no hay voz.
const _silCache = new Map();
function silabas(w) {
  if (_silCache.has(w)) return _silCache.get(w);
  const s = w.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zñ]/g, "");
  const out = []; let prev = 0; const re = /[aeiouy]+/g; let m;
  while ((m = re.exec(s))) { const onset = s.slice(prev, m.index), v = m[0]; prev = m.index + v.length; out.push({ onset, v, len: onset.length + v.length }); }
  if (out.length) out[out.length - 1].len += s.length - prev; else out.push({ onset: s, v: "", len: Math.max(1, s.length) });
  _silCache.set(w, out); return out;
}
function bocaVoz(t, quien) {
  if (typeof WORDS === "undefined" || !WORDS.length) return { a: 0, w: 1 };
  const w = WORDS.find((q) => t >= q.s - 0.04 && t <= (q.e || q.s + 0.25)); if (!w) return { a: 0, w: 1 };
  if (quien && w.quien && w.quien !== quien) return { a: 0, w: 1 }; // en diálogos solo mueve la boca el que habla
  const d = Math.max(0.1, (w.e || w.s + 0.25) - w.s), k = clamp01((t - w.s + 0.04) / d); // la boca va ~40 ms adelante del sonido
  const sy = silabas(w.w), tot = sy.reduce((n, q) => n + q.len, 0); let acc = 0, cur = sy[sy.length - 1], k0 = 0, k1 = 1;
  for (const q of sy) { const a0 = acc / tot, a1 = (acc + q.len) / tot; acc += q.len; if (k <= a1) { cur = q; k0 = a0; k1 = a1; break; } }
  const ks = clamp01((k - k0) / Math.max(0.001, k1 - k0)), v = cur.v[cur.v.length - 1] || "e";
  const abre = /a/.test(cur.v) ? 1 : /[eo]/.test(v) ? 0.78 : 0.55; // vocal fuerte manda
  const labial = /^[mbp]/.test(cur.onset) || /[mbp]$/.test(cur.onset); // m, b, p: labios cerrados al arrancar la sílaba
  const ini = labial ? 0.32 : 0.12, fin = 0.86;
  let env = ks < ini ? (labial ? 0 : ks / ini) : ks > fin ? Math.max(0.25, 1 - (ks - fin) / (1 - fin)) : 1;
  if (labial && ks >= ini && ks < ini + 0.12) env = (ks - ini) / 0.12;
  return { a: clamp01(abre * Math.pow(env, 0.8)), w: /[ou]/.test(v) ? 0.72 : /[ei]/.test(v) ? 1.12 : 1 };
}
function vozDe(t, o) { if (typeof o.talk === "number") return { a: o.talk, w: 1 }; return bocaVoz(t, o.quien || (o.cliente ? "cliente" : o.parcera ? "novia" : o.esRigo ? "rigo" : "parce")); }
function parpado(t, seed) { const p = (t + seed) % 3.4; return p < 0.16 ? Math.sin(p / 0.16 * Math.PI) : 0; }

// ojo con iris, brillo, párpado y forma según el ánimo
function ojo(ex, ey, rx, ry, sd, t, o, lid, iris, seed) {
  const mood = o.mood, lk = o.look || [0, 0], blink = parpado(t, seed);
  const cerrado = blink > 0.8 || (mood === "guino" && sd === 1);
  if (cerrado) { ctx.strokeStyle = OUT; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(ex - rx, ey + 2); ctx.quadraticCurveTo(ex, mood === "guino" ? ey - 18 : ey + 16, ex + rx, ey + 2); ctx.stroke(); return; }
  const R = mood === "susto" ? ry * 1.18 : ry;
  ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, rx, R, 0, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.clip();
  const ix = ex + lk[0] * rx * 0.3, iy = ey + lk[1] * R * 0.25 + 3, ir = mood === "susto" ? rx * 0.42 : rx * 0.62;
  circ(ix, iy, ir, iris); circ(ix, iy, ir * 0.52, OUT); circ(ix - ir * 0.35, iy - ir * 0.4, ir * 0.3, "#fff"); circ(ix + ir * 0.3, iy + ir * 0.35, ir * 0.12, "#fff");
  // párpado de arriba (parpadeo + ánimo) y de abajo (sonrisa)
  const top = blink + ({ feliz: 0.12, frio: 0.45, bravo: 0.32, serio: 0.22, guino: 0.12 }[mood] || 0);
  ctx.fillStyle = lid; ctx.fillRect(ex - rx - 4, ey - R - 4, rx * 2 + 8, top * R * 2 + 4);
  if (mood === "feliz" || mood === "guino") { ctx.beginPath(); ctx.ellipse(ex, ey + R * 1.25, rx * 1.2, R * 0.5, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = OUT; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.beginPath(); ctx.ellipse(ex, ey, rx, R, 0, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
  if (mood === "bravo") { ctx.beginPath(); ctx.moveTo(ex - sd * rx, ey - R * 0.75); ctx.lineTo(ex + sd * rx * 0.9, ey - R * 0.25); ctx.stroke(); }
}
function ceja(ex, ey, w, th, sd, mood, a, col) {
  const ang = { bravo: 0.42, susto: -0.3, serio: 0.12, frio: -0.22, feliz: -0.08, guino: -0.12 }[mood] || 0, dy = (mood === "susto" ? -22 : mood === "bravo" ? 10 : 0) - a * 9;
  ctx.save(); ctx.translate(ex, ey + dy); ctx.rotate(sd * ang); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = th; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(-w / 2, th * 0.3); ctx.quadraticCurveTo(0, -th * 1.1, w / 2, 0); ctx.stroke(); ctx.restore();
}
// boca: cerrada con comisuras; abierta con dientes de arriba, lengua y labio de abajo
function boca(A, wv, mood, t, mw0) {
  const mw = mw0 * wv * (mood === "feliz" || mood === "guino" ? 1.1 : 1);
  if (mood === "frio") { // castañetea
    const h = 30 + Math.abs(Math.sin(t * 40)) * 10; ctx.fillStyle = "#4a1820"; ctx.beginPath(); rr(-mw * 0.85, -h / 2, mw * 1.7, h, 12); ctx.fill(); ctx.save(); ctx.clip();
    ctx.fillStyle = "#fff"; for (let i = 0; i < 6; i++) { rr(-mw * 0.8 + i * mw * 0.28, -h / 2 - 2, mw * 0.24, 14, 3); ctx.fill(); rr(-mw * 0.8 + i * mw * 0.28, h / 2 - 12, mw * 0.24, 14, 3); ctx.fill(); } ctx.restore();
    ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.beginPath(); rr(-mw * 0.85, -h / 2, mw * 1.7, h, 12); ctx.stroke(); return;
  }
  if (mood === "susto") A = Math.max(0.65, A);
  const curva = { feliz: 1, guino: 1, susto: -0.2, bravo: -0.6, serio: 0.1 }[mood] ?? 0.5;
  if (A < 0.1 && curva > 0.5) { // sonrisa con dientes (alegre)
    const g = () => { ctx.beginPath(); ctx.moveTo(-mw * 1.05, -10); ctx.quadraticCurveTo(0, 4, mw * 1.05, -10); ctx.quadraticCurveTo(mw * 0.7, 40, 0, 42); ctx.quadraticCurveTo(-mw * 0.7, 40, -mw * 1.05, -10); ctx.closePath(); };
    g(); ctx.fillStyle = "#4e141d"; ctx.fill(); ctx.save(); g(); ctx.clip(); ctx.fillStyle = "#fff"; ctx.fillRect(-mw * 1.1, -14, mw * 2.2, 26); ctx.fillStyle = "#e0606e"; ctx.beginPath(); ctx.ellipse(0, 44, mw * 0.5, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    g(); ctx.strokeStyle = OUT; ctx.lineWidth = 7; ctx.lineJoin = "round"; ctx.stroke(); ctx.lineWidth = 6; ctx.lineCap = "round"; [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(sd * mw * 1.0, -18); ctx.quadraticCurveTo(sd * mw * 1.18, -10, sd * mw * 1.08, 0); ctx.stroke(); });
    return;
  }
  if (A < 0.1) { // cerrada
    ctx.strokeStyle = OUT; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-mw, -curva * 8); ctx.quadraticCurveTo(0, curva * 30, mw, -curva * 8); ctx.stroke();
    if (curva > 0.5) { ctx.lineWidth = 6; [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(sd * mw * 1.02, -10); ctx.quadraticCurveTo(sd * mw * 1.12, -2, sd * mw * 1.05, 6); ctx.stroke(); }); } // comisuras
    ctx.strokeStyle = "rgba(90,40,40,0.35)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-mw * 0.4, curva * 22 + 16); ctx.quadraticCurveTo(0, curva * 22 + 24, mw * 0.4, curva * 22 + 16); ctx.stroke(); // labio de abajo
    return;
  }
  const h = 14 + A * 62, up = curva * 6;
  const forma = () => { ctx.beginPath(); ctx.moveTo(-mw, -up); ctx.quadraticCurveTo(0, -up * 0.3 - 4, mw, -up); ctx.bezierCurveTo(mw * 0.95, h * 0.7, mw * 0.5, h, 0, h); ctx.bezierCurveTo(-mw * 0.5, h, -mw * 0.95, h * 0.7, -mw, -up); ctx.closePath(); };
  forma(); ctx.fillStyle = "#4e141d"; ctx.fill(); ctx.save(); forma(); ctx.clip();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(0, -up - 2, mw * 0.9, 16, 0, 0, Math.PI); ctx.fill(); // dientes de arriba
  ctx.fillStyle = "#e0606e"; ctx.beginPath(); ctx.ellipse(mw * 0.08, h + 2, mw * 0.58, h * 0.36, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); // lengua
  forma(); ctx.strokeStyle = OUT; ctx.lineWidth = 7; ctx.lineJoin = "round"; ctx.stroke();
  ctx.strokeStyle = "rgba(90,40,40,0.35)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-mw * 0.35, h + 14); ctx.quadraticCurveTo(0, h + 20, mw * 0.35, h + 14); ctx.stroke();
}

// ── brazos ──
function pose(name, sd, t) { // [a1, a2]: hombro (0 = abajo) y codo, positivos hacia afuera
  const w = Math.sin(t * 10);
  switch (name) {
    case "saludo": return [sd * 2.45, sd * (0.25 + 0.42 * w)];
    case "arriba": return [sd * 2.75, sd * 0.15];
    case "senala": return [sd * 1.55, sd * 0.12];
    case "ojo": return [sd * 0.55, sd * (2.25 + 0.06 * w)];
    case "regana": return [sd * 0.85, sd * (1.75 + 0.18 * Math.abs(Math.sin(t * 7)))]; // dedo arriba, sacudiéndolo al regañar
    case "pulgar": return [sd * 0.75, sd * 1.95];
    case "jarra": return [sd * 0.95, -sd * 2.05];
    case "sostiene": return [sd * 0.3, -sd * 1.72];
    case "tiembla": return [sd * (0.42 + 0.04 * Math.sin(t * 60)), -sd * 2.25];
    default: return [sd * 0.14, sd * 0.08];
  }
}
const MANO = { saludo: "abierta", arriba: "abierta", senala: "dedo", ojo: "dedo", pulgar: "pulgar", regana: "dedo" };
const ESTADO = {}; // suaviza el cambio de pose entre cuadros seguidos
function poseSuave(id, name, sd, t, extra = [0, 0]) {
  const [a1, a2] = pose(name, sd, t), st = ESTADO[id];
  const tgt = [a1 + extra[0], a2 + extra[1]];
  if (!st || Math.abs(t - st.t) > 0.12 || t < st.t) { ESTADO[id] = { t, a: tgt }; return tgt; }
  const k = 1 - Math.pow(0.0008, t - st.t); const a = [st.a[0] + (tgt[0] - st.a[0]) * k, st.a[1] + (tgt[1] - st.a[1]) * k];
  ESTADO[id] = { t, a }; return a;
}
function mano(tipo, col, sd) {
  if (tipo === "abierta") { relleno(() => { ctx.beginPath(); ctx.ellipse(0, 40, 46, 50, 0, 0, Math.PI * 2); }, col, 0, 100, 0.25, 0.2); [-30, -10, 10, 30].forEach((dx, i) => relleno(capsula([dx * 0.8, 60], [dx * 1.5, 122 - Math.abs(i - 1.5) * 9], 25), col, dx, 30, 0.2, 0.2)); relleno(capsula([sd * 38, 34], [sd * 80, 6], 25), col, 60, 30, 0.2, 0.2); return; }
  relleno(() => { ctx.beginPath(); ctx.ellipse(0, 36, 46, 48, 0, 0, Math.PI * 2); }, col, 0, 100, 0.25, 0.2);
  if (tipo === "dedo") { // índice estirado en el borde de la mano + pulgar al otro lado + nudillos doblados (que no parezca el dedo del medio)
    relleno(capsula([sd * 30, 56], [sd * 36, 138], 26), col, sd * 30, 30, 0.2, 0.2);
    relleno(capsula([-sd * 40, 20], [-sd * 50, 62], 26), col, -sd * 40, 30, 0.2, 0.2);
    [-1, 0, 1].forEach((k) => relleno(() => { ctx.beginPath(); ctx.ellipse(-sd * 4 + k * 0 - sd * k * 22 + sd * 6, 76, 15, 13, 0, 0, Math.PI * 2); }, col, 0, 30, 0.2, 0.2, 5));
    return; }
  if (tipo === "pulgar") relleno(capsula([-sd * 22, 60], [-sd * 26, 128], 28), col, 0, 30, 0.2, 0.2);
  ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-26 + i * 18, 64); ctx.lineTo(-24 + i * 18, 78); ctx.stroke(); }
}
// brazo de 2 tramos; devuelve la mano en coordenadas locales. c: { manga, mangaL, guante, piel, puno, largo }
// guarda de encuadre: si el codo o la mano quedan fuera de la pantalla, el brazo se recoge hacia el cuerpo (vale para todos los videos)
function dentroDeCuadro(S, a1, a2, L1, L2) {
  const M = ctx.getTransform(), cw = ctx.canvas.width, ch = ctx.canvas.height, mg = 46 * Math.abs(M.a) + 12;
  const P = (p) => [M.a * p[0] + M.c * p[1] + M.e, M.b * p[0] + M.d * p[1] + M.f];
  const ok = (A1, A2) => { const E = [S[0] + Math.sin(A1) * L1, S[1] + Math.cos(A1) * L1], Hh = [E[0] + Math.sin(A1 + A2) * L2, E[1] + Math.cos(A1 + A2) * L2];
    return [P(E), P(Hh)].every(([x, y]) => x > mg && x < cw - mg && y > mg * 0.5); };
  if (ok(a1, a2)) return [a1, a2];
  for (let i = 1; i <= 16; i++) { const k = 1 - i / 16; const A1 = a1 * (0.35 + 0.65 * k), A2 = a2 + (Math.sign(a1) || 1) * (1 - k) * 1.1; if (ok(A1, A2)) return [A1, A2]; }
  return [a1 * 0.3, a2];
}
function brazo(S, a1, a2, c, tipo, sd) {
  const L1 = c.largo || 200, L2 = (c.largo || 200) * 0.92;
  if (false) [a1, a2] = dentroDeCuadro(S, a1, a2, L1, L2);
  const E = [S[0] + Math.sin(a1) * L1, S[1] + Math.cos(a1) * L1], Hh = [E[0] + Math.sin(a1 + a2) * L2, E[1] + Math.cos(a1 + a2) * L2];
  extremidad(S, E, c.ancho || 92, c.manga, 0.3); extremidad(E, c.antebrazo ? lerpP(E, Hh, 0.55) : Hh, (c.ancho || 92) * 0.9, c.manga, 0.3);
  if (c.antebrazo) extremidad(lerpP(E, Hh, 0.5), Hh, (c.ancho || 92) * 0.72, c.antebrazo, 0.28);
  if (c.franja) franja(lerpP(S, E, 0.35), lerpP(S, E, 0.5), (c.ancho || 92) * 0.92, c.franja);
  if (c.puno) relleno(() => { ctx.beginPath(); ctx.ellipse(Hh[0] - Math.sin(a1 + a2) * 10, Hh[1] - Math.cos(a1 + a2) * 10, 44, 28, -(a1 + a2), 0, Math.PI * 2); }, c.puno, Hh[0], 90, 0.25, 0.1);
  ctx.save(); ctx.translate(Hh[0], Hh[1]); ctx.rotate(-(a1 + a2)); mano(tipo, c.guante, sd); ctx.restore();
  return Hh;
}
// pierna: cadera → rodilla → tobillo + bota; c: { pant, franja, bota, ancho }
function pierna(H, fase, andando, sd, c) {
  const th = c.muslo || 235, sh = c.canilla || 225;
  const a1 = andando ? Math.sin(fase) * 0.5 : sd * 0.035, kb = andando ? Math.max(0, -Math.cos(fase)) * 0.85 + 0.08 : 0.03;
  const K = [H[0] + Math.sin(a1) * th, H[1] + Math.cos(a1) * th], A = [K[0] + Math.sin(a1 - kb) * sh, K[1] + Math.cos(a1 - kb) * sh];
  extremidad(H, K, c.ancho || 104, c.pant, 0.3); extremidad(K, A, (c.ancho || 104) * 0.9, c.pant, 0.3);
  if (c.franja) franja(lerpP(K, A, 0.25), lerpP(K, A, 0.4), (c.ancho || 104) * 0.86, c.franja);
  if (c.dobladillo) relleno(() => { ctx.beginPath(); ctx.ellipse(A[0], A[1] - 10, 54, 22, 0, 0, Math.PI * 2); }, c.dobladillo, A[0], 110, 0.25, 0.1);
  const lift = andando ? Math.max(0, Math.sin(fase)) * 0.25 : 0;
  ctx.save(); ctx.translate(A[0], A[1] + 6); ctx.rotate(-lift); ctx.scale(sd < 0 && !andando ? -1 : 1, 1);
  relleno(() => { ctx.beginPath(); ctx.moveTo(-50, -38); ctx.lineTo(46, -38); ctx.quadraticCurveTo(112, -22, 114, 18); ctx.lineTo(-56, 22); ctx.closePath(); }, c.bota, 30, 170, 0.32, 0.12);
  ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(-58, 12, 174, 12); ctx.strokeStyle = "rgba(255,240,220,0.6)"; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-18 + i * 14, -32); ctx.lineTo(-6 + i * 14, -20); ctx.stroke(); }
  ctx.restore();
}
function gotas(x, y, w, h, t, k) { if (k <= 0) return; ctx.save(); ctx.fillStyle = `rgba(150,205,255,${0.9 * k})`; for (let i = 0; i < 16; i++) { const gx = x + rnd(i + 40) * w, gy = y + ((rnd(i + 41) * h + t * 430) % h); ctx.beginPath(); ctx.moveTo(gx, gy - 16); ctx.quadraticCurveTo(gx + 9, gy, gx, gy + 7); ctx.quadraticCurveTo(gx - 9, gy, gx, gy - 16); ctx.fill(); } ctx.restore(); }
function sombraPiso(r, bob) { ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.ellipse(0, 4, r - bob * 1.5, 30, 0, 0, Math.PI * 2); ctx.fill(); }

// ═══════════════ EL PARCE ═══════════════
const PK = { sk: "#d9a074", skd: "#b97e55", skl: "#f0c29a", lid: "#c48a5f", iris: "#6b3f1f", hair: "#2a1a12" };
window.parcePro = function (x, y, s, t, o = {}) {
  o = Object.assign({ mood: "feliz", armL: "abajo", armR: "abajo", look: [0, 0], cubo: !o.parcera }, o);
  if (o.wave) o.armR = o.wave > 0.5 ? "saludo" : o.armR;
  const v = vozDe(t, o), resp = Math.sin(t * 2.6), andando = o.walk != null, paso = o.walk || 0, frio = o.mood === "frio";
  const bob = andando ? -Math.abs(Math.sin(paso)) * 22 : resp * 4 - v.a * 3, tiemb = frio ? Math.sin(t * 52) * 5 : 0;
  const imp = !!o.impermeable, PA = !!o.parcera, CAM = !!o.camiseta && !imp, JK = imp ? "#1d2026" : CAM ? "#2fbf71" : PA ? "#c2417a" : "#4a78b0", JKL = imp ? "#2c3038" : CAM ? "#4fd88b" : PA ? "#e06a9c" : "#6f9bd0", ST = "#ff8a1f", REF = "#f3f6fa";
  ctx.save(); ctx.translate(x + tiemb, y); ctx.scale(s, s);
  sombraPiso(210, bob); ctx.translate(0, bob);
  // piernas
  const cP = imp ? { pant: "#1d2026", franja: REF, bota: "#2a2a2e" } : PA ? { pant: "#2d2f3a", bota: "#f2f2f2", dobladillo: "#3d4050" } : { pant: "#3d5f8f", bota: "#8a5a33", dobladillo: "#7fa6d6" };
  pierna([-70, -500], paso + Math.PI, andando, -1, cP); pierna([70, -500], paso, andando, 1, cP);
  ctx.save(); ctx.rotate(andando ? 0.04 : 0);
  // cubo de domicilios con inercia
  if (o.cubo) { const lag = andando ? Math.sin(paso * 2 - 0.6) * 6 : resp * 2; ctx.save(); ctx.translate(40, -840 + lag); ctx.rotate(0.03 + lag * 0.002);
    relleno(() => { ctx.beginPath(); rr(-200, -170, 400, 360, 34); }, ST, 0, 420, 0.3, 0.2); relleno(() => { ctx.beginPath(); rr(-200, -170, 400, 70, 30); }, "#ffa54a", 0, 420, 0.2, 0.2);
    relleno(() => { ctx.beginPath(); rr(-60, -214, 120, 52, 18); }, "#2b2f38", 0, 120, 0.2, 0.2, 7); circ(0, -188, 0, OUT); // manija de arriba
    ctx.fillStyle = "#2b2f38"; ctx.beginPath(); rr(-36, -200, 72, 22, 10); ctx.fill();
    ctx.strokeStyle = "#7a3d0a"; ctx.lineWidth = 6; ctx.setLineDash([12, 9]); ctx.beginPath(); ctx.moveTo(-186, -96); ctx.lineTo(186, -96); ctx.stroke(); ctx.setLineDash([]); // cremallera de la tapa
    ctx.fillStyle = "#d9dde4"; ctx.fillRect(-200, 104, 400, 34); ctx.fillStyle = "#ff8a1f"; ctx.fillRect(-200, 112, 400, 18); ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.fillRect(-200, 114, 400, 4); // banda reflectiva
    ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.beginPath(); rr(-200, 150, 400, 40, 20); ctx.fill(); // base más oscura
    [[-176, -150], [176, -150], [-176, 168], [176, 168]].forEach(([rx, ry]) => { circ(rx, ry, 9, "#2b2f38"); circ(rx - 2, ry - 2, 3, "#9aa1ad"); }); // remaches
    ctx.strokeStyle = OUT; ctx.lineWidth = 9; ctx.beginPath(); rr(-200, -170, 400, 360, 34); ctx.stroke(); ctx.restore(); }
  // torso
  const torso = () => { ctx.beginPath(); ctx.moveTo(-178, -470); ctx.quadraticCurveTo(-198, -700, -152, -842); ctx.quadraticCurveTo(0, -884, 152, -842); ctx.quadraticCurveTo(198, -700, 178, -470); ctx.quadraticCurveTo(0, -440, -178, -470); ctx.closePath(); };
  ctx.save(); ctx.translate(0, resp * -3); ctx.scale(1 + resp * 0.006, 1);
  if (!imp && !CAM) relleno(() => { ctx.beginPath(); ctx.moveTo(-70, -850); ctx.lineTo(70, -850); ctx.lineTo(54, -480); ctx.lineTo(-54, -480); ctx.closePath(); }, "#ece4d6", 0, 140, 0.2, 0);
  relleno(torso, JK, 0, 380, 0.32, 0.16);
  if (imp) { // impermeable BIKERPRO: cierre, franjas reflectivas naranja + plata, cuello alto
    ctx.save(); torso(); ctx.clip(); ctx.fillStyle = ST; ctx.fillRect(-200, -655, 400, 40); ctx.fillStyle = REF; ctx.fillRect(-200, -645, 400, 20); ctx.fillStyle = ST; ctx.fillRect(-200, -520, 400, 26); ctx.restore();
    ctx.strokeStyle = "#0d0f12"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, -880); ctx.lineTo(0, -450); ctx.stroke(); ctx.strokeStyle = "#6a6f78"; ctx.lineWidth = 3; for (let yy = -870; yy < -460; yy += 14) { ctx.beginPath(); ctx.moveTo(-5, yy); ctx.lineTo(5, yy); ctx.stroke(); }
    ctx.fillStyle = ST; ctx.font = `900 30px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("BIKERPRO", -88, -760);
    relleno(() => { ctx.beginPath(); rr(-96, -900, 192, 80, 30); }, JKL, 0, 200, 0.25, 0.12);
  } else if (CAM) { ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -850, 60, 0.2, Math.PI - 0.2); ctx.stroke(); // cuello redondo de camiseta
  } else {
    ctx.save(); torso(); ctx.clip(); ctx.fillStyle = "#ece4d6"; ctx.beginPath(); ctx.moveTo(-60, -860); ctx.lineTo(60, -860); ctx.lineTo(36, -490); ctx.lineTo(-36, -490); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.strokeStyle = OUT; ctx.lineWidth = 6; [[-60, 1], [60, -1]].forEach(([x0, sd]) => { ctx.beginPath(); ctx.moveTo(x0, -860); ctx.lineTo(x0 - sd * 24, -490); ctx.stroke(); });
    ctx.strokeStyle = "rgba(240,200,120,0.75)"; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(sd * 70, -650); ctx.lineTo(sd * 168, -660); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sd * 84, -560); ctx.lineTo(sd * 84, -490); ctx.stroke(); }); ctx.setLineDash([]);
    [-1, 1].forEach((sd) => { relleno(() => { ctx.beginPath(); rr(sd > 0 ? 90 : -160, -720, 70, 62, 10); }, JKL, sd * 125, 80, 0.2, 0.1); circ(sd * 125, -700, 7, "#c9a46a"); });
    [-1, 1].forEach((sd) => relleno(() => { ctx.beginPath(); ctx.moveTo(sd * 60, -872); ctx.lineTo(sd * 140, -856); ctx.lineTo(sd * 96, -780); ctx.closePath(); }, JKL, sd * 100, 100, 0.25, 0.1));
  }
  if (o.cubo) { [OUT, ST].forEach((col, i) => { ctx.strokeStyle = col; ctx.lineWidth = i ? 20 : 30; [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(sd * 130, -850); ctx.quadraticCurveTo(sd * 150, -700, sd * 165, -560); ctx.stroke(); }); }); }
  ctx.restore();
  // brazos
  const cB = imp ? { manga: JK, guante: "#26262c", puno: "#0f1114", franja: ST } : CAM ? { manga: PK.sk, guante: PK.sk, puno: JKL } : PA ? { manga: JK, guante: PK.sk, puno: JKL } : { manga: JK, guante: "#26262c", puno: "#7fa6d6" };
  const sw = andando ? Math.sin(paso) * 0.45 : 0;
  const [l1, l2] = o.aL || poseSuave("pL" + (o.id || s + "_" + Math.round(x / 150) + "_" + Math.round(y)), o.armL, -1, t, [-sw * (o.armL === "abajo" ? 1 : 0), 0]), [r1, r2] = o.aR || poseSuave("pR" + (o.id || s + "_" + Math.round(x / 150) + "_" + Math.round(y)), o.armR, 1, t, [sw * (o.armR === "abajo" ? 1 : 0), 0]);
  const hL = brazo([-168, -810], l1, l2, cB, (o.manoL || MANO[o.armL]), -1), hR = brazo([168, -810], r1, r2, cB, (o.manoR || MANO[o.armR]), 1);
  if (o.objeto) o.objeto(hL, hR);
  if (o.bolsa) bolsaPuesta(t, 1);
  // cabeza
  const tilt = (o.tilt || 0) + (andando ? Math.sin(paso) * 0.03 : 0) + Math.sin(t * 1.7) * 0.02 + v.a * 0.02 * Math.sin(t * 7) + (frio ? Math.sin(t * 55) * 0.02 : 0);
  ctx.save(); ctx.translate(0, -1090 + v.a * 3); ctx.rotate(tilt);
  cabezaParce(t, o, v, imp);
  ctx.restore();
  ctx.restore(); // lean
  gotas(-240, -1340, 480, 1340, t, o.wet || 0);
  ctx.restore();
};
function bolsaPuesta(t, sc) { // bolsa negra de basura con hueco para la cabeza: arrugas, brillo y borde que aletea con el viento
  const f = (i) => Math.sin(t * 16 + i * 1.7) * 18, forma = () => { ctx.beginPath(); ctx.moveTo(-120, -905); ctx.quadraticCurveTo(-250, -880, -262, -760); ctx.quadraticCurveTo(-300, -600, -270, -430 + f(0));
    for (let i = 0; i <= 8; i++) ctx.lineTo(-270 + i * 67.5, (i % 2 ? -400 : -440) + f(i)); ctx.quadraticCurveTo(300, -600, 262, -760); ctx.quadraticCurveTo(250, -880, 120, -905); ctx.quadraticCurveTo(0, -860, -120, -905); ctx.closePath(); };
  relleno(forma, "#16181e", 0, 500, 0.35, 0.25);
  ctx.save(); forma(); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 10; ctx.lineCap = "round";
  [[-200, -800, -150, -560], [-60, -820, -90, -520], [90, -830, 60, -600], [200, -780, 170, -500], [-130, -640, 20, -470]].forEach(([a, b, c, d], i) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2 + 40 * Math.sin(t * 9 + i), (b + d) / 2, c, d); ctx.stroke(); });
  ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.beginPath(); ctx.ellipse(-150, -760, 34, 120, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  [-1, 1].forEach((sd) => relleno(() => { ctx.beginPath(); ctx.ellipse(sd * 70, -900, 46, 22, sd * 0.6 + Math.sin(t * 14) * 0.2, 0, Math.PI * 2); }, "#22252c", sd * 70, 60, 0.3, 0.2, 7)); // nudo al cuello
}
function cabezaParce(t, o, v, imp) {
  const A = v.a, mood = o.mood, PA = !!o.parcera;
  if (PA) ctx.scale(0.9, 0.97); // cara más fina
  if (PA) { const cola = Math.sin(t * 3) * 0.12; ctx.save(); ctx.translate(-150, 40); ctx.rotate(0.5 + cola); relleno(() => { ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(-120, 80, -60, 300); ctx.quadraticCurveTo(-10, 200, 40, 20); ctx.closePath(); }, "#3a2218", -40, 160, 0.25, 0.15, 7); ctx.restore(); } // cola de caballo que sale del casco
  // cuello
  relleno(() => { ctx.beginPath(); rr(-54, 150, 108, 110, 24); }, PK.sk, 0, 120, 0.4, 0);
  if (imp) relleno(() => { ctx.beginPath(); rr(-100, 200, 200, 60, 26); }, "#2c3038", 0, 200, 0.25, 0.1);
  [-1, 1].forEach((sd) => relleno(() => { ctx.beginPath(); ctx.ellipse(sd * 162, 46, 28, 42, 0, 0, Math.PI * 2); }, PK.sk, sd * 162, 70, 0.25, 0.1)); // orejas
  if (PA) [-1, 1].forEach((sd) => { ctx.strokeStyle = OUT; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(sd * 166, 112, 26, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#ffcf3a"; ctx.lineWidth = 7; ctx.stroke(); }); // aretes de argolla
  // cara: proporción de la versión que le gustó al dueño (más corta y fuerte), quijada algo más cuadrada que baja al hablar
  const jd = A * 13;
  const cara = () => { ctx.beginPath(); ctx.moveTo(-160, -110); ctx.lineTo(-160, -40); ctx.bezierCurveTo(-166, 100, -150, 158 + jd * 0.5, -92, 196 + jd); ctx.quadraticCurveTo(0, 240 + jd, 92, 196 + jd); ctx.bezierCurveTo(150, 158 + jd * 0.5, 166, 100, 160, -40); ctx.lineTo(160, -110); ctx.quadraticCurveTo(0, -190, -160, -110); ctx.closePath(); };
  relleno(cara, PK.sk, 0, 330, 0.18, 0.12);
  ctx.save(); cara(); ctx.clip();
  if (!PA) { ctx.fillStyle = "rgba(55,35,25,0.17)"; ctx.beginPath(); ctx.ellipse(0, 186 + jd, 128, 74, 0, 0, Math.PI * 2); ctx.fill(); } // barba de 3 días
  if (!PA) [-1, 1].forEach((sd) => { ctx.fillStyle = "rgba(42,26,18,0.55)"; ctx.beginPath(); ctx.moveTo(sd * 162, -6); ctx.lineTo(sd * 132, -6); ctx.quadraticCurveTo(sd * 128, 60, sd * 140, 104); ctx.lineTo(sd * 166, 96); ctx.closePath(); ctx.fill(); }); // patillas
  ctx.fillStyle = "rgba(255,255,255,0.1)"; ctx.beginPath(); ctx.ellipse(0, 222 + jd, 30, 10, 0, 0, Math.PI * 2); ctx.fill(); // brillo del mentón
  ctx.restore();
  ctx.save(); ctx.translate((o.gira || 0) * 34, (o.cabecea || 0) * 26); ctx.scale(1 - Math.abs(o.gira || 0) * 0.08, 1);
  // ojos grandes con iris café (los de la versión que le gustó) y cejas gruesas con carácter; la derecha más alzada: gesto pícaro
  [-1, 1].forEach((sd) => {
    ojo(sd * 66, 30, 38, 42, sd, t, o, PK.lid, "#6b3f1f", 0.7);
    if (PA && parpado(t, 0.7) < 0.8) { ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.lineCap = "round"; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(sd * (66 + 22 + k * 8), 30 - 30 + k * 10); ctx.lineTo(sd * (66 + 40 + k * 10), 30 - 44 + k * 12); ctx.stroke(); } }
    const ang = { bravo: 0.42, susto: -0.3, serio: 0.12, frio: -0.22, feliz: -0.08, guino: -0.12 }[mood] || 0;
    const pic = sd === 1 && (mood === "feliz" || mood === "guino" || !mood) ? -12 : 0;
    const by = 30 - (mood === "susto" ? 80 : 66) + (mood === "bravo" ? 12 : 0) - A * 8 + pic;
    // extremo interno (x local negativo) y externo por ánimo: así feliz no parece bravo
    const [yi, ye] = { bravo: [16, -8], susto: [-14, 6], frio: [-10, 8], serio: [4, 4] }[mood] || [-4, 8];
    ctx.save(); ctx.translate(sd * 66, by); ctx.scale(sd, 1); ctx.rotate(Math.sin(t * 6) * 0.04 * A);
    ctx.fillStyle = PK.hair; ctx.strokeStyle = PK.hair; ctx.lineWidth = PA ? 6 : 13; ctx.lineJoin = "round"; ctx.lineCap = "round";
    const top = Math.min(yi, ye) - 22;
    ctx.beginPath(); ctx.moveTo(-42, yi); ctx.quadraticCurveTo(0, top, 44, ye); ctx.quadraticCurveTo(0, top + 14, -42, yi); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  });
  // nariz con volumen (como la que le gustó) y aletas
  relleno(() => { ctx.beginPath(); ctx.moveTo(-6, 50); ctx.quadraticCurveTo(-30, 104, -22, 116); ctx.quadraticCurveTo(2, 130, 26, 114); ctx.quadraticCurveTo(22, 80, 6, 50); }, PK.skl, 0, 60, 0.13, 0.1, 7);
  ctx.fillStyle = "rgba(90,45,30,0.4)"; ctx.beginPath(); ctx.ellipse(-10, 116, 6, 3.5, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(13, 116, 6, 3.5, -0.3, 0, Math.PI * 2); ctx.fill();
  if (mood !== "susto" && mood !== "frio") [-1, 1].forEach((sd) => { ctx.fillStyle = "rgba(230,110,90,0.22)"; ctx.beginPath(); ctx.ellipse(sd * 105, 112, 32, 18, 0, 0, Math.PI * 2); ctx.fill(); });
  // bigote paisa (más poblado que el ralo)
  if (!PA) { ctx.fillStyle = "rgba(38,24,16,0.9)"; ctx.beginPath(); ctx.moveTo(-58, 150); ctx.quadraticCurveTo(-30, 126, 0, 134); ctx.quadraticCurveTo(30, 126, 58, 150); ctx.quadraticCurveTo(30, 144, 0, 146); ctx.quadraticCurveTo(-30, 144, -58, 150); ctx.fill(); }
  // boca: cerrada = media sonrisa pícara con hoyuelo y labio de abajo; hablando = dientes, lengua y labio
  ctx.save(); ctx.translate(0, 172 + jd * 0.4);
  if (PA && A < 0.1 && mood !== "susto" && mood !== "frio") { ctx.fillStyle = "#d9475e"; ctx.beginPath(); ctx.moveTo(-46, -2); ctx.quadraticCurveTo(-20, -18, 0, -8); ctx.quadraticCurveTo(20, -18, 46, -2); ctx.quadraticCurveTo(0, mood === "bravo" ? 22 : 44, -46, -2); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 5; ctx.stroke(); }
  else if (A < 0.1 && (mood === "feliz" || !mood)) {
    ctx.fillStyle = "rgba(150,70,60,0.35)"; ctx.beginPath(); ctx.ellipse(0, 22, 26, 8, 0, 0, Math.PI * 2); ctx.fill(); // labio de abajo
    ctx.strokeStyle = OUT; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-48, -4); ctx.bezierCurveTo(-24, 26, 24, 28, 54, -14); ctx.stroke();
    ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(48, -22); ctx.quadraticCurveTo(62, -14, 58, -2); ctx.stroke(); // hoyuelo del lado pícaro
    ctx.beginPath(); ctx.moveTo(-54, -10); ctx.quadraticCurveTo(-50, -2, -44, 0); ctx.stroke();
  } else boca(A, v.w, mood, t, 50);
  ctx.restore();
  ctx.restore();
  if (mood === "frio") { ctx.save(); cara(); ctx.clip(); ctx.fillStyle = "rgba(110,170,255,0.12)"; ctx.fillRect(-200, -100, 400, 400); ctx.restore(); }
  if (mood === "susto") { ctx.fillStyle = "rgba(150,210,255,0.9)"; ctx.beginPath(); ctx.moveTo(140, 0); ctx.quadraticCurveTo(156, 26, 140, 40); ctx.quadraticCurveTo(124, 26, 140, 0); ctx.fill(); } // gota de sudor
  // escapulario (toque paisa) colgando del cuello sobre la camiseta
  if (!imp && !PA) { ctx.strokeStyle = "#5a3a22"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-46, 214); ctx.quadraticCurveTo(-30, 300, 0, 318); ctx.quadraticCurveTo(30, 300, 46, 214); ctx.stroke(); ctx.save(); ctx.translate(0, 330); ctx.rotate(Math.sin(t * 2) * 0.08); ctx.fillStyle = "#7a4a2a"; ctx.strokeStyle = OUT; ctx.lineWidth = 4; rr(-16, -10, 32, 38, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#e7c77a"; rr(-9, -3, 18, 24, 3); ctx.fill(); ctx.restore(); }
  // casco abierto rojo
  const casco = () => { ctx.beginPath(); ctx.moveTo(-196, 70); ctx.quadraticCurveTo(-216, -150, -90, -236); ctx.quadraticCurveTo(0, -274, 90, -236); ctx.quadraticCurveTo(216, -150, 196, 70); ctx.lineTo(160, 70); ctx.quadraticCurveTo(170, -60, 120, -100); ctx.quadraticCurveTo(0, -152, -120, -100); ctx.quadraticCurveTo(-170, -60, -160, 70); ctx.closePath(); };
  relleno(casco, PA ? "#7b4fd6" : "#e2382f", 0, 420, 0.3, 0.12);
  ctx.save(); casco(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(-90, -194, 70, 22, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = PA ? "#5a35a8" : "#a8231d"; ctx.fillRect(-220, 40, 440, 40); ctx.restore();
  ctx.save(); ctx.translate(140, -62); ctx.rotate(0.3); ctx.fillStyle = "#ffd23f"; ctx.strokeStyle = OUT; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 14 : 32; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  if (!PA) { ctx.save(); ctx.translate(172, 22); ctx.rotate(1.2); ctx.fillStyle = "#ffd23f"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.strokeText("99", 0, 0); ctx.fillText("99", 0, 0); ctx.restore(); }
  // correa del casco (barbuquejo) que acompaña la quijada
  ctx.strokeStyle = "#3a2a20"; ctx.lineWidth = 10; [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(sd * 172, 70); ctx.quadraticCurveTo(sd * 150, 190 + jd * 0.6, sd * 96, 214 + jd); ctx.stroke(); });
  // gafas sobre el casco
  ctx.fillStyle = "#5a3a22"; ctx.beginPath(); ctx.moveTo(-200, -122); ctx.quadraticCurveTo(0, -192, 200, -122); ctx.lineTo(200, -94); ctx.quadraticCurveTo(0, -162, -200, -94); ctx.closePath(); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 5; ctx.stroke();
  [-1, 1].forEach((sd) => { relleno(() => { ctx.beginPath(); ctx.ellipse(sd * 64, -152, 62, 42, sd * 0.12, 0, Math.PI * 2); }, "#3b3f4a", sd * 64, 130, 0.2, 0.1);
    ctx.save(); ctx.beginPath(); ctx.ellipse(sd * 64, -152, 48, 30, sd * 0.12, 0, Math.PI * 2); ctx.clip(); const g = ctx.createLinearGradient(sd * 64 - 48, -182, sd * 64 + 48, -122); g.addColorStop(0, "#9fd6ff"); g.addColorStop(1, "#2a5f8c"); ctx.fillStyle = g; ctx.fillRect(sd * 64 - 60, -192, 120, 80); ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.beginPath(); ctx.ellipse(sd * 64 - 16, -166, 18, 7, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
  if (o.wet) { ctx.fillStyle = `rgba(150,205,255,${0.9 * o.wet})`; for (let i = 0; i < 5; i++) { const k = (t * 1.4 + i / 5) % 1; ctx.beginPath(); ctx.ellipse(-150 + i * 75, 70 + k * 170, 7, 13, 0, 0, Math.PI * 2); ctx.fill(); } }
}

// ═══════════════ DON RIGO ═══════════════
const RK = { sk: "#e3a882", skd: "#c0825d", skl: "#f2c4a2", lid: "#cf9670", iris: "#4b3424", gray: "#dfe1e5", grayD: "#a9adb6" };
const OV0 = "#3c66a8", OVD0 = "#2c4f86", OVL0 = "#5a86c8";
window.rigoPro = function (x, y, s, t, o = {}) {
  o = Object.assign({ mood: "serio", armL: "abajo", armR: "abajo", look: [0, 0], llave: !o.cliente, esRigo: !o.cliente }, o);
  const PO = !!o.policia, CL = !!o.cliente || PO, OV = PO ? "#34503b" : CL ? "#8fae7e" : OV0, OVD = PO ? "#24392a" : CL ? "#6f8e60" : OVD0, OVL = PO ? "#4b6b53" : CL ? "#a9c59a" : OVL0; // policia: uniforme verde (chaleco y gorra los pone la escena)
  const v = vozDe(t, o), resp = Math.sin(t * 2.2 + 1), andando = o.walk != null, paso = o.walk || 0;
  const bob = andando ? -Math.abs(Math.sin(paso)) * 16 : resp * 5 - v.a * 3;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  sombraPiso(240, bob); ctx.translate(0, bob);
  const cP = { pant: PO ? "#2c4432" : CL ? "#7d8796" : OV, bota: PO ? "#15161a" : CL ? "#3b6fb0" : "#5b3d28", ancho: 120, muslo: 225, canilla: 215, dobladillo: CL ? "#6a7482" : OVD };
  pierna([-82, -480], paso + Math.PI, andando, -1, cP); pierna([82, -480], paso, andando, 1, cP);
  // torso con barriga
  const torso = () => { ctx.beginPath(); ctx.moveTo(-196, -450); ctx.bezierCurveTo(-262, -560, -250, -720, -168, -812); ctx.quadraticCurveTo(0, -850, 168, -812); ctx.bezierCurveTo(250, -720, 262, -560, 196, -450); ctx.quadraticCurveTo(0, -400, -196, -450); ctx.closePath(); };
  ctx.save(); ctx.translate(0, resp * -4); ctx.scale(1 + resp * 0.01, 1);
  relleno(torso, OV, 0, 500, 0.32, 0.16);
  ctx.save(); torso(); ctx.clip();
  ctx.fillStyle = "#f2efe8"; ctx.beginPath(); ctx.moveTo(-70, -850); ctx.lineTo(70, -850); ctx.lineTo(40, -760); ctx.lineTo(-40, -760); ctx.closePath(); ctx.fill(); // camiseta
  [[110, -520, 36, 20, 0.4], [-140, -610, 24, 15, -0.3], [40, -470, 18, 11, 0.2], [-60, -700, 14, 9, 0]].forEach(([mx, my, a, b, r]) => { ctx.fillStyle = "rgba(20,20,26,0.42)"; ctx.beginPath(); ctx.ellipse(mx, my, a, b, r, 0, Math.PI * 2); ctx.fill(); }); // manchas de aceite
  ctx.restore();
  if (PO) { if (o.sobreTorso) o.sobreTorso(torso); } else if (CL) { ctx.save(); torso(); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 14; for (let i = -6; i < 7; i++) { ctx.beginPath(); ctx.moveTo(i * 60, -900); ctx.lineTo(i * 60 + 120, -380); ctx.stroke(); } ctx.restore(); } else {
  ctx.strokeStyle = OVD; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, -840); ctx.lineTo(0, -540); ctx.stroke(); // cierre
  relleno(() => { ctx.beginPath(); rr(-92, -580, 184, 110, 16); }, OVL, 0, 200, 0.25, 0.1, 6); // bolsillo
  ctx.fillStyle = "#9aa3b0"; rr(-60, -612, 16, 60, 6); ctx.fill(); ctx.fillStyle = "#e53935"; rr(-36, -602, 16, 50, 6); ctx.fill(); // destornilladores
  relleno(() => { ctx.beginPath(); rr(40, -740, 124, 54, 10); }, "#fff", 100, 130, 0.1, 0, 5); ctx.fillStyle = "#e53935"; ctx.font = `900 36px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("RIGO", 102, -712);
  // trapo rojo al hombro
  relleno(() => { ctx.beginPath(); ctx.moveTo(-196, -812); ctx.quadraticCurveTo(-130, -846, -94, -800); ctx.lineTo(-118, -660); ctx.quadraticCurveTo(-170, -646, -206, -668); ctx.closePath(); }, "#c62828", -150, 120, 0.3, 0.12, 7);
  ctx.strokeStyle = "#8e1d1d"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-186, -760); ctx.lineTo(-122, -752); ctx.stroke();
  // carriel antioqueño: correa cruzada y bolso de cuero con solapa y hebilla
  ctx.strokeStyle = "#5a3418"; ctx.lineWidth = 22; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-150, -800); ctx.lineTo(170, -540); ctx.stroke(); ctx.strokeStyle = "rgba(255,220,170,0.35)"; ctx.lineWidth = 4; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(-150, -808); ctx.lineTo(170, -548); ctx.stroke(); ctx.setLineDash([]);
  relleno(() => { ctx.beginPath(); rr(120, -560, 140, 120, 22); }, "#6b3d1d", 190, 150, 0.3, 0.14, 7);
  relleno(() => { ctx.beginPath(); ctx.moveTo(116, -566); ctx.lineTo(264, -566); ctx.quadraticCurveTo(264, -500, 190, -486); ctx.quadraticCurveTo(116, -500, 116, -566); ctx.closePath(); }, "#4e2a12", 190, 150, 0.25, 0.12, 6);
  ctx.fillStyle = "#e7c77a"; ctx.strokeStyle = OUT; ctx.lineWidth = 4; ctx.beginPath(); rr(176, -506, 28, 22, 5); ctx.fill(); ctx.stroke(); }
  ctx.restore();
  // brazos: manga remangada y antebrazo con piel
  const cB = { manga: OV, antebrazo: CL ? CK.sk : RK.sk, guante: CL ? CK.sk : RK.sk, largo: 190, ancho: 100 };
  const [l1, l2] = o.aL || poseSuave("rL" + (o.id || s + "_" + Math.round(x / 150) + "_" + Math.round(y)), o.armL, -1, t), [r1, r2] = o.aR || poseSuave("rR" + (o.id || s + "_" + Math.round(x / 150) + "_" + Math.round(y)), o.armR, 1, t);
  const hL = brazo([-186, -770], l1, l2, cB, (o.manoL || MANO[o.armL]), -1), hR = brazo([186, -770], r1, r2, cB, (o.manoR || MANO[o.armR]), 1);
  if (o.llave && !(o.manoR || MANO[o.armR])) { ctx.save(); ctx.translate(hR[0], hR[1]); ctx.rotate(-(r1 + r2) + 0.25); // llave inglesa
    relleno(() => { ctx.beginPath(); rr(-13, 30, 26, 180, 12); }, "#c9ced6", 0, 30, 0.3, 0.3, 6); relleno(() => { ctx.beginPath(); ctx.arc(0, 220, 40, 0, Math.PI * 2); }, "#c9ced6", 0, 80, 0.3, 0.3, 6); ctx.fillStyle = OUT; rr(-12, 190, 24, 44, 6); ctx.fill();
    ctx.restore(); ctx.save(); ctx.translate(hR[0], hR[1]); ctx.rotate(-(r1 + r2)); mano("puno", RK.sk, 1); ctx.restore(); }
  if (o.objeto) o.objeto(hL, hR);
  // cabeza
  const tilt = (o.tilt || 0) + Math.sin(t * 1.4) * 0.025 + v.a * 0.02 * Math.sin(t * 6);
  ctx.save(); ctx.translate(0, -1050 + v.a * 3); ctx.rotate(tilt);
  if (CL) cabezaCliente(t, o, v); else cabezaRigo(t, o, v);
  if (o.sobreCabeza) o.sobreCabeza();
  ctx.restore();
  ctx.restore();
};
function cabezaRigo(t, o, v) {
  const A = v.a, jd = A * 16, mood = o.mood;
  relleno(() => { ctx.beginPath(); rr(-64, 130, 128, 100, 26); }, RK.sk, 0, 140, 0.4, 0); // cuello
  [-1, 1].forEach((sd) => { relleno(() => { ctx.beginPath(); ctx.ellipse(sd * 176, 40, 32, 50, 0, 0, Math.PI * 2); }, RK.sk, sd * 176, 80, 0.25, 0.1); ctx.strokeStyle = RK.skd; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(sd * 176, 40, 16, sd > 0 ? -1.4 : 1.7, sd > 0 ? 1.4 : 4.5); ctx.stroke(); });
  // cabeza calva y cachetona: cúpula + papada; la quijada baja al hablar
  const cara = () => { ctx.beginPath(); ctx.moveTo(-170, 20); ctx.bezierCurveTo(-180, -210, 180, -210, 170, 20); ctx.bezierCurveTo(178, 130, 150, 190 + jd * 0.5, 100, 222 + jd); ctx.bezierCurveTo(50, 254 + jd, -50, 254 + jd, -100, 222 + jd); ctx.bezierCurveTo(-150, 190 + jd * 0.5, -178, 130, -170, 20); ctx.closePath(); };
  relleno(cara, RK.sk, 0, 360, 0.2, 0.14);
  ctx.save(); cara(); ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.beginPath(); ctx.ellipse(-60, -138, 66, 26, -0.3, 0, Math.PI * 2); ctx.fill(); // brillo de la calva
  ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.beginPath(); ctx.ellipse(0, 236 + jd, 40, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // pelo canoso a los lados (mechones)
  [-1, 1].forEach((sd) => relleno(() => { ctx.beginPath(); ctx.moveTo(sd * 150, -110); ctx.quadraticCurveTo(sd * 214, -70, sd * 196, -10); ctx.quadraticCurveTo(sd * 226, 30, sd * 176, 74); ctx.quadraticCurveTo(sd * 160, 20, sd * 168, -20); ctx.quadraticCurveTo(sd * 140, -60, sd * 150, -110); ctx.closePath(); }, RK.gray, sd * 180, 90, 0.25, 0.1, 6));
  // arrugas de la frente y patas de gallo
  ctx.strokeStyle = "rgba(150,90,60,0.55)"; ctx.lineWidth = 6; ctx.lineCap = "round"; [[-70, -96, 70, -96, -112], [-56, -70, 56, -70, -82]].forEach(([a, b, c, d, cy]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(0, cy - (mood === "susto" ? 12 : 0), c, d); ctx.stroke(); });
  [-1, 1].forEach((sd) => { for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(sd * 118, 30 + i * 18); ctx.lineTo(sd * 140, 22 + i * 26); ctx.stroke(); } });
  ctx.save(); ctx.translate((o.gira || 0) * 36, (o.cabecea || 0) * 26); ctx.scale(1 - Math.abs(o.gira || 0) * 0.08, 1);
  // ojos y cejas pobladas canosas
  [-1, 1].forEach((sd) => { ojo(sd * 68, 34, 30, 32, sd, t, o, RK.lid, RK.iris, 1.9); ceja(sd * 68, -18, 96, 24, sd, mood, A, RK.grayD); ctx.save(); ctx.globalAlpha = 0.9; ceja(sd * 68, -22, 86, 12, sd, mood, A, RK.gray); ctx.restore(); });
  // gafas en la punta de la nariz
  ctx.strokeStyle = OUT; ctx.lineWidth = 9; [-1, 1].forEach((sd) => { ctx.save(); ctx.beginPath(); rr(sd * 68 - 56, 6, 112, 76, 30); ctx.fillStyle = "rgba(200,230,255,0.16)"; ctx.fill(); ctx.stroke(); ctx.restore(); ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.beginPath(); ctx.ellipse(sd * 68 - 22, 24, 16, 6, -0.4, 0, Math.PI * 2); ctx.fill(); });
  ctx.beginPath(); ctx.moveTo(-14, 40); ctx.quadraticCurveTo(0, 30, 14, 40); ctx.stroke(); [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(sd * 124, 34); ctx.lineTo(sd * 168, 26); ctx.stroke(); });
  // nariz grande de señor
  relleno(() => { ctx.beginPath(); ctx.moveTo(-8, 40); ctx.quadraticCurveTo(-48, 120, -36, 140); ctx.quadraticCurveTo(0, 166, 36, 140); ctx.quadraticCurveTo(48, 120, 8, 40); ctx.closePath(); }, "#e9a07c", 0, 90, 0.16, 0.14, 7);
  [-1, 1].forEach((sd) => { ctx.fillStyle = "rgba(220,100,80,0.25)"; ctx.beginPath(); ctx.ellipse(sd * 110, 128, 36, 20, 0, 0, Math.PI * 2); ctx.fill(); });
  ctx.save(); ctx.translate(0, 192 + jd * 0.35); boca(A, v.w, mood === "serio" ? "serio" : mood, t, 52); ctx.restore();
  // bigotazo canoso (sube un poco cuando abre la boca)
  const mu = -A * 6;
  relleno(() => { ctx.beginPath(); ctx.moveTo(-138, 196 + mu); ctx.quadraticCurveTo(-100, 130, 0, 150); ctx.quadraticCurveTo(100, 130, 138, 196 + mu); ctx.quadraticCurveTo(110, 186 + mu, 70, 190 + mu); ctx.quadraticCurveTo(30, 178 + mu, 0, 186 + mu); ctx.quadraticCurveTo(-30, 178 + mu, -70, 190 + mu); ctx.quadraticCurveTo(-110, 186 + mu, -138, 196 + mu); ctx.closePath(); }, RK.gray, 0, 300, 0.22, 0.2, 8);
  ctx.strokeStyle = "rgba(150,155,165,0.7)"; ctx.lineWidth = 4; for (let i = -3; i <= 3; i++) { if (!i) continue; ctx.beginPath(); ctx.moveTo(i * 18, 156); ctx.quadraticCurveTo(i * 26, 172, i * 32, 184 + mu); ctx.stroke(); }
  ctx.restore();
  // sombrero aguadeño: paja clara, cinta negra, ala ancha algo caída
  if (o.sombrero !== false) { ctx.save(); ctx.translate(0, -118 - A * 4); ctx.rotate(-0.05);
    const ala = () => { ctx.beginPath(); ctx.moveTo(-300, 26); ctx.quadraticCurveTo(-250, -30, 0, -34); ctx.quadraticCurveTo(250, -30, 300, 26); ctx.quadraticCurveTo(150, 10, 0, 12); ctx.quadraticCurveTo(-150, 10, -300, 26); ctx.closePath(); };
    relleno(ala, "#efe4c6", 0, 600, 0.22, 0.1);
    const copa = () => { ctx.beginPath(); ctx.moveTo(-168, -10); ctx.bezierCurveTo(-176, -150, -110, -196, 0, -170); ctx.bezierCurveTo(110, -196, 176, -150, 168, -10); ctx.quadraticCurveTo(0, -26, -168, -10); ctx.closePath(); };
    relleno(copa, "#f3e9cd", 0, 340, 0.24, 0.14);
    ctx.save(); copa(); ctx.clip(); ctx.strokeStyle = "rgba(170,140,90,0.35)"; ctx.lineWidth = 3; for (let k = -160; k < 170; k += 22) { ctx.beginPath(); ctx.moveTo(k, -200); ctx.lineTo(k + 30, 0); ctx.stroke(); }
    ctx.fillStyle = "#1d1d20"; ctx.beginPath(); ctx.moveTo(-172, -16); ctx.quadraticCurveTo(0, -36, 172, -16); ctx.lineTo(170, -60); ctx.quadraticCurveTo(0, -80, -170, -60); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f3e9cd"; ctx.beginPath(); ctx.ellipse(-60, -54, 14, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.save(); copa(); ctx.strokeStyle = OUT; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
    ctx.fillStyle = "rgba(120,90,50,0.25)"; ctx.beginPath(); ctx.moveTo(-30, -168); ctx.quadraticCurveTo(0, -120, 30, -168); ctx.fill(); // pellizco de la copa
    ctx.restore(); }
  if (mood === "bravo") { ctx.save(); cara(); ctx.clip(); ctx.fillStyle = "rgba(255,80,60,0.16)"; ctx.fillRect(-200, -220, 400, 500); ctx.restore(); for (let i = 0; i < 2; i++) { const k = (t * 1.6 + i / 2) % 1; ctx.fillStyle = `rgba(240,240,240,${0.8 * (1 - k)})`; circ((i ? 1 : -1) * (190 + k * 30), -150 - k * 90, 24 + k * 20, `rgba(240,240,240,${0.8 * (1 - k)})`); } }
}


// ═══════════════ CLIENTE (señor de barrio en pijama) ═══════════════
const CK = { sk: "#c98a64", skd: "#a96d4b", skl: "#dea07a", lid: "#b57a55", iris: "#3b2a1e", hair: "#2a1d17" };
function cabezaCliente(t, o, v) {
  const A = v.a, jd = A * 16, mood = o.mood;
  relleno(() => { ctx.beginPath(); rr(-64, 130, 128, 100, 26); }, CK.sk, 0, 140, 0.4, 0);
  [-1, 1].forEach((sd) => relleno(() => { ctx.beginPath(); ctx.ellipse(sd * 170, 40, 30, 46, 0, 0, Math.PI * 2); }, CK.sk, sd * 170, 80, 0.25, 0.1));
  const cara = () => { ctx.beginPath(); ctx.moveTo(-165, 0); ctx.bezierCurveTo(-175, -200, 175, -200, 165, 0); ctx.bezierCurveTo(172, 130, 150, 190 + jd * 0.5, 100, 222 + jd); ctx.bezierCurveTo(50, 252 + jd, -50, 252 + jd, -100, 222 + jd); ctx.bezierCurveTo(-150, 190 + jd * 0.5, -172, 130, -165, 0); ctx.closePath(); };
  relleno(cara, CK.sk, 0, 350, 0.2, 0.12);
  relleno(() => { ctx.beginPath(); ctx.moveTo(-172, 10); ctx.bezierCurveTo(-190, -190, 190, -190, 172, 10); ctx.quadraticCurveTo(150, -60, 90, -96); ctx.quadraticCurveTo(0, -70, -90, -96); ctx.quadraticCurveTo(-150, -60, -172, 10); ctx.closePath(); }, CK.hair, 0, 360, 0.2, 0.12, 7); // pelo despeinado
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-60 + i * 40, -150); ctx.rotate(-0.5 + i * 0.3); ctx.fillStyle = CK.hair; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(0, -40); ctx.lineTo(14, 0); ctx.fill(); ctx.restore(); }
  [-1, 1].forEach((sd) => { ojo(sd * 66, 36, 32, 34, sd, t, o, CK.lid, CK.iris, 2.6); ceja(sd * 66, -18, 90, 20, sd, mood, A, CK.hair); });
  if (mood === "bravo") { ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(90, -60); ctx.lineTo(110, -40); ctx.moveTo(110, -60); ctx.lineTo(90, -40); ctx.stroke(); } // venita
  relleno(() => { ctx.beginPath(); ctx.moveTo(-6, 56); ctx.quadraticCurveTo(-40, 120, -30, 136); ctx.quadraticCurveTo(0, 156, 30, 136); ctx.quadraticCurveTo(40, 120, 6, 56); ctx.closePath(); }, CK.skl, 0, 80, 0.16, 0.12, 7);
  ctx.fillStyle = "rgba(30,20,15,0.85)"; ctx.beginPath(); ctx.moveTo(-60, 168); ctx.quadraticCurveTo(0, 140, 60, 168); ctx.quadraticCurveTo(0, 160, -60, 168); ctx.fill(); // bigote
  ctx.fillStyle = "rgba(30,20,15,0.12)"; ctx.beginPath(); ctx.ellipse(0, 220 + jd, 110, 46, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.translate(0, 190 + jd * 0.35); boca(A, v.w, mood, t, 54); ctx.restore();
  if (mood === "bravo") { ctx.save(); cara(); ctx.clip(); ctx.fillStyle = "rgba(255,70,50,0.18)"; ctx.fillRect(-200, -220, 400, 500); ctx.restore(); for (let i = 0; i < 2; i++) { const k = (t * 1.6 + i / 2) % 1; circ((i ? 1 : -1) * (190 + k * 30), -150 - k * 90, 24 + k * 20, `rgba(240,240,240,${0.8 * (1 - k)})`); } }
}

// ═══════════════ EL PARCE DE LADO EN LA MOTO ═══════════════
// se dibuja sobre motoSide(..., { noRider: true }) con el mismo rebote. Devuelve el centro de la cabeza en pantalla.
window.jineteParce = function (x, gy, s, t, o = {}) {
  const imp = !!o.impermeable, PA = !!o.parcera, CAM = !!o.camiseta && !imp, JK = imp ? "#1d2026" : CAM ? "#2fbf71" : PA ? "#c2417a" : "#4a78b0", PN = imp ? "#1d2026" : PA ? "#2d2f3a" : "#3d5f8f", ST = "#ff8a1f";
  const bob = Math.sin(t * 22) * 2.2 * clamp(speedAt(t)) * 1.6, v = vozDe(t, o);
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s); ctx.translate(0, bob);
  // pierna (cadera → rodilla → pie en el estribo) y bota
  extremidad([-100, -285], [36, -226], 74, PN, 0.3); extremidad([36, -226], [16, -156], 62, PN, 0.3);
  if (imp) franja([30, -214], [24, -186], 58, "#f3f6fa");
  relleno(() => { ctx.beginPath(); ctx.moveTo(-14, -176); ctx.lineTo(30, -176); ctx.quadraticCurveTo(76, -168, 78, -140); ctx.lineTo(-18, -136); ctx.closePath(); }, imp ? "#2a2a2e" : PA ? "#f2f2f2" : "#8a5a33", 20, 100, 0.3, 0.12, 7);
  // torso inclinado hacia el manubrio
  const tor = PA ? () => { ctx.beginPath(); ctx.moveTo(-136, -300); ctx.quadraticCurveTo(-130, -420, -70, -466); ctx.quadraticCurveTo(-14, -476, 14, -440); ctx.quadraticCurveTo(44, -400, 22, -372); ctx.quadraticCurveTo(-6, -350, -28, -330); ctx.quadraticCurveTo(-46, -300, -36, -272); ctx.quadraticCurveTo(-100, -262, -136, -300); ctx.closePath(); } // cintura y busto
    : () => { ctx.beginPath(); ctx.moveTo(-150, -300); ctx.quadraticCurveTo(-140, -420, -70, -470); ctx.quadraticCurveTo(-10, -480, 26, -430); ctx.quadraticCurveTo(10, -330, -40, -270); ctx.quadraticCurveTo(-110, -262, -150, -300); ctx.closePath(); };
  relleno(tor, JK, -60, 200, 0.32, 0.16);
  if (imp) { ctx.save(); tor(); ctx.clip(); ctx.fillStyle = ST; ctx.save(); ctx.translate(-60, -380); ctx.rotate(0.55); ctx.fillRect(-140, -12, 280, 24); ctx.fillStyle = "#f3f6fa"; ctx.fillRect(-140, -5, 280, 10); ctx.restore(); ctx.restore(); }
  else { ctx.strokeStyle = "rgba(240,200,120,0.75)"; ctx.lineWidth = 3; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.moveTo(-120, -320); ctx.quadraticCurveTo(-60, -300, -20, -300); ctx.stroke(); ctx.setLineDash([]); relleno(() => { ctx.beginPath(); ctx.moveTo(-30, -468); ctx.lineTo(24, -440); ctx.lineTo(-10, -410); ctx.closePath(); }, "#6f9bd0", 0, 50, 0.2, 0.1, 6); }
  // brazo al manubrio
  extremidad([-40, -430], [56, -362], 56, JK, 0.3); extremidad([56, -362], [104, -372], 50, CAM ? PK.sk : JK, 0.3);
  if (imp) franja([0, -404], [16, -392], 54, ST);
  relleno(() => { ctx.beginPath(); ctx.ellipse(110, -372, 30, 26, 0, 0, Math.PI * 2); }, PA ? PK.sk : "#26262c", 110, 60, 0.25, 0.2, 7);
  // cuello y cabeza de perfil
  relleno(() => { ctx.beginPath(); rr(-8, -490, 50, 50, 16); }, PK.sk, 16, 50, 0.4, 0, 7);
  const hx = 22, hy = -540;
  ctx.save(); ctx.translate(hx, hy); ctx.scale(0.62, 0.62); ctx.rotate(o.tilt || 0);
  perfilParce(t, o, v);
  ctx.restore();
  ctx.restore();
  return [x + hx * s, gy + (hy + bob) * s];
};
function perfilParce(t, o, v) {
  const A = v.a, jd = A * 16, mood = o.mood || "feliz", PA = !!o.parcera;
  if (PA && o.peloQuieto) { const w = Math.sin(t * 2.2) * 6; ctx.save(); ctx.translate(-110, -10); // moto quieta: la melena cae por la espalda
    relleno(() => { ctx.beginPath(); ctx.moveTo(40, -70); ctx.quadraticCurveTo(-90, -40, -110, 80); ctx.quadraticCurveTo(-130, 210 + w, -90, 320 + w); ctx.quadraticCurveTo(-60, 290 + w, -40, 330 + w); ctx.quadraticCurveTo(-10, 290, 20, 320 + w * 0.6); ctx.quadraticCurveTo(10, 220, 40, 120); ctx.closePath(); }, "#3a2218", -40, 200, 0.25, 0.15, 7);
    ctx.strokeStyle = "rgba(160,100,60,0.55)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-20, -20); ctx.quadraticCurveTo(-90, 120, -70, 280 + w); ctx.moveTo(10, 40); ctx.quadraticCurveTo(-30, 180, -10, 290); ctx.stroke(); ctx.restore(); }
  else if (PA) { const w1 = Math.sin(t * 9) * 26, w2 = Math.sin(t * 9 + 1.3) * 34; ctx.save(); ctx.translate(-120, -10); // melena larga que vuela con el viento
    relleno(() => { ctx.beginPath(); ctx.moveTo(30, -60); ctx.quadraticCurveTo(-120, -40 + w1 * 0.3, -260, 30 + w1); ctx.quadraticCurveTo(-330, 70 + w2, -400, 40 + w2); ctx.quadraticCurveTo(-330, 120 + w1, -250, 130 + w1 * 0.6); ctx.quadraticCurveTo(-330, 190 + w2, -380, 200 + w2); ctx.quadraticCurveTo(-240, 230, -120, 170); ctx.quadraticCurveTo(-40, 160, 30, 120); ctx.closePath(); }, "#3a2218", -150, 260, 0.25, 0.15, 7);
    ctx.strokeStyle = "rgba(160,100,60,0.55)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.quadraticCurveTo(-160, 40 + w1 * 0.5, -300, 70 + w2 * 0.8); ctx.moveTo(-20, 80); ctx.quadraticCurveTo(-170, 150, -300, 170 + w2 * 0.8); ctx.stroke(); ctx.restore(); }
  // cara de perfil mirando a la derecha: frente, nariz, labios, mentón y quijada
  const cara = () => { ctx.beginPath(); ctx.moveTo(-110, -40); ctx.quadraticCurveTo(-120, 80, -70, 130); ctx.quadraticCurveTo(-20, 170 + jd, 40, 176 + jd); ctx.quadraticCurveTo(84, 176 + jd, 92, 150 + jd); ctx.quadraticCurveTo(98, 128 + jd * 0.6, 88, 112);
    ctx.quadraticCurveTo(104, 100, 96, 88); if (PA) { ctx.lineTo(116, 70); ctx.quadraticCurveTo(124, 50, 108, 24); } else { ctx.lineTo(132, 66); ctx.quadraticCurveTo(140, 46, 112, 20); } ctx.quadraticCurveTo(116, -10, 104, -50); ctx.quadraticCurveTo(0, -110, -110, -40); ctx.closePath(); };
  relleno(cara, PK.sk, 0, 260, 0.2, 0.12);
  ctx.save(); cara(); ctx.clip(); ctx.fillStyle = "rgba(60,40,30,0.1)"; ctx.beginPath(); ctx.ellipse(30, 160 + jd, 80, 40, 0, 0, Math.PI * 2); ctx.fill(); if (mood !== "susto" && mood !== "frio") { ctx.fillStyle = "rgba(230,110,90,0.25)"; ctx.beginPath(); ctx.ellipse(40, 80, 30, 18, 0, 0, Math.PI * 2); ctx.fill(); } ctx.restore();
  relleno(() => { ctx.beginPath(); ctx.ellipse(-40, 30, 24, 34, 0, 0, Math.PI * 2); }, PK.sk, -40, 60, 0.25, 0.1, 7); // oreja
  // ojo de perfil
  const blink = parpado(t, 0.7), R = mood === "susto" ? 30 : 24;
  if (blink > 0.8) { ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(52, 10); ctx.quadraticCurveTo(66, 20, 80, 10); ctx.stroke(); }
  else { ctx.save(); ctx.beginPath(); ctx.ellipse(66, 8, 20, R, 0, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.clip(); circ(74, 10, mood === "susto" ? 9 : 14, PK.iris); circ(76, 10, mood === "susto" ? 5 : 7, OUT); circ(71, 4, 4, "#fff");
    if (mood === "frio") { ctx.fillStyle = PK.lid; ctx.fillRect(40, -30, 60, 26); } ctx.restore(); ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(66, 8, 20, R, 0, Math.PI * 1.1, Math.PI * 1.95); ctx.stroke(); }
  if (PA && blink <= 0.8) { ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.lineCap = "round"; [[70, -14, 80, -32], [82, -8, 96, -22], [90, 2, 106, -6]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }); }
  if (PA) { ctx.fillStyle = "rgba(240,110,140,0.4)"; ctx.beginPath(); ctx.ellipse(30, 84, 32, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = OUT; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(-40, 92, 22, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#ffcf3a"; ctx.lineWidth = 6; ctx.stroke(); }
  ctx.save(); ctx.translate(66, -34 - A * 6 + (mood === "susto" ? -12 : 0)); ctx.rotate(mood === "susto" ? -0.3 : mood === "bravo" ? 0.35 : -0.05); ctx.strokeStyle = PK.hair; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-26, 4); ctx.quadraticCurveTo(0, -8, 26, 0); ctx.stroke(); ctx.restore();
  // boca de perfil
  ctx.save(); ctx.translate(80, 120 + jd * 0.5);
  if (mood === "frio") { ctx.fillStyle = "#4a1820"; rr(-26, -12, 30, 26, 6); ctx.fill(); ctx.fillStyle = "#fff"; rr(-22, -10 + Math.sin(t * 40) * 2, 22, 9, 2); ctx.fill(); rr(-22, 3, 22, 9, 2); ctx.fill(); }
  else if (A > 0.1 || mood === "susto") { const h = 10 + Math.max(A, mood === "susto" ? 0.7 : 0) * 34; ctx.fillStyle = "#4e141d"; ctx.beginPath(); ctx.moveTo(14, -8); ctx.quadraticCurveTo(-22, -6, -26, 4); ctx.quadraticCurveTo(-20, h, 10, h); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#fff"; ctx.fillRect(-20, -8, 32, 8); ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.stroke(); }
  else { ctx.strokeStyle = PA ? "#c2335e" : OUT; ctx.lineWidth = PA ? 11 : 7; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(14, -2); ctx.quadraticCurveTo(-8, mood === "feliz" ? 14 : 4, -24, mood === "feliz" ? -8 : 2); ctx.stroke(); }
  if (PA && (A > 0.1 || mood === "susto")) { ctx.strokeStyle = "#d23c68"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(14, -8); ctx.quadraticCurveTo(-22, -6, -26, 4); ctx.stroke(); } // labios pintados
  ctx.restore();
  if (!PA) { ctx.fillStyle = "rgba(42,26,18,0.8)"; ctx.beginPath(); ctx.moveTo(98, 100); ctx.quadraticCurveTo(80, 92, 60, 104); ctx.quadraticCurveTo(80, 100, 98, 106); ctx.fill(); } // bigote
  if (mood === "susto") { ctx.fillStyle = "rgba(150,210,255,0.9)"; ctx.beginPath(); ctx.moveTo(-6, -10); ctx.quadraticCurveTo(8, 14, -6, 26); ctx.quadraticCurveTo(-20, 14, -6, -10); ctx.fill(); }
  // casco abierto de perfil, con gafas arriba
  const casco = () => { ctx.beginPath(); ctx.moveTo(-150, 70); ctx.quadraticCurveTo(-170, -120, -40, -170); ctx.quadraticCurveTo(80, -200, 120, -90); ctx.quadraticCurveTo(128, -60, 112, -46); ctx.quadraticCurveTo(20, -90, -70, -40); ctx.quadraticCurveTo(-96, 0, -86, 70); ctx.closePath(); };
  relleno(casco, PA ? "#7b4fd6" : "#e2382f", -20, 300, 0.3, 0.12);
  ctx.save(); casco(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(-50, -130, 60, 18, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = PA ? "#5a35a8" : "#a8231d"; ctx.fillRect(-170, 40, 120, 40); ctx.restore();
  ctx.save(); ctx.translate(-70, -90); ctx.strokeStyle = OUT; ctx.lineWidth = 5; ctx.beginPath();
  if (PA) { ctx.fillStyle = "#ff6fa5"; ctx.moveTo(0, 24); ctx.bezierCurveTo(-40, -6, -24, -34, 0, -16); ctx.bezierCurveTo(24, -34, 40, -6, 0, 24); } else { ctx.fillStyle = "#ffd23f"; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 12 : 28; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } }
  ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  relleno(() => { ctx.beginPath(); ctx.ellipse(70, -112, 46, 32, 0.25, 0, Math.PI * 2); }, "#3b3f4a", 70, 100, 0.2, 0.1); ctx.save(); ctx.beginPath(); ctx.ellipse(74, -112, 34, 22, 0.25, 0, Math.PI * 2); ctx.clip(); const g = ctx.createLinearGradient(40, -134, 110, -90); g.addColorStop(0, "#9fd6ff"); g.addColorStop(1, "#2a5f8c"); ctx.fillStyle = g; ctx.fillRect(30, -140, 90, 60); ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.beginPath(); ctx.ellipse(66, -122, 14, 5, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.strokeStyle = "#3a2a20"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-90, 66); ctx.quadraticCurveTo(-60, 150 + jd * 0.6, 10, 170 + jd); ctx.stroke(); // barbuquejo
  if (o.wet) { ctx.fillStyle = `rgba(150,205,255,${0.9 * o.wet})`; for (let i = 0; i < 4; i++) { const k = (t * 1.5 + i / 4) % 1; ctx.beginPath(); ctx.ellipse(-120 + i * 50, 70 + k * 140, 7, 13, 0, 0, Math.PI * 2); ctx.fill(); } }
}

// las escenas existentes usan parce()/rigo(): ahora dibujan las versiones nuevas
window.parce = window.parcePro;
window.rigo = window.rigoPro;
window.rellenoM = relleno; window.MU = { relleno, sombreado, extremidad, capsula, franja, mano, cabezaParce, perfilParce, cabezaRigo, vozDe, PK, RK, OUT }; // para que las escenas dibujen piezas con el mismo acabado
})();

window.parceraPro = (x, y, s, t, o = {}) => window.parcePro(x, y, s, t, Object.assign({ parcera: true }, o));
