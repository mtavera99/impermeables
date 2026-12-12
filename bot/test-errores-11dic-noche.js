// Errores encontrados en la ronda de chats del 11-dic (noche).
// Correr: node test-errores-11dic-noche.js
const assert = require("assert");
const cotizacion = require("./src/cotizacion");
const catalogo = require("./src/catalogo");

let ok = 0;
const caso = (nombre, fn) => {
  fn();
  ok++;
  console.log("✓", nombre);
};

const PREGUNTA = { role: "assistant", content: "¡Con gusto te doy el total! ¿Para qué ciudad sería el envío? 📦" };
const destino = (messages, texto, cot) =>
  cotizacion.destinoDelHilo({ messages, cotizacion: cot || null }, texto);

// 1. Un color no es una ciudad ("Negra" se parece a Neira)
caso('"Negra" tras preguntar color y ciudad no es destino', () => {
  const pregunta = {
    role: "assistant",
    content: "Tenemos franjas blanco, negro, rojo y azul ✅ ¿Para qué ciudad sería el envío?",
  };
  assert.strictEqual(destino([pregunta], "Negra").ciudad, "");
  assert.strictEqual(destino([pregunta], "Azul").ciudad, "");
});
caso("Neira sigue siendo destino", () => assert.ok(/neira/i.test(destino([PREGUNTA], "Neira").ciudad)));

// 2. Sincé (en DIVIPOLA es "San Luis de Sincé") y el departamento mal escrito
for (const t of ["Sincé", "Since suque", "Municipio since suque", "Sincé, Sucre"]) {
  caso(`"${t}" se lee como Sincé`, () => assert.ok(/^since/i.test(destino([PREGUNTA], t).ciudad.normalize("NFD").replace(/[̀-ͯ]/g, ""))));
}
caso('"Vivo en cundinamarca nemocón" → Nemocón', () =>
  assert.ok(/nemoc/i.test(destino([PREGUNTA], "Vivo en cundinamarca nemocón").ciudad))
);
caso("Piendamó, Cauca (en DIVIPOLA con guion) sigue leyéndose", () =>
  assert.ok(/piendam/i.test(destino([], "Piendamó Cauca").ciudad))
);
caso("Mompox y Tumaco por su nombre corto", () => {
  assert.ok(destino([PREGUNTA], "Mompox").ciudad);
  assert.ok(destino([PREGUNTA], "Tumaco").ciudad);
});
caso("una frase sigue sin ser ciudad", () => assert.strictEqual(destino([PREGUNTA], "Pero vende casco").ciudad, ""));

// 3. Municipio + departamento dentro de los datos cambia el destino
caso("…Cl. 20 #1-105, La Unión nariño → La Unión (Nariño), no la ciudad anterior", () => {
  const msgs = [
    { role: "user", content: "Ciudad de pasto nariño" },
    { role: "assistant", content: "Solo me falta tu dirección de entrega 📦" },
  ];
  const d = destino(msgs, "Interrapidísimo, barrio Centro, Cl. 20 #1-105, La Unión nariño", { ciudad: "pasto" });
  assert.ok(/la union/i.test(d.ciudad) && /nari/i.test(d.ciudad), d.ciudad);
  const cot = cotizacion.calcular(d.ciudad, "los dos", { producto: "intercom_v10_2x" });
  assert.strictEqual(cot.total, 125000);
});
caso("apellido + departamento de otra ciudad sigue en duda (Bello no está en Sucre)", () => {
  const msgs = [{ role: "assistant", content: "Pasame tu nombre completo, celular y dirección" }];
  const d = destino(msgs, "Jose Bello Sucre 3001234567 oficina", { ciudad: "sincelejo" });
  assert.notStrictEqual(cotizacion.calcular(d.ciudad || "x", "uno").ciudad, "Bello");
  assert.ok(!/bello/i.test(d.ciudad || ""), d.ciudad);
});

// 4. Un nombre con apellido que es departamento no es la ciudad
caso('"Ana Córdoba" no da la ciudad "Ana"', () => {
  const msgs = [{ role: "assistant", content: "Pasame tu nombre completo" }];
  assert.ok(!/^ana$/i.test(destino(msgs, "Ana Córdoba").ciudad));
  assert.ok(!/^ana$/i.test(destino(msgs, "Ana Córdoba belén de los andaquíes").ciudad));
});
caso("Montería, Córdoba sigue funcionando", () =>
  assert.ok(/monteria/i.test(destino([], "para Montería Córdoba").ciudad.normalize("NFD").replace(/[̀-ͯ]/g, "")))
);

// 5. Homónimo dicho con su departamento lo conserva en todo el hilo
caso('"En palestina Huila" conserva Huila', () => {
  const d = destino([PREGUNTA], "En palestina Huila");
  assert.ok(/huila/i.test(d.ciudad), d.ciudad);
  const d2 = destino(
    [PREGUNTA, { role: "user", content: "En palestina Huila" }, { role: "assistant", content: "Te queda en $105.000" }],
    "No cuando esté acá en palestina",
    { ciudad: d.ciudad }
  );
  assert.ok(/huila/i.test(d2.ciudad), d2.ciudad);
});

// 6. "uno nomás" es una unidad aunque nombre "los dos" al explicar
const Q58 = "intercom_q58_max";
for (const [t, n] of [
  ["No, yo no quiero sino uno nomás porque pensé que era más económico los dos", 1],
  ["Pero yo digo que no compro sino uno, ya quedan los dos en 150 y pico", 1],
  ["por uno nomás", 1],
  ["quiero los dos", 2],
  ["no quiero uno sino los dos", 2],
  ["quería uno nomás pero mejor los dos", 2],
]) {
  caso(`"${t}" → ${n}`, () => assert.strictEqual(catalogo.unidadesPedidas(t, Q58), n));
}

// 7. "Calima Darién" (DIVIPOLA: CALIMA) es un destino; antes el bot preguntaba la ciudad en bucle
for (const t of ["Calima Darien", "Calima Darien valle del cauca", "El Darién"]) {
  caso(`"${t}" es destino`, () => assert.ok(destino([PREGUNTA], t).ciudad, "sin ciudad"));
}

console.log(`\n${ok} pruebas OK`);
