// 11-dic: al quitar un importe malo, el bot mandaba frases pegadas o rotas
// ("¡Buenísimo!Si prefieres...", "¡Excelente elección!Arauca), pagas al recibir").
// Y "Es correcto" / "Todo vien" no contaban como sí al cuadro de confirmación.
const c = require("./src/cotizacion");
const conf = require("./src/confirmacion");
let ok = 0, mal = 0;
const chequear = (n, v, extra) => { if (v) ok++; else { mal++; console.log("❌", n, extra || ""); } };

const cot = c.calcular("Cali", "uno");

// La oración con el importe malo termina en salto de línea: la siguiente no se pega.
const a = c.depurarImportes("¡Buenísimo! Para Cali te queda en $70.000 📦\nSi preferís pagar antes, te decimos cómo 🙌", cot, {});
chequear("no se pegan las oraciones", !/!Si/.test(a.texto), a.texto);
chequear("se quita el importe malo", !/70\.000/.test(a.texto), a.texto);

// Un pedazo suelto con paréntesis cojo no se rescata.
const b = c.depurarImportes("¡Excelente elección! Te queda en $999.000 en total ($129.900 + $25.100 de envío a Puerto Jordán, Arauca), pagas al recibir 📦 ¿Te sirve?", cot, {});
chequear("no queda 'Arauca)' suelto", !/Arauca\)/.test(b.texto), b.texto);
chequear("se conserva el saludo", /Excelente/.test(b.texto), b.texto);

// Lo que ya funcionaba sigue igual.
const d = c.depurarImportes("Las tallas van de S a 3XL y cada conjunto sale en $70.000.", cot, {});
chequear("se conserva la explicación de tallas", /3XL/.test(d.texto) && !/70\.000/.test(d.texto), d.texto);

const CUADRO = "📋 *Confirmemos tu pedido:*\n¿Está todo bien? Respondé SÍ CONFIRMO";
const est = (t) => conf.estadoDeConfirmacion([{ role: "assistant", content: CUADRO }, { role: "user", content: t }]);
for (const t of ["Es correcto", "Todo vien", "Está bien", "Sisas", "si señor"]) chequear(`"${t}" es un sí`, est(t) === "si", est(t));
for (const t of ["No", "no gracias", "cancelalo"]) chequear(`"${t}" sigue siendo no`, est(t) === "no", est(t));

// Mosquera: el cliente contesta solo el departamento.
const h = [
  { role: "user", content: "Quiero la promo" },
  { role: "assistant", content: "¿Para qué ciudad o municipio sería?" },
  { role: "user", content: "Mosquera" },
  { role: "assistant", content: "¿me confirmás si es Mosquera, Cundinamarca o Mosquera, Nariño? 🙌" },
];
const dm = c.destinoDelHilo({ messages: [...h, { role: "user", content: "Cundinamarca" }] }, "Cundinamarca");
chequear("Mosquera + 'Cundinamarca' = sabana", c.calcular(dm.ciudad, "uno").banda === "A", JSON.stringify(dm));
const dn = c.destinoDelHilo({ messages: [...h, { role: "user", content: "Nariño" }] }, "Nariño");
chequear("Mosquera + 'Nariño' no se cotiza (escala)", c.calcular(dn.ciudad, "uno").ok === false, JSON.stringify(dn));
const dsolo = c.destinoDelHilo({ messages: [{ role: "assistant", content: "¿Para qué ciudad sería?" }, { role: "user", content: "Cundinamarca" }] }, "Cundinamarca");
chequear("'Cundinamarca' sin homónimo previo no inventa municipio", !/Mosquera/i.test(dsolo.ciudad), JSON.stringify(dsolo));

// Ciudades mal escritas.
chequear("Medellim → Medellín (banda C)", c.resolverDestino("Medellim").banda === "C");
chequear("Abello → Bello", /bello/i.test(c.resolverDestino("Abello").ciudad));
chequear("Abejorral (pueblo real) no se toca", c.resolverDestino("Abejorral").estado === "predeterminada");
chequear("Tena (pueblo real) no se toca", c.resolverDestino("Tena").ciudad === "Tena");

// Descuento de cierre ($3.000) atado al pago anticipado (caso real, Medellín).
{
  const cm = c.calcular("Medellin", "uno");
  const ctx = { objecionDePrecio: true };
  const malo = c.depurarImportes("Si lo pagas anticipado, te lo puedo dejar en $79.000 en total. ¿Te lo envío?", cm, ctx);
  chequear("rescate atado al anticipado se quita", !/79\.000/.test(malo.texto), malo.texto);
  const bien = "Te lo dejo en $79.000 contraentrega, o en $77.000 si pagás anticipado.";
  chequear("rescate contraentrega + anticipado aparte pasa", c.validarRespuesta(bien, cm, ctx).ok);
  const bien2 = "Te ayudo: te lo dejo en $79.000 pagando al recibir si lo cerramos hoy 🙌 Y si pagás por Nequi queda en $77.000.";
  chequear("rescate y anticipado en tramos distintos pasa", c.validarRespuesta(bien2, cm, ctx).ok);
  chequear("sin queja, el anticipado normal no se toca", c.validarRespuesta("Si pagás anticipado te queda en $77.000.", cm, {}).ok);
}

console.log(mal ? `🔴 ${ok}/${ok + mal}` : `🟢 ${ok}/${ok} correctos.`);
process.exit(mal ? 1 : 0);
