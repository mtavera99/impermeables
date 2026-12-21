// Serie · EL PARCE · Cap. 4 — "El retén" (sin producto). Mundo: carretera de noche con retén (conos, luces azul/roja).
// Tomas nuevas frente al cap. 3: POV desde el manubrio, viñetas de cómic de la búsqueda, pantalla partida "lo que dijo / lo que oyó",
// el policía en contrapicado y la tablet con la consulta por placa.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420", relleno = (...a) => window.rellenoM(...a);

function luces(t, x, y, k = 1) { const az = Math.sin(t * 9) > 0; glow(x - 40, y, 160 * k, az ? "rgba(60,120,255,0.75)" : "rgba(60,120,255,0.15)"); glow(x + 40, y, 160 * k, az ? "rgba(255,50,50,0.15)" : "rgba(255,50,50,0.75)");
  ctx.fillStyle = OUT; rr(x - 70, y - 16, 140, 32, 12); ctx.fill(); ctx.fillStyle = az ? "#5b8cff" : "#24305a"; rr(x - 64, y - 11, 60, 22, 8); ctx.fill(); ctx.fillStyle = az ? "#5a1a1a" : "#ff4b4b"; rr(x + 4, y - 11, 60, 22, 8); ctx.fill(); }
function cono(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(8, -96); ctx.lineTo(-8, -96); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ff7a1a"; ctx.beginPath(); ctx.moveTo(-28, -4); ctx.lineTo(28, -4); ctx.lineTo(6, -90); ctx.lineTo(-6, -90); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#f3f6fa"; ctx.fillRect(-18, -50, 36, 14); ctx.fillStyle = OUT; rr(-44, -6, 88, 14, 5); ctx.fill(); ctx.restore(); }
function chaleco(torso) { ctx.save(); torso(); ctx.clip(); // chaleco reflectivo encima del uniforme
  ctx.fillStyle = "#c9ef3c"; ctx.fillRect(-300, -860, 600, 460); ctx.fillStyle = "#34503b"; ctx.beginPath(); ctx.moveTo(-60, -870); ctx.lineTo(60, -870); ctx.lineTo(20, -700); ctx.lineTo(-20, -700); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#dfe5ec"; ctx.fillRect(-300, -610, 600, 30); ctx.fillRect(-300, -520, 600, 30); ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.fillRect(-300, -602, 600, 6); ctx.fillRect(-300, -512, 600, 6);
  ctx.fillStyle = "#1f3324"; ctx.font = `900 46px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("POLICÍA", 0, -660);
  ctx.fillStyle = OUT; rr(110, -820, 70, 120, 14); ctx.fill(); ctx.fillStyle = "#2a2d34"; rr(118, -812, 54, 104, 10); ctx.fill(); seg([160, -820], [160, -880], 12, OUT); circ(145, -790, 7, "#e53935"); // radio al pecho
  ctx.fillStyle = "#1f3324"; ctx.fillRect(-300, -870, 600, 26); ctx.restore(); }
function gorra() { // gorra de policía de tránsito: copa verde, banda oscura, visera negra brillante y escudo dorado
  relleno(() => { ctx.beginPath(); ctx.moveTo(-188, -132); ctx.bezierCurveTo(-210, -250, -120, -300, 0, -300); ctx.bezierCurveTo(120, -300, 210, -250, 188, -132); ctx.closePath(); }, "#2f4a36", 0, 380, 0.3, 0.15);
  relleno(() => { ctx.beginPath(); rr(-192, -176, 384, 50, 12); }, "#1c2a20", 0, 384, 0.2, 0.1, 7);
  ctx.fillStyle = "#e8c24a"; ctx.fillRect(-190, -160, 380, 8);
  relleno(() => { ctx.beginPath(); ctx.moveTo(-200, -130); ctx.quadraticCurveTo(0, -150, 200, -130); ctx.quadraticCurveTo(150, -82, 0, -80); ctx.quadraticCurveTo(-150, -82, -200, -130); ctx.closePath(); }, "#121418", 0, 400, 0.2, 0.25, 7);
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(-60, -110, 70, 8, -0.05, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#e8c24a"; ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -270); ctx.quadraticCurveTo(44, -262, 44, -232); ctx.quadraticCurveTo(40, -196, 0, -184); ctx.quadraticCurveTo(-40, -196, -44, -232); ctx.quadraticCurveTo(-44, -262, 0, -270); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#2f4a36"; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 8 : 18; ctx.lineTo(Math.cos(a) * r, -228 + Math.sin(a) * r); } ctx.closePath(); ctx.fill();
  // bigote poblado de policía
  relleno(() => { ctx.beginPath(); ctx.moveTo(-82, 172); ctx.quadraticCurveTo(-60, 140, 0, 150); ctx.quadraticCurveTo(60, 140, 82, 172); ctx.quadraticCurveTo(40, 166, 0, 172); ctx.quadraticCurveTo(-40, 166, -82, 172); ctx.closePath(); }, "#2a1c14", 0, 170, 0.15, 0.1, 5); }
function policia(x, y, s, t, o = {}) { rigoPro(x, y, s, t, Object.assign({ policia: true, quien: "policia", mood: "serio", sobreTorso: chaleco, sobreCabeza: gorra, llave: false }, o)); }
function linterna(hx, hy, t, on) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(-2.1);
  if (on) { const g = ctx.createLinearGradient(0, -150, 0, -900); g.addColorStop(0, "rgba(255,236,170,0.55)"); g.addColorStop(1, "rgba(255,236,170,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-30, -150); ctx.lineTo(30, -150); ctx.lineTo(230, -900); ctx.lineTo(-230, -900); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = OUT; rr(-24, -100, 48, 130, 14); ctx.fill(); ctx.fillStyle = "#30343e"; rr(-16, -92, 32, 116, 10); ctx.fill(); for (let i = 0; i < 4; i++) { ctx.fillStyle = "#454b58"; ctx.fillRect(-16, -70 + i * 22, 32, 8); }
  ctx.fillStyle = OUT; rr(-38, -160, 76, 66, 16); ctx.fill(); ctx.fillStyle = "#3a3f4a"; rr(-30, -152, 60, 52, 12); ctx.fill(); ctx.fillStyle = on ? "#fff6cf" : "#9aa1ad"; rr(-26, -166, 52, 18, 8); ctx.fill();
  if (on) glow(0, -160, 110, "rgba(255,236,170,0.9)"); ctx.restore(); }
function gotasSudor(x, y, t, k) { if (k <= 0) return; for (let i = 0; i < 4; i++) { const p = (t * 1.6 + i / 4) % 1; ctx.fillStyle = `rgba(140,200,255,${0.9 * (1 - p) * k})`; ctx.beginPath(); ctx.ellipse(x + (i - 1.5) * 60, y + p * 120, 11, 17, 0, 0, Math.PI * 2); ctx.fill(); } }
// POV desde la moto del Parce: tanque, tablero, manubrio tubular con puños, manigueta y clutch, espejos y guantes
function cabina(t, ka) {
  const sh = Math.sin(t * 18) * 3; ctx.save(); ctx.translate(0, sh);
  // luz de la farola en la vía
  const gl = ctx.createRadialGradient(540, 1300, 20, 540, 1300, 520); gl.addColorStop(0, "rgba(255,240,190,0.22)"); gl.addColorStop(1, "rgba(255,240,190,0)"); ctx.fillStyle = gl; ctx.fillRect(0, 800, W, 1000);
  // espejos (vástago + espejo redondo que refleja las luces del retén)
  const az = Math.sin(t * 9) > 0;
  [-1, 1].forEach((sd) => { const bx = 540 + sd * 300, by = 1640, mx = 540 + sd * 430, my = 1330;
    seg([bx, by], [mx - sd * 10, my + 70], 26, OUT); seg([bx, by], [mx - sd * 10, my + 70], 14, "#4a4f5c");
    ctx.save(); ctx.translate(mx, my); ctx.rotate(sd * 0.18); ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(0, 0, 104, 76, 0, 0, Math.PI * 2); ctx.fill();
    const g = ctx.createLinearGradient(-80, -60, 80, 60); g.addColorStop(0, "#2a3350"); g.addColorStop(1, "#11152a"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 90, 62, 0, 0, Math.PI * 2); ctx.fill();
    glow(sd * -20, 6, 60, (sd < 0) === az ? "rgba(70,130,255,0.8)" : "rgba(255,60,60,0.8)"); ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.beginPath(); ctx.ellipse(-30, -26, 38, 12, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
  // tanque rojo con brillo y tapa
  relleno(() => { ctx.beginPath(); ctx.moveTo(170, 1960); ctx.bezierCurveTo(200, 1790, 360, 1740, 540, 1740); ctx.bezierCurveTo(720, 1740, 880, 1790, 910, 1960); ctx.closePath(); }, "#e2382f", 540, 700, 0.3, 0.2);
  ctx.fillStyle = "rgba(255,255,255,0.28)"; ctx.beginPath(); ctx.ellipse(430, 1800, 120, 22, -0.12, 0, Math.PI * 2); ctx.fill();
  circ(540, 1860, 58, OUT); circ(540, 1860, 48, "#b9bec8"); circ(540, 1860, 30, "#8d939e");
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  // tijera (triple clamp) y barras de la suspensión
  [-1, 1].forEach((sd) => { ctx.fillStyle = OUT; rr(540 + sd * 150 - 34, 1600, 68, 150, 22); ctx.fill(); ctx.fillStyle = "#9aa1ad"; rr(540 + sd * 150 - 24, 1606, 48, 140, 16); ctx.fill(); });
  ctx.fillStyle = OUT; rr(330, 1640, 420, 80, 30); ctx.fill(); ctx.fillStyle = "#2c3038"; rr(340, 1648, 400, 64, 24); ctx.fill();
  // manubrio tubular: sale del centro y sube hacia los puños
  const bar = () => { ctx.beginPath(); ctx.moveTo(150, 1610); ctx.bezierCurveTo(290, 1690, 410, 1686, 540, 1684); ctx.bezierCurveTo(670, 1686, 790, 1690, 930, 1610); };
  ctx.lineCap = "round"; ctx.strokeStyle = OUT; ctx.lineWidth = 50; bar(); ctx.stroke(); ctx.strokeStyle = "#a9b0bb"; ctx.lineWidth = 34; bar(); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 8; ctx.translate(0, -8); bar(); ctx.stroke(); ctx.translate(0, 8);
  // tablero: velocímetro con rayitas, aguja que baja (frenando), luces de neutro y altas
  ctx.fillStyle = OUT; rr(400, 1440, 280, 210, 70); ctx.fill(); ctx.fillStyle = "#23262e"; rr(412, 1452, 256, 186, 62); ctx.fill();
  circ(540, 1545, 86, OUT); circ(540, 1545, 76, "#f4f4f4");
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.8 + i * 0.14); seg([540 + Math.cos(a) * 62, 1545 + Math.sin(a) * 62], [540 + Math.cos(a) * 72, 1545 + Math.sin(a) * 72], i % 5 ? 4 : 7, "#1e2230"); }
  const va = Math.PI * (0.8 + lerp(0.9, 0.25, ka)); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(540, 1545); ctx.lineTo(540 + Math.cos(va) * 60, 1545 + Math.sin(va) * 60); ctx.stroke(); circ(540, 1545, 10, "#1e2230");
  ctx.fillStyle = "#1e2230"; ctx.font = `800 20px ${FONT}`; ctx.fillText("km/h", 540, 1590); circ(452, 1480, 12, "#2fbf71"); circ(628, 1480, 12, "#3d7cff");
  // manigueta del freno (derecha) y clutch (izquierda), delante de los puños
  [-1, 1].forEach((sd) => { const gx = 540 + sd * 340; ctx.save(); ctx.translate(gx, 1620); ctx.rotate(sd * 0.32); seg([0, 0], [-sd * 170, 34], 26, OUT); seg([0, 0], [-sd * 170, 34], 14, "#c8ccd4"); ctx.restore();
    ctx.fillStyle = OUT; rr(gx - 40, 1594, 80, 56, 16); ctx.fill(); ctx.fillStyle = "#3a3f4a"; rr(gx - 32, 1602, 64, 40, 12); ctx.fill(); });
  // brazos (chaqueta azul) y guantes agarrando los puños
  [-1, 1].forEach((sd) => { const gx = 540 + sd * 410, gy = 1604;
    relleno(() => { ctx.beginPath(); ctx.moveTo(gx - sd * 60, gy + 40); ctx.quadraticCurveTo(gx + sd * 10, gy + 220, gx + sd * 40, H + 40); ctx.lineTo(gx + sd * 330, H + 40); ctx.quadraticCurveTo(gx + sd * 160, gy + 160, gx + sd * 80, gy + 40); ctx.closePath(); }, "#4a78b0", gx + sd * 120, 300, 0.3, 0.12);
    ctx.fillStyle = "#ff8a1f"; ctx.save(); ctx.translate(gx + sd * 30, gy + 170); ctx.rotate(sd * -0.25); rr(-70, -12, 140, 24, 10); ctx.fill(); ctx.restore(); // franja reflectiva
    relleno(() => { ctx.beginPath(); ctx.ellipse(gx, gy + 6, 92, 70, sd * 0.2, 0, Math.PI * 2); }, "#1d2026", gx, 180, 0.25, 0.18);
    for (let i = 0; i < 4; i++) { const fx = gx - sd * (54 - i * 34); relleno(() => { ctx.beginPath(); ctx.ellipse(fx, gy - 44, 20, 26, 0, 0, Math.PI * 2); }, "#2a2e36", fx, 40, 0.2, 0.2, 6); }
    relleno(() => { ctx.beginPath(); ctx.ellipse(gx - sd * 84, gy + 6, 30, 22, sd * -0.6, 0, Math.PI * 2); }, "#2a2e36", gx, 60, 0.2, 0.2, 6); }); // pulgar
  ctx.restore();
}
// el Parce de espaldas en primer plano: hombros de la chaqueta con cuello, nuca y casco rojo visto de atrás (visera, gafas, calcomanía)
function cascoEspaldas(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  relleno(() => { ctx.beginPath(); ctx.moveTo(-420, 420); ctx.quadraticCurveTo(-400, 210, -150, 170); ctx.lineTo(150, 170); ctx.quadraticCurveTo(400, 210, 420, 420); ctx.closePath(); }, "#4a78b0", 0, 700, 0.3, 0.12); // hombros
  relleno(() => { ctx.beginPath(); ctx.moveTo(-130, 175); ctx.quadraticCurveTo(0, 230, 130, 175); ctx.lineTo(110, 120); ctx.quadraticCurveTo(0, 150, -110, 120); ctx.closePath(); }, "#3d5f8f", 0, 260, 0.2, 0.1, 7); // cuello alto
  ctx.fillStyle = "#ff8a1f"; ctx.fillRect(-380, 330, 760, 22); // franja reflectiva de la espalda
  relleno(() => { ctx.beginPath(); rr(-58, 70, 116, 80, 24); }, "#c78f63", 0, 116, 0.35, 0, 6); // nuca
  const casco = () => { ctx.beginPath(); ctx.moveTo(-160, 90); ctx.bezierCurveTo(-190, -70, -110, -170, 0, -172); ctx.bezierCurveTo(110, -170, 190, -70, 160, 90); ctx.quadraticCurveTo(0, 120, -160, 90); ctx.closePath(); };
  relleno(casco, "#e2382f", -30, 330, 0.32, 0.18);
  ctx.save(); casco(); ctx.clip(); ctx.fillStyle = "#a8231d"; ctx.fillRect(-200, 50, 400, 80); ctx.fillStyle = "#1d2026"; ctx.fillRect(-200, 78, 400, 14); ctx.restore(); // borde inferior y caucho
  relleno(() => { ctx.beginPath(); ctx.moveTo(150, -40); ctx.quadraticCurveTo(196, -10, 176, 60); ctx.lineTo(150, 50); ctx.quadraticCurveTo(160, 0, 140, -30); ctx.closePath(); }, "#2a3350", 160, 60, 0.2, 0.3, 6); // filo de la visera que asoma
  seg([-170, -40], [170, -40], 18, OUT); seg([-170, -40], [170, -40], 10, "#3b3f4a"); // correa de las gafas
  [-1, 1].forEach((sd) => { relleno(() => { ctx.beginPath(); ctx.ellipse(sd * 166, -40, 22, 30, 0, 0, Math.PI * 2); }, "#8fb8de", sd * 166, 44, 0.2, 0.3, 6); });
  ctx.fillStyle = "rgba(255,255,255,0.32)"; ctx.beginPath(); ctx.ellipse(-60, -112, 60, 18, -0.35, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffd23f"; ctx.strokeStyle = OUT; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 12 : 28; ctx.lineTo(70 + Math.cos(a) * r, -100 + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke();
  [-40, 0, 40].forEach((vx) => { ctx.fillStyle = "#1d2026"; rr(vx - 10, -150, 20, 34, 8); ctx.fill(); }); // ventilaciones
  ctx.restore(); }
function badge(k) { capitulo("EL PARCE", 4, "El retén", k); }

SH.p4_gancho = (t, lt, sc) => { // POV desde el manubrio llegando al retén de noche
  TOD = 1; const ka = easeOut(clamp(lt / 4.2)), z = lerp(1, 1.5, ka);
  cam(z, 540, 1000, () => { rearWorld(t); luces(t, 600, 920, 0.6); [[380, 980, 0.35], [470, 990, 0.4], [700, 990, 0.4], [780, 980, 0.35]].forEach(([x, y, s]) => cono(x, y, s));
    ctx.save(); ctx.translate(640, 985); ctx.scale(0.16, 0.16); policia(0, 0, 1, t, { armR: "saludo", talk: 0 }); ctx.restore(); });
  cabina(t, ka);
  ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.03); ctx.fillStyle = "#1e2230"; rr(-420, -140, 840, 280, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 64px ${FONT}`; ctx.fillText("Retén en la vía 🚨", 0, -48); ctx.fillStyle = "#ffd23f"; ctx.font = `900 72px ${FONT}`; ctx.fillText("¿Y EL SOAT? 😰", 0, 48); ctx.restore();
  badge(tk("cuatro:", sc, lt, 0.1, 0.4) * (1 - tk("saber", sc, lt, 0, 0.3)));
};
SH.p4_busca = (t, lt, sc) => { // tres viñetas de cómic: chaqueta, maleta y casco; al final "NADA"
  ctx.fillStyle = "#14182a"; ctx.fillRect(0, 0, W, H);
  const P = [["chaqueta,", 330, "🧥 Chaqueta", "#5fb4ff"], ["maleta,", 830, "🎒 Maleta", "#ff8a3d"], ["casco.", 1330, "⛑️ Casco", "#ffd23f"]];
  P.forEach(([w, y, lab, col], i) => { const k = tk(w, sc, lt, -0.35, 0.3); if (k <= 0) return; const e = backOut(k);
    ctx.save(); ctx.translate(540, y + 250); ctx.rotate((i - 1) * 0.02); ctx.scale(e, e); ctx.translate(-540, -(y + 250));
    ctx.fillStyle = "#fff"; rr(50, y - 10, 980, 480, 24); ctx.fill(); ctx.save(); rr(64, y + 4, 952, 452, 18); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(0, y, W, 480);
    for (let r = 0; r < 12; r++) { ctx.strokeStyle = "rgba(255,255,255,0.25)"; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(540, y + 250); ctx.lineTo(540 + Math.cos(r / 2) * 900, y + 250 + Math.sin(r / 2) * 900); ctx.stroke(); }
    const px = i === 1 ? 700 : 380; parcePro(px, y + 870, 0.55, t, { mood: "susto", cubo: false, armL: i === 2 ? "arriba" : "sostiene", armR: i === 0 ? "sostiene" : "arriba", look: [i === 1 ? -0.5 : 0.4, 0.3], talk: 0 });
    const vuela = i === 0 ? ["🧾", "🪙", "🔑"] : i === 1 ? ["🧦", "🫓", "🔌"] : ["🧤", "😰"]; vuela.forEach((em, j) => { const p = (lt * 1.3 + j * 0.3) % 1, a = -1.9 + j * 0.6;
      ctx.font = `90px ${FONT}`; ctx.textAlign = "center"; ctx.globalAlpha = 1 - p; const ox = px + (i === 1 ? -250 : 250); ctx.fillText(em, ox + Math.cos(a) * 200 * p * (i === 1 ? -1 : 1), y + 260 + Math.sin(a) * 220 * p + p * p * 200); ctx.globalAlpha = 1; });
    ctx.restore(); ctx.fillStyle = OUT; rr(80, y + 20, 300, 74, 16); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 42px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(lab, 100, y + 58); ctx.restore(); });
  const kn = tk("Nada.", sc, lt, -0.15, 0.3); if (kn > 0) { ctx.fillStyle = `rgba(10,12,20,${0.5 * kn})`; ctx.fillRect(0, 0, W, H); stamp(540, 900, "NADA", "😰", kn); }
};
SH.p4_policia = (t, lt, sc) => { // contrapicado: el policía con linterna, el casco del Parce de espaldas en primer plano
  TOD = 1; const kp = tk("pase?", sc, lt, -0.25, 0.3);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0e1230"); g.addColorStop(1, "#2a2f45"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  luces(t, 280, 700, 1.2); cono(860, 1500, 1.2); cono(160, 1560, 1.1);
  let LP = null; policia(590, 2050, 0.95, t, { armR: "saludo", armL: "sostiene", look: [-0.3, 0.3], objeto: (hL) => { linterna(hL[0], hL[1], t, true); LP = ctx.getTransform().transformPoint(new DOMPoint(hL[0], hL[1])); } });
  if (LP) { const m = ctx.getTransform().inverse(), a = m.transformPoint(LP), bx = 230, by = 1700, dx = bx - a.x, dy = by - a.y, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; // haz de luz que alumbra al Parce
    ctx.save(); ctx.globalCompositeOperation = "lighter"; const g = ctx.createLinearGradient(a.x, a.y, bx, by); g.addColorStop(0, "rgba(255,236,170,0.5)"); g.addColorStop(1, "rgba(255,236,170,0.08)"); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(a.x + nx * 20, a.y + ny * 20); ctx.lineTo(bx + nx * 260, by + ny * 260); ctx.lineTo(bx - nx * 260, by - ny * 260); ctx.lineTo(a.x - nx * 20, a.y - ny * 20); ctx.closePath(); ctx.fill(); ctx.restore(); }
  cascoEspaldas(250, 1660, 1.3, t);
  tag(540, 560, "👮 “¿Y el pase?”", kp, { size: 60, bg: "#fff" });
};
SH.p4_oye = (t, lt, sc) => { // pantalla partida: lo que dijo / lo que oyó (con el viento en el casco)
  const ko = tk("parcera?", sc, lt, -0.35, 0.35), kv = clamp(lt / 0.4);
  ctx.fillStyle = "#1e2a44"; ctx.fillRect(0, 0, W, 960); ctx.fillStyle = "#3a1e44"; ctx.fillRect(0, 960, W, 960); ctx.fillStyle = "#fff"; ctx.fillRect(0, 950, W, 20);
  [["LO QUE DIJO 👮", 600, "¿Y el PASE?", "#5fb4ff", 1], ["LO QUE OYÓ 🌬️", 1300, "¿Y la PARCERA?", "#ff6fa5", ko]].forEach(([tit, y, frase, col, k]) => {
    ctx.fillStyle = col; ctx.font = `900 54px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(tit, 540, y - 120);
    if (k <= 0) return; const e = backOut(k); ctx.save(); ctx.translate(540, y + 120); ctx.scale(e, e); ctx.fillStyle = "#fff"; rr(-400, -120, 800, 240, 60); ctx.fill(); ctx.beginPath(); ctx.moveTo(-60, 110); ctx.lineTo(-120, 200); ctx.lineTo(10, 116); ctx.fill();
    ctx.fillStyle = "#1e2230"; ctx.font = `900 84px ${FONT}`; ctx.fillText(frase, 0, 6); ctx.restore(); });
  for (let i = 0; i < 6; i++) { const p = (t * 1.4 + i / 6) % 1, y = 1080 + i * 120; ctx.strokeStyle = `rgba(183,226,255,${0.7 * (1 - p) * kv})`; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-100 + p * 1300, y); ctx.quadraticCurveTo(-40 + p * 1300, y - 40, 20 + p * 1300, y); ctx.stroke(); }
};
SH.p4_atras = (t, lt, sc) => { // de lado, detenidos en el retén: el Parce señala para atrás y ella saluda
  TOD = 1; const kb = tk("¡Buenas", sc, lt, -0.2, 0.35);
  cam(1.25, 520, 1300, () => { sideWorld(t); luces(t, 960, 1100, 1); cono(880, 1560, 0.7);
    motoSide(560, 1760, 1.15, t, { noRider: true }); const HN = jineteParce(560 - 196 * 1.15, 1760 - 62 * 1.15, 1.15 * 0.93, t, { parcera: true, peloQuieto: true, mood: kb > 0 ? "feliz" : "serio" });
    jineteParce(560, 1760, 1.15, t, { mood: "susto" });
    if (kb > 0) { ctx.save(); ctx.translate(HN[0] - 90, HN[1] - 120); ctx.rotate(Math.sin(t * 12) * 0.3); ctx.font = `110px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("👋", 0, 0); ctx.restore(); } });
  tag(540, 640, "👉 “¡Atrás, mi agente!”", clamp(lt / 0.3) * (1 - kb), { size: 52, bg: "#fff" });
  tag(540, 640, "👋 “¡Buenas noches!”", kb, { size: 56, bg: "#ff6fa5", col: "#fff" });
};
SH.p4_placa = (t, lt, sc) => { // la tablet del policía: consulta por placa → SOAT al día; el Parce suda de alivio
  TOD = 1; const kc = clamp(lt / 0.4), ko = tk("placa.", sc, lt, 0.1, 0.4);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0e1230"); g.addColorStop(1, "#2a2f45"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); luces(t, 860, 360, 1);
  ctx.save(); ctx.translate(540, 1000); ctx.rotate(-0.05); ctx.scale(backOut(kc), backOut(kc)); ctx.fillStyle = OUT; rr(-360, -440, 720, 880, 50); ctx.fill(); ctx.fillStyle = "#f4f6fb"; rr(-330, -400, 660, 800, 30); ctx.fill();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Consulta por placa", 0, -320);
  ctx.fillStyle = "#ffd23f"; rr(-230, -230, 460, 150, 18); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 8; rr(-230, -230, 460, 150, 18); ctx.stroke(); ctx.fillStyle = OUT; ctx.font = `900 92px ${FONT}`; ctx.fillText("PRC 04X", 0, -152);
  const kb = clamp((lt - tt("placa.", sc, -0.6)) / 0.8); ctx.fillStyle = "#dfe3ea"; rr(-260, 0, 520, 40, 20); ctx.fill(); ctx.fillStyle = "#2fbf71"; rr(-260, 0, 520 * kb, 40, 20); ctx.fill();
  if (ko > 0) { ctx.save(); ctx.translate(0, 200); ctx.scale(backOut(ko), backOut(ko)); ctx.fillStyle = "#2fbf71"; rr(-260, -80, 520, 160, 30); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 60px ${FONT}`; ctx.fillText("✅ SOAT al día", 0, 4); ctx.restore(); }
  ctx.restore();
  tag(540, 420, "👮 “Tranquilo, joven”", clamp(lt / 0.3), { size: 52, bg: "#fff" });
};
SH.p4_cta = (t, lt, sc) => { // cierre: el Parce empapado en sudor riéndose; pregunta y adelanto del cap. 5 (la nube negra)
  TOD = 1; const k = clamp(lt / 0.4), k5 = tk("cinco:", sc, lt, -0.3, 0.4);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0e1230"); g.addColorStop(1, "#2a2f45"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); luces(t, 200, 380, 0.8);
  const kz = easeOut(clamp(lt / 6)), kd = tk("papeles", sc, lt, -0.2, 0.35);
  cam(lerp(1, 1.18, kz), 540, 1500, () => { parcePro(540, 2060, 0.62, t, { mood: "feliz", cubo: false, armL: "jarra", armR: kd > 0 ? "arriba" : "dedo", look: [kd > 0 ? 0.4 : 0, 0] }); gotasSudor(540, 1180, t, 1 - kd * 0.7);
    if (kd > 0) { ctx.save(); ctx.translate(830, 1330 + Math.sin(t * 3) * 10); ctx.rotate(0.12); ctx.scale(backOut(kd), backOut(kd)); // los papeles en la mano, por fin
      ctx.fillStyle = OUT; rr(-130, -90, 260, 180, 20); ctx.fill(); ctx.fillStyle = "#fff"; rr(-120, -80, 240, 160, 14); ctx.fill(); ctx.fillStyle = "#2fbf71"; rr(-100, -60, 200, 44, 10); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = `900 30px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("SOAT ✅", 0, -38); ctx.fillStyle = "#1e2230"; ctx.font = `900 30px ${FONT}`; ctx.fillText("PASE ✅", 0, 20); ctx.fillText("TARJETA ✅", 0, 56); ctx.restore(); } });
  ctx.save(); ctx.translate(540, 620); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 290, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -140, 880, 280, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 48px ${FONT}`; ctx.fillText("¿Usted carga los papeles", 0, -60); ctx.fillText("o también los busca", 0, 0); ctx.fillStyle = "#e53935"; ctx.font = `900 60px ${FONT}`; ctx.fillText("EN EL RETÉN? 😅", 0, 70); ctx.restore();
  if (k5 > 0) { ctx.save(); ctx.translate(540, 930); ctx.scale(backOut(k5) * 0.7, backOut(k5) * 0.7); ctx.fillStyle = "#3b4256"; [[-90, 0, 90], [0, -40, 110], [100, 0, 90], [0, 30, 120]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); });
    for (let i = 0; i < 8; i++) { const p = (t * 2 + i / 8) % 1; seg([-150 + i * 40, 100 + p * 140], [-160 + i * 40, 130 + p * 140], 6, `rgba(170,210,255,${1 - p})`); } ctx.restore(); tag(540, 1120, "⛈️ CAP. 5: el aguacero que nadie esperaba", k5, { size: 40, bg: "#1e2230", col: "#ffd23f" }); }
};
})();
