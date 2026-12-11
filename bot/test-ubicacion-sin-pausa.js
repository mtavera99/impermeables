// 10-dic: "¿dónde están ubicados?" pausaba el chat aunque la frase se corregía bien.
const assert = require("assert");
const fs = require("fs");
const p = require("./src/promesas");
const r = p.corregir("Estamos en todo el país, ¿para qué ciudad sería?", {});
assert.ok(r.cambios.length === 1 && r.cambios[0].clave === "ubicacion_equivocada" && r.cambios[0].despues !== null);
assert.ok(/bodega está en Bogotá/.test(r.texto));
const src = fs.readFileSync(__dirname + "/src/agent.js", "utf8");
assert.ok(/soloCorreccionesDeVenta \? \{ sinPausa: true, silencioso: true \}/.test(src));
assert.ok(src.includes('new Set(["operacion_ya_hecha", "conoce_el_despacho", "pago_confirmado"])'));
assert.ok(!/con calma/.test(p.corregir("Quedan pocas unidades, se agota hoy", {}).texto));
assert.ok(src.includes("if (handoff || (revisionHumana && !revisionHumana.sinPausa)) store.setPaused"));
const srv = fs.readFileSync(__dirname + "/src/server.js", "utf8");
assert.ok(srv.includes("revisionHumana && !revisionHumana.silencioso && OWNER"));
console.log("OK 7/7");
