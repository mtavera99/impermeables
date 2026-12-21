// EL PARCE versión "pro" dibujada por código: sombreado por volumen, ojos con iris y párpados,
// boca que sigue la voz, caminado con rodillas y brazos, respiración y movimiento secundario.
// parcePro(x, y, s, t, o): pies en (x, y), alto ≈ 1200·s.
// o: { walk: fase (rad) o null, wave: 0..1, mood: "feliz"|"susto", look: [-1..1, -1..1] }
(() => {
const OUT = "#17121c", SK = "#d9a074", SKD = "#b97e55", SKL = "#f0c29a", JEAN = "#4a78b0", JEAND = "#30598d", JEANL = "#6f9bd0";
const PANT = "#3d5f8f", PANTD = "#2b466d", BOOT = "#8a5a33", BOOTD = "#5e3b20", GLOVE = "#26262c", RED = "#e2382f", REDD = "#a8231d";
const lw = 9; // grosor del contorno

// sombra lateral: dentro del path, una banda oscura del lado derecho (dx) y un brillo del lado izquierdo
function sombreado(path, cx, w, sombra = 0.3, brillo = 0.16) {
  ctx.save(); path(); ctx.clip();
  const g = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
  g.addColorStop(0, `rgba(255,255,255,${brillo})`); g.addColorStop(0.4, "rgba(255,255,255,0)"); g.addColorStop(0.55, "rgba(0,0,0,0)"); g.addColorStop(0.85, `rgba(60,20,30,${sombra * 0.8})`); g.addColorStop(1, `rgba(40,15,30,${sombra})`);
  ctx.fillStyle = g; ctx.fillRect(cx - w, -3000, w * 2, 6000); ctx.restore();
}
function relleno(path, col, cx, w, sombra, brillo) { ctx.save(); path(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); sombreado(path, cx, w, sombra, brillo); ctx.save(); path(); ctx.strokeStyle = OUT; ctx.lineWidth = lw; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); ctx.restore(); }
// tramo de extremidad redondeado (cápsula) de a → b con ancho w
function capsula(a, b, w) { return () => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), an = Math.atan2(dy, dx); ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(0, -w / 2); ctx.lineTo(L, -w / 2 * 0.92); ctx.arc(L, 0, w / 2 * 0.92, -Math.PI / 2, Math.PI / 2); ctx.lineTo(0, w / 2); ctx.arc(0, 0, w / 2, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.restore(); }; }
function extremidad(a, b, w, col, sombra = 0.3) { const p = capsula(a, b, w); relleno(p, col, (a[0] + b[0]) / 2, w * 1.3, sombra, 0.14); }

// boca que sigue la voz: abre según la sílaba (envolvente por palabra) y cambia de forma por vocal aproximada
function bocaVoz(t) {
  if (typeof WORDS === "undefined" || !WORDS.length) return { a: 0, w: 1 };
  const w = WORDS.find((q) => t >= q.s - 0.03 && t <= (q.e || q.s + 0.25) + 0.03); if (!w) return { a: 0, w: 1 };
  const d = Math.max(0.12, (w.e || w.s + 0.25) - w.s), k = clamp((t - w.s) / d), syl = Math.max(1, Math.round(d / 0.16));
  const env = Math.sin(k * Math.PI) * 0.35 + 0.65, s = Math.abs(Math.sin(k * syl * Math.PI));
  const v = (w.w.match(/[aeiouáéíóú]/gi) || ["a"])[Math.floor(k * syl) % Math.max(1, (w.w.match(/[aeiouáéíóú]/gi) || ["a"]).length)].toLowerCase();
  const ancho = /[oóuú]/.test(v) ? 0.7 : /[eéií]/.test(v) ? 1.15 : 1;
  return { a: clamp(0.15 + s * env * 0.85), w: ancho };
}
function parpado(t, seed = 0.7) { const p = (t + seed) % 3.3; return p < 0.16 ? Math.sin(p / 0.16 * Math.PI) : 0; }

window.parcePro = function (x, y, s, t, o = {}) {
  const walk = o.walk, wave = o.wave || 0, mood = o.mood || "feliz", look = o.look || [0, 0];
  const habla = bocaVoz(t), resp = Math.sin(t * 2.6);
  const paso = walk == null ? 0 : walk, andando = walk != null;
  const bob = andando ? -Math.abs(Math.sin(paso)) * 22 : resp * 4 - habla.a * 4;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // sombra en el piso
  ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.ellipse(0, 4, 210 - bob * 1.5, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.translate(0, bob);
  const lean = andando ? 0.04 : 0;
  // ── piernas (cadera → rodilla → tobillo) ──
  const hipY = -500, thigh = 235, shin = 225;
  const pierna = (sd, fase) => {
    const a1 = andando ? Math.sin(fase) * 0.5 : sd * 0.04, kneeB = andando ? Math.max(0, -Math.cos(fase)) * 0.8 + 0.08 : 0.04;
    const H = [sd * 70, hipY], K = [H[0] + Math.sin(a1) * thigh, H[1] + Math.cos(a1) * thigh], A = [K[0] + Math.sin(a1 - kneeB) * shin, K[1] + Math.cos(a1 - kneeB) * shin];
    extremidad(H, K, 104, PANT, 0.3); extremidad(K, A, 92, PANT, 0.3);
    // dobladillo y bota
    relleno(() => { ctx.beginPath(); ctx.ellipse(A[0], A[1] - 10, 54, 22, 0, 0, Math.PI * 2); }, "#7fa6d6", A[0], 110, 0.25, 0.1);
    const lift = andando ? Math.max(0, Math.sin(fase)) * 0.25 : 0;
    ctx.save(); ctx.translate(A[0], A[1] + 6); ctx.rotate(-lift);
    relleno(() => { ctx.beginPath(); ctx.moveTo(-50, -34); ctx.lineTo(44, -34); ctx.quadraticCurveTo(110, -20, 112, 18); ctx.lineTo(-54, 22); ctx.closePath(); }, BOOT, 30, 170, 0.32, 0.12);
    ctx.fillStyle = BOOTD; ctx.fillRect(-56, 12, 170, 12); ctx.strokeStyle = "#e8d2b0"; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-18 + i * 14, -30); ctx.lineTo(-6 + i * 14, -18); ctx.stroke(); }
    ctx.restore();
  };
  const f = paso;
  pierna(-1, f + Math.PI); pierna(1, f);
  ctx.save(); ctx.rotate(lean);
  // ── cubo de domicilios (detrás, con inercia) ──
  const lag = andando ? Math.sin(paso * 2 - 0.6) * 6 : resp * 2;
  ctx.save(); ctx.translate(40, -840 + lag); ctx.rotate(0.03 + lag * 0.002);
  relleno(() => { ctx.beginPath(); rr(-200, -170, 400, 360, 34); }, "#ff8a1f", 0, 420, 0.3, 0.2);
  relleno(() => { ctx.beginPath(); rr(-200, -170, 400, 70, 30); }, "#ffa54a", 0, 420, 0.2, 0.2);
  ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-170, 120); ctx.lineTo(170, 120); ctx.stroke();
  ctx.restore();
  // ── torso: chaqueta de jean ──
  const torso = () => { ctx.beginPath(); ctx.moveTo(-178, -480); ctx.quadraticCurveTo(-196, -700, -150, -840); ctx.quadraticCurveTo(0, -880, 150, -840); ctx.quadraticCurveTo(196, -700, 178, -480); ctx.quadraticCurveTo(0, -450, -178, -480); ctx.closePath(); };
  ctx.save(); ctx.translate(0, resp * -3); ctx.scale(1 + resp * 0.006, 1);
  // camiseta blanca
  relleno(() => { ctx.beginPath(); ctx.moveTo(-70, -850); ctx.lineTo(70, -850); ctx.lineTo(54, -480); ctx.lineTo(-54, -480); ctx.closePath(); }, "#ece4d6", 0, 140, 0.2, 0);
  relleno(torso, JEAN, 0, 380, 0.32, 0.16);
  // camiseta asomada entre las solapas
  ctx.save(); torso(); ctx.clip(); ctx.fillStyle = "#ece4d6"; ctx.beginPath(); ctx.moveTo(-60, -860); ctx.lineTo(60, -860); ctx.lineTo(36, -490); ctx.lineTo(-36, -490); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.strokeStyle = OUT; ctx.lineWidth = 6; [[-60, 1], [60, -1]].forEach(([x0, sd]) => { ctx.beginPath(); ctx.moveTo(x0, -860); ctx.lineTo(x0 - sd * 24, -490); ctx.stroke(); });
  // costuras, bolsillos y botones (detalle de jean)
  ctx.strokeStyle = "rgba(240,200,120,0.75)"; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); [[-1], [1]].forEach(([sd]) => { ctx.beginPath(); ctx.moveTo(sd * 70, -650); ctx.lineTo(sd * 168, -660); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sd * 84, -560); ctx.lineTo(sd * 84, -490); ctx.stroke(); }); ctx.setLineDash([]);
  [[-1], [1]].forEach(([sd]) => { relleno(() => { ctx.beginPath(); rr(sd > 0 ? 90 : -160, -720, 70, 62, 10); }, JEANL, sd * 125, 80, 0.2, 0.1); circ(sd * 125, -700, 7, "#c9a46a"); });
  // cuello de la chaqueta
  [[-1], [1]].forEach(([sd]) => relleno(() => { ctx.beginPath(); ctx.moveTo(sd * 60, -872); ctx.lineTo(sd * 140, -856); ctx.lineTo(sd * 96, -780); ctx.closePath(); }, JEANL, sd * 100, 100, 0.25, 0.1));
  // correas del cubo
  ctx.strokeStyle = OUT; ctx.lineWidth = 30; [[-1], [1]].forEach(([sd]) => { ctx.beginPath(); ctx.moveTo(sd * 130, -850); ctx.quadraticCurveTo(sd * 150, -700, sd * 165, -560); ctx.stroke(); });
  ctx.strokeStyle = "#ff8a1f"; ctx.lineWidth = 20; [[-1], [1]].forEach(([sd]) => { ctx.beginPath(); ctx.moveTo(sd * 130, -850); ctx.quadraticCurveTo(sd * 150, -700, sd * 165, -560); ctx.stroke(); });
  ctx.restore();
  // ── brazos (hombro → codo → mano) ──
  const brazoP = (sd, a1, a2, mano) => {
    const S = [sd * 168, -810], E = [S[0] + Math.sin(a1) * 200, S[1] + Math.cos(a1) * 200], Hh = [E[0] + Math.sin(a1 + a2) * 185, E[1] + Math.cos(a1 + a2) * 185];
    extremidad(S, E, 92, JEAN, 0.3); extremidad(E, Hh, 82, JEAN, 0.3);
    relleno(() => { ctx.beginPath(); ctx.ellipse(Hh[0] - Math.sin(a1 + a2) * 12, Hh[1] - Math.cos(a1 + a2) * 12, 46, 30, -(a1 + a2), 0, Math.PI * 2); }, "#7fa6d6", Hh[0], 90, 0.25, 0.1); // puño de la manga
    ctx.save(); ctx.translate(Hh[0], Hh[1]); ctx.rotate(-(a1 + a2));
    if (mano === "abierta") { // guante abierto, dedos separados
      relleno(() => { ctx.beginPath(); ctx.ellipse(0, 40, 46, 50, 0, 0, Math.PI * 2); }, GLOVE, 0, 100, 0.25, 0.2);
      [-30, -10, 10, 30].forEach((dx, i) => relleno(capsula([dx * 0.8, 60], [dx * 1.5, 120 - Math.abs(i - 1.5) * 8], 24), GLOVE, dx, 30, 0.2, 0.2));
      relleno(capsula([40, 30], [78, 4], 24), GLOVE, 60, 30, 0.2, 0.2);
    } else relleno(() => { ctx.beginPath(); ctx.ellipse(0, 34, 44, 46, 0, 0, Math.PI * 2); }, GLOVE, 0, 100, 0.25, 0.2);
    ctx.restore();
  };
  const sw = andando ? Math.sin(paso) * 0.45 : 0;
  brazoP(-1, -0.12 - sw, -0.25, "puno");
  const wv = Math.sin(t * 11) * 0.38 * wave;
  brazoP(1, lerp(0.15 + sw, 2.6, easeInOut(wave)), lerp(0.25, 0.4 + wv, easeInOut(wave)), wave > 0.5 ? "abierta" : "puno");
  // ── cabeza ──
  const tilt = (andando ? Math.sin(paso) * 0.03 : 0) + Math.sin(t * 1.7) * 0.02 + habla.a * 0.025 * Math.sin(t * 7);
  ctx.save(); ctx.translate(0, -1080 + habla.a * 4); ctx.rotate(tilt);
  // cuello
  relleno(() => { ctx.beginPath(); rr(-52, 120, 104, 110, 24); }, SK, 0, 120, 0.35, 0);
  // orejas
  [[-1], [1]].forEach(([sd]) => relleno(() => { ctx.beginPath(); ctx.ellipse(sd * 168, 40, 30, 44, 0, 0, Math.PI * 2); }, SK, sd * 168, 70, 0.25, 0.1));
  // cara (forma de mandíbula, no círculo)
  const cara = () => { ctx.beginPath(); ctx.moveTo(-160, -40); ctx.quadraticCurveTo(-168, 120, -96, 176); ctx.quadraticCurveTo(0, 236, 96, 176); ctx.quadraticCurveTo(168, 120, 160, -40); ctx.quadraticCurveTo(0, -120, -160, -40); ctx.closePath(); };
  relleno(cara, SK, 0, 330, 0.18, 0.12);
  // barba de 3 días
  ctx.save(); cara(); ctx.clip(); ctx.fillStyle = "rgba(60,40,30,0.16)"; ctx.beginPath(); ctx.ellipse(0, 175, 120, 70, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  // ojos con iris, brillo y párpado
  const blink = parpado(t), lk = look;
  const susto = mood === "susto";
  [[-1], [1]].forEach(([sd]) => {
    const ex = sd * 66, ey = 30, rx = 38, ry = susto ? 48 : 42;
    ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.clip();
    circ(ex + lk[0] * 10, ey + lk[1] * 8 + 4, 24, "#6b3f1f"); circ(ex + lk[0] * 10, ey + lk[1] * 8 + 4, 13, OUT); circ(ex + lk[0] * 10 - 8, ey + lk[1] * 8 - 6, 7, "#fff"); circ(ex + lk[0] * 10 + 8, ey + lk[1] * 8 + 10, 3, "#fff");
    const lid = blink * (ry * 2) + (mood === "feliz" ? 6 : 0); // párpado que baja
    ctx.fillStyle = SKD; ctx.fillRect(ex - rx - 2, ey - ry - 2, rx * 2 + 4, lid); ctx.restore();
    ctx.strokeStyle = OUT; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(ex, ey, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    if (blink > 0.85) { ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(ex - rx, ey + 4); ctx.quadraticCurveTo(ex, ey + 18, ex + rx, ey + 4); ctx.stroke(); }
    // ceja que se mueve al hablar
    const by = ey - (susto ? 78 : 64) - habla.a * 8, ba = sd * (susto ? -0.25 : -0.08) + sd * Math.sin(t * 6) * 0.04 * habla.a;
    ctx.save(); ctx.translate(ex, by); ctx.rotate(ba); ctx.fillStyle = "#2a1a12"; ctx.beginPath(); ctx.moveTo(-40, 8); ctx.quadraticCurveTo(0, -16, 42, 4); ctx.quadraticCurveTo(0, -4, -40, 8); ctx.closePath(); ctx.lineWidth = 12; ctx.strokeStyle = "#2a1a12"; ctx.stroke(); ctx.restore();
  });
  // nariz con volumen
  relleno(() => { ctx.beginPath(); ctx.moveTo(-6, 50); ctx.quadraticCurveTo(-30, 104, -20, 116); ctx.quadraticCurveTo(4, 128, 26, 112); ctx.quadraticCurveTo(22, 80, 6, 50); }, SKL, 0, 60, 0.12, 0.1);
  // cachetes
  [[-1], [1]].forEach(([sd]) => { ctx.fillStyle = "rgba(230,110,90,0.22)"; ctx.beginPath(); ctx.ellipse(sd * 105, 112, 32, 18, 0, 0, Math.PI * 2); ctx.fill(); });
  // bigote ralo
  ctx.fillStyle = "rgba(42,26,18,0.85)"; ctx.beginPath(); ctx.moveTo(-50, 146); ctx.quadraticCurveTo(0, 126, 50, 146); ctx.quadraticCurveTo(0, 138, -50, 146); ctx.fill();
  // boca: sonrisa + apertura según la voz
  const A = habla.a, mw = 52 * habla.w * (1 + (mood === "feliz" ? 0.12 : 0));
  ctx.save(); ctx.translate(0, 168);
  if (A < 0.12) { ctx.strokeStyle = OUT; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-mw, -6); ctx.quadraticCurveTo(0, 46, mw, -10); ctx.stroke(); }
  else { const hgt = 10 + A * 46; ctx.beginPath(); ctx.moveTo(-mw, -6); ctx.quadraticCurveTo(0, 6, mw, -6); ctx.quadraticCurveTo(mw * 0.8, hgt, 0, hgt + 6); ctx.quadraticCurveTo(-mw * 0.8, hgt, -mw, -6); ctx.closePath(); ctx.fillStyle = "#5a1a22"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = "#fff"; ctx.fillRect(-mw, -10, mw * 2, 14); ctx.fillStyle = "#e0606e"; ctx.beginPath(); ctx.ellipse(0, hgt + 4, mw * 0.55, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); ctx.strokeStyle = OUT; ctx.lineWidth = 7; ctx.stroke(); }
  ctx.restore();
  // casco abierto rojo con brillo, calcomanías y gafas
  const casco = () => { ctx.beginPath(); ctx.moveTo(-196, 60); ctx.quadraticCurveTo(-214, -150, -90, -232); ctx.quadraticCurveTo(0, -270, 90, -232); ctx.quadraticCurveTo(214, -150, 196, 60); ctx.lineTo(162, 60); ctx.quadraticCurveTo(170, -60, 120, -96); ctx.quadraticCurveTo(0, -150, -120, -96); ctx.quadraticCurveTo(-170, -60, -162, 60); ctx.closePath(); };
  relleno(casco, RED, 0, 420, 0.3, 0.12);
  ctx.save(); casco(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(-90, -190, 70, 22, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = REDD; ctx.fillRect(-220, 30, 440, 40); ctx.restore();
  ctx.save(); ctx.translate(140, -60); ctx.rotate(0.3); ctx.fillStyle = "#ffd23f"; ctx.strokeStyle = OUT; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 14 : 32; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(170, 20); ctx.rotate(1.2); ctx.fillStyle = "#ffd23f"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.strokeText("99", 0, 0); ctx.fillText("99", 0, 0); ctx.restore();
  // gafas sobre el casco (correa + lentes con reflejo)
  ctx.fillStyle = "#5a3a22"; ctx.beginPath(); ctx.moveTo(-200, -120); ctx.quadraticCurveTo(0, -190, 200, -120); ctx.lineTo(200, -92); ctx.quadraticCurveTo(0, -160, -200, -92); ctx.closePath(); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 5; ctx.stroke();
  [[-1], [1]].forEach(([sd]) => { relleno(() => { ctx.beginPath(); ctx.ellipse(sd * 64, -150, 62, 42, sd * 0.12, 0, Math.PI * 2); }, "#3b3f4a", sd * 64, 130, 0.2, 0.1);
    ctx.save(); ctx.beginPath(); ctx.ellipse(sd * 64, -150, 48, 30, sd * 0.12, 0, Math.PI * 2); ctx.clip(); const g = ctx.createLinearGradient(sd * 64 - 48, -180, sd * 64 + 48, -120); g.addColorStop(0, "#9fd6ff"); g.addColorStop(1, "#2a5f8c"); ctx.fillStyle = g; ctx.fillRect(sd * 64 - 60, -190, 120, 80); ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.beginPath(); ctx.ellipse(sd * 64 - 16, -164, 18, 7, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
  ctx.restore(); // cabeza
  ctx.restore(); // lean
  ctx.restore();
};
})();
