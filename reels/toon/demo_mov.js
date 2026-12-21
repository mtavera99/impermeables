// Prueba de movimiento (21-dic): mismo Parce, mismo fondo y misma voz en dos formas, para comparar.
// dm_codigo: personaje dibujado por código (parcePro) que entra caminando y saluda.
// dm_gemini: imagen de Gemini Pro animada por partes (boca, parpadeo y mano en 2 cuadros, respiración y cámara).
(() => {
const S = "serie/", PZ = ["pz_base", "pz_boca", "pz_ojos", "pz_base_b", "pz_boca_b", "pz_ojos_b"];
ASSETS.push(S + "fondo_autopista.jpg", ...PZ.map((n) => S + n + ".png"));
function fondoD(t) { const m = I(S + "fondo_autopista.jpg"); if (!m) { ctx.fillStyle = "#334"; ctx.fillRect(0, 0, W, H); return; }
  const z = 1.2 + Math.sin(t * 0.6) * 0.01; ctx.save(); ctx.translate(W / 2 + Math.sin(t * 0.9) * 6, H / 2); ctx.scale(z, z); ctx.filter = "blur(4px)"; ctx.drawImage(m, -W / 2, -H / 2, W, H); ctx.restore(); ctx.fillStyle = "rgba(16,20,34,0.25)"; ctx.fillRect(0, 0, W, H); }
function rotulo(txt, sub, col, lt) { const k = backOut(clamp(lt / 0.35)); ctx.save(); ctx.translate(540, 430); ctx.scale(k * 0.82, k * 0.82); ctx.fillStyle = "#1a1420"; rr(-410, -86, 820, 172, 30); ctx.fill(); ctx.fillStyle = col; rr(-400, -76, 800, 152, 26); ctx.fill();
  ctx.fillStyle = "#1e2230"; ctx.font = `900 58px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, 0, -22); ctx.font = `700 36px ${FONT}`; ctx.fillText(sub, 0, 36); ctx.restore(); }
SH.dm_codigo = (t, lt) => {
  fondoD(t); const kw = clamp(lt / 1.7), x = lerp(-260, 540, easeOut(kw)), anda = kw < 1;
  const kz = easeInOut(clamp((lt - 1.6) / 1.4));
  cam(lerp(1, 1.1, kz), 540, 1300, () => parcePro(x, 1840, 0.9, t, { walk: anda ? lt * 7.5 : null, wave: easeInOut(clamp((lt - 1.75) / 0.4)), look: [anda ? 0.5 : 0, 0] }));
  rotulo("1 · DIBUJADO POR CÓDIGO", "se mueve todo el cuerpo", "#ffd23f", lt);
};
SH.dm_gemini = (t, lt) => {
  fondoD(t); const h = hablando(t), p = (t + 0.7) % 3.3, blink = p < 0.16 && h < 0.5, mano = Math.floor(t * 4.5) % 2 === 1;
  const n = (h > 0.6 ? "pz_boca" : blink ? "pz_ojos" : "pz_base") + (mano ? "_b" : ""), m = I(S + n + ".png");
  const ke = backOut(clamp(lt / 0.45)), kz = easeInOut(clamp(lt / 3.4)), b = Math.sin(t * 2.4) * 0.008 + h * 0.012;
  cam(lerp(1, 1.14, kz), 540, 900, () => { if (!m) return; const hh = 1500 * ke, s = hh / m.naturalHeight, w = m.naturalWidth * s;
    ctx.save(); ctx.translate(560, 1900); ctx.rotate(Math.sin(t * 3.1) * 0.02); ctx.scale(1 - b * 0.6, 1 + b);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.ellipse(0, -4, w * 0.4, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.drawImage(m, -w / 2, -hh, w, hh); ctx.restore(); });
  rotulo("2 · GEMINI POR PARTES", "boca, ojos y mano por cuadros", "#5fd3ff", lt);
};
})();
// hoja de revisión de los personajes de código (ánimos y poses)
(() => {
SH.hoja_munecos = (t, lt, sc) => {
  ctx.fillStyle = "#cfe3f5"; ctx.fillRect(0, 0, W, H);
  const P = sc.pag || 0, F = [
    [() => parcePro(280, 900, 0.6, t, { mood: "feliz", armR: "saludo", talk: 0 }), "feliz"], [() => parcePro(800, 900, 0.6, t, { mood: "susto", armL: "arriba", armR: "arriba" }), "susto"],
    [() => parcePro(280, 1800, 0.6, t, { mood: "frio", wet: 1, armL: "sostiene", armR: "sostiene" }), "frío"], [() => parcePro(800, 1800, 0.6, t, { mood: "guino", impermeable: true, armR: "pulgar", talk: 0.7 }), "impermeable"],
  ], R = [
    [() => rigoPro(280, 900, 0.6, t, { mood: "serio", armL: "ojo", talk: 0 }), "serio"], [() => rigoPro(800, 900, 0.6, t, { mood: "bravo", armL: "jarra", armR: "jarra", talk: 0.8 }), "bravo"],
    [() => rigoPro(280, 1800, 0.6, t, { mood: "feliz", armR: "pulgar", talk: 0.5 }), "feliz"], [() => rigoPro(800, 1800, 0.6, t, { mood: "guino", armL: "senala" }), "guiño"],
  ], N = [
    [() => parceraPro(280, 900, 0.6, t, { mood: "feliz", talk: 0 }), "feliz"], [() => parceraPro(800, 900, 0.6, t, { mood: "bravo", armL: "jarra", armR: "senala", talk: 0.8 }), "brava"],
    [() => parceraPro(280, 1800, 0.6, t, { mood: "susto", armL: "arriba", armR: "arriba", talk: 0.6 }), "susto"], [() => parceraPro(800, 1800, 0.6, t, { mood: "guino", armR: "pulgar", talk: 0 }), "guiño"],
  ];
  [F, R, N][P].forEach(([f, n]) => f());
};
})();
