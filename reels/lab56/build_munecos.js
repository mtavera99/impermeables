// Copia de toon/munecos.js para la muestra: misma cara y ropa, con 3 agregados (cabeza que gira, brazos con ángulo libre y piezas expuestas).
const fs = require("fs"), path = require("path");
let s = fs.readFileSync(path.join(__dirname, "../toon/munecos.js"), "utf8"); const n0 = s.length;
const rep = (a, b) => { if (!s.includes(a)) throw new Error("no encontré: " + a.slice(0, 60)); s = s.replace(a, b); };
rep("  // ojos grandes con iris café", "  ctx.save(); ctx.translate((o.gira || 0) * 34, (o.cabecea || 0) * 26); ctx.scale(1 - Math.abs(o.gira || 0) * 0.08, 1);\n  // ojos grandes con iris café");
rep("  if (mood === \"frio\") { ctx.save(); cara(); ctx.clip(); ctx.fillStyle = \"rgba(110", "  ctx.restore();\n  if (mood === \"frio\") { ctx.save(); cara(); ctx.clip(); ctx.fillStyle = \"rgba(110");
rep("  // ojos y cejas pobladas canosas", "  ctx.save(); ctx.translate((o.gira || 0) * 36, (o.cabecea || 0) * 26); ctx.scale(1 - Math.abs(o.gira || 0) * 0.08, 1);\n  // ojos y cejas pobladas canosas");
rep("  // sombrero aguadeño", "  ctx.restore();\n  // sombrero aguadeño");
rep("[l1, l2] = poseSuave(\"rL\"", "[l1, l2] = o.aL || poseSuave(\"rL\""); rep("[r1, r2] = poseSuave(\"rR\"", "[r1, r2] = o.aR || poseSuave(\"rR\"");
rep("[l1, l2] = poseSuave(\"pL\"", "[l1, l2] = o.aL || poseSuave(\"pL\""); rep("[r1, r2] = poseSuave(\"pR\"", "[r1, r2] = o.aR || poseSuave(\"pR\"");
s = s.replace(/MANO\[o\.armL\]/g, "(o.manoL || MANO[o.armL])").replace(/MANO\[o\.armR\]/g, "(o.manoR || MANO[o.armR])");
rep("  if (!c.sinGuarda) [a1, a2]", "  if (false) [a1, a2]"); // aquí el encuadre lo da la cámara 3D
rep("window.rellenoM = relleno;", "window.rellenoM = relleno; window.MU = { relleno, sombreado, extremidad, capsula, franja, mano, cabezaParce, perfilParce, cabezaRigo, vozDe, PK, RK, OUT };");
fs.writeFileSync(path.join(__dirname, "munecos56.js"), "// GENERADO por build_munecos.js — no editar\n" + s); console.log("munecos56.js ✅", n0, "→", s.length);
