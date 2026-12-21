// Reel 68 — "¿Llevas el pie descansando en el freno de atrás?" Sin muñeco de la serie, sin producto.
// Mundo propio: la carretera al atardecer VISTA DESDE ATRÁS y desde el parabrisas del carro que viene detrás.
// Recurso central: la luz de freno que nunca se apaga, el disco que roza al rojo y el pie que pasa al estribo.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420";

function luzFreno(x, y, s, on, t) { // brillo grande de la stop encima de la de motoRear
  if (on <= 0) return; const p = 0.85 + 0.15 * Math.sin(t * 6);
  glow(x, y, 260 * s * on * p, `rgba(255,40,40,${0.55 * on})`); ctx.fillStyle = `rgba(255,90,90,${on})`; rr(x - 40 * s, y - 12 * s, 80 * s, 26 * s, 12 * s); ctx.fill();
}
function bota(x, y, s, rot) { // bota de lado (punta a la derecha)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = OUT; rr(-70, -260, 150, 270, 40); ctx.fill(); ctx.fillStyle = "#3d5f8f"; rr(-60, -270, 130, 200, 34); ctx.fill(); // bota del pantalón
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(-80, -90); ctx.lineTo(60, -100); ctx.quadraticCurveTo(230, -70, 250, 10); ctx.lineTo(250, 40); ctx.lineTo(-90, 40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#6b4426"; ctx.beginPath(); ctx.moveTo(-70, -80); ctx.lineTo(60, -88); ctx.quadraticCurveTo(220, -60, 238, 8); ctx.lineTo(238, 22); ctx.lineTo(-78, 22); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#2b2f38"; ctx.fillRect(-90, 22, 340, 22); ctx.fillStyle = "rgba(255,255,255,0.2)"; ctx.beginPath(); ctx.ellipse(110, -40, 60, 12, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function pedal(x, y, s, baja) { // palanca del freno trasero: pivote atrás, punta adelante. baja 0..1 (presionado)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.12 * baja);
  ctx.strokeStyle = OUT; ctx.lineWidth = 40; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(160, -10); ctx.stroke(); ctx.strokeStyle = "#b9c2cf"; ctx.lineWidth = 26; ctx.stroke();
  ctx.fillStyle = OUT; rr(110, -40, 110, 50, 14); ctx.fill(); ctx.fillStyle = "#8f96a3"; rr(118, -34, 94, 38, 10); ctx.fill(); circ(-260, 0, 34, OUT); circ(-260, 0, 22, "#8f96a3"); ctx.restore();
}
function estribo(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = OUT; rr(-120, -30, 240, 60, 26); ctx.fill(); ctx.fillStyle = "#3a3f4b"; rr(-112, -22, 224, 44, 20); ctx.fill();
  ctx.strokeStyle = "#5d636e"; ctx.lineWidth = 6; for (let i = -80; i <= 80; i += 40) { ctx.beginPath(); ctx.moveTo(i, -16); ctx.lineTo(i, 16); ctx.stroke(); } ctx.restore(); }
function parabrisas(t, fn, shake = 0) { // vista desde el puesto del conductor del carro de atrás
  ctx.save(); ctx.translate(Math.sin(t * 50) * shake, Math.cos(t * 43) * shake); fn(); ctx.restore();
  ctx.fillStyle = "#15171c"; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.moveTo(120, 380); ctx.quadraticCurveTo(540, 300, 960, 380); ctx.lineTo(1010, 1300); ctx.quadraticCurveTo(540, 1250, 70, 1300); ctx.closePath(); ctx.fill("evenodd");
  ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.beginPath(); ctx.moveTo(200, 420); ctx.lineTo(420, 400); ctx.lineTo(200, 1100); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#23262d"; ctx.beginPath(); ctx.moveTo(0, 1320); ctx.quadraticCurveTo(540, 1240, W, 1320); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill(); // tablero
  ctx.fillStyle = "#2c3038"; rr(480, 330, 120, 60, 12); ctx.fill(); ctx.fillStyle = "#8aa0b8"; rr(490, 338, 100, 44, 8); ctx.fill(); // espejo retrovisor
  ctx.save(); ctx.translate(540 + Math.sin(t * 1.5) * 6, 1720); ctx.strokeStyle = OUT; ctx.lineWidth = 70; ctx.beginPath(); ctx.arc(0, 0, 300, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); ctx.strokeStyle = "#3a3f4b"; ctx.lineWidth = 50; ctx.stroke(); circ(0, 0, 90, "#2c3038"); ctx.restore(); // timón
}
function disco(x, y, r, t, calor, roce) { // disco de freno girando con la mordaza y la pastilla
  ctx.save(); ctx.translate(x, y);
  glow(0, 0, r * 1.4 * calor, `rgba(255,80,20,${0.5 * calor})`);
  circ(0, 0, r + 10, OUT); circ(0, 0, r, mixC("#c9ced6", "#ff6a3a", calor * 0.8)); circ(0, 0, r * 0.45, "#5d636e"); circ(0, 0, r * 0.3, OUT);
  ctx.save(); ctx.rotate(t * 6); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; circ(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72, r * 0.06, "#7a808b"); }
  ctx.strokeStyle = "rgba(0,0,0,0.15)"; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(0, 0, r * (0.55 + i * 0.07), i, i + 1.2); ctx.stroke(); } ctx.restore();
  // mordaza arriba a la derecha con la pastilla
  ctx.save(); ctx.rotate(-0.6); ctx.translate(r * 0.82, 0);
  ctx.fillStyle = OUT; rr(-70, -110, 200, 220, 30); ctx.fill(); ctx.fillStyle = "#d8a21a"; rr(-60, -100, 180, 200, 24); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 30px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = mixC("#4a3b2c", "#ff7a2a", calor); rr(-96, -70, 40, 140, 8); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 5; ctx.strokeRect(-96, -70, 40, 140); ctx.restore();
  if (roce > 0) for (let i = 0; i < 3; i++) sparks(x + r * 0.62, y - r * 0.5, (t * 2.3 + i / 3) % 1, 22, "255,170,60");
  ctx.restore();
}
function cartel(y, l1, l2, k, c2 = "#ffd23f") { if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 270, 40); ctx.fill(); ctx.fillStyle = "#1e2230"; rr(-440, -140, 880, 270, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff"; ctx.font = `900 58px ${FONT}`; ctx.fillText(l1, 0, -48); ctx.fillStyle = c2; ctx.font = `900 70px ${FONT}`; ctx.fillText(l2, 0, 46); ctx.restore(); }

SH.r68_gancho = (t, lt, sc) => { // desde atrás, al atardecer: la stop prendida y el pie apoyado en el pedal (recuadro)
  TOD = 0.68; const z = lerp(1.2, 1.0, easeOut(clamp(lt / 1.4))), kp = tk("prendida", sc, lt, -0.2, 0.4), s = 1.05;
  cam(z, 540, 1600, () => { rearWorld(t); motoRear(540, 1880, s, t, 0); luzFreno(540, 1880 - 253 * s, s, 1, t); });
  cartel(470, "¿Pie en el freno", "DE ATRÁS? 🦶", clamp(lt / 0.25));
  // recuadro: el pie descansando sobre el pedal
  const kr = clamp((lt - 0.5) / 0.4); if (kr > 0) { ctx.save(); ctx.translate(790, 930); ctx.scale(backOut(kr) * 0.55, backOut(kr) * 0.55); ctx.fillStyle = "#fff"; rr(-330, -330, 660, 560, 40); ctx.fill(); ctx.fillStyle = "#cfd6df"; rr(-310, -310, 620, 520, 30); ctx.fill();
    ctx.save(); rr(-310, -310, 620, 520, 30); ctx.clip(); pedal(0, 60, 1, 0.3); bota(-60, 50, 0.95, 0.12); ctx.restore(); ctx.restore(); tag(790, 1130, "🦶 Pie “descansando”", kr, { size: 40, bg: "#fff" }); }
  tag(540, 1290, "🔴 Prendida TODO el viaje", kp, { size: 54, bg: "#e53935", col: "#fff" });
};
SH.r68_carro = (t, lt, sc) => { // desde el parabrisas del carro de atrás: la luz siempre prendida, ya no le cree
  TOD = 0.7; const kc = tk("creerle.", sc, lt, -0.3, 0.4);
  parabrisas(t, () => { rearWorld(t); motoRear(540, 1260, 0.85, t, 0); luzFreno(540, 1260 - 253 * 0.85, 0.85, 1, t); });
  tag(540, 560, "🚗 El carro de atrás", clamp(lt / 0.3), { size: 50, bg: "#fff" });
  if (kc > 0) { ctx.save(); ctx.translate(780, 1460); ctx.scale(backOut(kc), backOut(kc)); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(0, 0, 250, 110, 0, 0, Math.PI * 2); ctx.fill(); circ(-150, 120, 22, "#fff"); circ(-190, 160, 13, "#fff");
    ctx.fillStyle = "#1e2230"; ctx.font = `900 44px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¿Frena o no frena? 🙄", 0, -18); ctx.fillStyle = "#e53935"; ctx.font = `900 40px ${FONT}`; ctx.fillText("Ya ni le creo", 0, 36); ctx.restore(); }
};
SH.r68_giro = (t, lt, sc) => { // el día que frena de verdad: la moto se viene encima en el parabrisas
  TOD = 0.72; const kv = tk("verdad,", sc, lt, -0.2, 0.3), kn = tk("tiempo.", sc, lt, -0.5, 0.5), acerca = easeIn(clamp((lt - tt("verdad,", sc, 0)) / 1.6));
  const s = lerp(0.85, 1.6, acerca);
  parabrisas(t, () => { rearWorld(t); motoRear(540, lerp(1260, 1560, acerca), s, t, 0); luzFreno(540, lerp(1260, 1560, acerca) - 253 * s, s, 1, t); }, 8 * kn);
  if (kv <= 0) cartel(560, "Pero espera…", "HAY ALGO PEOR ⚠️", clamp(lt / 0.3), "#ff6b6b");
  tag(540, 520, "🛑 Ahora SÍ frena", kv * (1 - kn * 0.0), { size: 54, bg: "#e53935", col: "#fff" });
  tag(540, 640, "…y para él es lo mismo de siempre", tk("siempre,", sc, lt, -0.3, 0.35), { size: 40, bg: "#fff" });
  if (kn > 0) { ctx.fillStyle = `rgba(229,57,53,${0.25 * Math.abs(Math.sin(t * 14))})`; ctx.fillRect(0, 0, W, H); tag(540, 1440, "😱 No frena a tiempo", kn, { size: 56, bg: "#ffd23f" }); }
};
SH.r68_pastilla = (t, lt, sc) => { // primer plano del disco: la pastilla rozando, se calienta y se gasta
  const kca = tk("calienta", sc, lt, -0.2, 0.8), kg = tk("gasta", sc, lt, -0.2, 0.4);
  const g = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1200); g.addColorStop(0, "#3a3f4b"); g.addColorStop(1, "#14161b"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  cam(lerp(1.0, 1.12, clamp(lt / 3)), 540, 1100, () => disco(540, 1120, 340, t, kca, 1));
  tag(540, 560, "〰️ Rozando TODO el camino", clamp(lt / 0.3), { size: 50, bg: "#fff" });
  tag(330, 1600, "🔥 Se calienta", kca, { size: 52, bg: "#ff6a3a", col: "#fff" });
  tag(760, 1720, "📉 Se gasta", kg, { size: 52, bg: "#ffd23f" });
  if (kg > 0) { ctx.save(); ctx.translate(760, 1560); ctx.scale(backOut(kg) * 1.3, backOut(kg) * 1.3); ctx.fillStyle = "#fff"; rr(-130, -60, 260, 120, 20); ctx.fill(); // pastilla nueva vs gastada
    ctx.fillStyle = "#4a3b2c"; rr(-110, -40, 100, 80, 8); ctx.fill(); ctx.fillStyle = "#4a3b2c"; rr(20, -10, 100, 50, 8); ctx.fill(); ctx.fillStyle = "#7a808b"; ctx.fillRect(-110, 34, 100, 10); ctx.fillRect(20, 34, 100, 10); ctx.restore(); }
};
SH.r68_truco = (t, lt, sc) => { // el pie pasa del pedal al estribo; la stop se apaga y solo prende cuando frena
  const ke = tk("estribo,", sc, lt, -0.3, 0.6), kf = tk("frenar.", sc, lt, -0.2, 0.3);
  ctx.fillStyle = "#cfd6df"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#b9c2cf"; ctx.fillRect(0, 1250, W, H - 1250);
  // moto de lado en corte: estribo y pedal. El pie se pasa al estribo; en "frenar" vuelve un momento al pedal y lo pisa
  const tf = lt - tt("frenar.", sc, -0.15), frena = kf > 0 ? clamp(tf / 0.25) * (1 - clamp((tf - 1.0) / 0.3)) : 0;
  const e = easeInOut(ke) * (1 - easeInOut(frena)), presiona = frena;
  ctx.save(); ctx.fillStyle = OUT; rr(240, 820, 600, 340, 40); ctx.fill(); ctx.fillStyle = "#7c8390"; rr(250, 830, 580, 320, 34); ctx.fill(); ctx.strokeStyle = "#5f6672"; ctx.lineWidth = 8; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(270, 870 + i * 56); ctx.lineTo(810, 870 + i * 56); ctx.stroke(); } ctx.restore(); // motor
  seg([120, 1080], [420, 1260], 40, "#3a3f4a"); wheel(-60, 1420, 300, t * 4); seg([900, 760], [1100, 1300], 30, "#c9ced6");
  tag(540, 460, "💡 El truco", clamp(lt / 0.3), { size: 54, bg: "#ffd23f" });
  estribo(470, 1240, 1.1); pedal(840, 1180, 0.9, presiona);
  bota(lerp(780, 410, e), lerp(1150, 1205, e) + presiona * 22, 1.0, 0.05);
  // stop arriba (vista desde atrás, chiquita)
  const on = Math.max(presiona, 1 - easeInOut(ke)); ctx.save(); ctx.translate(540, 640); ctx.fillStyle = "#e53935"; rr(-200, -90, 400, 180, 40); ctx.fill(); ctx.fillStyle = OUT; rr(-120, -40, 240, 80, 20); ctx.fill();
  ctx.fillStyle = on > 0.3 ? "#ff4040" : "#5a1414"; rr(-110, -30, 220, 60, 16); ctx.fill(); if (on > 0.3) glow(0, 0, 260, `rgba(255,40,40,${0.5 * on})`); ctx.restore();
  tag(540, 780, on > 0.3 ? "🔴 Prendida" : "⚫ Apagada", 1, { size: 44, bg: "#fff" });
  tag(540, 1560, "✅ El pie en el ESTRIBO", ke, { size: 54, bg: "#2fbf71", col: "#fff" });
  tag(540, 1680, "🛑 Al freno solo cuando vas a frenar", kf, { size: 42, bg: "#ffd23f" });
};
SH.r68_cta = (t, lt, sc) => { // de nuevo desde atrás, al anochecer: rodando con la stop normal
  TOD = 0.75; const k = clamp(lt / 0.4);
  rearWorld(t); motoRear(540, 1760, 1.2, t, Math.sin(t * 0.8) * 0.04);
  ctx.save(); ctx.translate(540, 620); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -120, 880, 270, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -130, 880, 260, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 50px ${FONT}`; ctx.fillText("Mándaselo al que maneja", 0, -40); ctx.fillStyle = "#e53935"; ctx.font = `900 60px ${FONT}`; ctx.fillText("CON EL PIE EN EL FRENO", 0, 40); ctx.restore();
};
})();
