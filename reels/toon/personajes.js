// Personajes fijos de la serie BikerPro (dic-2026): EL PARCE (mensajero joven) y DON RIGO (mecánico veterano).
// Se dibujan de frente, con los pies en (x, y). Altura ~1000 px con s = 1.
// o: { mood: "feliz"|"susto"|"bravo"|"guino"|"serio"|"frio", talk: 0..1 (boca), look: [-1..1, -1..1],
//      armL / armR: "abajo"|"saludo"|"senala"|"pulgar"|"jarra"|"arriba"|"tiembla", wet: 0..1, impermeable: bool }
(() => {
const PK = { skin: "#f0b98d", skinD: "#d38f63", hair: "#2a1d17" };
const RK = { skin: "#eab48e", skinD: "#c98a64", gray: "#d7d9de", grayD: "#a9adb6" };

// boca que se mueve con la voz: abierta mientras suena una palabra
window.hablando = function (t) {
  if (typeof WORDS === "undefined" || !WORDS.length) return 0;
  const w = WORDS.find((q) => t >= q.s - 0.02 && t <= (q.e || q.s + 0.25) + 0.02);
  return w ? 0.45 + 0.55 * Math.abs(Math.sin(t * 22)) : 0;
};
function parpadeo(t, seed) { const p = (t + seed) % 3.7; return p < 0.12 ? 1 - Math.abs(p - 0.06) / 0.06 : 0; }
function ellipse(x, y, rx, ry, col, rot = 0) { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill(); }
function line(pts, w, col) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
const OUT = "#1a1420"; // contorno

// ojos grandes de caricatura
function ojos(cx, cy, sep, r, t, o, seed) {
  const b = Math.max(parpadeo(t, seed), o.mood === "guino" ? 0 : 0), lk = o.look || [0, 0];
  [-1, 1].forEach((sd) => {
    const x = cx + sd * sep, cerrado = b > 0.5 || (o.mood === "guino" && sd === 1);
    if (cerrado) { line([[x - r * 0.8, cy], [x, cy + r * 0.35], [x + r * 0.8, cy]], r * 0.28, OUT); return; }
    const ry = o.mood === "susto" ? r * 1.25 : o.mood === "frio" ? r * 0.8 : r;
    ellipse(x, cy, r * 0.92, ry, "#fff"); ctx.strokeStyle = OUT; ctx.lineWidth = r * 0.16; ctx.beginPath(); ctx.ellipse(x, cy, r * 0.92, ry, 0, 0, Math.PI * 2); ctx.stroke();
    const pr = o.mood === "susto" ? r * 0.34 : r * 0.48; ellipse(x + lk[0] * r * 0.35, cy + lk[1] * r * 0.35, pr, pr, OUT);
    ellipse(x + lk[0] * r * 0.35 - pr * 0.35, cy + lk[1] * r * 0.35 - pr * 0.4, pr * 0.32, pr * 0.32, "#fff");
  });
}
function cejas(cx, cy, sep, w, th, col, mood) {
  const a = { bravo: 0.38, susto: -0.32, serio: 0.12, frio: -0.2, feliz: -0.08, guino: -0.1 }[mood] || 0, dy = mood === "susto" ? -w * 0.35 : 0;
  [-1, 1].forEach((sd) => { ctx.save(); ctx.translate(cx + sd * sep, cy + dy); ctx.rotate(sd * a); ctx.fillStyle = col; rr(-w / 2, -th / 2, w, th, th / 2); ctx.fill(); ctx.restore(); });
}
function boca(x, y, w, talk, mood, col = "#7a2230") {
  ctx.save(); ctx.translate(x, y);
  if (mood === "bravo" && talk < 0.2) { line([[-w * 0.4, 8], [0, -4], [w * 0.4, 8]], 12, OUT); ctx.restore(); return; }
  if (mood === "frio") { // dientes que castañetean
    ctx.fillStyle = OUT; rr(-w * 0.45, -18, w * 0.9, 36 + talk * 14, 14); ctx.fill(); ctx.fillStyle = "#fff"; for (let i = 0; i < 5; i++) { rr(-w * 0.4 + i * w * 0.17, -14, w * 0.13, 14, 3); ctx.fill(); rr(-w * 0.4 + i * w * 0.17, 4 + talk * 14, w * 0.13, 12, 3); ctx.fill(); } ctx.restore(); return; }
  const open = mood === "susto" ? Math.max(0.8, talk) : talk, h = 8 + open * w * 0.55;
  if (open < 0.08) { // sonrisa cerrada
    const sm = mood === "serio" ? 0.15 : 1; ctx.strokeStyle = OUT; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-w * 0.42, 0); ctx.quadraticCurveTo(0, w * 0.32 * sm, w * 0.42, 0); ctx.stroke(); ctx.restore(); return; }
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(-w * 0.45, 0); ctx.quadraticCurveTo(0, -h * 0.25, w * 0.45, 0); ctx.quadraticCurveTo(w * 0.3, h * 1.1, 0, h * 1.1); ctx.quadraticCurveTo(-w * 0.3, h * 1.1, -w * 0.45, 0); ctx.fill();
  ctx.save(); ctx.clip(); ellipse(0, h * 1.05, w * 0.25, h * 0.4, "#e2566a"); ctx.fillStyle = "#fff"; ctx.fillRect(-w * 0.35, -h, w * 0.7, h * 0.95); ctx.restore(); ctx.restore();
}
// brazo de 2 tramos con mano; ang en radianes desde el hombro (0 = abajo)
function brazo(sx, sy, a1, a2, len, w, col, mano, t, extra) {
  const ex = sx + Math.sin(a1) * len, ey = sy + Math.cos(a1) * len, hx = ex + Math.sin(a1 + a2) * len * 0.92, hy = ey + Math.cos(a1 + a2) * len * 0.92;
  line([[sx, sy], [ex, ey], [hx, hy]], w + 14, OUT); line([[sx, sy], [ex, ey], [hx, hy]], w, col);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(-(a1 + a2)); ellipse(0, 10, w * 0.62, w * 0.6, OUT); ellipse(0, 10, w * 0.52, w * 0.5, mano);
  if (extra === "pulgar") { ctx.save(); ctx.rotate(Math.PI); rr(-12, 10, 24, 52, 12); ctx.fillStyle = OUT; ctx.fill(); rr(-8, 14, 16, 44, 8); ctx.fillStyle = mano; ctx.fill(); ctx.restore(); }
  if (extra === "senala") { ctx.save(); rr(-11, 20, 22, 60, 11); ctx.fillStyle = OUT; ctx.fill(); rr(-7, 24, 14, 52, 7); ctx.fillStyle = mano; ctx.fill(); ctx.restore(); }
  ctx.restore(); return [hx, hy];
}
function pose(name, side, t) { // [a1, a2] — side: -1 izquierda (de la pantalla), 1 derecha
  const s = side, w = Math.sin(t * 9);
  switch (name) {
    case "saludo": return [s * 2.5, s * (0.35 + 0.35 * w)];
    case "arriba": return [s * 2.7, s * 0.2];
    case "senala": return [s * 1.6, s * 0.15];
    case "pulgar": return [s * 1.2, s * 1.5];
    case "jarra": return [s * 0.9, -s * 1.9];
    case "tiembla": return [s * (0.5 + 0.05 * Math.sin(t * 60)), -s * 2.2];
    case "sostiene": return [s * 0.45, s * 1.25];
    default: return [s * 0.22, s * 0.05];
  }
}
function gotas(x, y, w, h, t, k) { if (k <= 0) return; ctx.save(); ctx.fillStyle = `rgba(140,200,255,${0.9 * k})`; for (let i = 0; i < 14; i++) { const gx = x + rnd(i + 40) * w, gy = y + ((rnd(i + 41) * h + t * 420) % h); ctx.beginPath(); ctx.moveTo(gx, gy - 14); ctx.quadraticCurveTo(gx + 8, gy, gx, gy + 6); ctx.quadraticCurveTo(gx - 8, gy, gx, gy - 14); ctx.fill(); } ctx.restore(); }

// ═══════════════ EL PARCE ═══════════════
// mensajero joven: casco abierto rojo con calcomanías y gafas arriba, cubo naranja de domicilios en la espalda,
// chaqueta negra con franja naranja (o el impermeable BikerPro), jean y tenis.
window.parce = function (x, y, s, t, o = {}) {
  o = Object.assign({ mood: "feliz", talk: hablando(t), armL: "abajo", armR: "abajo" }, o);
  const bob = Math.sin(t * 3.2) * 6 + (o.mood === "frio" ? Math.sin(t * 50) * 5 : 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(0, bob);
  ellipse(0, 6, 230, 34, "rgba(0,0,0,0.25)");
  const imp = o.impermeable, JK = imp ? "#16181d" : "#23262e", ST = imp ? (o.stripe || "#ff8a1f") : "#ff8a1f";
  // cubo de domicilios (detrás)
  if (o.cubo !== false) { ctx.save(); ctx.translate(0, -720); ctx.rotate(0.02); ctx.fillStyle = OUT; rr(-215, -150, 430, 330, 30); ctx.fill(); ctx.fillStyle = "#ff8a1f"; rr(-200, -136, 400, 302, 24); ctx.fill(); ctx.fillStyle = "#ffb15c"; rr(-200, -136, 400, 60, 24); ctx.fill(); ctx.restore(); }
  // piernas
  const PN = imp ? "#16181d" : "#2f4a7a";
  [-1, 1].forEach((sd) => { line([[sd * 62, -430], [sd * 70, -60]], 112, OUT); line([[sd * 62, -430], [sd * 70, -60]], 96, PN);
    if (imp) line([[sd * 72, -330], [sd * 72, -90]], 10, ST);
    ctx.fillStyle = OUT; rr(sd * 70 - 72 + sd * 14, -74, 144, 80, 34); ctx.fill(); ctx.fillStyle = imp ? "#16181d" : "#f4f4f4"; rr(sd * 70 - 64 + sd * 14, -68, 128, 64, 28); ctx.fill(); ctx.fillStyle = imp ? "#3a3f4a" : "#e53935"; rr(sd * 70 - 64 + sd * 14, -20, 128, 16, 6); ctx.fill(); });
  // torso
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(-190, -470); ctx.quadraticCurveTo(-205, -720, -150, -800); ctx.lineTo(150, -800); ctx.quadraticCurveTo(205, -720, 190, -470); ctx.quadraticCurveTo(0, -410, -190, -470); ctx.fill();
  ctx.fillStyle = JK; ctx.beginPath(); ctx.moveTo(-176, -478); ctx.quadraticCurveTo(-190, -715, -140, -786); ctx.lineTo(140, -786); ctx.quadraticCurveTo(190, -715, 176, -478); ctx.quadraticCurveTo(0, -424, -176, -478); ctx.fill();
  ctx.fillStyle = ST; ctx.fillRect(-184, -640, 368, 34); line([[0, -786], [0, -440]], 8, "#3a3f4a");
  ctx.fillStyle = imp ? "#ff8a1f" : "#fff"; rr(-96, -738, 192, 50, 12); ctx.fill(); ctx.fillStyle = imp ? "#16181d" : "#1e2230"; ctx.font = `900 32px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(imp ? "BIKERPRO" : "PARCE", 0, -712);
  if (imp) { ctx.fillStyle = "#3a3f4a"; rr(-176, -500, 352, 22, 10); ctx.fill(); }
  // cuello
  ctx.fillStyle = OUT; rr(-70, -840, 140, 70, 20); ctx.fill(); ctx.fillStyle = PK.skin; rr(-58, -836, 116, 62, 16); ctx.fill();
  if (imp) { ctx.fillStyle = OUT; rr(-104, -830, 208, 66, 26); ctx.fill(); ctx.fillStyle = JK; rr(-94, -824, 188, 54, 22); ctx.fill(); }
  // brazos
  const [l1, l2] = pose(o.armL, -1, t), [r1, r2] = pose(o.armR, 1, t);
  const hL = brazo(-168, -750, l1, l2, 190, 74, JK, PK.skin, t, o.armL === "pulgar" ? "pulgar" : o.armL === "senala" ? "senala" : null);
  const hR = brazo(168, -750, r1, r2, 190, 74, JK, PK.skin, t, o.armR === "pulgar" ? "pulgar" : o.armR === "senala" ? "senala" : null);
  if (imp) [[-168, -750, l1, l2], [168, -750, r1, r2]].forEach(([sx, sy, a1, a2]) => { const ex = sx + Math.sin(a1) * 190, ey = sy + Math.cos(a1) * 190, hx = ex + Math.sin(a1 + a2) * 175, hy = ey + Math.cos(a1 + a2) * 175; line([[sx, sy], [ex, ey], [hx, hy]], 10, ST); });
  if (o.objeto) o.objeto(hL, hR);
  // cabeza
  ctx.save(); ctx.translate(0, -1040); ctx.rotate((o.tilt || 0) + (o.mood === "frio" ? Math.sin(t * 55) * 0.03 : 0));
  ellipse(-178, 30, 40, 52, OUT); ellipse(-178, 30, 30, 42, PK.skin); ellipse(178, 30, 40, 52, OUT); ellipse(178, 30, 30, 42, PK.skin); // orejas
  ellipse(0, 20, 188, 200, OUT); ellipse(0, 20, 176, 188, PK.skin);
  // casco abierto
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(0, -10, 212, Math.PI * 1.02, Math.PI * 1.98); ctx.lineTo(214, 40); ctx.lineTo(176, 40); ctx.quadraticCurveTo(168, -90, 0, -112); ctx.quadraticCurveTo(-168, -90, -176, 40); ctx.lineTo(-214, 40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#e53935"; ctx.beginPath(); ctx.arc(0, -10, 200, Math.PI * 1.03, Math.PI * 1.97); ctx.lineTo(202, 30); ctx.lineTo(184, 30); ctx.quadraticCurveTo(174, -100, 0, -124); ctx.quadraticCurveTo(-174, -100, -184, 30); ctx.lineTo(-202, 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.28)"; ctx.beginPath(); ctx.ellipse(-80, -150, 70, 26, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffd23f"; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr2 = i % 2 ? 16 : 36; ctx.lineTo(120 + Math.cos(a) * rr2, -120 + Math.sin(a) * rr2); } ctx.fill(); // calcomanía estrella
  ctx.fillStyle = "#fff"; rr(-150, -88, 70, 30, 8); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `900 22px ${FONT}`; ctx.fillText("99", -115, -73);
  // gafas arriba del casco
  ctx.fillStyle = OUT; rr(-140, -206, 280, 74, 34); ctx.fill(); [-62, 62].forEach((dx) => { ellipse(dx, -169, 56, 30, "#5fb4ff"); ellipse(dx - 18, -178, 18, 8, "rgba(255,255,255,0.8)"); });
  // pelo que se asoma
  ctx.fillStyle = PK.hair; ctx.beginPath(); ctx.moveTo(-150, -40); ctx.quadraticCurveTo(-110, -110, -40, -92); ctx.quadraticCurveTo(-60, -60, -100, -50); ctx.fill();
  // cara
  cejas(0, -36, 68, 74, 22, PK.hair, o.mood); ojos(0, 20, 68, 42, t, o, 1.3);
  ellipse(0, 86, 26, 20, PK.skinD); // nariz
  if (o.mood !== "susto") { ellipse(-112, 108, 30, 16, "rgba(255,120,110,0.35)"); ellipse(112, 108, 30, 16, "rgba(255,120,110,0.35)"); }
  ctx.fillStyle = "rgba(42,29,23,0.85)"; ctx.beginPath(); ctx.moveTo(-58, 122); ctx.quadraticCurveTo(0, 104, 58, 122); ctx.quadraticCurveTo(0, 116, -58, 122); ctx.fill(); // bigote ralo
  boca(0, 140, 100, o.talk, o.mood);
  if (o.mood === "frio") { ctx.fillStyle = "rgba(120,180,255,0.35)"; ellipse(0, 40, 176, 170, "rgba(120,180,255,0.25)"); }
  ctx.restore();
  gotas(-230, -1260, 460, 1260, t, o.wet || 0);
  ctx.restore();
};

// ═══════════════ DON RIGO ═══════════════
// mecánico paisa de 60 años: calvo con pelo canoso a los lados, bigotazo, gafas en la punta de la nariz,
// overol azul con manchas de aceite y parche "RIGO", trapo rojo al hombro, llave en la mano.
window.rigo = function (x, y, s, t, o = {}) {
  o = Object.assign({ mood: "serio", talk: hablando(t), armL: "abajo", armR: "abajo" }, o);
  const bob = Math.sin(t * 2.6 + 1) * 5;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(0, bob);
  ellipse(0, 6, 240, 34, "rgba(0,0,0,0.25)");
  const OV = "#2f5d9e", OVD = "#244a80";
  [-1, 1].forEach((sd) => { line([[sd * 70, -420], [sd * 74, -60]], 122, OUT); line([[sd * 70, -420], [sd * 74, -60]], 106, OV);
    ctx.fillStyle = OUT; rr(sd * 74 - 76 + sd * 10, -76, 152, 82, 30); ctx.fill(); ctx.fillStyle = "#4a3426"; rr(sd * 74 - 68 + sd * 10, -70, 136, 66, 26); ctx.fill(); });
  // barriga y torso
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(-200, -450); ctx.quadraticCurveTo(-250, -650, -160, -790); ctx.lineTo(160, -790); ctx.quadraticCurveTo(250, -650, 200, -450); ctx.quadraticCurveTo(0, -380, -200, -450); ctx.fill();
  ctx.fillStyle = OV; ctx.beginPath(); ctx.moveTo(-186, -458); ctx.quadraticCurveTo(-236, -650, -150, -776); ctx.lineTo(150, -776); ctx.quadraticCurveTo(236, -650, 186, -458); ctx.quadraticCurveTo(0, -394, -186, -458); ctx.fill();
  ctx.fillStyle = OVD; rr(-90, -560, 180, 110, 16); ctx.fill(); line([[0, -776], [0, -560]], 8, OVD); // bolsillo y cierre
  ctx.fillStyle = "rgba(20,20,26,0.55)"; ellipse(110, -520, 34, 20, "rgba(20,20,26,0.5)", 0.4); ellipse(-130, -610, 22, 14, "rgba(20,20,26,0.45)", -0.3); // manchas de aceite
  ctx.fillStyle = "#fff"; rr(40, -720, 120, 52, 10); ctx.fill(); ctx.fillStyle = "#e53935"; ctx.font = `900 34px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("RIGO", 100, -693);
  ctx.fillStyle = "#9aa3b0"; rr(-130, -548, 16, 70, 6); ctx.fill(); rr(-104, -548, 16, 60, 6); ctx.fill(); // destornilladores en el bolsillo
  ctx.fillStyle = OUT; rr(-66, -830, 132, 66, 20); ctx.fill(); ctx.fillStyle = RK.skin; rr(-54, -826, 108, 58, 16); ctx.fill();
  // trapo rojo al hombro
  ctx.fillStyle = "#c62828"; ctx.beginPath(); ctx.moveTo(-190, -790); ctx.quadraticCurveTo(-120, -820, -90, -780); ctx.lineTo(-120, -650); ctx.quadraticCurveTo(-170, -640, -200, -660); ctx.closePath(); ctx.fill(); line([[-180, -740], [-120, -735]], 6, "#8e1d1d");
  const [l1, l2] = pose(o.armL, -1, t), [r1, r2] = pose(o.armR, 1, t);
  const hL = brazo(-180, -740, l1, l2, 185, 82, OV, RK.skin, t, o.armL === "pulgar" ? "pulgar" : o.armL === "senala" ? "senala" : null);
  const hR = brazo(180, -740, r1, r2, 185, 82, OV, RK.skin, t, o.armR === "pulgar" ? "pulgar" : o.armR === "senala" ? "senala" : null);
  if (o.llave !== false) { ctx.save(); ctx.translate(hR[0], hR[1]); ctx.rotate(-(r1 + r2) + 0.3); ctx.fillStyle = OUT; rr(-14, 20, 28, 170, 12); ctx.fill(); ctx.fillStyle = "#c9ced6"; rr(-9, 24, 18, 162, 8); ctx.fill(); ctx.beginPath(); ctx.arc(0, 200, 36, 0, Math.PI * 2); ctx.fillStyle = OUT; ctx.fill(); ctx.beginPath(); ctx.arc(0, 200, 28, 0, Math.PI * 2); ctx.fillStyle = "#c9ced6"; ctx.fill(); ctx.fillStyle = OUT; rr(-12, 194, 24, 40, 4); ctx.fill(); ctx.restore(); }
  if (o.objeto) o.objeto(hL, hR);
  // cabeza
  ctx.save(); ctx.translate(0, -1030); ctx.rotate(o.tilt || 0);
  ellipse(-176, 30, 40, 54, OUT); ellipse(-176, 30, 30, 44, RK.skin); ellipse(176, 30, 40, 54, OUT); ellipse(176, 30, 30, 44, RK.skin);
  ellipse(0, 10, 186, 206, OUT); ellipse(0, 10, 174, 194, RK.skin);
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(-60, -140, 60, 26, -0.3, 0, Math.PI * 2); ctx.fill(); // brillo de la calva
  [-1, 1].forEach((sd) => { ctx.fillStyle = RK.gray; ctx.beginPath(); ctx.moveTo(sd * 176, -60); ctx.quadraticCurveTo(sd * 200, 20, sd * 168, 80); ctx.quadraticCurveTo(sd * 140, 20, sd * 150, -70); ctx.fill(); });
  line([[-60, -110], [-30, -122]], 6, RK.skinD); line([[30, -122], [60, -110]], 6, RK.skinD); line([[-40, -86], [40, -86]], 6, RK.skinD); // arrugas de la frente
  cejas(0, -30, 70, 86, 30, RK.grayD, o.mood); ojos(0, 22, 70, 36, t, o, 2.1);
  // gafas
  ctx.strokeStyle = OUT; ctx.lineWidth = 10; [-70, 70].forEach((dx) => { ctx.beginPath(); ctx.arc(dx, 34, 54, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = "rgba(190,225,255,0.18)"; ctx.fill(); }); line([[-16, 30], [16, 30]], 10, OUT);
  ellipse(0, 100, 34, 28, RK.skinD); ellipse(0, 94, 30, 24, "#e09a74"); // nariz
  boca(0, 160, 92, o.talk, o.mood === "serio" ? "serio" : o.mood);
  // bigotazo canoso (encima de la boca)
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(-130, 150); ctx.quadraticCurveTo(-90, 96, 0, 116); ctx.quadraticCurveTo(90, 96, 130, 150); ctx.quadraticCurveTo(70, 160 + (o.talk || 0) * -6, 0, 150); ctx.quadraticCurveTo(-70, 160, -130, 150); ctx.fill();
  ctx.fillStyle = RK.gray; ctx.beginPath(); ctx.moveTo(-120, 146); ctx.quadraticCurveTo(-86, 104, 0, 122); ctx.quadraticCurveTo(86, 104, 120, 146); ctx.quadraticCurveTo(66, 152, 0, 142); ctx.quadraticCurveTo(-66, 152, -120, 146); ctx.fill();
  if (o.mood === "bravo") { ctx.fillStyle = "rgba(255,80,60,0.25)"; ellipse(0, 0, 170, 180, "rgba(255,80,60,0.18)"); }
  ctx.restore();
  ctx.restore();
};

// letrero de capítulo arriba (identidad de la serie)
window.capitulo = function (quien, num, titulo, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(0, 1570 + (1 - easeOut(k)) * 120);
  ctx.fillStyle = "rgba(0,0,0,0.35)"; rr(70, 96, 940, 150, 34); ctx.fill(); ctx.fillStyle = "#ffd23f"; rr(60, 84, 940, 150, 34); ctx.fill();
  ctx.fillStyle = "#1e2230"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = `900 50px ${FONT}`; ctx.fillText(quien, 100, 132);
  ctx.fillStyle = "#e53935"; rr(760, 104, 210, 56, 18); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 36px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("CAP. " + num, 865, 133);
  ctx.fillStyle = "#1e2230"; ctx.textAlign = "left"; ctx.font = `700 38px ${FONT}`; ctx.fillText(titulo, 100, 196); ctx.restore();
};

// hoja de personajes (para mostrarle al dueño)
window.hojaPersonajes = function (t = 0.4) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); WORDS = [];
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#ffe9a8"); g.addColorStop(1, "#ffb86b"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) { ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.beginPath(); ctx.arc(rnd(i) * W, rnd(i + 5) * H, 40 + rnd(i + 9) * 120, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = "#1e2230"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 76px ${FONT}`; ctx.fillText("LA SERIE BIKERPRO", 540, 120);
  parce(290, 1500, 0.62, t, { mood: "feliz", armR: "saludo", talk: 0.6, impermeable: false });
  rigo(790, 1500, 0.62, t, { mood: "serio", armL: "senala", talk: 0.2 });
  [[290, "EL PARCE", "Mensajero que aprende", "a las malas 🏍️"], [790, "DON RIGO", "Mecánico con 30 años", "de taller 🔧"]].forEach(([x, n, a, b]) => {
    ctx.fillStyle = "#1e2230"; rr(x - 230, 1560, 460, 230, 30); ctx.fill(); ctx.fillStyle = "#ffd23f"; ctx.font = `900 56px ${FONT}`; ctx.fillText(n, x, 1620); ctx.fillStyle = "#fff"; ctx.font = `700 34px ${FONT}`; ctx.fillText(a, x, 1690); ctx.fillText(b, x, 1736); });
};
window.hojaExpresiones = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); WORDS = []; ctx.fillStyle = "#fff4d6"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#1e2230"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 64px ${FONT}`; ctx.fillText("Expresiones", 540, 110);
  const M = [["Feliz", "feliz", 0.1], ["Susto", "susto", 0], ["Frío", "frio", 0.4], ["Guiño", "guino", 0]], R = [["Serio", "serio", 0.5], ["Bravo", "bravo", 0], ["Feliz", "feliz", 0.1], ["Guiño", "guino", 0]];
  const cel = (fn, x, cy, lbl) => { ctx.save(); ctx.fillStyle = "#fff"; rr(x - 125, cy - 230, 250, 400, 30); ctx.fill(); ctx.beginPath(); rr(x - 125, cy - 230, 250, 400, 30); ctx.clip(); fn(x, cy + 1040 * 0.5 - 20, 0.5); ctx.restore(); ctx.fillStyle = "#1e2230"; ctx.font = `800 40px ${FONT}`; ctx.fillText(lbl, x, cy + 210); };
  M.forEach(([l, m, tk], i) => cel((x, y, s) => parce(x, y, s, 0.4, { mood: m, talk: tk, impermeable: i === 2, cubo: false }), 135 + i * 270, 480, l));
  R.forEach(([l, m, tk], i) => cel((x, y, s) => rigo(x, y, s, 0.4, { mood: m, talk: tk, llave: false }), 135 + i * 270, 1080, l));
  ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.fillText("EL PARCE  ·  arriba", 540, 220); ctx.fillText("DON RIGO  ·  abajo", 540, 1610);
  parce(300, 1900, 0.24, 0.4, { mood: "feliz", impermeable: true, armR: "pulgar" }); ctx.font = `800 38px ${FONT}`; ctx.textAlign = "left"; ctx.fillText("Con el impermeable BikerPro", 400, 1760);
};
})();
