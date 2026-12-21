// Serie · DON RIGO · Cap. 4 — "El run run". Mundo: parqueadero subterráneo de un centro comercial (columnas, líneas amarillas, tubos de luz).
// Recurso central: el "RUN RUN" que retumba en el parqueadero, el cuadro de antes/ahora (carburador vs inyección) y la galería de la familia
// haciendo la misma maña. SIN producto.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420";

function parqueadero(t, o = {}) { // sótano: techo con tubos de luz, columnas numeradas, piso gris con líneas amarillas
  ctx.fillStyle = "#3d424d"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#2c3038"; ctx.fillRect(0, 0, W, 300);
  for (let i = 0; i < 3; i++) { const x = 120 + i * 360, on = Math.sin(t * 3 + i * 2) > -0.95; ctx.fillStyle = on ? "#f4f8ff" : "#8a909c"; rr(x, 190, 260, 26, 13); ctx.fill(); if (on) glow(x + 130, 210, 220, "rgba(230,240,255,0.25)"); }
  ctx.fillStyle = "#565c68"; ctx.fillRect(0, 300, W, 1150); // pared del fondo
  ctx.fillStyle = "#f2c230"; for (let x = -40; x < W; x += 120) { ctx.save(); ctx.translate(x, 1380); ctx.transform(1, 0, -0.6, 1, 0, 0); ctx.fillRect(0, 0, 60, 70); ctx.restore(); } // franja de seguridad
  ctx.fillStyle = "#1e2230"; ctx.fillRect(0, 1380, W, 0);
  [[70, "B2"], [940, "B3"]].forEach(([x, n]) => { ctx.fillStyle = "#c9ced6"; ctx.fillRect(x - 70, 300, 140, 1150); ctx.fillStyle = "#e53935"; ctx.fillRect(x - 70, 600, 140, 60); ctx.fillStyle = "#fff"; ctx.font = `900 56px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(n, x, 760); });
  ctx.fillStyle = "#6b707b"; ctx.fillRect(0, 1450, W, H - 1450); // piso
  ctx.strokeStyle = "#f2c230"; ctx.lineWidth = 12; for (let x = 160; x < W; x += 380) { ctx.beginPath(); ctx.moveTo(x, 1450); ctx.lineTo(x - 140, H); ctx.stroke(); }
  ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.beginPath(); ctx.ellipse(540, 1700, 520, 80, 0, 0, Math.PI * 2); ctx.fill(); // brillo del piso
}
function humoExosto(x, y, t, k = 1, s = 1) { // bocanadas grises del exhosto al acelerar
  for (let i = 0; i < 8; i++) { const p = (t * 1.2 + i / 8) % 1, r = (18 + p * 90) * s;
    ctx.fillStyle = `rgba(200,204,214,${(1 - p) * 0.7 * k})`; ctx.beginPath(); ctx.arc(x - p * 300 * s, y - p * 120 * s + Math.sin(t * 3 + i) * 12 * s, r, 0, Math.PI * 2); ctx.fill(); }
}
function runrun(x, y, t, k, size = 120) { // onomatopeya que retumba
  if (k <= 0) return; const p = (t * 2.6) % 1; ctx.save(); ctx.translate(x + Math.sin(t * 60) * 6, y + Math.cos(t * 50) * 5); ctx.rotate(-0.08); ctx.scale(backOut(Math.min(1, k)) * (1 + 0.08 * Math.sin(t * 20)), backOut(Math.min(1, k)) * (1 + 0.08 * Math.sin(t * 20)));
  ctx.font = `900 ${size}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 18; ctx.strokeStyle = OUT; ctx.strokeText("RUN RUN!", 0, 0); ctx.fillStyle = "#ffd23f"; ctx.fillText("RUN RUN!", 0, 0);
  ctx.strokeStyle = `rgba(255,210,63,${1 - p})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, 0, 360 + p * 160, 110 + p * 60, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
}
function vaporCabeza(x, y, t, k) { // Don Rigo echando humo por la cabeza
  if (k <= 0) return; for (let i = 0; i < 6; i++) { const p = (t * 1.4 + i / 6) % 1, sd = i % 2 ? 1 : -1;
    ctx.fillStyle = `rgba(255,255,255,${(1 - p) * 0.85 * k})`; ctx.beginPath(); ctx.arc(x + sd * (40 + p * 60), y - p * 200, 16 + p * 40, 0, Math.PI * 2); ctx.fill(); } }
function motoParce(x, gy, s, t, o = {}) { motoSide(x, gy, s, t, { noRider: true }); return jineteParce(x, gy, s, t, Object.assign({ mood: "feliz" }, o)); }
function cuadro(x, y, w, h, t, titulo, quien, k, o = {}) { // retrato enmarcado de la familia: alguien en su moto haciendo run run
  if (k <= 0) return; const e = backOut(Math.min(1, k)); ctx.save(); ctx.translate(x, y); ctx.scale(e, e); ctx.rotate(o.rot || 0);
  ctx.fillStyle = "rgba(0,0,0,0.35)"; rr(-w / 2 + 10, -h / 2 + 14, w, h, 14); ctx.fill(); ctx.fillStyle = "#8a5a2b"; rr(-w / 2, -h / 2, w, h, 14); ctx.fill(); ctx.fillStyle = "#c9935a"; rr(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 8); ctx.fill();
  ctx.fillStyle = o.sepia ? "#d8c09a" : "#bfe1f5"; rr(-w / 2 + 26, -h / 2 + 26, w - 52, h - 100, 6); ctx.fill();
  ctx.save(); rr(-w / 2 + 26, -h / 2 + 26, w - 52, h - 100, 6); ctx.clip(); quien(); ctx.restore();
  ctx.fillStyle = "#fff4dc"; rr(-w / 2 + 40, h / 2 - 66, w - 80, 46, 8); ctx.fill(); ctx.fillStyle = "#3a2a1a"; ctx.font = `900 34px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(titulo, 0, h / 2 - 43);
  if (o.tache > 0) { const a = clamp(o.tache); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 22; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-w / 2 + 30, -h / 2 + 30); ctx.lineTo(lerp(-w / 2 + 30, w / 2 - 30, a), lerp(-h / 2 + 30, h / 2 - 30, a)); ctx.stroke(); }
  ctx.restore();
}
function sombreroViejo(hx, hy, s) { ctx.save(); ctx.translate(hx, hy); ctx.scale(s, s); ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(0, -70, 190, 40, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#6b4a2e"; ctx.beginPath(); ctx.ellipse(0, -74, 180, 32, 0, 0, Math.PI * 2); ctx.fill(); rr(-90, -170, 180, 100, 40); ctx.fill(); ctx.restore(); }
function badge(k) { capitulo("DON RIGO", 4, "El run run", k); }

SH.g4_gancho = (t, lt, sc) => { // en el parqueadero, el Parce hace run run en la moto parqueada; Don Rigo llega con la bolsa del mercado echando humo
  const z = lerp(1.12, 1.0, easeOut(clamp(lt / 1.4))), kr = clamp(lt / 0.25), kg = tk("Mijo,", sc, lt, -0.3, 0.4);
  cam(z, 540, 1350, () => { parqueadero(t);
    humoExosto(260, 1560, t, 1, 1.2);
    motoParce(470, 1720, 1.05, t, { mood: "feliz", look: [0, 0] });
    rigoPro(900, 2010, 0.62, t, { mood: "bravo", armL: "regana", armR: "sostiene", look: [-0.7, 0], objeto: (hL, hR) => { if (!hR) return; ctx.save(); ctx.translate(hR[0], hR[1] + 70); ctx.fillStyle = OUT; rr(-66, -10, 132, 150, 16); ctx.fill(); ctx.fillStyle = "#f2efe6"; rr(-58, -2, 116, 136, 12); ctx.fill(); circ(-20, -8, 22, "#3ea04a"); circ(22, -14, 18, "#e8452c"); ctx.restore(); } });
    vaporCabeza(900, 1200, t, kg); });
  runrun(470, 1080, t, kr * (1 - kg * 0.6), 120);
  ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.03); ctx.fillStyle = "#1e2230"; rr(-440, -140, 880, 280, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 60px ${FONT}`; ctx.fillText("¿Le das RUN RUN", 0, -46); ctx.fillStyle = "#ffd23f"; ctx.font = `900 64px ${FONT}`; ctx.fillText("antes de apagar? 😤", 0, 48); ctx.restore();
  tag(540, 760, "🚗 “¡No es un carro de los 80!”", tk("ochenta!", sc, lt, -0.6, 0.35), { size: 46, bg: "#e53935", col: "#fff" });
  badge(tk("acelerar", sc, lt, 0.2, 0.4) * (1 - tk("ochenta!", sc, lt, -0.7, 0.3)));
};
SH.g4_excusa = (t, lt, sc) => { // primer plano del Parce explicando su teoría; burbuja: el tanque "guardando" gasolina pa' mañana
  const kb = tk("gasolina", sc, lt, -0.2, 0.45), km = tk("mañana,", sc, lt, -0.2, 0.4);
  cam(1.35, 380, 1350, () => { parqueadero(t); motoSide(700, 1760, 0.9, t, { noRider: true });
    parcePro(330, 2000, 0.78, t, { mood: "feliz", armR: "senala", armL: "abajo", look: [0.5, -0.2], cubo: false }); });
  if (kb > 0) { const e = backOut(Math.min(1, kb)); ctx.save(); ctx.translate(700, 760); ctx.scale(e, e);
    ctx.fillStyle = "#fff"; ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, 0, 300, 210, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); [[-150, 230, 34], [-210, 300, 20]].forEach(([a, b, r]) => { ctx.beginPath(); ctx.arc(a, b, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
    ctx.fillStyle = "#e53935"; ctx.beginPath(); ctx.moveTo(-150, 40); ctx.bezierCurveTo(-130, -80, 110, -100, 160, -40); ctx.lineTo(120, 60); ctx.closePath(); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.stroke(); // tanque
    ctx.save(); ctx.beginPath(); ctx.moveTo(-150, 40); ctx.bezierCurveTo(-130, -80, 110, -100, 160, -40); ctx.lineTo(120, 60); ctx.closePath(); ctx.clip(); ctx.fillStyle = "#f2b632"; ctx.fillRect(-160, lerp(60, -60, clamp(kb * 1.4)), 330, 160); ctx.restore();
    ctx.fillStyle = "#1e2230"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.fillText(km > 0 ? "…pa' mañana 😴" : "guardando…", 0, 130); ctx.restore(); }
  tag(540, 400, "⛽ “Pa' que quede con gasolina”", kb, { size: 44, bg: "#ffd23f" });
};
SH.g4_inyeccion = (t, lt, sc) => { // antes y ahora: el carburador en foto vieja vs la inyección; el run run solo quema plata y hace bulla
  const k0 = clamp(lt / 0.35), ki = tk("inyección", sc, lt, -0.2, 0.4), kq = tk("quema", sc, lt, -0.15, 0.4), kbu = tk("bulla.", sc, lt, -0.15, 0.35), kc = tk("carburador.", sc, lt, -0.3, 0.4);
  ctx.fillStyle = "#23262f"; ctx.fillRect(0, 0, W, H);
  // izquierda: foto vieja (sepia) con moto de carburador
  ctx.save(); ctx.translate(290, 950); ctx.rotate(-0.05); ctx.scale(backOut(Math.min(1, k0)), backOut(Math.min(1, k0)));
  ctx.fillStyle = "#f3e6c8"; rr(-240, -330, 480, 600, 12); ctx.fill(); ctx.fillStyle = "#c9ab7a"; rr(-210, -300, 420, 440, 6); ctx.fill();
  ctx.save(); rr(-210, -300, 420, 440, 6); ctx.clip(); ctx.filter = "sepia(1)"; motoSide(0, 90, 0.62, 0, { noRider: true }); ctx.filter = "none"; ctx.fillStyle = "rgba(120,80,30,0.35)"; ctx.fillRect(-210, -300, 420, 440); ctx.restore();
  ctx.fillStyle = "#5a3d1f"; ctx.font = `900 38px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("ANTES · carburador", 0, 200); ctx.restore();
  // derecha: hoy, inyección
  if (ki > 0) { ctx.save(); ctx.translate(790, 950); ctx.rotate(0.04); ctx.scale(backOut(Math.min(1, ki)), backOut(Math.min(1, ki)));
    ctx.fillStyle = "#fff"; rr(-240, -330, 480, 600, 12); ctx.fill(); ctx.fillStyle = "#cfe8ff"; rr(-210, -300, 420, 440, 6); ctx.fill();
    ctx.save(); rr(-210, -300, 420, 440, 6); ctx.clip(); motoSide(0, 90, 0.62, t, { noRider: true });
    ctx.fillStyle = "#2b2f38"; rr(-30, -250, 60, 90, 10); ctx.fill(); for (let i = 0; i < 6; i++) { const p = (t * 3 + i / 6) % 1; circ(lerp(0, -60 + i * 24, p), -150 + p * 70, 6 * (1 - p) + 2, "#f2b632"); } ctx.restore(); // inyector rociando
    ctx.fillStyle = "#1e2230"; ctx.font = `900 38px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("HOY · inyección", 0, 200); ctx.restore();
    stamp(790, 600, "NO NECESITA", "RUN RUN", tk("necesitan", sc, lt, -0.1, 0.5)); }
  // la gasolina que se quema = plata
  if (kq > 0) { for (let i = 0; i < 10; i++) { const p = ((t * 0.8 + i * 0.618) % 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - p) * 1.6) * clamp(kq * 2); ctx.translate(150 + ((i * 7) % 10) * 85 + Math.sin(t * 2 + i) * 20, 1760 - p * 420); ctx.rotate(Math.sin(t * 3 + i) * 0.4); ctx.scale(1.5, 1.5); ctx.fillStyle = "#2fbf71"; rr(-40, -22, 80, 44, 6); ctx.fill(); ctx.fillStyle = "#1e7a46"; ctx.font = `900 28px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("$", 0, 2); ctx.restore(); }
    tag(540, 1380, "🔥 Solo QUEMA gasolina", kq, { size: 52, bg: "#e53935", col: "#fff" }); }
  tag(540, 1500, "🔊 …y hace bulla", kbu, { size: 46, bg: "#fff" });
  tag(540, 380, "👴 Maña de cuando eran de CARBURADOR", kc, { size: 40, bg: "#ffd23f" });
};
SH.g4_familia = (t, lt, sc) => { // la galería familiar: papá y tío haciendo run run en su época; el Parce orgulloso al frente
  const kp = tk("papá", sc, lt, -0.2, 0.4), kt = tk("tío", sc, lt, -0.2, 0.4), kx = tk("tío", sc, lt, 0.15, 0.3);
  ctx.fillStyle = "#e9dcc4"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#d8c7a6"; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 0, 40, 1500); ctx.fillStyle = "#7a5a3a"; ctx.fillRect(0, 1500, W, H - 1500); // pared de la casa con papel de colgadura
  const persona = (bigote, sombrero) => () => { motoSide(0, 120, 0.5, t, { noRider: true }); const H2 = jineteParce(0, 120, 0.5, t, { mood: "feliz" });
    if (bigote) { ctx.fillStyle = "#3a2218"; ctx.beginPath(); ctx.ellipse(H2[0] + 34, H2[1] + 46, 30, 10, 0.2, 0, Math.PI * 2); ctx.fill(); } if (sombrero) sombreroViejo(H2[0], H2[1] - 10, 0.32);
    humoExosto(-150, 80, t, 1, 0.6); ctx.fillStyle = "#e53935"; ctx.font = `900 50px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("RUN RUN", 0, -160); };
  cuadro(300, 640, 440, 520, t, "Mi papá · 1990", persona(true, false), kp, { sepia: true, rot: -0.05 });
  cuadro(790, 700, 440, 520, t, "Mi tío · 1995", persona(true, true), kt, { sepia: true, rot: 0.05 });
  parcePro(540, 2010, 0.62, t, { mood: "feliz", armR: "pulgar", armL: "jarra", look: [0, 0], cubo: false });
  tag(540, 1170, "👨‍👦 “Mi papá lo hacía…”", kp * (1 - kx), { size: 46, bg: "#fff" });
  tag(540, 1170, "…mi tío lo hacía…", kx, { size: 46, bg: "#fff" });
};
SH.g4_botando = (t, lt, sc) => { // ¡Y todos botando gasolina!: Don Rigo en primer plano echando humo; los cuadros quedan tachados
  const kb = clamp(lt / 0.3), kx = tk("botando", sc, lt, -0.1, 0.5);
  ctx.fillStyle = "#e9dcc4"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#d8c7a6"; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 0, 40, 1500); ctx.fillStyle = "#7a5a3a"; ctx.fillRect(0, 1500, W, H - 1500);
  const nada = () => { motoSide(0, 120, 0.5, 0, { noRider: true }); };
  cuadro(230, 520, 320, 380, t, "Papá", nada, 1, { sepia: true, rot: -0.08, tache: kx }); cuadro(850, 520, 320, 380, t, "Tío", nada, 1, { sepia: true, rot: 0.08, tache: clamp(kx - 0.3) });
  cam(lerp(1.0, 1.15, easeOut(kb)), 540, 1500, () => { rigoPro(540, 2060, 0.92, t, { mood: "bravo", armL: "regana", armR: "jarra", look: [0, 0] }); vaporCabeza(540, 1000, t, 1); });
  tag(540, 900, "⛽💸 ¡TODOS botando gasolina!", kx, { size: 50, bg: "#e53935", col: "#fff" });
};
SH.g4_apague = (t, lt, sc) => { // la forma correcta: se apaga suavecito, sin acelerar; llave girando, silencio
  const kl = clamp(lt / 0.5), ks = tk("suavecito", sc, lt, -0.2, 0.4);
  cam(lerp(1.25, 1.05, easeOut(clamp(lt / 1.2))), 560, 1350, () => { parqueadero(t); motoParce(500, 1720, 1.05, t, { mood: "serio", look: [0.2, 0.3] }); });
  ctx.save(); ctx.translate(820, 820); ctx.scale(backOut(Math.min(1, kl)), backOut(Math.min(1, kl))); ctx.fillStyle = "#fff"; ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 130, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.rotate(lerp(0, -Math.PI / 2, easeInOut(clamp((lt - 0.3) / 0.6)))); ctx.fillStyle = "#c9ced6"; rr(-18, -100, 36, 120, 10); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 6; ctx.stroke(); circ(0, 40, 44, "#2b2f38"); ctx.restore();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 34px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("OFF", 820, 1000);
  tag(540, 560, "✅ Apáguela suavecito", ks, { size: 54, bg: "#2fbf71", col: "#fff" });
  tag(540, 680, "🤫 sin run run", ks, { size: 46, bg: "#fff" });
};
SH.g4_cta = (t, lt, sc) => { // cierre: tarjeta para mandar, Don Rigo con el pulgar y el Parce apenado
  const k = clamp(lt / 0.4), kp = tk("parqueadero.", sc, lt, -0.3, 0.4);
  parqueadero(t); parcePro(280, 1990, 0.6, t, { mood: "serio", armL: "abajo", armR: "abajo", look: [0.5, 0.2], cubo: false }); rigoPro(760, 2000, 0.66, t, { mood: "guino", armR: "pulgar", look: [-0.4, 0] });
  ctx.save(); ctx.translate(540, 600); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 290, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -140, 880, 280, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.fillText("Mándeselo al que siempre", 0, -70); ctx.fillText("hace el", -160, -4); ctx.fillStyle = "#e53935"; ctx.font = `900 62px ${FONT}`; ctx.fillText("RUN RUN", 120, -4); ctx.fillStyle = "#1e2230"; ctx.font = `900 46px ${FONT}`; ctx.fillText("en el parqueadero 🅿️", 0, 66); ctx.restore();
  runrun(540, 1000, t, kp * 0.8, 80);
};
})();
