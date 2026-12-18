// Reel 51 — ¿Por qué existe el casco? Mundo: escenario oscuro con el casco en pedestal → película vieja en sepia (1935) → consultorio del médico → escritorio con papeles y calendario → convoy militar que se vuelve a color → primer plano del broche del casco.
// Recurso central: la película vieja (sepia, rayas y grano) que se va coloreando hasta hoy.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const PAPER = "#efe2c4", INK = "#3b2a1a";
function film(t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  const g = ctx.createRadialGradient(540, 960, 400, 540, 960, 1250); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(40,22,5,0.65)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const f = Math.floor(t * 12); for (let i = 0; i < 3; i++) { const x = rnd(f * 3 + i) * W; ctx.fillStyle = `rgba(255,245,220,${0.25 * rnd(f + i)})`; ctx.fillRect(x, 0, 2 + rnd(i + f) * 3, H); }
  for (let i = 0; i < 60; i++) circ(rnd(f * 60 + i) * W, rnd(f * 61 + i) * H, 1 + rnd(i) * 2, `rgba(30,15,0,${0.25 * rnd(i + f)})`);
  ctx.restore(); }
const sepia = (k, fn) => { ctx.save(); ctx.filter = `sepia(${k}) saturate(${1 - k * 0.6}) contrast(${1 + k * 0.08})`; fn(); ctx.restore(); ctx.filter = "none"; };
function helmet3(x, y, s, rot, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.ellipse(0, 190, 180, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = REDM; ctx.beginPath(); ctx.moveTo(-170, 120); ctx.bezierCurveTo(-200, -170, 200, -200, 190, 40); ctx.lineTo(180, 150); ctx.lineTo(-150, 160); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#1e2230"; ctx.beginPath(); ctx.moveTo(40, -60); ctx.bezierCurveTo(150, -80, 200, -10, 190, 60); ctx.lineTo(30, 60); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.ellipse(-60, -110, 80, 22, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#b71c1c"; rr(-160, 130, 320, 30, 14); ctx.fill(); ctx.restore(); }

// ── 1. El casco en el pedestal; aparece la foto vieja con el sello de espía ──
SH.misterio = (t, lt, sc) => {
  ctx.fillStyle = "#0c0e14"; ctx.fillRect(0, 0, W, H); const sp = 0.85 + 0.15 * Math.sin(t * 2);
  ctx.save(); ctx.globalAlpha = sp; const g = ctx.createLinearGradient(540, 0, 540, 1500); g.addColorStop(0, "rgba(255,240,200,0.45)"); g.addColorStop(1, "rgba(255,240,200,0.05)"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(470, 0); ctx.lineTo(610, 0); ctx.lineTo(880, 1500); ctx.lineTo(200, 1500); ctx.closePath(); ctx.fill(); ctx.restore();
  const kp = easeInOut(tk("Porque", sc, lt, -0.2, 0.6)); ctx.fillStyle = "#2b2f38"; rr(lerp(340, -400, kp), 1420, 400, 300, 20); ctx.fill();
  helmet3(lerp(540, -200, kp), 1210 + Math.sin(t * 2) * 10, 1.1, Math.sin(t * 1.2) * 0.15 - kp, t);
  const kq = clamp(lt / 0.3) * (1 - kp); if (kq > 0) { ctx.save(); ctx.globalAlpha = kq; ctx.fillStyle = "#ffd23f"; ctx.font = `900 260px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("?", 820 + Math.sin(t * 3) * 10, 800); ctx.restore(); }
  // foto vieja que cae
  if (kp > 0) { ctx.save(); ctx.translate(lerp(1500, 560, kp), 1050); ctx.rotate(lerp(0.6, -0.06, kp)); ctx.fillStyle = "#f6efe0"; rr(-400, -330, 800, 700, 10); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.rect(-360, -290, 720, 560); ctx.clip(); ctx.translate(-540 * 0.67, -1180 * 0.67 + 70); ctx.scale(0.67, 0.67); sepia(1, () => { TOD = 0.1; sideWorld(t); motoSide(560, 1560, 0.9, t, { bare: true }); }); ctx.restore();
    ctx.fillStyle = INK; ctx.font = `italic 700 36px Georgia, serif`; ctx.textAlign = "center"; ctx.fillText("Inglaterra, 1935", 0, 330); ctx.restore(); film(t, kp);
    const ks = tk("espia", sc, lt, -0.1, 0.4); if (ks > 0) { ctx.save(); ctx.translate(640, 760); ctx.rotate(-0.2); const s = lerp(2, 1, easeOut(ks)); ctx.scale(s, s); ctx.globalAlpha = clamp(ks * 2); ctx.strokeStyle = "#c62828"; ctx.lineWidth = 10; rr(-230, -60, 460, 120, 12); ctx.stroke(); ctx.fillStyle = "#c62828"; ctx.font = `900 64px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("TOP SECRET", 0, 4); ctx.restore(); } }
};

// ── 2. 1935: calendario que retrocede, la película vieja y el choque ──
SH.y1935 = (t, lt, sc) => {
  const kc = clamp(lt / 1.4), year = Math.round(lerp(2026, 1935, easeInOut(kc))), crash = tk("estrello", sc, lt, -0.1, 0.5), crashT = lt - tt("estrello", sc, 0.1);
  let mx = 560; if (crash > 0) mx = 560 + crashT * 200;
  const shake = crash > 0 && crashT < 0.6 ? (1 - crashT / 0.6) * 22 : 0; ctx.save(); ctx.translate(Math.sin(t * 70) * shake, Math.cos(t * 63) * shake);
  sepia(1, () => { TOD = 0.15; sideWorld(t); if (crash <= 0) motoSide(mx, 1560, 0.95, t, { bare: true });
    else { ctx.save(); ctx.translate(mx, 1560); ctx.rotate(-easeOut(clamp(crashT / 0.4)) * 1.3); ctx.translate(-mx, -1560); motoSide(mx, 1560, 0.95, t, { bare: true }); ctx.restore(); } });
  ctx.restore(); film(t, 1);
  if (crash > 0) { const k = clamp(crashT / 0.3); ctx.save(); ctx.translate(mx + 150, 1250); ctx.rotate(-0.15); const s = backOut(k); ctx.scale(s, s); ctx.fillStyle = "#ffd23f"; ctx.beginPath(); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10, r = i % 2 ? 120 : 220; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#c62828"; ctx.font = `900 76px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¡CRASH!", 0, 6); ctx.restore(); }
  // calendario
  const off = tk("estrello", sc, lt, -0.5, 0.3); ctx.save(); ctx.globalAlpha = 1 - off * 0.85; ctx.translate(540, 720); ctx.fillStyle = "#f6efe0"; rr(-260, -150, 520, 300, 24); ctx.fill(); ctx.fillStyle = "#c62828"; rr(-260, -150, 520, 80, 24); ctx.fill(); ctx.fillRect(-260, -90, 520, 20);
  ctx.fillStyle = "#fff"; ctx.font = `800 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("MAYO", 0, -108); ctx.fillStyle = INK; ctx.font = `900 150px ${FONT}`; ctx.fillText(year, 0, 40); ctx.restore();
  tag(300, 940, "Lawrence de Arabia", tk("Lawrence", sc, lt, 0, 0.35), { size: 42, bg: PAPER, col: INK });
  // sin casco ✗
  const kn = tk("casco,", sc, lt, -0.1, 0.35); if (kn > 0) { ctx.save(); ctx.translate(820, 980); ctx.scale(backOut(kn), backOut(kn)); helmet3(0, 0, 0.45, 0, t); seg([-110, -110], [110, 110], 22, "#e53935"); seg([110, -110], [-110, 110], 22, "#e53935"); ctx.restore(); }
  // seis días
  const kd = tk("seis", sc, lt, -0.1, 0.3); if (kd > 0) { ctx.save(); ctx.fillStyle = "rgba(20,12,4,0.75)"; rr(110, 1690, 860, 150, 30); ctx.fill(); for (let i = 0; i < 6; i++) { const x = 190 + i * 140, ki = clamp((lt - tt("seis", sc, 0) - i * 0.12) / 0.2); ctx.fillStyle = PAPER; rr(x - 50, 1715, 100, 100, 12); ctx.fill(); ctx.fillStyle = INK; ctx.font = `900 46px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(13 + i, x, 1767);
      if (ki > 0) { seg([x - 40, 1725], [x - 40 + 80 * ki, 1805], 9, "#c62828"); } } ctx.restore(); }
};

// ── 3. El médico y su idea ──
function doctor(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const bob = Math.sin(t * 2) * 4; ctx.translate(0, bob);
  ctx.fillStyle = "#f4f4f2"; ctx.beginPath(); ctx.moveTo(-260, 520); ctx.lineTo(-200, 160); ctx.quadraticCurveTo(0, 110, 200, 160); ctx.lineTo(260, 520); ctx.closePath(); ctx.fill(); // bata
  ctx.fillStyle = "#3a4a6a"; ctx.beginPath(); ctx.moveTo(-60, 150); ctx.lineTo(60, 150); ctx.lineTo(0, 330); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#c62828"; ctx.beginPath(); ctx.moveTo(-20, 160); ctx.lineTo(20, 160); ctx.lineTo(10, 300); ctx.lineTo(-10, 300); ctx.closePath(); ctx.fill(); // corbata
  ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-90, 170); ctx.quadraticCurveTo(-120, 330, -40, 360); ctx.stroke(); circ(-40, 368, 18, "#8f96a3"); // estetoscopio
  ctx.fillStyle = SKIN; rr(-45, 60, 90, 100, 30); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -20, 120, 140, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#8a7a6a"; ctx.beginPath(); ctx.ellipse(0, -110, 125, 70, 0, Math.PI, Math.PI * 2); ctx.fill(); // pelo canoso peinado
  ctx.strokeStyle = "#2b2f38"; ctx.lineWidth = 7; [-45, 45].forEach((dx) => { ctx.beginPath(); ctx.arc(dx, -20, 30, 0, Math.PI * 2); ctx.stroke(); circ(dx + (o.look || 0) * 8, -20, 9, "#2b2f38"); }); seg([-15, -20], [15, -20], 6, "#2b2f38");
  ctx.fillStyle = "#6b5a4a"; rr(-50, 40, 100, 22, 10); ctx.fill(); // bigote
  ctx.strokeStyle = SKIND; ctx.lineWidth = 6; ctx.beginPath(); if (o.smile) ctx.arc(0, 70, 30, 0.2, Math.PI - 0.2); else { ctx.moveTo(-20, 85); ctx.lineTo(20, 85); } ctx.stroke();
  circ(0, -150, 34, "#d9dde4"); circ(0, -150, 18, "#ffffff"); // espejo frontal
  ctx.fillStyle = "#fff"; rr(70, 260, 150, 60, 10); ctx.fill(); ctx.fillStyle = INK; ctx.font = `800 26px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Dr. Cairns", 145, 291); ctx.restore(); }
SH.doctor = (t, lt, sc) => {
  const k = clamp(lt / 1.2), sp = 1 - easeInOut(clamp(lt / 2.5)); // la sepia se va quitando un poco
  sepia(0.9 * sp + 0.25, () => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#cfe3e8"); g.addColorStop(1, "#9fbfc8"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#e9e2d0"; rr(80, 560, 300, 420, 10); ctx.fill(); for (let i = 0; i < 5; i++) { ctx.fillStyle = "#c9c0a8"; ctx.fillRect(110, 600 + i * 70, 240, 14); } // diploma/estante
    ctx.fillStyle = "#7a5a3a"; ctx.fillRect(0, 1640, W, 280); doctor(560, 1160, 1.3, t, { look: Math.sin(t), smile: lt > tt("salvado.", sc, 0) }); });
  film(t, 0.4 * sp + 0.15); tag(540, 700, "Neurocirujano", tk("neurocirujano", sc, lt, 0, 0.35), { size: 46, bg: PAPER, col: INK });
  const ki = tk("idea:", sc, lt, -0.15, 0.4); if (ki > 0) { ctx.save(); ctx.translate(840, 760); ctx.scale(backOut(ki), backOut(ki)); glow(0, 0, 200, "rgba(255,230,120,0.8)", ki); circ(0, 0, 80, "#ffe066"); ctx.fillStyle = "#8f96a3"; rr(-40, 70, 80, 60, 10); ctx.fill(); ctx.restore(); }
  const kb2 = tk("salvado.", sc, lt, -1.0, 0.4); if (kb2 > 0) { ctx.save(); ctx.translate(320, 640); ctx.scale(backOut(kb2), backOut(kb2)); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(0, 0, 230, 160, 0, 0, Math.PI * 2); ctx.fill(); circ(170, 170, 26, "#fff"); circ(215, 215, 14, "#fff");
    helmet3(-40, -10, 0.55, 0, t); const kc = tk("salvado.", sc, lt, 0, 0.3); if (kc > 0) { circ(120, -70, 50, "#2fbf71"); ctx.strokeStyle = "#fff"; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(98, -70); ctx.lineTo(115, -52); ctx.lineTo(145, -88); ctx.stroke(); } ctx.restore(); }
};

// ── 4. Años de estudio: papeles que se apilan y el calendario a 1941 ──
SH.estudio = (t, lt, sc) => {
  sepia(0.4, () => { ctx.fillStyle = "#6e4a30"; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? "#7a5438" : "#684429"; ctx.fillRect(0, i * 170, W, 8); } });
  const n = Math.floor(clamp((lt) / 2.4) * 14); for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(300 + rnd(i) * 480, 1500 - i * 26); ctx.rotate((rnd(i + 3) - 0.5) * 0.3); ctx.fillStyle = "#f6efe0"; rr(-180, -110, 360, 220, 8); ctx.fill(); ctx.fillStyle = "#c9b99a"; for (let j = 0; j < 4; j++) ctx.fillRect(-150, -80 + j * 40, 300 - j * 40, 10); ctx.restore(); }
  // radiografías de cráneo
  const kx = tk("golpes", sc, lt, -0.2, 0.4); [[250, 760, -0.1], [830, 760, 0.1]].forEach(([x, y, r], i) => { const k = clamp(kx - i * 0.3); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "#0e1a2a"; rr(-150, -190, 300, 380, 14); ctx.fill();
    ctx.strokeStyle = "rgba(200,230,255,0.85)"; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, -30, 95, 115, 0, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-30, -20, 20, 26, 0, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.ellipse(30, -20, 20, 26, 0, 0, Math.PI * 2); ctx.stroke(); rr(-40, 70, 80, 50, 10); ctx.stroke();
    if (i === 0) { seg([40, -130], [10, -80], 6, "#ff5a4a"); seg([10, -80], [35, -50], 6, "#ff5a4a"); } ctx.restore(); });
  // calendario
  const ky = tk("mil", sc, lt, -0.3, 1.0), year = Math.round(lerp(1935, 1941, easeInOut(ky))); ctx.save(); ctx.translate(540, 520); ctx.fillStyle = "#f6efe0"; rr(-200, -120, 400, 240, 20); ctx.fill(); ctx.fillStyle = "#c62828"; rr(-200, -120, 400, 60, 20); ctx.fill(); ctx.fillRect(-200, -80, 400, 20);
  ctx.fillStyle = INK; ctx.font = `900 120px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(year, 0, 40); ctx.restore();
  // la revista que gira y aterriza
  const kp = tk("publico", sc, lt, -0.1, 0.6); if (kp > 0) { ctx.save(); ctx.translate(540, 1180); ctx.rotate((1 - easeOut(kp)) * 6); const s = lerp(0.1, 1, easeOut(kp)); ctx.scale(s, s); ctx.fillStyle = "#f6efe0"; rr(-330, -260, 660, 520, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; rr(-300, -230, 600, 460, 6); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = `italic 800 40px Georgia, serif`; ctx.textAlign = "center"; ctx.fillText("British Medical Journal · 1941", 0, -170); seg([-260, -140], [260, -140], 4, INK);
    ctx.font = `900 74px ${FONT}`; ctx.fillStyle = "#c62828"; ctx.fillText("EL CASCO", 0, -50); ctx.fillText("SALVA VIDAS", 0, 40); helmet3(0, 150, 0.35, 0, t); ctx.restore(); }
  film(t, 0.5);
};

// ── 5. El convoy militar se vuelve a color: hoy es obligatorio ──
SH.convoy = (t, lt, sc) => {
  const kc = easeInOut(tk("Hoy", sc, lt, -0.3, 1.0)); TOD = 0.1;
  sepia(1 - kc, () => { sideWorld(t);
    const cols = kc < 0.5 ? ["#5b6b3a", "#5b6b3a", "#5b6b3a"] : ["#1e2230", "#3d6fb6", "#22252c"];
    [[-80, 0.62, 1440], [380, 0.75, 1500], [860, 0.9, 1580]].forEach(([x0, s, gy], i) => { const x = ((x0 + lt * 160) % 1500 + 1500) % 1500 - 250; motoSide(x, gy, s, t + i, { suit: cols[i], stripe: kc > 0.5 ? "#ff8a1f" : "none" }); }); });
  film(t, 1 - kc);
  tag(540, 700, "Mensajeros del ejército 🪖", tk("ejercito", sc, lt, -0.1, 0.35) * (1 - kc), { size: 44, bg: PAPER, col: INK });
  const ko = tk("obligatorio", sc, lt, -0.1, 0.4); if (ko > 0) { ctx.save(); ctx.translate(540, 720); ctx.scale(backOut(ko), backOut(ko)); ctx.fillStyle = "#fff"; rr(-380, -100, 760, 200, 40); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.font = `900 54px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Hoy: obligatorio", 0, -25); ctx.fillStyle = ORANGE; ctx.fillText("en casi todo el mundo", 0, 40); ctx.restore(); }
};

// ── 6. Primer plano del broche: click, y en la visera se refleja 1935 ──
SH.broche = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2a3550"); g.addColorStop(1, "#0f1422"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const kz = easeInOut(clamp(lt / 3)); cam(lerp(1, 1.12, kz), 540, 1000, () => {
    // cabeza con el casco grande de lado; las correas bajan por la quijada hasta el broche
    const kb = easeInOut(clamp((lt - 0.3) / 0.7));
    ctx.save(); ctx.translate(500, 760); ctx.scale(2.2, 2.2);
    ctx.fillStyle = SKIN; rr(-30, 100, 120, 330, 40); ctx.fill(); ctx.beginPath(); ctx.ellipse(110, 175, 95, 70, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = SK; ctx.beginPath(); ctx.moveTo(-140, 330); ctx.lineTo(220, 330); ctx.lineTo(300, 520); ctx.lineTo(-220, 520); ctx.closePath(); ctx.fill();
    ctx.fillStyle = REDM; ctx.beginPath(); ctx.moveTo(-170, 120); ctx.bezierCurveTo(-200, -170, 200, -200, 190, 40); ctx.lineTo(180, 150); ctx.lineTo(-150, 160); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.moveTo(40, -60); ctx.bezierCurveTo(150, -80, 200, -10, 190, 60); ctx.lineTo(30, 60); ctx.closePath(); ctx.clip(); ctx.fillStyle = "#141a28"; ctx.fillRect(0, -100, 220, 180);
    const kr = clamp((lt - 0.8) / 1.2); if (kr > 0) { ctx.globalAlpha = 0.6 * kr; ctx.translate(110, 10); ctx.scale(0.09, 0.09); ctx.translate(-540, -1300); sepia(1, () => motoSide(540, 1560, 0.95, t, { bare: true })); } ctx.restore();
    ctx.fillStyle = "rgba(255,255,255,0.3)"; ctx.beginPath(); ctx.ellipse(-60, -110, 80, 22, -0.4, 0, Math.PI * 2); ctx.fill();
    const bx = 70, by = lerp(270, 245, kb); seg([-40, 150], [lerp(-10, bx - 18, kb), by], 14, "#1b1d22"); seg([150, 140], [lerp(170, bx + 18, kb), by + 4], 14, "#1b1d22");
    ctx.fillStyle = "#c9ced6"; rr(lerp(-40, bx - 40, kb), by - 12, 28, 24, 5); ctx.fill(); ctx.fillStyle = "#8f96a3"; rr(lerp(160, bx - 12, kb), by - 14, 40, 28, 7); ctx.fill();
    ctx.restore(); });
  const click = lt - 1.0;
  if (click > 0) { sparks(654, 1300, clamp(click / 0.6), 26); const k = clamp(click / 0.3); tag(780, 1460, "CLICK ✓", k * (1 - clamp((click - 1.2) / 0.3)), { size: 60, bg: "#2fbf71", col: "#fff" }); }
  const kf = tk("historia.", sc, lt, -0.3, 0.4); if (kf > 0) { ctx.save(); ctx.globalAlpha = kf; ctx.fillStyle = PAPER; rr(140, 1620, 800, 130, 30); ctx.fill(); ctx.fillStyle = INK; ctx.font = `italic 800 44px Georgia, serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Desde 1935, por una razón.", 540, 1686); ctx.restore(); }
};
})();
