// Almacenamiento simple en archivos JSON (suficiente para el MVP).
// Guarda conversaciones, pedidos y estado de "pausa" (cuando un humano toma el chat).
const fs = require("fs");
const path = require("path");
const cotizacion = require("./cotizacion");
// Para la regla "producto_no_cuadra": reutiliza la MISMA detección que decide el
// producto de la conversación, así no hay dos listas de palabras que se separen.
// No hay ciclo: catalogo solo depende de fletes.
const catalogo = require("./catalogo");
const direccion = require("./direccion");

// ============================================================================
// 🔴 DÓNDE SE GUARDAN LOS DATOS — LO MÁS IMPORTANTE DE ESTE ARCHIVO
//
// Por defecto esto escribe en `bot/data`, que en Render vive en el disco del
// contenedor y es EFÍMERO: cada despliegue lo borra. Con eso se perdían las
// conversaciones Y LOS PEDIDOS.
//
// ✅ LA SOLUCIÓN: un DISCO PERSISTENTE de Render montado en /var/data, y
//    DATA_DIR=/var/data en las variables de entorno. El disco sobrevive a los
//    despliegues, los reinicios y los cambios de código.
//
// Cómo se configura (una sola vez):
//   Render → el servicio → Settings → Disks → Add Disk
//     Name: datos · Mount Path: /var/data · Size: 1 GB
//   Y en Environment: DATA_DIR=/var/data
//
// ⚠️ Si DATA_DIR no está puesto, el bot arranca igual pero AVISA en el log que
//    los datos son temporales. No falla en silencio.
// ============================================================================
const DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");

if (!process.env.DATA_DIR) {
  console.warn(
    "⚠️  DATA_DIR no está configurado: los pedidos se guardan en disco EFÍMERO y " +
      "se borran en el próximo despliegue. Montá un disco persistente en Render y " +
      "poné DATA_DIR=/var/data."
  );
} else {
  // Neutral a propósito: acá todavía no se sabe si hay un disco montado, solo
  // que la variable está puesta. La comprobación de verdad la hace
  // estadoDelDisco() al arrancar. Antes esta línea decía "disco persistente" y
  // era la misma mentira que el aviso del panel.
  console.log(`💾 Datos en: ${DIR} (sin comprobar todavía si es un disco montado)`);
}
const CONV_FILE = path.join(DIR, "conversations.json");
// ============================================================================
// 🧠 EL ARCHIVO DE CONVERSACIONES VIEJAS — 14-oct
//
// DE DÓNDE SALE. Render mató el proceso 9 veces en 4 horas. La medición con los
// datos reales (11.000 conversaciones, 32 MB) fue brutal:
//
//     UN mensaje que entra  ->  290 ms y 164 MB de RSS
//
// Porque `pushMsg` lee los 32 MB completos, los parsea, agrega UNA línea y
// reescribe los 32 MB enteros. Con el techo de heap en 268 MB y el contenedor
// en 512 MB, dos mensajes a la vez lo matan. El propio /health ya lo avisaba:
// *"conversations.json pasa los 15 MB: cada mensaje lo lee y lo reescribe
// completo. Ese es el techo de memoria"*.
//
// 🔑 LA SOLUCIÓN NO ES BORRAR, ES MOVER DE CAJÓN. Las conversaciones sin
// actividad reciente se pasan a un segundo archivo que casi nunca se toca. El
// archivo activo baja de 32 MB a ~6 MB, y con él el costo de cada mensaje.
//
// ⚠️ LO QUE NO SE PUEDE PERDER AL MOVER, y por qué cada cosa:
//   · `noMolestar` — le prometimos no escribirle más. Si un archivado vuelve a
//     escribir y la marca no viaja con él, el bot le empieza a vender otra vez.
//     Por eso getConv y pushMsg lo TRAEN DE VUELTA completo en vez de arrancar
//     una conversación nueva. Es la regla más importante de todo este bloque.
//   · el historial — el buscador tiene que seguir encontrando a un cliente de
//     hace un mes (`todasLasConversaciones({ incluirArchivo: true })`).
//   · nada de pedidos ni guías: viven en otros archivos y no se tocan.
//
// Los seguimientos van hasta 47 h, así que una ventana de 7 días no corta
// ninguno.
// ============================================================================
const ARCHIVO_FILE = path.join(DIR, "conversations-archivo.json");

// ============================================================================
// 🔴 31-OCT: LA CAUSA DEL CICLO DE "OUT OF MEMORY"
//
// `getConv` de un número que NO está en las activas —o sea, CADA LEAD NUEVO—
// leía y parseaba el archivo histórico COMPLETO (~45-60 MB) solo para descubrir
// que ese número no estaba ahí. El archivo crece para siempre, así que cada
// semana el primer mensaje de un cliente nuevo costaba más memoria. Al arrancar
// después de una caída, WhatsApp entrega juntos los mensajes acumulados y
// varios leads nuevos a la vez superaban los 512 MB: caída, más mensajes
// acumulados, caída otra vez.
//
// 🔑 Un ÍNDICE con solo los números archivados (unos KB). Se consulta en memoria;
// el archivo pesado se lee únicamente si el número de verdad está archivado.
// ============================================================================
const INDICE_FILE = path.join(DIR, "conversations-archivo-indice.json");
// ============================================================================
// 🔴 1-NOV: EL ARCHIVO ÚNICO YA NO SE PUEDE LEER ENTERO
//
// El bot se caía por memoria a los 20 s de arrancar, cuando el archivado leía
// conversations-archivo.json completo (~60 MB). Parsear eso en el heap de 268 MB
// de Render ya no cabe. Solución: el histórico pasa a LOTES chicos en una
// carpeta, y nada vuelve a leerlo entero:
//   · archivar  → escribe UN lote nuevo con lo que se mueve (no lee nada viejo)
//   · índice    → { teléfono: lote } — dice dónde está cada uno, sin abrir nada
//   · recuperar → lee SOLO el lote de ese teléfono
//   · el archivo único viejo se parte en lotes UNA vez, leyéndolo por pedazos
//     (sin JSON.parse del total), y se deja renombrado como respaldo.
// ============================================================================
const LOTES_DIR = path.join(DIR, "conversaciones-archivo");
const POR_LOTE = 800;
let indiceArchivo = null; // { tel: "lote-....json" }

function nombreDeLote() {
  return `lote-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.json`;
}
function escribirLote(objeto) {
  if (!fs.existsSync(LOTES_DIR)) fs.mkdirSync(LOTES_DIR, { recursive: true });
  const nombre = nombreDeLote();
  const file = path.join(LOTES_DIR, nombre);
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(objeto));
  fs.renameSync(tmp, file);
  return nombre;
}
function leerLote(nombre) {
  return readJSON(path.join(LOTES_DIR, nombre), {});
}

/**
 * Parte el archivo único viejo en lotes SIN parsearlo entero: lo lee de a 1 MB
 * y recorre el JSON a mano, separando cada conversación de primer nivel. En
 * memoria solo hay un pedazo del archivo y un lote a la vez.
 */
function migrarArchivoUnico() {
  if (!fs.existsSync(ARCHIVO_FILE)) return 0;
  const { StringDecoder } = require("string_decoder");
  const fd = fs.openSync(ARCHIVO_FILE, "r");
  const buf = Buffer.alloc(1024 * 1024);
  const dec = new StringDecoder("utf8");
  let profundidad = 0, enCadena = false, escape = false;
  let clave = null, capturandoClave = false, claveCruda = "";
  let valor = null; // pedazos del valor actual
  let lote = {}, enLote = 0, total = 0;
  const vaciar = () => {
    if (!enLote) return;
    const nombre = escribirLote(lote);
    for (const t of Object.keys(lote)) indiceArchivo[t] = nombre;
    lote = {};
    enLote = 0;
  };
  let n;
  while ((n = fs.readSync(fd, buf, 0, buf.length, null)) > 0) {
    const txt = dec.write(buf.subarray(0, n));
    let desde = valor ? 0 : -1;
    for (let i = 0; i < txt.length; i++) {
      const ch = txt[i];
      if (enCadena) {
        if (capturandoClave && !(ch === '"' && !escape)) claveCruda += ch;
        if (escape) escape = false;
        else if (ch === "\\") escape = true;
        else if (ch === '"') {
          enCadena = false;
          if (capturandoClave) {
            capturandoClave = false;
            clave = JSON.parse('"' + claveCruda + '"');
          }
        }
        continue;
      }
      if (ch === '"') {
        enCadena = true;
        if (profundidad === 1 && !valor && clave === null) {
          capturandoClave = true;
          claveCruda = "";
        }
        continue;
      }
      if (ch === "{" || ch === "[") {
        profundidad++;
        if (profundidad === 2 && clave !== null && !valor) {
          valor = [];
          desde = i;
        }
      } else if (ch === "}" || ch === "]") {
        profundidad--;
        if (profundidad === 1 && valor) {
          valor.push(txt.slice(desde, i + 1));
          try {
            lote[clave] = JSON.parse(valor.join(""));
            enLote++;
            total++;
          } catch (e) {
            console.error(`🔴 Migración del archivo: no se pudo leer ${clave}: ${e.message}`);
          }
          valor = null;
          clave = null;
          desde = -1;
          if (enLote >= POR_LOTE) vaciar();
        }
      }
    }
    if (valor && desde >= 0) valor.push(txt.slice(desde));
  }
  fs.closeSync(fd);
  vaciar();
  fs.renameSync(ARCHIVO_FILE, `${ARCHIVO_FILE}.migrado-${Date.now()}`);
  console.log(`📦 Archivo histórico partido en lotes: ${total} conversaciones. El original quedó como respaldo.`);
  return total;
}

function archivados() {
  // existsSync es barato: si apareció un archivo único (restaurado de un
  // respaldo, o una versión vieja del bot escribió uno), se vuelve a partir.
  if (indiceArchivo && !fs.existsSync(ARCHIVO_FILE)) return indiceArchivo;
  if (!indiceArchivo) {
    const guardado = readJSON(INDICE_FILE, null);
    // Un índice de la versión del 31-oct era una lista: se descarta y se rearma.
    indiceArchivo = guardado && !Array.isArray(guardado) && typeof guardado === "object" ? guardado : {};
  }
  if (fs.existsSync(ARCHIVO_FILE)) {
    try {
      migrarArchivoUnico();
    } catch (e) {
      console.error(`🔴 No se pudo partir el archivo histórico: ${e.message}`);
    }
  }
  guardarIndice();
  return indiceArchivo;
}
function estaArchivado(phone) {
  return Object.prototype.hasOwnProperty.call(archivados(), String(phone));
}
function guardarIndice() {
  try {
    const tmp = `${INDICE_FILE}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(indiceArchivo || {}));
    fs.renameSync(tmp, INDICE_FILE);
  } catch (e) {
    console.error(`🔴 No se pudo guardar el índice del archivo: ${e.message}`);
  }
}

/** Una conversación archivada, leyendo SOLO su lote. null si no está. */
function leerArchivada(phone) {
  const lote = archivados()[String(phone)];
  if (!lote) return null;
  return leerLote(lote)[String(phone)] || null;
}

// Cuántos días de inactividad antes de archivar. Se puede subir sin tocar
// código si hace falta más historia en caliente, pero cada día son ~315
// conversaciones más en el archivo que se reescribe por mensaje.
// 🔴 31-oct: 7 → 4 días por defecto. El bot cayó en un ciclo de "out of memory"
// y el archivo activo es lo que cada mensaje lee entero. El seguimiento más largo
// es a 44-47 h y la ventana de plantilla a 72 h: 4 días no corta ninguno.
const DIAS_ACTIVAS = Math.max(1, Number(process.env.DIAS_CONVERSACIONES_ACTIVAS) || 4);
const ORDERS_FILE = path.join(DIR, "orders.json");
const GUIAS_FILE = path.join(DIR, "guias-enviadas.json");
const FALLOS_FILE = path.join(DIR, "fallos-entrega.json");
const PLANES_FILE = path.join(DIR, "planes.json");
const MARCADOR_FILE = path.join(DIR, "marcador-disco.json");

const MAX_MSGS = 24; // historial máximo por cliente que enviamos a la IA

function ensure() {
  if (!fs.existsSync(DIR)) fs.mkdirSync(DIR, { recursive: true });
  if (!fs.existsSync(CONV_FILE)) fs.writeFileSync(CONV_FILE, "{}");
  if (!fs.existsSync(ORDERS_FILE)) fs.writeFileSync(ORDERS_FILE, "[]");
  if (!fs.existsSync(GUIAS_FILE)) fs.writeFileSync(GUIAS_FILE, "{}");
}
// ============================================================================
// 🔴 POR QUÉ LA LECTURA Y LA ESCRITURA SON MÁS LARGAS DE LO QUE PARECE
//
// Estas dos funciones eran una línea cada una, y entre las dos había un camino
// que borraba los pedidos SIN UNA SOLA LÍNEA DE LOG. Los dos bugs son
// independientes del disco de Render: pasan igual con el disco montado.
//
//   1. writeFileSync NO es atómico. Render manda SIGTERM en cada despliegue y
//      el proceso puede morir A MITAD de escribir. El archivo queda TRUNCADO.
//   2. Un JSON truncado no parsea, y readJSON devolvía el fallback EN SILENCIO
//      (un [] vacío). El bot seguía como si no hubiera pedidos, y el siguiente
//      writeJSON PISABA el archivo con esa lista vacía.
//
// O sea: los datos se perdían dos veces, y la segunda era la definitiva.
// Se arregla de los dos lados: rename atómico al escribir, y al leer nunca
// tirar a la basura un archivo que existe pero no se entiende.
// ============================================================================

function readJSON(file, fallback) {
  let crudo;
  try {
    crudo = fs.readFileSync(file, "utf8");
  } catch {
    // No existe todavía: es lo normal la primera vez. No hay nada que avisar.
    return fallback;
  }
  try {
    return JSON.parse(crudo);
  } catch (e) {
    // El archivo EXISTE pero está corrupto (truncado a mitad de escritura, casi
    // siempre). Antes esto devolvía el fallback calladito. Ahora se guarda una
    // copia intacta ANTES de que el próximo writeJSON la pise, y se grita.
    const roto = `${file}.roto-${Date.now()}`;
    try {
      fs.copyFileSync(file, roto);
    } catch (e2) {
      console.error(`🔴 Tampoco se pudo respaldar el archivo corrupto: ${e2.message}`);
    }
    console.error(
      `🔴 ${path.basename(file)} ESTÁ CORRUPTO y no se pudo leer (${e.message}).\n` +
        `   Copia sin tocar en: ${roto}\n` +
        "   Los pedidos también están en el log como PEDIDO_JSON: se recuperan de ahí.\n" +
        "   ⚠️ El bot sigue atendiendo, pero arranca con la lista vacía."
    );
    return fallback;
  }
}

function writeJSON(file, data) {
  // Escritura ATÓMICA: se escribe completo en un temporal y después se cambia
  // el nombre. rename() dentro del mismo sistema de archivos es atómico, así
  // que el archivo final NUNCA existe a medias. Si el proceso muere a mitad, lo
  // que queda incompleto es el .tmp, y el bueno sigue intacto.
  const tmp = `${file}.tmp`;
  const texto = JSON.stringify(data, null, 2);
  try {
    fs.writeFileSync(tmp, texto);
    fs.renameSync(tmp, file);
  } catch (e) {
    // Si falla el rename, limpiar el temporal para no dejar basura acumulándose
    // en el disco (que es de 1 GB y pago).
    try { fs.unlinkSync(tmp); } catch {}
    throw e;
  }
  // 🔔 28-dic: por acá pasa TODO pedido, venga del bot o cargado a mano. El aviso
  // al celular nunca puede tumbar el guardado.
  if (file === ORDERS_FILE) {
    try { require("./avisos").pedidosEscritos(data); } catch (e) { console.warn(`⚠️ Avisos: ${e.message}`); }
  }
}

/** La última señal de vida de una conversación, para decidir si se archiva. */
function ultimaActividad(c) {
  if (!c) return 0;
  const msgs = c.messages || [];
  const ultimoMsg = msgs.length ? Number(msgs[msgs.length - 1].at || 0) : 0;
  return Math.max(
    Number(c.ultimoDelCliente || 0),
    Number(c.ultimaRespuestaHumana || 0),
    Number(c.atendidoAt || 0),
    ultimoMsg
  );
}

/**
 * 🔙 TRAE UNA CONVERSACIÓN DE VUELTA DEL ARCHIVO, si está allá.
 *
 * 🔴 ESTO ES LO QUE EVITA EL DAÑO GRANDE. Sin esto, un cliente archivado que
 * vuelve a escribir arrancaría una conversación EN BLANCO: se perdería su
 * `noMolestar` —y el bot le volvería a vender a alguien que pidió que no le
 * escribieran—, su historial y su atribución al anuncio.
 *
 * Devuelve el registro ya movido al archivo activo, o null si no estaba.
 */
function recuperarDelArchivo(phone, activasYaLeidas) {
  try {
    // 🔑 Sin índice no se abre nada; con índice, solo el lote de ese teléfono.
    if (!estaArchivado(phone)) return null;
    const c = leerArchivada(phone);
    if (!c) return null;
    const activas = activasYaLeidas || readJSON(CONV_FILE, {});
    activas[phone] = c;
    // Primero el activo; después se saca del índice. Si falla en el medio, queda
    // en los dos lados y el activo gana: no se pierde nada.
    writeJSON(CONV_FILE, activas);
    delete archivados()[String(phone)];
    guardarIndice();
    console.log(`🔙 ${phone} volvió a escribir: su conversación se recuperó del archivo.`);
    return c;
  } catch (e) {
    console.error(`🔴 No se pudo recuperar del archivo a ${phone}: ${e.message}`);
    return null;
  }
}

function getConv(phone) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  if (all[phone]) return all[phone];
  // No está en las activas: puede estar archivada. Se trae de vuelta.
  const recuperada = recuperarDelArchivo(phone, all);
  return recuperada || { messages: [], paused: false };
}
// ============================================================================
// 👤 QUIÉN CONTESTÓ: EL BOT O EL DUEÑO (25-sep)
//
// DE DÓNDE SALE, en palabras del dueño:
//
//   "hay muchos chats que ya los abrí y yo les respondí, entonces debería haber
//    un sistema para saber qué he hecho yo, ya entré, y tu intervención también"
//
// 🔴 EL PROBLEMA ERA QUE NO SE PODÍA SABER. `/responder` guardaba la respuesta
// del dueño con `role: "assistant"`, exactamente igual que las del bot, así que
// en el historial las dos son indistinguibles. Sin eso no hay forma de calcular
// "este chat ya lo atendí" ni de mostrar quién hizo qué.
//
// 🔑 POR QUÉ NO SE CAMBIA EL `role`: ese campo va tal cual a la IA, y los roles
// válidos son "user" y "assistant". Meter un "human" rompería la llamada al
// modelo. Así que el rol NO se toca y la marca va en un campo aparte, `por`.
// Para la IA sigue siendo el negocio hablando, que es lo correcto: el bot tiene
// que ver lo que dijo el dueño para no repetirlo ni contradecirlo.
// ============================================================================
function pushMsg(phone, role, content, extra) {
  ensure();
  let all = readJSON(CONV_FILE, {});
  // 🔙 Si no está en las activas, puede estar archivada: se trae de vuelta ANTES
  // de agregar el mensaje. Si no, se arrancaría una conversación en blanco y se
  // perdería su `noMolestar` (ver recuperarDelArchivo).
  if (!all[phone]) {
    const recuperada = recuperarDelArchivo(phone, all);
    if (recuperada) all = readJSON(CONV_FILE, {});
  }
  const c = all[phone] || { messages: [], paused: false };
  c.messages.push({ role, content, at: Date.now(), ...(extra || null) });
  // Si contestó una persona, se anota aparte del historial de mensajes: ese
  // historial está topeado en MAX_MSGS y se va recortando, y la marca de "ya lo
  // atendí" no puede desaparecer porque el cliente escribió 24 mensajes.
  if (extra && extra.por === "humano") {
    c.ultimaRespuestaHumana = Date.now();
  }
  if (c.messages.length > MAX_MSGS) c.messages = c.messages.slice(-MAX_MSGS);
  // Marca de tiempo del ULTIMO mensaje DEL CLIENTE. De aqui salen las dos ventanas:
  //   - 24h: mientras este abierta se puede escribir texto libre
  //   - 72h: la ventana gratis que abre el anuncio Click-to-WhatsApp
  if (role === "user") {
    c.ultimoDelCliente = Date.now();
    // 📊 ANTES de reiniciar el contador: si había un seguimiento esperando
    // respuesta, ESTE mensaje es la respuesta. Se anota en el historial
    // acumulativo (que no se borra) y se cierra la espera para no contarlo dos
    // veces si el cliente manda varios mensajes seguidos.
    if (c.segEsperaRta) {
      c.segRespondio = c.segRespondio || {};
      c.segRespondio[c.segEsperaRta] = (c.segRespondio[c.segEsperaRta] || 0) + 1;
      delete c.segEsperaRta;
    }
    // si el cliente vuelve a escribir, el contador de seguimientos se reinicia:
    // ya no es un lead frio, esta conversando otra vez
    c.seguimientos = 0;
  }
  all[phone] = c;
  writeJSON(CONV_FILE, all);
}

/**
 * Borra una conversación. La usa el endpoint /probar para arrancar un caso de
 * prueba desde cero sin arrastrar el historial de la prueba anterior.
 * ⚠️ Solo se invoca con teléfonos ficticios ("prueba-*"): no se usa para
 * borrar clientes reales.
 */
function borrarConversacion(phone) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  delete all[phone];
  writeJSON(CONV_FILE, all);
  // También del archivo: si no, una conversación de prueba archivada volvería a
  // aparecer al recuperarse y la prueba siguiente arrancaría con historial.
  if (!estaArchivado(phone)) return;
  delete archivados()[String(phone)];
  guardarIndice();
}

// ---------------------------------------------------------------------------
// SEGUIMIENTO DE LOS QUE NO COMPRARON (ventana gratis de 72h · seccion 0-BC)
// ---------------------------------------------------------------------------

/** Marca que este cliente ya hizo pedido: no se le vuelve a escribir. */
function marcarComprado(phone) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone] || { messages: [], paused: false };
  c.compro = true;
  all[phone] = c;
  writeJSON(CONV_FILE, all);
}

/** Registra que se le mandó un seguimiento (para no repetir ni pasarse de 3). */
function registrarSeguimiento(phone) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone] || { messages: [], paused: false };
  c.seguimientos = (c.seguimientos || 0) + 1;
  c.ultimoSeguimiento = Date.now();
  all[phone] = c;
  writeJSON(CONV_FILE, all);
}

// ============================================================================
// 🔴 RECLAMAR EL TURNO ANTES DE MANDAR, NO DESPUÉS
//
// DE DÓNDE SALE (24-sep): el seguimiento mandaba primero y registraba después:
//
//     await sendText(phone, TEXTO_1);      // ~1 segundo de red
//     store.registrarSeguimiento(phone);   // recién acá queda anotado
//
// Durante ese segundo, el cliente sigue apareciendo como "no le hemos escrito".
// Si otra corrida entra en esa ventana, le manda el MISMO mensaje otra vez.
//
// Y no es hipotético: el dueño abrió /seguimiento/correr a mano mientras el reloj
// automático corre cada 30 minutos, y en los logs de esa noche aparecieron dos
// identificadores de instancia distintos. Con dos procesos leyendo el mismo disco,
// los dos ven `seguimientos: 0` y los dos mandan.
//
// Un cliente que recibe el mismo mensaje de marketing dos veces es una queja y un
// golpe a la calificación del número — que es lo único que no se puede comprar de
// vuelta.
//
// LA SOLUCIÓN: comparar-y-guardar. Se exige que el contador esté EXACTAMENTE en
// el valor esperado; si otra corrida ya lo subió, esta se retira sin mandar.
//
// ⚠️ No es un candado perfecto (no hay bloqueo de archivo), pero reduce la ventana
// de riesgo de ~1 segundo de red a unos milisegundos de disco.
//
// ⚠️ Y SE RECLAMA ANTES DE MANDAR A PROPÓSITO: si el envío falla después, se
// pierde UN seguimiento. Eso es mucho más barato que mandarlo dos veces.
// ============================================================================

/**
 * Reserva el turno de seguimiento si nadie más lo tomó.
 * @param {string} phone
 * @param {number} esperados cuántos seguimientos creíamos que tenía
 * @returns {boolean} true si quedó reservado para nosotros
 */
function reclamarSeguimiento(phone, esperados, paso) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone];
  if (!c) return false;
  if ((c.seguimientos || 0) !== esperados) return false; // otra corrida se adelantó
  c.seguimientos = esperados + 1;
  c.ultimoSeguimiento = Date.now();

  // ==========================================================================
  // 📊 EL REGISTRO PARA MEDIR — SEPARADO DEL CONTADOR, Y NO SE BORRA
  //
  // `seguimientos` NO sirve para medir: cuando el cliente contesta se reinicia a
  // 0 (ver pushMsg), porque deja de ser un lead frío. Eso está bien para decidir
  // a quién escribirle, pero para medir es al revés: borra justo a los que SÍ
  // respondieron, o sea los éxitos. Medir con ese contador daría que el
  // seguimiento no sirve nunca.
  //
  // Así que el historial va aparte y es acumulativo:
  //   segPorPaso ....... cuántas veces se mandó cada paso
  //   segPasoReciente .. el último paso que se le mandó (para atribuir la venta)
  //   segEsperaRta ..... paso pendiente de saber si contestó (pushMsg lo resuelve)
  // ==========================================================================
  const n = Number(paso) || 0;
  if (n >= 1) {
    c.segPorPaso = c.segPorPaso || {};
    c.segPorPaso[n] = (c.segPorPaso[n] || 0) + 1;
    c.segPasoReciente = n;
    c.segEsperaRta = n;
  }

  all[phone] = c;
  writeJSON(CONV_FILE, all);
  return true;
}

/**
 * 📋 Reserva el rescate de ESTE cuadro de confirmación (24-nov). Comparar y
 * guardar, igual que `reclamarSeguimiento`: si ya hay un rescate anotado para
 * el mismo cuadro, otra pasada se adelantó y esta no manda. Ver rescate-cuadro.js.
 * @returns {boolean} true si quedó reservado para nosotros
 */
function reclamarRescateCuadro(phone, cuadroAt) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone];
  if (!c) return false;
  if (c.rescateCuadro && Number(c.rescateCuadro.cuadroAt) === Number(cuadroAt)) return false;
  c.rescateCuadro = { cuadroAt: Number(cuadroAt), enviadoAt: Date.now() };
  all[phone] = c;
  writeJSON(CONV_FILE, all);
  return true;
}

/**
 * 🔧 Repara los totales "[object Object]N" que guardó /pedido-manual (bug del
 * 24-nov: sumaba el objeto de `precioDe` con el flete N). El total correcto es
 * el precio del producto para esas unidades + N. Solo toca ese patrón exacto, y
 * deja anotado qué tenía antes.
 */
function repararTotalesRotos() {
  ensure();
  const orders = readJSON(ORDERS_FILE, []);
  const catalogo = require("./catalogo");
  let reparados = 0;
  const detalle = [];
  for (const o of orders) {
    const m = String((o && o.total) ?? "").match(/^\[object Object\](\d+)$/);
    if (!m) continue;
    const uds = Math.max(1, Number(o.unidades) || 1);
    const precio = catalogo.precioDe(o.producto, uds);
    const base = precio && !precio.fueraDeTabla ? Number(precio.precio) : NaN;
    if (!Number.isFinite(base)) continue; // sin precio conocido queda para revisar a mano
    o.total_antes_de_reparar = o.total;
    o.total = base + Number(m[1]);
    reparados++;
    detalle.push({ id: o.id, total: o.total });
  }
  if (reparados) writeJSON(ORDERS_FILE, orders);
  return { reparados, detalle };
}

/**
 * 🧪 Anota a qué grupo de la prueba de descuento entró el cliente (A control,
 * B promo) y qué se le ofreció. No se pisa: la primera vez es la que cuenta.
 * Ver oferta-seguimiento.js.
 */
function guardarPruebaDescuento(phone, registro) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone];
  if (!c || c.pruebaDescuento) return false;
  c.pruebaDescuento = registro;
  all[phone] = c;
  writeJSON(CONV_FILE, all);
  return true;
}

/**
 * 🧪 Resultado de la prueba: por grupo, cuántos entraron, cuántos compraron
 * DESPUÉS del mensaje y cuánta plata entró. Compra = pedido no anulado y no
 * `sin_confirmar` de ese chat, con fecha posterior al envío.
 */
function estadisticasPruebaDescuento() {
  ensure();
  const todas = readJSON(CONV_FILE, {});
  const pedidos = readJSON(ORDERS_FILE, []);
  const r = {
    A: { grupo: "control (texto normal)", enviados: 0, compraron: 0, ventas: 0 },
    B: { grupo: "promo solo por hoy", enviados: 0, compraron: 0, ventas: 0, alPrecioPromo: 0 },
  };
  for (const [tel, c] of Object.entries(todas)) {
    const p = c && c.pruebaDescuento;
    if (!p || !r[p.grupo]) continue;
    const g = r[p.grupo];
    g.enviados++;
    const desde = Number(p.enviadoEl || 0);
    const suyos = pedidos.filter(
      (o) =>
        o && String(o.telefono_chat) === String(tel) && !o.anulado && !o.sin_confirmar &&
        Date.parse(o.fecha || o.creado || 0) > desde
    );
    if (suyos.length) {
      g.compraron++;
      for (const o of suyos) {
        const t = Number(o.total) || 0;
        g.ventas += t;
        if (p.grupo === "B" && p.total && t === Number(p.total)) g.alPrecioPromo++;
      }
    }
  }
  for (const g of Object.values(r)) {
    g.tasaCompra = g.enviados ? Math.round((g.compraron / g.enviados) * 1000) / 10 : 0;
    g.ventasPorEnviado = g.enviados ? Math.round(g.ventas / g.enviados) : 0;
  }
  return r;
}

/** Anota que este cliente compró después del paso N de seguimiento. */
function marcarCompraDeSeguimiento(phone, paso) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone];
  if (!c) return;
  c.segCompro = c.segCompro || {};
  c.segCompro[paso] = (c.segCompro[paso] || 0) + 1;
  all[phone] = c;
  writeJSON(CONV_FILE, all);
}

/**
 * Cuenta, sumando todas las conversaciones, qué pasó con cada paso.
 * Es la respuesta a "¿sirve el seguimiento, y cuál de los toques sirve?".
 */
function estadisticasSeguimiento() {
  ensure();
  const todas = readJSON(CONV_FILE, {});
  const r = {};
  for (const n of [1, 2, 3]) r[n] = { enviados: 0, respondieron: 0, compraron: 0 };
  for (const k in todas) {
    const c = todas[k] || {};
    const porPaso = c.segPorPaso || {};
    for (const n of [1, 2, 3]) {
      if (porPaso[n]) r[n].enviados += porPaso[n];
      if (c.segRespondio && c.segRespondio[n]) r[n].respondieron += c.segRespondio[n];
      if (c.segCompro && c.segCompro[n]) r[n].compraron += c.segCompro[n];
    }
  }
  for (const n of [1, 2, 3]) {
    const p = r[n];
    p.tasaRespuesta = p.enviados ? Math.round((p.respondieron / p.enviados) * 1000) / 10 : 0;
    p.tasaCompra = p.enviados ? Math.round((p.compraron / p.enviados) * 1000) / 10 : 0;
  }
  return r;
}

/**
 * Guarda el nombre y el username del cliente.
 *
 * 🔑 Importa sobre todo para los clientes con username (sin teléfono): su clave
 * de conversación es un BSUID como "CO.1098944123092301". Sin el nombre, el
 * panel le muestra eso al dueño y no hay forma de saber con quién habla.
 */
function guardarPerfil(phone, perfil) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone] || { messages: [], paused: false };
  c.perfil = { ...(c.perfil || {}), ...perfil };
  all[phone] = c;
  writeJSON(CONV_FILE, all);
}

// ============================================================================
// 🎯 DE QUÉ ANUNCIO VINO EL CLIENTE (atribución de Meta Ads)
//
// Meta ya manda esto GRATIS en el webhook, en `messages[].referral`, y hasta hoy
// se tiraba a la basura. Con esto se pasa de "este anuncio trae conversaciones
// baratas" a "este anuncio trae VENTAS", que es la única pregunta que decide
// dónde poner el presupuesto.
//
// 🔑 EL DETALLE QUE HACE FALTA ENTENDER: el referral llega SOLO en el primer
// mensaje después del clic en el anuncio. Los siguientes mensajes del mismo
// cliente NO lo traen. Y el pedido se cierra varios mensajes después. Por eso
// hay que guardarlo en la CONVERSACIÓN cuando llega, y copiarlo al pedido
// cuando se cierra: si se leyera del mensaje que trae el pedido, siempre
// vendría vacío.
//
// Se guarda el PRIMERO (el anuncio que trajo al cliente, que es lo que se
// paga) y aparte el ÚLTIMO si después entra por otro anuncio distinto. Los dos
// sirven para cosas distintas y no se pisan.
// ============================================================================
function guardarAtribucion(phone, anuncio) {
  if (!phone || !anuncio || !anuncio.source_id) return;
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone] || { messages: [], paused: false };
  const registro = { ...anuncio, visto: Date.now() };

  if (!c.anuncio) {
    c.anuncio = registro; // primer toque: el que trajo al cliente
  } else if (c.anuncio.source_type === "tiktok-descarte" && anuncio.source_type !== "tiktok-descarte") {
    // El "TikTok por descarte" es una suposición: si después llega un anuncio
    // real (referral de Meta o código TT-), ese manda. La suposición se guarda
    // aparte para poder medir cuánto se equivoca.
    c.anuncioDescartado = c.anuncio;
    c.anuncio = registro;
  } else if (c.anuncio.source_id !== anuncio.source_id) {
    // Volvió por otro anuncio. No se pisa el primero: el cliente se paga una
    // vez, pero saber que volvió a hacer clic también dice algo.
    c.anuncioUltimo = registro;
  }

  all[phone] = c;
  writeJSON(CONV_FILE, all);
}

// ============================================================================
// 🛒 EL PRODUCTO ACTIVO DE LA CONVERSACIÓN
//
// 🔴 POR QUÉ SE PERSISTE Y NO SE RECALCULA LEYENDO EL HILO (29-sep): el historial
// se ROTA —solo se guardan los últimos mensajes— así que en una conversación larga
// el turno donde se nombró el producto se cae del hilo, y la conversación vuelve
// sola al impermeable. Para el cliente, el bot "se olvidó" de qué estaba vendiendo
// en la mitad de la venta.
//
// Se guarda solo con SEÑAL FUERTE: lo dijo el cliente, o vino del anuncio. Nunca
// con una heurística, porque entonces un error se congelaría para toda la
// conversación en vez de corregirse al turno siguiente.
// ============================================================================
function fijarProductoActivo(phone, productoId, porQue) {
  if (!phone || !productoId) return;
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone] || { messages: [], paused: false };
  if (c.productoActivo === productoId) return; // ya estaba, no se reescribe el archivo
  const antes = c.productoActivo;
  c.productoActivo = productoId;
  c.productoActivoDesde = Date.now();
  all[phone] = c;
  writeJSON(CONV_FILE, all);
  console.log(
    `🛒 ${phone}: el producto de la conversación ahora es ${productoId}` +
      (antes ? ` (antes ${antes})` : "") +
      ` — ${porQue || "señal fuerte"}`
  );
}

// ============================================================================
// 🛟 LA CATEGORÍA DE LA CONVERSACIÓN — 30-sep
//
// Hoy la única categoría es "posventa": garantía, cambio, o algo que llegó mal.
// Pedido del dueño, para poder darle a esos casos una atención aparte.
//
// 🔑 POR QUÉ SE PERSISTE EN VEZ DE RECALCULARLO DEL HILO: `messages` se ROTA a
// MAX_MSGS. El turno donde el cliente dijo "me llegó la talla equivocada" se cae
// del historial después de unos mensajes más, y con él se borraría la categoría
// justo mientras el caso sigue abierto. Es el mismo argumento de
// fijarProductoActivo.
//
// ⛔ Y NO SE APAGA SOLA. Un reclamo de garantía no deja de existir porque el
// cliente después escriba "gracias": se cierra cuando el dueño lo marca como
// atendido, que es lo que ya hace con el punto verde del panel.
// ============================================================================
function fijarCategoria(phone, categoria, porQue) {
  if (!phone || !categoria) return;
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone] || { messages: [], paused: false };
  if (c.categoria === categoria) return; // ya estaba, no se reescribe el archivo
  c.categoria = categoria;
  c.categoriaDesde = Date.now();
  // El motivo se guarda, no solo se loguea: es lo que el panel muestra en el
  // renglón cuando el mensaje original ya se cayó del historial.
  if (porQue) c.categoriaPorQue = porQue;
  all[phone] = c;
  writeJSON(CONV_FILE, all);
  console.log(`🛟 ${phone}: la conversación queda como ${categoria} — ${porQue || "señal de soporte"}`);
}

/** El anuncio que trajo a este cliente, o null. Lo usa saveOrder. */
function atribucionDe(phone) {
  if (!phone) return null;
  const c = getConv(phone);
  return c.anuncio || null;
}

/** Marca que el cliente pidió que no le escriban más. Se respeta para siempre. */
function marcarNoMolestar(phone) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone] || { messages: [], paused: false };
  c.noMolestar = true;
  all[phone] = c;
  writeJSON(CONV_FILE, all);
}

/**
 * Devuelve las conversaciones ACTIVAS, para que el seguimiento las revise.
 *
 * @param {object} [opciones]
 * @param {boolean} [opciones.incluirArchivo]  también las viejas. Lo usa el
 *   BUSCADOR: tiene que seguir encontrando a un cliente de hace un mes, que es
 *   justo lo que el dueño pidió. Para todo lo demás —seguimiento, panel,
 *   cierre— alcanza con las activas, y leer el archivo acá costaría la memoria
 *   que estamos tratando de ahorrar.
 */
function todasLasConversaciones(opciones) {
  ensure();
  const activas = readJSON(CONV_FILE, {});
  if (!opciones || !opciones.incluirArchivo) return activas;
  // Las activas MANDAN sobre las archivadas: si por un fallo a mitad de camino
  // una quedó en los dos lados, la buena es la del archivo activo.
  // ⚠️ 1-nov: el histórico ya NO se carga completo. Para el buscador alcanza un
  // RESUMEN de cada archivada (nombre, último mensaje, fechas), armado lote por
  // lote. La conversación completa se pide con `leerArchivada(tel)`.
  const resumen = {};
  const idx = archivados();
  const porLote = {};
  for (const [tel, lote] of Object.entries(idx)) (porLote[lote] = porLote[lote] || []).push(tel);
  for (const [lote, tels] of Object.entries(porLote)) {
    const datos = leerLote(lote);
    for (const tel of tels) {
      const c = datos[tel];
      if (!c) continue;
      const msgs = c.messages || [];
      resumen[tel] = {
        perfil: c.perfil,
        ultimoDelCliente: c.ultimoDelCliente,
        esperaComprobante: c.esperaComprobante,
        comprobanteRecibidoEl: c.comprobanteRecibidoEl,
        productoActivo: c.productoActivo,
        anuncio: c.anuncio,
        archivada: true,
        messages: msgs.slice(-1),
      };
    }
  }
  return { ...resumen, ...activas };
}

/**
 * 📦 MUEVE AL ARCHIVO las conversaciones sin actividad reciente.
 *
 * NO BORRA NADA: las saca de `conversations.json` y las pone en
 * `conversations-archivo.json`, en el mismo disco. Si el cliente vuelve a
 * escribir, `recuperarDelArchivo()` la trae de regreso completa.
 *
 * @param {number} [dias]  ventana de actividad; por defecto DIAS_ACTIVAS
 * @returns {{movidas:number, activas:number, archivadas:number}}
 */
function archivarConversacionesViejas(dias) {
  try {
    ensure();
    const ventana = Math.max(1, Number(dias) || DIAS_ACTIVAS) * 24 * 60 * 60 * 1000;
    const corte = Date.now() - ventana;
    const activas = readJSON(CONV_FILE, {});
    const idx = archivados(); // la primera vez parte el archivo viejo, por pedazos

    // 🔑 NO SE LEE NINGÚN LOTE VIEJO: lo que se mueve va a lotes NUEVOS.
    const movidasObj = {};
    let movidas = 0;
    for (const [tel, c] of Object.entries(activas)) {
      // ⚠ Una conversación SIN ninguna marca de tiempo no se archiva.
      const cuando = ultimaActividad(c);
      if (!cuando || cuando >= corte) continue;
      movidasObj[tel] = c;
      movidas++;
    }
    if (!movidas) {
      return { movidas: 0, activas: Object.keys(activas).length, archivadas: Object.keys(idx).length };
    }
    // 🔑 LOS LOTES PRIMERO. Si falla después, la conversación queda en los dos
    // lados y la activa gana. Al revés se perdería.
    const tels = Object.keys(movidasObj);
    for (let i = 0; i < tels.length; i += POR_LOTE) {
      const parte = {};
      for (const t of tels.slice(i, i + POR_LOTE)) parte[t] = movidasObj[t];
      const nombre = escribirLote(parte);
      for (const t of Object.keys(parte)) idx[t] = nombre;
    }
    guardarIndice();
    for (const t of tels) delete activas[t];
    writeJSON(CONV_FILE, activas);
    console.log(
      `📦 ${movidas} conversación(es) sin actividad en ${Math.round(ventana / 86400000)} días pasaron al ` +
        `archivo. Activas: ${Object.keys(activas).length} · archivadas: ${Object.keys(idx).length}. ` +
        `No se borró nada: si vuelven a escribir, se recuperan solas.`
    );
    return { movidas, activas: Object.keys(activas).length, archivadas: Object.keys(idx).length };
  } catch (e) {
    console.error(`🔴 No se pudo archivar conversaciones viejas: ${e.message}`);
    return { movidas: 0, activas: 0, archivadas: 0 };
  }
}

/**
 * Reescribe la lista completa de pedidos. La usa /limpiar-duplicados para sacar
 * los que quedaron guardados antes de que existiera el candado.
 * ⚠️ Deja copia de respaldo del archivo anterior antes de tocar nada: borrar
 * pedidos sin red es exactamente el tipo de operación que no se puede deshacer.
 */
function reemplazarPedidos(lista) {
  try {
    ensure();
    const previo = readJSON(ORDERS_FILE, []);
    const respaldo = ORDERS_FILE.replace(/\.json$/, `-respaldo-${Date.now()}.json`);
    writeJSON(respaldo, previo);
    console.log(`💾 Respaldo de pedidos en ${respaldo} (${previo.length} registros)`);
    // Se guarda del más viejo al más nuevo, como estaba
    writeJSON(ORDERS_FILE, lista);
    return true;
  } catch (e) {
    console.error("🔴 No se pudo reescribir los pedidos:", e.message);
    return false;
  }
}

// ============================================================================
// 🚫 ANULAR UN PEDIDO — SIN BORRARLO
//
// DE DÓNDE SALE (23-sep): el bot tomó como venta nueva a un cliente que ya tenía
// su guía. El candado nuevo evita los próximos, pero el que ya estaba guardado
// seguía apareciendo. El dueño: *"todavía me sigue saliendo duplicada la de uno
// de los clientes... necesito que lo corrijas bien en general"*.
//
// Y también sirve para lo que pasa de verdad todos los días: un cliente que
// cancela, o uno que no se puede despachar.
//
// 🔑 SE ANULA, NO SE BORRA. El panel promete que los pedidos "no se borran
// nunca" y esa promesa vale: un pedido borrado es contabilidad que desaparece.
// Un pedido anulado queda en el archivo con el motivo y la fecha, y deja de
// contar en TODAS partes a la vez.
//
// Por eso el filtro va acá, en `todosLosPedidos()`, y no en cada pantalla: son
// nueve lugares los que leen esta lista (panel, resumen, cierre del día, CSV,
// novedades, embudo, auditoría, chat, limpiar-duplicados). Filtrar en cada uno
// es garantizar que alguno se olvide y siga contando una venta que no existe.
// ============================================================================

/**
 * Todos los pedidos guardados, del más nuevo al más viejo.
 * Por defecto SIN los anulados: son los que cuentan como venta.
 * @param {{incluirAnulados?: boolean}} [opciones]
 */
function todosLosPedidos(opciones) {
  ensure();
  const orders = readJSON(ORDERS_FILE, []);
  const todos = [...orders].reverse();
  if (opciones && opciones.incluirAnulados) return todos;
  return todos.filter((p) => !p.anulado);
}

// ============================================================================
// 🚦 ¿ESTE PEDIDO SE PUEDE DESPACHAR? — una sola fuente de verdad
//
// 🔴 LO QUE LA REVISIÓN ENCONTRÓ (26-sep): `precio_no_cuadra` y
// `pendiente_revision` se ESCRIBÍAN en el pedido y NO SE LEÍAN EN NINGÚN LADO.
// Se verificó con un grep: los dos campos aparecían una sola vez en todo el
// repositorio, en la línea que los guarda.
//
// O sea que un pedido con el total mal aparecía en el panel igual que cualquier
// otro, entraba en "pendientes de despachar", salía en el CSV sin distintivo, y
// el dueño recibía el mismo aviso de "🟢 NUEVO PEDIDO". **Guardar una marca que
// nadie mira es exactamente igual a no guardarla.**
//
// Por eso esto vive acá y no en cada pantalla: si cada lugar decide por su cuenta
// qué es "listo", tarde o temprano uno de ellos se olvida de un caso. Los cinco
// motivos ya existían y ya decían "no despachar" en sus comentarios; lo que
// faltaba era que alguien lo hiciera cumplir.
// ============================================================================

/**
 * ¿Este pedido se paga POR ADELANTADO?
 *
 * El campo `pago` es texto libre: lo escribe la IA en el bloque del pedido y
 * también se puede elegir a mano en el panel. Así que no se compara con
 * `=== "anticipado"` —eso dejaría pasar "transferencia", "nequi" o "adelantado"
 * y justamente esos son los pedidos cuya plata hay que ir a buscar.
 */
function esPagoAnticipado(order) {
  if (!order) return false;
  const pago = String(order.pago || "").toLowerCase();
  if (!pago) return false;
  // Contraentrega es el otro mundo: la plata la recauda la transportadora.
  if (/contra\s?entrega|contra\s?-?\s?entrega|cod\b/.test(pago) && !/anticip|adelant/.test(pago)) return false;
  return /anticip|adelant|transferenc|consignaci|nequi|daviplata|bancolombia|bre-?b|previo/.test(pago);
}

const MOTIVOS_REVISION = [
  {
    // ========================================================================
    // 💸 PAGO ANTICIPADO QUE NADIE VERIFICÓ (8-oct, caso Wilmer)
    //
    // EL CASO. El cliente eligió pago anticipado, transfirió y mandó la captura
    // del comprobante por el chat a las 8 de la mañana. El bot le contestó que
    // no podía abrir ese tipo de archivo y cortó el turno ahí: el mensaje ni se
    // guardó. Nadie se enteró. El cliente apareció al día siguiente por
    // INSTAGRAM preguntando por su guía, con las capturas en la mano.
    //
    // 🔑 POR QUÉ ES UN MOTIVO DE REVISIÓN Y NO UNA ETAPA NUEVA DEL EMBUDO. Un
    // pedido pagado por adelantado tiene DOS estados que antes se confundían en
    // uno: "el cliente dice que pagó" y "la plata está en la cuenta". Solo el
    // dueño puede cerrar el segundo —hay que mirar el banco—. Y mientras no esté
    // cerrado, el pedido NO se puede despachar: si la captura era de otro pago,
    // estaba editada o se reversó, se regala la mercancía y el flete.
    //
    // Enganchándolo acá, el pedido aparece solo en el encabezado rojo del aviso
    // al dueño, en «🔴 revisar antes de despachar» del panel y en el CSV, sin
    // tocar ninguno de esos tres lugares. Una sola fuente de verdad.
    //
    // ⚠️ ESTE MOTIVO SÍ ALCANZA A LOS PEDIDOS VIEJOS, a diferencia de los que
    // dependen de un campo nuevo. Es deliberado: se calcula sobre `pago`, que ya
    // existía, así que los pedidos anticipados que están pendientes AHORA
    // —incluido el que destapó esto— quedan marcados. Frenar un pedido cuya
    // plata quizá nunca entró es el error barato; el caro es el otro. Los que ya
    // tienen guía no se tocan: el panel solo evalúa los pendientes.
    // ========================================================================
    clave: "pago_anticipado_sin_verificar",
    // El `|| o.comprobante_recibido` no es redundante: si el cliente manda un
    // comprobante en un pedido que quedó guardado como contraentrega, el que
    // está mal es el campo `pago`, y despacharlo a recaudar sería cobrarle dos
    // veces. Llegó una captura de pago ⇒ alguien lo mira antes de despachar.
    cuando: (o) => (esPagoAnticipado(o) || o.comprobante_recibido === true) && o.pago_verificado !== true,
    etiqueta: "pago anticipado sin verificar: hay que mirar si la plata entró",
    detalle: (o) => {
      if (o.comprobante_recibido) {
        const cuando = o.comprobante_recibido_el
          ? new Date(o.comprobante_recibido_el).toLocaleString("es-CO", { timeZone: "America/Bogota" })
          : "";
        const monto = Number(o.comprobante_monto);
        const partes = [`el cliente ya mandó el comprobante${cuando ? ` el ${cuando}` : ""}`];
        if (Number.isFinite(monto) && monto > 0) {
          partes.push(`dice $${monto.toLocaleString("es-CO")}`);
          const total = Number(o.total || 0);
          if (total && monto !== total) partes.push(`🔴 y el pedido es de $${total.toLocaleString("es-CO")}`);
        }
        return partes.join(" · ");
      }
      return "todavía no mandó el comprobante";
    },
  },
  {
    // 🔴 25-nov: un total que no es un número no se puede despachar: la guía
    // saldría con un recaudo inventado o en cero.
    clave: "total_invalido",
    cuando: (o) => !(Number.isFinite(Number(o.total)) && Number(o.total) > 0),
    etiqueta: "el total del pedido no es un número",
    detalle: (o) => `quedó guardado como "${String(o.total).slice(0, 40)}"`,
  },
  {
    clave: "precio_no_cuadra",
    cuando: (o) => o.precio_no_cuadra === true,
    // El más caro de todos: se despacha con el recaudo equivocado y la diferencia
    // la pone el negocio o se discute en la puerta del cliente.
    // ⚠️ La etiqueta ya no dice "el total no cuadra" a secas: en el caso del
    // 26-sep lo que no cuadraba era la CANTIDAD (2 tallas contra 1 unidad
    // cotizada) y el total era idéntico. Decir "el total no cuadra" mandaba al
    // dueño a mirar el número equivocado.
    etiqueta: "el pedido no cuadra con la cotización",
    detalle: (o) => {
      if (o.motivo_precio) return o.motivo_precio;
      // "debería ser $X" solo si de verdad es OTRO número. Si es el mismo, esa
      // frase no explica nada y confunde.
      const esperado = Number(o.total_esperado);
      if (Number.isFinite(esperado) && esperado > 0 && esperado !== Number(o.total)) {
        return `debería ser $${esperado.toLocaleString("es-CO")}`;
      }
      return "";
    },
  },
  {
    clave: "pendiente_revision",
    cuando: (o) => o.pendiente_revision === true && o.precio_no_cuadra !== true,
    etiqueta: "marcado para revisión",
    detalle: (o) => o.motivo_precio || "",
  },
  {
    // 🚫 25-dic: el cliente pidió cancelar y todavía no hay guía. Ver cancelacion.js.
    clave: "cancelacion_pedida",
    cuando: (o) => o.cancelacion_pedida === true && !o.guia,
    etiqueta: "🚫 el cliente pidió CANCELAR",
    detalle: (o) => (o.cancelacion_texto ? `escribió: «${o.cancelacion_texto}»` : ""),
  },
  {
    clave: "sin_confirmar",
    cuando: (o) => o.sin_confirmar === true,
    etiqueta: 'el cliente no dijo un "sí" claro',
    detalle: (o) => o.motivo_sin_confirmar || "",
  },
  {
    // 11-dic: 12 pedidos llegaron a LISTO con ciudad "Exacto", "Llegar", "No
    // especificada", el nombre del cliente ("Juan David") o solo el departamento
    // ("Huila (Vereda …)", "Santander"), y se frenaron recién al sacar la guía.
    // Si la ciudad no nombra un municipio real, el pedido no está listo. Solo
    // mira pedidos sin guía: lo ya despachado no se vuelve a marcar.
    clave: "ciudad_sin_municipio",
    cuando: (o) => !o.guia && !cotizacion.ciudadEsMunicipio(o.ciudad),
    etiqueta: "la ciudad no es un municipio reconocido",
    detalle: (o) =>
      `dice "${String(o.ciudad || "").slice(0, 40) || "(vacía)"}" — hay que confirmar con el cliente ` +
      "el municipio (si es vereda, corregimiento u oficina, el municipio donde queda)",
  },
  {
    // 15-dic: "CC Plaza Central, Puente Aranda" (sin local) y "Toberín" (solo el
    // barrio) quedaron en LISTO con la marca roja de "dirección sin confirmar":
    // la marca se pintaba pero no frenaba nada. El dueño: *"que no deje pasar
    // pedidos si una persona no ha tirado la dirección"*. Ahora frena.
    // Se calcula en vivo sobre la dirección (no sobre `direccion_dudosa`, que
    // solo se ponía al guardar), así que alcanza también a los pendientes de
    // hoy. Lo que va a oficina no se toca: ahí basta la ciudad.
    clave: "direccion_incompleta",
    cuando: (o) => !o.guia && direccionIncompleta(o),
    etiqueta: "la dirección está incompleta: el mensajero no llega con eso",
    detalle: (o) =>
      `dice "${String(o.direccion || "").slice(0, 60) || "(vacía)"}" — falta ${queFaltaDeLaDireccion(o)}`,
  },
  {
    clave: "sin_telefono",
    // 11-dic: también un celular de relleno ("0000000000") o demasiado corto.
    cuando: (o) => {
      if (o.sinTelefono === true) return true;
      const d = String(o.celular || "").replace(/\D/g, "");
      return d.length < 7 || /^0+$/.test(d);
    },
    etiqueta: "no tiene celular y la transportadora lo exige para la guía",
    detalle: () => "",
  },
  {
    // ========================================================================
    // 🏢 SOLO SE FRENA SI EL CLIENTE EXIGE UNA SEDE CONCRETA
    //
    // 🔴 ESTO REEMPLAZA UN BLOQUEO MÍO QUE ESTABA MAL. Después del caso del
    // 26-sep marqué TODOS los pedidos a oficina como "sin verificar" y los saqué
    // del despacho. El dueño lo corrigió con cómo funciona la operación:
    //
    //   "Registramos la ciudad y entrega en oficina de Interrapidísimo. La
    //    transportadora asigna la oficina de recogida; nosotros no seleccionamos
    //    ni garantizamos una sede específica."
    //
    // O sea que pedía verificar algo que no elegimos nosotros, y frenaba pedidos
    // que estaban perfectos —incluidos los ya guardados—. Retirado.
    //
    // 🔑 Lo que sí hay que frenar es distinto: cuando el cliente EXIGE una sede.
    // Ahí su preferencia se conserva tal cual (no se le cambia en silencio) y se
    // pide aclaración, porque esa sede no se la podemos prometer.
    //
    // ⚠️ Depende de un campo que solo se pone al detectarlo, así que los pedidos
    // anteriores NO quedan bloqueados por esta regla.
    // ========================================================================
    clave: "sede_especifica_pedida",
    cuando: (o) => Boolean(o.sede_pedida) && o.sede_resuelta !== true,
    etiqueta: "el cliente pidió una sede concreta y la oficina la asigna la transportadora",
    detalle: (o) =>
      `pidió "${o.sede_pedida}" — no se la podemos garantizar: hay que aclararle que se entrega en ` +
      `la oficina que asigne Interrapidísimo en ${o.ciudad || "su ciudad"}`,
  },
  {
    clave: "posible_duplicado",
    cuando: (o) => o.posible_duplicado === true,
    etiqueta: "el cliente ya tenía un pedido",
    detalle: (o) =>
      o.pedido_previo_total ? `el anterior era de $${Number(o.pedido_previo_total).toLocaleString("es-CO")}` : "",
  },
  {
    // ========================================================================
    // 🔴 EL PEDIDO SE CONTRADICE A SÍ MISMO — RED DE SEGURIDAD, NO UN ARREGLO
    //
    // EL CASO REAL (29-sep, cliente Fabian Tascon). Un combo de dos
    // intercomunicadores quedó guardado así:
    //
    //     producto: impermeable · unidades: 1 · total: $85.000
    //     talla: "Intercomunicador"   ← 🔑
    //
    // El modelo estaba en el guion del impermeable, que pide talla, y como no
    // tenía ninguna talla puso ahí el nombre del producto. El dueño lo cachó
    // revisando las guías antes de despachar; el pedido pasó el despacho sin una
    // sola marca porque ninguna regla miraba esa contradicción.
    //
    // 💰 Lo que costaba: el combo de 2 V10 cuesta $70.000 de compra y cobrado
    // como impermeable de banda E son $85.000, de los que ~$25.100 es flete.
    // Quedaban $59.900 para pagar algo de $70.000: la venta salía en PÉRDIDA.
    //
    // 🔑 POR QUÉ ESTA REGLA Y NO SOLO EL ARREGLO DE LA DETECCIÓN. La causa de ese
    // caso ya está corregida en catalogo.js ("¿son impermeables?" se leía como
    // cambio de producto). Pero esta regla no depende de CUÁL fue la causa: si el
    // producto se pierde por cualquier motivo nuevo, el pedido queda marcado y no
    // se despacha en silencio. Es barata y mira el pedido ya guardado.
    //
    // ⚠️ No confundir con las tallas dobles legítimas: un pedido de 2 impermeables
    // trae "M y XL", "XXL y L", "2XL y 2XL". Ninguna nombra un producto, así que
    // no la tocan. Se comprobó contra los 133 pedidos reales del sistema: de 15
    // tallas que no son una talla simple, 13 eran tallas dobles válidas, 1 un
    // typo ("CXXL") y 1 sola era este bug.
    // ========================================================================
    clave: "producto_no_cuadra",
    cuando: (o) => {
      // Solo aplica al producto por defecto: es el único al que se puede caer
      // por un fallback. Un pedido guardado como V10 fue una decisión explícita.
      const prod = o.producto || "impermeable";
      if (prod !== "impermeable") return false;
      const dicho = catalogo.productoEn(`${o.talla || ""} ${o.color || ""}`);
      return Boolean(dicho && dicho.producto !== "impermeable" && !dicho.adjetivo);
    },
    etiqueta: "el pedido dice impermeable pero la talla nombra otro producto",
    detalle: (o) => {
      const dicho = catalogo.productoEn(`${o.talla || ""} ${o.color || ""}`);
      const ficha = dicho ? catalogo.de(dicho.producto) : null;
      return (
        `la talla dice "${o.talla || ""}" — casi seguro es un ${ficha ? ficha.nombreCorto : "otro producto"} ` +
        `que quedó guardado como impermeable, así que el total y las unidades también están mal`
      );
    },
  },
];

/**
 * Por qué este pedido NO está listo para despachar.
 * @returns {Array<{clave:string, etiqueta:string, detalle:string}>} vacío si está listo
 */
// ✅ Motivos que el dueño ya revisó a mano (10-dic). El pago anticipado NO se
// puede aprobar así: para eso está "la plata entró", que es mirar el banco.
const MOTIVO_NO_APROBABLE = "pago_anticipado_sin_verificar";

/** ¿La dirección de este pedido no alcanza para entregar? (oficina nunca) */
function direccionIncompleta(o) {
  if (!o || o.entrega === "oficina") return false;
  return !direccion.revisar(o.direccion).despachable;
}

/** Lo que hay que pedirle al cliente para completar la dirección. */
function queFaltaDeLaDireccion(o) {
  const r = direccion.revisar(o && o.direccion);
  return (
    (o && o.direccion_falta) ||
    r.queFalta ||
    "la calle o carrera con el número (ej: «Calle 45 # 12-30»), o si prefiere recogerlo en la oficina de Interrapidísimo"
  );
}

function motivosDeRevision(order) {
  if (!order) return [];
  const aprobados = Array.isArray(order.revision_aprobada_claves) ? order.revision_aprobada_claves : [];
  return MOTIVOS_REVISION.filter((m) => {
    try {
      if (m.clave !== MOTIVO_NO_APROBABLE && aprobados.includes(m.clave)) return false;
      return m.cuando(order) === true;
    } catch {
      return false;
    }
  }).map((m) => ({ clave: m.clave, etiqueta: m.etiqueta, detalle: String(m.detalle(order) || "") }));
}

/** ¿Hay que revisarlo antes de despacharlo? */
function requiereRevision(order) {
  return motivosDeRevision(order).length > 0;
}

/**
 * ¿Está listo para despachar? Un pedido anulado no lo está, y uno que ya tiene
 * guía tampoco "está listo": ya se despachó.
 */
function listoParaDespachar(order) {
  if (!order || order.anulado) return false;
  return !requiereRevision(order);
}

/** Una línea legible con todos los motivos, para avisos y para el CSV. */
function textoDeRevision(order) {
  return motivosDeRevision(order)
    .map((m) => m.etiqueta + (m.detalle ? ` (${m.detalle})` : ""))
    .join(" · ");
}

/** Solo los anulados, para poder revisarlos y revertir si hizo falta. */
function pedidosAnulados() {
  return todosLosPedidos({ incluirAnulados: true }).filter((p) => p.anulado);
}

/**
 * Marca un pedido como anulado. Se identifica por `fecha`, que es única.
 * @param {string} fechaPedido  el ISO con el que se guardó
 * @param {string} motivo       por qué se anula (queda en el registro)
 * @returns {object|null} el pedido anulado, o null si no se encontró
 */
function anularPedido(fechaPedido, motivo) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, fechaPedido);
    if (i === -1) return null;
    if (orders[i].anulado) return orders[i]; // ya estaba, no se toca
    orders[i] = {
      ...orders[i],
      anulado: true,
      motivo_anulacion: String(motivo || "sin motivo"),
      anulado_en: new Date().toISOString(),
    };
    writeJSON(ORDERS_FILE, orders);
    console.warn(
      `🚫 PEDIDO ANULADO: ${orders[i].nombre || "?"} (${orders[i].celular || orders[i].telefono_chat}) ` +
        `por $${orders[i].total} — motivo: ${orders[i].motivo_anulacion}`
    );
    return orders[i];
  } catch (e) {
    console.error(`🔴 No se pudo anular el pedido: ${e.message}`);
    return null;
  }
}

/** Deshace una anulación, por si se anuló por error. */
function reactivarPedido(fechaPedido) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, fechaPedido);
    if (i === -1) return null;
    const { anulado, motivo_anulacion, anulado_en, ...limpio } = orders[i];
    orders[i] = limpio;
    writeJSON(ORDERS_FILE, orders);
    console.log(`↩️  Pedido reactivado: ${limpio.nombre || "?"} por $${limpio.total}`);
    return orders[i];
  } catch (e) {
    console.error(`🔴 No se pudo reactivar el pedido: ${e.message}`);
    return null;
  }
}
// ============================================================================
// ✅ "YA LO ATENDÍ" — PARA LO QUE NO PASA POR EL PANEL (25-sep)
//
// `ultimaRespuestaHumana` cubre las respuestas escritas desde `/chat`, pero el
// dueño resuelve muchas cosas POR FUERA: llama por teléfono (es así como
// mantiene el rechazo en 5,0%, ver 0-AF) o lo arregla y no hace falta escribir.
// Sin una forma de decir "esto ya está", esos chats se quedan en la lista para
// siempre — que es justo la queja: "pueden pasar dos días y me siguen saliendo".
//
// Se guarda CUÁNDO se atendió, no un simple `true`. La diferencia es todo: si el
// cliente vuelve a escribir después, el chat tiene que volver a la lista solo.
// Un booleano lo dejaría enterrado para siempre.
// ============================================================================
// ============================================================================
// 🧾 LA COTIZACIÓN VALIDADA DEL CHAT (26-sep)
//
// Se guarda la cotización ESTRUCTURADA —destino, cantidad, producto, envío,
// total, negociación autorizada y versión de la política— para que:
//
//   · la confirmación se refiera a la oferta que el cliente REALMENTE recibió
//   · el bloque ##ORDER## se pueda comparar contra ella
//   · si el cliente cambia de ciudad o de cantidad, quede claro que hay una
//     oferta nueva y que hace falta confirmarla otra vez
//   · se sepa con qué reglas se cotizó, si mañana cambia un precio
//
// ⚠️ LAS OFERTAS ANTERIORES NO SE PISAN: se guardan en `cotizacionesPrevias`.
// Cambiar una oferta ya prometida por detrás es peor que cotizar mal: el cliente
// vio un número y nosotros mostraríamos otro.
// ============================================================================
// ============================================================================
// 🏷️ LA IDENTIDAD DE LA OFERTA — distinta de la firma de sus condiciones
//
// 🔴 POR QUÉ HACE FALTA (revisión 26-sep): antes se usaba
// `política|ciudad|unidades|total` como identidad. Eso es una TARIFA: dos compras
// distintas del mismo producto a la misma ciudad dan la misma cadena. Emparejar por
// ahí hizo que el pedido de un destinatario se escribiera encima del de otro.
//
// 🔑 LA OFERTA ES DE UN CHAT Y TIENE UN COMIENZO. Este es el único lugar que sabe
// las dos cosas, así que acá se le pone el identificador:
//
//   · MISMA firma de condiciones  → se REUSA el identificador que ya tenía.
//     Esto es lo que hace que el id **persista durante toda la compra** en vez de
//     nacer de nuevo en cada mensaje.
//   · Firma DISTINTA (cambió ciudad, cantidad o total) → oferta nueva, id nuevo,
//     y la anterior se archiva.
// ============================================================================
function nuevoIdDeOferta(phone) {
  return `${String(phone || "sin-tel")}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function guardarCotizacion(phone, cot) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone] || { messages: [], paused: false };
  const anterior = c.cotizacion || null;
  // Solo se archiva si de verdad cambió la oferta (ciudad, cantidad o total).
  const cambio =
    anterior &&
    (anterior.ciudad !== cot.ciudad || anterior.uds !== cot.uds || anterior.total !== cot.total);
  if (cambio) {
    c.cotizacionesPrevias = (c.cotizacionesPrevias || []).concat([anterior]).slice(-5);
    // La oferta cambió: lo que el cliente confirmó antes ya no aplica a esta.
    c.cotizacionCambiada = true;
  }
  // 🔑 El id se REUSA mientras las condiciones sean las mismas. Sin esto, cada
  // mensaje generaría una oferta "nueva" y el pedido pendiente quedaría huérfano.
  const mismaOferta = anterior && !cambio && anterior.oferta_id;
  c.cotizacion = {
    ...cot,
    oferta_id: mismaOferta ? anterior.oferta_id : nuevoIdDeOferta(phone),
    desde: mismaOferta ? anterior.desde || anterior.creado : cot.creado || Date.now(),
  };
  all[phone] = c;
  writeJSON(CONV_FILE, all);
  return c.cotizacion;
}

/**
 * 🔗 El pedido pendiente de confirmación que corresponde a UNA oferta concreta.
 *
 * Devuelve su id, o "" si no hay. Es el vínculo que faltaba: sin él, `saveOrder`
 * solo podía preguntar "¿hay algún pendiente de este cliente?", y eso emparejó el
 * pedido de un destinatario con el de otro.
 *
 * ⚠️ Si hay MÁS DE UN pendiente para la misma oferta, no se elige ninguno: eso
 * significa que ya hay ambigüedad servida, y elegir sería justo el error que se
 * está corrigiendo.
 */
function pedidoPendienteDeOferta(phone, ofertaId) {
  if (!ofertaId) return "";
  ensure();
  const orders = readJSON(ORDERS_FILE, []);
  const candidatos = orders.filter(
    (o) =>
      o &&
      o.sin_confirmar &&
      !o.anulado &&
      !o.guia &&
      String(o.oferta_id || "") === String(ofertaId) &&
      String(o.telefono_chat || "") === String(phone)
  );
  if (candidatos.length !== 1) return "";
  return String(candidatos[0].id || candidatos[0].fecha || "");
}

/**
 * 🔴 El pedido de este chat que está esperando revisión, si hay.
 *
 * DE DÓNDE SALE (caso 26-sep): la sustitución de la respuesta de cierre solo se
 * evaluaba en el turno que emitía el `##ORDER##`. El cliente confirmó a las 08:08
 * —ahí se guardó el pedido, bloqueado— y a las 08:09 el bot le contestó *"ya quedó
 * registrado… ¡gracias por tu compra!"*. En ESE turno no había pedido nuevo, así
 * que nadie revisó lo que se le estaba diciendo.
 *
 * Con esto el chequeo puede correr en cualquier turno.
 */
function pedidoEnRevisionDe(phone) {
  ensure();
  const orders = readJSON(ORDERS_FILE, []);
  const mios = orders.filter(
    (o) => o && String(o.telefono_chat || "") === String(phone) && !o.anulado && !o.guia
  );
  for (let i = mios.length - 1; i >= 0; i--) {
    // Un pedido que el cliente canceló no está "a la espera de un detalle".
    if (mios[i].cancelacion_pedida === true) continue;
    if (requiereRevision(mios[i])) return mios[i];
  }
  return null;
}

/**
 * 🚫 El cliente pidió cancelar: sus pedidos SIN GUÍA salen de LISTO y pasan a
 * REVISAR. No se anulan solos: una persona lee el chat y decide.
 * @returns {number} cuántos pedidos se marcaron
 */
function marcarCancelacionPedida(phone, texto) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    let n = 0;
    orders.forEach((o, i) => {
      if (!o || String(o.telefono_chat || "") !== String(phone) || o.anulado || o.guia || o.despachado) return;
      orders[i] = {
        ...o,
        cancelacion_pedida: true,
        cancelacion_texto: String(texto || "").replace(/\s+/g, " ").trim().slice(0, 140),
        cancelacion_pedida_el: new Date().toISOString(),
        // Si alguien ya había aprobado una cancelación anterior, esta es nueva.
        revision_aprobada_claves: (o.revision_aprobada_claves || []).filter((c) => c !== "cancelacion_pedida"),
      };
      n++;
    });
    if (n) {
      writeJSON(ORDERS_FILE, orders);
      const all = readJSON(CONV_FILE, {});
      if (all[phone]) {
        all[phone].cancelacionPedidaAt = Date.now();
        writeJSON(CONV_FILE, all);
      }
    }
    return n;
  } catch (e) {
    console.error(`🔴 No se pudo marcar la cancelación: ${e.message}`);
    return 0;
  }
}

/**
 * ✅ El cliente dijo que sí DESPUÉS de que el pedido quedó "sin un sí claro": se
 * levanta esa marca (solo esa). Con más de un pedido así no se adivina cuál es.
 */
function confirmarPedidoPendiente(phone) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const abiertos = orders
      .map((o, i) => ({ o, i }))
      .filter(({ o }) => o && String(o.telefono_chat || "") === String(phone) && o.sin_confirmar && !o.anulado && !o.guia);
    if (abiertos.length !== 1 || abiertos[0].o.cancelacion_pedida) return null;
    const { sin_confirmar, motivo_sin_confirmar, ...limpio } = abiertos[0].o;
    orders[abiertos[0].i] = { ...limpio, confirmado_despues_el: new Date().toISOString() };
    writeJSON(ORDERS_FILE, orders);
    return orders[abiertos[0].i];
  } catch (e) {
    console.error(`🔴 No se pudo confirmar el pedido pendiente: ${e.message}`);
    return null;
  }
}

/**
 * El pedido abierto de este chat: el último sin guía y sin anular.
 *
 * Se diferencia de `pedidoEnRevisionDe` en que NO exige que ya tenga un motivo
 * de revisión. Cuando entra un comprobante hay que encontrar el pedido para
 * marcarlo, y un pedido perfecto —sin una sola marca— es justo el caso normal.
 */
function pedidoAbiertoDe(phone) {
  ensure();
  const orders = readJSON(ORDERS_FILE, []);
  const mios = orders.filter(
    (o) => o && String(o.telefono_chat || "") === String(phone) && !o.anulado && !o.guia
  );
  return mios.length ? mios[mios.length - 1] : null;
}

/**
 * 📦 El último pedido de este chat que YA tiene guía contraentrega (de los
 * últimos `dias`), si no hay otro pedido abierto después. Sirve para no
 * ofrecerle pago anticipado a quien ya tiene la guía con recaudo (16-dic).
 */
function pedidoDespachadoContraentregaDe(phone, dias = 5, ahora = Date.now()) {
  ensure();
  if (pedidoAbiertoDe(phone)) return null; // está comprando otra cosa
  const orders = readJSON(ORDERS_FILE, []);
  const mios = orders.filter(
    (o) => o && String(o.telefono_chat || "") === String(phone) && !o.anulado && o.guia
  );
  const o = mios[mios.length - 1];
  if (!o || esPagoAnticipado(o) || o.pago_verificado === true) return null;
  const cuando = new Date(o.fecha).getTime();
  if (!Number.isFinite(cuando) || ahora - cuando > dias * 24 * 60 * 60 * 1000) return null;
  return o;
}

/**
 * 💸 ENTRÓ UN COMPROBANTE DE PAGO. Queda anotado en el pedido.
 *
 * 🔑 Esto es lo único que crea TRAZABILIDAD, que es exactamente lo que faltaba:
 * antes el comprobante llegaba, el bot contestaba una confusión y no quedaba
 * rastro en ninguna parte. Ahora el pedido queda marcado, y por el motivo de
 * revisión `pago_anticipado_sin_verificar` no se puede despachar hasta que
 * alguien confirme que la plata entró.
 *
 * ⚠️ NO marca el pago como verificado. Leer una captura no es ver el extracto.
 *
 * @param {string} phone  el chat por el que llegó
 * @param {object} datos  lo que se pudo leer de la imagen (puede venir vacío)
 * @returns {object|null} el pedido marcado, o null si este chat no tiene pedido
 */
function marcarComprobanteRecibido(phone, datos) {
  try {
    ensure();
    const d = datos || {};
    const orders = readJSON(ORDERS_FILE, []);
    let i = -1;
    for (let k = orders.length - 1; k >= 0; k--) {
      const o = orders[k];
      if (o && String(o.telefono_chat || "") === String(phone) && !o.anulado && !o.guia) {
        i = k;
        break;
      }
    }
    // Sin pedido guardado no hay dónde anotarlo. No es un error: el cliente
    // puede pagar antes de que el pedido quede cerrado. El aviso al dueño se
    // manda igual —eso lo decide server.js— y por eso acá solo se devuelve null.
    if (i === -1) return null;
    orders[i] = {
      ...orders[i],
      comprobante_recibido: true,
      comprobante_recibido_el: new Date().toISOString(),
      comprobante_monto: Number.isFinite(Number(d.monto)) && Number(d.monto) > 0 ? Number(d.monto) : null,
      comprobante_banco: String(d.banco || "") || null,
      comprobante_referencia: String(d.referencia || "") || null,
    };
    writeJSON(ORDERS_FILE, orders);
    console.log(
      `💸 COMPROBANTE anotado en el pedido de ${orders[i].nombre || "?"} (${phone})` +
        `${orders[i].comprobante_monto ? ` por $${orders[i].comprobante_monto}` : ""} — falta verificar que entró`
    );
    return orders[i];
  } catch (e) {
    console.error(`🔴 No se pudo anotar el comprobante: ${e.message}`);
    return null;
  }
}

/**
 * ✅ "YA LO REVISÉ, ESTÁ BIEN" (10-dic). Pedidos reales que el bot marcó en
 * REVISAR ("no dijo un sí claro", "datos que no coinciden") se quedaban trabados:
 * el panel no tenía cómo pasarlos a LISTO, y registrarlos de nuevo lo frena el
 * candado antiduplicados. Esto aprueba SOLO los motivos que tiene ahora; si
 * después aparece uno nuevo, vuelve a REVISAR. El pago anticipado no se aprueba
 * acá (eso es "la plata entró").
 * @returns {object|null} el pedido actualizado
 */
function aprobarRevision(refPedido, quien) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, refPedido);
    if (i === -1 || orders[i].anulado) return null;
    const claves = motivosDeRevision(orders[i]).map((m) => m.clave).filter((c) => c !== MOTIVO_NO_APROBABLE);
    if (!claves.length) return null;
    const previas = Array.isArray(orders[i].revision_aprobada_claves) ? orders[i].revision_aprobada_claves : [];
    orders[i] = {
      ...orders[i],
      revision_aprobada_claves: [...new Set([...previas, ...claves])],
      revision_aprobada_el: new Date().toISOString(),
      revision_aprobada_por: String(quien || "el dueño"),
    };
    writeJSON(ORDERS_FILE, orders);
    console.log(`✅ REVISIÓN APROBADA: ${orders[i].nombre || "?"} (${claves.join(", ")})`);
    return orders[i];
  } catch (e) {
    console.error(`🔴 No se pudo aprobar la revisión: ${e.message}`);
    return null;
  }
}

/**
 * ✅ El dueño miró la cuenta y la plata entró. Ahora sí se puede despachar.
 * @param {string} refPedido  el id o la fecha ISO con que se guardó
 * @param {string} quien      quién lo verificó (queda en el registro)
 */
function marcarPagoVerificado(refPedido, quien) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, refPedido);
    if (i === -1) return null;
    // 💸 6-dic: si el pedido estaba como contraentrega y el cliente pagó antes,
    // al verificar pasa a anticipado. Si no, la guía saldría a recaudar otra vez.
    const yaAnticipado = esPagoAnticipado(orders[i]);
    orders[i] = {
      ...orders[i],
      ...(yaAnticipado ? {} : { pago: "anticipado", pago_original: orders[i].pago || "" }),
      pago_verificado: true,
      pago_verificado_el: new Date().toISOString(),
      pago_verificado_por: String(quien || "el dueño"),
    };
    writeJSON(ORDERS_FILE, orders);
    console.log(`✅ PAGO VERIFICADO: ${orders[i].nombre || "?"} por $${orders[i].total} (${orders[i].pago_verificado_por})`);
    return orders[i];
  } catch (e) {
    console.error(`🔴 No se pudo marcar el pago como verificado: ${e.message}`);
    return null;
  }
}

/**
 * Los pedidos anticipados pendientes de que alguien confirme la plata.
 * Es la cola de trabajo del dueño: los más viejos primero.
 */
function pedidosConPagoPorVerificar() {
  return todosLosPedidos()
    .filter((p) => !p.guia && (esPagoAnticipado(p) || p.comprobante_recibido === true) && p.pago_verificado !== true)
    .sort((a, b) => String(a.fecha || "").localeCompare(String(b.fecha || "")));
}

/**
 * 🔖 MARCA EL CHAT: este cliente dijo que va a pagar por adelantado.
 *
 * Pedido textual del dueño: "cuando una persona vaya a hacer pago anticipado
 * que quede marcado de alguna forma distinta para yo poder estar pendiente de
 * si hace el pago y envía el comprobante".
 *
 * Va en la conversación y no en el pedido porque pasa ANTES: el cliente elige
 * el medio de pago mientras todavía se está cerrando la venta.
 */
function marcarPagoAnticipadoEsperado(phone) {
  try {
    ensure();
    const all = readJSON(CONV_FILE, {});
    const c = all[phone] || { messages: [], paused: false };
    if (c.esperaComprobante) return false; // ya estaba marcado, no se repite el aviso
    c.esperaComprobante = true;
    c.esperaComprobanteDesde = Date.now();
    all[phone] = c;
    writeJSON(CONV_FILE, all);
    return true;
  } catch (e) {
    console.error(`🔴 No se pudo marcar el chat como pago anticipado: ${e.message}`);
    return false;
  }
}

/**
 * ¿Hay que avisarle al dueño que este cliente dice que ya pagó?
 *
 * Con freno de 6 horas: un cliente que escribe "ya pagué", "te mandé el
 * comprobante" y "¿lo viste?" en dos minutos está nervioso, no mandando tres
 * pagos. Tres avisos iguales entrenan al dueño a ignorarlos, y un aviso
 * ignorado es igual de inútil que no mandarlo.
 *
 * @returns {boolean} true si se debe avisar (y queda anotado que se avisó)
 */
function debeAvisarPagoDeclarado(phone, ventanaMs = 6 * 60 * 60 * 1000) {
  try {
    ensure();
    const all = readJSON(CONV_FILE, {});
    const c = all[phone] || { messages: [], paused: false };
    const ultimo = Number(c.avisoPagoDeclaradoEl || 0);
    if (ultimo && Date.now() - ultimo < ventanaMs) return false;
    c.avisoPagoDeclaradoEl = Date.now();
    all[phone] = c;
    writeJSON(CONV_FILE, all);
    return true;
  } catch (e) {
    // Si no se puede anotar, se avisa igual: un aviso repetido molesta, uno
    // que falta cuesta un pedido.
    console.error(`🔴 No se pudo anotar el aviso de pago: ${e.message}`);
    return true;
  }
}

/** Anota en el chat que ya llegó el comprobante (cierra la espera). */
function marcarComprobanteEnChat(phone, datos) {
  try {
    ensure();
    const all = readJSON(CONV_FILE, {});
    const c = all[phone] || { messages: [], paused: false };
    c.comprobanteRecibidoEl = Date.now();
    c.comprobanteDatos = datos || null;
    delete c.esperaComprobante;
    all[phone] = c;
    writeJSON(CONV_FILE, all);
  } catch (e) {
    console.error(`🔴 No se pudo anotar el comprobante en el chat: ${e.message}`);
  }
  try { require("./avisos").pagoRecibido(phone, datos); } catch (e) { console.warn(`⚠️ Avisos: ${e.message}`); }
}

/**
 * 🖼️ Re-etiqueta en el historial una imagen que resultó NO ser comprobante.
 *
 * 10-dic: el cliente mandó una foto de la caja de radios preguntando si venía
 * todo eso. En el historial quedó como "posible comprobante de pago" y la IA,
 * al leerlo, reemitió el pedido como pago anticipado: pedido duplicado. La
 * etiqueta provisional se pone antes de leer la imagen (para que nunca se
 * pierda el mensaje); si la lectura dice que no es un pago, se corrige acá.
 */
function reetiquetarImagenNoComprobante(phone, mediaId, queEs, textoExacto) {
  try {
    ensure();
    const all = readJSON(CONV_FILE, {});
    const c = all[phone];
    if (!c || !Array.isArray(c.messages)) return false;
    for (let i = c.messages.length - 1; i >= 0; i--) {
      const m = c.messages[i];
      if (m && m.role === "user" && m.comprobante === true && (!mediaId || m.mediaId === mediaId)) {
        const que = String(queEs || "").trim();
        m.content =
          textoExacto || `[el cliente mandó una imagen${que ? ` (se ve: ${que})` : ""}; NO es un comprobante de pago]`;
        m.comprobante = false;
        writeJSON(CONV_FILE, all);
        return true;
      }
    }
    return false;
  } catch (e) {
    console.error(`🔴 No se pudo re-etiquetar la imagen del chat: ${e.message}`);
    return false;
  }
}

/** 📲 Anota que a este chat ya se le mandó el QR de pago (se manda una sola vez). */
function marcarQrPagoEnviado(phone) {
  try {
    ensure();
    const all = readJSON(CONV_FILE, {});
    const c = all[phone] || { messages: [], paused: false };
    c.qrPagoEnviadoEl = Date.now();
    all[phone] = c;
    writeJSON(CONV_FILE, all);
  } catch (e) {
    console.error(`🔴 No se pudo anotar el QR de pago en el chat: ${e.message}`);
  }
}

/** La última cotización validada del chat, o null. */
function leerCotizacion(phone) {
  const c = getConv(phone);
  return (c && c.cotizacion) || null;
}

function marcarAtendido(phone, quien) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone] || { messages: [], paused: false };
  c.atendidoAt = Date.now();
  c.atendidoPor = quien || "dueño";
  all[phone] = c;
  writeJSON(CONV_FILE, all);
  console.log(`✅ Chat marcado como atendido: ${phone} (${c.atendidoPor})`);
  return c;
}

/** Deshace el "ya lo atendí": el chat vuelve a la lista de pendientes. */
function desmarcarAtendido(phone) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone];
  if (!c) return null;
  delete c.atendidoAt;
  delete c.atendidoPor;
  all[phone] = c;
  writeJSON(CONV_FILE, all);
  return c;
}

function isPaused(phone) {
  return !!getConv(phone).paused;
}
function setPaused(phone, val) {
  ensure();
  const all = readJSON(CONV_FILE, {});
  const c = all[phone] || { messages: [], paused: false };
  c.paused = val;
  all[phone] = c;
  writeJSON(CONV_FILE, all);
}
// 🔴 ANTIDUPLICADOS DE PEDIDOS (22-sep). El bot emitió el bloque ##ORDER## dos
// veces para el mismo cliente, con 18 a 30 segundos de diferencia. Medido con
// datos reales: 7 registros para 4 clientes. Si el dueño despacha por el
// archivo, manda 3 paquetes de mas: ~$99.000 de producto mas 3 fletes tirados.
//
// El prompt ya le pide a la IA no repetir el cuadro de confirmación, pero eso
// es una instrucción y esto es un candado. La instrucción falló; el candado no
// depende de que el modelo se porte bien.
// ============================================================================
// 🔴 LOS DOS HUECOS QUE TENÍA ESTE CANDADO (23-sep)
//
// LO QUE PASÓ, en palabras del dueño: *"cayó supuestamente otra venta y es una
// duplicada de una de las guías que envié, y contestó la persona y la tomó otra
// vez como pedido"*. O sea: un cliente que YA había comprado y YA tenía su guía
// contestó el mensaje, y el bot volvió a emitir el bloque ##ORDER##.
//
// El pedido falso entró al conteo. Y eso es peor que un pedido de más: el dueño
// está decidiendo con esos números —CPA, cierre, cuánto recargar— y un pedido
// inventado los corrompe todos.
//
// HUECO 1 — LA VENTANA ERA DE 6 HORAS.
//   Se puso así porque el caso original era el bloque emitido dos veces con 18 a
//   30 segundos de diferencia. Pero acá el pedido original era de ANTES (ya tenía
//   guía enviada), así que el candado ni lo miró. La ventana pasa a 30 días.
//
// HUECO 2 — NO MIRABA SI EL PEDIDO YA SE HABÍA DESPACHADO.
//   Si un pedido ya tiene guía, el cliente que escribe NO está comprando otra
//   vez: está contestando la guía. Eso ahora se descarta siempre, sin importar
//   cuánto tiempo pasó.
//
// ⚠️ Y EL CASO QUE NO SE PUEDE DESCARTAR A CIEGAS: un cliente de verdad puede
// comprar otra vez. Si el pedido nuevo NO es idéntico al anterior, se GUARDA
// —una venta real no se tira nunca— pero se marca `posible_duplicado` para que
// el dueño la confirme antes de despachar, en vez de descubrirlo con el paquete
// enviado.
// ============================================================================
const VENTANA_PEDIDO_DUPLICADO_MS = 30 * 24 * 60 * 60 * 1000; // 30 días

/** Todos los pedidos anteriores de este mismo cliente, del más nuevo al más viejo. */
function pedidosDelMismoCliente(orders, nuevo) {
  const tel = String(nuevo.celular || nuevo.telefono_chat || "").replace(/\D/g, "");
  const chat = String(nuevo.telefono_chat || "");
  if (!tel && !chat) return [];
  return orders
    .filter((o) => {
      const telO = String(o.celular || o.telefono_chat || "").replace(/\D/g, "");
      // Se compara por teléfono Y por id de chat: los clientes con nombre de
      // usuario de WhatsApp no tienen teléfono, y ahí el chat es lo único que hay.
      return (tel && telO === tel) || (chat && String(o.telefono_chat || "") === chat);
    })
    .reverse();
}

// ============================================================================
// 🔴 «XL» Y «XL Y XL» SON EL MISMO PEDIDO — caso Heber (27-sep)
//
// LO QUE HABÍA: `mismoPedido` comparaba el total (numérico) y la talla como
// CADENA CRUDA. Eso significa que el mismo pedido escrito de otra forma no se
// reconocía como duplicado:
//
//   {total:155000, talla:"XL", unidades:2}         (del 25)
//   {total:155000, talla:"XL y XL", unidades:2}    (del 27)
//   String("XL") === String("XL y XL")  →  false   →  se guardaba otro pedido
//
// 🔑 Se compara por SIGNIFICADO, usando lo que ya existe en cotizacion.js:
// `unidadesDelPedido` y `tallasDelPedido` normalizan desde antes, y `mismoDestino`
// resuelve municipio/departamento. Acá solo se juntan.
//
// ⚠️ Y esto NO puede volverse un candado que mate una compra real. Este predicado
// solo se usa desde `esPedidoDuplicado`, que además exige mismo cliente y una
// ventana de tiempo corta. Una segunda compra explícita se atiende por otro camino
// (posventa.pideOtraCompra), no anulando esta comparación.
// ============================================================================

/** Las tallas del pedido como multiconjunto normalizado: ["L","XL"] → "l|xl". */
const firmaDeTallas = (o) => {
  const tallas = cotizacion.tallasDelPedido(o) || [];
  return tallas
    .map((t) => String(t).toLowerCase().replace(/[^a-z0-9]/g, ""))
    .sort()
    .join("|");
};

// ⚠️ EL COLOR Y LA CIUDAD NO ENTRAN ACÁ, y lo comprobé al revés: al meterlos, la
// prueba "el pedido anterior YA estaba confirmado" empezó a crear DOS registros
// cuando el cliente mandaba el mismo pedido con el color corregido. Un color
// distinto es una CORRECCIÓN del mismo pedido, no una compra nueva, y de eso ya se
// encarga `diferenciasEntre` sobre CAMPOS_DEL_PRODUCTO — que además lo deja
// marcado en vez de sobrescribirlo en silencio.
//
// Lo que rompió el caso Heber fue solo la TALLA comparada como cadena cruda, así
// que el arreglo se queda ahí: total + unidades + tallas por significado.
const mismoPedido = (a, b) => {
  // ==========================================================================
  // 🛒 PRODUCTOS DISTINTOS NUNCA SON EL MISMO PEDIDO (28-sep)
  //
  // 🔴 ESTE ES EL RIESGO CONCRETO QUE TRAJO EL SEGUNDO PRODUCTO, y no es teórico:
  // un conjunto impermeable en Bogotá cuesta $73.000, y UN intercomunicador en
  // Bogotá cuesta $73.000 también — mismo total, misma cantidad (1), y ninguno de
  // los dos tiene talla que los distinga, porque el V10 no usa tallas.
  //
  // Con la comparación anterior —total + unidades + tallas— esos dos pedidos eran
  // "el mismo". Consecuencia: un cliente que compra un impermeable y a los días un
  // intercomunicador, y su segundo pedido se descarta como duplicado. Se pierde una
  // venta y el cliente se queda esperando algo que nunca se despachó.
  //
  // El mismo problema aparece con 2 unidades en banda C: dos impermeables $148.000
  // y dos V10 $122.000 no chocan, pero otras bandas sí pueden coincidir.
  //
  // 🔑 Se compara con `||` a impermeable: los pedidos guardados ANTES de este
  // cambio no tienen el campo, y hay que seguir tratándolos como impermeables —
  // que es lo que son. Sin eso, un pedido viejo y uno nuevo del mismo impermeable
  // dejarían de reconocerse como duplicados y se colaría el defecto que el
  // antiduplicados vino a resolver.
  // ==========================================================================
  const prodA = a.producto || "impermeable";
  const prodB = b.producto || "impermeable";
  if (prodA !== prodB) return false;

  if (Number(a.total) !== Number(b.total)) return false;

  // Unidades por significado: el campo, la talla enumerada o el texto del producto.
  if (cotizacion.unidadesDelPedido(a).uds !== cotizacion.unidadesDelPedido(b).uds) return false;

  // Tallas como multiconjunto: "XL" vs "XL y XL" con 2 unidades es lo mismo si el
  // conjunto de tallas coincide o si uno de los dos no las detalla.
  const ta = firmaDeTallas(a);
  const tb = firmaDeTallas(b);
  if (ta && tb && ta !== tb) {
    // ⚠️ Excepción medida: una talla repetida y la misma talla dicha una sola vez
    // para dos unidades son la misma cosa ("XL" con unidades:2 ≡ "XL y XL").
    const unicasA = [...new Set(ta.split("|"))].join("|");
    const unicasB = [...new Set(tb.split("|"))].join("|");
    if (unicasA !== unicasB) return false;
  }

  return true;
};

/**
 * El pedido previo del MISMO cliente que quedó esperando el "sí", dentro de la
 * ventana de duplicados.
 *
 * 🔑 NO usa `mismoPedido`: ese exige mismo total y misma talla, y las dos cosas
 * cambian cuando el cliente corrige algo. Lo que define a este caso es que haya un
 * pedido de ese cliente marcado `sin_confirmar` y todavía fresco — la corrección
 * puede haber tocado cualquier campo, incluido el total.
 */
/**
 * @param {object} [contexto] { pedidoPendienteId } — el pedido concreto que el
 *   agente identificó como pendiente para esta conversación.
 */
function previoSinConfirmar(orders, nuevo, contexto = {}) {
  const ahora = Date.now();

  // 1️⃣ LO MEJOR: el agente dice EXACTAMENTE cuál es el pedido pendiente. Es un
  //    pedido concreto, no "alguno de este cliente".
  const pedido = contexto.pedidoPendienteId
    ? orders.find((o) => String(o.id || o.fecha) === String(contexto.pedidoPendienteId))
    : null;
  if (pedido) {
    return pedido.sin_confirmar && !pedido.anulado ? pedido : null;
  }

  // 2️⃣ Si no vino, se busca por IDENTIDAD DE OFERTA —no por firma de tarifa— y
  //    solo si la oferta coincide de verdad.
  const ofertaNueva = String(nuevo.oferta_id || "");
  for (const o of pedidosDelMismoCliente(orders, nuevo)) {
    if (!o.sin_confirmar || o.anulado) continue;
    const cuando = new Date(o.fecha).getTime();
    if (!Number.isFinite(cuando) || ahora - cuando > VENTANA_PEDIDO_DUPLICADO_MS) continue;
    const ofertaVieja = String(o.oferta_id || "");
    // ⚠️ Si los dos traen identidad de oferta y NO coinciden, no son la misma
    // compra. Y si alguno no la trae (registro viejo), se sigue permitiendo el
    // emparejamiento por cliente + ventana, que es lo que había antes.
    if (ofertaNueva && ofertaVieja && ofertaNueva !== ofertaVieja) continue;
    return o;
  }
  return null;
}

// ============================================================================
// 🔴 QUÉ DEFINE EL PRODUCTO, Y POR QUÉ IMPORTA LA DISTINCIÓN
//
// LO QUE SE ENCONTRÓ (revisión 26-sep): dos pedidos del mismo cliente con el mismo
// total y la misma ciudad pero DISTINTA TALLA Y COLOR se fusionaban en uno, y el
// resultado quedaba `listoParaDespachar: true`. O sea que una segunda compra podía
// borrar la primera sin que nadie se enterara.
//
// 🔑 La distinción que faltaba: hay campos que describen A DÓNDE VA el pedido
// (nombre, celular, dirección, pago) y campos que describen QUÉ SE VENDE (talla,
// color, cantidad, ciudad, total). Corregir los primeros no cambia la venta.
// Cambiar los segundos puede ser una corrección… o puede ser otra venta, y desde
// afuera NO SE PUEDE SABER cuál de las dos.
//
// Ante esa duda no se elige: se conservan los dos registros y se marcan. Perder
// una venta por fusionarla es peor que tener dos pedidos que alguien revisa.
// ============================================================================
// 🛒 "producto" entra acá desde el 28-sep. Si el producto cambia, NO es una
// corrección del mismo pedido: es otra cosa. Y este arreglo ya está diseñado para
// eso — cuando cambia un campo del producto, `saveOrder` conserva los DOS pedidos
// y los marca, en vez de escribir uno encima del otro en silencio.
const CAMPOS_DEL_PRODUCTO = ["producto", "talla", "color", "ciudad", "total", "unidades"];

// 🔴 QUIÉN RECIBE EL PEDIDO ES IDENTIDAD, NO UN DATO DE ENTREGA MÁS.
//
// La versión anterior metía `nombre` y `celular` entre los "datos de entrega" que
// se corrigen solos. La revisión lo reprodujo: un pedido para el destinatario A se
// escribió encima con los datos del destinatario B, y quedó despachable. Cambiar a
// quién va dirigido no es corregir un pedido, es —posiblemente— otro pedido.
const CAMPOS_DE_IDENTIDAD = ["nombre", "celular"];

// Lo único que puede corregirse sin cambiar ni el producto ni el destinatario. Y
// aun así, solo con una corrección identificable de por medio.
const CAMPOS_DE_ENTREGA = ["direccion", "pago"];

// ============================================================================
// 🧽 LO COSMÉTICO NO ES UNA DIFERENCIA
//
// 🔴 DEL FIN DE SEMANA 25-27: demasiados pedidos válidos obligaron al dueño a
// entrar al chat para descubrir que no había ningún problema. Varias de esas
// marcas salían de comparar cadenas crudas con `toLowerCase()`:
//
//   "casa naranja"        vs "casa color naranja"      → se leía como cambio
//   "Cra 5 # 4-3"         vs "cra 5 #4-3"              → idem
//   "Santa Bárbara"       vs "santa barbara"           → idem
//   "XL"                  vs "XL y XL" (2 unidades)    → idem
//
// 🔑 Se compara por SIGNIFICADO campo por campo. Lo que NO cambia: una dirección
// de verdad distinta, otra ciudad, otra cantidad o otro total siguen siendo
// diferencias, y siguen marcando el pedido.
// ============================================================================

// Ruido que no cambia el significado de una dirección ni de un color.
const PALABRAS_DE_RELLENO = new Set(["color", "de", "del", "la", "el", "los", "las", "un", "una", "y"]);

const aplanarTexto = (v) =>
  String(v == null ? "" : v)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((w) => w && !PALABRAS_DE_RELLENO.has(w))
    .join(" ")
    .trim();

// ============================================================================
// 🔴 12-dic: EL BOT REEMITÍA EL PEDIDO CON DATOS MÁS POBRES Y SE CREABA OTRO
//
// Casos reales del 12-dic (Pereira y Bogotá): el dueño ya había confirmado el
// pedido y el cliente contestó "Ok gracias" o repitió la dirección. La IA volvió
// a emitir el bloque, pero con el nombre a medias (solo el primer nombre en vez del
// nombre completo), un celular de relleno ("3000000000") y la dirección en otro
// orden o abreviada ("Mz-1 Cs-2" vs "Mz 1 Casa 2"). Eso se leía como "cambia
// a QUIÉN va dirigido" y quedaban DOS pedidos en REVISAR por una sola venta.
//
// 🔑 Ahora:
//   · nombre: si las palabras de uno están todas en el otro, es la misma persona
//   · celular: uno de relleno (0000…, 3000000000, 3001234567) no es un dato
//   · dirección: se comparan las palabras sin importar el orden, con las
//     abreviaturas de siempre expandidas (mz, cs, cra, cl, apto…)
//
// ⚠️ Lo que NO cambia: otro nombre de verdad, otro celular real u otra dirección
// siguen siendo diferencias y siguen frenando el pedido.
// ============================================================================
const ABREVIATURAS_DIRECCION = {
  mz: "manzana", mza: "manzana", manz: "manzana",
  cs: "casa", cas: "casa",
  cl: "calle", cll: "calle", cal: "calle", clle: "calle",
  cra: "carrera", kra: "carrera", kr: "carrera", cr: "carrera", carr: "carrera",
  ap: "apartamento", apt: "apartamento", apto: "apartamento", apartamento: "apartamento",
  br: "barrio", bro: "barrio", barr: "barrio",
  int: "interior", dg: "diagonal", diag: "diagonal",
  tv: "transversal", trans: "transversal", transv: "transversal",
  av: "avenida", avda: "avenida", no: "", n: "", nro: "",
};

/** Las palabras de una dirección, sin orden, con las abreviaturas expandidas. */
function palabrasDeDireccion(v) {
  return String(v == null ? "" : v)
    .replace(/(\d)([a-zA-Z])/g, "$1 $2")
    .replace(/([a-zA-Z])(\d)/g, "$1 $2")
    .split(" ")
    .map((w) => aplanarTexto(w))
    .join(" ")
    .split(/\s+/)
    .map((w) => (w in ABREVIATURAS_DIRECCION ? ABREVIATURAS_DIRECCION[w] : w))
    .filter(Boolean);
}

/** Un celular que no dice nada: vacío, corto, ceros o un relleno conocido. */
function celularDeRelleno(v) {
  const d = String(v == null ? "" : v).replace(/\D/g, "").slice(-10);
  if (d.length < 7) return true;
  if (/^0+$/.test(d)) return true;
  if (/^3?(\d)\1+$/.test(d)) return true; // 3000000000, 3333333333
  return ["3001234567", "1234567890", "3123456789"].includes(d);
}

/** ¿Todas las palabras de `a` están en `b`? (sin importar el orden) */
const palabrasDentro = (a, b) => a.length > 0 && a.every((w) => b.includes(w));

/** ¿Los dos valores de ESTE campo significan lo mismo? */
function mismoValorDeCampo(campo, a, b) {
  if (campo === "nombre") {
    const pa = aplanarTexto(a).split(" ").filter(Boolean);
    const pb = aplanarTexto(b).split(" ").filter(Boolean);
    if (palabrasDentro(pa, pb) || palabrasDentro(pb, pa)) return true;
    return aplanarTexto(a) === aplanarTexto(b);
  }
  if (campo === "celular") {
    if (celularDeRelleno(a) || celularDeRelleno(b)) return true;
    const d = (v) => String(v || "").replace(/\D/g, "").slice(-10);
    return d(a) === d(b);
  }
  if (campo === "direccion") {
    const pa = palabrasDeDireccion(a).sort().join(" ");
    const pb = palabrasDeDireccion(b).sort().join(" ");
    if (pa && pa === pb) return true;
    return aplanarTexto(a) === aplanarTexto(b);
  }
  if (campo === "total" || campo === "unidades") {
    return Number(a || 0) === Number(b || 0);
  }
  if (campo === "ciudad") {
    return cotizacion.mismoDestino(String(a || ""), String(b || ""));
  }
  if (campo === "talla") {
    const f = (v) =>
      cotizacion
        .tallasDelPedido({ talla: v })
        .map((t) => String(t).toLowerCase().replace(/[^a-z0-9]/g, ""))
        .sort()
        .join("|");
    const fa = f(a);
    const fb = f(b);
    if (fa && fb && fa === fb) return true;
    // "XL" y "XL y XL" son la misma talla repetida.
    const unicas = (s) => [...new Set(s.split("|"))].join("|");
    if (fa && fb && unicas(fa) === unicas(fb)) return true;
    return aplanarTexto(a) === aplanarTexto(b);
  }
  return aplanarTexto(a) === aplanarTexto(b);
}

/** Las diferencias entre dos pedidos, separadas por lo que significan. */
function diferenciasEntre(viejo, nuevo, campos) {
  const fuera = [];
  for (const campo of campos) {
    const a = String(nuevo[campo] == null ? "" : nuevo[campo]).trim();
    const b = String(viejo[campo] == null ? "" : viejo[campo]).trim();
    if (!a) continue; // vacío no corrige ni contradice nada
    if (mismoValorDeCampo(campo, a, b)) continue;
    // 🔴 12-dic: una dirección o un color con más o menos detalle ("Conjunto
    // Ejemplo II" vs "Carrera 1 # 2-3, casa 4, Conjunto Ejemplo II")
    // no contradice nada: es la IA reemitiendo el pedido con menos datos.
    if (campo === "direccion" || campo === "color") {
      const pa = campo === "direccion" ? palabrasDeDireccion(a) : aplanarTexto(a).split(" ").filter(Boolean);
      const pb = campo === "direccion" ? palabrasDeDireccion(b) : aplanarTexto(b).split(" ").filter(Boolean);
      if (palabrasDentro(pa, pb) || palabrasDentro(pb, pa)) continue;
    }
    fuera.push({ campo, viejo: b, nuevo: a });
  }
  return fuera;
}

function esPedidoDuplicado(orders, nuevo, contexto = {}) {
  const ahora = Date.now();
  for (const o of pedidosDelMismoCliente(orders, nuevo)) {
    if (!mismoPedido(o, nuevo)) continue;

    const cuando = new Date(o.fecha).getTime();

    // Ya se despachó: el cliente está contestando la guía, no comprando de nuevo.
    // 🔴 10-dic (radios a Plato): un cliente que compró el 26-nov volvió a pedir
    // el MISMO combo y lo confirmó con "confirmo"; el pedido se tiró como
    // duplicado y el bot le mandó la guía vieja. Si el despachado tiene más de 7
    // días y el nuevo viene confirmado, es una recompra: se guarda, marcada
    // `posible_duplicado` para que alguien la mire antes de despachar.
    if (o.guia) {
      const viejo = Number.isFinite(cuando) && ahora - cuando > 7 * 24 * 60 * 60 * 1000;
      // ...y solo si el cuadro que confirmó se mandó DESPUÉS de ese despacho: un
      // "ok" a la guía no trae cuadro nuevo, así que sigue siendo duplicado.
      const cuadro = Number(contexto.cuadroEnviadoEl) || 0;
      if (viejo && nuevo.sin_confirmar !== true && cuadro > cuando) {
        nuevo.posible_duplicado = true;
        continue;
      }
      return o;
    }

    if (Number.isFinite(cuando) && ahora - cuando <= VENTANA_PEDIDO_DUPLICADO_MS) return o;
  }
  return null;
}

const VENTANA_ADICIONAL_REPETIDA_MS = 2 * 60 * 60 * 1000; // 2 horas

/** Una compra adicional idéntica de este cliente, guardada hace poco. */
function adicionalYaGuardada(orders, nuevo, ahora = Date.now()) {
  for (const o of pedidosDelMismoCliente(orders, nuevo)) {
    if (o.compra_adicional !== true || o.anulado) continue;
    if (!mismoPedido(o, nuevo)) continue;
    const cuando = new Date(o.fecha).getTime();
    if (Number.isFinite(cuando) && ahora - cuando <= VENTANA_ADICIONAL_REPETIDA_MS) return o;
  }
  return null;
}

/**
 * El cliente ya compró antes, pero este pedido NO es idéntico. Puede ser una
 * compra de verdad o el bot confundiéndose: se guarda y se marca.
 */
function pedidoSospechoso(orders, nuevo) {
  const previos = pedidosDelMismoCliente(orders, nuevo);
  if (previos.length === 0) return null;
  return previos[0];
}

// ============================================================================
// 🔴 LA FECHA NO ES UN IDENTIFICADOR ÚNICO (23-sep)
//
// Los pedidos se identificaban por `fecha` para pegarles la guía y para
// anularlos, y el comentario decía "el ISO del momento en que se guardó, único".
// NO ES ÚNICO: `toISOString()` tiene resolución de milisegundo, y dos pedidos
// guardados en el mismo milisegundo salen con la misma fecha.
//
// Lo delató una prueba: dos pedidos distintos quedaron con
// `2026-09-24T01:06:40.326Z` los dos. Y `findIndex` devuelve el primero que
// coincide, así que:
//
//   · anular un pedido podía anular OTRO
//   · una guía podía quedar pegada al pedido equivocado → paquete a otra persona
//
// En producción los pedidos entran separados por segundos, así que la colisión
// es poco probable — pero "poco probable" sobre el despacho de un paquete no es
// una garantía. Ahora cada pedido lleva `id` propio y las búsquedas lo usan,
// cayendo a `fecha` solo para los pedidos viejos que ya están guardados sin id.
// ============================================================================
const { randomUUID } = require("crypto");

/** Encuentra el índice de un pedido por id (o por fecha, si es uno viejo). */
function indiceDePedido(orders, ref) {
  const r = String(ref || "");
  if (!r) return -1;
  const porId = orders.findIndex((o) => o.id && String(o.id) === r);
  if (porId !== -1) return porId;
  return orders.findIndex((o) => o.fecha === r);
}

function saveOrder(order, contexto = {}) {
  const record = { ...order, id: randomUUID(), fecha: new Date().toISOString() };

  // 🎯 Pegarle el anuncio que trajo al cliente. Va ACÁ, en el store, y no en
  // quien llama, para que ningún camino nuevo se olvide de hacerlo.
  //
  // ⚠️ Envuelto en try/catch y ANTES del log de abajo por una razón concreta:
  // esto lee del disco, y si el disco falla no puede tumbar el guardado del
  // pedido. La atribución es información valiosa; el pedido es la venta.
  try {
    const anuncio = atribucionDe(record.telefono_chat);
    if (anuncio) {
      record.anuncio_id = anuncio.source_id;
      record.anuncio_origen = anuncio.source_url || null;
      record.anuncio_tipo = anuncio.source_type || null;
      record.ctwa_clid = anuncio.ctwa_clid || null;
    }
  } catch (e) {
    console.error(`⚠️  No se pudo leer la atribución del anuncio: ${e.message}`);
  }

  // 📊 ¿ESTA VENTA VINO DE UN SEGUIMIENTO? Si al cliente se le había mandado un
  // toque, se anota cuál fue el último. Es lo único que permite contestar si el
  // seguimiento paga o solo hace ruido.
  try {
    const conv = getConv(record.telefono_chat);
    if (conv && conv.segPasoReciente) {
      record.venta_tras_seguimiento = conv.segPasoReciente;
      marcarCompraDeSeguimiento(record.telefono_chat, conv.segPasoReciente);
    }
  } catch (e) {
    console.error(`⚠️  No se pudo atribuir la venta al seguimiento: ${e.message}`);
  }

  // 💸 20-dic: el cliente manda el comprobante y DESPUÉS sus datos. El pedido nacía
  // sin la marca, así que el bot le pedía otra vez un comprobante que ya tenía y el
  // panel decía "todavía no lo mandó". Si llegó en las últimas 24 h, se hereda.
  try {
    const conv = getConv(record.telefono_chat);
    const llego = Number((conv && conv.comprobanteRecibidoEl) || 0);
    if (record.comprobante_recibido === undefined && esPagoAnticipado(record) && llego > Date.now() - 24 * 60 * 60 * 1000) {
      const d = conv.comprobanteDatos || {};
      record.comprobante_recibido = true;
      record.comprobante_recibido_el = new Date(llego).toISOString();
      record.comprobante_monto = Number(d.monto) > 0 ? Number(d.monto) : null;
      record.comprobante_banco = String(d.banco || "") || null;
      record.comprobante_referencia = String(d.referencia || "") || null;
    }
  } catch (e) {
    console.error(`⚠️  No se pudo heredar el comprobante del chat: ${e.message}`);
  }

  // 🛟 RED DE SEGURIDAD — ESTO VA PRIMERO, ANTES DE TOCAR EL DISCO.
  // El pedido se escribe COMPLETO en el log antes de cualquier operación que
  // pueda fallar. Los logs de Render sobreviven a los despliegues, así que si
  // el disco falla o no está montado, el pedido se recupera buscando
  // "PEDIDO_JSON" en los logs. Un pedido perdido es una venta perdida.
  //
  // ⚠️ El orden importa y ya me equivoqué una vez: tenía `ensure()` arriba, y
  // si ensure() lanzaba excepción el log NUNCA se escribía — justo en el caso
  // en que más se necesita. La red de seguridad va antes del riesgo.
  console.log("PEDIDO_JSON " + JSON.stringify(record));

  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);

    // ======================================================================
    // 🔴 EL ANTI-DUPLICADOS NO PUEDE COMERSE UNA SEGUNDA COMPRA REAL
    //
    // Lo encontré probando el caso Heber: cuando pidió "quiero otros dos para mi
    // hermano" —mismo producto, misma ciudad, mismo total—, `esPedidoDuplicado` lo
    // leyó como el modelo reemitiendo el mismo bloque y lo ignoró. O sea que la
    // mejora de la equivalencia semántica de tallas, sola, habría cambiado un
    // pedido fantasma por una venta perdida.
    //
    // 🔑 `compra_adicional` lo pone el agente solo cuando el cliente lo pidió con
    // palabras y ya pasó el candado de confirmación. Eso es decisión del cliente,
    // no una coincidencia de campos, así que el anti-duplicados no aplica.
    //
    // ⚠️ El anti-duplicados NO se retira para nada más: el bloque reemitido por el
    // modelo, que es para lo que existe, se sigue ignorando igual.
    // ======================================================================
    // 🔴 10-dic: la compra adicional se salta el antiduplicados UNA vez. Si ya hay
    // una compra adicional idéntica de este cliente en las últimas 2 horas, el
    // bloque nuevo es la IA reemitiéndola, no una tercera compra.
    const repetido =
      record.compra_adicional === true
        ? adicionalYaGuardada(orders, record)
        : esPedidoDuplicado(orders, record, contexto);
    if (record.compra_adicional === true) {
      console.log(
        `🛒 COMPRA ADICIONAL de ${record.nombre || "?"}: el cliente pidió otro pedido ` +
          `explícitamente, así que NO se aplica el anti-duplicados.`
      );
    }

    // ======================================================================
    // ✅ LA CONFIRMACIÓN QUE LLEGA DESPUÉS COMPLETA EL PEDIDO, NO CREA OTRO
    //
    // DE DÓNDE SALE (26-sep): un pedido seguía marcado `sin_confirmar` después
    // de un "Sí" explícito del cliente.
    //
    // La secuencia era ésta: el bot muestra el cuadro y emite el bloque antes de
    // que el cliente conteste → el pedido se guarda marcado `sin_confirmar`
    // (candado del 23-sep, correcto). El cliente dice "Sí". El bot vuelve a
    // emitir el bloque → el candado antiduplicados lo descarta, y hace bien.
    //
    // 🔴 PERO EL PRIMERO SE QUEDABA MARCADO PARA SIEMPRE. El dueño veía
    // "🔴 SIN CONFIRMAR" en un pedido que el cliente sí había confirmado, y la
    // regla del panel es no despachar esos sin leer el chat. O sea: una venta
    // confirmada frenada por una marca vieja.
    //
    // Ahora, si llega un duplicado que YA viene confirmado y el original estaba
    // marcado, se le levanta la marca al original en vez de descartar y olvidar.
    // No se crea un pedido nuevo: se completa el que ya existe.
    // ======================================================================
    // ========================================================================
    // 🔎 EL PEDIDO PREVIO QUE ESTÁ ESPERANDO EL "SÍ"
    //
    // 🔴 Se busca APARTE de `esPedidoDuplicado`, y por una razón concreta que
    // señaló la revisión: ese exige MISMO TOTAL Y MISMA TALLA, y una corrección de
    // talla cambia justamente la talla. Con el criterio viejo, el cliente que
    // corregía la talla y confirmaba generaba un pedido NUEVO y dejaba el anterior
    // marcado para siempre: dos pedidos donde había una venta.
    // ========================================================================
    const esperandoConfirmacion = previoSinConfirmar(orders, record, contexto);
    if (esperandoConfirmacion && !record.sin_confirmar) {
      const i = indiceDePedido(orders, esperandoConfirmacion.id || esperandoConfirmacion.fecha);
      if (i !== -1) {
        // ==================================================================
        // 🔴 QUITAR LA MARCA NO ALCANZA SI EL REGISTRO QUEDÓ VIEJO
        //
        // LO QUE SEÑALÓ LA REVISIÓN (26-sep), y es exacto: `mismoPedido` compara
        // SOLO el total y la talla:
        //
        //     Number(a.total) === Number(b.total) && a.talla === b.talla
        //
        // Así que si el cliente CORRIGIÓ el color o la dirección, el pedido nuevo
        // sigue contando como duplicado —mismo total, misma talla— y la versión
        // guardada conserva el color viejo. Levantarle la marca ahí es peor que
        // dejarla puesta: el pedido queda "confirmado" con el dato equivocado y
        // se despacha una franja roja a quien la cambió a azul.
        //
        // 🔑 Ahora ANTES de quitar la marca se traen las correcciones. El dato más
        // nuevo gana, pero solo si viene con contenido: un campo vacío en el
        // pedido nuevo NO borra uno bueno del anterior.
        // ==================================================================
        // ==================================================================
        // 🚚 SI EL ANTERIOR YA TIENE GUÍA, NO SE TOCA
        //
        // El paquete ya salió con esos datos. Reescribirle el color o la dirección
        // a un pedido despachado es describir algo que no pasó: la guía dice una
        // cosa y el registro diría otra. Se guarda el nuevo aparte, marcado, y lo
        // resuelve una persona.
        // ==================================================================
        if (orders[i].guia) {
          const conAviso = {
            ...record,
            pendiente_revision: true,
            motivo_precio:
              `el pedido anterior de este cliente ya tiene guía (${orders[i].guia}): ` +
              "hay que decidir si esto es una corrección de ese despacho o una venta nueva",
          };
          orders.push(conAviso);
          writeJSON(ORDERS_FILE, orders);
          console.warn(
            `🚚 PEDIDO SOBRE UNO YA DESPACHADO (${record.nombre || "?"}): el anterior tiene guía ` +
              `${orders[i].guia}. NO se modificó el despachado; el nuevo queda marcado para revisión.`
          );
          return conAviso;
        }

        // ==================================================================
        // 🔴 SI CAMBIÓ LO QUE SE VENDE, NO SE FUSIONA: SE CONSERVAN LOS DOS
        //
        // Acá estaba el agujero. Un pedido con la misma ciudad y el mismo total
        // pero otra talla y otro color se tomaba por "corrección", se escribía
        // encima del anterior y quedaba listo para despachar. Si eran dos compras,
        // una desapareció sin dejar rastro.
        //
        // No hay forma de saber desde afuera si el cliente se corrigió o volvió a
        // comprar. Así que no se decide: se guardan los dos y se marcan para que
        // una persona lo mire. El pedido viejo CONSERVA su marca de sin confirmar.
        // ==================================================================
        const cambiosDeProducto = diferenciasEntre(orders[i], record, CAMPOS_DEL_PRODUCTO);
        const cambiosDeIdentidad = diferenciasEntre(orders[i], record, CAMPOS_DE_IDENTIDAD);
        const cambiosDeEntrega = diferenciasEntre(orders[i], record, CAMPOS_DE_ENTREGA);

        // ==================================================================
        // 🔑 CUÁNDO SE PUEDE ACTUALIZAR EL PEDIDO PENDIENTE, Y CUÁNDO NO
        //
        // Tres condiciones, y las tres tienen que darse:
        //   1. hay un pedido pendiente CONCRETO (lo trae el contexto o la oferta)
        //   2. no cambió ni el producto ni el destinatario
        //   3. si cambia algo de la entrega, hay una CORRECCIÓN IDENTIFICABLE
        //      del cliente que lo respalde
        //
        // 🔴 La condición 3 es la que faltaba. Antes cualquier diferencia en los
        // "datos de entrega" se daba por corrección; el reporte mostró que también
        // puede ser una segunda compra para otra persona. Si nadie corrigió nada,
        // no hay nada que corregir.
        // ==================================================================
        const hayCorreccion = contexto.hayCorreccion === true;
        const ambiguo =
          cambiosDeProducto.length > 0 ||
          cambiosDeIdentidad.length > 0 ||
          (cambiosDeEntrega.length > 0 && !hayCorreccion);

        if (ambiguo) {
          const todos = [...cambiosDeIdentidad, ...cambiosDeProducto, ...cambiosDeEntrega];
          const resumenCambios = todos
            .map((d) => `${d.campo}: "${d.viejo || "(vacío)"}" vs "${d.nuevo}"`)
            .join(" · ");
          const porQue = cambiosDeIdentidad.length
            ? "cambia a QUIÉN va dirigido"
            : cambiosDeProducto.length
            ? "cambia QUÉ se vende"
            : "cambian datos de entrega y el cliente no pidió ninguna corrección";
          const motivo =
            `puede ser una corrección del pedido anterior o una compra nueva, y no se puede ` +
            `distinguir (${porQue}): ${resumenCambios}. Los DOS quedan guardados; hay que ` +
            `decidir cuál vale.`;

          orders[i] = {
            ...orders[i],
            pendiente_revision: true,
            motivo_precio: [orders[i].motivo_precio, motivo].filter(Boolean).join(" · "),
          };
          const nuevoMarcado = {
            ...record,
            pendiente_revision: true,
            motivo_precio: motivo,
            posible_correccion_de: orders[i].id || orders[i].fecha,
          };
          orders.push(nuevoMarcado);
          writeJSON(ORDERS_FILE, orders);
          console.warn(
            `🔀 DOS PEDIDOS QUE PUEDEN SER UNO (${record.nombre || "?"}): ${porQue} — ` +
              `${resumenCambios}. NO se fusionaron y NINGUNO queda listo para despachar: ` +
              "lo resuelve una persona."
          );
          return nuevoMarcado;
        }

        // Llegados acá: mismo producto, mismo destinatario, y si algo de la entrega
        // cambió es porque el cliente lo corrigió explícitamente.
        const correcciones = [];
        const traidos = {};
        for (const d of cambiosDeEntrega) {
          traidos[d.campo] = record[d.campo];
          correcciones.push(`${d.campo}: "${d.viejo || "(vacío)"}" → "${d.nuevo}"`);
        }
        // ⚠️ Acá ya NO puede haber cambiado ni la ciudad ni el total: los dos son
        // campos de producto, así que ese caso salió por la rama de arriba.

        // ==================================================================
        // 🔒 RECONCILIAR LAS VALIDACIONES CON LOS DATOS FINALES
        //
        // 🔴 LO QUE SEÑALÓ LA REVISIÓN, y era el peor de los tres bloqueos: al
        // levantar `sin_confirmar` se copiaban los campos comerciales y se
        // DESCARTABAN las alertas del pedido nuevo. Un pedido que llegaba con
        // `precio_no_cuadra: true` terminaba sin ninguna marca y
        // `listoParaDespachar()` devolvía **true**. O sea: el mecanismo que existe
        // para frenar un despacho lo estaba habilitando.
        //
        // 🔑 Las alertas se UNEN, no se reemplazan: si la traía el viejo o la trae
        // el nuevo, queda. Y `sin_confirmar` solo responde "¿el cliente dijo sí?" —
        // que sí lo dijo. Las demás razones para no despachar siguen su camino.
        //
        // Un cambio de destino o de total además OBLIGA a recotizar: el "sí" del
        // cliente fue sobre el cuadro anterior, no sobre estos números.
        // ==================================================================
        const alertas = {};
        const heredarAlerta = (campo) => {
          if (record[campo] !== undefined && record[campo] !== null && record[campo] !== false) {
            alertas[campo] = record[campo];
          } else if (orders[i][campo] !== undefined && orders[i][campo] !== null && orders[i][campo] !== false) {
            alertas[campo] = orders[i][campo];
          }
        };
        for (const campo of [
          "precio_no_cuadra",
          "pendiente_revision",
          "motivo_precio",
          "total_esperado",
          "sinTelefono",
          "posible_duplicado",
          "pedido_previo_total",
          "direccion_dudosa",
          "direccion_falta",
          "entrega",
        ]) {
          heredarAlerta(campo);
        }

        const { sin_confirmar, motivo_sin_confirmar, ...limpio } = orders[i];
        orders[i] = {
          ...limpio,
          ...traidos,
          ...alertas,
          confirmado_despues: new Date().toISOString(),
          ...(correcciones.length ? { correcciones_aplicadas: correcciones } : {}),
        };
        writeJSON(ORDERS_FILE, orders);

        const bloqueos = textoDeRevision(orders[i]);
        console.log(
          `✅ CONFIRMACIÓN POSTERIOR: el pedido de ${orders[i].nombre || "?"} por $${orders[i].total} ` +
            "ya tenía el 'sí' del cliente. Se le quitó la marca de sin confirmar (no se duplicó)." +
            (correcciones.length
              ? `\n   🔧 Y se trajeron las correcciones del cliente: ${correcciones.join(" · ")}`
              : "") +
            (bloqueos
              ? `\n   🔴 PERO SIGUE SIN PODER DESPACHARSE: ${bloqueos}`
              : "")
        );
        return {
          ...orders[i],
          duplicadoIgnorado: true,
          confirmadoDespues: true,
          correccionesAplicadas: correcciones,
        };
      }
    }

    // ========================================================================
    // 🔧 UN DUPLICADO QUE TRAE UN DATO DISTINTO NO ES SOLO UN DUPLICADO
    //
    // Caso: el pedido anterior YA estaba confirmado y el cliente corrige el color.
    // El candado antiduplicados lo descartaba en silencio y la corrección se
    // perdía — el dueño despachaba el color viejo sin saber que el cliente lo
    // había cambiado.
    //
    // ⚠️ Tampoco se aplica sola: el pedido ya estaba confirmado y puede estar
    // alistado. Se marca para que una persona decida, que es lo único honesto
    // cuando no se puede saber cuál de los dos datos vale.
    // ========================================================================
    if (repetido && !repetido.guia) {
      const j = indiceDePedido(orders, repetido.id || repetido.fecha);
      const diferencias = [];
      const mejoras = {};
      // 20-dic (Quibdó, Cali, Chaparral): el bot le pide al cliente la dirección que
      // falta, él contesta "la recojo en la oficina" o da la calle, y eso contaba
      // como un dato en conflicto: el pedido se quedaba en REVISAR con la
      // dirección vieja, el bot decía "estoy confirmando el valor del envío" y al
      // otro día le volvía a pedir la dirección. Si la guardada no servía, la
      // nueva no la contradice: la completa.
      const completaLaDireccion = direccionIncompleta(repetido) && !direccionIncompleta(record);
      for (const campo of ["nombre", "celular", "ciudad", "direccion", "color", "talla", "pago"]) {
        const nuevo = String(record[campo] == null ? "" : record[campo]).trim();
        const viejo = String(repetido[campo] == null ? "" : repetido[campo]).trim();
        // 🔴 24-oct: comparaba solo en minúsculas, así que "Oficina Interrapidisimo" y
        // "Oficina Interrapidísimo" contaban como datos distintos y la primera venta de
        // radios quedó en REVISAR por una tilde. Se usa la misma comparación por
        // significado que el resto del archivo (sin tildes, sin signos, misma ciudad).
        if (!nuevo || mismoValorDeCampo(campo, nuevo, viejo)) continue;
        if (campo === "direccion" && completaLaDireccion) {
          for (const k of ["direccion", "entrega", "direccion_estado", "transportadora", "direccion_dudosa", "direccion_falta"]) {
            mejoras[k] = record[k];
          }
          continue;
        }
        // 🔴 10-dic: "Hospital La Vega (sobre las perimetrales)" vs "Hospital La
        // Vega", o "Azul (2XL) y Morado (L)" vs "Azul y Morado", dejaban el pedido
        // en REVISAR y al cliente esperando con el chat en pausa. Si un valor es el
        // otro con más o menos detalle, no hay conflicto: se queda el más completo.
        if (campo === "direccion" || campo === "color") {
          const pal = (v) => aplanarTexto(v).split(/\s+/).filter(Boolean);
          const pn = pal(nuevo), pv = pal(viejo);
          const dentro = (a, b) => a.length > 0 && a.every((w) => b.includes(w));
          if (dentro(pn, pv)) continue;
          if (dentro(pv, pn)) { mejoras[campo] = nuevo; continue; }
        }
        diferencias.push(`${campo}: el pedido guardado dice "${viejo || "(vacío)"}" y el cliente ahora dice "${nuevo}"`);
      }
      if (j !== -1 && !diferencias.length && Object.keys(mejoras).length) {
        orders[j] = { ...orders[j], ...mejoras };
        writeJSON(ORDERS_FILE, orders);
        console.log(`🔧 ${record.nombre || "?"}: el cliente agregó detalle (${Object.keys(mejoras).join(", ")}); se actualizó sin revisión.`);
        return { ...orders[j], duplicadoIgnorado: true };
      }
      if (j !== -1 && diferencias.length) {
        orders[j] = {
          ...orders[j],
          pendiente_revision: true,
          motivo_precio: [orders[j].motivo_precio, `hay datos que no coinciden — ${diferencias.join(" · ")}`]
            .filter(Boolean)
            .join(" · "),
          correcciones_sin_aplicar: diferencias,
        };
        writeJSON(ORDERS_FILE, orders);
        console.warn(
          `🔧 DUPLICADO CON DATOS DISTINTOS: ${record.nombre || "?"} — ${diferencias.join(" · ")}. ` +
            "NO se aplicó solo (el pedido ya estaba confirmado); queda marcado para revisión."
        );
        return { ...orders[j], duplicadoIgnorado: true, correccionesSinAplicar: diferencias };
      }
    }

    if (repetido) {
      console.warn(
        `⏭️  PEDIDO DUPLICADO NO GUARDADO: ${record.nombre || "?"} (${record.celular || record.telefono_chat}) ` +
          `por $${record.total}. Ya existe uno igual de ${repetido.fecha}` +
          (repetido.guia ? ` y YA SE DESPACHÓ (guía ${repetido.guia})` : "") +
          ". El bot volvió a emitir el bloque."
      );
      return { ...repetido, duplicadoIgnorado: true };
    }

    // ========================================================================
    // Compró antes, pero este pedido es distinto. Puede ser real: se guarda,
    // marcado, para que el dueño lo confirme antes de despachar.
    //
    // 🔴 PERO NO TODO CLIENTE REPETIDO ES SOSPECHOSO. Esta marca es la que más
    // falsos positivos generó el fin de semana del 25-27: mandaba al dueño a
    // entrar al chat para descubrir que no había ningún problema.
    //
    // 🔑 Dos casos quedan fuera, y los dos son inequívocos porque alguien ya los
    // decidió explícitamente aguas arriba:
    //
    //   · `modifica_a` → es una MODIFICACIÓN que el cliente confirmó. El pedido
    //     anterior es el que está reemplazando, no un duplicado misterioso.
    //   · `compra_adicional` → el cliente pidió otra compra con palabras
    //     ("quiero otros dos para mi hermano"). Eso es una venta nueva, y
    //     marcarla como sospechosa es castigar al mejor cliente.
    //
    // ⚠️ Lo que NO cambia: cualquier otro pedido distinto de un cliente que ya
    // compró sigue marcándose. El anti-duplicados no se retira.
    // ========================================================================
    const previo = pedidoSospechoso(orders, record);
    // 🛒 COMPRAR OTRO PRODUCTO NO ES SOSPECHOSO (28-sep).
    //
    // Un cliente que ya tiene su impermeable y a los días pide un intercomunicador
    // no está repitiendo nada: son dos cosas distintas. Marcarlo con "¿REPETIDO?"
    // le crea al dueño trabajo de verificación por un pedido que está perfecto — y
    // el panel ya tiene bastantes marcas que sí hay que mirar.
    //
    // ⚠️ Solo cuando los productos son DISTINTOS de verdad. Dos pedidos del mismo
    // producto siguen marcándose igual que antes: el anti-duplicados no se retira.
    const otroProducto =
      Boolean(previo) && (previo.producto || "impermeable") !== (record.producto || "impermeable");
    const decididoAdrede =
      Boolean(record.modifica_a) || record.compra_adicional === true || otroProducto;
    if (previo && decididoAdrede) {
      console.log(
        `🔁 Cliente repetido NO marcado como sospechoso (${record.nombre || "?"}): ` +
          (record.modifica_a
            ? `es una modificación confirmada del pedido ${record.modifica_a}.`
            : otroProducto
              ? `su pedido anterior era de otro producto (${previo.producto || "impermeable"}) ` +
                `y este es de ${record.producto || "impermeable"}.`
              : "el cliente pidió explícitamente otra compra.")
      );
    }
    if (previo && !decididoAdrede) {
      record.posible_duplicado = true;
      record.pedido_previo_fecha = previo.fecha;
      record.pedido_previo_total = previo.total;
      console.warn(
        `⚠️  POSIBLE PEDIDO REPETIDO: ${record.nombre || "?"} (${record.celular || record.telefono_chat}) ` +
          `ya tenía un pedido de $${previo.total} del ${previo.fecha}` +
          (previo.guia ? ` (guía ${previo.guia})` : "") +
          `. El nuevo es por $${record.total}. SE GUARDA, pero hay que confirmarlo.`
      );
    }

    orders.push(record);
    writeJSON(ORDERS_FILE, orders);
  } catch (e) {
    // Si no se pudo escribir, que quede clarísimo en el log. El pedido ya está
    // arriba en formato recuperable, así que no se pierde.
    console.error(
      `🔴 NO SE PUDO GUARDAR EL PEDIDO EN DISCO (${e.message}). ` +
        "Está en el log de arriba como PEDIDO_JSON — recuperalo de ahí."
    );
  }
  return record;
}

// ============================================================================
// GUÍAS YA ENVIADAS — el candado para no mandarle dos veces la misma guía
//
// Se guarda en disco, no en memoria, y la razón importa: Render reinicia el
// proceso por cualquier cosa (despliegue, inactividad del plan gratis, ajuste
// de variables). Si esto viviera en memoria, el reinicio borraría el registro y
// el dueño que sube el PDF otra vez le mandaría la guía repetida a todo el
// mundo. Es exactamente el fallo que ya pasó dos veces hoy con otra forma.
// ============================================================================

// ============================================================================
// 🔴 LOS FALLOS DE ENTREGA, EN DISCO (25-sep)
//
// DE DÓNDE SALE: el cierre del día se mandó dos noches seguidas por plantilla,
// Meta respondió 200 con id de mensaje las dos veces, y NUNCA LLEGÓ.
//
// El motivo sí venía: Meta lo manda por webhook como un evento `statuses` con
// `status: "failed"` y un código de error. El bot ya lo escuchaba… y lo guardaba
// en un array en MEMORIA (los últimos 60), que se borra en cada reinicio. Render
// reinicia por cualquier cosa, así que cuando se fue a buscar la explicación ya
// no estaba. Está anotado como trampa #6 del proyecto.
//
// 🔑 Por eso esto va a DISCO. Un envío que Meta acepta y después descarta se ve
// idéntico a uno que funcionó: el registro del fallo es la ÚNICA forma de
// distinguirlos, y no puede depender de que nadie haya reiniciado el servicio.
//
// Se guardan solo los FALLOS, no todos los estados. Cada mensaje genera varios
// eventos (sent, delivered, read) y escribirlos todos en disco sería mucho ruido
// y mucha escritura; lo que hace falta para diagnosticar es lo que se rompió.
// ============================================================================
const MAX_FALLOS = 200;

/** Anota que Meta descartó un mensaje, con el motivo que ella misma dio. */
function anotarFalloEntrega(datos) {
  // 🛟 Al log primero, igual que con los pedidos: si el disco falla, el motivo
  // no se pierde. Es justamente el dato que nunca hay cuando se necesita.
  console.error("FALLO_ENTREGA_JSON " + JSON.stringify(datos));
  try {
    ensure();
    const todos = readJSON(FALLOS_FILE, []);
    todos.push({ ...datos, cuando: new Date().toISOString() });
    writeJSON(FALLOS_FILE, todos.slice(-MAX_FALLOS));
    return true;
  } catch (e) {
    console.error(`⚠️  No se pudo guardar el fallo de entrega: ${e.message}`);
    return false;
  }
}

/** Los fallos de entrega guardados, del más nuevo al más viejo. */
function fallosDeEntrega(limite = 50) {
  try {
    ensure();
    return readJSON(FALLOS_FILE, []).slice(-limite).reverse();
  } catch (e) {
    return [];
  }
}

// ============================================================================
// 🔴 LOS PLANES PENDIENTES DE CONFIRMAR, EN DISCO (25-sep)
//
// DE DÓNDE SALE. El dueño intentó avisar las primeras novedades y el panel le
// devolvió "No salió: el servidor respondió 400".
//
// LA CAUSA: entre "Revisar" y "Enviar" hay dos pasos. El primero calcula a quién
// se le puede escribir y qué, y guarda ese plan; el segundo lo manda. El plan
// vivía en un `new Map()` en memoria, y Render reinicia el proceso por cualquier
// cosa — sobre todo un despliegue, y ese día hubo varios seguidos. Al reiniciar,
// el plan desaparecía y el segundo paso respondía 400.
//
// 🔑 Y LO QUE LO HACE PEOR ES QUE EL ERROR NO SE ENTIENDE. El dueño hizo todo
// bien: pegó las novedades, revisó, marcó y le dio enviar. El sistema le dijo
// "400" por algo que pasó por dentro y que él no podía ni ver ni evitar.
//
// Es la misma familia que la trampa #6 (el log de eventos en memoria) y que los
// fallos de entrega: estado que importa, guardado donde no sobrevive.
//
// ⚠️ ACÁ NO SE GUARDAN LOS PLANES DE GUÍAS, y es a propósito: esos llevan las
// páginas del PDF como Buffer, y volcarlas a disco en cada subida es pesado. Ese
// caso tiene el mismo bug y se arregla distinto (guardando el PDF una vez).
// ============================================================================
function guardarPlan(tipo, id, datos) {
  try {
    ensure();
    const todos = readJSON(PLANES_FILE, {});
    todos[`${tipo}:${id}`] = { tipo, id, creado: Date.now(), ...datos };
    writeJSON(PLANES_FILE, todos);
    return true;
  } catch (e) {
    // Que no se pueda guardar en disco no puede impedir el envío: el plan sigue
    // en memoria y el flujo normal (sin reinicio en medio) funciona igual.
    console.error(`⚠️  No se pudo guardar el plan ${tipo}:${id}: ${e.message}`);
    return false;
  }
}

/** Devuelve el plan guardado, o null si no está o ya venció. */
function leerPlan(tipo, id, ttlMs) {
  try {
    ensure();
    const p = readJSON(PLANES_FILE, {})[`${tipo}:${id}`];
    if (!p) return null;
    // ⚠️ `ttlMs != null` y no `ttlMs`: con `if (ttlMs)` un TTL de 0 se saltaba el
    // chequeo y devolvía el plan como si estuviera fresco. Y `>=` en vez de `>`
    // por la trampa #1: `Date.now()` tiene resolución de milisegundo, así que un
    // plan guardado y leído en el mismo milisegundo daba edad 0.
    if (ttlMs != null && Date.now() - Number(p.creado || 0) >= ttlMs) return null;
    return p;
  } catch (e) {
    return null;
  }
}

function borrarPlan(tipo, id) {
  try {
    ensure();
    const todos = readJSON(PLANES_FILE, {});
    delete todos[`${tipo}:${id}`];
    writeJSON(PLANES_FILE, todos);
  } catch (e) {
    /* si no se puede borrar, el TTL lo limpia */
  }
}

/** Borra los planes vencidos, para que el archivo no crezca sin control. */
function limpiarPlanesGuardados(ttlMs) {
  try {
    ensure();
    const todos = readJSON(PLANES_FILE, {});
    const ahora = Date.now();
    let cambio = false;
    for (const [k, p] of Object.entries(todos)) {
      // `>=` por lo mismo que en leerPlan: si no, un TTL de 0 no limpia nada.
      if (ahora - Number(p.creado || 0) >= ttlMs) {
        delete todos[k];
        cambio = true;
      }
    }
    if (cambio) writeJSON(PLANES_FILE, todos);
  } catch (e) {
    /* no es crítico */
  }
}

/** ¿Esta guía ya se le envió? Devuelve el registro o null. */
function guiaYaEnviada(guia) {
  if (!guia) return null;
  ensure();
  const todas = readJSON(GUIAS_FILE, {});
  return todas[String(guia)] || null;
}

/** Anota que una guía se envió, para que no se repita. */
function registrarGuiaEnviada(datos) {
  const guia = String(datos.guia || "").trim();
  if (!guia) return null;
  // 🛟 Igual que con los pedidos: al log ANTES de tocar el disco, así queda
  // recuperable aunque la escritura falle.
  console.log("GUIA_ENVIADA_JSON " + JSON.stringify(datos));
  try {
    ensure();
    const todas = readJSON(GUIAS_FILE, {});
    todas[guia] = { ...datos, fecha: Date.now() };
    writeJSON(GUIAS_FILE, todas);
    return todas[guia];
  } catch (e) {
    console.error(`🔴 No se pudo registrar la guía ${guia}: ${e.message}`);
    return null;
  }
}

/** Todas las guías enviadas, para el panel. */
function todasLasGuiasEnviadas() {
  ensure();
  return readJSON(GUIAS_FILE, {});
}

/**
 * Le pega el número de guía al pedido, para que el CSV de despacho salga
 * completo y se pueda cruzar contra el export de la transportadora.
 * ⚠️ Se identifica por `id`. El comentario que había acá decía "por `fecha` (el
 * ISO del momento en que se guardó, único)" y ERA FALSO: `toISOString()` tiene
 * resolución de milisegundo y dos pedidos del mismo instante comparten fecha.
 * Ese comentario es el que hizo que la guía pudiera quedar pegada al pedido
 * equivocado — un paquete a otra persona. Se acepta `fecha` solo para los
 * pedidos viejos que se guardaron sin id.
 */
/**
 * 🔎 ¿A ESTE CLIENTE YA SE LE MANDÓ UNA GUÍA, aunque su pedido no lo diga?
 *
 * DE DÓNDE SALE (9-oct, caso Yordy). Las guías enviadas y los pedidos viven en
 * archivos distintos, y se desincronizaron: `guias-enviadas.json` decía que la
 * guía había salido a las 4:38 p.m. —la pantalla de guías la reconocía como
 * repetida— pero el pedido seguía en "pendientes de despachar".
 *
 * Esto cruza los dos. Se compara por los últimos 10 dígitos del teléfono porque
 * la guía se registra con el destino al que se mandó (que puede traer el 57 del
 * país) y el pedido guarda el celular sin indicativo.
 *
 * @returns {object|null} el registro de la guía enviada, o null
 */
const diezDigitos = (v) => {
  const d = String(v == null ? "" : v).replace(/\D/g, "");
  return d.length >= 10 ? d.slice(-10) : "";
};

/**
 * 📇 Las guías enviadas, indexadas por teléfono. SE ARMA UNA SOLA VEZ.
 *
 * 🔴 DE DÓNDE SALE (14-oct): el panel se estaba cayendo por memoria, y parte de
 * la culpa era mía. `guiaEnviadaAlCliente()` leía y parseaba el archivo COMPLETO
 * de guías en cada llamada, y el panel la llamaba UNA VEZ POR PEDIDO PENDIENTE.
 *
 * Medido con 150 pedidos y 320 conversaciones:
 *     antes de ese cambio :  13 lecturas de disco ·  2,9 MB por render
 *     después             :  54 lecturas de disco ·  8,8 MB por render
 *
 * O sea que lo TRIPLIQUÉ. Y el panel se refresca solo cada 45 segundos, así que
 * eran ~9 MB de basura cada 45 s por cada pestaña abierta.
 *
 * Con el índice armado una vez, el costo vuelve a ser una lectura.
 */
function indiceDeGuiasPorTelefono() {
  try {
    ensure();
    const todas = readJSON(GUIAS_FILE, {});
    const porTel = new Map();
    for (const [guia, r] of Object.entries(todas)) {
      const tel = diezDigitos(r && r.telefono);
      if (!tel) continue;
      const previa = porTel.get(tel);
      // Si hay varias para el mismo teléfono, interesa la más reciente.
      if (!previa || Number(r.fecha || 0) > Number(previa.fecha || 0)) {
        porTel.set(tel, { guia, ...r });
      }
    }
    return porTel;
  } catch {
    return new Map();
  }
}

/**
 * 🔎 ¿A ESTE CLIENTE YA SE LE MANDÓ UNA GUÍA, aunque su pedido no lo diga?
 *
 * @param {object} pedido
 * @param {Map} [indice]  el de indiceDeGuiasPorTelefono(). Si se pasa, no toca
 *   el disco: es lo que hace que el panel no lo lea una vez por pedido.
 */
function guiaEnviadaAlCliente(pedido, indice) {
  if (!pedido) return null;
  try {
    const mios = [diezDigitos(pedido.celular), diezDigitos(pedido.telefono_chat)].filter(Boolean);
    if (!mios.length) return null;
    const idx = indice instanceof Map ? indice : indiceDeGuiasPorTelefono();
    for (const tel of mios) {
      const hit = idx.get(tel);
      if (hit) return hit;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * 🔄 Arregla de una vez todos los pedidos a los que ya se les mandó la guía
 * pero quedaron sin marcar.
 *
 * Es la reparación del desfase que describe guiaEnviadaAlCliente(). Solo toca
 * pedidos SIN guía a los que les encuentra una guía realmente enviada a su
 * teléfono, así que no puede marcar como despachado algo que no salió.
 *
 * @returns {Array<{nombre:string, guia:string}>} lo que arregló
 */
function conciliarGuiasConPedidos() {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const arreglados = [];
    // El índice se arma UNA vez, no por pedido (ver indiceDeGuiasPorTelefono).
    const indice = indiceDeGuiasPorTelefono();
    for (let i = 0; i < orders.length; i++) {
      const o = orders[i];
      if (!o || o.guia || o.anulado) continue;
      const g = guiaEnviadaAlCliente(o, indice);
      if (!g || !g.guia) continue;
      orders[i] = {
        ...o,
        guia: String(g.guia),
        guiaEnviadaEl: g.fecha ? new Date(Number(g.fecha)).toISOString() : new Date().toISOString(),
        // Queda explícito que esto lo cerró la conciliación, no el envío.
        guia_conciliada: true,
      };
      arreglados.push({
        nombre: o.nombre || "?",
        guia: String(g.guia),
        id: o.id || null,
        fecha: o.fecha || null,
      });
    }
    if (arreglados.length) {
      writeJSON(ORDERS_FILE, orders);
      console.log(
        `🔄 CONCILIADAS ${arreglados.length} guía(s) que ya se habían enviado y el pedido no lo decía: ` +
          arreglados.map((a) => `${a.nombre} (${a.guia})`).join(", ")
      );
    }
    return arreglados;
  } catch (e) {
    console.error(`🔴 No se pudo conciliar las guías: ${e.message}`);
    return [];
  }
}

// ============================================================================
// ✅ "ESTA GUÍA YA LA MANDÉ YO" (9-oct)
//
// DE DÓNDE SALE, textual: *"a Yordy ya se le envió la guía y sigue saliendo en
// despachar, ¿por qué?"*.
//
// 🔴 PORQUE NO HABÍA FORMA DE DECÍRSELO AL SISTEMA. El campo `guia` de un pedido
// se escribía en UN solo lugar: `mandarHojaDeGuia()`, o sea cuando el bot manda
// la guía él mismo desde el panel. Si la guía salió por fuera —el dueño la
// manda por su WhatsApp, o el pareo del PDF se la pegó a otro registro— el
// pedido se queda en "pendientes de despachar" PARA SIEMPRE.
//
// Y no es solo cosmético: esa cola es la lista de trabajo, el contador de
// pendientes y el total "por recaudar". Un pedido fantasma ahí adentro hace que
// los tres números mientan, y al dueño lo manda a buscar algo que ya hizo.
//
// ⚠️ ESTO NO LE MANDA NADA AL CLIENTE. La premisa es que la guía YA se envió;
// mandarla otra vez sería escribirle dos veces al cliente por lo mismo.
//
// 🔑 Queda anotado que la marcó el dueño (`guia_a_mano`), igual que el `aMano`
// de registrarGuiaEnviada: si mañana hay que auditar por qué un cliente no
// recibió su guía, hay que poder distinguir "el bot la mandó" de "alguien dijo
// que la mandó".
// ============================================================================
function marcarDespachadoAMano(refPedido, guia) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, refPedido);
    if (i === -1) return null;
    if (orders[i].guia) return orders[i]; // ya estaba despachado, no se toca
    // Sin número de guía igual se marca: lo que el dueño necesita es sacarlo de
    // la cola. Pero queda explícito que no hay número, en vez de inventar uno.
    const numero = String(guia || "").trim() || "SIN-NÚMERO";
    orders[i] = {
      ...orders[i],
      guia: numero,
      guiaEnviadaEl: new Date().toISOString(),
      guia_a_mano: true,
    };
    writeJSON(ORDERS_FILE, orders);
    console.log(
      `✅ DESPACHADO A MANO: ${orders[i].nombre || "?"} (${orders[i].celular || orders[i].telefono_chat}) ` +
        `guía ${numero} — lo marcó el dueño, el bot no mandó nada`
    );
    return orders[i];
  } catch (e) {
    console.error(`🔴 No se pudo marcar el pedido como despachado: ${e.message}`);
    return null;
  }
}

/**
 * ↩️ Deshace la marca de arriba.
 *
 * Existe porque el error de marcar de más es PEOR que el de marcar de menos: un
 * pedido marcado por equivocación desaparece de la cola de despacho y nadie lo
 * vuelve a mirar. Eso es un paquete que no se manda nunca.
 *
 * Solo revierte los marcados a mano: una guía que el bot mandó de verdad no se
 * puede "desenviar", el cliente ya tiene el PDF.
 */
function desmarcarDespachado(refPedido) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, refPedido);
    if (i === -1) return null;
    if (orders[i].guia_a_mano !== true) return null;
    const { guia, guiaEnviadaEl, guia_a_mano, ...resto } = orders[i];
    orders[i] = resto;
    writeJSON(ORDERS_FILE, orders);
    console.log(`↩️ Se deshizo el despacho a mano de ${orders[i].nombre || "?"}: vuelve a pendientes.`);
    return orders[i];
  } catch (e) {
    console.error(`🔴 No se pudo deshacer el despacho: ${e.message}`);
    return null;
  }
}

function anotarGuiaEnPedido(refPedido, guia) {
  const fechaPedido = refPedido;
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, fechaPedido);
    // ========================================================================
    // 🔴 ESTE `return false` ERA MUDO (9-oct, caso Yordy)
    //
    // La guía se le mandó al cliente a las 4:38 p.m., quedó registrada en
    // guias-enviadas.json —tanto que la pantalla de guías la reconocía como
    // repetida— pero el PEDIDO nunca quedó marcado, así que siguió saliendo en
    // "pendientes de despachar". El dueño lo vio y preguntó por qué.
    //
    // Y no había forma de averiguarlo: si no encontraba el pedido, esta función
    // devolvía `false` sin escribir una línea en el log. El que la llama
    // (mandarHojaDeGuia) tampoco mira lo que devuelve. O sea que la guía salía,
    // el pedido quedaba sin marcar, y NADIE se enteraba nunca.
    //
    // Son dos archivos distintos que pueden contradecirse: las guías enviadas y
    // los pedidos. Que se desincronicen puede pasar; que pase en silencio, no.
    // ========================================================================
    if (i === -1) {
      console.error(
        `🔴🔴 GUÍA ${guia} ENVIADA PERO EL PEDIDO NO QUEDÓ MARCADO: no encontré el pedido ` +
          `con referencia "${fechaPedido}". El cliente YA tiene su guía, pero el pedido va a ` +
          `seguir saliendo en "pendientes de despachar" hasta que alguien lo marque a mano. ` +
          `Revisá si el pedido se anuló o se volvió a guardar con otro id.`
      );
      return false;
    }
    orders[i] = { ...orders[i], guia: String(guia), guiaEnviadaEl: new Date().toISOString() };
    writeJSON(ORDERS_FILE, orders);
    return true;
  } catch (e) {
    console.error(`🔴 No se pudo anotar la guía en el pedido: ${e.message}`);
    return false;
  }
}

function marcarCapiEnviado(refPedido, resultado = {}) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, refPedido);
    if (i === -1) return false;
    if (resultado.ok) {
      orders[i] = {
        ...orders[i],
        capiEnviado: true,
        capiEnviadoEl: new Date().toISOString(),
        capiEventId: resultado.eventId || orders[i].id || orders[i].fecha || null,
        capiError: null,
      };
    } else if (!orders[i].capiEnviado) {
      orders[i] = {
        ...orders[i],
        capiError: String(resultado.error || "error").slice(0, 200),
      };
    }
    writeJSON(ORDERS_FILE, orders);
    return true;
  } catch (e) {
    console.error(`⚠️  No se pudo guardar estado CAPI en el pedido: ${e.message}`);
    return false;
  }
}

// ============================================================================
// 🚚 RECORDATORIO PRE-ENTREGA (29-oct) — ver recordatorio-entrega.js
//
// La marca vive EN EL PEDIDO (`recordatorio_entrega`) y no en la conversación,
// porque un mismo cliente puede tener dos pedidos con dos guías, y cada guía
// merece su recordatorio.
//
// 🔒 Se reclama ANTES de mandar, igual que `reclamarSeguimiento`: si el reloj y
// un clic en /recordatorio-entrega/correr se cruzan, el segundo se retira en vez
// de escribirle dos veces al cliente por el mismo paquete.
// ============================================================================
function reclamarRecordatorioEntrega(refPedido) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, refPedido);
    if (i === -1) return false;
    if (orders[i].recordatorio_entrega) return false; // ya se reclamó: no se repite
    orders[i] = { ...orders[i], recordatorio_entrega: { reclamado: new Date().toISOString() } };
    writeJSON(ORDERS_FILE, orders);
    return true;
  } catch (e) {
    console.error(`🔴 No se pudo reclamar el recordatorio de entrega: ${e.message}`);
    return false;
  }
}

// ============================================================================
// 📍 RECORDATORIO DE DIRECCIÓN (15-dic) — hasta 2 veces, con 4h entre una y otra.
// Se reclama ANTES de mandar, para que dos pasadas cruzadas no le escriban doble.
// ============================================================================
function reclamarRecordatorioDireccion(refPedido, ahora = Date.now(), maxVeces = 2, separacionMs = 4 * 3600 * 1000) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, refPedido);
    if (i === -1) return false;
    const r = orders[i].recordatorio_direccion || { veces: 0 };
    if ((r.veces || 0) >= maxVeces) return false;
    if (r.ultimo && ahora - Date.parse(r.ultimo) < separacionMs) return false;
    orders[i] = {
      ...orders[i],
      recordatorio_direccion: { veces: (r.veces || 0) + 1, ultimo: new Date(ahora).toISOString(), envios: r.envios || [] },
    };
    writeJSON(ORDERS_FILE, orders);
    return true;
  } catch (e) {
    console.error(`🔴 No se pudo reclamar el recordatorio de dirección: ${e.message}`);
    return false;
  }
}

function anotarRecordatorioDireccion(refPedido, datos) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, refPedido);
    if (i === -1) return null;
    const r = orders[i].recordatorio_direccion || { veces: 0, envios: [] };
    orders[i] = { ...orders[i], recordatorio_direccion: { ...r, envios: [...(r.envios || []), datos].slice(-5) } };
    writeJSON(ORDERS_FILE, orders);
    return orders[i];
  } catch (e) {
    console.error(`🔴 No se pudo anotar el recordatorio de dirección: ${e.message}`);
    return null;
  }
}

/** Anota cómo salió el recordatorio (vía, ok, error, messageId). */
function anotarRecordatorioEntrega(refPedido, datos) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, refPedido);
    if (i === -1) return null;
    orders[i] = {
      ...orders[i],
      recordatorio_entrega: { ...(orders[i].recordatorio_entrega || {}), ...datos },
    };
    writeJSON(ORDERS_FILE, orders);
    return orders[i];
  } catch (e) {
    console.error(`🔴 No se pudo anotar el recordatorio de entrega: ${e.message}`);
    return null;
  }
}

/**
 * Marca que el cliente contestó el recordatorio con algo que pone en riesgo la
 * entrega (no tiene la plata, no va a estar, cambió de dirección, cancela).
 *
 * @returns {boolean} true si es un riesgo NUEVO para ese pedido: solo ahí se le
 *   avisa al dueño. Si el cliente repite "no tengo la plata" tres veces, el
 *   dueño recibe un aviso, no tres.
 */
/**
 * 20-dic (Calamar, Itagüí, Medellín): el pedido quedó frenado SOLO por la
 * dirección, el bot se la pidió y el cliente la mandó ("Calle 5#7-12", "recojo
 * en oficina"). Si el modelo contestaba "listo" sin volver a armar el pedido, la
 * dirección no se guardaba nunca y el cliente recibía la misma pregunta hasta 5
 * veces. Esto la guarda directo, sin depender del modelo.
 *
 * @returns {object|null} el pedido actualizado, o null si no se tocó nada
 */
function completarDireccion(refPedido, texto) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, refPedido);
    if (i === -1 || orders[i].guia || orders[i].anulado) return null;
    const r = direccion.revisar(texto);
    if (!r.despachable) return null;
    const ciudad = String(orders[i].ciudad || "").trim();
    const calle = String(texto).replace(/\s+/g, " ").trim().slice(0, 200);
    // El barrio o la referencia que había dado antes no se pierde: va después de la calle.
    const viejo = String(orders[i].direccion || "").replace(/\s+/g, " ").trim();
    const sumaViejo =
      viejo && !/pendiente|oficina|interrapid/i.test(viejo) && !aplanarTexto(calle).includes(aplanarTexto(viejo));
    const nueva =
      r.entrega === "oficina"
        ? `OFICINA Interrapidísimo${ciudad ? ` — ${ciudad}` : ""}`
        : sumaViejo
          ? `${calle}, ${viejo}`.slice(0, 260)
          : calle;
    orders[i] = {
      ...orders[i],
      direccion: nueva,
      direccion_anterior: orders[i].direccion,
      entrega: r.entrega,
      direccion_estado: r.estado,
      ...(r.transportadora ? { transportadora: r.transportadora } : {}),
      direccion_dudosa: false,
      direccion_falta: null,
      direccion_completada_por_cliente: new Date().toISOString(),
    };
    writeJSON(ORDERS_FILE, orders);
    console.log(`🏠 ${orders[i].nombre || "?"}: el cliente completó la dirección (${r.entrega}); se guardó en el pedido.`);
    return orders[i];
  } catch (e) {
    console.error(`🔴 No se pudo completar la dirección: ${e.message}`);
    return null;
  }
}

function marcarRiesgoDeEntrega(refPedido, riesgo) {
  try {
    ensure();
    const orders = readJSON(ORDERS_FILE, []);
    const i = indiceDePedido(orders, refPedido);
    if (i === -1) return false;
    const previos = Array.isArray(orders[i].riesgo_entrega) ? orders[i].riesgo_entrega : [];
    if (previos.some((r) => r && r.tipo === riesgo.tipo)) return false;
    orders[i] = {
      ...orders[i],
      riesgo_entrega: [...previos, { ...riesgo, fecha: new Date().toISOString() }],
    };
    writeJSON(ORDERS_FILE, orders);
    return true;
  } catch (e) {
    console.error(`🔴 No se pudo marcar el riesgo de entrega: ${e.message}`);
    return false;
  }
}

// ============================================================================
// 💾 ¿LOS DATOS SE GUARDAN DE VERDAD? — COMPROBARLO, NO SUPONERLO
//
// El panel decía "los pedidos se guardan en disco persistente" con solo mirar
// si la variable DATA_DIR existía. Eso es una suposición disfrazada de dato:
// la variable dice DÓNDE guardar, no si hay un disco ahí. Si DATA_DIR apunta a
// una carpeta del contenedor (por tener mal la ruta del disco, o por no haber
// creado el disco), el aviso salía IGUAL de verde y los datos se borraban.
//
// Un aviso que dice "todo bien" sin haberlo verificado es peor que no tenerlo:
// enseña a confiar. Acá se comprueba con dos evidencias independientes:
//
//  1. ¿Es OTRO sistema de archivos? Un disco montado tiene un número de
//     dispositivo distinto al del código. Si DATA_DIR cae en el mismo
//     dispositivo que /src, NO es un disco montado: es una carpeta y punto.
//
//  2. ¿Sobrevivió a reinicios? Se cuenta cada arranque en un archivo del propio
//     disco. Si el contador va en 5, esos datos aguantaron 5 arranques — y eso
//     es prueba directa, no inferencia.
// ============================================================================

/** Suma uno al contador de arranques. Se llama una vez al iniciar el bot. */
function registrarArranque() {
  try {
    ensure();
    const m = readJSON(MARCADOR_FILE, null) || { desde: new Date().toISOString(), arranques: 0 };
    m.arranques = (m.arranques || 0) + 1;
    m.ultimoArranque = new Date().toISOString();
    writeJSON(MARCADOR_FILE, m);
    return m;
  } catch (e) {
    console.error(`⚠️  No se pudo registrar el arranque: ${e.message}`);
    return null;
  }
}

/**
 * Estado real del almacenamiento, para que el panel diga la verdad.
 * Nunca lanza: si algo falla, lo reporta como desconocido en vez de mentir.
 */
// ============================================================================
// 📏 CUÁNTO PESAN LOS ARCHIVOS — 30-sep (correo de Render por memoria)
//
// POR QUÉ IMPORTA PARA LA MEMORIA: acá NO hay base de datos. Cada operación lee
// el archivo COMPLETO con readFileSync y lo parsea, y cada escritura lo serializa
// COMPLETO. `pushMsg` —que corre en cada mensaje de cada cliente— hace las dos
// cosas.
//
// 🔑 Un JSON de 20 MB no ocupa 20 MB al parsearlo: ocupa varias veces eso en
// objetos de JavaScript. Y con dos mensajes llegando a la vez, esos picos se
// suman. No es una fuga —la memoria se libera— pero es el techo que decide si la
// instancia aguanta.
//
// Tenerlo en /health es lo que permite responder "se reinició por esto" en vez de
// suponerlo.
// ============================================================================
function tamanosEnDisco() {
  const kb = (f) => {
    try {
      return Math.round(fs.statSync(f).size / 1024);
    } catch {
      return 0;
    }
  };
  const conversaciones_kb = kb(CONV_FILE);
  const pedidos_kb = kb(ORDERS_FILE);
  let conversaciones = 0;
  try {
    conversaciones = Object.keys(readJSON(CONV_FILE, {})).length;
  } catch {}

  // ==========================================================================
  // 📦 EL ARCHIVO HISTÓRICO — faltaba, y es el número que decide la ventana
  //
  // 🔴 DE DÓNDE SALE (16-oct). Al preguntar si bajar DIAS_CONVERSACIONES_ACTIVAS
  // de 7 a 4 era seguro, no había forma de responderlo con datos: este archivo
  // no se medía en ningún lado. Y es el que importa para esa decisión, porque el
  // trato es justamente cambiar costo del archivo ACTIVO —que se lee en cada
  // mensaje— por costo del HISTÓRICO, que se lee solo cuando un cliente viejo
  // vuelve a escribir. Sin este tamaño, la mitad del trato era invisible.
  //
  // ⚠️ Y es el único archivo que CRECE PARA SIEMPRE: nunca se le borra nada, a
  // propósito. Hoy eso está bien —se lee pocas veces— pero conviene verlo venir
  // en vez de descubrirlo en un reinicio.
  //
  // 🔑 Se cuenta con statSync, que es gratis. El NÚMERO de conversaciones
  // archivadas NO se cuenta acá: habría que parsear el archivo entero, y /health
  // se consulta seguido. Justamente la clase de lectura que causó el problema.
  // ==========================================================================
  let archivo_kb = kb(ARCHIVO_FILE);
  try {
    if (fs.existsSync(LOTES_DIR)) {
      for (const f of fs.readdirSync(LOTES_DIR)) archivo_kb += kb(path.join(LOTES_DIR, f));
    }
  } catch {
    /* solo es una medida */
  }

  return {
    conversaciones_kb,
    pedidos_kb,
    guias_kb: kb(GUIAS_FILE),
    planes_kb: kb(PLANES_FILE),
    conversaciones,
    archivo_kb,
    // Cuántos días de inactividad aguanta una conversación antes de pasar al
    // archivo. Se muestra para poder COMPROBAR que la variable de Render quedó
    // puesta: sin esto, cambiarla y que no tome se ve exactamente igual que
    // cambiarla y que funcione.
    dias_activas: DIAS_ACTIVAS,
    // ========================================================================
    // ⚠️ ESTE AVISO DECÍA "ESE ES EL TECHO DE MEMORIA" Y ESO HIZO TOMAR UNA
    //    DECISIÓN EQUIVOCADA (16-oct)
    //
    // Con el archivo en 15 MB, este aviso en rojo se leyó junto a
    // `memoria.pico.proceso_mb: 263` y `memoria.heap_techo_mb: 268`, y se
    // concluyó que faltaba un 2% para que Render tumbara el servicio. Era falso:
    // esos dos números NO se comparan entre sí.
    //
    //   · `proceso_mb` es RSS, y va contra los 512 MB del contenedor de Render.
    //   · `heap_techo_mb` es el límite del heap de V8, y lo que va contra él es
    //     `heap_reservado_mb` — que en ese momento estaba en 46 MB. O sea 17%,
    //     no 98%.
    //
    // Comparar RSS contra el techo del heap es comparar dos cosas distintas, y
    // casi llevó a recortar la ventana de días sin ninguna necesidad.
    //
    // 🔑 Así que el aviso ahora dice qué mirar para decidir, en vez de afirmar
    // una conclusión. Y pasa de 🔴 a 🟡: a 15 MB esto es una señal temprana. Los
    // reinicios del 14-oct fueron con 33 MB y 11.000 conversaciones, que es el
    // doble, y ahí sí el heap reservado se iba contra el techo.
    // ========================================================================
    aviso:
      conversaciones_kb > 15000
        ? "🟡 conversations.json pasa los 15 MB: cada mensaje lo lee y lo reescribe completo. " +
          "Es una señal TEMPRANA, no una emergencia. Para saber si aprieta de verdad, mirá " +
          "memoria.pico.heap_reservado_mb contra memoria.heap_techo_mb — eso sí se compara. " +
          "(El RSS, memoria.proceso_mb, va contra los 512 MB del contenedor de Render, que es otra cosa.) " +
          "Los reinicios del 14-oct fueron con 33 MB y 11.000 conversaciones."
        : null,
    // El histórico no se lee por mensaje, así que puede ser mucho más grande sin
    // molestar. Pero cuando un cliente archivado vuelve a escribir, se lee y se
    // reescribe COMPLETO de una sola vez: ese es el pico que este número avisa.
    aviso_archivo:
      archivo_kb > 60000
        ? "🟡 conversations-archivo.json pasa los 60 MB. No se lee por mensaje, pero cuando un " +
          "cliente viejo vuelve a escribir se lee y se reescribe completo. Ese es un pico puntual " +
          "grande. Si molesta, lo que toca es partirlo por mes, no bajar la ventana de días."
        : null,
  };
}

function estadoDelDisco() {
  const out = {
    dir: DIR,
    configurado: Boolean(process.env.DATA_DIR),
    discoAparte: null, // null = no se pudo determinar
    desde: null,
    arranques: 0,
  };

  try {
    ensure();
    // Comparar el dispositivo de DATA_DIR con el del código. Distinto =
    // sistema de archivos montado aparte = disco de verdad.
    const dev = fs.statSync(DIR).dev;
    const devCodigo = fs.statSync(__dirname).dev;
    out.discoAparte = dev !== devCodigo;
  } catch (e) {
    console.error(`⚠️  No se pudo comprobar el disco: ${e.message}`);
  }

  try {
    const m = readJSON(MARCADOR_FILE, null);
    if (m) {
      out.desde = m.desde || null;
      out.arranques = m.arranques || 0;
    }
  } catch {}

  return out;
}

module.exports = {
  getConv, pushMsg, isPaused, setPaused, saveOrder, borrarConversacion,
  marcarAtendido, desmarcarAtendido,
  guardarCotizacion, leerCotizacion, pedidoPendienteDeOferta, pedidoEnRevisionDe,
  // 💸 Pago anticipado: marcar el chat, anotar el comprobante y confirmar la plata.
  esPagoAnticipado, pedidoAbiertoDe, pedidoDespachadoContraentregaDe, marcarComprobanteRecibido, marcarPagoVerificado,
  pedidosConPagoPorVerificar, marcarPagoAnticipadoEsperado, marcarComprobanteEnChat, reetiquetarImagenNoComprobante, marcarQrPagoEnviado,
  debeAvisarPagoDeclarado,
  anotarFalloEntrega, fallosDeEntrega,
  guardarPlan, leerPlan, borrarPlan, limpiarPlanesGuardados,
  registrarArranque, estadoDelDisco, tamanosEnDisco,
  marcarComprado, registrarSeguimiento, reclamarSeguimiento, reclamarRescateCuadro, repararTotalesRotos,
  estadisticasSeguimiento, marcarCompraDeSeguimiento, guardarPruebaDescuento, estadisticasPruebaDescuento, marcarNoMolestar, todasLasConversaciones,
  // 📦 Archivo de conversaciones viejas: baja el costo de cada mensaje sin borrar nada.
  archivarConversacionesViejas, recuperarDelArchivo, leerArchivada, migrarArchivoUnico, ultimaActividad, DIAS_ACTIVAS,
  guardarPerfil, guardarAtribucion, atribucionDe, fijarProductoActivo, fijarCategoria,
  reemplazarPedidos,
  todosLosPedidos,
  marcarCancelacionPedida, confirmarPedidoPendiente,
  motivosDeRevision, requiereRevision, listoParaDespachar, textoDeRevision,
  direccionIncompleta, queFaltaDeLaDireccion, reclamarRecordatorioDireccion, anotarRecordatorioDireccion,
  MOTIVOS_REVISION,
  pedidosAnulados,
  anularPedido,
  aprobarRevision,
  reactivarPedido,
  // Se exportan para poder probar el candado antiduplicados sin tocar el disco:
  // es el que decide si una venta es real, y de eso dependen el CPA y el cierre.
  esPedidoDuplicado,
  mismoValorDeCampo,
  mismoPedido,
  pedidoSospechoso,
  VENTANA_PEDIDO_DUPLICADO_MS,
  guiaYaEnviada, registrarGuiaEnviada, todasLasGuiasEnviadas, anotarGuiaEnPedido, marcarCapiEnviado,
  // ✅ "esa guía ya la mandé yo": saca el pedido de la cola sin escribirle al cliente.
  marcarDespachadoAMano, desmarcarDespachado,
  // 🔎 Cruce entre guias-enviadas.json y orders.json, que se pueden contradecir.
  guiaEnviadaAlCliente, conciliarGuiasConPedidos, indiceDeGuiasPorTelefono,
  // 🚚 Recordatorio pre-entrega: una vez por pedido, y el riesgo que contesta el cliente.
  reclamarRecordatorioEntrega, anotarRecordatorioEntrega, marcarRiesgoDeEntrega,
  completarDireccion,
};
