// Reel 75 — "¿Cuelgas el casco del espejo?" Sin muñeco de la serie, sin producto.
// Mundo propio: un parqueadero al sol con la moto parqueada; corte del casco por dentro (cáscara, icopor, acolchado).
// Recurso central: el espejo que se entierra en el acolchado, la caída al piso y la "radiografía": perfecto por fuera, dañado por dentro.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420", ROJO = "#e53935", ICOPOR = "#f4f1e6", ACOL = "#5b6170";

function parqueadero(t, o = {}) { // cielo, pared con sombra de techo, piso de concreto con líneas amarillas
  const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, "#8fd0ff"); g.addColorStop(1, "#e4f3ff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  glow(900, 300, 240, "rgba(255,220,100,0.5)"); circ(900, 300, 70, "#ffd23f");
  ctx.fillStyle = "#d9c9a8"; ctx.fillRect(0, 700, W, 560); ctx.fillStyle = "#c4b28c"; for (let x = 0; x < W; x += 180) ctx.fillRect(x, 700, 8, 560); ctx.fillStyle = "#2f8a3e"; ctx.font = `900 60px ${FONT}`; ctx.textAlign = "center"; ctx.fillStyle = "#fff"; rr(380, 760, 320, 110, 20); ctx.fill(); ctx.fillStyle = "#2f5fb0"; ctx.fillText("🅿️ MOTOS", 540, 818);
  ctx.fillStyle = "#b9bec6"; ctx.fillRect(0, 1260, W, H - 1260); ctx.fillStyle = "#f2c230"; for (let x = -40; x < W; x += 360) { ctx.save(); ctx.translate(x, 1260); ctx.rotate(0.25); ctx.fillRect(0, 0, 18, 700); ctx.restore(); }
}
function espejo(x, y, s, ang = -0.35) { // vástago y espejo saliendo del manubrio
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(ang);
  ctx.strokeStyle = OUT; ctx.lineWidth = 22; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -170); ctx.stroke(); ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 12; ctx.stroke();
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(0, -215, 62, 46, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#8fb6d9"; ctx.beginPath(); ctx.ellipse(0, -215, 50, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.beginPath(); ctx.ellipse(-16, -226, 16, 6, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function casco(x, y, s, rot, o = {}) { // casco integral de lado, mirando a la derecha; o.boca: abertura abajo (colgado)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.2)"; ctx.beginPath(); ctx.ellipse(10, 20, 200, 190, 0, 0, Math.PI * 2); ctx.fill();
  const shell = () => { ctx.beginPath(); ctx.moveTo(-190, 60); ctx.bezierCurveTo(-210, -120, -80, -210, 40, -200); ctx.bezierCurveTo(170, -190, 220, -70, 210, 40); ctx.lineTo(200, 150); ctx.quadraticCurveTo(120, 190, 40, 175); ctx.lineTo(-140, 160); ctx.quadraticCurveTo(-200, 140, -190, 60); ctx.closePath(); };
  shell(); ctx.fillStyle = OUT; ctx.lineWidth = 16; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = o.col || ROJO; ctx.fill();
  ctx.save(); shell(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.beginPath(); ctx.ellipse(-40, -130, 120, 34, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(-220, 110, 460, 100);
  ctx.fillStyle = "#fff"; ctx.fillRect(-220, -10, 460, 22); ctx.restore(); // franja
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(40, -110); ctx.quadraticCurveTo(200, -100, 214, 20); ctx.lineTo(214, 70); ctx.lineTo(60, 70); ctx.quadraticCurveTo(20, -20, 40, -110); ctx.fill(); // visor
  ctx.fillStyle = "#3a4d66"; ctx.beginPath(); ctx.moveTo(52, -96); ctx.quadraticCurveTo(190, -88, 202, 20); ctx.lineTo(202, 58); ctx.lineTo(70, 58); ctx.quadraticCurveTo(34, -20, 52, -96); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(120, -50, 50, 12, -0.4, 0, Math.PI * 2); ctx.fill();
  if (o.correa) { ctx.strokeStyle = OUT; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-40, 165); ctx.quadraticCurveTo(-30 + Math.sin(o.t * 4) * 20, 290, 10, 320); ctx.stroke(); ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 9; ctx.stroke(); }
  ctx.restore();
}
// casco en corte (de frente, abierto por la mitad): cáscara, icopor y acolchado. o.dent: hundimiento del espejo; o.grieta
function corte(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const arco = (r1, r2, col) => { ctx.beginPath(); ctx.arc(0, 0, r1, Math.PI, 0); ctx.lineTo(r2, 0); ctx.arc(0, 0, r2, 0, Math.PI, true); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.stroke(); };
  ctx.fillStyle = OUT; rr(-420, -10, 840, 140, 30); ctx.fill(); ctx.fillStyle = mixC(ROJO, "#b71c1c", 0.3); rr(-410, 0, 820, 120, 26); ctx.fill(); // mentonera abajo
  arco(420, 360, o.col || ROJO); arco(360, 270, ICOPOR); arco(270, 225, ACOL);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 360, Math.PI, 0); ctx.arc(0, 0, 270, 0, Math.PI, true); ctx.clip(); for (let i = 0; i < 80; i++) { const a = Math.PI + rnd(i) * Math.PI, r = 275 + rnd(i + 3) * 80; circ(Math.cos(a) * r, Math.sin(a) * r, 5, "rgba(0,0,0,0.08)"); } ctx.restore(); // textura icopor
  if (o.dent > 0) { const d = o.dent; ctx.fillStyle = "#2b3040"; ctx.beginPath(); ctx.ellipse(0, -225 + 24 * d, 90 * d, 40 * d, 0, 0, Math.PI * 2); ctx.fill(); } // hundimiento del acolchado
  if (o.grieta > 0) { ctx.save(); ctx.globalAlpha = o.grieta; ctx.strokeStyle = "#c62828"; ctx.lineWidth = 10; ctx.lineJoin = "round"; [[-130, -1], [60, 1]].forEach(([ax, sd]) => { ctx.beginPath(); ctx.moveTo(ax, -350); ctx.lineTo(ax + sd * 20, -320); ctx.lineTo(ax - sd * 10, -300); ctx.lineTo(ax + sd * 26, -278); ctx.stroke(); }); ctx.restore(); }
  ctx.restore();
}
function cartel(y, l1, l2, k, c2 = "#ffd23f") { if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 270, 40); ctx.fill(); ctx.fillStyle = "#1e2230"; rr(-440, -140, 880, 270, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff"; ctx.font = `900 58px ${FONT}`; ctx.fillText(l1, 0, -48); ctx.fillStyle = c2; ctx.font = `900 70px ${FONT}`; ctx.fillText(l2, 0, 46); ctx.restore(); }
const MX = 484, MY = 1200; // el casco puesto sobre el espejo (la punta del espejo queda adentro, contra el acolchado) // punta del espejo en la moto parqueada (para colgar el casco)

function motoConCasco(t, sw = 0) { // moto parqueada de lado y el casco colgado del espejo, meciéndose
  motoSide(460, 1720, 1.05, t, { noRider: true }); espejo(460 + 100 * 1.05, 1720 - 372 * 1.05, 1.1);
  casco(MX, MY, 0.7, 0.12 + Math.sin(t * 2.2) * 0.04 + sw, { correa: true, t });
}
SH.r75_gancho = (t, lt, sc) => {
  const z = lerp(1.0, 1.25, easeInOut(clamp(lt / 3))), kd = tk("dañando", sc, lt, -0.2, 0.4);
  cam(z, 600, 1350, () => { parqueadero(t); motoConCasco(t); });
  cartel(470, "¿Casco colgado", "DEL ESPEJO? 🪞", clamp(lt / 0.25));
  tag(540, 760, "⚠️ Lo dañas POR DENTRO", kd, { size: 54, bg: "#e53935", col: "#fff" });
};
SH.r75_acolchado = (t, lt, sc) => { // el espejo se entierra en el acolchado, donde va tu cabeza
  const kd = easeOut(clamp(lt / 1.2)), kc = tk("cabeza.", sc, lt, -0.3, 0.4);
  ctx.fillStyle = "#1e2230"; ctx.fillRect(0, 0, W, H);
  cam(1.0, 540, 1150, () => { corte(540, 1350, 1.3, t, { dent: kd }); const ty = lerp(1180, 1080 + 30 * kd, kd); // vástago que sube desde abajo y el espejo empujando el acolchado
    ctx.strokeStyle = OUT; ctx.lineWidth = 40; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(540, 1900); ctx.lineTo(540, ty + 60); ctx.stroke(); ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 24; ctx.stroke();
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(540, ty, 120, 80, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#8fb6d9"; ctx.beginPath(); ctx.ellipse(540, ty, 100, 62, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.beginPath(); ctx.ellipse(510, ty - 20, 30, 10, -0.3, 0, Math.PI * 2); ctx.fill();
    if (kd > 0.6) for (let i = 0; i < 3; i++) { ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(540, ty - 70, 50 + i * 30, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); } });
  tag(540, 560, "🪞 El espejo se ENTIERRA", clamp(lt / 0.3), { size: 52, bg: "#fff" });
  tag(540, 680, "…en el acolchado", kd, { size: 46, bg: "#ffd23f" });
  tag(540, 1620, "🧠 Justo donde va tu cabeza", kc, { size: 46, bg: "#e53935", col: "#fff" });
};
SH.r75_icopor = (t, lt, sc) => { // las capas: debajo del acolchado está el icopor que te protege
  const ki = tk("icopor:", sc, lt, -0.3, 0.5), kp = tk("protege", sc, lt, -0.2, 0.4);
  const g = ctx.createRadialGradient(540, 1200, 100, 540, 1200, 1100); g.addColorStop(0, "#2c3245"); g.addColorStop(1, "#14161d"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  cam(lerp(1.0, 1.1, clamp(lt / 3)), 540, 1250, () => corte(540, 1400, 1.3, t, {}));
  if (ki > 0) { glow(540, 1400 - 315 * 1.3, 380 * ki, "rgba(255,240,180,0.35)"); }
  tag(540, 560, "1️⃣ Cáscara", clamp(lt / 0.3), { size: 44, bg: "#e53935", col: "#fff" });
  tag(540, 670, "2️⃣ ICOPOR", ki, { size: 58, bg: "#fff" });
  tag(540, 790, "3️⃣ Acolchado", clamp(lt / 0.3), { size: 44, bg: "#9aa1ad", col: "#fff" });
  tag(540, 1620, "🛡️ El icopor te protege en un golpe", kp, { size: 42, bg: "#2fbf71", col: "#fff" });
};
SH.r75_cae = (t, lt, sc) => { // un empujoncito y el casco se cae al piso: cámara a ras de piso
  const ke = tk("empujoncito", sc, lt, -0.1, 0.3), tc = lt - tt("empujoncito", sc, 0.2), kp = tk("piso.", sc, lt, -0.1, 0.3);
  parqueadero(t); if (ke <= 0) { motoConCasco(t, 0); cartel(520, "Pero lo peor", "NO ES ESO… 😬", clamp(lt / 0.3), "#ff6b6b"); return; }
  motoSide(460, 1720, 1.05, t, { noRider: true }); espejo(460 + 100 * 1.05, 1720 - 372 * 1.05, 1.1, -0.35 + Math.sin(t * 30) * 0.05 * (1 - clamp(tc)));
  // caída con rebote
  const f = clamp(tc / 0.55), y = tc < 0.55 ? lerp(MY, 1760, f * f) : 1760 - Math.abs(Math.sin((tc - 0.55) * 9)) * 90 * Math.max(0, 1 - (tc - 0.55) * 1.6);
  casco(MX + clamp(tc) * 260, y, 0.7, 0.12 + clamp(tc) * 3.6, {});
  if (kp > 0 && kp < 1) { ctx.save(); ctx.translate(760, 1780); ctx.scale(backOut(kp), backOut(kp)); ctx.fillStyle = "#ffd23f"; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 60 : 150; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.fill(); ctx.restore(); }
  tag(540, 560, "👋 Un empujoncito…", ke, { size: 52, bg: "#fff" });
  tag(540, 680, "💥 ¡Al piso!", kp, { size: 58, bg: "#e53935", col: "#fff" });
};
SH.r75_dano = (t, lt, sc) => { // radiografía: por fuera perfecto, por dentro el icopor dañado
  const kg = tk("icopor", sc, lt, -0.2, 0.5), kf = tk("perfecto.", sc, lt, -0.3, 0.4), sweep = clamp((lt - 0.4) / 1.6);
  ctx.fillStyle = "#101320"; ctx.fillRect(0, 0, W, H);
  // izquierda/derecha: barrido de rayos X sobre el casco en corte
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * sweep, H); ctx.clip(); ctx.fillStyle = "#0d2a3a"; ctx.fillRect(0, 0, W, H); corte(540, 1400, 1.3, t, { grieta: kg, col: "#6fa8c8" }); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(W * sweep, 0, W, H); ctx.clip(); corte(540, 1400, 1.3, t, {}); ctx.restore();
  ctx.fillStyle = "rgba(120,220,255,0.8)"; ctx.fillRect(W * sweep - 6, 300, 12, 1500);
  tag(540, 560, "🩻 Por dentro: icopor DAÑADO", kg, { size: 48, bg: "#e53935", col: "#fff" });
  tag(540, 680, "✨ …aunque por fuera se vea perfecto", kf, { size: 40, bg: "#fff" });
};
SH.r75_truco = (t, lt, sc) => { // ❌ colgado del espejo · ✅ contigo o bien apoyado
  const kc = tk("cuelgues;", sc, lt, -0.2, 0.35), kl = tk("contigo", sc, lt, -0.2, 0.4), ka = tk("apoyado.", sc, lt, -0.2, 0.4);
  parqueadero(t);
  // izquierda: moto con casco colgado tachado
  ctx.save(); ctx.translate(-120, 220); ctx.scale(0.62, 0.62); motoConCasco(t); ctx.restore();
  if (kc > 0) { ctx.save(); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 26; ctx.lineCap = "round"; const e = easeOut(kc); ctx.beginPath(); ctx.moveTo(60, 1100); ctx.lineTo(60 + 380 * e, 1100 + 480 * e); ctx.moveTo(440, 1100); ctx.lineTo(440 - 380 * e, 1100 + 480 * e); ctx.stroke(); ctx.restore(); }
  // derecha: mano que lleva el casco, y casco bien apoyado en el piso
  if (kl > 0) { ctx.save(); ctx.globalAlpha = clamp(kl * 2); casco(800, 1150 + Math.sin(t * 3) * 10, 0.6, 0, {}); ctx.fillStyle = OUT; rr(740, 1240, 120, 70, 30); ctx.fill(); ctx.fillStyle = "#e9b48c"; rr(746, 1246, 108, 58, 26); ctx.fill(); ctx.fillStyle = "#2f5fb0"; rr(760, 1300, 80, 300, 30); ctx.fill(); ctx.restore(); }
  if (ka > 0) casco(820, 1740, 0.5 * backOut(ka), 0, {});
  tag(300, 1680, "❌ Colgado del espejo", kc, { size: 40, bg: "#e53935", col: "#fff" });
  tag(790, 960, "✅ Llévalo contigo", kl, { size: 42, bg: "#2fbf71", col: "#fff" });
  tag(800, 1560, "✅ …o bien apoyado", ka, { size: 40, bg: "#fff" });
  tag(540, 470, "💡 El truco", clamp(lt / 0.3), { size: 54, bg: "#ffd23f" });
};
SH.r75_cta = (t, lt, sc) => {
  const k = clamp(lt / 0.4); parqueadero(t); motoConCasco(t);
  ctx.save(); ctx.translate(540, 620); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 270, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -140, 880, 270, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 48px ${FONT}`; ctx.fillText("Mándaselo al que siempre deja", 0, -44); ctx.fillStyle = "#e53935"; ctx.font = `900 58px ${FONT}`; ctx.fillText("EL CASCO EN EL ESPEJO", 0, 40); ctx.restore();
};
})();
