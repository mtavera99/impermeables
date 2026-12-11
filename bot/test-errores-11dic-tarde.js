// Errores encontrados en la ronda de chats del 11-dic (tarde).
// Correr: node test-errores-11dic-tarde.js
const assert = require("assert");
const confirmacion = require("./src/confirmacion");
const catalogo = require("./src/catalogo");
const cotizacion = require("./src/cotizacion");
const prompt = require("./src/prompt");
const posventa = require("./src/posventa");
const promesas = require("./src/promesas");

let ok = 0;
const caso = (nombre, fn) => {
  fn();
  ok++;
  console.log("✓", nombre);
};

const CUADRO = "📋 *Confirmemos tu pedido:*\n¿Está todo bien? Respondé SÍ CONFIRMO";
const conf = (t) =>
  confirmacion.estadoDeConfirmacion([
    { role: "assistant", content: CUADRO },
    { role: "user", content: t },
  ]);

// 1. Más formas de decir sí al cuadro
for (const t of ["Oquei", "Así mismo", "Pago contra entrega", "Okay", "Si bien"]) {
  caso(`"${t}" confirma`, () => assert.strictEqual(conf(t), "si"));
}
caso('"no, contraentrega no" no confirma', () => assert.notStrictEqual(conf("no, contraentrega no"), "si"));

// 2. "hay una entrada" en la dirección no es pedir 1 unidad
caso("dirección con 'hay una entrada' no cambia la cantidad", () =>
  assert.strictEqual(catalogo.unidadesPedidas("hay una entrada a la derecha frente a una tienda", "intercom_q58_max"), null)
);
for (const t of ["venden uno solo?", "tienen uno?", "venden 1 intercomunicador"]) {
  caso(`"${t}" sigue siendo 1`, () => assert.strictEqual(catalogo.unidadesPedidas(t, "intercom_q58_max"), 1));
}

// 3. Ciudad Bolívar, Antioquia no es la localidad de Bogotá
const hilo = { messages: [{ role: "assistant", content: "¿Para qué ciudad?" }] };
const totalPara = (t) => {
  const d = cotizacion.destinoDelHilo(hilo, t);
  return cotizacion.calcular(d.ciudad, "uno", { producto: "intercom_v10_2x" }).total;
};
caso("Ciudad Bolívar, Antioquia → $85.000", () => assert.strictEqual(totalPara("ciudad bolivar Antioquia"), 85000));
caso("oficina en Ciudad Bolívar, Antioquia → $85.000", () =>
  assert.strictEqual(totalPara("A interrapidisimo de ciudad bolivar Antioquia"), 85000)
);
caso("Ciudad Bolívar sola sigue en Bogotá", () => assert.strictEqual(totalPara("Ciudad Bolívar"), 73000));
caso("Suba sigue en Bogotá", () => assert.strictEqual(totalPara("Suba"), 73000));

// 4. Pedido "Mosquera" con cotización "MOSQUERA (Cundinamarca)" no se frena
caso("Mosquera = MOSQUERA (Cundinamarca)", () => {
  const cot = cotizacion.calcular("Mosquera Cundinamarca", "uno");
  const r = cotizacion.verificarPedido({ total: 73000, ciudad: "Mosquera", unidades: 1, talla: "XL" }, cot, {});
  assert.deepStrictEqual(r.problemas, []);
});
caso("otra ciudad sí se frena", () => {
  const cot = cotizacion.calcular("Medellin", "uno");
  const r = cotizacion.verificarPedido({ total: 82000, ciudad: "Mosquera", unidades: 1, talla: "XL" }, cot, {});
  assert.ok(r.problemas.some((p) => p.tipo === "ciudad_distinta"));
});

// 5. En un chat del Q58 se puede nombrar el combo V10 (y al revés)
caso("el guion del Q58 nombra el V10", () =>
  assert.ok(/También vendemos el \*\*Intercomunicador V10 2X\*\*/.test(prompt.buildSystemPrompt("intercom_q58_max")) && !/99\.900/.test(prompt.buildSystemPrompt("intercom_q58_max")))
);
caso("el guion del V10 no cambia", () => assert.ok(!/Q58/.test(prompt.buildSystemPrompt("intercom_v10_2x"))));
caso("el guion de impermeables no cambia", () => assert.ok(!/También vendemos el \*\*Intercomunicador/.test(prompt.buildSystemPrompt())));
{
  const cot = cotizacion.calcular("Medellin", "dos", { producto: "intercom_q58_max" });
  caso("$99.900 del V10 se acepta en chat del Q58", () =>
    assert.ok(
      cotizacion.validarRespuesta(
        "Los $99.900 son del combo de 2 V10 2X, otro modelo, más el envío.\nLos dos Q58 Max a Medellín te quedan en $152.000 en total.",
        cot,
        {}
      ).ok
    )
  );
  caso("$99.900 como total del Q58 se rechaza", () =>
    assert.ok(!cotizacion.validarRespuesta("Los dos Q58 Max te quedan en $99.900 en total.", cot, {}).ok)
  );
}

// 7. La transportadora sale de la guía
caso("guía 2400… es Interrapidísimo", () => assert.strictEqual(posventa.transportadoraDeGuia("240000000001"), "Interrapidísimo"));
caso("guía 645… es Coordinadora", () => assert.strictEqual(posventa.transportadoraDeGuia("64500000001"), "Coordinadora"));
caso("guía 0141… es Envía", () => assert.strictEqual(posventa.transportadoraDeGuia("014100000001"), "Envía"));
caso("se corrige Coordinadora → Interrapidísimo", () =>
  assert.ok(
    /Interrapidísimo/.test(
      posventa.corregirTransportadora("El envío lo estamos realizando por la transportadora Coordinadora.", "240000000001")
    )
  )
);
caso("no se toca una oficina de un pedido nuevo", () =>
  assert.strictEqual(
    posventa.corregirTransportadora("Podés recogerlo en la oficina de Interrapidísimo", "64500000001"),
    "Podés recogerlo en la oficina de Interrapidísimo"
  )
);
caso("el estado del pedido nombra la transportadora", () =>
  assert.ok(/viaja con Interrapidísimo \(guía 240000000001\)/.test(posventa.respuestaDeEstado({ nombre: "Ana", guia: "240000000001" })))
);

// 8. No afirmar pago confirmado sin verificar
const MSG_PAGO = "Todo va en orden. El equipo ya confirmó tu pago y el pedido está en proceso de despacho.";
caso("'ya confirmó tu pago' se corrige", () =>
  assert.ok(!/confirmó tu pago/.test(promesas.corregir(MSG_PAGO, {}).texto))
);
caso("con pago verificado no se toca", () => assert.strictEqual(promesas.corregir(MSG_PAGO, { pagoVerificado: true }).cambios.length, 0));
caso("'apenas el equipo verifique el pago' es válido", () =>
  assert.ok(promesas.revisar("Apenas el equipo verifique el pago, tus 2 Q58 quedan en fila", {}).ok)
);

console.log(`\n${ok} pruebas OK`);
