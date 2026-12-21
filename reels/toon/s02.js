// Serie · DON RIGO · Cap. 1 — "Cómo lo roban en el taller" (con El Parce de cliente).
// Mundo: el taller de Don Rigo (pared de herramientas, llantas, banco) y flashbacks en un taller "chimbo" en tono sepia.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420";
function ln(pts, w, col) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }

function taller(t, o = {}) { // taller de Don Rigo
  const sep = o.sepia || 0, c = (a) => mixC(a, "#8a6a44", sep * 0.7);
  ctx.fillStyle = c("#e7d9b8"); ctx.fillRect(0, 0, W, H); ctx.fillStyle = c("#d6c49c"); for (let i = 0; i < 9; i++) ctx.fillRect(0, 120 + i * 150, W, 6); // pared
  ctx.fillStyle = c("#7a5a3a"); rr(60, 300, 960, 520, 18); ctx.fill(); ctx.fillStyle = c("#946e48"); rr(76, 316, 928, 488, 12); ctx.fill(); // tablero de herramientas
  for (let i = 0; i < 18; i++) { const x = 120 + (i % 9) * 100, y = 380 + Math.floor(i / 9) * 220; circ(x, y - 30, 7, c("#5a4026")); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 0.8 + i) * 0.03);
    const tipo = i % 3; ctx.fillStyle = OUT; if (tipo === 0) { rr(-10, -24, 20, 150, 8); ctx.fill(); ctx.beginPath(); ctx.arc(0, -24, 26, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = c("#c9ced6"); rr(-6, -20, 12, 142, 6); ctx.fill(); }
    else if (tipo === 1) { rr(-12, -24, 24, 70, 10); ctx.fill(); ctx.fillStyle = c(["#e53935", "#ffd23f", "#2f7fd6"][i % 3]); rr(-8, -20, 16, 62, 8); ctx.fill(); ctx.fillStyle = c("#c9ced6"); rr(-4, 42, 8, 80, 4); ctx.fill(); }
    else { ctx.fillStyle = OUT; rr(-34, -24, 68, 46, 10); ctx.fill(); ctx.fillStyle = c("#e53935"); rr(-30, -20, 60, 38, 8); ctx.fill(); ctx.fillStyle = OUT; rr(-8, 18, 16, 100, 6); ctx.fill(); }
    ctx.restore(); }
  ctx.fillStyle = OUT; rr(314, 854, 452, 102, 20); ctx.fill(); ctx.fillStyle = c(o.letrero && o.letrero !== "TALLER DON RIGO" ? "#e53935" : "#ffd23f"); rr(322, 862, 436, 86, 16); ctx.fill(); ctx.fillStyle = o.letrero && o.letrero !== "TALLER DON RIGO" ? "#fff" : OUT; ctx.font = `900 50px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(o.letrero || "TALLER DON RIGO", 540, 906);
  [[150, 1290], [930, 1330]].forEach(([x, y]) => { circ(x, y, 150, OUT); circ(x, y, 138, c("#23262d")); circ(x, y, 70, c("#8f96a3")); circ(x, y, 40, c("#23262d")); }); // llantas
  ctx.fillStyle = c("#9aa0a8"); ctx.fillRect(0, 1460, W, H - 1460); ctx.fillStyle = c("#868c95"); for (let i = 0; i < 6; i++) ctx.fillRect(0, 1500 + i * 80, W, 4);
  ctx.fillStyle = "rgba(30,30,36,0.35)"; ctx.beginPath(); ctx.ellipse(700, 1720, 160, 30, 0, 0, Math.PI * 2); ctx.fill(); // mancha de aceite en el piso
  if (sep > 0) { ctx.fillStyle = `rgba(120,80,40,${0.18 * sep})`; ctx.fillRect(0, 0, W, H); }
}
function numero(n, k) { if (k <= 0) return; const s = backOut(k); ctx.save(); ctx.translate(170, 520); ctx.scale(s, s); ctx.rotate(-0.08); circ(0, 0, 110, OUT); circ(0, 0, 98, "#e53935"); ctx.fillStyle = "#fff"; ctx.font = `900 130px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(n, 0, 8); ctx.restore(); }
function ok(txt, k, y = 1660) { if (k <= 0) return; const s = backOut(k); ctx.save(); ctx.translate(540, y); ctx.scale(s, s); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-430, -66, 870, 140, 40); ctx.fill(); ctx.fillStyle = "#2fbf71"; rr(-440, -76, 880, 140, 40); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = `900 50px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("✓ " + txt, 0, -4); ctx.restore(); }
function rigoEsquina(t, k = 1) { if (k <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(700, 1160, 380, 640); ctx.clip(); rigo(900, 2050, 0.62, t, { mood: "serio", armL: "senala" }); ctx.restore(); }
function badge(k) { capitulo("DON RIGO", 1, "Cómo lo roban en el taller", k); }
function billete(x, y, rot, s) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = OUT; rr(-104, -54, 208, 108, 12); ctx.fill(); ctx.fillStyle = "#7cc88a"; rr(-96, -46, 192, 92, 8); ctx.fill(); circ(0, 0, 28, "#4fa65f"); ctx.fillStyle = "#1e5a2a"; ctx.font = `900 36px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("$", 0, 2); ctx.restore(); }

SH.r_hook = (t, lt, sc) => { // gancho: Don Rigo de cerca, serio, señalando; la plata vuela de la billetera
  taller(t); const z = lerp(1.18, 1.05, easeOut(clamp(lt / 3)));
  cam(z, 540, 1000, () => rigo(560, 2180, 1.12, t, { mood: lt > tt("roban", sc, -0.1) ? "bravo" : "serio", armL: "jarra", armR: "abajo", llave: true }));
  for (let i = 0; i < 9; i++) { const k = ((lt * 0.7 + i / 9) % 1), x = (i % 2 ? 900 + rnd(i) * 140 : 40 + rnd(i) * 140) + Math.sin(t * 2 + i) * 30, y = 1500 - k * 1300; billete(x, y, Math.sin(t * 3 + i) * 0.6, 0.7 + rnd(i + 4) * 0.4); }
  ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.04); ctx.scale(lerp(1.08, 1, clamp(lt / 0.3)), lerp(1.08, 1, clamp(lt / 0.3)));
  ctx.fillStyle = "rgba(0,0,0,0.35)"; rr(-420, -96, 852, 210, 36); ctx.fill(); ctx.fillStyle = "#e53935"; rr(-430, -110, 860, 210, 36); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = `900 66px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("🚨 ASÍ LO ROBAN", 0, -46); ctx.fillStyle = "#ffd23f"; ctx.font = `900 60px ${FONT}`; ctx.fillText("EN EL TALLER", 0, 34); ctx.restore();
  badge(1);
};
SH.r_aceite = (t, lt, sc) => { // 1) aceite: le echan un chorrito encima; lo correcto: vaciarlo delante suyo
  const kp = tk("Pida", sc, lt, -0.2, 0.5), sep = 1 - kp;
  taller(t, { sepia: sep, letrero: sep > 0.5 ? "TALLER EL ATRACO" : "TALLER DON RIGO" });
  ctx.save(); ctx.translate(560, 1500); ctx.scale(-0.95, 0.95); motoSide(0, 0, 1, 0, { noRider: true }); ctx.restore(); // moto en el taller
  if (kp < 1) { const kc = tk("chorrito", sc, lt, -0.4, 0.6); ctx.save(); ctx.globalAlpha = 1 - kp; ctx.translate(lerp(820, 640, easeOut(kc)), 1030); ctx.rotate(lerp(0, -1.9, easeOut(kc)));
    ctx.fillStyle = OUT; rr(-60, -110, 120, 200, 16); ctx.fill(); ctx.fillStyle = "#ffd23f"; rr(-52, -102, 104, 184, 12); ctx.fill(); ctx.fillStyle = OUT; ctx.font = `900 28px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("ACEITE", 0, 0); rr(-16, -150, 32, 50, 6); ctx.fill(); ctx.restore();
    if (kc >= 1) for (let i = 0; i < 3; i++) { const k = (t * 3 + i / 3) % 1; circ(560, 1110 + k * 140, 10, `rgba(200,150,40,${(1 - k) * (1 - kp)})`); }
    tag(560, 860, "Solo un chorrito 😒", tk("chorrito", sc, lt, 0, 0.3) * (1 - kp), { size: 50, bg: "#fff" });
    ctx.save(); ctx.globalAlpha = 1 - kp; parce(180, 1880, 0.62, t, { mood: tk("chorrito", sc, lt, 0, 0.3) > 0 ? "susto" : "feliz", talk: 0, look: [0.8, 0] }); ctx.restore(); }
  if (kp > 0) { const kv = tk("vacien", sc, lt, -0.1, 0.5); // tapón abierto y aceite negro cayendo a la bandeja
    ctx.fillStyle = "#555b66"; rr(380, 1640, 320, 70, 16); ctx.fill(); ctx.fillStyle = "#14161b"; rr(392, 1650, 296, 50, 12); ctx.fill();
    if (kv > 0) { ctx.strokeStyle = "#1b1b1f"; ctx.lineWidth = 22 + Math.sin(t * 20) * 3; ctx.beginPath(); ctx.moveTo(540, 1400); ctx.quadraticCurveTo(548, 1520, 540, 1650); ctx.stroke(); ctx.fillStyle = "#3a3324"; ctx.beginPath(); ctx.ellipse(540, 1660, 130 * kv, 16, 0, 0, Math.PI * 2); ctx.fill(); }
    tag(820, 1400, "Aceite viejo ⚫", tk("viejo.", sc, lt, -0.3, 0.35), { size: 44, bg: "#ffd23f" });
    ok("Que lo vacíen delante suyo", tk("delante", sc, lt, -0.2, 0.4), 760); rigoEsquina(t, kp); }
  numero(1, clamp(lt / 0.3));
};
SH.r_pastillas = (t, lt, sc) => { // 2) pastillas: le cobran nuevas y le dejan las mismas; pida las viejas en la mano
  const kp = tk("Pida", sc, lt, -0.2, 0.5); taller(t, { sepia: 1 - kp, letrero: kp < 0.5 ? "TALLER EL ATRACO" : "TALLER DON RIGO" });
  const pad = (x, y, s, gastada, k, lbl, col) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * backOut(k), s * backOut(k)); ctx.fillStyle = OUT; rr(-190, -70, 380, 140, 30); ctx.fill(); ctx.fillStyle = "#8f96a3"; rr(-180, -60, 360, 50, 20); ctx.fill();
    const h = gastada ? 18 : 70; ctx.fillStyle = gastada ? "#3a3430" : "#5c4a3a"; rr(-170, -10, 340, h, 12); ctx.fill(); if (gastada) { ctx.strokeStyle = "#e53935"; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) ln([[-140 + i * 90, 0], [-110 + i * 90, 12]], 6, "#e53935"); }
    ctx.restore(); tag(x, y + 150 * s, lbl, k, { size: 40, bg: col, col: col === "#fff" ? "#1e2230" : "#fff" }); };
  const kn = tk("nuevas", sc, lt, -0.2, 0.4), km = tk("mismas.", sc, lt, -0.2, 0.4);
  pad(310, 880, 1, false, kn * (1 - kp), "Le cobran: NUEVAS", "#fff");
  pad(770, 880, 1, true, km * (1 - kp), "Le dejan: LAS MISMAS", "#e53935");
  if (km > 0 && kp < 1) { ctx.save(); ctx.globalAlpha = 1 - kp; ctx.translate(540, 1240); ctx.rotate(-0.12); ctx.scale(backOut(km), backOut(km)); ctx.strokeStyle = "#e53935"; ctx.lineWidth = 14; rr(-300, -80, 600, 160, 20); ctx.stroke(); ctx.fillStyle = "#e53935"; ctx.font = `900 80px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¡TUMBADA!", 0, 4); ctx.restore(); }
  if (kp > 0) { const km2 = tk("mano.", sc, lt, -0.5, 0.6); parce(300, 1880, 0.72, t, { mood: "feliz", talk: 0, armR: "sostiene", look: [0.6, 0],
      objeto: (hL, hR) => { const x = lerp(820, hR[0] + 40, easeOut(km2)), y = lerp(1100, hR[1] - 10, easeOut(km2)); ctx.save(); ctx.translate(x, y); ctx.scale(0.45, 0.45); ctx.fillStyle = OUT; rr(-190, -70, 380, 140, 30); ctx.fill(); ctx.fillStyle = "#8f96a3"; rr(-180, -60, 360, 50, 20); ctx.fill(); ctx.fillStyle = "#3a3430"; rr(-170, -10, 340, 18, 12); ctx.fill(); ctx.restore(); } });
    ok("Pida las viejas en la mano", tk("entreguen", sc, lt, -0.2, 0.4), 760); rigoEsquina(t, kp); }
  numero(2, clamp(lt / 0.3));
};
SH.r_cadena = (t, lt, sc) => { // 3) kit de arrastre "completo" cuando solo está floja la cadena
  const kp = tk("Pida", sc, lt, -0.2, 0.5); taller(t, { sepia: 1 - kp, letrero: kp < 0.5 ? "TALLER EL ATRACO" : "TALLER DON RIGO" });
  const kf = tk("floja.", sc, lt, -0.3, 0.5), kt = easeInOut(tk("muestren", sc, lt, 0, 1.2)), sag = (1 - kt) * (60 + Math.sin(t * 4) * 8);
  // piñón, corona y cadena en primer plano
  const A = [300, 1180], B = [800, 1180], rA = 70, rB = 150; ctx.save();
  [[A, rA], [B, rB]].forEach(([p, r]) => { circ(p[0], p[1], r + 18, OUT); circ(p[0], p[1], r + 10, "#9aa0a8"); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2 + t * 2; circ(p[0] + Math.cos(a) * (r + 12), p[1] + Math.sin(a) * (r + 12), 9, "#9aa0a8"); } circ(p[0], p[1], r * 0.45, "#5c626c"); circ(p[0], p[1], r * 0.18, OUT); });
  ctx.strokeStyle = OUT; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(A[0], A[1] - rA - 14); ctx.lineTo(B[0], B[1] - rB - 14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(A[0], A[1] + rA + 14); ctx.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 160 + sag, B[0], B[1] + rB + 14); ctx.stroke();
  ctx.setLineDash([16, 10]); ctx.lineDashOffset = -t * 120; ctx.strokeStyle = "#c9ced6"; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(A[0], A[1] - rA - 14); ctx.lineTo(B[0], B[1] - rB - 14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(A[0], A[1] + rA + 14); ctx.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 160 + sag, B[0], B[1] + rB + 14); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  if (kf > 0 && kt < 1) { ctx.save(); ctx.translate(560, 1440 + sag); ctx.scale(backOut(kf), backOut(kf)); ln([[-80, 0], [80, 0]], 8, "#ffd23f"); ln([[-80, -20], [-80, 20]], 8, "#ffd23f"); ln([[80, -20], [80, 20]], 8, "#ffd23f"); ctx.restore(); tag(560, 1540 + sag, "Solo está FLOJA", kf * (1 - kt), { size: 44, bg: "#ffd23f" }); }
  const kk = tk("kit", sc, lt, -0.2, 0.4); if (kk > 0 && kp < 1) { ctx.save(); ctx.globalAlpha = 1 - kp; ctx.translate(560, 820); ctx.rotate(0.06); ctx.scale(backOut(kk), backOut(kk)); ctx.fillStyle = "#fff"; rr(-330, -90, 660, 180, 24); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `800 44px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Kit de arrastre completo", 0, -30); ctx.fillStyle = "#e53935"; ctx.font = `900 56px ${FONT}`; ctx.fillText("$ $ $ $", 0, 36);
    if (kf > 0) { ln([[-300, -70], [300, 70]], 14 * kf, "#e53935"); } ctx.restore(); }
  if (kp > 0) { // llave que tensiona
    ctx.save(); ctx.translate(800, 1180); ctx.rotate(-0.6 + Math.sin(t * 6) * 0.25 * (1 - kt)); ctx.fillStyle = OUT; rr(-18, 0, 36, 300, 14); ctx.fill(); ctx.fillStyle = "#c9ced6"; rr(-12, 6, 24, 288, 10); ctx.fill(); ctx.restore();
    ok("Que se la muestren antes", tk("muestren", sc, lt, -0.2, 0.4), 760); rigoEsquina(t, kp); }
  numero(3, clamp(lt / 0.3));
};
SH.r_final = (t, lt, sc) => { // Don Rigo y El Parce juntos; sello para compartir
  taller(t); const ks = tk("Mandeselo", sc, lt, -0.1, 0.5);
  parce(330, 1840, 0.82, t, { mood: "feliz", talk: 0, armR: "pulgar", look: [0.6, -0.2] });
  rigo(760, 1840, 0.86, t, { mood: ks > 0 ? "guino" : "serio", armL: "jarra", armR: "abajo" });
  tag(540, 560, "Un buen mecánico NO se pone bravo 👀", clamp(lt / 0.4) * (1 - ks), { size: 42, bg: "#fff" });
  stamp(540, 580, "MÁNDESELO AL QUE", "SALE PELADO 💸", ks); shareBtn(tk("Mandeselo", sc, lt, 0.8, 0.4));
};
})();
