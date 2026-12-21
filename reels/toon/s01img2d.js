// Serie · EL PARCE · Cap. 1 en el estilo ELEGIDO (opción 1, caricatura 2D plana, Gemini Pro mtavera99, 21-dic).
// Imágenes en img_gemini/serie2d/ (recortadas con recortar.js). El movimiento lo pone el código:
// rebote de la moto, ruedas girando, bolsa que se infla y revienta, cámara, lluvia, temblor, gestos al hablar.
(() => {
const S = "serie2d/";
ASSETS.push(...["fondo_autopista.jpg", "fondo_puerta.jpg", "parce_moto_bolsa.png", "parce_moto_rota.png", "parce_moto_seco.png",
  "parce_saluda.png", "sa_boca.png", "sa_ojos.png", "parce_mojado.png", "cliente_bravo.png", "parce_impermeable.png"].map((n) => S + n));
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const im = (n) => I(S + n);
const cuadro = (t) => hablando(t) > 0.6 ? "sa_boca.png" : ((t + 0.7) % 3.3 < 0.15 ? "sa_ojos.png" : "parce_saluda.png"); // boca y parpadeo

// dibuja la imagen con el centro de la base en (cx, by) y alto h. o: sx, sy (estirar), rot (desde la base), a, sombra
// devuelve P(px, py): de pixeles de la imagen a coordenadas del lienzo (para pegarle cosas encima)
function fig(n, cx, by, h, o = {}) {
  const m = im(n); if (!m) return () => [cx, by];
  const s = h / m.naturalHeight, w = m.naturalWidth * s, sx = o.sx || 1, sy = o.sy || 1, rot = o.rot || 0;
  ctx.save(); ctx.globalAlpha *= o.a === undefined ? 1 : o.a; ctx.translate(cx, by); ctx.rotate(rot); ctx.scale(sx * (o.flip ? -1 : 1), sy);
  if (o.sombra !== false) { ctx.save(); ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.ellipse(0, -4, w * 0.42, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  ctx.drawImage(m, -w / 2, -h, w, h);
  if (o.encima) o.encima(m, s, w, h);
  ctx.restore();
  return (px, py) => { const x = (px * s - w / 2) * sx * (o.flip ? -1 : 1), y = (py * s - h) * sy; return [cx + x * Math.cos(rot) - y * Math.sin(rot), by + x * Math.sin(rot) + y * Math.cos(rot)]; };
}
// "respira" y rebota con cada palabra (hablando) — da vida a una imagen quieta
function vida(t, fuerza = 1) { const h = hablando(t), b = Math.sin(t * 2.4) * 0.008 + h * 0.018; return { sx: 1 - b * 0.6 * fuerza, sy: 1 + b * fuerza }; }
// ruedas: rayos girando encima de la rueda (motion blur de rayos)
function ruedas(m, s, w, h, t, ptsR, vel = 1) {
  ptsR.forEach(([px, py, r, hub, ex]) => {
    const x = px * s - w / 2, y = py * s - h, R = r * s, a0 = -t * 24 * vel;
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R * 0.8, 0, Math.PI * 2); ctx.clip();
    if (ex) { const [ex0, ey0, ex1, ey1] = ex; ctx.beginPath(); ctx.rect(-w, -h * 2, w * 3, h * 4); ctx.rect(ex0 * s - w / 2, ey0 * s - h, (ex1 - ex0) * s, (ey1 - ey0) * s); ctx.clip("evenodd"); } // sin tocar el exhosto
    for (let i = 1; i <= 3; i++) { ctx.save(); ctx.globalAlpha = 0.3; ctx.translate(x, y); ctx.rotate(((a0 * 0.05) % 0.3) + i * 0.1); ctx.translate(-x, -y); ctx.drawImage(m, -w / 2, -h, w, h); ctx.restore(); } // rayos corridos = giran
    ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 5; ctx.lineCap = "round";
    for (let i = 0; i < 4; i++) { const a = a0 + i * Math.PI / 2; ctx.beginPath(); ctx.arc(x, y, R * (0.42 + 0.1 * i), a, a + 0.7); ctx.stroke(); }
    ctx.restore();
    if (hub) { ctx.save(); ctx.translate(x, y); ctx.rotate(a0); ctx.strokeStyle = "rgba(30,30,36,0.7)"; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.moveTo(R * 0.08, 0); ctx.lineTo(R * 0.17, 0); ctx.stroke(); } ctx.restore(); }
  });
}
// bolsa que se infla: re-dibuja la zona de la bolsa escalada desde el cuello
function bolsaInflada(m, s, w, h, esc, t) {
  if (esc <= 1.001) return; const [bx0, by0, bx1, by1] = [102, 0, 377, 230], [ax, ay] = [442, 210];
  const flap = 1 + Math.sin(t * 17) * 0.035 * (esc - 1) * 3;
  ctx.save(); ctx.translate(ax * s - w / 2, ay * s - h); ctx.scale(esc * flap, esc / flap); ctx.rotate(Math.sin(t * 9) * 0.04);
  ctx.drawImage(m, bx0, by0, bx1 - bx0, by1 - by0, (bx0 - ax) * s, (by0 - ay) * s, (bx1 - bx0) * s, (by1 - by0) * s); ctx.restore();
}
function fondo(n, t, o = {}) { // fondo con deriva lenta y cámara viva
  const m = im(n); if (!m) { ctx.fillStyle = "#334"; ctx.fillRect(0, 0, W, H); return; }
  const z = (o.z || 1.08) + Math.sin(t * 0.6) * 0.01, dx = (o.dx || 0) + Math.sin(t * 0.9) * 6;
  ctx.save(); ctx.translate(W / 2 + dx, H / 2); ctx.scale(z, z); if (o.blur) ctx.filter = `blur(${o.blur}px)`; ctx.drawImage(m, -W / 2, -H / 2, W, H); ctx.restore();
  if (o.oscuro) { ctx.fillStyle = `rgba(16,20,34,${o.oscuro})`; ctx.fillRect(0, 0, W, H); }
}
function salpica(x, y, t, n = 10, col = "190,225,255") { for (let i = 0; i < n; i++) { const k = (t * 2.4 + i / n) % 1, a = -Math.PI / 2 - 0.4 - rnd(i) * 1.2; circ(x + Math.cos(a) * k * 140, y + Math.sin(a) * k * 110 + k * k * 90, 8 - k * 4, `rgba(${col},${1 - k})`); } }
function rafagas(t, a = 1, y0 = 1380, y1 = 1820) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineCap = "round"; for (let i = 0; i < 14; i++) { const y = y0 + rnd(i * 3) * (y1 - y0), L = 90 + rnd(i) * 160, x = W + 200 - ((t * 1500 + rnd(i + 9) * 1400) % (W + 600)); ctx.lineWidth = 3 + rnd(i + 1) * 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.stroke(); } ctx.restore(); }
function flash(lt, t0, d = 0.3, col = "255,255,255") { const k = lt - t0; if (k > 0 && k < d) { ctx.fillStyle = `rgba(${col},${0.85 * (1 - k / d)})`; ctx.fillRect(0, 0, W, H); } }
function sacude(lt, t0, d = 0.4, f = 26) { const k = lt - t0; if (k <= 0 || k > d) return [0, 0]; const a = f * (1 - k / d); return [Math.sin(k * 90) * a, Math.cos(k * 70) * a]; }
function banner(l1, l2, t, lt, y = 560) { ctx.save(); ctx.translate(540, y); ctx.rotate(-0.05 + Math.sin(t * 5) * 0.02); const s = lerp(1.12, 1, clamp(lt / 0.3)); ctx.scale(s, s);
  ctx.fillStyle = "rgba(0,0,0,0.35)"; rr(-420, -96, 852, 210, 36); ctx.fill(); ctx.fillStyle = "#ffd23f"; rr(-430, -110, 860, 210, 36); ctx.fill(); ctx.strokeStyle = "#1a1420"; ctx.lineWidth = 8; ctx.stroke();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 66px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(l1, 0, -46); ctx.fillStyle = "#e53935"; ctx.font = `900 58px ${FONT}`; ctx.fillText(l2, 0, 34); ctx.restore(); }
function pum(x, y, k, txt = "PUM!") { if (k <= 0 || k >= 1) return; ctx.save(); ctx.translate(x, y); const s = backOut(clamp(k * 3)); ctx.scale(s, s); ctx.rotate(-0.1); ctx.fillStyle = "#1a1420"; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 122 : 205; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 110 : 190; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.fill(); ctx.fillStyle = "#e53935"; ctx.font = `900 92px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, 0, 6); ctx.restore(); }
function chulo(x, y, txt, k, lado = 1) { if (k <= 0) return; const s = backOut(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circ(0, 0, 40, "#1a1420"); circ(0, 0, 34, "#2fbf71"); ctx.strokeStyle = "#fff"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-15, 1); ctx.lineTo(-4, 13); ctx.lineTo(17, -12); ctx.stroke();
  if (txt) { ctx.font = `800 40px ${FONT}`; const tw = ctx.measureText(txt).width + 36, bx = lado > 0 ? 52 : -52 - tw; ctx.fillStyle = "#1a1420"; rr(bx - 4, -30, tw + 8, 60, 30); ctx.fill(); ctx.fillStyle = "#fff"; rr(bx, -26, tw, 52, 26); ctx.fill(); ctx.fillStyle = "#1e2230"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(txt, bx + 18, 2); } ctx.restore(); }
const EXB = [142, 540, 467, 607], EXR = EXB, EX = EXB; // las 3 motos van recortadas en el mismo cuadro // exhosto tapa la rueda de atrás
const RUEDA_B = [[232, 570, 113, false, EXB], [724, 570, 110, true]], RUEDA_R = RUEDA_B, RUEDA = RUEDA_B; // moto con bolsa / sin bolsa (px de la imagen)
const badge = (k) => capitulo("EL PARCE", 1, "La bolsa de basura", k);
const moto = (n, x, by, h, t, o = {}) => { const bob = Math.sin(t * 19) * 4 + Math.sin(t * 7.3) * 3; return fig(n, x + (o.dx || 0), by + bob, h, { rot: (o.rot || 0) + Math.sin(t * 5) * 0.008, encima: (m, s, w, hh) => { ruedas(m, s, w, hh, t, n === "parce_moto_bolsa.png" ? RUEDA_B : n === "parce_moto_rota.png" ? RUEDA_R : RUEDA, o.vel || 1); if (o.bolsa) bolsaInflada(m, s, w, hh, o.bolsa, t); } }); };

SH.p2_bolsa = (t, lt, sc) => { // gancho desde el cuadro 0: el Parce en la autopista con la bolsa inflada, cara de susto
  const z = lerp(1.38, 1.15, easeOut(clamp(lt / 2.8)));
  cam(z, 470, 1250, () => { fondo("fondo_autopista.jpg", t, { oscuro: 0.25 }); rain(t, 1, 0.5); moto("parce_moto_bolsa.png", 560, 1640, 860, t, { bolsa: 1.12 + Math.sin(t * 6) * 0.06, rot: -0.04 }); rafagas(t, 0.8); salpica(300, 1620, t, 12); });
  flash(lt, 1.1, 0.35); banner("BOLSA DE BASURA", "de impermeable 😱", t, lt); badge(1);
};
SH.p2_intro = (t, lt, sc) => { // se presenta; cae el aguacero
  const ka = tk("aguacero", sc, lt, -0.3, 0.8), ke = backOut(clamp(lt / 0.45)), v = vida(t, 1.2);
  fondo("fondo_autopista.jpg", t, { z: 1.25, dx: -60, oscuro: 0.1 + 0.45 * ka, blur: 3 }); if (ka > 0) rain(t, ka, 0.3); flash(lt, tt("aguacero", sc, 0), 0.3);
  fig(cuadro(t), 540, 1880, 1250 * ke, { sx: v.sx, sy: v.sy, rot: Math.sin(t * 3.1) * 0.025 });
  const kn = tk("Parce,", sc, lt, -0.1, 0.35); if (kn > 0 && lt < tt("aguacero", sc, -0.2)) { ctx.save(); ctx.translate(800, 640); ctx.rotate(0.06); ctx.scale(backOut(kn), backOut(kn)); ctx.fillStyle = "#1a1420"; rr(-238, -98, 476, 196, 34); ctx.fill(); ctx.fillStyle = "#1e2230"; rr(-230, -90, 460, 180, 30); ctx.fill(); ctx.fillStyle = "#ffd23f"; ctx.font = `900 62px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("EL PARCE", 0, -24); ctx.fillStyle = "#fff"; ctx.font = `700 38px ${FONT}`; ctx.fillText("mensajero 📦", 0, 38); ctx.restore(); }
  tag(780, 640, "🌧️ ¡AGUACERO!", tk("aguacero", sc, lt, 0, 0.3), { size: 54, bg: "#e53935", col: "#fff" });
};
SH.p2_paracaidas = (t, lt, sc) => { // a 60 la bolsa se infla y lo frena, revienta, el agua le entra por el cuello
  const ki = easeOut(tk("inflo", sc, lt, -0.2, 0.9)), tr = tt("revento,", sc, -0.05), rota = lt >= tr, kc = easeInOut(tk("cuello.", sc, lt, -0.5, 0.6));
  const [sx, sy] = sacude(lt, tr, 0.45, 30); let P = null;
  ctx.save(); ctx.translate(sx, sy);
  cam(lerp(1.15, 2.6, kc), lerp(560, 640, kc), lerp(1250, 1010, kc), () => {
    fondo("fondo_autopista.jpg", t, { oscuro: 0.3 }); rain(t, 1, 0.55);
    const frena = rota ? 0 : Math.sin(t * 22) * 10 * ki;
    P = moto(rota ? "parce_moto_rota.png" : "parce_moto_bolsa.png", 600 - frena + (rota ? 0 : 40 * ki), 1640, 860, t, { bolsa: rota ? 0 : 1 + ki * 0.55, rot: rota ? 0 : -0.1 * ki, vel: rota ? 1 : 1 - 0.4 * ki });
    rafagas(t, 0.7); salpica(320, 1620, t, 12);
    if (rota && P) { const k = clamp((lt - tr) / 0.6); for (let i = 0; i < 9; i++) { const a = Math.PI + (rnd(i) - 0.5) * 1.6, d = 80 + k * (200 + rnd(i + 3) * 260); ctx.save(); ctx.globalAlpha = 1 - k; ctx.translate(P(255, 139)[0] + Math.cos(a) * d, P(255, 139)[1] + Math.sin(a) * d * 0.6 + k * k * 160); ctx.rotate(t * 8 + i); ctx.fillStyle = "#15161b"; ctx.beginPath(); ctx.moveTo(-30, -14); ctx.lineTo(34, -6); ctx.lineTo(10, 22); ctx.closePath(); ctx.fill(); ctx.restore(); } }
    if (kc > 0 && P) { const [nx, ny] = P(465, 209); for (let i = 0; i < 9; i++) { const k = (t * 1.6 + i / 9) % 1; ctx.fillStyle = "rgba(120,190,255,0.95)"; ctx.beginPath(); ctx.ellipse(nx - 40 + i * 9 + k * 30, ny - 40 + k * 160, 6, 13, -0.4, 0, Math.PI * 2); ctx.fill(); } }
  });
  ctx.restore();
  flash(lt, tr, 0.25);
  const kg = tk("sesenta,", sc, lt, -0.1, 0.4); if (kg > 0 && kc < 0.5) gauge(860, 640, 120, 60, 120, kg, t, "km/h");
  tag(360, 720, "🪂 ¡PARACAÍDAS!", rota ? 0 : ki, { size: 52, bg: "#ffd23f" });
  pum(420, 860, clamp((lt - tr) / 0.9));
  tag(540, 760, "💧 Agua por el cuello", kc, { size: 50, bg: "#2f7fd6", col: "#fff" });
};
SH.p2_entrega = (t, lt, sc) => { // llega empapado a la puerta; el cliente sale bravo
  fondo("fondo_puerta.jpg", t, { z: 1.12, dx: 30, oscuro: 0.12 }); rain(t, 0.75, 0.2);
  const ko = tk("cliente", sc, lt, -0.35, 0.45), kb = tk("bravisimo.", sc, lt, -0.5, 0.3);
  if (ko > 0) { const [bx] = sacude(lt, tt("bravisimo.", sc, -0.3), 0.5, 14); const v = vida(t + 1, 0.6); fig("cliente_bravo.png", 760 + bx, 1480, 1000 * backOut(ko), { sx: v.sx, sy: v.sy * (1 + 0.03 * kb), a: clamp(ko * 2) }); }
  const tiembla = Math.sin(t * 55) * 5; ctx.fillStyle = "rgba(150,190,240,0.45)"; ctx.beginPath(); ctx.ellipse(330, 1860, 260 + Math.sin(t * 3) * 10, 40, 0, 0, Math.PI * 2); ctx.fill();
  const ke = easeOut(clamp(lt / 0.5)); fig("parce_mojado.png", lerp(-200, 330, ke) + tiembla, 1880, 1180, { rot: Math.sin(t * 47) * 0.012 });
  for (let i = 0; i < 6; i++) { const k = (t * 1.8 + i / 6) % 1; circ(250 + i * 30, 1300 + k * 520, 8, `rgba(130,195,255,${1 - k})`); }
  tag(330, 560, "🥶 Empapado", tk("empapado,", sc, lt, -0.1, 0.3), { size: 50, bg: "#2f7fd6", col: "#fff" });
  tag(330, 670, "📦 Pedido mojado", tk("pedido", sc, lt, -0.1, 0.3), { size: 46, bg: "#fff" });
};
SH.p2_aprendi = (t, lt, sc) => { // 1,7 s de video real (se monta en posproducción en el marco) y el chequeo en el Parce con su impermeable
  const REAL = 1.7, kr = clamp(lt / 0.25), out = clamp((lt - REAL) / 0.3);
  fondo("fondo_autopista.jpg", t, { z: 1.3, blur: 8, oscuro: 0.35 }); rain(t, 0.6, 0.2);
  if (out < 1) { ctx.save(); ctx.globalAlpha = 1 - out; const s = backOut(kr); ctx.translate(540, 1080); ctx.scale(s, s); ctx.fillStyle = "#fff"; rr(-372, -572, 744, 1144, 40); ctx.fill(); ctx.fillStyle = "#000"; rr(-352, -552, 704, 1104, 28); ctx.fill();
    ctx.fillStyle = "#e53935"; rr(-150, -650, 300, 70, 35); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `900 40px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("● REAL", 0, -615); ctx.restore(); }
  if (out <= 0) return;
  ctx.save(); ctx.globalAlpha = out; const v = vida(t, 1);
  const P = fig("parce_impermeable.png", 540, 1880, 1250 * lerp(0.85, 1, backOut(out)), { sx: v.sx, sy: v.sy });
  for (let i = 0; i < 8; i++) { const k = (t * 1.2 + i / 8) % 1, p = P(60 + rnd(i) * 200, 220 + k * 380); circ(p[0], p[1], 7, `rgba(190,225,255,${0.9 * (1 - k)})`); } // gotas que resbalan
  const [cx, cy] = P(150, 178), [px, py] = P(38, 290), [qx, qy] = P(262, 405), [ax, ay] = P(112, 612), [bx, by] = P(228, 615);
  chulo(cx + 70, cy, "Cuello", tk("cuello,", sc, lt, -0.1, 0.35), 1);
  chulo(px - 40, py + 40, "Puños", tk("punos", sc, lt, -0.1, 0.35), -1); chulo(qx + 30, qy, null, tk("punos", sc, lt, -0.05, 0.35));
  chulo(ax - 40, ay, "Tobillos", tk("tobillos.", sc, lt, -0.1, 0.35), -1); chulo(bx + 40, by, null, tk("tobillos.", sc, lt, -0.05, 0.35));
  tag(540, 580, "✅ Dos piezas", tk("dos", sc, lt, -0.1, 0.35), { size: 54, bg: "#ffd23f" });
  ctx.restore();
};
SH.p2_seco = (t, lt, sc) => { // llega seco bajo la lluvia, feliz; pregunta y anuncia el capítulo 2
  const kq = tk("Cual", sc, lt, -0.2, 0.5), k2 = tk("sigame,", sc, lt, -0.1, 0.45);
  cam(lerp(1.3, 1.12, easeOut(clamp(lt / 1.5))), 560, 1300, () => { fondo("fondo_autopista.jpg", t, { oscuro: 0.15 }); rain(t, 0.9, 0.35); const P = moto("parce_moto_seco.png", 560, 1640, 860, t, {}); rafagas(t, 0.7);
    const [hx, hy] = P(447, 92); for (let i = 0; i < 10; i++) { const k = (t * 2.2 + i / 10) % 1, a = -Math.PI / 2 + (rnd(i) - 0.5) * 2.4; circ(hx + Math.cos(a) * k * 110, hy + Math.sin(a) * k * 90 + k * k * 70, 7, `rgba(190,225,255,${1 - k})`); } salpica(300, 1620, t, 12); });
  tag(540, 720, "☀️ Llego SECO", tk("seco.", sc, lt, -0.15, 0.35) * (1 - kq), { size: 58, bg: "#2fbf71", col: "#fff" });
  if (kq > 0 && k2 <= 0) { ["El de la autopista 🌧️", "Yo en el páramo 🥶", "Me cogió en Chía 😂"].forEach((s, i) => { const k = clamp((lt - tt("Cual", sc, 0) - i * 0.35) / 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540 + (i % 2 ? 60 : -60), 640 + i * 150); ctx.scale(backOut(k), backOut(k)); ctx.fillStyle = "#fff"; rr(-300, -54, 600, 108, 54); ctx.fill(); circ(-240, 0, 34, ["#e53935", "#2f7fd6", "#2fbf71"][i]); ctx.fillStyle = "#1e2230"; ctx.font = `700 38px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(s, -190, 0); ctx.restore(); }); }
  if (k2 > 0) { ctx.fillStyle = `rgba(20,24,34,${0.85 * k2})`; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(540, 820); ctx.scale(backOut(k2), backOut(k2)); ctx.fillStyle = "#ffd23f"; rr(-400, -230, 800, 460, 44); ctx.fill();
    ctx.fillStyle = "#1e2230"; ctx.font = `900 62px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("EL PARCE", 0, -130); ctx.fillStyle = "#e53935"; ctx.font = `900 110px ${FONT}`; ctx.fillText("CAP. 2", 0, -10); ctx.fillStyle = "#1e2230"; ctx.font = `800 46px ${FONT}`; ctx.fillText("está peor 👀  ¡Sígame!", 0, 120); ctx.restore();
    const v = vida(t, 1.4); fig("parce_impermeable.png", 540, 1900, 760 * backOut(k2), { sx: v.sx, sy: v.sy, rot: Math.sin(t * 4) * 0.03 }); }
};
})();
