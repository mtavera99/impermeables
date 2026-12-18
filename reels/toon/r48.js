// Reel 48 — ¿De qué país es tu moto? Mundo: barrio → mapamundi → mapa de Colombia → línea de ensamble → comentarios.
// Recurso central: tragamonedas de banderas + pines que caen en el mapa. Nada de carretera ni de la moto de lado rodando.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);

// ── BARRIO: casas de lado, cámara que avanza; cada tercera casa tiene la moto roja ──
const HOUSE_C = ["#f6c85f", "#8fd3c7", "#f49b8b", "#a8c6f0", "#f2e3b3", "#c7a8e8"];
function house(x, gy, i, lit) { const w = 300, h = 260 + (i % 3) * 30, col = HOUSE_C[i % HOUSE_C.length];
  ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(x + 10, gy - h + 10, w, h);
  ctx.fillStyle = col; ctx.fillRect(x, gy - h, w, h);
  ctx.fillStyle = ["#c0533f", "#7a4a3a", "#4b5d8a"][i % 3]; ctx.beginPath(); ctx.moveTo(x - 30, gy - h); ctx.lineTo(x + w / 2, gy - h - 130); ctx.lineTo(x + w + 30, gy - h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#6b4a33"; rr(x + 40, gy - 150, 80, 150, 8); ctx.fill(); circ(x + 105, gy - 75, 6, "#ffd23f");
  ctx.fillStyle = lit ? "#ffe9a3" : "#cfe8ff"; rr(x + 160, gy - h + 60, 100, 80, 8); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 8; ctx.strokeRect(x + 160, gy - h + 60, 100, 80); seg([x + 210, gy - h + 60], [x + 210, gy - h + 140], 6, "#fff"); }
function barrio(t, pan) {
  const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, "#5aa9e6"); g.addColorStop(1, "#bfe6ff"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 3; i++) { const x = ((i * 520 - t * 18) % 1500 + 1500) % 1500 - 200; ctx.fillStyle = "#fff"; [[0, 0, 60], [55, -22, 70], [120, 0, 56]].forEach(([dx, dy, r]) => circ(x + dx, 420 + i * 90 + dy, r, "#fff")); }
  mountains(1250, pan * 0.3, [[380, "#9fb7c9", 0.1, 2], [240, "#7aa37c", 0.25, 5]]);
  ctx.fillStyle = "#cfd3da"; ctx.fillRect(0, 1250, W, 140); ctx.fillStyle = "#4a4f5a"; ctx.fillRect(0, 1390, W, H - 1390);
  for (let i = 0; i < 9; i++) { const x = ((i * 220 - pan) % (W + 220) + W + 220) % (W + 220) - 110; ctx.fillStyle = "#f2c230"; rr(x, 1640, 110, 16, 8); ctx.fill(); }
  for (let i = -1; i < 6; i++) { const base = Math.floor(pan / 380) + i, x = base * 380 - pan + 40; house(x, 1250, ((base % 6) + 6) % 6, false);
    if (((base % 3) + 3) % 3 === 0) motoSide(x + 230, 1380, 0.42, t, { noRider: true }); }
}
SH.hogares = (t, lt, sc) => {
  const kz = easeInOut(tk("Pero", sc, lt, -0.2, 0.9)), tP = tt("Pero", sc, -0.2), p0 = Math.min(lt, tP) * 260;
  const b3 = Math.ceil((tP * 260 + 270) / 1140) * 3, panC = b3 * 380 + 270 - 540, pan = lerp(p0, panC, kz);
  cam(lerp(1, 2.1, kz), 540, lerp(960, 1300, kz), () => barrio(t, pan));
  // contador "1 de cada 3"
  const k3 = tk("tres", sc, lt, -0.1, 0.35); if (k3 > 0 && kz < 0.6) { ctx.save(); ctx.globalAlpha = 1 - kz * 1.6; ctx.translate(540, 640); const s = backOut(k3); ctx.scale(s, s);
    ctx.fillStyle = "rgba(20,22,30,0.88)"; rr(-300, -95, 600, 190, 40); ctx.fill(); ctx.fillStyle = ORANGE; ctx.font = `900 110px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("1 de 3", 0, -8);
    ctx.fillStyle = "#fff"; ctx.font = `700 34px ${FONT}`; ctx.fillText("hogares tiene moto", 0, 62); ctx.restore(); }
  // tragamonedas de banderas
  const ks = tk("pais", sc, lt, -0.5, 0.35); if (ks > 0) { const codes = ["in", "jp", "at", "co", "cn"], s = backOut(ks); ctx.save(); ctx.translate(540, 720); ctx.scale(s, s);
    ctx.fillStyle = "#e53935"; rr(-250, -170, 500, 340, 40); ctx.fill(); ctx.fillStyle = "#ffd23f"; rr(-225, -145, 450, 290, 26); ctx.fill();
    ctx.fillStyle = "#fff"; rr(-190, -110, 380, 220, 16); ctx.fill(); ctx.save(); ctx.beginPath(); rr(-190, -110, 380, 220, 16); ctx.clip();
    const roll = lt * 9, i0 = Math.floor(roll), f = roll - i0; for (let j = -1; j <= 1; j++) { const code = codes[((i0 + j) % 5 + 5) % 5]; ctx.drawImage(flagCanvas(code), -150, -100 + (j - f) * 220 + 0, 300, 200); }
    ctx.restore(); ctx.fillStyle = "#1e2230"; ctx.font = `900 120px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.globalAlpha = 0.85; ctx.fillText("?", 0, 0);
    ctx.globalAlpha = 1; seg([260, -60], [300, -150], 16, "#c9ced6"); circ(300, -160, 28, "#e53935"); ctx.restore(); }
};

// ── MAPAMUNDI caricatura con pines y banderas ──
const LAND = [
  [[-168, 66], [-140, 70], [-95, 72], [-75, 62], [-60, 58], [-55, 50], [-70, 43], [-80, 32], [-80, 25], [-90, 29], [-97, 25], [-97, 18], [-88, 15], [-83, 9], [-78, 8], [-87, 13], [-105, 21], [-110, 24], [-117, 32], [-124, 40], [-125, 48], [-135, 57], [-150, 60], [-165, 60]],
  [[-80, 9], [-75, 11], [-62, 11], [-52, 5], [-50, 0], [-44, -2], [-35, -7], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-65, -42], [-68, -50], [-68, -55], [-73, -50], [-75, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 1]],
  [[-10, 36], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [10, 58], [5, 62], [15, 69], [25, 71], [40, 68], [60, 70], [80, 73], [100, 77], [120, 73], [140, 72], [170, 67], [178, 64], [160, 60], [158, 52], [142, 53], [140, 47], [130, 42], [127, 38], [122, 40], [121, 31], [117, 24], [110, 20], [108, 11], [104, 9], [100, 13], [98, 16], [94, 17], [91, 22], [86, 21], [80, 15], [78, 8], [74, 15], [72, 21], [67, 24], [57, 25], [56, 27], [50, 30], [48, 30], [44, 13], [43, 13], [35, 28], [34, 31], [36, 36], [28, 37], [26, 40], [23, 37], [19, 40], [13, 45], [16, 41], [12, 38], [8, 44], [3, 42], [-5, 36]],
  [[-17, 21], [-16, 28], [-10, 30], [-6, 36], [10, 37], [20, 32], [32, 31], [34, 28], [43, 12], [51, 12], [47, 4], [40, -4], [40, -15], [35, -24], [32, -29], [20, -35], [17, -29], [12, -17], [13, -6], [9, 1], [9, 4], [-4, 5], [-8, 4], [-14, 10], [-17, 15]],
  [[130, 31], [134, 34], [140, 35], [141, 38], [142, 41], [145, 44], [141, 45], [140, 42], [138, 38], [133, 36], [130, 34]],
  [[114, -22], [122, -18], [130, -12], [137, -12], [143, -11], [146, -19], [153, -27], [150, -37], [145, -38], [138, -35], [130, -32], [115, -34], [114, -26]],
  [[-5, 50], [1, 51], [-2, 54], [-3, 58], [-6, 57], [-5, 53]],
];
const MW = 3600, MH = 1800, PX = (lon) => (lon + 180) / 360 * MW, PY = (lat) => (90 - lat) / 180 * MH;
const PTS = { co: [-74, 4.5], in: [79, 22], jp: [138, 37], at: [14.5, 47.5], cn: [104, 34] };
function worldMap(t, fx, fy, z) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#3fa3e0"); g.addColorStop(1, "#2a7fc0"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(540, 1050); ctx.scale(z, z); ctx.translate(-PX(fx), -PY(fy));
  ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 3 / z; for (let lo = -180; lo <= 180; lo += 30) { ctx.beginPath(); ctx.moveTo(PX(lo), 0); ctx.lineTo(PX(lo), MH); ctx.stroke(); } for (let la = -60; la <= 80; la += 30) { ctx.beginPath(); ctx.moveTo(0, PY(la)); ctx.lineTo(MW, PY(la)); ctx.stroke(); }
  for (let i = 0; i < 40; i++) { const x = rnd(i) * MW, y = rnd(i + 5) * MH, o = Math.sin(t * 2 + i) * 6; ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 4 / z; ctx.beginPath(); ctx.arc(x + o, y, 14, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
  LAND.forEach((poly) => { ctx.beginPath(); poly.forEach(([lo, la], i) => (i ? ctx.lineTo(PX(lo), PY(la) + 10) : ctx.moveTo(PX(lo), PY(la) + 10))); ctx.closePath(); ctx.fillStyle = "rgba(0,40,80,0.25)"; ctx.fill(); });
  LAND.forEach((poly) => { ctx.beginPath(); poly.forEach(([lo, la], i) => (i ? ctx.lineTo(PX(lo), PY(la)) : ctx.moveTo(PX(lo), PY(la)))); ctx.closePath(); ctx.fillStyle = "#86d06f"; ctx.fill(); ctx.strokeStyle = "#5aa64a"; ctx.lineWidth = 6 / z; ctx.lineJoin = "round"; ctx.stroke(); });
  ctx.restore();
  return (lon, lat) => [540 + (PX(lon) - PX(fx)) * z, 1050 + (PY(lat) - PY(fy)) * z];
}
function pin(x, y, k, col = "#e53935") { if (k <= 0) return; const yy = y - (1 - bounce(k)) * 400; ctx.save(); ctx.globalAlpha = clamp(k * 3);
  ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(x, y + 4, 26 * k, 8 * k, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, yy); ctx.bezierCurveTo(x - 50, yy - 60, x - 46, yy - 120, x, yy - 120); ctx.bezierCurveTo(x + 46, yy - 120, x + 50, yy - 60, x, yy); ctx.fill(); circ(x, yy - 80, 18, "#fff"); ctx.restore(); }
function brandCard(x, y, k, brand, country, code, t) { if (k <= 0) return; const s = backOut(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 24; ctx.fillStyle = "#fff"; rr(-230, -70, 460, 140, 34); ctx.fill(); ctx.shadowColor = "transparent";
  ctx.drawImage(flagCanvas(code), -205, -40, 120, 80); ctx.strokeStyle = "rgba(0,0,0,0.12)"; ctx.lineWidth = 3; ctx.strokeRect(-205, -40, 120, 80);
  ctx.fillStyle = "#1e2230"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = `900 50px ${FONT}`; ctx.fillText(brand, -65, -14); ctx.fillStyle = "#6b7280"; ctx.font = `700 32px ${FONT}`; ctx.fillText(country, -65, 34); ctx.restore(); }
// recorrido de cámara: Colombia → India → Japón → Austria → Colombia (y China)
SH.mapa = (t, lt, sc) => {
  const keys = [[0, "co", 0.55], [tt("India", sc, -0.9), "in", 0.75], [tt("Honda", sc, -0.5), "jp", 0.8], [tt("Austria", sc, -0.7), "at", 0.85], [tt("colombiana", sc, -0.8), "co", 0.55]];
  let ki = 0; for (let j = 0; j < keys.length; j++) if (lt >= keys[j][0]) ki = j;
  const prev = keys[Math.max(0, ki - 1)], a = keys[ki], k = ki ? easeInOut(clamp((lt - a[0]) / 0.9)) : 1;
  const P = PTS[prev[1]], Q = PTS[a[1]], fx = lerp(P[0], Q[0], k), fy = lerp(P[1], Q[1], k), z = lerp(prev[2], a[2], k) * (1 - 0.35 * Math.sin(Math.PI * k)); // se aleja a mitad del viaje
  const S = worldMap(t, fx, fy, z);
  const show = [["in", "India", "Bajaj", "India", 0], ["jp", "Honda", "Honda · Yamaha", "Suzuki · Japón", 0], ["at", "Austria", "KTM", "Austria", 0], ["co", "colombiana", "AKT", "Colombia", 0]];
  show.forEach(([code, w, brand, ctry]) => { const kk = tk(w, sc, lt, -0.15, 0.5); if (kk <= 0) return; const [x, y] = S(...PTS[code]); pin(x, y, kk); flagC(code, x + 30, y - 260, 120, t, { k: tk(w, sc, lt, 0.1, 0.4) }); });
  // tarjeta de la parada actual
  const cur = show.filter(([, w]) => lt >= tt(w, sc, 0)).pop(); if (cur) { const kc = tk(cur[1], sc, lt, 0.15, 0.4); brandCard(540, 640, kc, cur[2], cur[3], cur[0], t); }
  // KTM → la controla Bajaj: flecha Austria → India
  const kb = tk("controla", sc, lt, -0.1, 0.6); if (kb > 0 && lt < tt("colombiana", sc, -0.8)) { const [ax, ay] = S(...PTS.at), [ix, iy] = S(...PTS.in); ctx.save(); ctx.setLineDash([22, 16]); ctx.lineDashOffset = -t * 60; ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(ax, ay - 40);
    const mx = (ax + ix) / 2, my = Math.min(ay, iy) - 260; const e = easeOut(kb); ctx.quadraticCurveTo(lerp(ax, mx, e), lerp(ay, my, e), lerp(ax, ix, e), lerp(ay, iy, e) - 40); ctx.stroke(); ctx.restore(); tag(mx, my - 20, "Bajaj 🤝 KTM", kb, { size: 40, bg: "#ffd23f" }); }
  // piezas que llegan de China a Colombia
  const kc2 = tk("China", sc, lt, -0.3, 0.3); if (kc2 > 0) { const [cx, cy] = S(...PTS.cn), [ox, oy] = S(...PTS.co); for (let i = 0; i < 6; i++) { const u = ((lt - tt("China", sc, -0.3)) * 0.7 + i / 6) % 1; if (cx < -300 && u < 0.4) continue;
      const x = lerp(Math.min(cx, W + 200), ox, u), y = lerp(cy, oy, u) - Math.sin(u * Math.PI) * 200; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 3 + i) * 0.2); ctx.fillStyle = "#c98b4a"; rr(-34, -28, 68, 56, 8); ctx.fill(); ctx.strokeStyle = "#8a5a2a"; ctx.lineWidth = 5; ctx.strokeRect(-34, -28, 68, 56); seg([-34, 0], [34, 0], 5, "#8a5a2a"); ctx.restore(); }
    flagC("cn", W - 170, 860, 120, t, { k: kc2 }); tag(W - 170, 1070, "piezas", kc2, { size: 34 }); }
};

// ── MAPA DE COLOMBIA con fábricas ──
const COL = [[-77.3, 8.6], [-76.2, 9.4], [-75.5, 10.5], [-74.8, 11.0], [-74.2, 11.25], [-73.2, 11.3], [-72.2, 11.9], [-71.3, 12.4], [-71.9, 11.5], [-72.5, 10.9], [-72.9, 9.1], [-72.4, 8.0], [-72.3, 7.0], [-70.1, 6.95], [-67.8, 6.3], [-67.5, 5.5], [-67.8, 4.4], [-67.3, 3.4], [-67.8, 2.8], [-67.2, 1.8], [-69.8, 1.1], [-69.5, -0.6], [-69.9, -4.2], [-70.6, -3.8], [-70.1, -2.5], [-72.9, -2.4], [-74.2, -0.9], [-75.3, -0.1], [-77.0, 0.4], [-78.8, 1.4], [-78.6, 2.5], [-77.4, 4.0], [-77.4, 5.6], [-77.3, 6.6], [-77.9, 7.2]];
const CX = (lo) => 160 + (lo + 79.5) / 13.5 * 760, CY = (la) => 520 + (12.6 - la) / 17 * 1180;
function factory(x, y, k, t) { if (k <= 0) return; const s = backOut(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 4; i++) { const u = ((t * 0.6 + i / 4) % 1); circ(40 + u * 30, -130 - u * 120, 14 + u * 22, `rgba(255,255,255,${0.75 * (1 - u)})`); }
  ctx.fillStyle = "#8f96a3"; rr(26, -140, 28, 90, 4); ctx.fill(); ctx.fillStyle = "#e53935"; ctx.fillRect(26, -122, 28, 12);
  ctx.fillStyle = "#e9edf3"; ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-70, -60); ctx.lineTo(-40, -90); ctx.lineTo(-40, -60); ctx.lineTo(-10, -90); ctx.lineTo(-10, -60); ctx.lineTo(20, -90); ctx.lineTo(20, -60); ctx.lineTo(70, -60); ctx.lineTo(70, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#1e2230"; ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = "#5aa9e6"; [-50, -15, 20].forEach((dx) => { rr(dx, -45, 26, 22, 4); ctx.fill(); }); ctx.restore(); }
SH.fabricas = (t, lt, sc) => {
  ctx.fillStyle = "#2a7fc0"; ctx.fillRect(0, 0, W, H); const kin = easeOut(clamp(lt / 0.8)), zz = lerp(1.6, 1, kin) * (1 + 0.03 * Math.sin(t * 0.6));
  cam(zz, 540, 1100, () => {
    for (let i = 0; i < 30; i++) { const x = rnd(i) * W, y = rnd(i + 5) * H; ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x + Math.sin(t * 2 + i) * 6, y, 16, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    ctx.beginPath(); COL.forEach(([lo, la], i) => (i ? ctx.lineTo(CX(lo), CY(la) + 14) : ctx.moveTo(CX(lo), CY(la) + 14))); ctx.closePath(); ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fill();
    ctx.beginPath(); COL.forEach(([lo, la], i) => (i ? ctx.lineTo(CX(lo), CY(la)) : ctx.moveTo(CX(lo), CY(la)))); ctx.closePath(); ctx.fillStyle = "#86d06f"; ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 8; ctx.lineJoin = "round"; ctx.stroke();
    // cordilleras
    ctx.strokeStyle = "rgba(90,140,70,0.55)"; ctx.lineWidth = 16; ctx.lineCap = "round"; [[[-77.5, 1.5], [-76, 5], [-75.6, 7.5]], [[-76.6, 1.8], [-75.3, 4.5], [-74.6, 7.2]], [[-75.8, 2.2], [-74, 4.8], [-72.6, 7.5]]].forEach((L) => { ctx.beginPath(); L.forEach(([lo, la], i) => (i ? ctx.lineTo(CX(lo), CY(la)) : ctx.moveTo(CX(lo), CY(la)))); ctx.stroke(); });
  });
  const P = (lo, la) => [540 + (CX(lo) - 540) * zz, 1100 + (CY(la) - 1100) * zz];
  const F = [["Yumbo", -76.5, 3.58, "Honda", -150, 60], ["Girardota", -75.45, 6.45, "Yamaha", 170, -70], ["Pereira", -75.7, 4.81, "Suzuki", -190, -40], ["Envigado", -75.56, 6.1, "AKT", 190, 50]];
  F.forEach(([w, lo, la, brand, dx, dy], i) => { const k = tk(w, sc, lt, -0.25, 0.45); const [x, y] = P(lo, la); factory(x, y, k, t + i); if (k > 0) { seg([x, y - 40], [x + dx * 0.7, y + dy - 10], 5, "rgba(255,255,255,0.9)"); tag(x + dx, y + dy, brand + " · " + w, k, { size: 32 }); } });
  const kh = tk("arman", sc, lt, -0.2, 0.4); tag(540, 600, "Se arman en Colombia 🔧", kh, { size: 48, bg: "#ffd23f" });
};

// ── LÍNEA DE ENSAMBLE: 10 motos, a 9 les cae el sello de Colombia ──
SH.ensamble = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2b3140"); g.addColorStop(1, "#151821"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 5; i++) { const x = 120 + i * 220; ctx.fillStyle = "rgba(255,240,200,0.08)"; ctx.beginPath(); ctx.moveTo(x - 30, 700); ctx.lineTo(x + 30, 700); ctx.lineTo(x + 140, 1500); ctx.lineTo(x - 140, 1500); ctx.closePath(); ctx.fill(); circ(x, 700, 18, "#ffe9a3"); }
  // banda transportadora
  const belt = 1500, sp = 260, off = (lt * sp) % 60; ctx.fillStyle = "#3a3f4a"; rr(-40, belt, W + 80, 70, 20); ctx.fill(); for (let x = -60 + off; x < W + 60; x += 60) { ctx.fillStyle = "#555b67"; ctx.fillRect(x, belt + 8, 30, 54); }
  for (let x = 40; x < W; x += 150) { circ(x, belt + 110, 28, "#8f96a3"); seg([x, belt + 110], [x + Math.cos(lt * 8) * 22, belt + 110 + Math.sin(lt * 8) * 22], 6, "#2b2f38"); }
  // prensa del sello
  const SX = 540, per = 1.25, ph = (lt % per) / per, press = ph < 0.5 ? easeIn(ph * 2) : 1 - easeOut((ph - 0.5) * 2);
  // motos
  for (let i = -6; i < 6; i++) { const n = Math.floor(lt / per) + i, xx = SX - (lt - n * per) * sp; if (xx < -400 || xx > W + 400) continue;
    motoSide(xx, belt, 0.55, t, { noRider: true }); const stamped = xx < SX - 10 && ((n % 10) + 10) % 10 !== 9;
    if (stamped) { ctx.save(); ctx.translate(xx + 10, belt - 210); ctx.rotate(-0.08); ctx.drawImage(flagCanvas("co"), -40, -27, 80, 54); ctx.restore(); } }
  ctx.fillStyle = "#e53935"; rr(SX - 120, 520, 240, 120, 24); ctx.fill(); ctx.fillStyle = "#c9ced6"; rr(SX - 22, 640, 44, 140 + press * 420, 10); ctx.fill(); ctx.fillStyle = "#1e2230"; rr(SX - 80, 770 + press * 420, 160, 50, 12); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = `900 34px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("ENSAMBLE", SX, 580);
  // contador 9 de 10
  const k9 = tk("Nueve", sc, lt, -0.1, 0.4); if (k9 > 0) { ctx.save(); ctx.globalAlpha = clamp(k9 * 2); ctx.fillStyle = "rgba(255,255,255,0.95)"; rr(80, 870, 920, 210, 40); ctx.fill();
    for (let i = 0; i < 10; i++) { const kk = clamp((lt - tt("Nueve", sc, 0) - i * 0.12) / 0.25), x = 150 + i * 87, on = i < 9; ctx.save(); ctx.translate(x, 950); const s = 0.6 + 0.4 * backOut(kk); ctx.scale(s, s);
      if (on && kk > 0) ctx.drawImage(flagCanvas("co"), -32, -22, 64, 43); else { ctx.fillStyle = "#c9ced6"; rr(-32, -22, 64, 43, 6); ctx.fill(); } ctx.restore(); }
    ctx.fillStyle = "#1e2230"; ctx.font = `900 54px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("9 de cada 10 se arman aquí", 540, 1035); ctx.restore(); }
};

// ── COMENTARIOS: celular con la pregunta y respuestas que llueven ──
SH.comentarios = (t, lt, sc) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#ff8a1f"); g.addColorStop(1, "#e53935"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 16; i++) { const k = ((t * 0.25 + rnd(i)) % 1); ctx.save(); ctx.globalAlpha = 0.25; ctx.drawImage(flagCanvas(["co", "jp", "in", "at", "cn"][i % 5]), rnd(i + 3) * W - 60, H - k * (H + 200), 120, 80); ctx.restore(); }
  const kp = easeOut(clamp(lt / 0.5)); ctx.save(); ctx.translate(540, lerp(2300, 1180, kp)); ctx.rotate(-0.04 + Math.sin(t) * 0.01);
  ctx.fillStyle = "#14161c"; rr(-330, -620, 660, 1240, 70); ctx.fill(); ctx.fillStyle = "#f4f5f8"; rr(-300, -585, 600, 1170, 50); ctx.fill();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.fillText("Comentarios", 0, -520);
  const C = [["co", "AKT, parcero 🇨🇴"], ["jp", "Yamaha FZ de toda la vida"], ["in", "Pulsar NS 200 💪"], ["jp", "Honda CB 125"], ["at", "Duke 200 🔥"], ["co", "Victory ¿cuenta?"]];
  C.forEach(([code, txt], i) => { const kk = clamp((lt - 0.6 - i * 0.45) / 0.35); if (kk <= 0) return; const y = -420 + i * 150, s = backOut(kk); ctx.save(); ctx.translate(-10, y); ctx.scale(s, s);
    circ(-230, 0, 42, "#c9ced6"); ctx.drawImage(flagCanvas(code), -262, -22, 64, 43); ctx.fillStyle = "#fff"; rr(-170, -50, 430, 100, 26); ctx.fill();
    ctx.fillStyle = "#1e2230"; ctx.font = `700 34px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(txt, -145, 2); ctx.restore();
    if (kk >= 1) { const hk = clamp((lt - 0.95 - i * 0.45) / 0.3); ctx.save(); ctx.globalAlpha = hk; ctx.fillStyle = "#e53935"; ctx.font = `900 30px ${FONT}`; ctx.fillText("❤", 280, y + 8); ctx.restore(); } });
  ctx.restore();
  const kq = tk("comentarios", sc, lt, -0.3, 0.4); tag(540, 470, "¿Y la tuya? 👇", kq, { size: 60, bg: "#fff" });
};
})();
