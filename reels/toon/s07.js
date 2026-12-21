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
  ctx.fillStyle = "#1f3324"; ctx.font = `900 46px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("POLICÍA", 0, -660); ctx.restore(); }
function gorra() { relleno(() => { ctx.beginPath(); ctx.ellipse(0, -150, 200, 86, 0, Math.PI, Math.PI * 2); ctx.lineTo(200, -130); ctx.lineTo(-200, -130); ctx.closePath(); }, "#2f4a36", 0, 200, 0.3, 0.15);
  relleno(() => { ctx.beginPath(); ctx.ellipse(0, -128, 214, 34, 0, 0, Math.PI); ctx.closePath(); }, "#15171c", 0, 60, 0.2, 0.2, 7);
  ctx.fillStyle = "#e8c24a"; ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -226); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 16 : 34; ctx.lineTo(Math.cos(a) * r, -190 + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
function policia(x, y, s, t, o = {}) { rigoPro(x, y, s, t, Object.assign({ policia: true, quien: "policia", mood: "serio", sobreTorso: chaleco, sobreCabeza: gorra, llave: false }, o)); }
function linterna(hx, hy, t, on) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.4); ctx.fillStyle = OUT; rr(-16, -90, 32, 110, 10); ctx.fill(); ctx.fillStyle = "#3a3f4a"; rr(-10, -84, 20, 98, 7); ctx.fill(); ctx.fillStyle = "#ff8a1f"; rr(-14, -150, 28, 64, 8); ctx.fill();
  if (on) glow(0, -150, 90, "rgba(255,170,60,0.7)"); ctx.restore(); }
function gotasSudor(x, y, t, k) { if (k <= 0) return; for (let i = 0; i < 4; i++) { const p = (t * 1.6 + i / 4) % 1; ctx.fillStyle = `rgba(140,200,255,${0.9 * (1 - p) * k})`; ctx.beginPath(); ctx.ellipse(x + (i - 1.5) * 60, y + p * 120, 11, 17, 0, 0, Math.PI * 2); ctx.fill(); } }
function badge(k) { capitulo("EL PARCE", 4, "El retén", k); }

SH.p4_gancho = (t, lt, sc) => { // POV desde el manubrio llegando al retén de noche
  TOD = 1; const ka = easeOut(clamp(lt / 4.2)), z = lerp(1, 1.5, ka);
  cam(z, 540, 1000, () => { rearWorld(t); luces(t, 600, 920, 0.6); [[380, 980, 0.35], [470, 990, 0.4], [700, 990, 0.4], [780, 980, 0.35]].forEach(([x, y, s]) => cono(x, y, s));
    ctx.save(); ctx.translate(640, 985); ctx.scale(0.16, 0.16); policia(0, 0, 1, t, { armR: "saludo", talk: 0 }); ctx.restore(); });
  // manubrio y manos del Parce (POV)
  ctx.save(); ctx.translate(0, Math.sin(t * 18) * 3); ctx.fillStyle = "#23262d"; rr(-40, 1640, W + 80, 60, 30); ctx.fill(); ctx.fillStyle = "#e2382f"; ctx.beginPath(); ctx.ellipse(540, 1820, 260, 150, 0, Math.PI, Math.PI * 2); ctx.fill();
  circ(540, 1740, 90, OUT); circ(540, 1740, 80, "#f4f4f4"); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(540, 1740); ctx.lineTo(540 - 55 * Math.cos(0.6 - ka * 0.5), 1740 - 55 * Math.sin(0.6 - ka * 0.5)); ctx.stroke();
  [[150, 1650], [930, 1650]].forEach(([x, y]) => { circ(x, y, 74, OUT); circ(x, y, 64, "#26262c"); ctx.fillStyle = "#4a78b0"; rr(x - 70, y + 40, 140, 200, 40); ctx.fill(); }); ctx.restore();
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
      ctx.font = `90px ${FONT}`; ctx.textAlign = "center"; ctx.globalAlpha = 1 - p; ctx.fillText(em, px + Math.cos(a) * 340 * p, y + 230 + Math.sin(a) * 300 * p + p * p * 200); ctx.globalAlpha = 1; });
    ctx.restore(); ctx.fillStyle = OUT; rr(80, y + 20, 300, 74, 16); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 42px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(lab, 100, y + 58); ctx.restore(); });
  const kn = tk("Nada.", sc, lt, -0.15, 0.3); if (kn > 0) { ctx.fillStyle = `rgba(10,12,20,${0.5 * kn})`; ctx.fillRect(0, 0, W, H); stamp(540, 900, "NADA", "😰", kn); }
};
SH.p4_policia = (t, lt, sc) => { // contrapicado: el policía con linterna, el casco del Parce de espaldas en primer plano
  TOD = 1; const kp = tk("pase?", sc, lt, -0.25, 0.3);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0e1230"); g.addColorStop(1, "#2a2f45"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  luces(t, 280, 700, 1.2); cono(860, 1500, 1.2); cono(160, 1560, 1.1);
  policia(620, 2050, 0.95, t, { armR: "saludo", armL: "sostiene", look: [-0.3, 0.3], objeto: (hL) => linterna(hL[0], hL[1], t, true) });
  // casco del Parce de espaldas (primer plano)
  relleno(() => { ctx.beginPath(); ctx.moveTo(-120, 1920); ctx.quadraticCurveTo(-100, 1980 - 220, 240, 1960 - 260); ctx.quadraticCurveTo(560, 1760, 600, 1920); ctx.closePath(); }, "#4a78b0", 240, 600, 0.3, 0.12); // hombros del Parce de espaldas
  ctx.save(); ctx.translate(230, 1690); ctx.scale(1.35, 1.35); relleno(() => { ctx.beginPath(); ctx.ellipse(0, 0, 150, 140, 0, 0, Math.PI * 2); }, "#e2382f", -40, 200, 0.3, 0.15);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 150, 140, 0, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = "#a8231d"; ctx.fillRect(-150, 70, 300, 80); ctx.fillStyle = "#ff8a1f"; ctx.fillRect(-150, 30, 300, 16); ctx.restore();
  ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.beginPath(); ctx.ellipse(-50, -70, 50, 18, -0.4, 0, Math.PI * 2); ctx.fill(); seg([-120, -30], [120, -30], 14, "#3b3f4a"); // correa de las gafas
  ctx.fillStyle = "#ffd23f"; ctx.strokeStyle = OUT; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 12 : 28; ctx.lineTo(60 + Math.cos(a) * r, -80 + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke();
  relleno(() => { ctx.beginPath(); rr(-60, 120, 120, 80, 20); }, "#c78f63", 0, 100, 0.3, 0, 6); ctx.restore(); // nuca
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
    motoSide(560, 1760, 1.15, t, { noRider: true }); const HN = jineteParce(560 - 196 * 1.15, 1760 - 62 * 1.15, 1.15 * 0.93, t, { parcera: true, mood: kb > 0 ? "feliz" : "serio" });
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
  parcePro(540, 2060, 0.62, t, { mood: "feliz", cubo: false, armL: "jarra", armR: "dedo", look: [0, 0] }); gotasSudor(540, 1180, t, 1);
  ctx.save(); ctx.translate(540, 620); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 290, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -140, 880, 280, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 48px ${FONT}`; ctx.fillText("¿Usted carga los papeles", 0, -60); ctx.fillText("o también los busca", 0, 0); ctx.fillStyle = "#e53935"; ctx.font = `900 60px ${FONT}`; ctx.fillText("EN EL RETÉN? 😅", 0, 70); ctx.restore();
  if (k5 > 0) { ctx.save(); ctx.translate(540, 930); ctx.scale(backOut(k5) * 0.7, backOut(k5) * 0.7); ctx.fillStyle = "#3b4256"; [[-90, 0, 90], [0, -40, 110], [100, 0, 90], [0, 30, 120]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); });
    for (let i = 0; i < 8; i++) { const p = (t * 2 + i / 8) % 1; seg([-150 + i * 40, 100 + p * 140], [-160 + i * 40, 130 + p * 140], 6, `rgba(170,210,255,${1 - p})`); } ctx.restore(); tag(540, 1120, "⛈️ CAP. 5: el aguacero que nadie esperaba", k5, { size: 40, bg: "#1e2230", col: "#ffd23f" }); }
};
})();
