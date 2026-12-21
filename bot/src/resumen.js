// ============================================================================
// RESUMEN DEL DÍA — la base del cierre y de los números del panel
//
// Todo se calcula en HORA DE BOGOTÁ (UTC−5). Es un detalle que ya costó errores
// en este proyecto: el servidor corre en UTC y a partir de las 19:00 de Bogotá
// ya es el día siguiente en UTC. Un cierre a las 5 de la tarde que use la fecha
// del servidor mezcla dos días.
// ============================================================================

const store = require("./store");

const TZ = "America/Bogota";

// ============================================================================
// 🧠 UN SOLO FORMATEADOR, NO UNO POR LLAMADA — 30-sep
//
// Esta función era una línea:
//     new Date(ms).toLocaleDateString("en-CA", { timeZone: TZ })
//
// 🔴 Y era la causa principal de que Render matara el bot por memoria (74
// reinicios). Pasarle `timeZone` a toLocaleDateString obliga a Node a construir
// un formateador de Intl NUEVO en cada llamada, con la tabla entera de la zona
// horaria adentro. El panel la llama miles de veces por recarga, y se recarga
// solo cada 45 segundos.
//
// Medido con 50.000 llamadas, que es el orden de una recarga del panel con
// 2.185 conversaciones:
//
//     como estaba:              +70 MB · 2.145 ms
//     reusando el formateador:   +0 MB ·    47 ms   ← 45× más rápido
//
// Se puede reusar porque el formateador NO guarda estado entre llamadas: es la
// tabla de la zona horaria, que no cambia. El resultado es idéntico y hay prueba
// que lo compara contra la implementación vieja, valor por valor.
// ============================================================================
const FMT_DIA = new Intl.DateTimeFormat("en-CA", {
  timeZone: TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Fecha YYYY-MM-DD en Bogotá a partir de un timestamp. */
function diaBogota(ms) {
  const d = new Date(ms);
  // ⚠️ DIFERENCIA DE COMPORTAMIENTO QUE HAY QUE TAPAR: con una fecha inválida
  // `toLocaleDateString` devolvía el texto "Invalid Date", pero `Intl.format`
  // LANZA un RangeError. Y sí llegan fechas inválidas: `panel.js` llama
  // `diaBogota(e?.esperaDesde || x.cuando || e?.atendidoAt)`, que da `undefined`
  // si los tres faltan. Sin esta guarda, el arreglo de memoria tumbaría el panel.
  if (Number.isNaN(d.getTime())) return "Invalid Date";
  return FMT_DIA.format(d);
}

function hoyBogota() {
  return diaBogota(Date.now());
}

function ayerBogota() {
  return diaBogota(Date.now() - 24 * 60 * 60 * 1000);
}

const fmtCOP = (n) => "$" + Number(n || 0).toLocaleString("es-CO").replace(/,/g, ".");

/** Cuántas unidades tiene un pedido, leyendo el producto. */
/**
 * La cantidad del pedido, con DE DÓNDE SALIÓ y si es confiable.
 *
 * ⛔ NO SE INVENTA DESDE EL PRECIO EN LOS PEDIDOS NUEVOS. El esquema ##ORDER##
 * ahora trae `unidades`, así que un pedido nuevo siempre lo dice. Deducirlo del
 * total era una conjetura disfrazada de dato: convertía cualquier pedido de
 * ≥$130.000 en "dos unidades", incluido uno de UNA unidad con el total mal.
 *
 * ⚠️ PERO LOS REGISTROS VIEJOS NO TIENEN EL CAMPO, y borrarles la cantidad
 * cambiaría la serie histórica hacia atrás. Para esos se conserva la deducción
 * por precio, marcada `cierta: false` para que se pueda distinguir de un dato.
 *
 * @returns {{uds:number, origen:string, cierta:boolean}}
 */
function cantidadDe(p) {
  const explicito = Number(p.unidades);
  if (Number.isFinite(explicito) && explicito > 0) {
    return { uds: explicito, origen: "declarada en el pedido", cierta: true };
  }

  const tallas = String(p.talla || "")
    .split(/\s*(?:,|\/|\+|\by\b)\s*/i)
    .map((s) => s.trim())
    .filter((s) => /^(xs|s|m|l|xl|2xl|3xl|xxl|xxxl|\d{1,2})$/i.test(s));
  if (tallas.length > 1) return { uds: tallas.length, origen: `${tallas.length} tallas`, cierta: true };

  const t = String(p.producto || "").toLowerCase();
  if (/\b3\b|tres/.test(t)) return { uds: 3, origen: "el texto del producto", cierta: true };
  if (/\b2\b|\bdos\b|x2|2x|promo 2|combo/.test(t)) {
    return { uds: 2, origen: "el texto del producto", cierta: true };
  }

  // Registro viejo, sin el campo: se deduce del total y se marca como incierto.
  if (Number(p.total) >= 130000) {
    return { uds: 2, origen: "deducida del total (registro anterior al campo unidades)", cierta: false };
  }
  return { uds: 1, origen: "no la declara", cierta: false };
}

function unidadesDe(p) {
  // Si el pedido lo dice, se le cree.
  const explicito = Number(p.unidades);
  if (Number.isFinite(explicito) && explicito > 0) return explicito;

  // ========================================================================
  // 🔴 LA TALLA NO ES UNA CANTIDAD (encontrado el 26-sep)
  //
  // Antes se miraba `producto + talla` junto, y el patrón traía `2x`. Resultado:
  // **una talla "2XL" se contaba como DOS UNIDADES**, y una "3XL" como tres.
  //
  // No es cosmético: `unidadesDe` alimenta la columna `unidades` del CSV y el KPI
  // de "share 2 uds" del panel — el número con el que se justifica el gancho del
  // combo. Cada cliente de talla 2XL o 3XL venía inflando ese share.
  //
  // Ahora la talla se lee como talla, y la cantidad sale del producto.
  // ========================================================================
  const tallas = String(p.talla || "")
    .split(/\s*(?:,|\/|\+|\by\b)\s*/i)
    .map((s) => s.trim())
    .filter((s) => /^(xs|s|m|l|xl|2xl|3xl|xxl|xxxl|\d{1,2})$/i.test(s));
  if (tallas.length > 1) return tallas.length;

  const t = String(p.producto || "").toLowerCase();
  if (/\b3\b|tres/.test(t)) return 3;
  if (/\b2\b|\bdos\b|x2|2x|promo 2|combo/.test(t)) return 2;
  // Si no dice nada, se deduce del total: la promo de 2 arranca en $137.000
  if (Number(p.total) >= 130000) return 2;
  return 1;
}

/**
 * Arma el resumen de un día.
 * @param {string} dia YYYY-MM-DD en Bogotá. Por defecto, hoy.
 */
// 🔴 26-oct (el panel dio 502): el panel llama a esto DOS veces (hoy y ayer) y
// cada llamada volvía a leer y parsear conversations.json COMPLETO. Con 6.000
// conversaciones (20 MB) eran 3 lecturas por apertura del panel y el pico de
// memoria llegaba a ~400 MB de los 512 de Render. Quien ya los tiene cargados los
// pasa en `datos` y no se vuelve a leer nada.
function delDia(dia = hoyBogota(), datos = null) {
  const todos = (datos && datos.pedidos) || store.todosLosPedidos();
  const pedidos = todos.filter((p) => diaBogota(new Date(p.fecha).getTime()) === dia);
  const convs = (datos && datos.convs) || store.todasLasConversaciones();

  let conversaciones = 0;
  let esperandoHumano = 0;
  let seguimientosSinRespuesta = 0;
  let mensajesCliente = 0;
  const telsDelDia = new Set();

  for (const [tel, c] of Object.entries(convs)) {
    if (tel.startsWith("prueba-")) continue;
    const msgs = c.messages || [];
    const delDia = msgs.filter((m) => diaBogota(m.at) === dia);
    if (delDia.length === 0) continue;
    // 🔴 21-dic: se contaba toda conversación con CUALQUIER mensaje del día, y los
    // seguimientos automáticos del bot (plantillas, "Te escribo por los
    // intercomunicadores…") también son mensajes. A las 10:30 a. m. el panel decía
    // 764 conversaciones y el cierre 2-3%, pero 513 eran solo seguimientos sin
    // respuesta: los clientes que de verdad escribieron eran 251. Una conversación
    // del día es una donde el CLIENTE escribió ese día, que es lo que se compara
    // con Meta. Los seguimientos sin respuesta se cuentan aparte.
    if (!delDia.some((m) => m.role === "user")) {
      seguimientosSinRespuesta++;
      continue;
    }
    conversaciones++;
    telsDelDia.add(tel);
    mensajesCliente += delDia.filter((m) => m.role === "user").length;
    if (c.paused) esperandoHumano++;
  }

  // 🔴 25-nov: un solo total que no es número ("[object Object]25100") volvía NaN
  // la suma entera y el panel mostraba $0 de recaudo. Lo que no es número no suma;
  // ese pedido sale marcado para revisar (motivo `total_invalido` en store.js).
  const ingresos = pedidos.reduce((s, p) => s + (Number.isFinite(Number(p.total)) ? Number(p.total) : 0), 0);
  const unidades = pedidos.reduce((s, p) => s + unidadesDe(p), 0);

  // Ciudades, para ver dónde se está vendiendo
  const ciudades = {};
  for (const p of pedidos) {
    const c = (p.ciudad || "sin ciudad").split(",")[0].trim();
    ciudades[c] = (ciudades[c] || 0) + 1;
  }
  const topCiudades = Object.entries(ciudades).sort((a, b) => b[1] - a[1]).slice(0, 6);

  return {
    dia,
    pedidos: pedidos.length,
    ingresos,
    unidades,
    ticketPromedio: pedidos.length ? Math.round(ingresos / pedidos.length) : 0,
    conversaciones,
    mensajesCliente,
    esperandoHumano,
    seguimientosSinRespuesta,
    // El cierre se topa en 100%. Puede pasar que haya más pedidos que
    // conversaciones del día: un cliente que escribió ayer y confirmó hoy
    // cuenta el pedido hoy pero su conversación no. Sin el tope, el panel
    // llegaba a mostrar "150%" — y un número imposible tira abajo la confianza
    // en todos los demás.
    cierre: conversaciones ? Math.min(100, (pedidos.length / conversaciones) * 100) : 0,
    // Se marca cuando pasa, para no esconder la inconsistencia.
    cierreTopado: conversaciones > 0 && pedidos.length > conversaciones,
    share2uds: pedidos.length
      ? (pedidos.filter((p) => unidadesDe(p) >= 2).length / pedidos.length) * 100
      : 0,
    topCiudades,
    detalle: pedidos,
  };
}

/** Texto corto para mandar por WhatsApp. Pensado para leerse en el celular. */
function textoCierre(dia = hoyBogota()) {
  // Una sola lectura para los dos días (ver `delDia`).
  const datos = { convs: store.todasLasConversaciones(), pedidos: store.todosLosPedidos() };
  const r = delDia(dia, datos);
  const ayer = delDia(ayerBogota(), datos);

  const flecha = (hoy, antes) => {
    if (!antes) return "";
    const d = ((hoy - antes) / antes) * 100;
    if (!isFinite(d) || Math.abs(d) < 1) return " (igual que ayer)";
    return d > 0 ? ` (▲${d.toFixed(0)}% vs ayer)` : ` (▼${Math.abs(d).toFixed(0)}% vs ayer)`;
  };

  const lineas = [
    `*CIERRE DEL DÍA · ${r.dia}* 🏍️`,
    ``,
    `📦 Pedidos: *${r.pedidos}*${flecha(r.pedidos, ayer.pedidos)}`,
    `💰 Recaudo: *${fmtCOP(r.ingresos)}*${flecha(r.ingresos, ayer.ingresos)}`,
    `🎽 Unidades: ${r.unidades}`,
    `🎟️ Ticket promedio: ${fmtCOP(r.ticketPromedio)}`,
    ``,
    `💬 Conversaciones: ${r.conversaciones}`,
    `📊 Cierre: ${r.cierre.toFixed(1)}%`,
    `👥 Share 2 unidades: ${r.share2uds.toFixed(0)}%`,
  ];

  if (r.esperandoHumano > 0) {
    lineas.push(``, `⚠️ *${r.esperandoHumano} chat(s) esperando que respondas vos*`);
  }

  if (r.topCiudades.length) {
    lineas.push(``, `📍 Ciudades: ` + r.topCiudades.map(([c, n]) => `${c} (${n})`).join(", "));
  }

  if (r.detalle.length) {
    lineas.push(``, `*Pedidos de hoy:*`);
    for (const p of r.detalle.slice(0, 15)) {
      lineas.push(
        `• ${p.nombre || "sin nombre"} — ${(p.ciudad || "").split(",")[0]} — ${p.talla || "?"}/${p.color || "?"} — *${fmtCOP(p.total)}*`
      );
    }
    if (r.detalle.length > 15) lineas.push(`…y ${r.detalle.length - 15} más. Miralos en el panel.`);
  } else {
    lineas.push(``, `Todavía no entró ningún pedido hoy.`);
  }

  return lineas.join("\n");
}

/** Pedidos en CSV, para abrir en Excel o guardar como respaldo propio. */
function pedidosCSV() {
  const pedidos = store.todosLosPedidos();
  // Las dos últimas columnas son la atribución: de qué anuncio salió la venta.
  // Con esto el CSV se puede cruzar contra el gasto por anuncio de Meta Ads y
  // sacar el CPA REAL por anuncio — no el costo por conversación, que es lo
  // único que se podía ver hasta ahora.
  // 🚦 `estado` va PRIMERO y no al final, a propósito: este CSV se abre para
  // armar guías, y una fila que se ve igual que las demás se despacha igual que
  // las demás. Si el pedido necesita revisión tiene que verse en la primera
  // columna, antes de leer el nombre.
  //
  // ⚠️ La fila NO se borra: un pedido real con un número mal escrito sigue siendo
  // una venta, y esconderlo sería perderla. Se marca, no se oculta.
  const cab = ["estado", "revisar_porque", "fecha", "dia_bogota", "nombre", "celular", "ciudad", "direccion", "talla", "color", "pago", "unidades", "unidades_origen", "total", "total_esperado", "anuncio_id", "anuncio_origen", "producto", "banda", "transportadora_exigida"];
  // 📻 `producto` y `banda` (23-oct) van AL FINAL para no correr ninguna columna existente.
  // El informe de CPA clasificaba el producto por la FORMA del total, y los radios
  // ($99.000 · $169.000 · $229.000) caen justo en los rangos del Q58. Con el id del
  // producto ya no se adivina. La banda es la de la cotización: los radios tienen
  // envío gratis, así que el total ya no dice a qué banda fue.
  const filas = pedidos.map((p) => {
    const q = (v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
    const revisar = store.textoDeRevision(p);
    return [
      p.anulado ? "ANULADO" : revisar ? "🔴 REVISAR" : "LISTO",
      revisar,
      p.fecha,
      diaBogota(new Date(p.fecha).getTime()),
      p.nombre,
      p.celular || p.telefono_chat,
      p.ciudad,
      p.direccion,
      p.talla,
      p.color,
      p.pago,
      cantidadDe(p).uds,
      cantidadDe(p).cierta ? cantidadDe(p).origen : `⚠️ ${cantidadDe(p).origen}`,
      p.total,
      p.total_esperado == null ? "" : p.total_esperado,
      p.anuncio_id || "",
      p.anuncio_origen || "",
      p.producto || "",
      p.cotizacion_banda || "",
      p.revisa_antes_de_pagar ? "interrapidisimo (revisa antes de pagar)" : "",
    ].map(q).join(",");
  });
  return [cab.join(","), ...filas].join("\n");
}

module.exports = { delDia, textoCierre, pedidosCSV, hoyBogota, ayerBogota, fmtCOP, unidadesDe, cantidadDe, diaBogota };
