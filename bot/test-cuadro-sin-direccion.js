// 20-dic: un cuadro que pide SÍ CONFIRMO con la dirección vacía o de relleno no
// sale; el bot pide la dirección. Caso real (anonimizado): Bogotá, 4 radios.
process.env.DATA_DIR = require("fs").mkdtempSync(require("path").join(require("os").tmpdir(), "cuadro-"));
const { cuadroSinDireccion } = require("./src/agent");
let fallas = 0;
const ok = (cond, msg) => { console.log(`${cond ? "✅" : "❌"} ${msg}`); if (!cond) fallas++; };
const cuadro = (dir) =>
  "¡Listo, Cliente! Ya tengo todo. Te los despacho a Bogotá. 📋 *Confirmemos tu pedido:*\n" +
  "• Producto: Radios BF-777S — 2 cajas (4 radios)\n• Nombre: Cliente De Prueba\n• Celular: 3000000000\n" +
  "• Ciudad: Bogotá\n" + (dir === null ? "" : `• Dirección: ${dir}\n`) +
  "• Total a pagar al recibir: $169.000 (envío gratis)\n*¿Está todo bien? Respondé SÍ CONFIRMO y lo despacho 📻*";

const r = cuadroSinDireccion(cuadro("(Por favor, confírmame la dirección de entrega o si prefieres oficina de Interrapidísimo)"));
ok(r && /direcci[oó]n de entrega en Bogot/i.test(r), "caso real: pide la dirección en Bogotá");
ok(r && !/confirmo/i.test(r) && !/ya tengo todo/i.test(r), "no pide SÍ CONFIRMO ni dice 'ya tengo todo'");
ok(r && /Cliente/.test(r), "saluda por el nombre");
for (const v of ["", "pendiente", "¿Me la confirmas?", "Por definir", "—"]) ok(cuadroSinDireccion(cuadro(v)), `relleno «${v}» se frena`);
ok(cuadroSinDireccion(cuadro(null)), "cuadro sin línea de dirección se frena");
for (const v of ["Carrera 6 #19-26", "Calle 25 # 1-25, Bello Horizonte", "Oficina de Interrapidísimo", "Oficina Inter Rapidísimo, Uribia", "Av Boyacá 68-20 apto 301", "Vereda La Esperanza, finca El Roble"])
  ok(cuadroSinDireccion(cuadro(v)) === null, `dirección real «${v}» sale normal`);
ok(cuadroSinDireccion("Los 4 radios te quedan en $169.000. ¿Me pasas la dirección?") === null, "un mensaje que no es cuadro no se toca");
console.log(fallas ? `\n❌ ${fallas} fallas` : "\n🟢 Todo bien");
process.exit(fallas ? 1 : 0);
