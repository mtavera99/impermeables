// Serie · DÚO Don Rigo + El Parce — "El casco en el espejo" (Reel 75 rehecho, SIN producto).
// Mundo: el frente del taller de Don Rigo a pleno día (portón enrollable abierto, andén donde parquean las motos).
// Tomas nuevas frente a los capítulos y al r75 viejo: el casco colgado en primer plano a ras del espejo, el gato que lo tumba,
// el Parce con el casco en la mano y los signos de pregunta, y Don Rigo explicando el corte del casco en el tablero del taller.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420", ROJO = "#7b4fd6", ICOPOR = "#f4f1e6", ACOL = "#5b6170"; // ROJO = morado: es el casco de la parcera (el Parce ya lleva el suyo puesto)

function frenteTaller(t) { // frente del taller a pleno sol: letrero, portón enrollable abierto con el taller adentro, andén
  const g = ctx.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, "#5fb4ff"); g.addColorStop(1, "#a9dcff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 260);
  ctx.fillStyle = "#f1e3c0"; ctx.fillRect(0, 100, W, 1260); ctx.fillStyle = "rgba(0,0,0,0.08)"; for (let y = 140; y < 1360; y += 90) ctx.fillRect(0, y, W, 4); // pared
  ctx.fillStyle = OUT; rr(150, 110, 780, 130, 24); ctx.fill(); ctx.fillStyle = "#ffd23f"; rr(160, 120, 760, 110, 18); ctx.fill();
  ctx.fillStyle = OUT; ctx.font = `900 64px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("🔧 TALLER DON RIGO", 540, 178);
  // portón abierto: adentro oscuro con herramientas y una llanta
  ctx.fillStyle = OUT; ctx.fillRect(110, 470, 860, 900); ctx.fillStyle = "#2c2723"; ctx.fillRect(126, 486, 828, 884);
  ctx.fillStyle = "#4a3c30"; ctx.fillRect(170, 620, 740, 300); for (let i = 0; i < 9; i++) { ctx.fillStyle = ["#c9ced6", "#e53935", "#ffd23f"][i % 3]; rr(210 + i * 78, 660 + (i % 2) * 40, 18, 170, 8); ctx.fill(); }
  circ(800, 1150, 120, "#15161a"); circ(800, 1150, 60, "#6a707c"); ctx.fillStyle = "#3a332c"; rr(180, 1080, 380, 40, 10); ctx.fill(); ctx.fillRect(200, 1120, 30, 200); ctx.fillRect(510, 1120, 30, 200); // banco
  for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? "#8a919c" : "#a3aab5"; ctx.fillRect(110, 400 + i * 16, 860, 16); } ctx.fillStyle = OUT; ctx.fillRect(110, 476, 860, 10); // portón enrollado arriba
  ctx.fillStyle = "#c9c4bb"; ctx.fillRect(0, 1360, W, H - 1360); ctx.fillStyle = "#b5afa4"; for (let x = 0; x < W; x += 180) ctx.fillRect(x, 1360, 6, H - 1360); for (let y = 1460; y < H; y += 140) ctx.fillRect(0, y, W, 5); // andén
  ctx.fillStyle = "rgba(30,30,36,0.3)"; ctx.beginPath(); ctx.ellipse(820, 1800, 130, 26, 0, 0, Math.PI * 2); ctx.fill(); // mancha de aceite
}
function espejo(x, y, s, ang = -0.35) { // vástago y espejo saliendo del manubrio
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(ang);
  ctx.strokeStyle = OUT; ctx.lineWidth = 22; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -170); ctx.stroke(); ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 12; ctx.stroke();
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(0, -215, 62, 46, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#8fb6d9"; ctx.beginPath(); ctx.ellipse(0, -215, 50, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.beginPath(); ctx.ellipse(-16, -226, 16, 6, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function corazon(x, y, r, col) { ctx.beginPath(); ctx.moveTo(x, y + r * 0.9); ctx.bezierCurveTo(x - r * 1.6, y - r * 0.2, x - r * 0.6, y - r * 1.3, x, y - r * 0.4); ctx.bezierCurveTo(x + r * 0.6, y - r * 1.3, x + r * 1.6, y - r * 0.2, x, y + r * 0.9); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.stroke(); }
function casco(x, y, s, rot, o = {}) { // casco integral de lado: el morado de la parcera, con corazón
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.beginPath(); ctx.ellipse(10, 20, 200, 190, 0, 0, Math.PI * 2); ctx.fill();
  const shell = () => { ctx.beginPath(); ctx.moveTo(-190, 60); ctx.bezierCurveTo(-210, -120, -80, -210, 40, -200); ctx.bezierCurveTo(170, -190, 220, -70, 210, 40); ctx.lineTo(200, 150); ctx.quadraticCurveTo(120, 190, 40, 175); ctx.lineTo(-140, 160); ctx.quadraticCurveTo(-200, 140, -190, 60); ctx.closePath(); };
  shell(); ctx.lineWidth = 16; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = o.col || ROJO; ctx.fill();
  ctx.save(); shell(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.beginPath(); ctx.ellipse(-40, -130, 120, 34, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(-220, 110, 460, 100);
  ctx.fillStyle = "#fff"; ctx.fillRect(-220, -10, 460, 22); ctx.restore();
  corazon(-90, -60, 42, "#ff6fa5");
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(40, -110); ctx.quadraticCurveTo(200, -100, 214, 20); ctx.lineTo(214, 70); ctx.lineTo(60, 70); ctx.quadraticCurveTo(20, -20, 40, -110); ctx.fill();
  ctx.fillStyle = "#3a4d66"; ctx.beginPath(); ctx.moveTo(52, -96); ctx.quadraticCurveTo(190, -88, 202, 20); ctx.lineTo(202, 58); ctx.lineTo(70, 58); ctx.quadraticCurveTo(34, -20, 52, -96); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(120, -50, 50, 12, -0.4, 0, Math.PI * 2); ctx.fill();
  if (o.correa) { ctx.strokeStyle = OUT; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-40, 165); ctx.quadraticCurveTo(-30 + Math.sin(o.t * 4) * 20, 290, 10, 320); ctx.stroke(); ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 9; ctx.stroke(); }
  ctx.restore();
}
function corte(x, y, s, t, o = {}) { // casco en corte, de frente: cáscara, icopor y acolchado; o.dent: el espejo hundiendo el acolchado
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const arco = (r1, r2, col) => { ctx.beginPath(); ctx.arc(0, 0, r1, Math.PI, 0); ctx.lineTo(r2, 0); ctx.arc(0, 0, r2, 0, Math.PI, true); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.stroke(); };
  ctx.fillStyle = OUT; rr(-420, -10, 840, 140, 30); ctx.fill(); ctx.fillStyle = mixC(ROJO, "#3a2370", 0.3); rr(-410, 0, 820, 120, 26); ctx.fill();
  arco(420, 360, ROJO); arco(360, 270, ICOPOR); arco(270, 225, ACOL);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 360, Math.PI, 0); ctx.arc(0, 0, 270, 0, Math.PI, true); ctx.clip(); for (let i = 0; i < 80; i++) { const a = Math.PI + rnd(i) * Math.PI, r = 275 + rnd(i + 3) * 80; circ(Math.cos(a) * r, Math.sin(a) * r, 5, "rgba(0,0,0,0.08)"); } ctx.restore();
  if (o.brillo > 0) { ctx.save(); ctx.globalAlpha = o.brillo * (0.6 + 0.4 * Math.sin(t * 8)); ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(0, 0, 315, Math.PI, 0); ctx.stroke(); ctx.restore(); }
  if (o.dent > 0) { const d = o.dent; ctx.fillStyle = "#2b3040"; ctx.beginPath(); ctx.ellipse(0, -225 + 24 * d, 90 * d, 40 * d, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}
const MX = 484, MY = 1200; // dónde queda colgado el casco con la moto en (460, 1720, 1.05)
function motoConCasco(t, sw = 0, conCasco = true) { motoSide(460, 1720, 1.05, t, { noRider: true }); espejo(460 + 100 * 1.05, 1720 - 372 * 1.05, 1.1); if (conCasco) casco(MX, MY, 0.7, 0.12 + Math.sin(t * 2.2) * 0.04 + sw, { correa: true, t }); }
function gato(x, y, s, t, o = {}) { // gato atigrado de lado mirando a la izquierda; o.salto: patas estiradas
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const C = "#f2a23a", CD = "#c7761c";
  ctx.strokeStyle = OUT; ctx.lineWidth = 34; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(110, -40); ctx.quadraticCurveTo(220, -60 + Math.sin(t * 5) * 30, 200, -170); ctx.stroke(); ctx.strokeStyle = C; ctx.lineWidth = 20; ctx.stroke(); // cola
  const patas = o.salto ? [[-90, 20, -150, 60], [-50, 20, -110, 70], [70, 20, 140, 70], [100, 20, 170, 60]] : [[-80, 10, -80, 70], [-40, 10, -40, 70], [60, 10, 60, 70], [100, 10, 100, 70]];
  patas.forEach(([a, b, c, d]) => { ctx.strokeStyle = OUT; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); ctx.strokeStyle = C; ctx.lineWidth = 18; ctx.stroke(); });
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(0, -20, 150, 80, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C; ctx.beginPath(); ctx.ellipse(0, -20, 140, 70, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = CD; ctx.lineWidth = 12; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-60 + i * 45, -85); ctx.lineTo(-50 + i * 45, -40); ctx.stroke(); } // rayas
  ctx.save(); ctx.translate(-150, -80); [[-50, -40], [30, -50]].forEach(([ex, ey]) => { ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(ex - 30, ey + 20); ctx.lineTo(ex, ey - 40); ctx.lineTo(ex + 30, ey + 20); ctx.fill(); ctx.fillStyle = C; ctx.beginPath(); ctx.moveTo(ex - 18, ey + 14); ctx.lineTo(ex, ey - 24); ctx.lineTo(ex + 18, ey + 14); ctx.fill(); });
  circ(0, 0, 78, OUT); circ(0, 0, 68, C); [[-28, -6], [22, -6]].forEach(([ex, ey]) => { circ(ex, ey, 15, "#fff"); circ(ex - 3, ey, 9, OUT); }); circ(-4, 20, 8, "#ff8aa0");
  ctx.strokeStyle = OUT; ctx.lineWidth = 3; [[-1, 26], [-1, 34], [1, 26], [1, 34]].forEach(([sd, yy]) => { ctx.beginPath(); ctx.moveTo(sd * 12, yy); ctx.lineTo(sd * 70, yy + (yy - 30) * 1.5); ctx.stroke(); }); ctx.restore();
  ctx.restore();
}
function duo(titulo, k) { // letrero del dúo (como el de capítulo, sin número)
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(0, 1570 + (1 - easeOut(k)) * 120);
  ctx.fillStyle = "rgba(0,0,0,0.35)"; rr(70, 96, 940, 150, 34); ctx.fill(); ctx.fillStyle = "#ffd23f"; rr(60, 84, 940, 150, 34); ctx.fill();
  ctx.fillStyle = "#1e2230"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = `900 46px ${FONT}`; ctx.fillText("DON RIGO & EL PARCE", 100, 132);
  ctx.fillStyle = "#1e2230"; ctx.font = `700 38px ${FONT}`; ctx.fillText(titulo, 100, 196); ctx.restore();
}
function cartel(y, l1, l2, k, c2 = "#ffd23f") { if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 270, 40); ctx.fill(); ctx.fillStyle = "#1e2230"; rr(-440, -140, 880, 270, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff"; ctx.font = `900 60px ${FONT}`; ctx.fillText(l1, 0, -48); ctx.fillStyle = c2; ctx.font = `900 70px ${FONT}`; ctx.fillText(l2, 0, 46); ctx.restore(); }
function preguntas(x, y, t, k) { if (k <= 0) return; ["?", "?", "?"].forEach((q, i) => { const e = backOut(clamp(k * 3 - i)); if (e <= 0) return; ctx.save(); ctx.translate(x + (i - 1) * 120, y - Math.abs(Math.sin(t * 4 + i)) * 30 - (i === 1 ? 60 : 0)); ctx.rotate((i - 1) * 0.25); ctx.scale(e, e);
  ctx.font = `900 150px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 14; ctx.strokeStyle = OUT; ctx.strokeText(q, 0, 0); ctx.fillStyle = "#ffd23f"; ctx.fillText(q, 0, 0); ctx.restore(); }); }

SH.d2_gancho = (t, lt, sc) => { // a ras del espejo: el casco colgado meciéndose en primer plano; Don Rigo sale del taller regañando
  TOD = 0; const z = lerp(1.2, 1.05, easeOut(clamp(lt / 2.5))), kc = tk("espejo?", sc, lt, -0.3, 0.4);
  cam(z, 520, 1300, () => { frenteTaller(t); motoConCasco(t);
    rigoPro(860, 2010, 0.62, t, { mood: "bravo", armL: "regana", armR: "jarra", look: [-0.6, 0.2] }); });
  if (kc > 0) for (let i = 0; i < 3; i++) { ctx.strokeStyle = `rgba(229,57,53,${0.8 * kc})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(MX * z - 520 * (z - 1) + 40, MY * z - 1300 * (z - 1) - 20, 200 + i * 40 + Math.sin(t * 6) * 8, Math.PI * 1.1, Math.PI * 1.7); ctx.stroke(); }
  cartel(560, "¿Casco colgado", "DEL ESPEJO? 😬", clamp(0.6 + lt / 0.25));
  duo("El casco en el espejo", tk("espejo?", sc, lt, 0.2, 0.4));
};
SH.d2_tranquilo = (t, lt, sc) => { // el Parce relajado, recostado junto a la moto, pulgar arriba; el casco se mece atrás
  TOD = 0; const z = lerp(1.0, 1.06, clamp(lt / 2));
  cam(z, 540, 1300, () => { frenteTaller(t); motoConCasco(t, Math.sin(t * 3) * 0.05);
    parcePro(780, 2000, 0.62, t, { mood: "guino", armR: "pulgar", armL: "jarra", look: [-0.3, 0], cubo: false }); });
  tag(540, 560, "😎 “Tranquilo, ahí no se cae”", clamp(lt / 0.3), { size: 52, bg: "#fff" });
};
SH.d2_cae = (t, lt, sc) => { // el gato salta a la moto, el casco se va al piso con rebote; Don Rigo: ¡Ahí está!
  TOD = 0; const tj = lt / 0.6, tc = lt - 0.55, kp = tk("piso.", sc, lt, -0.15, 0.3), kf = tk("perfecto.", sc, lt, -0.35, 0.4);
  const zg = 1 + 0.28 * easeInOut(tk("golpe", sc, lt, -0.2, 1.2)); ctx.save(); ctx.translate(610, 1650); ctx.scale(zg, zg); ctx.translate(-610, -1650);
  frenteTaller(t); motoSide(460, 1720, 1.05, t, { noRider: true }); espejo(460 + 100 * 1.05, 1720 - 372 * 1.05, 1.1, -0.35 + Math.sin(t * 30) * 0.06 * clamp(1 - Math.max(0, tc)) * (tc > 0 ? 1 : 0));
  // gato: salta desde la derecha y cae sobre el asiento
  const gx = tj < 1 ? lerp(1050, 380, tj) : 380, gy = tj < 1 ? lerp(1800, 1380, tj) - Math.sin(tj * Math.PI) * 300 : 1380; gato(gx, gy, 0.6, t, { salto: tj < 1 });
  if (tc <= 0) casco(MX, MY, 0.7, 0.12, { correa: true, t });
  else { const f = clamp(tc / 0.5), y = tc < 0.5 ? lerp(MY, 1760, f * f) : 1760 - Math.abs(Math.sin((tc - 0.5) * 9)) * 90 * Math.max(0, 1 - (tc - 0.5) * 1.6);
    casco(MX + clamp(tc / 0.9) * 110, y, 0.7, 0.12 + clamp(tc / 0.9) * 3.4, {});
    const kb = clamp((tc - 0.45) / 0.35); if (kb > 0 && kb < 1) { ctx.save(); ctx.translate(610, 1800); ctx.scale(backOut(kb), backOut(kb)); ctx.fillStyle = "#ffd23f"; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 60 : 150; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.fill(); ctx.restore(); } }
  rigoPro(985, 2060, 0.48, t, { mood: tc > 0.6 ? "bravo" : "susto", armL: tc > 0.6 ? "regana" : "abajo", armR: "jarra", look: [-0.7, 0.2] });
  ctx.restore();
  tag(540, 720, "🐈 Un empujoncito…", clamp(lt / 0.3), { size: 52, bg: "#fff" });
  tag(540, 840, "💥 ¡Al piso!", kp, { size: 58, bg: "#e53935", col: "#fff" });
  tag(540, 960, "✨ Por fuera: perfecto… ¿y por dentro?", kf, { size: 40, bg: "#ffd23f" });
};
SH.d2_cual = (t, lt, sc) => { // primer plano del Parce con el casco en la mano, dándole vueltas: ¿icopor?
  TOD = 0; const kq = clamp(lt / 0.35);
  frenteTaller(t); ctx.fillStyle = "rgba(255,255,255,0.15)"; ctx.fillRect(0, 0, W, H);
  cam(1.0, 540, 1300, () => parcePro(540, 2200, 0.95, t, { mood: "susto", armR: "sostiene", armL: "abajo", look: [0.2, -0.2], cubo: false,
    objeto: (hL, hR) => { if (!hR) return; casco(hR[0] + 60, hR[1] - 120, 0.75, Math.sin(t * 3) * 0.5, {}); } }));
  preguntas(540, 640, t, kq);
  tag(540, 840, "🤔 ¿ICOPOR? ¿Cuál icopor?", kq, { size: 54, bg: "#fff" });
};
SH.d2_icopor = (t, lt, sc) => { // Don Rigo en el tablero del taller: el corte del casco; el icopor brilla y el espejo se entierra
  TOD = 0; const ka = clamp(lt / 0.35), ki = tk("acolchado:", sc, lt, -0.6, 0.5), kp = tk("protege", sc, lt, -0.2, 0.4), ke = tk("entierra", sc, lt, -0.4, 1.0);
  ctx.fillStyle = "#2c2723"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#4a3c30"; ctx.fillRect(0, 0, W, 420); for (let i = 0; i < 11; i++) { ctx.fillStyle = ["#c9ced6", "#e53935", "#ffd23f"][i % 3]; rr(40 + i * 95, 120 + (i % 2) * 40, 18, 170, 8); ctx.fill(); }
  ctx.fillStyle = OUT; rr(60, 440, 960, 1060, 30); ctx.fill(); ctx.fillStyle = "#1f3a2c"; rr(76, 456, 928, 1028, 22); ctx.fill(); // tablero verde
  ctx.save(); ctx.beginPath(); rr(76, 456, 928, 1028, 22); ctx.clip();
  const zt = lerp(1, 1.14, easeInOut(clamp(lt / 7))); ctx.translate(560, 1150); ctx.scale(zt, zt); ctx.translate(-560, -1150);
  corte(560, 1260, 0.95, t, { brillo: ki, dent: ke });
  const kh = tk("cabeza", sc, lt, -0.2, 0.4) * (1 - clamp(ke * 2)); if (kh > 0) { ctx.save(); ctx.globalAlpha = kh; ctx.beginPath(); ctx.arc(560, 1262, 198, Math.PI, 0); ctx.closePath(); ctx.fillStyle = "#c78f63"; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.stroke();
    ctx.beginPath(); ctx.arc(560, 1262, 198, Math.PI * 1.08, Math.PI * 1.92); ctx.arc(560, 1262, 150, Math.PI * 1.92, Math.PI * 1.08, true); ctx.closePath(); ctx.fillStyle = "#2a1a12"; ctx.fill(); ctx.restore(); }
  if (ke > 0) { const ty = lerp(1500, 1050 + 22 * ke, easeOut(ke)); ctx.strokeStyle = OUT; ctx.lineWidth = 34; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(560, 1600); ctx.lineTo(560, ty + 50); ctx.stroke(); ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 20; ctx.stroke();
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(560, ty, 100, 66, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#8fb6d9"; ctx.beginPath(); ctx.ellipse(560, ty, 84, 52, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  tag(300, 540, "1️⃣ Cáscara", ka, { size: 40, bg: "#e53935", col: "#fff" });
  tag(560, 650, "2️⃣ ICOPOR", ki, { size: 56, bg: "#fff" });
  tag(800, 540, "3️⃣ Acolchado", ka, { size: 40, bg: "#9aa1ad", col: "#fff" });
  tag(560, 1400, "🛡️ Le protege la cabeza", kp * (1 - clamp(ke * 4)), { size: 46, bg: "#2fbf71", col: "#fff" });
  tag(560, 1400, "🪞 El espejo se entierra JUSTO AHÍ", clamp((ke - 0.25) * 2), { size: 42, bg: "#e53935", col: "#fff" });
  rigoPro(150, 2120, 0.5, t, { mood: "serio", armR: "senala", look: [0.6, -0.3] });
};
SH.d2_truco = (t, lt, sc) => { // ❌ colgado · ✅ el Parce se lo lleva en la mano · ✅ o bien apoyado en el banco
  TOD = 0; const kc = tk("cuelgue:", sc, lt, -0.2, 0.35), kl = tk("lléveselo", sc, lt, -0.2, 0.4), ka = tk("apoyado.", sc, lt, -0.3, 0.4);
  frenteTaller(t);
  ctx.save(); ctx.translate(-150, 380); ctx.scale(0.62, 0.62); motoConCasco(t); ctx.restore();
  if (kc > 0) { ctx.save(); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 26; ctx.lineCap = "round"; const e = easeOut(kc); ctx.beginPath(); ctx.moveTo(40, 1040); ctx.lineTo(40 + 380 * e, 1040 + 460 * e); ctx.moveTo(420, 1040); ctx.lineTo(420 - 380 * e, 1040 + 460 * e); ctx.stroke(); ctx.restore(); }
  parcePro(780, 2040, 0.55, t, { mood: kl > 0 ? "feliz" : "serio", armR: "sostiene", armL: "pulgar", look: [-0.2, 0], cubo: false,
    objeto: (hL, hR) => { if (!hR || kl <= 0) return; ctx.save(); ctx.globalAlpha = clamp(kl * 2); casco(hR[0] + 40, hR[1] - 110, 0.7, 0, {}); ctx.restore(); } });
  if (ka > 0) { ctx.fillStyle = "#6b4a2e"; rr(20, 1620, 420, 40, 10); ctx.fill(); casco(230, 1540, 0.4 * backOut(ka), 0, {}); }
  tag(270, 960, "❌ Colgado del espejo", kc, { size: 40, bg: "#e53935", col: "#fff" });
  tag(760, 860, "✅ Lléveselo", kl, { size: 46, bg: "#2fbf71", col: "#fff" });
  tag(260, 1730, "✅ …o bien apoyado", ka, { size: 40, bg: "#fff" });
  tag(540, 540, "💡 El truco de Don Rigo", clamp(lt / 0.3), { size: 52, bg: "#ffd23f" });
};
SH.d2_cta = (t, lt, sc) => { // cierre: los dos frente al taller; el casco apoyado y el gato encima, muy orondo
  TOD = 0; const k = clamp(lt / 0.4);
  frenteTaller(t); casco(540, 1700, 0.55, 0, {}); gato(560, 1560, 0.42, t);
  parcePro(230, 2020, 0.55, t, { mood: "feliz", armL: "saludo", look: [0.3, 0], cubo: false });
  rigoPro(850, 2030, 0.56, t, { mood: "guino", armR: "pulgar", look: [-0.4, 0] });
  ctx.save(); ctx.translate(540, 600); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 270, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -140, 880, 270, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.fillText("Mándeselo al que siempre deja", 0, -44); ctx.fillStyle = "#e53935"; ctx.font = `900 56px ${FONT}`; ctx.fillText("EL CASCO EN EL ESPEJO", 0, 40); ctx.restore();
};
})();
