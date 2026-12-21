// Serie · DON RIGO · Cap. 5 — "La revisión antes del viaje". Mundo: una cuadra de barrio paisa a pleno sol (fachadas de colores),
// con la moto del Parce cargada para el viaje. Recursos: la lupa sobre la llanta, la cadena en primer plano, la luz de freno desde atrás,
// y el baúl que se abre con el impermeable REAL (clip montado en post dentro de RIGO5_REAL). VENDE el impermeable.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420";
window.RIGO5_REAL = { x: 330, y: 470, w: 500, h: 889 };

function cuadra(t, o = {}) { // barrio a pleno sol: fachadas de colores, balcones con matas, andén y calle
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, "#5fb4ff"); g.addColorStop(1, "#bfe3ff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
  circ(900, 170, 70, "#ffe27a"); glow(900, 170, 220, "rgba(255,230,120,0.45)");
  [["#f2a23a", 0], ["#3fb5a8", 270], ["#e8607a", 540], ["#8a6fd1", 810]].forEach(([c, x], i) => { const top = 380 + (i % 2) * 70;
    ctx.fillStyle = c; ctx.fillRect(x, top, 270, 1060 - top); ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(x, top, 270, 24);
    ctx.fillStyle = "#fff"; rr(x + 50, top + 90, 170, 140, 10); ctx.fill(); ctx.fillStyle = "#7fc4f0"; rr(x + 62, top + 102, 146, 116, 6); ctx.fill(); // ventana
    ctx.fillStyle = "#4a3426"; ctx.fillRect(x + 40, top + 240, 190, 14); for (let k = 0; k < 4; k++) circ(x + 70 + k * 45, top + 236, 20, ["#e53935", "#ffd23f", "#e53935", "#ff8aa0"][k]); // matera con flores
    ctx.fillStyle = "#6b3f1f"; rr(x + 80, 840, 110, 220, 8); ctx.fill(); circ(x + 170, 960, 7, "#ffd23f"); });
  ctx.fillStyle = "#c9c4bb"; ctx.fillRect(0, 1060, W, 140); ctx.fillStyle = "#a9a49b"; ctx.fillRect(0, 1180, W, 20); // andén
  ctx.fillStyle = "#4a4f5a"; ctx.fillRect(0, 1200, W, H - 1200); for (let i = 0; i < 5; i++) { ctx.fillStyle = "#f2c230"; rr(i * 260 - 40, 1600, 130, 16, 8); ctx.fill(); }
}
function motoCargada(x, gy, s, t) { // moto parqueada con maleta amarrada y baúl atrás
  motoSide(x, gy, s, t, { noRider: true }); ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  ctx.fillStyle = OUT; rr(-330, -400, 170, 150, 20); ctx.fill(); ctx.fillStyle = "#2b2f38"; rr(-322, -392, 154, 134, 16); ctx.fill(); // baúl
  ctx.fillStyle = OUT; rr(-190, -330, 160, 80, 24); ctx.fill(); ctx.fillStyle = "#3a6fd6"; rr(-184, -324, 148, 68, 20); ctx.fill(); ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-150, -330); ctx.lineTo(-150, -250); ctx.moveTo(-70, -330); ctx.lineTo(-70, -250); ctx.stroke(); // maleta amarrada
  ctx.restore();
}
function lupa(x, y, r, k, dentro) { if (k <= 0) return; const e = backOut(Math.min(1, k)); ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
  ctx.save(); ctx.rotate(0.8); ctx.fillStyle = OUT; rr(r - 10, -30, 260, 60, 26); ctx.fill(); ctx.fillStyle = "#6b3f1f"; rr(r, -22, 240, 44, 20); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.clip(); dentro(); ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.beginPath(); ctx.ellipse(-r * 0.35, -r * 0.4, r * 0.35, r * 0.15, -0.6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.strokeStyle = OUT; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = "#c9ced6"; ctx.lineWidth = 14; ctx.stroke(); ctx.restore(); }
function labrado(cx, cy, sc, kt, t) { // primer plano del labrado: canales, y en el fondo de un canal el testigo de desgaste
  ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
  ctx.fillStyle = "#2a2c31"; ctx.fillRect(-500, -500, 1000, 1000);
  for (let i = -3; i <= 3; i++) { ctx.fillStyle = "#3a3d44"; ctx.save(); ctx.translate(i * 150, 0); ctx.rotate(0.35); rr(-46, -520, 92, 1040, 20); ctx.fill(); ctx.restore(); } // bloques
  ctx.fillStyle = "#15161a"; ctx.save(); ctx.rotate(0.35); rr(-40, -520, 80, 1040, 16); ctx.fill(); ctx.restore(); // canal central
  ctx.save(); ctx.rotate(0.35); const g = 1 + 0.12 * Math.sin(t * 8) * kt; ctx.scale(g, g); ctx.fillStyle = kt > 0 ? "#ffd23f" : "#3a3d44"; rr(-34, -70, 68, 140, 14); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.stroke(); ctx.restore(); // el testigo
  ctx.restore();
}
function cadenaCerca(t, def, kl) { // piñón de atrás y cadena; def: cuánto se dobla la cadena donde la empuja el dedo
  ctx.fillStyle = "#1f2229"; ctx.fillRect(0, 0, W, H); glow(540, 1000, 700, "rgba(120,130,150,0.25)");
  const cx = 820, cy = 1000, R = 230, a0 = t * 0.6;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(a0); ctx.fillStyle = "#9aa1ad"; for (let i = 0; i < 36; i++) { ctx.save(); ctx.rotate(i / 36 * Math.PI * 2); rr(-14, -R - 26, 28, 40, 6); ctx.fill(); ctx.restore(); }
  circ(0, 0, R, "#b4bac4"); circ(0, 0, R * 0.55, "#7c8390"); for (let i = 0; i < 5; i++) { ctx.save(); ctx.rotate(i / 5 * Math.PI * 2); ctx.fillStyle = "#1f2229"; ctx.beginPath(); ctx.ellipse(R * 0.32, 0, 46, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } circ(0, 0, 50, "#2b2f38"); ctx.restore();
  const ramal = (y0, sgn) => { const pts = []; for (let i = 0; i <= 14; i++) { const x = cx - i * 62, u = i / 14; pts.push([x, y0 + sgn * def * Math.sin(Math.PI * Math.min(1, u * 1.2))]); }
    pts.forEach(([x, y], i) => { if (i === 0) return; const [px, py] = pts[i - 1]; seg([px, py], [x, y], 50, OUT); seg([px, py], [x, y], 38, "#8d939e"); }); pts.forEach(([x, y]) => circ(x, y, 13, "#5a606b")); };
  ramal(cy - R + 10, 1); ramal(cy + R - 10, -1);
  if (kl > 0) for (let i = 0; i < 5; i++) { const p = (t * 1.3 + i / 5) % 1; ctx.fillStyle = `rgba(242,182,50,${(1 - p) * kl})`; ctx.beginPath(); ctx.ellipse(500 - i * 70, cy - R - 60 + p * 60, 12, 18, 0, 0, Math.PI * 2); ctx.fill(); }
}
function dedoRigo(x, y, s, rot = 0) { // mano de Don Rigo empujando con el índice (piel clara, manga del overol)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = OUT; rr(-70, 40, 140, 600, 40); ctx.fill(); ctx.fillStyle = "#2f5fb0"; rr(-62, 48, 124, 600, 34); ctx.fill();
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(0, 20, 86, 72, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#e9b48c"; ctx.beginPath(); ctx.ellipse(0, 20, 78, 64, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = OUT; rr(-20, -110, 46, 140, 22); ctx.fill(); ctx.fillStyle = "#e9b48c"; rr(-13, -103, 32, 126, 16); ctx.fill(); ctx.fillStyle = "#f6d2b6"; rr(-9, -100, 22, 22, 8); ctx.fill(); ctx.restore();
}
function numero(n, txt, k) { if (k <= 0) return; const e = backOut(Math.min(1, k)); ctx.save(); ctx.translate(160, 420); ctx.scale(e, e); circ(0, 0, 92, OUT); circ(0, 0, 82, "#ffd23f"); ctx.fillStyle = "#1e2230"; ctx.font = `900 110px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(n, 0, 6); ctx.restore();
  tag(560, 420, txt, k, { size: 60, bg: "#1e2230", col: "#fff" }); }
function badge(k) { capitulo("DON RIGO", 5, "La revisión antes del viaje", k); }

SH.g5_gancho = (t, lt, sc) => { // la cuadra al sol: la moto del Parce cargada para el viaje; Don Rigo llega con la lupa
  const z = lerp(1.1, 1.0, easeOut(clamp(lt / 1.4))), k3 = tk("tres", sc, lt, -0.2, 0.4);
  cam(z, 540, 1350, () => { cuadra(t); motoCargada(560, 1560, 0.85, t);
    parcePro(220, 1990, 0.56, t, { mood: "feliz", armR: "pulgar", look: [0.4, 0], cubo: false });
    rigoPro(860, 2000, 0.6, t, { mood: "serio", armR: "senala", armL: "sostiene", look: [-0.5, 0], objeto: (hL) => { if (!hL) return; ctx.save(); ctx.translate(hL[0], hL[1]); ctx.scale(0.35, 0.35); lupa(0, -60, 90, 1, () => { ctx.fillStyle = "#cfe8ff"; ctx.fillRect(-100, -100, 200, 200); }); ctx.restore(); } }); });
  ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.03); ctx.fillStyle = "#1e2230"; rr(-440, -140, 880, 280, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 60px ${FONT}`; ctx.fillText("¿Viaja MAÑANA? 🏍️", 0, -46); ctx.fillStyle = "#ffd23f"; ctx.font = `900 62px ${FONT}`; ctx.fillText("3 cosas en 20 segundos", 0, 48); ctx.restore();
  if (k3 > 0) ["1", "2", "3"].forEach((n, i) => { const k = clamp(k3 * 3 - i); if (k <= 0) return; const e = backOut(Math.min(1, k)); ctx.save(); ctx.translate(320 + i * 220, 800); ctx.scale(e, e); circ(0, 0, 70, OUT); circ(0, 0, 62, "#fff"); ctx.fillStyle = "#e53935"; ctx.font = `900 80px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(n, 0, 4); ctx.restore(); });
  badge(tk("mañana,", sc, lt, 0.2, 0.4) * (1 - tk("tres", sc, lt, -0.3, 0.3)));
};
SH.g5_llanta = (t, lt, sc) => { // 1: la lupa sobre la llanta encuentra el testigo de desgaste
  const kl = clamp(lt / 0.4), kt = tk("testigo", sc, lt, -0.15, 0.4), kc = tk("cámbiela", sc, lt, -0.2, 0.35);
  ctx.fillStyle = "#4a4f5a"; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(540, 1900); ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(0, 0, 900, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#2a2c31"; ctx.beginPath(); ctx.arc(0, 0, 880, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 40; i++) { ctx.save(); ctx.rotate(i / 40 * Math.PI * 2 + t * 0.05); ctx.fillStyle = "#3a3d44"; rr(-30, -880, 60, 110, 12); ctx.fill(); ctx.restore(); } circ(0, 0, 620, "#1f2229"); circ(0, 0, 450, "#d7dbe2"); circ(0, 0, 380, "#2b2f38"); ctx.restore();
  lupa(560, 1000, 300, kl, () => labrado(0, 0, 0.62, kt, t));
  if (kt > 0) { ctx.save(); ctx.globalAlpha = clamp(kt); ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(880, 760); ctx.quadraticCurveTo(760, 800, 620, 960); ctx.stroke(); ctx.fillStyle = "#ffd23f"; ctx.beginPath(); ctx.moveTo(600, 985); ctx.lineTo(600, 930); ctx.lineTo(650, 965); ctx.closePath(); ctx.fill(); ctx.restore(); }
  numero("1", "LLANTAS", clamp(lt / 0.3));
  tag(560, 1420, "🔍 El TESTIGO de desgaste", kt, { size: 50, bg: "#ffd23f" });
  tag(560, 1540, "⚠️ Si el labrado llegó ahí: cámbiela", kc, { size: 42, bg: "#e53935", col: "#fff" });
};
SH.g5_cadena = (t, lt, sc) => { // 2: el dedo de Don Rigo empuja la cadena: ni muy templada ni muy floja, y lubricada
  const kt = tk("templada", sc, lt, -0.2, 0.35), kf = tk("floja,", sc, lt, -0.2, 0.35), kl = tk("lubricada.", sc, lt, -0.3, 0.4);
  const def = kf > 0 ? lerp(60, 34, easeInOut(clamp((lt - tt("floja,", sc)) / 0.6))) : lerp(0, 60 * Math.max(kt, 0), 1) * (0.7 + 0.3 * Math.sin(t * 6));
  cadenaCerca(t, def, kl); dedoRigo(470, 780 - 140 + def, 1, Math.PI);
  numero("2", "CADENA", clamp(lt / 0.3));
  // medidor: rojo / verde / rojo
  ctx.save(); ctx.translate(540, 1500); ctx.fillStyle = OUT; rr(-410, -50, 820, 100, 50); ctx.fill(); [["#e53935", -400], ["#2fbf71", -130], ["#e53935", 140]].forEach(([c, x]) => { ctx.fillStyle = c; rr(x, -40, 260, 80, 40); ctx.fill(); });
  ctx.fillStyle = "#fff"; ctx.font = `900 30px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("muy templada", -270, 0); ctx.fillText("✓ justa", 0, 0); ctx.fillText("muy floja", 270, 0);
  const px = kf > 0 ? lerp(270, 0, easeInOut(clamp((lt - tt("floja,", sc)) / 0.6))) : lerp(0, -270, kt); ctx.fillStyle = "#fff"; ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(px, -60); ctx.lineTo(px - 26, -100); ctx.lineTo(px + 26, -100); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  tag(540, 1680, "🛢️ …y bien lubricada", kl, { size: 50, bg: "#ffd23f" });
};
SH.g5_luces = (t, lt, sc) => { // 3: la moto desde atrás, direccionales titilando y la luz de freno encendiéndose
  const kf = tk("freno", sc, lt, -0.2, 0.35), on = Math.sin(t * 9) > 0;
  cam(1.5, 540, 1500, () => { cuadra(t); ctx.fillStyle = "rgba(20,24,36,0.25)"; ctx.fillRect(0, 0, W, H); motoRear(540, 1800, 1.0, 0, 0, { suit: "#4a78b0", stripe: "none" });
    [-1, 1].forEach((d) => { if (on) { glow(540 + d * 150, 1590, 90, "rgba(255,170,40,0.9)"); } ctx.fillStyle = on ? "#ffb030" : "#7a5a2a"; rr(540 + d * 150 - 26, 1576, 52, 28, 10); ctx.fill(); });
    if (kf > 0) { glow(540, 1545, 260 * kf, "rgba(255,40,40,0.95)"); ctx.fillStyle = "#ff2020"; rr(506, 1532, 68, 26, 10); ctx.fill(); } });
  numero("3", "LUCES", clamp(lt / 0.3));
  tag(540, 650, "💡 Todas, una por una", tk("todas,", sc, lt, -0.2, 0.35), { size: 50, bg: "#fff" });
  tag(540, 770, "🛑 ¡Y la de FRENO también!", kf, { size: 52, bg: "#e53935", col: "#fff" });
};
SH.g5_pregunta = (t, lt, sc) => { // el Parce pregunta por el impermeable; Don Rigo: ¡eso va primero! y abre el baúl de la moto
  const kr = tk("¡Eso", sc, lt, -0.1, 0.3), kb = tk("primero,", sc, lt, -0.1, 0.5);
  cam(kr > 0 ? 1.0 + 0.06 * easeOut(kr) : 1.0, 540, 1300, () => { cuadra(t); motoCargada(620, 1560, 0.85, t);
    if (kb > 0) { ctx.save(); ctx.translate(620 - 330 * 0.85 + 70, 1560 - 400 * 0.85); for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.22; ctx.strokeStyle = `rgba(255,220,120,${0.5 * kb})`; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 700 * kb, Math.sin(a) * 700 * kb); ctx.stroke(); } ctx.restore(); }
    parcePro(220, 1990, 0.58, t, { mood: kr > 0 ? "susto" : "feliz", armR: "senala", look: [0.5, 0], cubo: false });
    rigoPro(840, 2000, 0.62, t, { mood: kr > 0 ? "bravo" : "susto", armL: kr > 0 ? "regana" : "abajo", armR: kb > 0 ? "senala" : "jarra", look: [-0.6, 0] }); });
  tag(540, 640, "🧥 “¿Y el impermeable?”", clamp(lt / 0.3) * (1 - kr), { size: 52, bg: "#fff" });
  tag(540, 640, "❗ ¡Eso va PRIMERO, mijo!", kr, { size: 56, bg: "#e53935", col: "#fff" });
};
SH.g5_real = (t, lt, sc) => { // del baúl sale la tarjeta con el impermeable REAL; Don Rigo lo presenta; dos piezas, corta el viento, aguanta el aguacero
  const k = clamp(lt / 0.3), R = RIGO5_REAL, kv = tk("viento", sc, lt, -0.2, 0.35), ka = tk("aguacero", sc, lt, -0.2, 0.35);
  cuadra(t); ctx.fillStyle = "rgba(14,16,24,0.72)"; ctx.fillRect(0, 0, W, H);
  glow(R.x + R.w / 2, R.y + R.h / 2, 560, "rgba(255,210,63,0.35)");
  ctx.save(); ctx.translate(R.x + R.w / 2, R.y + R.h / 2 + (1 - easeOut(k)) * 700); ctx.scale(lerp(0.4, 1, easeOut(k)), lerp(0.4, 1, easeOut(k)));
  ctx.fillStyle = OUT; rr(-R.w / 2 - 24, -R.h / 2 - 24, R.w + 48, R.h + 48, 44); ctx.fill(); ctx.fillStyle = "#fff"; rr(-R.w / 2 - 14, -R.h / 2 - 14, R.w + 28, R.h + 28, 36); ctx.fill(); ctx.fillStyle = "#11141d"; rr(-R.w / 2, -R.h / 2, R.w, R.h, 24); ctx.fill(); ctx.restore();
  tag(R.x + R.w / 2, R.y - 60, "• REAL · Impermeable BikerPro", k, { size: 40, bg: "#e53935", col: "#fff" });
  rigoPro(170, 2060, 0.56, t, { mood: "feliz", armR: "senala", look: [0.6, -0.3] });
  tag(540, 1500, "✅ De dos piezas", tk("piezas:", sc, lt, -0.3, 0.35), { size: 46, bg: "#2fbf71", col: "#fff" });
  tag(620, 1610, "🌬️ Corta el viento del páramo", kv, { size: 42, bg: "#ffd23f" });
  tag(620, 1720, "🌧️ …y el aguacero que nadie esperaba", ka, { size: 38, bg: "#fff" });
};
SH.g5_cta = (t, lt, sc) => { // cierre: el Parce se va de viaje (desde atrás, por la carretera) con el impermeable puesto; Don Rigo despide
  const k = clamp(lt / 0.4), kr = tk("revisar", sc, lt, -0.3, 0.4);
  TOD = 0.15; rearWorld(t); motoRear(540, 1500, lerp(0.75, 0.55, clamp(lt / 3)), t, 0, { suit: "#1d2026", stripe: "#ff8a1f" });
  rigoPro(880, 2080, 0.5, t, { mood: "guino", armR: "saludo", look: [-0.4, -0.2] });
  ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 290, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -140, 880, 280, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.fillText("Mándeselo al que se va", 0, -70); ctx.fillText("de viaje", 0, -4); ctx.fillStyle = "#e53935"; ctx.font = `900 60px ${FONT}`; ctx.fillText("SIN REVISAR NADA 🔧", 0, 66); ctx.restore();
  stamp(540, 900, "1 · 2 · 3", "¡REVISADO!", kr);
};
})();
