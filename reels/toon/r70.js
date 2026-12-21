// Reel 70 — "¿Le echas WD-40 a la cadena?" (S3 del BANCO-GUIONES). Sin muñeco de la serie, sin producto.
// Mundo propio: macro de la cadena sobre el banco del taller (no la moto entera como el Reel 29).
// Recurso central: la lata que limpia pero no se queda, la gota de lubricante que sí se agarra y la licuadora del día 3.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420";

function banco(t, tono = 0) { // pared de herramientas y banco de madera
  ctx.fillStyle = mixC("#3b4256", "#2a2f3d", tono); ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(255,255,255,0.05)"; ctx.lineWidth = 3; for (let x = 0; x < W; x += 54) for (let y = 0; y < 1200; y += 54) { ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.stroke(); } // tablero perforado
  ctx.fillStyle = "#8a5f3a"; ctx.fillRect(0, 1200, W, H - 1200); ctx.fillStyle = "#6e4a2c"; for (let y = 1240; y < H; y += 90) ctx.fillRect(0, y, W, 6); ctx.fillStyle = "#a8774c"; ctx.fillRect(0, 1200, W, 20);
}
// cadena en primer plano que corre de izquierda a derecha sobre un piñón. o: { brillo, sucio, lub, grasa, mov }
function cadena(y, s, t, o = {}) {
  const mov = (o.mov ?? 1) * t * 120, paso = 150 * s;
  ctx.save(); ctx.translate(0, y);
  // piñón a la izquierda
  ctx.save(); ctx.translate(120, 40 * s); ctx.rotate(mov / (260 * s)); circ(0, 0, 250 * s, OUT); circ(0, 0, 236 * s, "#9aa1ad"); for (let i = 0; i < 16; i++) { ctx.save(); ctx.rotate(i / 16 * Math.PI * 2); ctx.fillStyle = "#9aa1ad"; ctx.beginPath(); ctx.moveTo(-26 * s, -230 * s); ctx.lineTo(26 * s, -230 * s); ctx.lineTo(14 * s, -280 * s); ctx.lineTo(-14 * s, -280 * s); ctx.closePath(); ctx.fill(); ctx.restore(); }
  circ(0, 0, 120 * s, "#6b717c"); circ(0, 0, 50 * s, OUT); ctx.restore();
  const off = mov % paso;
  for (let i = -1; i < W / paso + 2; i++) { const x = i * paso - off + 40;
    // eslabón: placas exteriores alternando con interiores, y rodillos
    const ext = (Math.floor((i * paso - off + 40 + mov) / paso) % 2 + 2) % 2 === 0, colP = mixC(ext ? "#c9ced6" : "#a9b0bb", "#4a3b2c", (o.sucio || 0) * 0.75);
    ctx.fillStyle = OUT; rr(x - 10 * s, -62 * s, paso + 20 * s, 124 * s, 60 * s); ctx.fill(); ctx.fillStyle = colP; rr(x - 2 * s, -54 * s, paso + 4 * s, 108 * s, 54 * s); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.25)"; rr(x + 20 * s, -46 * s, paso - 40 * s, 16 * s, 8 * s); ctx.fill();
    circ(x, 0, 34 * s, OUT); circ(x, 0, 26 * s, mixC("#7a808b", "#3a2e22", o.sucio || 0)); circ(x, 0, 10 * s, OUT);
    if (o.lub > 0) { ctx.fillStyle = `rgba(214,150,40,${0.55 * o.lub})`; rr(x - 4 * s, -56 * s, paso + 8 * s, 112 * s, 56 * s); ctx.fill(); ctx.fillStyle = `rgba(255,240,200,${0.8 * o.lub})`; ctx.beginPath(); ctx.ellipse(x + paso * 0.5, -30 * s, 30 * s, 8 * s, 0, 0, Math.PI * 2); ctx.fill(); }
    if (o.grasa > 0) { ctx.fillStyle = `rgba(60,48,30,${o.grasa})`; ctx.beginPath(); ctx.ellipse(x + paso * 0.3, 40 * s, 30 * s, 16 * s, 0, 0, Math.PI * 2); ctx.fill(); }
    if (o.brillo > 0 && (i % 2 === 0)) { const k = (t * 1.6 + i * 0.37) % 1; ctx.save(); ctx.globalAlpha = o.brillo * Math.sin(k * Math.PI); ctx.translate(x + paso * 0.5, -40 * s); ctx.fillStyle = "#fff"; ctx.beginPath(); for (let j = 0; j < 8; j++) { const a = j / 8 * Math.PI * 2, r = j % 2 ? 6 : 26; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.fill(); ctx.restore(); }
    if (o.sucio > 0) { for (let j = 0; j < 3; j++) circ(x + rnd(i * 7 + j) * paso, (rnd(i * 3 + j) - 0.5) * 90 * s, 5 + rnd(i + j) * 6, `rgba(70,55,35,${0.8 * o.sucio})`); }
  }
  ctx.restore();
}
function lata(x, y, s, rot, spray, t) { // lata de aerosol azul y amarilla
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = OUT; rr(-90, -260, 180, 400, 40); ctx.fill(); ctx.fillStyle = "#2a5fb0"; rr(-80, -250, 160, 380, 34); ctx.fill();
  ctx.fillStyle = "#ffd23f"; rr(-80, -150, 160, 150, 10); ctx.fill(); ctx.fillStyle = "#c62828"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("WD-40", 0, -76);
  ctx.fillStyle = "rgba(255,255,255,0.25)"; rr(-60, -240, 26, 360, 12); ctx.fill();
  ctx.fillStyle = OUT; rr(-40, -320, 80, 70, 14); ctx.fill(); ctx.fillStyle = "#c9ced6"; rr(-32, -312, 64, 56, 10); ctx.fill(); ctx.fillStyle = "#c62828"; rr(30, -300, 70, 14, 6); ctx.fill(); // válvula y pitillo rojo
  if (spray > 0) for (let i = 0; i < 30; i++) { const k = (t * 3 + i / 30) % 1, a = (rnd(i) - 0.5) * 0.5; ctx.fillStyle = `rgba(200,225,255,${(1 - k) * 0.8 * spray})`; ctx.beginPath(); ctx.arc(100 + k * 420 * Math.cos(a), -293 + k * 420 * Math.sin(a), 6 + k * 16, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}
function frasco(x, y, s, rot, gotea, t) { // frasco de lubricante de cadena con boquilla
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = OUT; rr(-100, -230, 200, 320, 40); ctx.fill(); ctx.fillStyle = "#2fbf71"; rr(-90, -220, 180, 300, 34); ctx.fill(); ctx.fillStyle = "#fff"; rr(-70, -150, 140, 120, 10); ctx.fill();
  ctx.save(); ctx.translate(0, -90); if (Math.abs(rot) > Math.PI / 2) ctx.rotate(Math.PI); ctx.fillStyle = "#1e2230"; ctx.font = `900 28px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("LUBRICANTE", 0, -20); ctx.fillText("DE CADENA", 0, 18); ctx.restore();
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(-40, -230); ctx.lineTo(40, -230); ctx.lineTo(10, -340); ctx.lineTo(-10, -340); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#f2f2f2"; ctx.beginPath(); ctx.moveTo(-30, -232); ctx.lineTo(30, -232); ctx.lineTo(6, -334); ctx.lineTo(-6, -334); ctx.closePath(); ctx.fill();
  ctx.restore();
  if (gotea > 0) { const k = (t * 1.8) % 1; const tip = [x + Math.sin(rot) * 340 * s, y - Math.cos(rot) * 340 * s]; ctx.fillStyle = "#d6962a"; ctx.beginPath(); ctx.ellipse(tip[0], tip[1] + k * 180, 12, 18, 0, 0, Math.PI * 2); ctx.fill(); }
}
function licuadora(x, y, s, t, k) { if (k <= 0) return; ctx.save(); ctx.translate(x + Math.sin(t * 60) * 6, y); ctx.scale(s * backOut(k), s * backOut(k));
  ctx.fillStyle = OUT; rr(-120, 40, 240, 140, 24); ctx.fill(); ctx.fillStyle = "#e53935"; rr(-110, 50, 220, 120, 20); ctx.fill(); circ(0, 110, 26, "#fff");
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(-110, 44); ctx.lineTo(110, 44); ctx.lineTo(140, -260); ctx.lineTo(-140, -260); ctx.closePath(); ctx.fill(); ctx.fillStyle = "rgba(190,225,255,0.9)"; ctx.beginPath(); ctx.moveTo(-100, 36); ctx.lineTo(100, 36); ctx.lineTo(128, -250); ctx.lineTo(-128, -250); ctx.closePath(); ctx.fill();
  ctx.fillStyle = OUT; rr(-150, -290, 300, 40, 14); ctx.fill(); ctx.restore();
  for (let i = 0; i < 3; i++) { const r = 120 + ((t * 300 + i * 80) % 240); ctx.strokeStyle = `rgba(255,210,63,${1 - (r - 120) / 240})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y - 60, r, -0.6, 0.6); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y - 60, r, Math.PI - 0.6, Math.PI + 0.6); ctx.stroke(); }
}
function cartel(y, l1, l2, k, c2 = "#ffd23f") { if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 270, 40); ctx.fill(); ctx.fillStyle = "#1e2230"; rr(-440, -140, 880, 270, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff"; ctx.font = `900 58px ${FONT}`; ctx.fillText(l1, 0, -48); ctx.fillStyle = c2; ctx.font = `900 70px ${FONT}`; ctx.fillText(l2, 0, 46); ctx.restore(); }

SH.r70_gancho = (t, lt, sc) => { // la lata rociando la cadena; la grasa se escurre
  const kq = tk("quitando", sc, lt, -0.2, 0.5), z = lerp(1.2, 1.0, easeOut(clamp(lt / 1.3)));
  cam(z, 540, 1250, () => { banco(t); cadena(1250, 1, t, { grasa: 1 - kq, sucio: 0.2 });
    lata(260, 1000, 0.9, 0.5, clamp((lt - 0.3) / 0.2), t);
    if (kq > 0) for (let i = 0; i < 7; i++) { const k = ((t * 0.9 + i / 7) % 1); ctx.fillStyle = `rgba(60,48,30,${1 - k})`; ctx.beginPath(); ctx.ellipse(380 + i * 95, 1330 + k * 380, 10, 16 + k * 10, 0, 0, Math.PI * 2); ctx.fill(); } });
  cartel(480, "¿WD-40", "EN LA CADENA? 🔗", clamp(lt / 0.25));
  tag(540, 760, "🫗 Le QUITAS la grasa", kq, { size: 54, bg: "#e53935", col: "#fff" });
};
SH.r70_sirve = (t, lt, sc) => { // para qué sí sirve y para qué no: limpia y saca humedad, pero no se queda
  const kl = tk("limpiar", sc, lt, -0.2, 0.35), kh = tk("humedad…", sc, lt, -0.2, 0.35), kp = tk("pegado.", sc, lt, -0.3, 0.4);
  banco(t, 0.3); cam(1.15, 640, 1250, () => { cadena(1300, 1, t, { mov: 0.4, sucio: 0.15 * (1 - kl) }); lata(300, 1000, 0.75, 0.5, kl * (1 - kp), t); });
  if (kl <= 0) tag(540, 560, "🧴 El WD-40 sirve para…", clamp(lt / 0.3), { size: 50, bg: "#fff" });
  if (kp > 0) for (let i = 0; i < 8; i++) { const k = ((t * 1.2 + i / 8) % 1); ctx.fillStyle = `rgba(170,210,255,${0.9 * (1 - k)})`; ctx.beginPath(); ctx.ellipse(300 + i * 70, 1340 + k * 420, 12, 18, 0, 0, Math.PI * 2); ctx.fill(); }
  tag(540, 560, "✅ Limpia", kl, { size: 56, bg: "#2fbf71", col: "#fff" });
  tag(540, 680, "✅ Saca la humedad", kh, { size: 52, bg: "#2fbf71", col: "#fff" });
  tag(540, 820, "❌ NO se queda pegado", kp, { size: 54, bg: "#e53935", col: "#fff" });
};
SH.r70_lubricante = (t, lt, sc) => { // el lubricante de cadena gotea y se queda agarrado a los eslabones
  const kl = tk("lubricante", sc, lt, -0.2, 0.4), ka = tk("agarrado", sc, lt, -0.3, 0.8);
  banco(t); cam(lerp(1.0, 1.15, clamp(lt / 3)), 540, 1250, () => { cadena(1300, 0.9, t, { mov: 0.6, lub: ka }); frasco(640, 1000, 0.85, 2.6, kl, t); });
  tag(540, 560, "🧴 Lubricante DE CADENA", kl, { size: 54, bg: "#ffd23f" });
  tag(540, 680, "🔗 Se queda agarrado", ka, { size: 52, bg: "#2fbf71", col: "#fff" });
};
SH.r70_giro = (t, lt, sc) => { // la trampa: brillante el día 1… y el día 3 suena como licuadora
  const kb = tk("brillante", sc, lt, -0.2, 0.4), kd = tk("después", sc, lt, -0.2, 0.3), kli = tk("licuadora.", sc, lt, -0.3, 0.4);
  banco(t, kd);
  if (kd <= 0) { cadena(1250, 1, t, { brillo: kb, mov: 0.8 }); cartel(480, "Y ahí está", "LA TRAMPA 🪤", clamp(lt / 0.3), "#ff6b6b"); tag(540, 760, "✨ Día 1: brillante", kb, { size: 56, bg: "#fff" }); return; }
  ctx.save(); ctx.translate(Math.sin(t * 50) * 4 * kli, 0); cadena(1250, 1, t, { sucio: 0.9, mov: 1 }); ctx.restore();
  tag(540, 560, "📅 Dos días después…", clamp((lt - tt("después", sc)) / 0.3), { size: 52, bg: "#fff" });
  licuadora(780, 900, 0.8, t, kli); tag(330, 900, "🔊 RRRRRR", kli, { size: 60, bg: "#ffd23f" });
};
SH.r70_truco = (t, lt, sc) => { // paso 1: limpia con la lata (si quieres). paso 2: lubricante de cadena
  const k1 = tk("límpiala", sc, lt, -0.3, 0.4), k2 = tk("después", sc, lt, -0.3, 0.4);
  banco(t); cadena(1400, 0.85, t, { lub: k2, mov: 0.5, brillo: k2 * 0.6 });
  lata(250, 1080, 0.8, 0.4, k1 * (1 - k2), t); frasco(840, 1060, 0.8, 2.7, k2, t);
  tag(540, 560, "💡 El truco", clamp(lt / 0.3), { size: 54, bg: "#ffd23f" });
  tag(290, 720, "1️⃣ Limpia", k1, { size: 50, bg: "#fff" }); tag(790, 720, "2️⃣ Lubrica", k2, { size: 50, bg: "#2fbf71", col: "#fff" });
};
SH.r70_cta = (t, lt, sc) => {
  const k = clamp(lt / 0.4); banco(t, 0.2); cadena(1450, 0.8, t, { lub: 1, brillo: 0.6 }); lata(860, 1090, 0.5, -0.25, 0, t);
  ctx.save(); ctx.translate(540, 700); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -130, 880, 270, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -140, 880, 270, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 50px ${FONT}`; ctx.fillText("Mándaselo al que cree que", 0, -44); ctx.fillStyle = "#e53935"; ctx.font = `900 58px ${FONT}`; ctx.fillText("EL WD-40 SIRVE PA' TODO", 0, 40); ctx.restore();
};
})();
