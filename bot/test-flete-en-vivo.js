// Flete en vivo para destinos difíciles (10-dic). Sin red: se prueba la parte
// determinista (código DIVIPOLA y cómo se arma el total con el recargo).
const assert = require("assert");
const c = require("./src/cotizacion");
const f = require("./src/flete-en-vivo");

let n = 0;
const ok = (desc, cond) => {
  assert.ok(cond, desc);
  n++;
  console.log("✅", desc);
};

// 1. Municipio → código DIVIPOLA
ok("Inírida → 94001", f.codigoDane("Inírida, Guainía").codigo === "94001");
ok("Tumaco (alias) → 52835", f.codigoDane("Tumaco").codigo === "52835");
ok("Mosquera sin departamento → no se adivina", f.codigoDane("Mosquera") === null);
ok("Mosquera, Nariño → 52473", f.codigoDane("Mosquera Nariño").codigo === "52473");
ok("San Andrés de Sotavento → 23670", f.codigoDane("San Andrés de Sotavento").codigo === "23670");

// 2. Sin flete en vivo, el destino difícil sigue escalando como antes
const sin = c.calcular("Inirida", "", { producto: "intercom_q58_max", cantidad: { uds: 2 } });
ok("sin flete en vivo: Inírida no se cotiza", sin.ok === false && sin.motivo === "dificil_sin_tarifa");

// 3. Con flete en vivo: banda E + recargo, redondeado hacia arriba a mil
const vivo = { recargo: 25673, transportadora: "Interrapidísimo", dias: 8 };
const q58 = c.calcular("Inirida", "", { producto: "intercom_q58_max", cantidad: { uds: 2 }, fleteEnVivo: vivo });
ok("Q58 x2 a Inírida = $181.000", q58.ok && q58.total === 181000 && q58.envio === 51100);
const imp = c.calcular("Inirida", "uno", { producto: "impermeable", cantidad: { uds: 1 }, fleteEnVivo: vivo });
ok("impermeable x1 a Inírida = $111.000", imp.ok && imp.total === 111000);
const radio = c.calcular("Inirida", "", { producto: "radio_bf777s", cantidad: { uds: 1 }, fleteEnVivo: vivo });
ok("radios a Inírida pagan envío", radio.ok && radio.total === 125000 && radio.envio === 26000);
ok("la línea de radios no dice envío gratis", !/gratis/i.test(c.lineaDePrecio(radio)));
ok("la línea de radios pasa el validador", c.validarRespuesta(c.lineaDePrecio(radio), radio, { producto: "radio_bf777s", messages: [] }).ok);

// 4. Tadó: el total confirmado por el dueño para UN impermeable se respeta
const tado = c.calcular("Tado", "uno", { producto: "impermeable", cantidad: { uds: 1 }, fleteEnVivo: vivo });
ok("Tadó x1 conserva $93.000 del dueño", tado.ok && tado.total === 93000);

// 5. Nunca menos que banda E
const cero = c.calcular("Inirida", "", { producto: "intercom_q58_max", cantidad: { uds: 2 }, fleteEnVivo: { recargo: 0 } });
ok("con recargo 0 cobra lo mismo que banda E ($155.000)", cero.total === 155000);

// 6. Un destino normal no cambia por traer flete en vivo
const bog = c.calcular("Bogota", "", { producto: "intercom_q58_max", cantidad: { uds: 2 }, fleteEnVivo: vivo });
ok("Bogotá sigue en $143.000", bog.total === 143000);

console.log(`OK ${n}/${n}`);
