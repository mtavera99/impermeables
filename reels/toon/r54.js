// Reel 54 — ¿Por qué las motos no pagan peaje? Mundo: plaza de peaje de frente → pergamino de la ley → balanza tractomula vs moto → carril de motos → votación en pantalla.
// Recurso central: la talanquera que baja para los carros y sube para la moto; las monedas que vuelan.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
function coin(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s * Math.abs(Math.cos(t * 6)) + 0.1, s); circ(0, 0, 34, "#f2b51f"); circ(0, 0, 25, "#ffd23f"); ctx.fillStyle = "#c98a0a"; ctx.font = `900 34px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("$", 0, 2); ctx.restore(); }
function carSide(x, gy, s, col, t) { ctx.save(); ctx.translate(x, gy); ctx.scale(s, s); ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(0, 4, 260, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = col; rr(-250, -170, 500, 120, 40); ctx.fill(); ctx.beginPath(); ctx.moveTo(-150, -170); ctx.lineTo(-90, -270); ctx.lineTo(110, -270); ctx.lineTo(190, -170); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#bfe3ff"; ctx.beginPath(); ctx.moveTo(-120, -175); ctx.lineTo(-78, -250); ctx.lineTo(0, -250); ctx.lineTo(0, -175); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(20, -175); ctx.lineTo(20, -250); ctx.lineTo(100, -250); ctx.lineTo(160, -175); ctx.closePath(); ctx.fill();
  wheel(-150, -50, 60, -t * 4); wheel(160, -50, 60, -t * 4); ctx.restore(); }
function truckSide(x, gy, s, t) { ctx.save(); ctx.translate(x, gy); ctx.scale(s, s); ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.ellipse(0, 4, 520, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#e9edf3"; rr(-520, -420, 720, 330, 16); ctx.fill(); ctx.fillStyle = "#c9ced6"; for (let i = 0; i < 6; i++) ctx.fillRect(-500 + i * 120, -400, 8, 290);
  ctx.fillStyle = "#3d6fb6"; rr(220, -360, 260, 270, 30); ctx.fill(); ctx.fillStyle = "#bfe3ff"; rr(330, -330, 120, 110, 16); ctx.fill(); ctx.fillStyle = "#2b2f38"; rr(-520, -100, 1000, 30, 10); ctx.fill();
  [-420, -300, 80, 380].forEach((wx) => wheel(wx, -60, 62, -t * 3)); ctx.restore(); }
function bikeIcon(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = "#1e2230"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(-60, 30, 40, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.arc(60, 30, 40, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-60, 30); ctx.lineTo(-10, -30); ctx.lineTo(40, -30); ctx.lineTo(60, 30); ctx.moveTo(-10, -30); ctx.lineTo(0, 30); ctx.lineTo(40, -30); ctx.stroke(); ctx.restore(); }

// ── 1. Plaza de peaje: los carros pagan, la moto pasa ──
function plaza(t, lt, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, "#5aa9e6"); g.addColorStop(1, "#cfeaff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  mountains(1100, 0, [[380, "#9fb7c9", 0.1, 2], [240, "#7aa37c", 0.25, 5]]); ctx.fillStyle = "#6db35a"; ctx.fillRect(0, 1100, W, 160); ctx.fillStyle = "#4a4f5a"; ctx.fillRect(0, 1260, W, H - 1260);
  // techo del peaje
  ctx.fillStyle = "#e53935"; rr(-40, 520, W + 80, 120, 10); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 70px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("PEAJE", 540, 582);
  [120, 470, 820].forEach((x) => { ctx.fillStyle = "#d9dde4"; ctx.fillRect(x - 14, 640, 28, 640); });
  ctx.fillStyle = "#f2f2f2"; rr(380, 900, 180, 380, 20); ctx.fill(); ctx.fillStyle = "#bfe3ff"; rr(400, 930, 140, 110, 12); ctx.fill(); // caseta
  // carril de motos a la derecha
  ctx.fillStyle = "#2fbf71"; rr(760, 700, 240, 90, 20); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 42px ${FONT}`; ctx.fillText("MOTOS", 880, 746);
}
SH.peaje = (t, lt, sc) => {
  plaza(t, lt); const cx = lerp(-200, 260, easeOut(clamp(lt / 1.0))); carSide(cx, 1560, 0.8, "#ffd23f", t * (lt < 1 ? 1 : 0));
  const bar = lt < 1.6 ? 0 : easeInOut(clamp((lt - 1.6) / 0.5)); ctx.save(); ctx.translate(560, 1300); ctx.rotate(-bar * 1.3); ctx.fillStyle = "#fff"; rr(0, -16, 380, 32, 16); ctx.fill(); for (let i = 0; i < 5; i++) { ctx.fillStyle = "#e53935"; ctx.fillRect(30 + i * 75, -16, 36, 32); } ctx.restore(); circ(560, 1300, 26, "#2b2f38");
  for (let i = 0; i < 6; i++) { const u = ((lt * 1.3 + i / 6) % 1); if (lt > 0.6) coin(lerp(cx + 100, 470, u), 1350 - Math.sin(u * Math.PI) * 260, 0.9, t + i); }
  const mx = lerp(-400, 1300, clamp((lt - 0.2) / 2.6)); motoSide(mx, 1760, 0.6, t); // la moto pasa por delante, sin detenerse
  const kq = tk("peaje?", sc, lt, -0.2, 0.35); tag(820, 420, "Moto: $0", kq, { size: 60, bg: "#2fbf71", col: "#fff" });
};
// ── 2. La ley: pergamino que se desenrolla ──
SH.ley = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2b3554"); g.addColorStop(1, "#141a2e"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const ku = easeOut(tk("Ley", sc, lt, -0.4, 0.9)), h = lerp(60, 1100, ku); ctx.save(); ctx.translate(540, 450); ctx.fillStyle = "#f3e6c4"; rr(-380, 0, 760, h, 10); ctx.fill(); ctx.fillStyle = "#d9c490"; rr(-410, -30, 820, 60, 30); ctx.fill(); rr(-410, h - 30, 820, 60, 30); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(-380, 30, 760, h - 60); ctx.clip(); ctx.fillStyle = "#3b2a1a"; ctx.textAlign = "center"; ctx.font = `900 64px Georgia, serif`; ctx.fillText("LEY 787", 0, 120); ctx.font = `italic 700 40px Georgia, serif`; ctx.fillText("de 2002", 0, 180);
  ctx.font = `700 34px ${FONT}`; ctx.fillText("El peaje lo pagan todos los vehículos…", 0, 270);
  const kv = tk("vehiculos,", sc, lt, -0.3, 0.4); [["🚗", -240], ["🚌", -80], ["🚚", 80], ["🚙", 240]].forEach(([e, x], i) => { const k = clamp(kv - i * 0.15); if (k <= 0) return; ctx.save(); ctx.translate(x, 400); ctx.scale(backOut(k), backOut(k)); ctx.font = `80px ${FONT}`; ctx.fillText(e, 0, 0); coin(50, -50, 0.6, t + i); ctx.restore(); });
  ctx.fillStyle = "#3b2a1a"; ctx.font = `900 46px ${FONT}`; ctx.fillText("…MENOS:", 0, 560);
  const km = tk("motos", sc, lt, -0.2, 0.4), kb = tk("bicicletas,", sc, lt, -0.2, 0.4);
  if (km > 0) { ctx.save(); ctx.translate(-160, 720); ctx.scale(backOut(km), backOut(km)); motoSide(0, 90, 0.38, t, { noRider: true }); ctx.restore(); }
  if (kb > 0) { ctx.save(); ctx.translate(170, 740); ctx.scale(backOut(kb), backOut(kb)); bikeIcon(0, 0, 1); ctx.restore(); }
  const ke = tk("otros.", sc, lt, -0.3, 0.5); if (ke > 0) { ctx.save(); ctx.translate(0, 900); ctx.rotate(-0.12); const s = lerp(2.2, 1, easeOut(ke)); ctx.scale(s, s); ctx.globalAlpha = clamp(ke * 2); ctx.strokeStyle = "#2fbf71"; ctx.lineWidth = 12; rr(-220, -55, 440, 110, 14); ctx.stroke(); ctx.fillStyle = "#2fbf71"; ctx.font = `900 70px ${FONT}`; ctx.fillText("EXENTAS", 0, 25); ctx.restore(); }
  ctx.restore(); ctx.restore();
};
// ── 3. Balanza: la tractomula hunde la vía, la moto ni la toca ──
SH.balanza = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#fff1d6"); g.addColorStop(1, "#ffd49a"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const kt = tk("tractomula", sc, lt, -0.3, 0.6), tilt = lerp(-0.08, 0.32, easeOut(kt)) + (kt > 0 ? Math.sin(clamp((lt - tt("tractomula", sc, 0)) * 6) * Math.PI) * 0.05 * (1 - clamp(lt - tt("tractomula", sc, 0))) : 0);
  ctx.save(); ctx.translate(540, 1250); ctx.fillStyle = "#6b4a33"; ctx.beginPath(); ctx.moveTo(-90, 420); ctx.lineTo(90, 420); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.rotate(tilt); ctx.fillStyle = "#4a4f5a"; rr(-520, -30, 1040, 60, 20); ctx.fill(); ctx.fillStyle = "#f2c230"; for (let i = 0; i < 6; i++) rr(-480 + i * 170, -6, 90, 12, 6), ctx.fill();
  ctx.save(); ctx.translate(-300, -30); motoSide(0, 0, 0.5, t, { noRider: true }); ctx.restore();
  if (kt > 0) { ctx.save(); ctx.translate(330, -30 - (1 - easeIn(clamp(kt))) * 900); truckSide(0, 0, 0.42, t); ctx.restore(); }
  ctx.restore();
  // grietas en la vía bajo la tractomula
  const kg = tk("cientos", sc, lt, -0.3, 0.6); if (kg > 0) { ctx.save(); ctx.strokeStyle = "#1e2230"; ctx.lineWidth = 6; ctx.translate(860, 1420); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(0, 0); let x = 0, y = 0; for (let j = 0; j < 4; j++) { x += (rnd(i * 9 + j) - 0.5) * 80 * kg; y += 30 * kg; ctx.lineTo(x, y); } ctx.stroke(); } ctx.restore(); }
  tag(230, 760, "🪶 Moto: poquito peso", tk("poquito", sc, lt, -0.1, 0.35), { size: 40, bg: "#fff" }); tag(760, 600, "Tractomula cargada", kt, { size: 40, bg: "#3d6fb6", col: "#fff" });
  const kx = tk("cientos", sc, lt, -0.1, 0.35); if (kx > 0) { ctx.save(); ctx.translate(760, 760); ctx.scale(backOut(kx), backOut(kx)); circ(0, 0, 120, "#e53935"); ctx.fillStyle = "#fff"; ctx.font = `900 56px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("×100s", 0, 4); ctx.restore(); }
  tag(540, 1780, "Casi no desgasta la vía", tk("desgasta", sc, lt, -0.1, 0.35) * (1 - kt), { size: 44, bg: "#2fbf71", col: "#fff" });
};
// ── 4. El carril aparte para motos ──
SH.carril = (t, lt, sc) => {
  plaza(t, lt); for (let i = 0; i < 4; i++) { const y = 1340 + i * 140, x = ((i * 260 + lt * 400) % 1300) - 100; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 70, y + 30); ctx.lineTo(x, y + 60); ctx.closePath(); ctx.fill(); }
  carSide(250, 1560, 0.8, "#3d6fb6", 0); ctx.save(); ctx.translate(560, 1300); ctx.fillStyle = "#fff"; rr(0, -16, 380, 32, 16); ctx.fill(); ctx.restore();
  const mx = lerp(-300, 1350, clamp(lt / 1.8)); motoSide(mx, 1800, 0.6, t); glow(880, 745, 220, "rgba(47,191,113,0.6)", 0.6 + 0.4 * Math.sin(t * 6));
  tag(540, 420, "Carril exclusivo ✓", tk("carril", sc, lt, -0.1, 0.35), { size: 54, bg: "#2fbf71", col: "#fff" });
};
// ── 5. Alguien propone cobrar… y la ley sigue igual ──
SH.propuesta = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#3a4566"); g.addColorStop(1, "#1a2036"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const kp = easeOut(tk("propone", sc, lt, -0.3, 0.5)), crum = easeInOut(tk("igual.", sc, lt, -0.6, 0.6));
  ctx.save(); ctx.translate(540, 1000); ctx.rotate(lerp(0.4, -0.05, kp) + crum * 2); const s = lerp(0.2, 1, kp) * (1 - crum * 0.7); ctx.scale(s, s); ctx.fillStyle = "#fff"; rr(-330, -420, 660, 840, 16); ctx.fill();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 50px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("PROYECTO", 0, -320); ctx.font = `800 40px ${FONT}`; ctx.fillStyle = "#e53935"; ctx.fillText("¿Cobrar peaje a motos?", 0, -240);
  ctx.fillStyle = "#c9ced6"; for (let i = 0; i < 9; i++) ctx.fillRect(-260, -170 + i * 60, 520 - (i % 3) * 80, 18); ctx.restore();
  const ks = tk("sigue", sc, lt, -0.1, 0.5); if (ks > 0) { ctx.save(); ctx.translate(540, 720); ctx.rotate(-0.1); const s2 = lerp(2.2, 1, easeOut(ks)); ctx.scale(s2, s2); ctx.globalAlpha = clamp(ks * 2); ctx.fillStyle = "rgba(255,255,255,0.95)"; rr(-330, -80, 660, 160, 18); ctx.fill(); ctx.strokeStyle = "#2fbf71"; ctx.lineWidth = 12; rr(-310, -62, 620, 124, 12); ctx.stroke();
    ctx.fillStyle = "#2fbf71"; ctx.font = `900 60px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("LA LEY SIGUE IGUAL", 0, 4); ctx.restore(); }
};
// ── 6. Votación: ¿deberían seguir sin pagar? ──
SH.votacion = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#ff8a1f"); g.addColorStop(1, "#e53935"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 10; i++) coin(rnd(i) * W, ((rnd(i + 4) * H + t * 120) % (H + 100)) - 50, 0.7, t + i);
  const kc = easeOut(clamp(lt / 0.5)); ctx.save(); ctx.translate(540, lerp(1500, 1050, kc)); ctx.globalAlpha = kc; ctx.fillStyle = "#fff"; rr(-420, -420, 840, 840, 50); ctx.fill();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 50px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("¿Las motos deberían", 0, -320); ctx.fillText("seguir sin pagar peaje?", 0, -255);
  const vote = clamp((lt - tt("pagar?", sc, -0.2)) / 1.2), pA = 100 * easeOut(vote);
  [["👍 Sí, que siga así", pA, "#2fbf71", -110], ["👎 No, que paguen", 0, "#e53935", 60]].forEach(([txt, p, col, y]) => { ctx.fillStyle = "#eef0f4"; rr(-360, y, 720, 120, 24); ctx.fill(); ctx.fillStyle = col; rr(-360, y, 720 * p / 100, 120, 24); ctx.fill();
    ctx.fillStyle = "#1e2230"; ctx.font = `800 40px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(txt, -330, y + 60); if (p > 99) { ctx.textAlign = "right"; ctx.fillText("✓", 330, y + 60); } });
  ctx.fillStyle = "#6b7280"; ctx.font = `700 32px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("¿Tú cuál eliges? Comenta 👍 o 👎", 0, 300); ctx.restore();
  // dedo/cursor que vota
  const kv = clamp((lt - tt("pagar?", sc, -0.6)) / 0.5); if (kv > 0 && kv < 1.5) { ctx.save(); ctx.translate(lerp(900, 560, easeOut(kv)), lerp(1500, 1050, easeOut(kv))); ctx.font = `100px ${FONT}`; ctx.fillText("👆", 0, 0); ctx.restore(); }
  tag(540, 1680, "Te leo 👇", tk("leo.", sc, lt, -0.2, 0.35), { size: 60, bg: "#fff" });
};
})();
