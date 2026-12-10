// 10-dic: "audífonos para poner en los cascos" en un hilo de impermeable → intercom.
const assert = require("assert");
const c = require("./src/catalogo");
const h = [{ role: "assistant", content: "El conjunto impermeable vale $59.900" }];
const p = (t) => c.productoDelHilo(h, t, { producto: "impermeable" }).producto;
assert.ok(c.esIntercom(p("estoy interesado en los audífonos, para poner en los cascos")));
assert.ok(c.esIntercom(p("manos libres para el casco")));
assert.strictEqual(p("el radio trae audífono manos libres?"), "impermeable");
assert.strictEqual(p("el casco no me cabe en la bolsa?"), "impermeable");
assert.ok(/NUNCA digas que BikerPro "solo vende impermeables"/.test(require("fs").readFileSync(__dirname + "/src/prompt.js", "utf8")));
console.log("OK 5/5");
