/**
 * LA IA REEMITE EL PEDIDO CON DATOS MÁS POBRES: NO ES OTRO PEDIDO.
 *
 * DE DÓNDE SALE (12-dic): dos ventas confirmadas (Pereira y Bogotá) quedaron
 * duplicadas en REVISAR. El cliente contestó "Ok gracias" o repitió la dirección
 * y la IA volvió a emitir el bloque con el nombre a medias, un celular de relleno
 * (3000000000) y la dirección abreviada o en otro orden. Se leía como "cambia a
 * QUIÉN va dirigido" y se guardaba un segundo pedido.
 *
 *   node test-reemision-datos-pobres.js      (sin credenciales ni IA)
 */

const fs = require("fs");
const path = require("path");
const DIR = "/tmp/prueba-reemision-datos-pobres";
fs.rmSync(DIR, { recursive: true, force: true });
fs.mkdirSync(DIR, { recursive: true });
process.env.DATA_DIR = DIR;
process.env.PANEL_TOKEN = "clave_de_prueba";

const store = require("./src/store");

let ok = 0;
let mal = 0;
function chequear(nombre, condicion, detalle) {
  if (condicion) {
    console.log(`✅ ${nombre}`);
    ok++;
  } else {
    console.log(`🔴 ${nombre}${detalle ? `\n     ${detalle}` : ""}`);
    mal++;
  }
}

const hace = (ms) => new Date(Date.now() - ms).toISOString();
const ORDERS = path.join(DIR, "orders.json");
const activos = () => JSON.parse(fs.readFileSync(ORDERS, "utf8")).filter((o) => !o.anulado);

function sembrar(pedidos) {
  fs.writeFileSync(ORDERS, JSON.stringify(pedidos));
}

console.log("\n── 1. Bogotá: nombre a medias, celular de relleno, dirección corta ──");
{
  sembrar([
    {
      id: "a1", fecha: hace(5 * 3600 * 1000), telefono_chat: "570000000101",
      nombre: "Cliente Bogota Prueba", celular: "3110000101", ciudad: "Bogotá",
      direccion: "Carrera 1 #2-3 casa 4, Conjunto Ejemplo II etapa I",
      talla: "L", color: "Rojo", pago: "anticipado", total: 68000, producto: "impermeable", unidades: 1,
      sin_confirmar: true, pago_verificado: true,
    },
  ]);
  const r = store.saveOrder({
    telefono_chat: "570000000101", nombre: "Cliente", celular: "3000000000", ciudad: "Bogotá",
    direccion: "Conjunto Ejemplo II", talla: "L", color: "rojo", pago: "anticipado",
    total: 68000, producto: "impermeable", unidades: 1,
  });
  chequear("no se crea un segundo pedido", activos().length === 1, `quedaron ${activos().length}`);
  chequear("se reconoce como el mismo pedido", r && r.duplicadoIgnorado === true);
  chequear("el pedido original no queda en revisión por esto", !activos()[0].pendiente_revision,
    activos()[0].motivo_precio);
  chequear("el celular real no se pisa con el de relleno", activos()[0].celular === "3110000101");
}

console.log("\n── 2. Pereira: dirección abreviada y en otro orden ──");
{
  sembrar([
    {
      id: "b1", fecha: hace(16 * 3600 * 1000), telefono_chat: "CO.111", nombre: "Cliente Pereira Prueba",
      celular: "3110000202", ciudad: "Pereira", direccion: "Mz-12 Cs-6 barrio Ejemplo, parque industrial",
      talla: "2XL", color: "Blanco", pago: "contraentrega", total: 82000, producto: "impermeable", unidades: 1,
      sin_confirmar: true,
    },
  ]);
  const r = store.saveOrder({
    telefono_chat: "CO.111", nombre: "Cliente", celular: "3110000202", ciudad: "Pereira",
    direccion: "Parque Industrial, barrio Ejemplo, Mz 12 Casa 6", talla: "2XL", color: "Blanco",
    pago: "contraentrega", total: 82000, producto: "impermeable", unidades: 1,
  });
  chequear("no se crea un segundo pedido", activos().length === 1, `quedaron ${activos().length}`);
  chequear("se reconoce como el mismo pedido", r && r.duplicadoIgnorado === true);
}

console.log("\n── 3. Lo que SÍ es otra persona u otra dirección sigue frenando ──");
{
  sembrar([
    {
      id: "c1", fecha: hace(2 * 3600 * 1000), telefono_chat: "570000000303", nombre: "Ana Prueba",
      celular: "3110000303", ciudad: "Cali", direccion: "Calle 10 # 5-20, barrio Centro",
      talla: "XL", color: "Azul", pago: "contraentrega", total: 82000, producto: "impermeable", unidades: 1,
      sin_confirmar: true,
    },
  ]);
  store.saveOrder({
    telefono_chat: "570000000303", nombre: "Pedro Otro", celular: "3110000404", ciudad: "Cali",
    direccion: "Carrera 80 # 12-40, barrio Sur", talla: "XL", color: "Azul",
    pago: "contraentrega", total: 82000, producto: "impermeable", unidades: 1,
  });
  const a = activos();
  chequear("otro destinatario de verdad deja los dos pedidos", a.length === 2, `quedaron ${a.length}`);
  chequear("y quedan marcados para revisión", a.every((o) => o.pendiente_revision === true));
}

console.log("\n── 4. Las piezas sueltas ──");
const m = store.mismoValorDeCampo;
chequear("un nombre a medias es el mismo", m("nombre", "Cliente", "Cliente Uno Prueba"));
chequear("'Pedro Pérez' NO es 'Ana Gómez'", !m("nombre", "Pedro Pérez", "Ana Gómez"));
chequear("3000000000 es relleno", m("celular", "3000000000", "3110000505"));
chequear("dos celulares reales distintos NO son iguales", !m("celular", "3110000404", "3110000505"));
chequear("'Calle 7 10a24' es 'Calle 7 # 10A-24'", m("direccion", "Calle 7 10a24", "Calle 7 # 10A-24"));
chequear("'Mz 2 Cs 22' es 'manzana 2 casa 22'", m("direccion", "Mz 2 Cs 22", "manzana 2, casa 22"));
chequear("'Calle 10 #5-20' NO es 'Calle 10 #5-21'", !m("direccion", "Calle 10 #5-20", "Calle 10 #5-21"));

console.log(`\n${ok} bien, ${mal} mal`);
process.exit(mal ? 1 : 0);
