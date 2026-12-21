// Serie · EL PARCE · Cap. 2 — "La parrillera". Mundo: autopista de día con viento fuerte.
// Recurso central: los gritos de la novia que el viento se lleva (letras que vuelan) → intercomunicador V10 real.
(() => {
const tt = (w, sc, d = 0) => wt(w, sc.s) - sc.s + d;
const tk = (w, sc, lt, d = 0, len = 0.4) => clamp((lt - tt(w, sc, d)) / len);
const OUT = "#1a1420";

// el Parce manejando y la novia de parrillera (de lado)
function parejaMoto(x, gy, s, t, o = {}) {
  motoSide(x, gy, s, t, { noRider: true });
  const HN = jineteParce(x - 200 * s, gy - 60 * s, s, t, Object.assign({ parcera: true, mood: o.moodN || "feliz", tilt: o.tiltN || 0 }, o.oN || {}));
  const HP = jineteParce(x, gy, s, t, { mood: o.mood || "feliz", tilt: o.tilt || 0 });
  if (o.intercom) [HN, HP].forEach((h) => { ctx.save(); ctx.translate(h[0] - 40 * s, h[1] + 10 * s); ctx.scale(s * 0.9, s * 0.9); ctx.fillStyle = OUT; rr(-34, -22, 68, 44, 14); ctx.fill(); ctx.fillStyle = "#2b2f38"; rr(-28, -16, 56, 32, 10); ctx.fill(); circ(8, 0, 9, "#5fb4ff"); ctx.restore(); });
  return { HN, HP };
}
// letras del grito que el viento arrastra hacia atrás (k: 0 = en el globo, 1 = se las llevó el viento)
function gritoAlViento(x, y, txt, kIn, kVuela, t, o = {}) {
  if (kIn <= 0) return; const sz = o.size || 64; ctx.save(); ctx.font = `900 ${sz}px ${FONT}`; ctx.textBaseline = "middle"; ctx.textAlign = "left";
  const wTot = ctx.measureText(txt).width, s = backOut(Math.min(1, kIn));
  ctx.translate(x, y); ctx.scale(s, s);
  if (kVuela < 0.05) { ctx.fillStyle = "#fff"; ctx.strokeStyle = OUT; ctx.lineWidth = 8; ctx.beginPath(); rr(-wTot / 2 - 40, -sz * 0.95, wTot + 80, sz * 1.9, 40); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(o.cola || -wTot / 4, sz * 0.9); ctx.lineTo((o.cola || -wTot / 4) - 30, sz * 1.8); ctx.lineTo((o.cola || -wTot / 4) + 30, sz * 0.9); ctx.fill(); ctx.stroke(); }
  let cx = -wTot / 2;
  [...txt].forEach((ch, i) => { const w = ctx.measureText(ch).width, d = clamp(kVuela * 1.6 - (txt.length - i) / txt.length * 0.6);
    ctx.save(); ctx.translate(cx + w / 2 - d * (900 + rnd(i + 7) * 600), Math.sin(i * 1.7 + t * 6) * d * 120 - d * 80 * rnd(i)); ctx.rotate(d * (rnd(i + 2) - 0.5) * 6); ctx.globalAlpha = 1 - d * 0.8;
    ctx.fillStyle = o.col || "#e53935"; ctx.strokeStyle = "#fff"; ctx.lineWidth = d > 0 ? 6 : 0; if (d > 0) ctx.strokeText(ch, -w / 2, 0); ctx.fillText(ch, -w / 2, 0); ctx.restore(); cx += w; });
  ctx.restore();
}
function viento(t, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineCap = "round"; for (let i = 0; i < 9; i++) { const y = 700 + rnd(i + 40) * 900, x = ((-t * (1400 + rnd(i) * 900) + rnd(i + 3) * 2000) % 1500 + 1500) % 1500 - 200, L = 140 + rnd(i + 9) * 200;
  ctx.lineWidth = 6 + rnd(i + 1) * 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + L / 2, y - 18, x + L, y); ctx.stroke(); } ctx.restore(); }
function badge(k) { capitulo("EL PARCE", 2, "La parrillera", k); }
function tarjetaReal(img, X, Y, w, k, txt) { // foto real del producto en una tarjeta con borde (dentro de la historia)
  if (k <= 0) return; const im = I(img); if (!im || !im.naturalWidth) return; const h = im.naturalHeight * w / im.naturalWidth, e = backOut(Math.min(1, k));
  ctx.save(); ctx.translate(X, Y); ctx.scale(e, e); ctx.rotate(-0.03); ctx.fillStyle = "rgba(0,0,0,0.35)"; rr(-w / 2 - 6, -h / 2 + 14, w + 24, h + 24, 34); ctx.fill();
  ctx.fillStyle = "#fff"; rr(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 34); ctx.fill(); ctx.save(); rr(-w / 2, -h / 2, w, h, 24); ctx.clip(); ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore(); ctx.restore();
  tag(X, Y - h / 2 * e - 30, txt, k, { size: 40, bg: "#e53935", col: "#fff" });
}

SH.c2_gancho = (t, lt, sc) => { // de lado en la autopista: ella grita atrás, él feliz manejando. Gancho visible desde el cuadro 0.
  TOD = 0.25; const kp = tk("peleamos", sc, lt, -0.1, 0.35), z = lerp(1.08, 1.0, easeOut(clamp(lt / 2)));
  cam(z, 540, 1250, () => { sideWorld(t); parejaMoto(600, 1760, 1.35, t, { mood: kp > 0 ? "susto" : "feliz", moodN: "bravo", oN: { talk: kp > 0 ? 0.6 + 0.3 * Math.abs(Math.sin(t * 11)) : 0 } }); viento(t, 0.8); speedLines(t, 0.5); });
  ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.03); ctx.fillStyle = "#1e2230"; rr(-440, -150, 880, 300, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff"; ctx.font = `900 66px ${FONT}`; ctx.fillText("Peleamos EN LA MOTO", 0, -50); ctx.fillStyle = "#ffd23f"; ctx.font = `900 76px ${FONT}`; ctx.fillText("¿Y POR QUÉ? 😳", 0, 50); ctx.restore();
  tag(330, 1060, "💥 En plena autopista", kp, { size: 46, bg: "#e53935", col: "#fff" });
  badge(tk("moto…", sc, lt, 0.2, 0.5) * (1 - tk("Ella", sc, lt, -0.6, 0.3)));
};
SH.c2_grito = (t, lt, sc) => { // primer plano de los dos cascos; el "¡Pare, que me quiero bajar!" se lo lleva el viento
  TOD = 0.25; const kg = tk("¡Pare,", sc, lt, -0.1, 0.3), kv = clamp((lt - tt("bajar!", sc, 0.25)) / 0.9);
  cam(2.0, 440, 1150, () => { sideWorld(t); parejaMoto(520, 1620, 1.0, t, { mood: "feliz", moodN: "bravo", tiltN: 0.06, oN: { armR: "arriba" } }); viento(t, 1); speedLines(t, 0.7); });
  gritoAlViento(540, 640, "¡PARE, QUE ME QUIERO BAJAR!", kg, kv, t, { size: 46, cola: -140 });
  tag(540, 1700, "🌬️ El viento se lleva todo", tk("bajar!", sc, lt, 0.4, 0.35), { size: 46, bg: "#fff" });
};
SH.c2_casar = (t, lt, sc) => { // lo que el Parce entendió: "¡que me quiero CASAR!" → anillo, emoción y acelera
  TOD = 0.25; const kc = tk("casar!", sc, lt, -0.1, 0.35), ka = tk("aceleré…", sc, lt, -0.1, 0.5), kas = tk("asustada.", sc, lt, -0.3, 0.4);
  const z = ka > 0 ? lerp(1.9, 1.3, easeInOut(ka)) : 1.9;
  cam(z, 500, 1130, () => { sideWorld(t); parejaMoto(520 + ka * 60, 1620, 1.0, t, { mood: kc > 0 ? "guino" : "feliz", moodN: ka > 0 ? "susto" : "bravo", tiltN: ka > 0 ? -0.12 : 0, oN: { talk: ka > 0 ? 0.8 : undefined } }); viento(t, 0.6 + ka); speedLines(t, 0.5 + ka); });
  // nube de pensamiento del Parce
  const kp = tk("entendí:", sc, lt, 0, 0.35); if (kp > 0 && ka < 0.6) { ctx.save(); ctx.globalAlpha = 1 - clamp(ka * 1.7); ctx.translate(640, 620); ctx.scale(backOut(kp), backOut(kp));
    [[0, 0, 300, 150], [-200, 20, 120, 100], [200, 30, 120, 100], [-60, -60, 140, 110], [90, -70, 150, 110]].forEach(([x, y, rx, ry]) => { ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(x, y, rx + 8, ry + 8, 0, 0, Math.PI * 2); ctx.fill(); });
    [[0, 0, 300, 150], [-200, 20, 120, 100], [200, 30, 120, 100], [-60, -60, 140, 110], [90, -70, 150, 110]].forEach(([x, y, rx, ry]) => { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); });
    circ(-60, 200, 26, "#fff"); circ(-110, 280, 16, "#fff");
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 50px ${FONT}`; ctx.fillText("¡Pare, que me quiero", 0, -24);
    ctx.fillStyle = "#e53935"; ctx.font = `900 ${70 + 10 * Math.sin(t * 8) * kc}px ${FONT}`; ctx.fillText(kc > 0 ? "CASAR! 💍" : "…", 0, 48); ctx.restore(); }
  if (kc > 0 && ka <= 0) for (let i = 0; i < 6; i++) { const a = t * 2 + i, r = 120 + 40 * Math.sin(t * 3 + i); ctx.font = `${50 + i * 4}px ${FONT}`; ctx.globalAlpha = 0.85; ctx.fillText("❤️", 560 + Math.cos(a) * r, 980 + Math.sin(a) * r * 0.5 - (t * 80 % 60)); ctx.globalAlpha = 1; }
  tag(540, 700, "🏍️💨 ACELERÉ", ka * (1 - kas * 0), { size: 60, bg: "#ffd23f" });
  tag(540, 1660, "😱 Y ella MÁS asustada", kas, { size: 48, bg: "#e53935", col: "#fff" });
};
SH.c2_paro = (t, lt, sc) => { // se orillan: ella de pie, furiosa; él sin entender
  TOD = 0.25; const kl = tk("¡Llevo", sc, lt, -0.1, 0.35), k20 = tk("veinte", sc, lt, -0.05, 0.35);
  cam(lerp(1.12, 1.0, easeOut(clamp(lt / 1.2))) + kl * 0.06, 540, 1300, () => { sideWorld(t);
    motoSide(820, 1700, 0.7, t, { noRider: true });
    parcePro(700, 1880, 0.62, t, { mood: kl > 0 ? "serio" : "feliz", armL: "abajo", armR: kl > 0 ? "arriba" : "abajo", look: [-0.7, 0], cubo: false });
    parceraPro(300, 1880, 0.66, t, { mood: "bravo", armL: "jarra", armR: kl > 0 ? "regana" : "senala", look: [0.7, 0] }); });
  if (kl > 0) { ctx.save(); ctx.translate(Math.sin(t * 40) * 4 * kl, 0); gritoAlViento(540, 640, "¡LLEVO 20 MINUTOS GRITÁNDOLE!", kl, 0, t, { size: 42, cola: -200 }); ctx.restore(); }
  if (k20 > 0) { ctx.save(); ctx.translate(880, 900); ctx.rotate(0.12); ctx.scale(backOut(k20), backOut(k20)); circ(0, 0, 96, OUT); circ(0, 0, 84, "#fff");
    ctx.strokeStyle = "#e53935"; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, 66, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (20 / 60) * clamp(k20 * 1.2)); ctx.stroke();
    ctx.fillStyle = "#1e2230"; ctx.font = `900 54px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("20'", 0, 4); ctx.restore(); }
};
SH.c2_rigo = (t, lt, sc) => { // Don Rigo aparece regañando y muestra el intercomunicador real (V10 puesto en el casco)
  TOD = 0.25; const ki = tk("intercomunicador", sc, lt, -0.25, 0.45), kd = tk("adivinar.", sc, lt, -0.1, 0.35), ke = easeOut(clamp(lt / 0.5));
  sideWorld(t); ctx.fillStyle = "rgba(30,34,48,0.25)"; ctx.fillRect(0, 0, W, H);
  parcePro(330, 1960, 0.56, t, { mood: "susto", look: [0.7, -0.3], cubo: false });
  parceraPro(120, 1960, 0.56, t, { mood: kd > 0 ? "guino" : "bravo", armL: "jarra", look: [0.7, -0.3] });
  rigoPro(lerp(1250, 860, ke), 1960, 0.72, t, { mood: "bravo", armL: "regana", armR: ki > 0 ? "pulgar" : "abajo", look: [-0.6, 0] });
  tarjetaReal("real_v10_casco.jpg", 470, 820, 440, ki, "• REAL · V10 BikerPro");
  tag(470, 1275, "🗣️ Se hablan sin voltear", kd, { size: 44, bg: "#ffd23f" });
};
SH.c2_final = (t, lt, sc) => { // ahora sí: los dos con intercomunicador, ondas de voz entre los cascos; CTA y adelanto del cap. 3
  TOD = 0.25; const km = tk("Mándeselo", sc, lt, -0.15, 0.4), k3 = tk("tres", sc, lt, -0.2, 0.4), kr = tk("Ahora", sc, lt, 0, 0.4);
  let H2 = null;
  cam(lerp(1.5, 1.0, easeInOut(clamp(lt / 1.6))), 480, 1250, () => { sideWorld(t); H2 = parejaMoto(600, 1760, 1.3, t, { mood: "feliz", moodN: "feliz", intercom: true }); speedLines(t, 0.4); });
  // ondas de voz entre los dos (por encima, sin tapar caras)
  for (let i = 0; i < 3; i++) { const p = (t * 1.4 + i / 3) % 1; ctx.strokeStyle = `rgba(95,180,255,${1 - p})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(470, 980, 60 + p * 160, -Math.PI * 0.85, -Math.PI * 0.15); ctx.stroke(); }
  tag(430, 640, "✅ Hablamos normalito", kr * (1 - km), { size: 50, bg: "#2fbf71", col: "#fff" });
  if (km > 0) { ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.03); ctx.scale(backOut(km), backOut(km)); ctx.fillStyle = "rgba(0,0,0,0.3)"; rr(-420, -120, 860, 260, 40); ctx.fill(); ctx.fillStyle = "#fff"; rr(-430, -130, 860, 250, 40); ctx.fill();
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#1e2230"; ctx.font = `900 56px ${FONT}`; ctx.fillText("Mándeselo a su", 0, -54); ctx.fillStyle = "#e53935"; ctx.font = `900 76px ${FONT}`; ctx.fillText("PARRILLERA 🏍️", 0, 34); ctx.restore(); }
  tag(540, 1140, "🥶 CAP. 3: el páramo a las 4 a.m.", k3, { size: 46, bg: "#1e2230", col: "#ffd23f" });
};
})();
