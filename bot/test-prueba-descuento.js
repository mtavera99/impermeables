// 🧪 Prueba de descuento en el seguimiento de 20 h (11-dic). Ver oferta-seguimiento.js.
const c = require("./src/cotizacion");
const o = require("./src/oferta-seguimiento");
let ok = 0, mal = 0;
const chequear = (n, v, extra) => { if (v) ok++; else { mal++; console.log("❌", n, extra || ""); } };

// Reparto mitad y mitad, fijo por cliente.
let a = 0;
for (let i = 0; i < 2000; i++) if (o.grupoDe("5730" + i) === "A") a++;
chequear("reparto cercano a 50/50", a > 900 && a < 1100, a);
chequear("el grupo no cambia para el mismo cliente", o.grupoDe("573001112233") === o.grupoDe("573001112233"));

// Promo por producto.
const conv = (ciudad, producto, uds = "uno") => ({ cotizacion: c.calcular(ciudad, uds, { producto }), messages: [] });
const imp = o.ofertaPara(conv("Medellin", "impermeable"), "impermeable");
chequear("impermeable: dos al precio de rescate", imp && imp.uds === 2 && imp.total === 138000 && imp.normal === 148000, JSON.stringify(imp));
const v10 = o.ofertaPara(conv("Medellin", "intercom_v10_2x"), "intercom_v10_2x");
chequear("V10: combo con $5.000 menos", v10 && v10.total === 117000 && v10.normal === 122000, JSON.stringify(v10));
chequear("radios no entran", o.ofertaPara(conv("Medellin", "radio_bf777s"), "radio_bf777s") === null);
chequear("sin cotización no entra", o.ofertaPara({ messages: [] }, "impermeable") === null);
const yaDicho = conv("Medellin", "impermeable");
yaDicho.messages = [{ role: "assistant", content: "te los dejo en $138.000" }];
chequear("si ese precio ya se le dijo, no se repite", o.ofertaPara(yaDicho, "impermeable") === null);

// Lo que se manda en el toque de 20 h.
let telA = "", telB = "";
for (let i = 0; !telA || !telB; i++) {
  const t = "5731" + i;
  if (o.grupoDe(t) === "A" && !telA) telA = t;
  if (o.grupoDe(t) === "B" && !telB) telB = t;
}
const dA = o.decidirPaso2(telA, conv("Medellin", "intercom_v10_2x"), "intercom_v10_2x");
chequear("grupo A: texto normal, pero queda anotado", dA.texto === null && dA.registro && dA.registro.grupo === "A");
const dB = o.decidirPaso2(telB, conv("Medellin", "intercom_v10_2x"), "intercom_v10_2x");
chequear("grupo B: promo con el precio", /\$117\.000/.test(dB.texto) && dB.registro.total === 117000, dB.texto);
chequear("grupo B: dice contraentrega y solo por hoy", /contraentrega/.test(dB.texto) && /solo por hoy/i.test(dB.texto));
process.env.SEGUIMIENTO_PRUEBA_DESCUENTO = "0";
chequear("apagada: nadie entra", o.decidirPaso2(telB, conv("Medellin", "intercom_v10_2x"), "intercom_v10_2x").registro === null);
delete process.env.SEGUIMIENTO_PRUEBA_DESCUENTO;

// El bot la respeta cuando el cliente contesta.
const cotV10 = c.calcular("Medellin", "dos", { producto: "intercom_v10_2x" });
const convB = { pruebaDescuento: { ...dB.registro } };
const vig = o.ofertaVigente(convB, "intercom_v10_2x", cotV10);
chequear("vigente con la misma cotización", vig && vig.total === 117000, JSON.stringify(vig));
chequear("vencida a las 31 h", o.ofertaVigente(convB, "intercom_v10_2x", cotV10, Date.now() + 31 * 3600e3) === null);
chequear("otro producto no la hereda", o.ofertaVigente(convB, "intercom_q58_max", c.calcular("Medellin", "dos", { producto: "intercom_q58_max" })) === null);
chequear("otra ciudad no la hereda", o.ofertaVigente(convB, "intercom_v10_2x", c.calcular("Cali", "dos", { producto: "intercom_v10_2x" })) === null);
chequear("grupo A nunca tiene promo", o.ofertaVigente({ pruebaDescuento: dA.registro }, "intercom_v10_2x", cotV10) === null);

const cotPromo = { ...cotV10, rescate: 117000 };
const ctx = { objecionDePrecio: true, ofertaSeguimiento: vig, producto: "intercom_v10_2x" };
chequear("el validador deja pasar $117.000", c.validarRespuesta("Listo, los dos te quedan en $117.000 en total contraentrega.", cotPromo, ctx).ok);
const ver = c.verificarPedido({ total: 117000, ciudad: "Medellin", unidades: 2, producto: "intercom_v10_2x" }, cotPromo, ctx);
chequear("el pedido de $117.000 no queda en REVISAR por precio", ver.ok, JSON.stringify(ver.problemas));
chequear("la instrucción a la IA nombra la promo", /PROMO DEL SEGUIMIENTO/.test(c.bloqueDeDatos(cotPromo, ctx)));
{
  const cotImp2 = c.calcular("Medellin", "dos", { producto: "impermeable" });
  chequear("sin promo, $138.000 por dos impermeables sigue prohibido", !c.validarRespuesta("Los dos te quedan en $138.000 en total.", cotImp2, {}).ok);
  const ctxImp = { objecionDePrecio: true, ofertaSeguimiento: { total: 138000, uds: 2 } };
  chequear("con promo, el bloque del impermeable la nombra", /PROMO DEL SEGUIMIENTO/.test(c.bloqueDeDatos({ ...cotImp2, rescate: 138000 }, ctxImp)));
}

// Impermeable: "dale" sin cantidad → la de la promo.
chequear("'dale' no dice cantidad", c.resolverCantidad("dale", 0).explicita === false);
chequear("'solo uno' sí la dice", c.resolverCantidad("solo uno", 0).explicita === true);

console.log(mal ? `🔴 ${ok}/${ok + mal}` : `🟢 ${ok}/${ok} correctos.`);
process.exit(mal ? 1 : 0);
