// Serie · DON RIGO · Cap. 2 — "Calentando la moto como un tamal". Mundo: calle frente al taller, de madrugada (frío, vaho).
// Recurso central: el humo del exhosto que sube como olla de tamales + Don Rigo que muestra el impermeable real en el celular.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420";
window.CEL_RIGO = { x: 300, y: 470, w: 480, h: 854 }; // pantalla del celular (el clip real se monta en post aquí)

function madrugada(t) { // cielo de 5 a. m., calle y fachada del taller
  const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, "#1f2a4a"); g.addColorStop(0.6, "#5a5a86"); g.addColorStop(1, "#e3a07a"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1300);
  for (let i = 0; i < 14; i++) { ctx.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.sin(t * 2 + i)})`; circ(rnd(i + 3) * W, rnd(i + 9) * 420 + 60, 3, ctx.fillStyle); }
  // fachada del taller
  ctx.fillStyle = "#c9b48e"; ctx.fillRect(0, 760, W, 640); ctx.fillStyle = "#3a3f4b"; ctx.fillRect(80, 930, 600, 470); // portón
  ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 6; for (let y = 950; y < 1400; y += 34) { ctx.beginPath(); ctx.moveTo(80, y); ctx.lineTo(680, y); ctx.stroke(); }
  ctx.fillStyle = "#ffcf5a"; rr(120, 800, 520, 96, 18); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `900 54px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("TALLER DON RIGO", 380, 850);
  ctx.fillStyle = "#ffe8a8"; rr(760, 900, 220, 200, 14); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.stroke(); // ventana con luz
  // andén y calle
  ctx.fillStyle = "#9b9b9b"; ctx.fillRect(0, 1400, W, 110); ctx.fillStyle = "#3b404b"; ctx.fillRect(0, 1510, W, H - 1510);
  for (let i = 0; i < 5; i++) { ctx.fillStyle = "#f2c230"; rr(i * 260 - 40, 1760, 130, 16, 8); ctx.fill(); }
  ctx.fillStyle = "rgba(190,200,230,0.18)"; ctx.fillRect(0, 0, W, H); // neblina fría
}
function humo(x, y, t, k = 1, s = 1) { // bocanadas del exhosto que suben y crecen
  for (let i = 0; i < 9; i++) { const p = (t * 0.55 + i / 9) % 1, r = (20 + p * 110) * s;
    ctx.fillStyle = `rgba(235,238,245,${(1 - p) * 0.75 * k})`; ctx.beginPath(); ctx.arc(x - p * 120 * s + Math.sin(t * 2 + i) * 20 * s, y - p * 520 * s, r, 0, Math.PI * 2); ctx.fill(); }
}
function tinto(hR, t, s = 1) { // pocillo de tinto con vapor en la mano
  if (!hR) return; ctx.save(); ctx.translate(hR[0], hR[1] - 10 * s); ctx.scale(s, s);
  ctx.fillStyle = OUT; rr(-42, -56, 84, 80, 14); ctx.fill(); ctx.fillStyle = "#f4f1ea"; rr(-36, -50, 72, 68, 10); ctx.fill(); ctx.fillStyle = "#6b3f1f"; rr(-32, -50, 64, 12, 5); ctx.fill();
  ctx.strokeStyle = OUT; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(46, -18, 18, -1.3, 1.3); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 7; ctx.lineCap = "round"; for (let i = 0; i < 3; i++) { ctx.beginPath(); const x0 = -18 + i * 18; ctx.moveTo(x0, -64); ctx.bezierCurveTo(x0 + 14 * Math.sin(t * 3 + i), -100, x0 - 14, -120, x0 + 6 * Math.sin(t * 4 + i), -150); ctx.stroke(); }
  ctx.restore();
}
function reloj(x, y, min, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(backOut(k), backOut(k)); ctx.rotate(-0.08);
  circ(0, 0, 104, OUT); circ(0, 0, 92, "#fff"); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(0, 0, 70, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (min / 60)); ctx.stroke();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 50px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(Math.round(min) + "'", 0, 4); ctx.restore(); }
function parceConMoto(t, o = {}) { motoSide(690, 1640, 0.82, t, { noRider: true }); humo(410, 1560, t, o.humo === undefined ? 1 : o.humo, 1);
  parcePro(o.x || 820, 1880, 0.6, t, Object.assign({ armR: "sostiene", cubo: false, objeto: (hL, hR) => tinto(hR, t, 0.9) }, o.p || {})); }
function badge(k) { capitulo("DON RIGO", 2, "La moto no es un tamal", k); }

SH.r2_gancho = (t, lt, sc) => { // Don Rigo sale del taller echando humo; el Parce con el tinto y la moto echando humo como olla
  const kt = tk("tamal!", sc, lt, -0.15, 0.35), z = lerp(1.1, 1.0, easeOut(clamp(lt / 1.5)));
  cam(z, 540, 1300, () => { madrugada(t); motoSide(640, 1720, 1.0, t, { noRider: true }); humo(300, 1620, t, 1, 1.3);
    parcePro(930, 1900, 0.56, t, { mood: "feliz", look: [-0.4, 0], armR: "sostiene", cubo: false, objeto: (hL, hR) => tinto(hR, t, 0.95) });
    rigoPro(190, 1930, 0.66, t, { mood: "bravo", armL: "regana", armR: "jarra", look: [0.7, 0] }); });
  ctx.save(); ctx.translate(540, 520); ctx.rotate(-0.03); ctx.fillStyle = "#1e2230"; rr(-440, -140, 880, 280, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 64px ${FONT}`; ctx.fillText("¡10 MINUTOS calentando", 0, -46); ctx.fillStyle = "#ffd23f"; ctx.font = `900 72px ${FONT}`; ctx.fillText("LA MOTO! 😤", 0, 50); ctx.restore();
  reloj(900, 880, 10 * clamp(lt / 3), clamp(lt / 0.3));
  tag(560, 1240, "🫔 ¿Como un tamal?", kt, { size: 50, bg: "#ffd23f" });
  badge(tk("moto", sc, lt, 0.3, 0.5) * (1 - tk("tamal!", sc, lt, 0.5, 0.3)));
};
SH.r2_tinto = (t, lt, sc) => { // primer plano del Parce con el tinto, muy tranquilo
  const z = lerp(1.6, 1.75, clamp(lt / 3));
  cam(z, 760, 1350, () => { madrugada(t); parceConMoto(t, { x: 860, p: { mood: "guino", look: [-0.5, 0] } }); });
  tag(540, 640, "☕ “Hay que calentarla bien”", tk("calentarla", sc, lt, -0.2, 0.35), { size: 50, bg: "#fff" });
};
SH.r2_gasolina = (t, lt, sc) => { // Don Rigo regaña; el tanque se vacía y salen los datos (inyección: 30 s a 1 min)
  const kg = tk("gasolina,", sc, lt, -0.15, 0.4), ki = tk("inyección", sc, lt, -0.2, 0.4), kd = tk("treinta", sc, lt, -0.1, 0.4);
  madrugada(t); ctx.fillStyle = "rgba(20,24,36,0.45)"; ctx.fillRect(0, 0, W, H);
  rigoPro(780, 1960, 0.8, t, { mood: "bravo", armL: "regana", armR: ki > 0 ? "senala" : "jarra", look: [-0.6, 0] });
  // medidor de gasolina que baja
  if (kg > 0) { ctx.save(); ctx.translate(330, 980); ctx.scale(backOut(kg), backOut(kg)); circ(0, 0, 190, OUT); circ(0, 0, 176, "#fff");
    ctx.lineWidth = 26; [["#e53935", Math.PI, Math.PI * 1.3], ["#ffd23f", Math.PI * 1.3, Math.PI * 1.6], ["#2fbf71", Math.PI * 1.6, Math.PI * 2]].forEach(([c, a, b]) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(0, 0, 140, a, b); ctx.stroke(); });
    const a = Math.PI * (1.9 - 0.8 * clamp((lt - tt("gasolina,", sc)) / 3)); ctx.strokeStyle = OUT; ctx.lineWidth = 14; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 130, Math.sin(a) * 130); ctx.stroke(); circ(0, 0, 20, OUT);
    ctx.font = `900 56px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("⛽", 0, 80); ctx.restore(); }
  tag(330, 720, "💸 Botando gasolina", kg, { size: 48, bg: "#e53935", col: "#fff" });
  if (ki > 0) { ctx.save(); ctx.translate(380, 1400); ctx.rotate(-0.03); ctx.scale(backOut(ki), backOut(ki)); ctx.fillStyle = "#1e2230"; rr(-300, -110, 600, 220, 34); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "#fff"; ctx.font = `800 44px ${FONT}`; ctx.fillText("Moto de inyección:", 0, -44); ctx.fillStyle = "#3ee07a"; ctx.font = `900 62px ${FONT}`; ctx.fillText(kd > 0 ? "30 s a 1 min ✅" : "…", 0, 36); ctx.restore(); }
};
SH.r2_andando = (t, lt, sc) => { // se calienta mejor andando suave que quieto: dos motos, una quieta echando humo y otra rodando suave
  const ka = tk("andando", sc, lt, -0.2, 0.5), kq = tk("quieto.", sc, lt, -0.2, 0.4);
  TOD = 0.15; sideWorld(t); ctx.fillStyle = "rgba(40,40,80,0.25)"; ctx.fillRect(0, 0, W, H);
  const xm = lerp(420, 640, ka); motoSide(xm, 1560, 0.95, t, { noRider: true }); jineteParce(xm, 1560, 0.95, t, { mood: "feliz", impermeable: true }); speedLines(t, 0.3 * ka);
  tag(540, 700, "✅ Andando SUAVECITO", ka, { size: 56, bg: "#2fbf71", col: "#fff" });
  tag(540, 1680, "❌ Quieto 10 minutos", kq, { size: 50, bg: "#e53935", col: "#fff" });
};
SH.r2_frio = (t, lt, sc) => { // el Parce tiritando con el vaho: "¿Y el frío qué, pues?"
  cam(1.5, 760, 1360, () => { madrugada(t); parceConMoto(t, { x: 860, humo: 0.5, p: { mood: "frio", look: [-0.5, -0.2] } }); });
  for (let i = 0; i < 4; i++) { const p = (t * 0.9 + i / 4) % 1; ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - p)})`; ctx.beginPath(); ctx.arc(600 - p * 160, 1000 - p * 80, 30 + p * 60, 0, Math.PI * 2); ctx.fill(); }
  tag(540, 640, "🥶 ¿Y el frío qué, pues?", clamp(lt / 0.3), { size: 56, bg: "#5fb4ff", col: "#fff" });
};
SH.r2_cel = (t, lt, sc) => { // Don Rigo saca el celular y le muestra el impermeable real (el clip va dentro de la pantalla)
  const kc = tk("impermeable", sc, lt, -0.45, 0.4), kv = tk("viento", sc, lt, -0.2, 0.35), kr = clamp(lt / 0.5);
  madrugada(t); ctx.fillStyle = "rgba(20,24,36,0.4)"; ctx.fillRect(0, 0, W, H);
  if (kc <= 0) { rigoPro(540, 1960, 0.86, t, { mood: "serio", armL: "senala", look: [0, 0] }); tag(540, 640, "🧠 El frío se lo quita USTED", kr, { size: 52, bg: "#ffd23f" }); return; }
  // el celular sube desde abajo, sostenido por la mano de Don Rigo
  const e = easeOut(kc), P = CEL_RIGO, oy = (1 - e) * 1200;
  ctx.save(); ctx.translate(0, oy);
  ctx.fillStyle = "rgba(0,0,0,0.35)"; rr(P.x - 26, P.y - 50, P.w + 60, P.h + 120, 60); ctx.fill();
  ctx.fillStyle = OUT; rr(P.x - 34, P.y - 64, P.w + 68, P.h + 128, 64); ctx.fill(); ctx.fillStyle = "#2b2f38"; rr(P.x - 26, P.y - 56, P.w + 52, P.h + 112, 58); ctx.fill();
  ctx.fillStyle = "#0e1118"; ctx.fillRect(P.x, P.y, P.w, P.h); ctx.fillStyle = "#11141b"; rr(P.x + P.w / 2 - 60, P.y - 40, 120, 22, 11); ctx.fill(); // cámara
  // mano de Don Rigo (piel clara, dedos sobre el borde)
  ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(P.x + P.w + 30, P.y + P.h * 0.72, 92, 150, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#e9b48c"; ctx.beginPath(); ctx.ellipse(P.x + P.w + 30, P.y + P.h * 0.72, 82, 140, -0.2, 0, Math.PI * 2); ctx.fill();
  { const hx = P.x + P.w + 30, hy = P.y + P.h * 0.72; ctx.fillStyle = OUT; rr(hx - 92, hy + 70, 200, 900, 40); ctx.fill(); ctx.fillStyle = "#2f5fb0"; rr(hx - 84, hy + 78, 184, 900, 34); ctx.fill(); ctx.fillStyle = "#e9b48c"; ctx.beginPath(); ctx.ellipse(hx, hy, 82, 140, -0.2, 0, Math.PI * 2); ctx.fill(); } // manga del overol pegada a la mano
  [0, 1, 2].forEach((i) => { ctx.fillStyle = OUT; rr(P.x + P.w - 30, P.y + P.h * 0.5 + i * 78, 90, 58, 28); ctx.fill(); ctx.fillStyle = "#e9b48c"; rr(P.x + P.w - 24, P.y + P.h * 0.5 + i * 78 + 6, 80, 46, 23); ctx.fill(); });
  ctx.restore();
  tag(P.x + P.w / 2, P.y - 110 + oy, "• REAL · BikerPro", kc, { size: 42, bg: "#e53935", col: "#fff" });
  tag(P.x + P.w / 2, P.y + P.h + 120 + oy, "🌬️ Corta el viento", kv, { size: 50, bg: "#ffd23f" });
};
SH.r2_cta = (t, lt, sc) => { // cierre: el Parce ya con impermeable, se va rodando suave; Don Rigo satisfecho
  const k = clamp(lt / 0.4);
  madrugada(t); motoSide(700, 1640, 0.82, t, { noRider: true }); jineteParce(700, 1640, 0.82, t, { mood: "feliz", impermeable: true });
  rigoPro(230, 1920, 0.7, t, { mood: "feliz", armR: "pulgar", look: [0.6, 0] });
  ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.03); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -120, 880, 270, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-440, -130, 880, 260, 40); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 48px ${FONT}`; ctx.fillText("Mándeselo al que se toma el", 0, -50); ctx.fillStyle = "#e53935"; ctx.font = `900 64px ${FONT}`; ctx.fillText("TINTO ☕ mientras", 0, 20); ctx.fillStyle = "#1e2230"; ctx.font = `900 44px ${FONT}`; ctx.fillText("la moto se calienta", 0, 80); ctx.restore();
};
})();
