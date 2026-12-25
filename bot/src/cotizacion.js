// ============================================================================
// 🧾 EL RECORRIDO DE COTIZACIÓN — el precio lo calcula el código, no el modelo
//
// DE DÓNDE SALE (26-sep). Se reportaron tres cotizaciones mal dadas el 25-sep:
//
//   · Palmira  → el bot dijo envío $23.100 y total $83.100. El tarifario da
//                $22.100 y $82.000 (banda C). Además $59.900 + $23.100 = $83.000,
//                así que el $83.100 no cierra ni con su propia suma.
//   · Cúcuta   → el bot dijo $82.000 (1 ud) y $148.000 (2 uds). El tarifario da
//                $83.000 y $140.000 (banda D). Los valores que dijo son los de
//                banda C.
//   · Gachancipá → ofreció $148.000 antes de conocer el destino.
//
// 🔴 LO QUE LA REVISIÓN ENCONTRÓ: `cotizar()` NO se llamaba en la conversación.
// El precio lo resolvía el modelo leyendo una tabla de texto con 107 ciudades en
// 5 bandas, metida dentro del guion. El tarifario existía, estaba probado y daba
// bien — y nadie lo consultaba.
//
// ⚠️ SOBRE LO QUE ESTO SÍ Y NO DEMUESTRA: es un mecanismo que hace POSIBLE esa
// clase de error, y los valores dichos coinciden con otras bandas. Eso es
// consistente con una confusión de filas, pero NO demuestra cómo el modelo
// eligió cada número. La corrección no depende de esa distinción: pedirle a un
// modelo que lea bien una tabla de 107 filas y sume, para decidir cuánto se
// cobra contraentrega, es la arquitectura equivocada en cualquier caso.
//
// ── LAS SIETE ETAPAS ───────────────────────────────────────────────────────
//   1. resolverDestino   ·  cinco salidas distintas, no una
//   2. resolverCantidad  ·  1, 2, o escalar
//   3. calcular          ·  cotizar() + estructura persistible
//   4. bloqueDeDatos     ·  los números exactos para ese turno
//   5. validarRespuesta  ·  🔑 revisar el mensaje ANTES de que salga
//   6. verificarPedido   ·  el ##ORDER## no puede contradecir la cotización
//   7. (descuentos)      ·  se conservan los aprobados; no se habilitan nuevos
//
// 🔑 LA ETAPA 5 ES LA QUE HACE LA DIFERENCIA. Sin ella, la 4 sigue siendo una
// instrucción al modelo — y este proyecto ya aprendió cinco veces que una
// instrucción no es un candado.
// ============================================================================

const fletes = require("./fletes");
const catalogo = require("./catalogo");

// Versión de la política. Va pegada a cada cotización guardada: si mañana cambia
// un precio o un tope de descuento, se puede saber con qué reglas se cotizó.
const POLITICA_VERSION = "2026-09-26.1";
// Pueblo de banda E contra el que se mide el recargo del flete en vivo.
const CIUDAD_REFERENCIA_BANDA_E = "San Gil";

// Los topes de descuento APROBADOS hoy. No se habilitan nuevos acá: este módulo
// los lee, no los decide.
const TOPE_DESCUENTO_1_UNIDAD = 3000;

// Descuento por pago anticipado (transferencia Nequi/Daviplata/Bre-B):
// - Pedidos < $150.000  → -$5.000
// - Pedidos >= $150.000 → -$7.000
const DESCUENTO_ANTICIPADO_MENOR = 5000;
const DESCUENTO_ANTICIPADO_MAYOR = 7000;
const UMBRAL_ANTICIPADO_MAYOR = 150000;
const RE_METODO_ANTICIPADO = /\b(anticipado|adelantado|transferencia|nequi|daviplata|consignaci[oó]n|bre-?b|pse|tarjeta)\b/i;

function infoPagoAnticipado(total) {
  const t = Number(total);
  if (!Number.isFinite(t) || t <= DESCUENTO_ANTICIPADO_MAYOR) return null;
  const descuento = t >= UMBRAL_ANTICIPADO_MAYOR ? DESCUENTO_ANTICIPADO_MAYOR : DESCUENTO_ANTICIPADO_MENOR;
  return { descuento, totalAnticipado: t - descuento };
}

// ---------------------------------------------------------------------------
// 💸 LA OFERTA DE PAGO ANTICIPADO SIEMPRE SALE CON EL TOTAL (6-dic)
//
// Medido el 6-dic: de 1.688 chats con total cotizado, la IA mencionó el pago
// anticipado en 361 (21%). En ~400 pedidos desde el 29-nov hubo 4 anticipados.
// El descuento existía, pero 4 de cada 5 clientes no se enteraban.
//
// 🔑 Ya no depende de la IA: si el mensaje dice el total y todavía no se ofreció
// el anticipado en el hilo, el código le pega UNA línea. La contraentrega sigue
// primero; no se insiste si el cliente ya eligió cómo pagar.
// ---------------------------------------------------------------------------
const RE_MENCIONA_ANTICIPADO = /anticipad|adelantad|nequi|daviplata|transferencia|bre-?b/i;
const RE_ELIGIO_PAGO = /contra\s?-?entrega|al recibir|cuando (me )?llegue|anticipad|adelantad|nequi|daviplata|transfer/i;

function lineaOfertaAnticipado(total) {
  const ant = infoPagoAnticipado(total);
  if (!ant) return "";
  return (
    `💸 Si prefieres pagar antes (Nequi, Daviplata o Bre-B con llave o QR), te queda en *${fmt(ant.totalAnticipado)}* ` +
    `(ahorras ${fmt(ant.descuento)}).`
  );
}

/**
 * Devuelve el texto con la línea de pago anticipado agregada, o el mismo texto
 * si no corresponde. `visible` es el texto sin marcadores ni bloque de pedido.
 */
function asegurarOfertaAnticipado(texto, visible, cot, messages = []) {
  if (!cot || !cot.ok || !Number.isFinite(Number(cot.total))) return texto;
  const linea = lineaOfertaAnticipado(cot.total);
  if (!linea) return texto;
  const plano = String(visible || "");
  // Solo en el mensaje que dice el total, y no en el cuadro de confirmación.
  if (!plano.includes(fmt(Number(cot.total)))) return texto;
  if (pideConfirmacion(plano)) return texto;
  if (RE_MENCIONA_ANTICIPADO.test(plano)) return texto;
  const hilo = Array.isArray(messages) ? messages : [];
  // Ya se ofreció antes en el hilo → no se repite.
  if (hilo.some((m) => m && m.role === "assistant" && RE_MENCIONA_ANTICIPADO.test(String(m.content || "")))) {
    return texto;
  }
  // El cliente ya dijo cómo paga → no se insiste.
  if (hilo.some((m) => m && m.role === "user" && RE_ELIGIO_PAGO.test(String(m.content || "")))) {
    return texto;
  }
  return `${String(texto).trimEnd()}\n\n${linea}`;
}

function lineaBloqueAnticipado(total) {
  const ant = infoPagoAnticipado(total);
  if (!ant) return "";
  return `· Pago anticipado (Nequi, Daviplata o Bre-B con llave o QR): **${fmt(ant.totalAnticipado)}** (descuento de ${fmt(ant.descuento)} frente a contraentrega)\n`;
}

// ---------------------------------------------------------------------------
// ETAPA 1 — RESOLVER EL DESTINO
//
// Cinco salidas, y cada una lleva a una conducta distinta. Antes todo esto
// colapsaba en "banda E $85.000", que borra la diferencia entre una tarifa
// medida y una ciudad de la que no sabemos nada.
// ---------------------------------------------------------------------------
/**
 * "Mosquera Nariño" → el Mosquera de Nariño, no "Mosquera" a secas.
 *
 * Devuelve null si el texto no trae una ciudad ambigua acompañada de uno de sus
 * departamentos posibles: en ese caso manda la lógica normal.
 */
function resolverConDepartamento(nombre) {
  const norm = fletes.normalizar(nombre);
  for (const [ciudadAmbigua, deptos] of Object.entries(fletes.CIUDADES_AMBIGUAS || {})) {
    const cNorm = fletes.normalizar(ciudadAmbigua);
    if (!norm.includes(cNorm)) continue;

    const depto = (deptos || []).find((d) => norm.includes(fletes.normalizar(d)));
    if (!depto) continue; // nombró la ciudad pero no el departamento → sigue ambigua

    // 1. ¿El tarifario tiene esa combinación? Es el caso de Mosquera/Cundinamarca.
    const banda = fletes.bandaDe(`${ciudadAmbigua} ${depto}`);
    if (banda) {
      return {
        estado: "reconocida",
        ciudad: `${ciudadAmbigua} (${depto})`,
        // ⚠️ La cadena CON el departamento, que es la que el tarifario resuelve
        // bien: cotizar("MOSQUERA") sola devuelve preguntarDepartamento y total
        // null, y un total null que llegue a un mensaje dice "$0".
        ciudadTarifario: `${ciudadAmbigua} ${depto}`,
        banda,
        departamento: depto,
        desambiguada: true,
      };
    }

    // 2. ¿Es la variante de difícil acceso? Es el caso de Mosquera/Nariño.
    const dificil = fletes.zonaDificilDe(ciudadAmbigua);
    if (dificil) {
      if (dificil.total === null) {
        return {
          estado: "dificil_sin_tarifa",
          ciudad: `${ciudadAmbigua} (${depto})`,
          departamento: depto,
          escalar: true,
          desambiguada: true,
          nota: dificil.nota || `variante de ${depto}, sin tarifa medida`,
        };
      }
      return {
        estado: "dificil_con_tarifa",
        ciudad: `${ciudadAmbigua} (${depto})`,
        departamento: depto,
        totalConfirmado: dificil.total,
        sinPromo2: dificil.sinPromo2 === true,
        desambiguada: true,
        nota: dificil.nota,
      };
    }

    // 3. Ni tarifa propia ni difícil acceso conocido: se cotiza con la
    //    predeterminada y queda marcado como no verificado, igual que cualquier
    //    municipio fuera del tarifario.
    return {
      estado: "predeterminada",
      ciudad: `${ciudadAmbigua} (${depto})`,
      departamento: depto,
      banda: fletes.BANDA_POR_DEFECTO,
      desambiguada: true,
    };
  }
  return null;
}

/**
 * @param {string} ciudad
 * @returns {{estado:string, ciudad:string, ...}}
 *   estado: "sin_destino" | "ambiguo" | "dificil_sin_tarifa" | "dificil_con_tarifa"
 *         | "reconocida" | "predeterminada"
 */
function resolverDestino(ciudad) {
  const nombre = String(ciudad == null ? "" : ciudad).trim();
  if (!nombre) return { estado: "sin_destino", ciudad: "" };

  // ========================================================================
  // 🔴 SI EL CLIENTE YA DIJO EL DEPARTAMENTO, NO SE LE PREGUNTA OTRA VEZ
  //
  // LO QUE SE ENCONTRÓ (revisión 26-sep): con "Mosquera Nariño" el recorrido
  // devolvía solo "Mosquera" y volvía a preguntar el departamento que el cliente
  // ACABABA de dar. Y es el peor caso posible para equivocarse: Mosquera de
  // Cundinamarca es banda A (sabana de Bogotá, $73.000) y Mosquera de Nariño es
  // Pacífico sin tarifa medida. Entre las dos hay un abismo de flete.
  //
  // Verificado contra el tarifario: bandaDe("Mosquera Cundinamarca") = A, y
  // Mosquera está en ZONA_DIFICIL_ACCESO con total null, que es el de Nariño.
  // ========================================================================
  const conDepto = resolverConDepartamento(nombre);
  if (conDepto) return conDepto;

  // Nombre que existe en varios departamentos: NO se cotiza, se pregunta. Hay un
  // Mosquera en la sabana de Bogotá y otro en el Pacífico de Nariño.
  const deptos = fletes.departamentosPosibles(nombre);
  if (deptos) {
    return { estado: "ambiguo", ciudad: nombre, preguntarDepartamento: deptos };
  }

  const dificil = fletes.zonaDificilDe(nombre);
  if (dificil) {
    if (dificil.total === null) {
      return { estado: "dificil_sin_tarifa", ciudad: nombre, escalar: true, nota: dificil.nota };
    }
    return {
      estado: "dificil_con_tarifa",
      ciudad: nombre,
      totalConfirmado: dificil.total,
      sinPromo2: dificil.sinPromo2 === true,
      nota: dificil.nota,
    };
  }

  const clave = fletes.bandaDe(nombre);
  if (clave) {
    return { estado: "reconocida", ciudad: nombre, banda: clave };
  }

  // ========================================================================
  // ⚠️ TARIFA PREDETERMINADA — Y NO SE LE DICE "TECHO DE SEGURIDAD"
  //
  // La ciudad no está en el tarifario. `cotizar()` devuelve los números de la
  // banda por defecto y marca `reconocida: false`.
  //
  // 🔑 LLAMARLO "TECHO" SERÍA AFIRMAR ALGO QUE NO ESTÁ VERIFICADO: no hay
  // garantía de que ese valor cubra el costo logístico de CUALQUIER municipio.
  // El Charco está en la lista de difícil acceso justamente porque su flete real
  // ($55.563) supera de largo cualquier banda. Lo único cierto es que es una
  // tarifa predeterminada y que el costo específico de esa ciudad no se verificó.
  //
  // La política vigente se conserva (se cotiza con el predeterminado), pero
  // queda marcado para que el panel y el guion puedan tratarlo distinto.
  // ========================================================================
  // 11-dic: "Medellim" y "Abello" (= "a Bello") se cobraron como pueblo. Si
  // el nombre NO es un municipio real y está a una letra de una ciudad del
  // tarifario, se cotiza con esa ciudad.
  const corregida = corregirTipeoDeCiudad(nombre);
  if (corregida) {
    const titulo = corregida.toLowerCase().replace(/(^|\s)\S/g, (x) => x.toUpperCase());
    const r = resolverDestino(titulo);
    if (r && r.estado === "reconocida") return { ...r, corregidaDe: nombre };
  }
  return { estado: "predeterminada", ciudad: nombre, banda: fletes.BANDA_POR_DEFECTO };
}

let _municipiosReales = null;
let _ciudadesTarifario = null;
function corregirTipeoDeCiudad(nombre) {
  const n = fletes.normalizar(nombre);
  if (!n || n.length < 4 || /\s/.test(n)) return "";
  if (!_municipiosReales) {
    _municipiosReales = new Set();
    try { for (const r of require("./divipola-municipios.json")) _municipiosReales.add(fletes.normalizar(r[1])); } catch (e) {}
  }
  if (_municipiosReales.has(n)) return ""; // es un pueblo de verdad, no un error
  if (!_ciudadesTarifario) {
    _ciudadesTarifario = [];
    for (const b of Object.values(fletes.BANDAS || {}))
      for (const c of b.ciudades || []) {
        const k = fletes.normalizar(c);
        if (k && !/\s/.test(k)) _ciudadesTarifario.push(k);
      }
  }
  // "Abello" = "a Bello": la preposición pegada.
  if (n.startsWith("A") && _ciudadesTarifario.includes(n.slice(1)) && n.length >= 5) return n.slice(1);
  if (n.length < 6) return "";
  // 25-dic: una letra de más o de menos ("MEDELLIIN", "BUCARAMNGA"): se cotizaba
  // como pueblo y salió $3.000 más caro. Desde 7 letras y con un solo parecido.
  const unaLetra = [...new Set(_ciudadesTarifario)].filter(
    (c) => c.length >= 6 && Math.abs(c.length - n.length) === 1 && Math.max(c.length, n.length) >= 7 && distancia(n, c) === 1
  );
  // Una sola letra cambiada, misma longitud ("MEDELLIM" → "MEDELLIN").
  const hits = _ciudadesTarifario.filter((c) => {
    if (c.length !== n.length) return false;
    let d = 0;
    for (let i = 0; i < c.length && d < 2; i++) if (c[i] !== n[i]) d++;
    return d === 1;
  });
  if (hits.length) return hits.length === 1 ? hits[0] : "";
  return unaLetra.length === 1 ? unaLetra[0] : "";
}

// ---------------------------------------------------------------------------
// ETAPA 2 — RESOLVER LA CANTIDAD
// ---------------------------------------------------------------------------
// ============================================================================
// 🔴 LA CANTIDAD SE CONSERVA HASTA QUE EL CLIENTE LA CORRIJA (revisión 26-sep)
//
// LO QUE SE ENCONTRÓ: después de "quiero dos conjuntos", el recorrido volvía a
// UNA unidad en cuanto el cliente contestaba la ciudad y la talla. Dos causas
// que se sumaban:
//
//   1. `textoDelCliente()` miraba solo los dos últimos mensajes, así que a los
//      tres turnos la palabra "dos" ya no estaba en la ventana.
//   2. `resolverCantidad()` devolvía `uds:1` tanto cuando el cliente pedía una
//      como cuando NO DECÍA NADA. Esos dos casos no son lo mismo y confundirlos
//      es lo que hacía desaparecer la segunda unidad en silencio.
//
// 🔑 Y cotizar de menos no es un error inofensivo: el cliente que pidió dos
// recibe el total de uno, y si el pedido se despacha así, la diferencia la paga
// el negocio o se descubre en la puerta del cliente.
//
// Ahora la cantidad es un ESTADO que se arrastra, y solo cambia con una
// corrección explícita. `explicita` distingue "el cliente lo dijo" de "se
// heredó", que es lo que permite arrastrarla sin pisar una corrección.
// ============================================================================

// "dos" pegado a un sustantivo, o como respuesta suelta, o después de un verbo
// de querer. Antes solo existía la primera forma, así que "quiero 2" y un "dos"
// suelto —la respuesta más natural a "¿uno o dos?"— se leían como UNA unidad.
// ⚠️ "otros dos" y "dos más" se agregaron el 28-sep probando el caso Heber: pidió
// "quiero otros dos para mi hermano" y la cantidad quedaba en UNA, así que el cuadro
// de $155.000 no cuadraba con una cotización de $85.000 y la venta adicional no se
// podía cerrar. Una compra adicional también tiene que contar bien las unidades.
const RE_DOS =
  /\b(2|dos)\s*(conjuntos?|impermeables?|unidades?|trajes?|kits?|pares?|juegos?|pintas?|equipos?|ternos?)\b|\bcombo\b|\bpromo(?:ci[oó]n)?\s*(?:de\s*)?(?:2|dos)\b|\b(quiero|llevo|me llevo|dame|deme|necesito|ser[ií]an?|son|van|pongame|p[oó]ngame|mande|env[ií]eme)\s*(?:los\s*|otros\s*|otras\s*)?(2|dos)\b|\b(los|las|otros|otras)\s+(2|dos)\b|\b(2|dos)\s+m[aá]s\b|\bambos\b|\bel combo de (2|dos)\b/i;

const RE_TRES_O_MAS =
  /\b([3-9]|1\d+|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|veinte)\s*(conjuntos?|impermeables?|unidades?|trajes?|kits?|juegos?|pintas?|equipos?|ternos?)\b|\b(al por mayor|por mayor|mayorista|docena|docenas)\b/i;

// 🔑 UNA unidad, dicho de verdad. NO alcanza con que aparezca un "1" suelto: una
// dirección ("Calle 1 #2-3") o un celular traen dígitos, y si eso contara como
// "pidió una", una dirección borraría el pedido de dos que el cliente ya hizo.
// ⚠️ Las dos últimas formas se agregaron el 28-sep por el caso de Jorge: "mejor me
// quedo con uno" y "no entonces uno" no los reconocía ninguna, así que el retroceso
// de dos a una no se veía y el rescate del combo no se ofrecía.
//
// ⚠️ "entonces/pues/así + uno" se exige AL FINAL de la frase o antes de un signo:
// sin eso, "entonces una pregunta" o "entonces una cosa" contarían como pedir una
// unidad, y eso sí rompería un pedido de dos.
const RE_UNO =
  /\b(1|un|uno|una)\s*(conjunto|impermeable|unidad|traje|kit|juego|pinta|equipo|terno)\b|\b(solo|solamente|nada m[aá]s|[uú]nicamente|apenas)\s*(1|un|uno|una)\b|\b(1|uno|una)\s*(solo|sola|nada m[aá]s)\b|\bmejor (1|uno|una)\b|\bcon (1|uno|una) (basta|me basta|est[aá] bien)\b|\b(?:me quedo con|quedemos en|dejemos en|d[eé]jalo en|dejalo en)\s+(1|uno|una)\b|\b(?:entonces|pues|as[ií])\s+(?:mejor\s+)?(1|uno|una)\s*(?:$|[.,;!?])/i;
const RE_SOLO_UN_NUMERO = /^\s*(1|uno|una)\s*$/i;
const RE_SOLO_DOS = /^\s*(2|dos)\s*$/i;

// ============================================================================
// 🔴 PREGUNTAR POR DOS ES PEDIR EL PRECIO DE DOS — casos Diana y Johana (27-sep)
//
// LO QUE PASÓ. Diana escribió **"Si se piden 2 cuánto seria el costo"** y el bot le
// contestó **$73.000**, que es el total de UNA unidad. Después tuvo que corregirse
// hasta $133.000. Johana, con una compra de $83.000 ya hecha, preguntó por dos y
// recibió $83.000 → $140.000 → "tienes razón, son $110.000" → $140.000 otra vez.
//
// 🔎 REPRODUCIDO: `cantidadDelHilo("Si se piden 2 cuánto seria el costo")` → uds 1.
// `RE_DOS` pedía o un sustantivo detrás del número ("2 conjuntos") o un verbo de
// una lista corta —quiero, llevo, dame…— y "se piden" no estaba. Lo mismo con
// "si pido 2 cuanto sale" y "cuánto por dos".
//
// 🔑 Si el cliente pregunta el precio de DOS, la cotización del turno tiene que ser
// de dos. Si no, el código tiene una cantidad y el modelo otra, y de ahí salen los
// números contradictorios que destruyen la confianza.
// ============================================================================

// "si pido 2", "si se piden 2", "si llevo dos", "si compro 2", "si saco dos"
const RE_CONDICIONAL_DOS =
  /\bsi\s+(?:se\s+)?(?:pido|pide|piden|pedir[ií]a|llevo|lleva|llevan|llevar[ií]a|compro|compra|compran|comprar[ií]a|saco|encargo)\s+(?:los\s+)?(?:2|dos)\b/i;

// "cuánto por dos", "cuánto valen dos", "precio de dos", "cuánto serían 2",
// "cuánto sale llevando dos". Se exige la palabra de precio cerca, para que una
// dirección ("Cra 2") no pueda disparar esto.
const RE_PRECIO_DE_DOS =
  /\b(?:cu[aá]nto|precio|valor|costo|coste|total)\b[^.?!\n]{0,28}?\b(?:por|de|ser[ií]an?|salen?|valen?|cuestan?|quedan?|llevando|comprando|con)\s+(?:los\s+)?(?:2|dos)\b/i;

/** ¿El cliente está preguntando el precio de DOS unidades? */
function preguntaPorDos(texto) {
  const t = String(texto == null ? "" : texto);
  return RE_CONDICIONAL_DOS.test(t) || RE_PRECIO_DE_DOS.test(t);
}

/**
 * @param {string} texto    lo que dijo el cliente (este turno o la ventana)
 * @param {number} [previa] la cantidad que ya venía de la conversación
 * @returns {{uds:number, escalar:boolean, explicita:boolean, heredada:boolean, motivo?:string}}
 */
// ============================================================================
// 🔴 "LA UNA TALLA NORMAL XL Y LA OTRA ES L" SON DOS CONJUNTOS (caso 26-sep)
//
// LO QUE PASÓ, y es el caso real que costó la venta: el cliente pidió DOS
// impermeables enumerando sus tallas. `resolverCantidad` no reconoció ninguna
// cantidad, dejó UNA unidad, y de ahí salió todo lo demás en cascada:
//
//   · el modelo cotizaba los dos ($148.000), el código tenía uno ($82.000),
//     así que la etapa 5 le rechazaba la respuesta DOS VECES y salía la línea de
//     precio de una unidad — cuatro veces, contra cuatro preguntas distintas
//   · el pedido se guardó con talla "XL y L" y quedó bloqueado por incoherencia
//
// 🔑 Enumerar tallas ES declarar la cantidad. Y el cliente llegó por nota de voz,
// así que la frase viene desordenada: hay que leer el patrón, no la sintaxis.
//
// ⛔ PERO HAY TRES COSAS QUE NO SON DOS UNIDADES, y confundirlas sería peor:
//   1. "XL o L"  → está preguntando cuál le sirve. No se cotiza: se pregunta.
//   2. "2XL"     → es UNA talla. Ya nos costó una vez contarla como dos.
//   3. "no, mejor L" → es una corrección de la talla, no una segunda unidad.
// ============================================================================

const TALLA = "(?:xs|s|m|l|xl|2xl|3xl|xxl|xxxl)";

// Dos tallas unidas por "y": "una XL y otra L", "XL y L", "una talla XL y la otra L".
const RE_DOS_TALLAS_Y = new RegExp(
  `\\b${TALLA}\\b[^.,;]{0,24}?\\by\\b[^.,;]{0,24}?\\b${TALLA}\\b`,
  "i"
);
// Las mismas dos tallas, pero como ALTERNATIVA: "XL o L", "¿XL o L?".
const RE_DOS_TALLAS_O = new RegExp(`\\b${TALLA}\\b[^.,;]{0,24}?\\bo\\b[^.,;]{0,24}?\\b${TALLA}\\b`, "i");
// "una ... y la otra ...", con o sin tallas nombradas. Es la forma del caso real.
const RE_UNA_Y_LA_OTRA =
  /\b(una?|uno)\b[^.]{0,40}?\b(y|mas|más)\b[^.]{0,20}?\b(la |el )?otr[ao]\b|\bla otr[ao]\b[^.]{0,20}?\bes\b/i;
// Pregunta por disponibilidad: "¿tienen L y XL?", "¿hay M y L?", "¿manejan XL?".
// No enumera unidades; pregunta si esas tallas existen.
const RE_PREGUNTA_DISPONIBILIDAD =
  /\b(tienen|tiene|hay|manejan|maneja|les queda|te queda[n]?|queda[n]?|consigo|viene[n]?|existe[n]?|disponible)\b[^.?!]{0,30}\b(xs|s|m|l|xl|2xl|3xl|xxl|xxxl)\b/i;

// Corrección de talla: no agrega una unidad, cambia la que ya había.
// ⚠️ SIN un "no" suelto. Lo tenía y volvía "no sé si XL o L" en una corrección,
// que es justo lo contrario: ahí el cliente está preguntando, no corrigiendo.
const RE_CORRIGE_TALLA =
  /\b(no,? mejor|no es|mejor|cambi\w*|en vez de|mejor dicho|me equivoqu\w*)\b[^.]{0,20}?\b(talla|la)?\s*(xs|s|m|l|xl|2xl|3xl)\b/i;

/**
 * Las tallas distintas que el texto enumera, en orden y sin repetir.
 * "una XL y otra L" → ["XL","L"] · "2XL" → ["2XL"] · "XL o L" → ["XL","L"]
 */
function tallasEnumeradas(texto) {
  const t = String(texto == null ? "" : texto);
  const hallazgos = [];
  const re = new RegExp(`\\b${TALLA}\\b`, "gi");
  let m;
  while ((m = re.exec(t)) !== null) {
    const talla = m[0].toUpperCase();
    if (!hallazgos.includes(talla)) hallazgos.push(talla);
  }
  return hallazgos;
}

/**
 * ¿El texto enumera DOS conjuntos por sus tallas?
 *
 * @returns {{dos:boolean, ambiguo:boolean, tallas:string[], motivo?:string}}
 */
function dosPorTallas(texto) {
  const t = String(texto == null ? "" : texto);
  const tallas = tallasEnumeradas(t);

  // Una corrección manda sobre todo: "no, mejor L" no suma una unidad.
  if (RE_CORRIGE_TALLA.test(t)) {
    return { dos: false, ambiguo: false, tallas, motivo: "es una corrección de la talla" };
  }

  // 🔴 "¿tienen L y XL?" NO enumera dos conjuntos: pregunta si existen esas tallas.
  // Reproducido: "Quiero un impermeable, ¿tienen L y XL?" se leía como DOS.
  if (RE_PREGUNTA_DISPONIBILIDAD.test(t)) {
    return {
      dos: false,
      ambiguo: false,
      tallas,
      motivo: "está preguntando si hay esas tallas, no pidiendo una de cada una",
    };
  }

  // ⚠️ "XL o L" se revisa ANTES que "XL y L": si están las dos conjunciones, la
  // duda gana. Preguntar cuesta un mensaje; cotizar mal cuesta la venta.
  if (tallas.length >= 2 && RE_DOS_TALLAS_O.test(t) && !RE_DOS_TALLAS_Y.test(t)) {
    return {
      dos: false,
      ambiguo: true,
      tallas,
      motivo: `dijo "${tallas.join(" o ")}": no se sabe si quiere las dos o está preguntando cuál le sirve`,
    };
  }

  if (tallas.length >= 2 && RE_DOS_TALLAS_Y.test(t)) {
    return { dos: true, ambiguo: false, tallas, enumera: true };
  }

  // "una para mí y la otra para mi esposa": la CANTIDAD está clara aunque no haya
  // dicho las tallas. Son dos; las tallas se preguntan después.
  if (RE_UNA_Y_LA_OTRA.test(t)) {
    return { dos: true, ambiguo: false, tallas, enumera: tallas.length >= 2 };
  }

  return { dos: false, ambiguo: false, tallas };
}

// Pedir "solo la XL" es pedir UNA. Se exige una palabra de pedido (envíeme,
// quiero, por ahora…): "solo la L" a secas puede ser la talla de los dos, y
// "solo me falta la talla" o "¿solo tienen XL?" no dicen ninguna cantidad.
const RE_SOLO_UNA_TALLA = new RegExp(
  `\\b(?:solo|solamente|unicamente|nada mas)\\s+(?:quiero\\s+|me llevo\\s+|seria\\s+)?` +
    `(?:(?:el|la|en|de|una|un)\\s+){0,2}(?:talla\\s+)?${TALLA}\\b`,
  "i"
);
const RE_VERBO_DE_PEDIDO =
  /\b(envie\w*|envi[eo]\s+me|mand[eo]\w*|mande\s+me|quiero|deme|dame|llevo|llevaria|seria|dejemos|dejeme|por ahora|por el momento|mejor)\b/i;
function pideSoloUnaTalla(t, tallas) {
  if (tallas.length !== 1) return false;
  // Sin tildes: el `\b` de JavaScript es ASCII y "únicamente" arranca con tilde.
  const plano = sinTilde(t);
  if (/\?|\b(falta|tiene|tienen|hay|queda|quedan|dos|2|ambos|los)\b/i.test(plano)) return false;
  return RE_SOLO_UNA_TALLA.test(plano) && RE_VERBO_DE_PEDIDO.test(plano);
}

function resolverCantidad(texto, previa) {
  const t = String(texto == null ? "" : texto);
  const heredable = Number.isFinite(Number(previa)) && Number(previa) >= 1 ? Number(previa) : 0;

  // ==========================================================================
  // ⚠️ EL ORDEN DE ESTAS COMPROBACIONES ES EL ARREGLO, NO UN DETALLE
  //
  // La primera versión leía las tallas enumeradas ANTES que todo lo demás, y eso
  // producía tres errores reproducidos:
  //
  //   · "Quiero tres impermeables: uno XL y otro L y otro M" → daba 2 y SE SALTABA
  //     la protección de 3 o más, que existe porque ese flete no está medido.
  //   · "Quiero un impermeable, ¿tienen L y XL?" → daba 2, cuando el cliente dijo
  //     UNO y estaba preguntando si hay esas tallas.
  //
  // Ahora: primero lo que ESCALA, después lo que el cliente declaró explícitamente,
  // y solo al final la inferencia por tallas. La inferencia nunca le gana a lo que
  // el cliente dijo con palabras.
  // ==========================================================================

  // 1️⃣ Tres o más: se escala siempre. Va PRIMERO.
  if (RE_TRES_O_MAS.test(t)) {
    return {
      uds: 0,
      escalar: true,
      explicita: true,
      heredada: false,
      motivo: "cantidad de 3 o más: el flete no está medido",
    };
  }

  // 2️⃣ Tres tallas enumeradas también son 3 unidades, aunque no diga "tres".
  const porTallas = dosPorTallas(t);
  if ((porTallas.tallas || []).length >= 3 && porTallas.enumera) {
    return {
      uds: 0,
      escalar: true,
      explicita: true,
      heredada: false,
      motivo: `enumeró ${porTallas.tallas.length} tallas (${porTallas.tallas.join(", ")}): son 3 o más y el flete no está medido`,
      tallas: porTallas.tallas,
    };
  }

  // 3️⃣ Lo que el cliente declaró con palabras manda sobre cualquier inferencia.
  if (RE_UNO.test(t) || RE_SOLO_UN_NUMERO.test(t)) {
    return { uds: 1, escalar: false, explicita: true, heredada: false };
  }
  // 20-dic: "Envíeme únicamente el talla XL por ahora", después de haber pedido
  // dos. No trae "uno", así que se seguían cotizando los dos conjuntos.
  if (pideSoloUnaTalla(t, porTallas.tallas || [])) {
    return { uds: 1, escalar: false, explicita: true, heredada: false };
  }
  // ⚠️ `preguntaPorDos` va DESPUÉS de RE_UNO a propósito: si el cliente dice
  // "solo uno, ¿y cuánto por dos?" manda lo que declaró, no la pregunta.
  if (RE_DOS.test(t) || RE_SOLO_DOS.test(t) || preguntaPorDos(t)) {
    return { uds: 2, escalar: false, explicita: true, heredada: false };
  }

  // 4️⃣ Y recién acá la inferencia por tallas enumeradas.
  if (porTallas.ambiguo) {
    return {
      uds: 0,
      escalar: false,
      ambiguo: true,
      explicita: true,
      heredada: false,
      motivo: porTallas.motivo,
      tallas: porTallas.tallas,
    };
  }
  if (porTallas.dos) {
    return { uds: 2, escalar: false, explicita: true, heredada: false, tallas: porTallas.tallas };
  }

  // No dijo nada de cantidad: se conserva la que ya había.
  if (heredable) {
    return { uds: heredable, escalar: false, explicita: false, heredada: true };
  }
  return { uds: 1, escalar: false, explicita: false, heredada: false };
}

// ---------------------------------------------------------------------------
// ETAPA 3 — CALCULAR
// ---------------------------------------------------------------------------
/**
 * La cotización estructurada. Es lo que se guarda y lo que valida todo lo demás.
 *
 * @returns {{
 *   ok:boolean, motivo?:string, destino:object,
 *   uds:number, producto:number, envio:number, total:number,
 *   ahorro:number|null, rescate:number|null, reconocida:boolean,
 *   politica:string, creado:number
 * }}
 */
/**
 * Todas las ciudades RECONOCIBLES que aparecen en un texto.
 *
 * Hace falta para el caso que pidió el dueño probar: el cliente que compara dos
 * destinos ("¿cuánto a Cali y cuánto a Pasto?"). Ahí no se puede elegir una por
 * él —cualquiera de las dos sería adivinar— así que se pregunta.
 *
 * Se prueban ventanas de 1 a 3 palabras, de la MÁS CORTA a la más larga:
 * `bandaDe` reconoce la ciudad dentro de una cadena más larga, así que empezando
 * por la ventana larga "para Cali" también daría positivo y arrastraría basura.
 */
// ============================================================================
// 🗣️ APODOS DE CIUDAD — 20-dic
//
// "A curramba" no se reconocía como Barranquilla: el turno quedó sin destino y
// el modelo (Haiku) le contestó al cliente "¡Bogotá, perfecto!". El cliente
// habla así; el tarifario no. Se traduce el apodo ANTES de buscar la ciudad.
// Solo apodos inconfundibles: nada que también sea un barrio o un apellido.
// ============================================================================
const APODOS_DE_CIUDAD = [
  [/\bcurramba\b/gi, "Barranquilla"],
  [/\bla\s+arenosa\b/gi, "Barranquilla"],
  [/\bb\s*\/\s*quilla\b|\bbquilla\b|\bbaranquilla\b/gi, "Barranquilla"],
  [/\bmedallo\b/gi, "Medellín"],
  [/\bbucara\b|\bb\s*\/\s*manga\b|\bbmanga\b/gi, "Bucaramanga"],
  [/\bvillavo\b/gi, "Villavicencio"],
  [/\bbarranca\b/gi, "Barrancabermeja"],
  [/\bla\s+heroica\b/gi, "Cartagena"],
  [/\bla\s+sucursal\s+del\s+cielo\b/gi, "Cali"],
  [/\b2\s*(?:quebradas|qbradas)\b/gi, "Dosquebradas"],
];

function expandirApodosDeCiudad(texto) {
  let t = String(texto == null ? "" : texto);
  for (const [re, ciudad] of APODOS_DE_CIUDAD) t = t.replace(re, ciudad);
  return t;
}

// 20-dic (revisión de ~2.900 chats): además de los apodos, el cliente escribe
// "Jericó ant", "SubachoqueCundinamarca", "payande.tolina" o en letras de fuente
// rara (𝙻𝚊 𝚅𝚒𝚛𝚐𝚒𝚗𝚒𝚊). Todo eso se lleva a texto normal antes de buscar la ciudad.
const ABREVIATURAS_DE_DEPARTAMENTO = [
  [/\b(?:ant|antq|antioq)\b\.?/gi, "Antioquia"],
  [/\b(?:cund|cundi|cundin)\b\.?/gi, "Cundinamarca"],
  [/\btolina\b/gi, "Tolima"],
  [/\b(?:stder|sder|sant)\b\.?/gi, "Santander"],
  [/\b(?:atl|atlco)\b\.?/gi, "Atlántico"],
];
function prepararTextoDeCiudad(texto) {
  let t = String(texto == null ? "" : texto).normalize("NFKC");
  // "SubachoqueCundinamarca" → "Subachoque Cundinamarca"
  t = t.replace(/([a-záéíóúñ])([A-ZÁÉÍÓÚÑ])/g, "$1 $2");
  // "payande.tolina" → "payande tolina"
  t = t.replace(/([A-Za-zÁÉÍÓÚÑáéíóúñ])\.([A-Za-zÁÉÍÓÚÑáéíóúñ])/g, "$1 $2");
  for (const [re, depto] of ABREVIATURAS_DE_DEPARTAMENTO) t = t.replace(re, depto);
  return ordenarMunicipioYDepartamento(expandirApodosDeCiudad(t));
}

// 20-dic: "Para el Departamento de putumayo municipio de villagarzon" no daba
// ninguna ciudad: el lector espera "Villagarzón Putumayo". El cliente quedó sin
// total y dos horas después el bot le volvió a preguntar la ciudad.
function ordenarMunicipioYDepartamento(texto) {
  const t = String(texto || "");
  const m = /\bmunicipio\s+(?:de|del)\s+([^,.;:\n()?!]+)/i.exec(t);
  if (!m) return t;
  const { deptos, plano } = municipiosConocidos();
  const palabras = m[1].trim().split(/\s+/);
  const dicho = departamentoEn(t);
  for (let n = Math.min(4, palabras.length); n >= 1; n--) {
    const nombre = palabras.slice(0, n).join(" ");
    const de =
      deptos.get(plano(nombre).replace(/^(el|la|los|las) /, "").replace(/ /g, "")) ||
      deptos.get(plano(nombre).replace(/ /g, ""));
    if (!de) continue;
    // Con el departamento dicho, se verifica; sin él, solo si el municipio es único.
    const depto = dicho ? (municipioEnDepartamento(nombre, dicho) ? dicho : "") : de.size === 1 ? [...de][0] : "";
    return depto ? `${nombre} ${depto}` : t;
  }
  return t;
}

// Nombres del tarifario de 3+ palabras ("SAN CARLOS DE GUAROA", "SANTA ROSA DE
// CABAL"). Las ventanas de abajo llegan a 3 palabras y van de la más corta a la
// más larga, así que "San Carlos de Guaroa Meta" se quedaba en "San Carlos" —que
// existe en Antioquia y Córdoba— y el bot no daba el total (20-dic).
let _nombresLargos = null;
function nombresLargosDelTarifario() {
  if (_nombresLargos) return _nombresLargos;
  const todos = new Set();
  for (const banda of Object.values(fletes.BANDAS || {})) {
    for (const c of banda.ciudades || []) if (String(c).trim().split(/\s+/).length >= 3) todos.add(fletes.normalizar(c));
  }
  _nombresLargos = [...todos].sort((a, b) => b.length - a.length);
  return _nombresLargos;
}

function ciudadesEn(texto) {
  const salida = [];
  const vistas = new Set();
  const crudo = prepararTextoDeCiudad(texto);

  // Los nombres largos del tarifario van primero: así la regla de contención de
  // abajo descarta la versión recortada ("San Carlos").
  {
    const norm = ` ${fletes.normalizar(crudo)} `;
    for (const largo of nombresLargosDelTarifario()) {
      if (!norm.includes(` ${largo} `)) continue;
      if ([...vistas].some((v) => v.includes(largo))) continue;
      vistas.add(largo);
      const n = largo.split(" ").length;
      const pal = crudo.split(/[\s,.;:()]+/).filter(Boolean);
      let original = "";
      for (let k = 0; k + n <= pal.length && !original; k++) {
        const v = pal.slice(k, k + n).join(" ");
        if (fletes.normalizar(v) === largo) original = v;
      }
      salida.push(original || largo);
    }
  }

  // ⚠️ PRIMERO las combinaciones "ciudad + departamento", y no por gusto: si se
  // deja que gane la ventana de una palabra, "Mosquera Nariño" se reduce a
  // "Mosquera" y el departamento que el cliente acababa de dar se tira a la
  // basura. Al agregarlas antes, la regla de contención descarta la corta.
  {
    const norm = fletes.normalizar(crudo);
    for (const [ciudadAmbigua, deptos] of Object.entries(fletes.CIUDADES_AMBIGUAS || {})) {
      const cNorm = fletes.normalizar(ciudadAmbigua);
      if (!norm.includes(cNorm)) continue;
      const depto = (deptos || []).find((d) => norm.includes(fletes.normalizar(d)));
      if (!depto) continue;
      const clave = fletes.normalizar(`${ciudadAmbigua} ${depto}`);
      if (vistas.has(clave)) continue;
      vistas.add(clave);
      salida.push(`${ciudadAmbigua} ${depto}`);
    }
  }

  const conDepartamento = [];
  // 10-dic (Girón): "Es en barrio convivir de Girón Santander" no daba ciudad,
  // porque Girón no está en el tarifario, y el bot preguntó la ciudad en bucle.
  // Un municipio de la DIVIPOLA seguido de SU departamento es inconfundible.
  {
    const norm = " " + fletes.normalizar(crudo).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ") + " ";
    let filas = [];
    try { filas = require("./divipola-municipios.json"); } catch (e) {}
    for (const [, mun, depto] of filas) {
      const m = fletes.normalizar(mun).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").trim();
      const d = fletes.normalizar(depto).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").trim().split(" ")[0];
      if (m.length < 4 || !norm.includes(` ${m} ${d}`)) continue;
      if (fletes.bandaDe(m)) continue; // la ventana de abajo ya la encuentra
      if ([...vistas].some((v) => v.includes(m) || m.includes(v))) continue;
      vistas.add(m);
      // El nombre tal como lo escribió el cliente (con sus tildes).
      const pal = crudo.split(/[\s,.;:()]+/).filter(Boolean);
      const n = m.split(" ").length;
      let original = "";
      for (let k = 0; k + n <= pal.length && !original; k++) {
        const v = pal.slice(k, k + n).join(" ");
        if (fletes.normalizar(v).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").trim() === m) original = v;
      }
      salida.push(original || mun);
      conDepartamento.push(original || mun);
    }
  }
  // Si el cliente nombró un municipio CON su departamento, ese es el destino: una
  // palabra suelta que también es ciudad ("Pedro Bello, San Onofre Sucre") es
  // un apellido o un barrio, no un segundo destino.
  if (conDepartamento.length) return consolidarDestinos(salida, crudo);

  for (const trozo of crudo.split(/[,.;:\n()/|?¿!¡]+/)) {
    const palabras = trozo.trim().split(/\s+/).filter(Boolean);
    for (const n of [1, 2, 3]) {
      for (let i = 0; i + n <= palabras.length; i++) {
        const cand = palabras.slice(i, i + n).join(" ");
        if (cand.length < 4 || /\d/.test(cand)) continue;
        // 10-dic: "Para La unión, Antioquia" daba DOS ciudades ("LA UNION Antioquia"
        // y "Para La unión") y el bot preguntaba "¿a cuál de esas?". Una ventana que
        // empieza con preposición no es un nombre: el nombre es la ventana sin ella.
        if (n > 1 && /^(para|pa|en|a|al|de|del|desde|hacia|por|hasta)\s/i.test(cand)) continue;
        if (!fletes.bandaDe(cand) && !fletes.departamentosPosibles(cand) && !fletes.zonaDificilDe(cand)) {
          continue;
        }
        const clave = fletes.normalizar(cand);
        // "Santa" y "Santa Marta" no cuentan como dos: se queda la primera que
        // coincide (la más corta), y las que la contienen se descartan. Lo mismo
        // descarta "Mosquera" cuando ya se registró "Mosquera Nariño".
        if ([...vistas].some((v) => clave.includes(v) || v.includes(clave))) continue;
        vistas.add(clave);
        salida.push(cand);
      }
    }
  }
  return consolidarDestinos(salida, crudo);
}

// 20-dic: "Bogotá Kennedy" daba DOS destinos (Bogotá y la localidad Kennedy) y el
// bot contestaba "todavía no tengo el valor del envío a Kennedy". Una localidad
// nombrada junto a Bogotá es un barrio de Bogotá, no otra ciudad.
// 20-dic: "Medellín Itagüí", "Bello medellín", "Bogotá, Soacha", "Cali jamundi"
// daban DOS destinos y el bot preguntaba "¿a cuál de esas ciudades?". El cliente
// está diciendo su municipio dentro del área metropolitana: el destino es el
// municipio. Y "ARGELIA Valle" + "Argelia Valle" (o "MOSQUERA Cundinamarca" +
// "Pra Mosquera") son el MISMO lugar dicho dos veces.
const AREA_METROPOLITANA = {
  MEDELLIN: { depto: "Antioquia", municipios: ["BELLO", "ITAGUI", "ENVIGADO", "SABANETA", "LA ESTRELLA", "CALDAS", "COPACABANA", "GIRARDOTA", "BARBOSA"] },
  BOGOTA: { depto: "Cundinamarca", municipios: ["SOACHA", "MOSQUERA", "FUNZA", "MADRID", "CHIA", "CAJICA", "COTA", "LA CALERA", "SIBATE", "ZIPAQUIRA", "FACATATIVA", "TOCANCIPA", "GACHANCIPA", "SOPO", "TENJO", "TABIO"] },
  CALI: { depto: "Valle", municipios: ["JAMUNDI", "YUMBO", "PALMIRA", "CANDELARIA"] },
  BARRANQUILLA: { depto: "Atlántico", municipios: ["SOLEDAD", "MALAMBO", "PUERTO COLOMBIA", "GALAPA"] },
  BUCARAMANGA: { depto: "Santander", municipios: ["FLORIDABLANCA", "GIRON", "PIEDECUESTA"] },
  PEREIRA: { depto: "Risaralda", municipios: ["DOSQUEBRADAS", "LA VIRGINIA", "SANTA ROSA DE CABAL"] },
  CARTAGENA: { depto: "Bolívar", municipios: ["TURBACO"] },
  CUCUTA: { depto: "Norte de Santander", municipios: ["VILLA DEL ROSARIO", "LOS PATIOS"] },
  MANIZALES: { depto: "Caldas", municipios: ["VILLAMARIA"] },
  ARMENIA: { depto: "Quindío", municipios: ["CALARCA"] },
};
const RELLENO_DE_DESTINO = new Set(["PRA", "PARA", "PA", "SI", "EN", "A", "AL", "DE", "DEL", "MUNICIPIO", "CIUDAD", "ES"]);
function baseDelDestino(x) {
  let pal = fletes.normalizar(x).split(" ").filter(Boolean);
  while (pal.length > 1 && RELLENO_DE_DESTINO.has(pal[0])) pal.shift();
  const plano = " " + pal.join(" ") + " ";
  let base = plano;
  for (const d of [...DEPARTAMENTOS].sort((a, b) => b.length - a.length)) {
    const D = d.toUpperCase();
    const sinD = base.replace(new RegExp(` ${D} `, "g"), " ");
    if (sinD.trim()) base = sinD;
  }
  return base.replace(/\s+/g, " ").trim();
}
function consolidarDestinos(lista, texto = "") {
  let l = sinLocalidadesDeBogota(lista);
  // "para Palmira, no Cali", "¿Cali o Palmira?": el cliente CONTRAPONE dos
  // destinos. Eso no es un área metropolitana: se sigue preguntando.
  const contrapone = /\b(?:no|o|y|ni|mejor|cambio|cambia)\b/i.test(sinTilde(String(texto || "")));
  // El mismo lugar dicho dos veces: se queda la versión más completa.
  const porBase = new Map();
  for (const x of l) {
    const b = baseDelDestino(x);
    const prev = porBase.get(b);
    if (!prev || x.length > prev.length) porBase.set(b, x);
  }
  l = l.filter((x) => porBase.get(baseDelDestino(x)) === x);
  // Capital + municipio de su área metropolitana: el destino es el municipio.
  for (const [capital, area] of Object.entries(contrapone ? {} : AREA_METROPOLITANA)) {
    const iCap = l.findIndex((x) => baseDelDestino(x) === capital);
    if (iCap < 0) continue;
    const iMun = l.findIndex((x) => area.municipios.includes(baseDelDestino(x)));
    if (iMun < 0) continue;
    let mun = l[iMun];
    const amb = fletes.CIUDADES_AMBIGUAS && fletes.CIUDADES_AMBIGUAS[baseDelDestino(mun)];
    if (amb && !departamentoEn(mun)) {
      const d = amb.find((x) => sinTilde(x).startsWith(sinTilde(area.depto).split(" ")[0]));
      if (d) mun = `${baseDelDestino(mun)} ${d}`;
    }
    l = l.filter((_, i) => i !== iCap && i !== iMun);
    l.unshift(mun);
  }
  return l;
}

function sinLocalidadesDeBogota(lista) {
  const loc = new Set((fletes.LOCALIDADES_BOGOTA || []).map((x) => fletes.normalizar(x)));
  const hayBogota = lista.some((x) => fletes.normalizar(x) === "BOGOTA");
  if (!hayBogota) return lista;
  return lista.filter((x) => !loc.has(fletes.normalizar(x)));
}

// ============================================================================
// 🔴 LA CIUDAD QUE NO ESTÁ EN EL TARIFARIO TAMBIÉN ES UNA CIUDAD
//
// LO QUE SE ENCONTRÓ (revisión 26-sep): ciudadesEn("Gachancipá") devolvía [].
// `ciudadesEn` solo reconoce lo que está en el tarifario, así que un municipio
// fuera de la lista era INVISIBLE: el recorrido quedaba en `sin_destino` y el bot
// volvía a preguntar la ciudad una y otra vez sobre una ciudad ya dada.
//
// 🔑 Y lo absurdo es que `resolverDestino("Gachancipá")` funciona perfecto:
// devuelve `predeterminada`. El problema nunca fue cotizar, fue DETECTAR.
//
// La señal que faltaba usar es la conversación: si el bot acaba de preguntar la
// ciudad, la respuesta corta del cliente ES la ciudad. No hace falta tener la
// lista completa de los 1.100 municipios de Colombia para darse cuenta.
// ============================================================================

const RE_BOT_PIDIO_CIUDAD =
  /\b(para qu[eé] ciudad|a qu[eé] ciudad|de qu[eé] ciudad|en qu[eé] ciudad|qu[eé] ciudad|cu[aá]l ciudad|tu ciudad|su ciudad|qu[eé] municipio|cu[aá]l municipio|d[oó]nde (te |le )?(lo )?(enviamos|env[ií]o|despachamos|mandamos))\b/i;

// Palabras que aparecen en respuestas cortas y NO son municipios. Sin esta lista,
// "no sé", "gracias" o "cuánto vale" se convertirían en ciudades y el bot
// cotizaría un destino inventado.
const NO_ES_CIUDAD = new Set(
  ("si no ok okay listo bueno buenas hola gracias claro dale vale nada nose se " +
    "cuanto cuando como donde porque quien cual que talla tallas color colores precio " +
    "envio total pago pagar contraentrega barato caro descuento producto conjunto " +
    "impermeable traje foto fotos video catalogo hoy manana ahora despues luego " +
    "aqui alli casa apartamento barrio direccion celular numero nombre cedula " +
    "uno dos tres una negro azul rojo verde amarillo naranja blanco gris morado " +
    "grande pequeno mediano espere esperen momento senor senora amigo " +
    // 🔴 LUGARES GENÉRICOS. "estoy en el trabajo" se estaba convirtiendo en un
    // municipio cotizable a $85.000. Un lugar donde el cliente ESTÁ no es un
    // destino de despacho.
    //
    // ⚠️ Cuidado con qué se agrega acá: esta lista rechaza el candidato completo si
    // alguna palabra coincide, y hay municipios reales que llevan palabras comunes
    // —"Pueblo Nuevo", "Campo de la Cruz"—, así que `pueblo` y `campo` NO van.
    "trabajo oficina finca empresa negocio local colegio universidad hospital " +
    "moto viaje carretera taller tienda terminal aeropuerto edificio vereda bodega " +
    // 🔴 LAS TRANSPORTADORAS NO SON MUNICIPIOS (caso 26-sep, 14:13).
    // El cliente eligió "Interrapidísimo" y la cotización quedó con
    // "Interrapidísimo" como CIUDAD, mientras el pedido decía Yarumal. El pedido
    // quedó bloqueado por ciudad_distinta y el cliente esperando otra verificación.
    //
    // Pasaba porque es un nombre propio después de una preposición de lugar —"en
    // Interrapidísimo"—, que es exactamente la señal que se aceptaba. Ser un nombre
    // propio no lo vuelve un lugar a donde despachar.
    "interrapidisimo inter rapidisimo servientrega coordinadora envia deprisa " +
    "saferbo tcc transportadora transportadoras " +
    // 🔴 24-oct (chat real de radios): "Me los puedes mandar para el lunes" se
    // tomó como la respuesta a "¿para qué ciudad?" y el bot cotizó "envío gratis a
    // el lunes". Los días y las palabras de tiempo no son municipios.
    "lunes martes miercoles jueves viernes sabado domingo semana finde quincena " +
    "tarde noche temprano urgente pronto rapido fecha dia dias mes " +
    // Y lo que se pide del producto nuevo: "Tienes radios" se leyó como ciudad.
    "radio radios walkie walkies baofeng tienes tiene tienen mandar manden envien")
    .split(/\s+/)
);

// 10-dic: "Somos de mariquita Tolima" se cotizó como "envío a Somos de mariquita".
const RE_RELLENO_CIUDAD =
  /^\s*(?:es\s+)?(?:para|en|de|desde|hacia|soy\s+de|somos\s+de|vivo\s+en|vivimos\s+en|estoy\s+en|estamos\s+en|seria\s+para|ser[ií]a\s+en|ac[aá]\s+en|aqu[ií]\s+en|mi\s+ciudad\s+es|la\s+ciudad\s+es)\s+/i;

// ============================================================================
// 🔴 EL SALUDO TAPABA LA CIUDAD (caso 26-sep)
//
// LO QUE PASÓ: el cliente abrió con **"Hola buenos días, Pitalito Huila"**. Ahí ya
// había dicho su municipio, y el recorrido lo perdió:
//
//   ciudadesEn("Hola buenos días, Pitalito Huila")  → []   (no está en el tarifario)
//   ciudadPlausible(...)                            → ""   (el saludo lo tapaba)
//   destinoDelHilo(...)                             → ciudad vacía
//
// Y como la extracción por contexto solo corría si el bot HABÍA PREGUNTADO la
// ciudad —y este era el primer mensaje del cliente— no llegó a intentarlo.
//
// Resultado: dos horas y media después el cliente preguntó "Cuánto es el precio" y
// volvió a recibir "déjame confirmar el envío". El municipio estaba escrito en la
// primera línea del chat.
//
// 🔑 Se arregla en general, no para Pitalito: se quita el saludo antes de leer, y
// el nombre de un DEPARTAMENTO se toma como la señal de que eso es un destino.
// ============================================================================

// Saludos y cortesías que vienen pegados al municipio.
const RE_SALUDO =
  /\b(hola+|buen[oa]s?\s+(?:d[ií]as?|tardes?|noches?)|buen\s+d[ií]a|buenas|buenos|qu[eé]\s+tal|c[oó]mo\s+est[aá]s?|saludos|se[nñ]or(?:a)?|do[nñ]a?|gracias|por\s+favor|much[ao]s?\s+gracias|cordial\s+saludo)\b/gi;

// Los 32 departamentos y Bogotá. Es la señal más fuerte de que el cliente está
// diciendo DE DÓNDE ES: "Pitalito Huila", "El Bagre Antioquia", "Sahagún Córdoba".
//
// ⚠️ Es una lista general, NO una excepción para un municipio. Y no toca el
// tarifario: solo sirve para RECONOCER que hay un destino en la frase.
const DEPARTAMENTOS = [
  "amazonas", "antioquia", "arauca", "atlantico", "bolivar", "boyaca", "caldas",
  "caqueta", "casanare", "cauca", "cesar", "choco", "cordoba", "cundinamarca",
  "guainia", "guaviare", "huila", "guajira", "magdalena", "meta", "narino",
  "norte de santander", "putumayo", "quindio", "risaralda", "san andres",
  "santander", "sucre", "tolima", "valle del cauca", "valle", "vaupes", "vichada",
  "bogota", "cundinamarca",
];

const sinTilde = (s) =>
  String(s == null ? "" : s)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** ¿El texto nombra un departamento? Devuelve cuál, o "". */
function departamentoEn(texto) {
  const plano = sinTilde(texto);
  // Los de dos palabras primero, para que "valle del cauca" no quede en "valle".
  const orden = [...DEPARTAMENTOS].sort((a, b) => b.length - a.length);
  for (const d of orden) {
    if (new RegExp(`\\b${d.replace(/ /g, "\\s+")}\\b`).test(plano)) return d;
  }
  return "";
}

/**
 * Un nombre de municipio plausible dentro de una respuesta corta.
 *
 * Conservador a propósito: si no está razonablemente seguro devuelve "". Inventar
 * un destino es peor que volver a preguntar, porque de un destino sale un precio.
 *
 * @returns {string} el candidato, o "" si no hay
 */
function ciudadPlausible(texto) {
  let t = String(texto == null ? "" : texto).trim();
  if (!t) return "";
  // Una pregunta no es una respuesta con la ciudad.
  if (/[?¿]/.test(t)) return "";
  if (/\d/.test(t)) return ""; // direcciones y teléfonos no son ciudades
  // 🔑 El saludo se quita ANTES de leer. "Hola buenos días, Pitalito Huila" tenía
  // cinco palabras y empezaba por "hola", así que se descartaba entera.
  t = t.replace(RE_SALUDO, " ").replace(/\s+/g, " ").trim();
  // ⚠️ Y hay que quitar la puntuación que deja el saludo: sin esto queda
  // ", soy de Pitalito", el relleno está anclado a `^` y no coincide.
  t = t.replace(/^[\s,.;:¡!¿?-]+/, "").trim();
  // El relleno se aplica hasta que deje de cambiar: "es para", "soy de"...
  for (let i = 0; i < 3; i++) {
    const antes = t;
    t = t.replace(RE_RELLENO_CIUDAD, "").replace(/^[\s,.;:-]+/, "").trim();
    if (t === antes) break;
  }
  // Se queda solo con letras y espacios (quita emojis y signos).
  t = t.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]/g, " ").replace(/\s+/g, " ").trim();
  if (!t) return "";

  const palabras = t.split(" ").filter(Boolean);
  // Una ciudad se contesta corto. Más de 4 palabras es una frase, no un destino.
  if (palabras.length === 0 || palabras.length > 4) return "";
  if (palabras.some((p) => NO_ES_CIUDAD.has(fletes.normalizar(p).toLowerCase()))) return "";
  if (palabras.some((p) => p.length < 3)) {
    // Se permiten conectores internos de nombres compuestos ("San Juan de Pasto").
    const permitidos = new Set(["de", "del", "la", "el", "los", "las", "y"]);
    if (!palabras.every((p) => p.length >= 3 || permitidos.has(p.toLowerCase()))) return "";
  }
  const cand = palabras.join(" ");
  return cand.length >= 4 ? cand : "";
}

// ============================================================================
// 🛡️ LA SEÑAL DE QUE ESO ES UN MUNICIPIO Y NO UN LUGAR CUALQUIERA
//
// 🔴 Reproducido: `destinoDelHilo({messages:[]}, "estoy en el trabajo")` devolvía
// "el trabajo" y `calcular()` autorizaba $85.000. "estoy en" es una preposición de
// lugar, así que alcanzaba para dar un destino por bueno.
//
// 🔑 Cuando NADIE preguntó la ciudad hace falta algo más que una preposición:
//   · un DEPARTAMENTO nombrado → "Pitalito Huila"
//   · o el nombre escrito como nombre propio, con mayúscula → "estoy en Pitalito"
//
// "el trabajo" no tiene ninguna de las dos. Y el vocabulario de lugares genéricos
// lo rechaza además en la rama donde el bot SÍ preguntó.
// ============================================================================

/**
 * ¿El candidato está escrito como un nombre propio?
 *
 * ⚠️ Acá había un `\b` armado con el nombre del municipio, y el `\b` de JavaScript
 * se define sobre `\w`, que es ASCII: con "Úmbita" o "Ábrego" —que empiezan por
 * tilde— no hay frontera de palabra y la comprobación fallaba en falso. Es la
 * cuarta vez en este repo que los acentos rompen un patrón.
 *
 * No hace falta ningún patrón: el candidato sale del texto del cliente sin tocarle
 * las mayúsculas, así que basta con mirarlo.
 */
function pareceNombrePropio(candidato) {
  return String(candidato || "")
    .split(/\s+/)
    .filter((w) => w.length >= 3)
    .some((w) => /^[A-ZÁÉÍÓÚÜÑ]/.test(w));
}

// ============================================================================
// 🔴 LA CORRECCIÓN POSTERIOR TIENE QUE GANAR
//
// Encontrado probando: con "Pitalito Huila" y después **"no, mejor para Garzón
// Huila"**, se devolvía Pitalito. El recorrido hacia atrás sí iba del más nuevo al
// más viejo; el problema era que el mensaje nuevo no se podía LEER: son cinco
// palabras, y `ciudadPlausible` corta en cuatro porque una frase larga no es un
// destino. Así que la corrección se caía y ganaba lo viejo.
//
// 🔑 Cuando el nombre no se lee de corrido, se lee lo que viene DESPUÉS de una
// preposición de lugar: "…para Garzón" → Garzón.
//
// ⚠️ "de" a secas NO entra en esta lista, aunque sea preposición de lugar: vive
// dentro de los nombres compuestos —"Campo de la Cruz", "San Juan de Pasto",
// "Villa de Leyva"— y cortar ahí daría "la Cruz" como municipio. De un municipio
// equivocado sale un precio equivocado, que es peor que volver a preguntar.
// ============================================================================

const RE_PREPOSICION_DE_LUGAR =
  /(?:^|[\s,.;:])(?:para|en|desde|hacia|hasta|soy\s+de|vivo\s+en|estoy\s+en|ser[ií]a\s+para|ser[ií]a\s+en|ac[aá]\s+en|aqu[ií]\s+en|mi\s+ciudad\s+es|la\s+ciudad\s+es)\s+/gi;

/**
 * Lee el municipio que viene después de una preposición de lugar.
 *
 * Se prueban las preposiciones de IZQUIERDA A DERECHA y gana la primera lectura
 * plausible, para que la más larga tenga prioridad: en "para San Juan de Pasto" se
 * queda con el nombre completo y no con "Pasto".
 */
function candidatoTrasPreposicion(texto) {
  const crudo = String(texto == null ? "" : texto);
  for (const m of crudo.matchAll(RE_PREPOSICION_DE_LUGAR)) {
    const resto = crudo.slice(m.index + m[0].length);
    const cand = ciudadPlausible(resto);
    if (cand) return cand;
  }
  return "";
}

/** ¿El texto trae alguna preposición de lugar, esté al principio o en medio? */
function hayPreposicionDeLugar(texto) {
  const crudo = String(texto == null ? "" : texto);
  const limpio = crudo.replace(RE_SALUDO, " ").replace(/^[\s,.;:]+/, "");
  if (RE_RELLENO_CIUDAD.test(limpio)) return true;
  return [...crudo.matchAll(RE_PREPOSICION_DE_LUGAR)].length > 0;
}

// ============================================================================
// 🔴 EL DEPARTAMENTO PEGADO AL MUNICIPIO FRENABA EL PEDIDO
//
// Encontrado escribiendo la prueba del caso de José: el cliente contestó
// **"San Onofre, Sucre"** a la pregunta de la ciudad, y la cotización quedó
// guardada sobre **"San Onofre Sucre"**. El modelo escribió el pedido con
// "San Onofre", así que `verificarPedido` lo frenó por `ciudad_distinta`:
//
//   el pedido va a "San Onofre" y la cotización era para "San Onofre Sucre"
//
// 🔑 Esto frena CUALQUIER pedido en que el cliente conteste "Municipio,
// Departamento", que es la forma más natural de contestar. El recorte ya existía
// pero solo en la rama del municipio no preguntado; la rama de "el bot preguntó la
// ciudad" —la más transitada— no lo tenía.
//
// Se factoriza acá para que las dos ramas lean el municipio igual.
// ============================================================================

/**
 * Lee el municipio de un texto, con el departamento recortado.
 *
 * El departamento se conserva SOLO en los nombres que existen en varios
 * departamentos, donde es el dato que desambigua.
 *
 * @returns {{ciudad:string, depto:string}|null}
 */
// ============================================================================
// ⛔ LO QUE NO ES UN DESTINO, POR MUCHO QUE EL BOT ACABE DE PREGUNTAR LA CIUDAD
//
// 🔴 BUG REAL DE PRODUCCIÓN (29-sep), reproducido antes de tocar nada:
//
//     bot:     "...¿Para qué ciudad o municipio sería?"
//     cliente: "Pero en la publicación muestra intercomunicadores"
//     →  ciudad = "la publicación muestra intercomunicadores"
//     →  banda E (la más cara del país)  →  total $125.000
//
// O sea: el cliente estaba CORRIGIENDO el producto y el bot lo leyó como su
// dirección de envío, le asignó la tarifa más caras de Colombia y le cotizó sobre
// eso. Un cliente de Bogotá habría visto $125.000 en vez de $113.000.
//
// 🔑 LA CAUSA, Y POR QUÉ NO ES UN BUG DE `municipioEn` SOLAMENTE. Cuando el bot
// acaba de preguntar la ciudad, el código asume que el mensaje siguiente ES la
// ciudad, y `municipioEn` saca de ahí el primer nombre propio que encuentre. Esa
// suposición es buena —la mayoría de las veces el cliente contesta lo que se le
// pregunta— pero no puede ser ciega: el cliente también corrige, pregunta,
// objeta o cambia de producto en ese turno.
//
// Así que esto NO cambia cómo se leen las ciudades. Solo pone un filtro delante:
// si la frase es evidentemente OTRA cosa, no se adivina un municipio con ella.
//
// ⚠️ Y ES DELIBERADAMENTE ESTRECHO. Cada patrón describe una intención, no una
// palabra suelta, para no rechazar un destino de verdad. "Para Medellín, quiero el
// combo" tiene señal de cantidad Y una ciudad real: la ciudad gana, porque
// `ciudadesEn` la reconoce antes de llegar acá.
// ============================================================================
const RE_NO_ES_DESTINO = [
  // Corrige o señala el producto: es el caso exacto del bug.
  /\b(?:en\s+la\s+)?(?:publicaci[oó]n|publicidad|anuncio|foto|imagen|video)\b/i,
  /\bmuestra\b|\bsale[ns]?\b.*\bfoto\b/i,
  // Pregunta por una característica o el precio.
  /\b(?:garant[ií]a|bater[ií]a|alcance|bluetooth|sumergib|resistent|instala|empareja|compatib|especificacion|caracter[ií]stica)/i,
  /\b(?:cu[aá]nto|cu[aá]ntos|cu[aá]l|qu[eé]\s+tal|c[oó]mo\s+(?:funciona|se\s+instala|es))\b/i,
  // Habla de cantidad, no de lugar.
  /\b(?:mejor|solo|solamente|[uú]nicamente)\s+(?:uno|una|dos|1|2)\b/i,
  /\bel\s+combo\b|\blos\s+dos\b|\blas\s+dos\b/i,
  // Objeción de precio.
  /\b(?:muy\s+caro|est[aá]\s+caro|descuento|rebaja|m[aá]s\s+barato)\b/i,
];

/**
 * ¿El sentido principal de esta frase es algo distinto de decir un destino?
 *
 * Se usa como guarda ANTES de adivinar un municipio con texto libre. No decide
 * dónde despachar: solo evita que una frase que claramente habla de otra cosa se
 * convierta en una dirección de envío.
 */
function noEsUnDestino(texto) {
  const crudo = String(texto == null ? "" : texto);
  if (!crudo.trim()) return false;

  // ==========================================================================
  // 🔴 PRIMERO: SI EL TEXTO TRAE UNA SEÑAL DE LUGAR, NO SE DESCARTA NADA.
  //
  // Esto lo encontró la regresión de test-cotizacion.js, y era un daño real al
  // negocio que funciona: mi primera versión descartaba la frase entera si nombraba
  // un producto, así que
  //
  //     "quiero dos impermeables para Pitalito Huila"
  //
  // perdía Pitalito. O sea que por arreglar el V10 rompí la lectura de ciudad de
  // los impermeables, que es el flujo que paga las cuentas.
  //
  // 🔑 Nombrar un producto Y decir a dónde va no son cosas incompatibles: la gente
  // escribe las dos en el mismo mensaje todo el tiempo. Lo que hay que descartar es
  // la frase que habla SOLO de otra cosa. Si hay departamento, o una preposición de
  // lugar seguida de un nombre propio, hay destino y se lee.
  // ==========================================================================
  if (departamentoEn(crudo)) return false;
  if (hayPreposicionDeLugar(crudo)) {
    const tras = candidatoTrasPreposicion(crudo);
    if (tras && pareceNombrePropio(tras)) return false;
  }

  // 🔑 Nombrar un producto del catálogo, sin ninguna señal de lugar, es la señal
  // más fuerte de todas: quien escribe "son los intercomunicadores" está eligiendo
  // qué comprar, no diciendo a dónde vive.
  if (catalogo.productoEn(crudo)) return true;

  return RE_NO_ES_DESTINO.some((re) => re.test(crudo));
}

// ============================================================================
// 🔴 10-dic (revisión de ~3.000 chats): después de "¿para qué ciudad sería?",
// CUALQUIER respuesta se tomaba como municipio. "Pero vende casco", "Viene con el
// casco" y "Disculpa la molestia" se cotizaron como pueblos de banda E: "...$25.100
// de envío a Pero vende casco". Un municipio no lleva estas palabras; una frase sí.
// Solo aplica a la respuesta a la pregunta: un nombre reconocido entra por otro lado.
// ============================================================================
const MUNICIPIOS_CON_DEPTO_EN_EL_NOMBRE = [
  "santa fe de antioquia", "ciudad bolivar", "el carmen de bolivar", "san jacinto del cauca",
  "puerto boyaca", "manaure balcon del cesar", "san juan del cesar", "puerto santander",
  "puerto narino", "san jose del guaviare",
];
const PALABRAS_DE_FRASE = new Set(
  ("casco cascos vende venden vendes viene vienen trae traen tiene tienen tienes " +
    "quiero queria quisiera necesito pense pensaba crei era eran es son esta estan " +
    "gracias molestia disculpa disculpe perdon pena favor precio precios vale cuesta " +
    "cuanto foto fotos video talla color colores interesa gusta pero porque igual " +
    // 11-dic: "Negra" (el color de la franja) se tomó como ciudad: se parece a Neira.
    "negro negra blanco blanca rojo roja verde azul morado morada rosado rosada gris " +
    "amarillo amarilla naranja franja " +
    "porfa porfis plis cables bueno listo claro ok okay vale hola buenas buenos dias tardes noches entonces " +
    "garantia pago pagar envio enviar mandar manda mandame recoger llamar llame " +
    "audifonos intercomunicador intercomunicadores impermeable radios radio " +
    // 20-dic: "Sii", "Nequi" y "Tengo moto" (→ "Tengo Meta") se cotizaron como pueblos.
    "si sii siii no nequi daviplata bancolombia transferencia efectivo contraentrega " +
    "tengo moto carro manana hoy toca cancelar").split(" ")
);
// ¿Se parece a un municipio real? DIVIPOLA + tarifario, con tolerancia a typos
// ("abejoral", "sanbisente"). Lo que no se parece a ninguno (un barrio, una
// vereda, "Porfa", "Y los cables") no se toma como destino: se vuelve a preguntar.
let _municipiosConocidos = null;
function municipiosConocidos() {
  if (_municipiosConocidos) return _municipiosConocidos;
  const plano = (x) => sinTilde(x).replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ").trim();
  const set = new Set();
  const add = (x) => {
    const p = plano(x);
    if (!p) return;
    set.add(p.replace(/ /g, ""));
    set.add(p.replace(/^(el|la|los|las) /, "").replace(/ /g, ""));
  };
  // 11-dic: "Sincé" no se reconocía: en DIVIPOLA es "SAN LUIS DE SINCÉ". La gente
  // dice el nombre corto (Sincé, Mompox, Tumaco, Mariquita, Cúcuta): se agrega.
  const deptos = new Map();
  const conDepto = (nombre, depto) => {
    const k = plano(nombre).replace(/ /g, "");
    if (!deptos.has(k)) deptos.set(k, new Set());
    deptos.get(k).add(plano(depto));
  };
  try {
    for (const r of require("./divipola-municipios.json")) {
      add(r[1]);
      conDepto(r[1], r[2]);
      conDepto(plano(r[1]).replace(/^(el|la|los|las) /, ""), r[2]);
      // "PIENDAMO - TUNIA": cada parte por separado.
      if (/ - /.test(r[1])) for (const parte of r[1].split(" - ")) { add(parte); conDepto(parte, r[2]); }
      const corto = plano(r[1]).match(/^(?:san|santa) [a-z]+ de (.+)$/);
      if (corto && !DEPARTAMENTOS.includes(corto[1])) {
        add(corto[1]);
        conDepto(corto[1], r[2]);
      }
    }
  } catch (e) {}
  // 11-dic: nombres de uso común que no son el de la DIVIPOLA. "Calima Darién"
  // (DIVIPOLA: CALIMA, cabecera El Darién) no se reconocía y el bot preguntó la
  // ciudad tres veces seguidas.
  for (const [nombre, depto] of [["CALIMA DARIEN", "VALLE DEL CAUCA"], ["DARIEN", "VALLE DEL CAUCA"]]) {
    add(nombre);
    conDepto(nombre, depto);
  }
  for (const b of Object.values(fletes.BANDAS || {})) for (const c of b.ciudades || []) add(c);
  for (const c of Object.keys(fletes.ZONA_DIFICIL_ACCESO || {})) add(c);
  _municipiosConocidos = { set, lista: [...set], plano, deptos };
  return _municipiosConocidos;
}
function distancia(a, b) {
  if (Math.abs(a.length - b.length) > 3) return 9;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}
/**
 * 11-dic: ¿la ciudad del pedido NOMBRA un municipio real? Pedidos salieron como
 * LISTO con ciudad "Exacto", "Llegar", "No especificada", el nombre del cliente
 * ("Juan David") o solo el departamento ("Huila (Vereda …)"), y se frenaron
 * recién en el despacho. Estricto (sin typos): alguna ventana de 1 a 4 palabras
 * tiene que ser un municipio de la DIVIPOLA o del tarifario.
 */
function ciudadEsMunicipio(ciudad) {
  const { set, plano } = municipiosConocidos();
  const w = plano(ciudad).split(" ").filter(Boolean);
  for (let n = Math.min(4, w.length); n >= 1; n--)
    for (let i = 0; i + n <= w.length; i++) {
      const k = w.slice(i, i + n).join("");
      if (k.length >= 3 && set.has(k)) return true;
    }
  // Localidades de Bogotá ("Suba", "Bosa") y typos que el tarifario ya conoce
  // ("Medellim", "Suacha"). Un corregimiento suelto ("Doradal", "El Bordo") NO
  // pasa: para la guía hace falta su municipio.
  const r = resolverDestino(ciudad);
  return Boolean(r && (r.estado === "reconocida" || /^dificil/.test(r.estado)));
}

function pareceMunicipio(cand) {
  const { set, lista, plano } = municipiosConocidos();
  const p = plano(cand).replace(/^(el|la|los|las) /, "").replace(/ /g, "");
  if (!p || p.length < 3) return false;
  if (set.has(p)) return true;
  const tope = p.length <= 7 ? 1 : p.length <= 11 ? 2 : 3;
  return lista.some((m) => distancia(p, m) <= tope);
}

/**
 * ¿Existe ESTE municipio en ESTE departamento? (DIVIPOLA, sin typos).
 * 11-dic: "…Cl. 20 #1-105, La Unión nariño" dentro de los datos se ignoraba y se
 * cotizó con la ciudad anterior (Pasto). Con la pareja verificada es un destino.
 * "Jose Bello Sucre" sigue en duda: Bello no está en Sucre.
 */
/**
 * "Palestina" a secas, cuando el destino ya era "Palestina Huila": es el mismo
 * sitio y el departamento no se pierde (11-dic).
 */
function conservarDepartamento(x, establecido) {
  if (!x || !establecido) return x;
  const a = fletes.normalizar(x);
  const b = fletes.normalizar(establecido);
  if (!b.startsWith(a + " ")) return x;
  const resto = b.slice(a.length + 1).replace(/[()]/g, "").trim();
  return departamentoEn(resto) && municipioEnDepartamento(x, departamentoEn(resto)) ? establecido : x;
}

function municipiosHomonimos(municipio) {
  const { deptos, plano } = municipiosConocidos();
  const de = deptos.get(plano(municipio).replace(/^(el|la|los|las) /, "").replace(/ /g, ""));
  return Boolean(de && de.size > 1);
}

function municipioEnDepartamento(municipio, depto) {
  if (!municipio || !depto) return false;
  const { deptos, plano } = municipiosConocidos();
  const k = plano(municipio).replace(/^(el|la|los|las) /, "").replace(/ /g, "");
  const d = plano(depto);
  const de = deptos.get(k) || deptos.get(plano(municipio).replace(/ /g, ""));
  if (!de || !d) return false;
  return [...de].some((x) => x === d || x.startsWith(d + " ") || x.replace(/ /g, "") === d.replace(/ /g, ""));
}

/**
 * La respuesta a "¿para qué ciudad?" con el departamento mal escrito o con relleno:
 * "Since suque", "Municipio since suque" (11-dic: el bot preguntó 6 veces).
 * Se toma el municipio del principio si lo que sigue se parece a un departamento.
 */
function municipioConDeptoMalEscrito(texto) {
  const plano = sinTilde(texto).replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ").trim()
    .replace(/^(?:(?:el|mi)\s+)?(?:municipio|pueblo)\s+(?:de\s+)?/, "");
  const w = plano
    .replace(/^(?:(?:vivo|estoy|soy|queda|es)\s+)?(?:en|de|para)\s+/, "")
    .split(" ")
    .filter(Boolean);
  if (!w.length || w.length > 5) return null;
  // 11-dic: "Vivo en cundinamarca nemocón": el departamento ANTES del municipio.
  for (let k = 1; k <= 3 && k < w.length; k++) {
    const depto = DEPARTAMENTOS.find((d) => d.length >= 4 && distancia(w.slice(0, k).join(" "), d) <= 1);
    const cand = w.slice(k).join(" ");
    if (depto && !esFraseYNoLugar(cand) && pareceMunicipio(cand)) return { municipio: cand, depto: "" };
  }
  for (let k = w.length; k >= 1; k--) {
    const cand = w.slice(0, k).join(" ");
    if (esFraseYNoLugar(cand) || !pareceMunicipio(cand)) continue;
    const resto = w.slice(k).join(" ");
    if (!resto) return { municipio: cand, depto: "" };
    const depto = DEPARTAMENTOS.find((d) => d.length >= 4 && distancia(resto, d) <= 2);
    if (depto) return { municipio: cand, depto };
  }
  return null;
}

function esFraseYNoLugar(cand) {
  const palabras = sinTilde(String(cand || "")).toLowerCase().split(/[^a-zñ]+/).filter(Boolean);
  return palabras.some((p) => PALABRAS_DE_FRASE.has(p));
}

function municipioEn(texto) {
  const crudo = String(texto == null ? "" : texto);
  // ⛔ La guarda del bug del 29-sep. Ver `noEsUnDestino`.
  if (noEsUnDestino(crudo)) return null;
  const depto = departamentoEn(crudo);

  // 🔑 El departamento se quita ANTES de medir el largo de la frase. Si no,
  // "Campo de la Cruz Atlántico" son cinco palabras y se descartaba entero.
  let sinDepto = crudo;
  // 🔴 10-dic: "Puerto Boyacá" quedaba en "Puerto" porque "Boyacá" se tomaba como
  // el departamento y se recortaba. Estos municipios llevan el departamento en
  // su propio nombre (DIVIPOLA): si el texto los nombra, no se recorta.
  const plano = sinTilde(crudo).toLowerCase();
  const conDeptoEnElNombre = MUNICIPIOS_CON_DEPTO_EN_EL_NOMBRE.some((m) => plano.includes(m));
  if (depto && !conDeptoEnElNombre) {
    const i = sinTilde(crudo).lastIndexOf(depto);
    if (i > 0) sinDepto = crudo.slice(0, i).replace(/[\s,.;:]+$/, "");
  }

  const cand = ciudadPlausible(sinDepto) || candidatoTrasPreposicion(sinDepto);
  if (!cand) return null;

  const esAmbiguo = Boolean(fletes.departamentosPosibles(cand));
  // 11-dic: "ciudad bolivar Antioquia" quedaba en "ciudad bolivar", que es la
  // localidad de Bogotá (banda A, $13.100): se cobró $12.000 de menos. Si el
  // nombre es una localidad de Bogotá y el departamento es OTRO, se conserva.
  const localidadConOtroDepto =
    depto &&
    !/^(?:cundinamarca|bogota)/.test(sinTilde(depto).toLowerCase()) &&
    (fletes.LOCALIDADES_BOGOTA || []).includes(fletes.normalizar(cand));
  return {
    ciudad: (esAmbiguo || localidadConOtroDepto) && depto ? `${cand} ${depto}` : cand,
    municipio: cand,
    depto,
  };
}

/**
 * Un destino plausible en un texto donde NADIE preguntó la ciudad.
 * @returns {{ciudad:string, origen:string}|null}
 */
function destinoPlausibleEn(texto) {
  const crudo = String(texto == null ? "" : texto);
  const depto = departamentoEn(crudo);
  if (!depto && !hayPreposicionDeLugar(crudo)) return null;

  const leido = municipioEn(crudo);
  if (!leido) return null;

  // 🛡️ Sin departamento, se exige que esté escrito como nombre propio.
  //
  // 🔑 Esto es lo que separa "estoy en Pitalito" de "estoy en el trabajo" cuando la
  // palabra genérica todavía no está en el vocabulario: "el pueblo" y "la bodega de
  // mi jefe" quedan fuera sin tener que enumerarlos uno por uno.
  if (!depto && !pareceNombrePropio(leido.municipio)) return null;
  // 11-dic: "Daniela Córdoba" (nombre + apellido que es departamento) dio la
  // ciudad "Daniela" y el bot le dijo "oficina de Interrapidísimo en Daniela".
  if (depto && (esFraseYNoLugar(leido.municipio) || !pareceMunicipio(leido.municipio))) return null;

  return {
    ciudad: leido.ciudad,
    origen: depto ? "dijo ciudad y departamento" : "dijo de dónde es",
  };
}

/** ¿El último mensaje del bot le preguntó la ciudad al cliente? */
function botPidioCiudad(messages) {
  const delBot = (messages || []).filter((m) => m && m.role === "assistant");
  const ultimo = delBot[delBot.length - 1];
  return Boolean(ultimo && RE_BOT_PIDIO_CIUDAD.test(String(ultimo.content || "")));
}

// ============================================================================
// 🔴 UN APELLIDO NO ES UN DESTINO — caso 26-sep, 13:12
//
// LO QUE PASÓ. El cliente ya tenía su destino establecido en San Onofre, Sucre, y
// mandó en UN solo mensaje: **"José Bello, 3001234567, San Onofre, entrega en
// oficina"**. La cotización se pasó sola a **Bello** y el total bajó de $85.000 a
// $83.000. El pedido quedó con San Onofre y la cotización con Bello, así que
// `verificarPedido` lo frenó por `ciudad_distinta`.
//
// 🔎 EL MECANISMO, comprobado: `ciudadesEn` busca nombres del tarifario en CUALQUIER
// parte del mensaje, y ese resultado es la PRIMERA prioridad de `destinoDelHilo`,
// por encima del destino ya establecido. "Bello" está en el tarifario (banda D) y
// "San Onofre" NO, así que de ese mensaje salió una sola ciudad: el apellido.
//
//   ciudadesEn("José Bello, 3001234567, San Onofre, entrega en oficina") → ["Bello"]
//
// ⚠️ Esto NO viene de la entrega #168: se reprodujo igual en 2d382fc, antes de ella.
//
// 🔑 LA REGLA. Un nombre de ciudad que aparece dentro de un mensaje de DATOS solo
// cambia el destino si viene con una señal de destino —una preposición de lugar o
// una corrección explícita—. "Bello" sigue siendo una ciudad válida: "para Bello",
// "mejor a Bello" o "Bello" a secas cambian el destino como siempre.
//
// ⚠️ Y si no hay destino establecido NO se adivina: se sigue el camino y el bot
// pregunta la ciudad, en vez de sobrescribirla en silencio con un apellido.
// ============================================================================

// Un celular colombiano. Su presencia es la señal más clara de que el cliente está
// pasando sus DATOS y no diciendo a dónde despachar.
const RE_TRAE_CELULAR = /\b3\d{9}\b/;

// Palabras de los datos del pedido. Si el mensaje las trae, es la respuesta al
// "pásame nombre, dirección y celular", no un cambio de ciudad.
const RE_DATO_DEL_PEDIDO =
  /\b(talla|tallas|color|franja|c[eé]dula|direcci[oó]n|barrio|calle|carrera|cra|kr|manzana|apto|apartamento|oficina|sucursal|agencia|contraentrega|celular|tel[eé]fono|whatsapp|conjunto|conjuntos)\b/i;

// Lo que el bot pide cuando está recogiendo datos, no destino.
const RE_BOT_PIDIO_DATOS =
  /\b(nombre completo|tus datos|c[eé]dula|direcci[oó]n|celular|tel[eé]fono|qu[eé] talla|cu[aá]l talla|talla|color de la franja)\b/i;

/** ¿Este mensaje es el cliente pasando sus datos? */
function esMensajeDeDatos(texto, messages) {
  const crudo = String(texto == null ? "" : texto);
  if (RE_TRAE_CELULAR.test(crudo)) return true;
  if (RE_DATO_DEL_PEDIDO.test(crudo)) return true;
  // Si el bot pidió datos y NO la ciudad, lo que llega es la respuesta a eso.
  const delBot = (messages || []).filter((m) => m && m.role === "assistant");
  const ultimo = delBot[delBot.length - 1];
  const pidioDatos = Boolean(ultimo && RE_BOT_PIDIO_DATOS.test(String(ultimo.content || "")));
  return pidioDatos && !botPidioCiudad(messages);
}

// Lo que convierte la mención de una ciudad en un destino: una preposición de lugar
// justo antes, o una corrección explícita.
//
// ⚠️ Se mide sobre el texto SIN TILDES y mirando lo que hay inmediatamente antes del
// nombre. Y las preposiciones de una sola letra ("a") se piden con frontera de
// palabra, para que "Rosa Bello" o "Ana Bello" no la disparen desde el final del
// nombre de pila.
const RE_ANTES_ES_DESTINO =
  /(?:^|[\s,.;:])(?:para|hacia|hasta|a|al|en|de|desde|env[ií]\w*|mand\w*|despach\w*|mejor|cambi\w*|vez de|ya no|es)\s+(?:el\s+|la\s+|los\s+|las\s+|mi\s+)?$/;

// Un cambio de destino dicho como corrección. Es señal FUERTE: el cliente está
// hablando de a dónde va el paquete, no pasando un dato.
//
// ⚠️ El "a" del final lleva lookahead y no `\b`, y por dos razones distintas: el `\b`
// de JavaScript es ASCII y falla con acentos (ya rompió cuatro patrones acá), y sin
// el corte "envía ala oficina" —tal cual lo escribió el cliente, con el typo— se
// leía como "envía a" y pasaba por corrección de destino.
const RE_CORRIGE_DESTINO =
  /\b(mejor|en vez de|en lugar de|ya no|cambi\w*|corrij\w*|es para)\b|\b(env[ií]\w*|mand\w*|despach\w*)\s+a(?![a-záéíóúñ])/i;

// ============================================================================
// 🔴 EL DEPARTAMENTO SUELTO LEGITIMABA UN APELLIDO — caso real de José
//
// LO QUE SE ESCAPÓ. Mi prueba del PR #170 usó "José Bello, 3001234567, San Onofre,
// entrega en oficina" y pasaba. La frase REAL era:
//
//   "Jose bello San onofre Sucre 3001234567 Melo envía ala oficina"
//
// y seguía dando `ciudad: "bello"`. Al escribir la prueba sin "Sucre" le quité al
// caso justo la condición que lo hacía fallar: la prueba quedó verde sobre un
// mensaje que ya no era el del cliente.
//
// 🔎 EL MECANISMO: `senalDeDestinoPara` preguntaba `departamentoEn(texto)` sobre el
// mensaje COMPLETO, sin atarlo al municipio candidato. "Sucre" —que es el
// departamento de San Onofre— aparecía en el mensaje, así que la función respondía
// "sí, acá se está hablando de un lugar"… y esa señal se le aplicaba a "bello", que
// era el apellido. Un departamento a diez palabras de distancia legitimaba el
// apellido.
//
// 🔑 LA REGLA: el departamento tiene que estar PEGADO al municipio, antes o después,
// con solo separadores en medio. Así los tres se distinguen dentro del mismo
// mensaje: "bello" es el apellido, "San onofre" el municipio y "Sucre" SU
// departamento, no el de Bello.
//
// ⚠️ Lo que esto NO comprueba: que el municipio exista de verdad en ese
// departamento. Para eso haría falta la tabla de los 1.100 municipios con su
// departamento, que el proyecto no tiene. La adyacencia es la señal disponible, y
// alcanza para separar el apellido del destino.
// ============================================================================

// Los departamentos como alternativa de patrón, los largos primero para que
// "valle del cauca" no se resuelva en "valle".
const FUENTE_DEPTOS = [...DEPARTAMENTOS]
  .sort((a, b) => b.length - a.length)
  .map((d) => d.replace(/ /g, "\\s+"))
  .join("|");

// Un departamento justo DESPUÉS del municipio: "Bello Antioquia", "Bello, Antioquia".
const RE_DEPTO_DESPUES = new RegExp(
  `^[\\s,.;:-]*(?:departamento\\s+de\\s+|dpto\\.?\\s*|depto\\.?\\s*)?(?:${FUENTE_DEPTOS})(?![a-z])`
);
// Un departamento justo ANTES: "Antioquia, Bello".
const RE_DEPTO_ANTES = new RegExp(`(?:^|[\\s,.;:-])(?:${FUENTE_DEPTOS})[\\s,.;:-]*$`);

/**
 * ¿El texto nombra ESTA ciudad?
 *
 * ⚠️ Con corte de palabra, y sin `\b` por lo de siempre (es ASCII y falla con
 * acentos). Sin el corte, "buena calidad" contendría "cali".
 */
function mencionaLaCiudad(texto, ciudad) {
  const objetivo = sinTilde(ciudad).trim();
  if (!objetivo) return false;
  const patron = objetivo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
  return new RegExp(`(?:^|[^a-z])${patron}(?![a-z])`).test(sinTilde(texto));
}

/** ¿Hay un departamento pegado a ESTE municipio? Se mide sobre el texto sin tildes. */
function departamentoPegadoA(plano, objetivo) {
  let desde = 0;
  for (;;) {
    const i = plano.indexOf(objetivo, desde);
    if (i < 0) return false;
    if (RE_DEPTO_DESPUES.test(plano.slice(i + objetivo.length))) return true;
    if (RE_DEPTO_ANTES.test(plano.slice(0, i))) return true;
    desde = i + 1;
  }
}

/** ¿La ciudad está nombrada COMO DESTINO en este texto? */
function senalDeDestinoPara(texto, ciudad) {
  const plano = sinTilde(texto);
  const objetivo = sinTilde(ciudad);
  if (!plano || !objetivo) return false;

  // El mensaje es solo la ciudad (con saludo o puntuación alrededor): es un destino.
  const pelado = plano.replace(RE_SALUDO, " ").replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
  if (pelado === objetivo) return true;

  // El mensaje es solo la ciudad y su departamento: "Bello Antioquia",
  // "Bello, Antioquia". Ahí no hay nada que interpretar, es un destino.
  //
  // ⚠️ Y esto es lo único que se acepta del departamento como señal FUERTE. Que el
  // departamento esté pegado al municipio NO alcanza cuando viene en medio de un
  // mensaje de datos: "Jose Bello Sucre 3001234567 oficina" tiene "Sucre" pegado a
  // "Bello" y sigue siendo un apellido con el departamento de OTRA ciudad.
  //
  // No se puede comprobar que el municipio exista en ese departamento: haría falta
  // la tabla de los 1.100 municipios con su departamento, que el proyecto no tiene.
  // Así que cuando la lectura queda en duda, `destinoDelHilo` pregunta.
  const sinDeptos = pelado
    .replace(new RegExp(`(?:^|\\s)(?:${FUENTE_DEPTOS})(?![a-z])`, "g"), " ")
    .replace(/\s+/g, " ")
    .trim();
  if (sinDeptos === objetivo && departamentoPegadoA(plano, objetivo)) return true;

  // Y si no, lo que hay justo antes del nombre.
  let desde = 0;
  for (;;) {
    const i = plano.indexOf(objetivo, desde);
    if (i < 0) return false;
    if (RE_ANTES_ES_DESTINO.test(plano.slice(0, i))) return true;
    desde = i + 1;
  }
}

/**
 * 🧭 DE DÓNDE SALE LA CIUDAD PARA COTIZAR — el camino real, en un solo lugar.
 *
 * Esto vivía dentro de agent.js, donde no se podía probar sin levantar el bot.
 * Se movió acá para que las pruebas recorran exactamente lo que usa
 * generateReply(), y no una versión de laboratorio con la ciudad ya escrita bien.
 *
 * Prioridad, y cada paso tiene su razón:
 *   1. lo nombrado EN ESTE TURNO manda: si cambió de ciudad, la oferta cambia
 *   2. si el bot acababa de preguntar la ciudad, la respuesta ES la ciudad
 *      (acá entran los municipios que no están en el tarifario)
 *   3. la de la cotización vigente
 *   4. hacia atrás, lo último reconocible que dijo el cliente
 *
 * @returns {{ciudad:string, varias:string[], origen:string}}
 */
// 11-dic: el bot preguntó "¿Mosquera, Cundinamarca o Mosquera, Nariño?", el
// cliente contestó "Cundinamarca" y se cotizó como si la ciudad fuera
// "Cundinamarca" (banda E, $25.100) en vez de Mosquera (banda A, $13.100).
// Si el mensaje es SOLO un departamento, se busca el municipio homónimo que el
// cliente dijo antes y que existe en ese departamento.
function municipioDelDepartamentoSuelto(messages, userText) {
  const depto = departamentoEn(userText);
  if (!depto) return "";
  const resto = sinTilde(userText)
    .replace(new RegExp(`\\b${depto.replace(/ /g, "\\s+")}\\b`), " ")
    .replace(/\b(?:es|el|la|de|del|en|para|si|sí|seria|sería|por favor|porfa)\b/g, " ")
    .replace(/[^a-z]+/g, "");
  if (resto) return "";
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (!m || m.role !== "user") continue;
    const texto = String(m.content || "");
    if (sinTilde(texto).trim() === sinTilde(String(userText)).trim()) continue;
    const cands = [ciudadPlausible(texto), ...ciudadesEn(texto)].filter(Boolean);
    for (const cand of cands) {
      const deptos = fletes.departamentosPosibles(cand) || [];
      const d = deptos.find((x) => sinTilde(x) === depto);
      if (d) return `${cand} ${d}`;
    }
  }
  return "";
}

// ============================================================================
// 🛟 RESCATE DEL MUNICIPIO — 20-dic (revisión de ~2.900 chats)
//
// Después de "¿para qué ciudad sería?" el cliente contestaba "Para pereria",
// "Hablo desde se gavia antioquia", "Rio negro Antioquia", "Buga Valle",
// "Buritica interrapidisimo" o un corregimiento ("CHICORAL TOLIMA"), y el bot
// le volvía a preguntar la ciudad, a veces tres veces. Es la última red: busca
// un municipio REAL de la DIVIPOLA (exacto, o con 1-2 letras de diferencia y la
// misma inicial) y, si el cliente dijo el departamento, solo dentro de él.
// Si queda más de un municipio posible, no adivina: devuelve "".
// ============================================================================
const CORREGIMIENTOS = {
  CHICORAL: "Espinal", BRUSELAS: "Pitalito", MINGUEO: "Dibulla", "LA CRUZADA": "Remedios",
  PAYANDE: "San Luis Tolima", "LA HORMIGA": "Valle del Guamuez", HORMIGA: "Valle del Guamuez",
  PIEDRANCHA: "Mallama", "EL PORVENIR": "",
};
const ALIAS_DE_MUNICIPIO = { BUGA: "GUADALAJARA DE BUGA", "SAN VICENTE ANTIOQUIA": "SAN VICENTE FERRER" };
let _divipolaPorClave = null;
function divipolaPorClave() {
  if (_divipolaPorClave) return _divipolaPorClave;
  _divipolaPorClave = new Map();
  let filas = [];
  try { filas = require("./divipola-municipios.json"); } catch (e) {}
  for (const [, mun, depto] of filas) {
    const nombre = fletes.normalizar(mun);
    const clave = nombre.replace(/ /g, "");
    if (!_divipolaPorClave.has(clave)) _divipolaPorClave.set(clave, []);
    _divipolaPorClave.get(clave).push({ nombre, depto: fletes.normalizar(depto) });
  }
  return _divipolaPorClave;
}
// "PERERIA" / "PEREIRA": dos letras vecinas cambiadas de lugar cuentan como una.
function transpuesta(a, b) {
  if (a.length !== b.length || a.length < 6) return false;
  const d = [];
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d.push(i);
  return d.length === 2 && d[1] === d[0] + 1 && a[d[0]] === b[d[1]] && a[d[1]] === b[d[0]];
}
const titulo = (x) => x.toLowerCase().replace(/(^|\s)\S/g, (l) => l.toUpperCase());
function rescatarMunicipio(texto) {
  const prep = prepararTextoDeCiudad(texto);
  const norm = fletes.normalizar(prep);
  const pal = norm.split(" ").filter(Boolean);
  if (!pal.length || pal.length > 16) return "";
  for (const [corr, mun] of Object.entries(CORREGIMIENTOS)) {
    if (mun && ` ${norm} `.includes(` ${corr} `)) return mun;
  }
  const depto = departamentoEn(prep).toUpperCase();
  const frase = (w) => PALABRAS_DE_FRASE.has(w.toLowerCase());
  const mapa = divipolaPorClave();
  const ventanas = [];
  const dijoMunicipio = /\bMUNICIPIO\b/.test(norm);
  const conSenalDeLugar = /\b(PARA|PA|EN|DESDE|MUNICIPIO|CIUDAD|SIUDAD|PUEBLO|VIVO|SOY|LLAMA|QUEDA|UBICADO|UBICADA|ESTOY|HABLO|ENVIO|ENVIAR|DESPACHO)\b/.test(norm) || !!depto;
  for (const n of [5, 4, 3, 2, 1]) {
    for (let i = 0; i + n <= pal.length; i++) {
      const v = pal.slice(i, i + n);
      // Una palabra común sola no es un pueblo ("Negra" ≈ Neira); dentro de un
      // nombre compuesto sí puede ir ("Rio Negro", "Salado Blanco").
      if (n === 1 && frase(v[0])) continue;
      if (n === 1 && pal.length > 3 && !conSenalDeLugar) continue;
      if (RELLENO_DE_DESTINO.has(v[0]) && v[0] !== "LA" && v[0] !== "EL") continue;
      const texto = v.join(" ");
      if (DEPARTAMENTOS.includes(texto.toLowerCase()) && !dijoMunicipio) continue;
      ventanas.push(ALIAS_DE_MUNICIPIO[`${texto} ${depto}`.trim()] || ALIAS_DE_MUNICIPIO[texto] || texto);
    }
  }
  const delDepto = (hits) => (depto ? hits.filter((h) => h.depto.includes(depto.replace(/^VALLE$/, "VALLE DEL CAUCA"))) : hits);
  const buscar = (exacto) => {
    for (const v of ventanas) {
      const clave = v.replace(/ /g, "");
      if (clave.length < 4) continue;
      let hits = [];
      if (exacto) {
        hits = mapa.get(clave) || [];
        // "Parsmedellin", "Abello": la preposición pegada al nombre.
        if (!hits.length) {
          for (let k = 1; k <= 4 && !hits.length; k++) {
            const resto = clave.slice(k);
            if (resto.length >= 6 && mapa.has(resto)) hits = mapa.get(resto);
          }
        }
      } else {
        if (clave.length < 6) continue;
        const tope = clave.length >= 9 ? 2 : 1;
        for (const [k, lista] of mapa) {
          if (k[0] !== clave[0] || Math.abs(k.length - clave.length) > tope) continue;
          if (distancia(clave, k) <= tope || transpuesta(clave, k)) hits = hits.concat(lista);
        }
      }
      // "municipio de Caldas": el departamento nombrado ES el municipio, no filtra.
      const filtra = depto && v !== depto;
      if (filtra) hits = delDepto(hits);
      const nombres = [...new Set(hits.map((h) => h.nombre))];
      if (nombres.length === 1) {
        const mismos = mapa.get(nombres[0].replace(/ /g, "")) || [];
        const d = filtra && mismos.length > 1 ? hits[0].depto : "";
        return titulo(d ? `${nombres[0]} ${d}` : nombres[0]);
      }
      if (nombres.length > 1) return "";
    }
    return "";
  };
  // "¿cuánto dura la batería?" ≈ "Labateca": una pregunta sin señal de lugar no
  // se lee con tolerancia a errores de escritura.
  const pregunta = /\?|^(?:CUANTO|CUANTA|QUE|COMO|DONDE|CUAL|TIENE|SIRVE|PUEDO|SE PUEDE|VIENE|TRAE|INCLUYE)\b/.test(
    fletes.normalizar(String(texto || "")) + (String(texto || "").includes("?") ? "?" : "")
  );
  return buscar(true) || (pregunta && !conSenalDeLugar ? "" : buscar(false));
}

function destinoDelHilo(conv, userText) {
  const messages = (conv && conv.messages) || [];
  const establecido = (conv && conv.cotizacion && conv.cotizacion.ciudad) || "";
  {
    const conDepto = municipioDelDepartamentoSuelto(messages, userText);
    if (conDepto) return { ciudad: conDepto, varias: [], origen: "departamento_para_el_homonimo" };
  }
  // 11-dic: "ciudad bolivar Antioquia" se leía como la localidad de Bogotá. Una
  // localidad de Bogotá dicha con OTRO departamento es ese municipio, no Bogotá.
  const deptoDelTurno = departamentoEn(userText || "");
  const conDeptoDelTurno = (x) => `${x} ${deptoDelTurno.replace(/\b\w/g, (l) => l.toUpperCase())}`;
  const enEsteTurno = ciudadesEn(userText || "").map((x) => {
    if (!deptoDelTurno || sinTilde(x).toLowerCase().includes(deptoDelTurno)) return x; // "Ciudad Bolívar" no es el depto Bolívar
    if (
      !/^(?:cundinamarca|bogota)/.test(deptoDelTurno) &&
      (fletes.LOCALIDADES_BOGOTA || []).includes(fletes.normalizar(x))
    ) {
      return conDeptoDelTurno(x);
    }
    // 11-dic: "En palestina Huila" quedó en "palestina" y después hubo que
    // preguntarle "¿Huila o Caldas?". Un homónimo dicho con su departamento lo conserva.
    if (municipiosHomonimos(x) && municipioEnDepartamento(x, deptoDelTurno)) return conDeptoDelTurno(x);
    return x;
  }).map((x) => conservarDepartamento(x, establecido));

  // ==========================================================================
  // 🔴 EL NOMBRE DEL CLIENTE NO PUEDE CONTAMINAR EL MUNICIPIO
  //
  // Casos Lenin y Henrry (27-sep). El bot preguntó la ciudad, y el cliente contestó
  // con TODO junto:
  //
  //   "Lenin Gómez Martínez Turbana Bolivar"  → municipioEn → "Lenin Gómez Martínez Turbana"
  //   "Henrry Mendoza San pelayo Córdoba …"   → municipioEn → "Henrry Mendoza San pelayo"
  //
  // 🔎 CAUSA: `ciudadPlausible` admite hasta 4 palabras y no tiene forma de saber
  // que las primeras son un nombre de persona. Al quitar el departamento quedaban
  // exactamente 4 y las aceptaba enteras. Después el pedido decía "Turbana" y la
  // cotización "Lenin Gómez Martínez Turbana" → ciudad_distinta.
  //
  // 🔑 LA EVIDENCIA QUE SÍ SIRVE: los dos habían dado su ciudad ANTES. Si el
  // cliente vuelve a escribirla dentro del mensaje de datos, ese destino ya estaba
  // establecido y no hay nada que decidir. La regla de #171 ya hacía esto, pero solo
  // cuando la ciudad estaba en el tarifario —y Turbana, San Pelayo y compañía no
  // están—, así que nunca llegaba a correr.
  //
  // ⚠️ Solo aplica en mensajes de DATOS y sin marca de corrección: un cambio real de
  // ciudad sigue cambiando el destino.
  // ==========================================================================
  // ⚠️ Con la MISMA guarda que la regla de #171: si el mensaje nombra OTRA ciudad
  // como destino, acá no se decide nada. Sin esto, "para Palmira, no Cali" se
  // quedaba con Cali en vez de preguntar — lo comprobé rompiendo esa prueba.
  const otraNombradaComoDestino = enEsteTurno.some(
    (x) => fletes.normalizar(x) !== fletes.normalizar(establecido) && senalDeDestinoPara(userText, x)
  );
  if (
    establecido &&
    !otraNombradaComoDestino &&
    mencionaLaCiudad(userText, establecido) &&
    esMensajeDeDatos(userText, messages) &&
    !RE_CORRIGE_DESTINO.test(String(userText || ""))
  ) {
    return { ciudad: establecido, varias: [], origen: "el_cliente_repitio_su_destino" };
  }

  if (enEsteTurno.length) {
    // ======================================================================
    // 🔑 SEGUNDA RED: EL CLIENTE REPITIÓ SU PROPIO DESTINO
    //
    // En el caso real de José el mensaje decía "San onofre" —su destino— y también
    // "bello", su apellido. Si el cliente vuelve a escribir la ciudad que ya tenía
    // y NO nombra otra COMO destino, no hay nada que decidir: su destino es el que
    // él mismo acaba de repetir.
    //
    // ⚠️ Se exige que ninguna OTRA ciudad del mensaje venga como destino, para que
    // "para Palmira, no Cali" siga preguntando en vez de quedarse con Cali.
    // ======================================================================
    const otraComoDestino = enEsteTurno.some(
      (c) =>
        fletes.normalizar(c) !== fletes.normalizar(establecido) && senalDeDestinoPara(userText, c)
    );
    if (
      establecido &&
      mencionaLaCiudad(userText, establecido) &&
      !otraComoDestino &&
      !RE_CORRIGE_DESTINO.test(String(userText || ""))
    ) {
      return { ciudad: establecido, varias: [], origen: "el_cliente_repitio_su_destino" };
    }

    // 🔑 ¿Está diciendo a dónde despachar, o pasando sus datos?
    const comoDestino =
      botPidioCiudad(messages) || enEsteTurno.some((c) => senalDeDestinoPara(userText, c));

    const pidieronDatos = esMensajeDeDatos(userText, messages);

    // 🔑 11-dic: "Interrapidísimo, barrio…, Cl. 20 #1-105, La Unión nariño". El
    // municipio con SU departamento (verificado en DIVIPOLA) dentro de los datos es
    // el destino, aunque antes se hubiera cotizado otra ciudad.
    const baseDelTurno =
      enEsteTurno.length === 1 && deptoDelTurno
        ? sinTilde(enEsteTurno[0]).replace(new RegExp(`\\s+${deptoDelTurno}$`), "").trim()
        : "";
    const verificada =
      baseDelTurno &&
      fletes.normalizar(enEsteTurno[0]) !== fletes.normalizar(establecido) &&
      municipioEnDepartamento(baseDelTurno, deptoDelTurno) &&
      departamentoPegadoA(sinTilde(userText), baseDelTurno);
    if (pidieronDatos && !comoDestino && verificada) {
      return { ciudad: enEsteTurno[0], varias: [], origen: "municipio_y_departamento_en_los_datos" };
    }

    if (pidieronDatos && !comoDestino) {
      // ====================================================================
      // 🤔 PARECE UN LUGAR, PERO NO SE PUEDE AFIRMAR: SE PREGUNTA.
      //
      // "Jose Bello Sucre 3001234567 oficina": el departamento está pegado al
      // nombre del tarifario, así que podría ser un destino… o ser el apellido
      // más el departamento de la ciudad que ya tenía. No se puede distinguir sin
      // la tabla de municipios por departamento.
      //
      // 🔑 Se pregunta, que es lo único honesto. Lo que NO se hace es tomar Bello
      // en silencio y cobrarle $2.000 menos sobre una ciudad a la que no va.
      // ====================================================================
      const otraQueParece = enEsteTurno.find(
        (c) =>
          fletes.normalizar(c) !== fletes.normalizar(establecido) &&
          departamentoPegadoA(sinTilde(userText), sinTilde(c))
      );
      if (establecido && otraQueParece && !RE_CORRIGE_DESTINO.test(String(userText || ""))) {
        return {
          ciudad: "",
          varias: [establecido, otraQueParece],
          origen: "duda_entre_el_dato_y_el_destino",
        };
      }

      // Es un apellido, un barrio o una transportadora dentro de los datos.
      if (establecido) {
        return { ciudad: establecido, varias: [], origen: "se_conserva_el_destino" };
      }
      // Sin destino previo no se adivina con un apellido: se sigue el camino y el
      // bot termina preguntando la ciudad.
    } else if (
      // ====================================================================
      // 🤔 LA DUDA DE VERDAD: el bot pidió el NOMBRE y llegó "Bello" a secas.
      //
      // Puede ser su apellido o puede ser que cambió de ciudad, y las dos
      // lecturas son razonables. Elegir una en silencio es lo que rompió el caso
      // de José: se cambia el destino y el total sin avisarle a nadie.
      //
      // 🔑 Se PREGUNTA. Devolver la ciudad vacía deja el recorrido en
      // `sin_destino`, que desde la entrega anterior pregunta la ciudad en vez de
      // escalar — y NO sobrescribe la cotización guardada, porque `calcular`
      // devuelve ok:false y `guardarCotizacion` no se llama.
      // ====================================================================
      pidieronDatos &&
      establecido &&
      enEsteTurno.length === 1 &&
      fletes.normalizar(enEsteTurno[0]) !== fletes.normalizar(establecido) &&
      !botPidioCiudad(messages) &&
      !RE_CORRIGE_DESTINO.test(String(userText || "")) &&
      !departamentoEn(userText)
    ) {
      return {
        ciudad: "",
        varias: [establecido, enEsteTurno[0]],
        origen: "duda_entre_el_dato_y_el_destino",
      };
    } else if (enEsteTurno.length > 1) {
      return { ciudad: "", varias: enEsteTurno, origen: "varios_en_el_turno" };
    } else {
      return { ciudad: enEsteTurno[0], varias: [], origen: "este_turno" };
    }
  }

  // 🔑 El paso que faltaba. Ojo: `messages` ya puede traer el mensaje de este
  // turno, así que se mira el último del BOT, que siempre es anterior.
  if (botPidioCiudad(messages)) {
    // 🔑 Con el departamento RECORTADO. "San Onofre, Sucre" se guardaba como
    // "San Onofre Sucre" y después todo pedido que dijera "San Onofre" quedaba
    // frenado por ciudad_distinta.
    const leido = municipioEn(userText);
    if (leido && !esFraseYNoLugar(leido.municipio) && pareceMunicipio(leido.municipio)) {
      return { ciudad: leido.ciudad, varias: [], origen: "respuesta_a_la_pregunta" };
    }
    const malEscrito = municipioConDeptoMalEscrito(userText);
    if (malEscrito && !esFraseYNoLugar(userText)) {
      const ciudad = malEscrito.depto ? `${malEscrito.municipio} ${malEscrito.depto}` : malEscrito.municipio;
      return { ciudad: ciudad.replace(/\b\w/g, (l) => l.toUpperCase()), varias: [], origen: "respuesta_a_la_pregunta" };
    }
    const rescatado = rescatarMunicipio(userText);
    if (rescatado) return { ciudad: rescatado, varias: [], origen: "respuesta_a_la_pregunta · rescatada" };
  }

  // El cliente dice su municipio sin que nadie le haya preguntado.
  {
    const rec = destinoPlausibleEn(userText);
    if (rec) {
      // 🛡️ RED GENERAL, para la transportadora que no esté en el vocabulario.
      //
      // `destinoPlausibleEn` acepta con una señal DÉBIL: preposición de lugar más
      // un nombre propio. Eso alcanza cuando no hay destino, pero no para pisar uno
      // ya establecido en medio de un mensaje de datos —así se colaron
      // "Interrapidísimo" y compañía—. Para cambiar un destino establecido hace
      // falta una señal fuerte: el departamento, o decirlo como corrección.
      const senalDebil =
        establecido &&
        esMensajeDeDatos(userText, messages) &&
        !departamentoEn(userText) &&
        !RE_CORRIGE_DESTINO.test(String(userText || ""));
      if (!senalDebil) return { ciudad: rec.ciudad, varias: [], origen: rec.origen };
    }
  }

  const guardada = (conv && conv.cotizacion && conv.cotizacion.ciudad) || "";
  if (guardada) return { ciudad: guardada, varias: [], origen: "cotizacion_guardada" };

  // ==========================================================================
  // 🔴 RECUPERAR EL DESTINO DE LOS MENSAJES ANTERIORES
  //
  // Reproducido: con el historial de Padrino —el bot pregunta la ciudad, el cliente
  // contesta "Hola buenos días, Pitalito Huila", el bot responde con esperas, el
  // cliente dice "Gracias"— y SIN cotización guardada, el turno "Cuánto es el
  // precio" seguía devolviendo `no_hay`. Esta búsqueda solo miraba `ciudadesEn`, que
  // reconoce el tarifario, y Pitalito no está en el tarifario.
  //
  // ⚠️ Se recorre del mensaje MÁS NUEVO al más viejo, así una corrección posterior
  // le gana a lo que dijo antes. Y si un mensaje nombra varias ciudades, no se elige
  // ninguna: se pregunta.
  // ==========================================================================
  // ⚠️ Se recorre sobre `messages` y no sobre los mensajes del cliente filtrados,
  // porque hace falta saber QUÉ le había dicho el bot justo antes de cada uno.
  const guardadaDelHilo = (conv && conv.cotizacion && conv.cotizacion.ciudad) || "";
  for (let i = messages.length - 1; i >= 0; i--) {
    if (!messages[i] || messages[i].role !== "user") continue;
    const texto = String(messages[i].content || "");

    const deptoDelMensaje = departamentoEn(texto);
    const enTarifario = ciudadesEn(texto).map((x) =>
      deptoDelMensaje &&
      !sinTilde(x).includes(deptoDelMensaje) &&
      municipiosHomonimos(x) &&
      municipioEnDepartamento(x, deptoDelMensaje)
        ? `${x} ${deptoDelMensaje.replace(/\b\w/g, (l) => l.toUpperCase())}`
        : conservarDepartamento(x, guardadaDelHilo)
    );
    if (enTarifario.length > 1) {
      return { ciudad: "", varias: enTarifario, origen: "varios_en_el_historial" };
    }
    if (enTarifario.length === 1) {
      return { ciudad: enTarifario[0], varias: [], origen: "historial" };
    }

    const rec = destinoPlausibleEn(texto);
    if (rec) return { ciudad: rec.ciudad, varias: [], origen: `historial · ${rec.origen}` };

    // 🔑 Si el bot le había preguntado la ciudad JUSTO ANTES de este mensaje, la
    // respuesta corta ES la ciudad, aunque venga en minúscula y sin departamento.
    // Sin esto, el cliente que contestó "pitalito" a la pregunta del bot seguía
    // perdiendo su destino dos mensajes más tarde.
    if (botPidioCiudad(messages.slice(0, i))) {
      const leido = municipioEn(texto);
      if (leido && !esFraseYNoLugar(leido.municipio) && pareceMunicipio(leido.municipio)) {
        return { ciudad: leido.ciudad, varias: [], origen: "historial · respondio_la_pregunta" };
      }
      const malEscrito = municipioConDeptoMalEscrito(texto);
      if (malEscrito && !esFraseYNoLugar(texto)) {
        const ciudad = malEscrito.depto ? `${malEscrito.municipio} ${malEscrito.depto}` : malEscrito.municipio;
        return { ciudad: ciudad.replace(/\b\w/g, (l) => l.toUpperCase()), varias: [], origen: "historial · respondio_la_pregunta" };
      }
      const rescatado = rescatarMunicipio(texto);
      if (rescatado) return { ciudad: rescatado, varias: [], origen: "historial · respondio_la_pregunta · rescatada" };
    }
  }
  return { ciudad: "", varias: [], origen: "no_hay" };
}

/**
 * 🔢 LA CANTIDAD, LEÍDA DE TODO EL HILO Y NO DE UNA VENTANA DE DOS MENSAJES.
 *
 * Se recorre del mensaje más nuevo al más viejo y gana la ÚLTIMA vez que el
 * cliente dijo una cantidad explícitamente. Así "quiero dos" sobrevive a la
 * ciudad, la talla y la dirección, y "mejor uno solo" la corrige de inmediato.
 *
 * @returns {{uds:number, escalar:boolean, explicita:boolean, heredada:boolean, motivo?:string}}
 */
function cantidadDelHilo(conv, userText, previa) {
  const enEsteTurno = resolverCantidad(userText || "");
  if (enEsteTurno.explicita) return enEsteTurno;

  const delCliente = ((conv && conv.messages) || []).filter((m) => m && m.role === "user");
  for (let i = delCliente.length - 1; i >= 0; i--) {
    const r = resolverCantidad(String(delCliente[i].content || ""));
    if (r.explicita) return { ...r, explicita: false, heredada: true };
  }
  return resolverCantidad("", previa);
}

// ============================================================================
// 🔴 PARA OFRECER EL COMBO HAY QUE SEGUIR SABIENDO CUÁNTO VALE
//
// Esto es lo que faltaba para que el rescate de Jorge pudiera existir. Cuando el
// cliente retrocede de dos a una, `cantidadDelHilo` pasa a 1 unidad — correcto — y
// con eso la cotización PIERDE el rescate del combo, que solo existe con uds === 2.
//
// O sea: justo en el turno donde hay que ofrecer los dos a precio de rescate, el
// código ya no tiene ese número. Por eso el rescate no se ofrecía nunca, ni siquiera
// cuando la objeción se detectaba.
//
// 🔑 `comboDeRescate` conserva el total de DOS al precio autorizado de la banda,
// aunque la cotización vigente sea de una. No cambia el precio de la venta actual:
// es el número que el bot puede ofrecer una vez.
// ============================================================================

/** El combo de 2 al precio de rescate para esta ciudad, o null. */
function comboDeRescateDe(ciudad) {
  const q = fletes.cotizar(ciudad, 2);
  if (!q || !q.rescate || !Number.isFinite(Number(q.rescate))) return null;
  return { uds: 2, total: Number(q.total), rescate: Number(q.rescate) };
}

/**
 * ¿Ya se le ofreció este monto de rescate en el hilo?
 *
 * 🔑 El dueño lo pidió explícito: UNA sola vez. Si el bot ya dijo el número, no se
 * vuelve a autorizar — no se regatea en bucle.
 */
function yaSeOfrecioElRescate(messages, monto) {
  const n = Number(monto);
  if (!Number.isFinite(n) || n <= 0) return false;
  const conPunto = n.toLocaleString("es-CO");
  const sinPunto = String(n);
  return (messages || []).some(
    (m) =>
      m &&
      m.role === "assistant" &&
      (String(m.content || "").includes(conPunto) || String(m.content || "").includes(sinPunto))
  );
}

// ============================================================================
// 🎧 COTIZAR UN PRODUCTO DE PRECIO FIJO + ENVÍO
//
// Sirve para el intercomunicador V10 2X y para cualquier producto futuro que se
// cobre así: un precio de tabla por cantidad, más el envío del destino.
//
// A diferencia del impermeable, acá el producto y el envío NUNCA están fusionados:
// se sabe exactamente cuánto es cada cosa. Eso es justo lo que el dueño pidió
// poder distinguir — "nunca comunicar $99.900 como total final si todavía falta
// sumar un envío".
// ============================================================================
function cotizarPorProductoMasEnvio({ producto, destino, uds, texto }) {
  const base = {
    productoId: producto.id,
    productoNombre: producto.nombre,
    destino,
    ciudad: destino.ciudad,
  };

  // ⛔ ZONA DE DIFÍCIL ACCESO: NO SE COTIZA SOLO.
  //
  // En esos destinos el tarifario guarda un TOTAL confirmado a mano por el dueño
  // (Tadó $93.000, El Charco $115.500), no un envío. Ese total lleva el precio del
  // impermeable adentro, así que no hay forma de despejar el envío para sumárselo
  // a otro producto. Restarlo sería inventar una tarifa, y el 22-sep un envío
  // inventado costó una venta de $158.000. Se escala y lo cotiza una persona.
  if (destino.estado === "dificil_con_tarifa" || destino.estado === "dificil_sin_tarifa") {
    return {
      ...base,
      ok: false,
      motivo: "producto_en_zona_dificil",
      uds,
      detalle:
        `${destino.ciudad} es zona de difícil acceso y el envío del ${producto.nombreCorto} ahí ` +
        `no está medido. No se cotiza solo.`,
    };
  }

  // ⛔ EL PRECIO SE MIRA PRIMERO, Y EL ORDEN NO ES CASUAL.
  //
  // 🔴 Lo cazó la prueba: cuando el envío se evaluaba antes, una cantidad de 3+
  // salía por "sin_total" —porque la política de paquete único no cubre 3— y se
  // perdía el motivo que de verdad le sirve al bot: que NO HAY PRECIO autorizado
  // para esa cantidad, junto con los precios que sí existen. Un "no se pudo
  // cotizar" genérico deja al modelo sin nada útil que decirle al cliente.
  //
  // El dueño lo pidió textual: "NO crear silenciosamente una nueva promoción no
  // autorizada". Sumar "el par en promo + el resto suelto" ya sería decidir una
  // política de mayoreo que nadie aprobó.
  const precio = catalogo.precioDe(producto.id, uds);
  if (!precio || precio.fueraDeTabla) {
    return {
      ...base,
      ok: false,
      motivo: "cantidad_sin_precio",
      uds,
      preciosConocidos: { ...producto.precios },
      detalle:
        `Para ${uds} unidades no hay precio autorizado. Los que sí existen: ` +
        Object.entries(producto.precios)
          .map(([n, v]) => `${n} = ${fletes.fmt(v)}`)
          .join(" · ") +
        `.`,
    };
  }

  // `bandaDe` devuelve la letra o null si no reconoce la ciudad. Cuando no
  // reconoce se usa la banda por defecto, que es la MISMA regla del impermeable
  // (la E, la más cara): así un municipio desconocido nunca se cotiza de menos.
  const bandaHallada = fletes.bandaDe(destino.ciudadTarifario || destino.ciudad);
  const claveBanda = bandaHallada || fletes.BANDA_POR_DEFECTO;
  // 🔒 El envío sale de `catalogo.envioDe`, que es el ÚNICO camino y aplica la
  // política declarada del producto. Para el V10 eso significa el cargo de un
  // paquete individual, igual para 1 y 2 unidades, y NUNCA las constantes de dos
  // conjuntos impermeables. Ver POLITICAS_DE_ENVIO en catalogo.js.
  const envio = catalogo.envioDe(producto.id, claveBanda, precio.uds);

  // Si la política no cubre esta cantidad, `envioDe` devuelve null a propósito en
  // vez de estirar la regla: que 2 quepan en un sobre no dice nada de que quepan 8.
  // 📻 Con envío GRATIS (radios) el cargo es $0 de verdad, no un dato faltante.
  const gratis = catalogo.envioEsGratis(producto.id);
  if (!Number.isFinite(Number(envio)) || (Number(envio) <= 0 && !gratis)) {
    return { ...base, ok: false, motivo: "sin_total", uds };
  }

  const total = precio.precio + envio;

  return {
    ...base,
    ok: true,
    banda: claveBanda,
    reconocida: Boolean(bandaHallada),
    uds: precio.uds,
    // 🔑 Separados y exactos: producto + envio === total, siempre.
    producto: precio.precio,
    envio,
    total,
    esOfertaPrincipal: precio.esOfertaPrincipal,
    // El ahorro del combo contra llevar dos sueltas. Con el mismo envío en los dos
    // casos, el ahorro es solo del producto: 2×$59.900 − $99.900 = $19.900.
    // 📻 Generalizado (23-oct): los radios tienen combo de 3. El ahorro es contra
    // llevar esas mismas unidades a precio de una: 3 × $99.000 − $229.000.
    ahorro:
      precio.uds > 1 && producto.precios[1]
        ? producto.precios[1] * precio.uds - precio.precio || null
        : null,
    envioGratis: gratis,
    // ⛔ El V10 NO tiene precio de negociación autorizado. El impermeable sí
    // (tope de $3.000 y precios de rescate por banda, todos aprobados con márgenes
    // medidos). Para el V10 no hay nada de eso, así que rebajar sería a ciegas.
    rescate: null,
    comboDeRescate: null,
    politica: POLITICA_VERSION,
    creado: Date.now(),
    // La firma lleva el producto: sin eso, una oferta de impermeable y una de V10
    // con el mismo total y ciudad tendrían la misma identidad.
    firma: `${POLITICA_VERSION}|${producto.id}|${fletes.normalizar(String(destino.ciudad || ""))}|${precio.uds}|${total}`,
  };
}

function calcular(ciudad, texto, opciones = {}) {
  // Si en el texto del turno hay más de un destino reconocible, no se cotiza: se
  // pregunta cuál es. Elegir una sería adivinar sobre el número que se cobra.
  const varias = ciudadesEn(texto || "");
  if (varias.length > 1) {
    return {
      ok: false,
      motivo: "varios_destinos",
      destino: { estado: "varios_destinos", ciudad: "", candidatas: varias },
      uds: resolverCantidad(texto || "", opciones.udsPrevias).uds,
    };
  }

  const destino = resolverDestino(ciudad);
  // Quien llama puede pasar la cantidad ya resuelta contra todo el hilo
  // (`cantidadDelHilo`). Si no, se lee del texto de este turno heredando la
  // previa. Se acepta la de afuera para que una escalada por cantidad de 3+ no se
  // pierda cuando el cliente la dijo hace varios mensajes.
  const cantidad =
    opciones.cantidad && Number.isFinite(Number(opciones.cantidad.uds))
      ? opciones.cantidad
      : resolverCantidad(texto || "", opciones.udsPrevias);

  if (destino.estado === "sin_destino") {
    return { ok: false, motivo: "sin_destino", destino, uds: cantidad.uds };
  }
  if (destino.estado === "ambiguo") {
    return { ok: false, motivo: "ambiguo", destino, uds: cantidad.uds };
  }
  // 🚚 FLETE EN VIVO (10-dic): si `agent.js` ya cotizó el destino difícil contra
  // 99 Envíos, se cobra el total de banda E de este mismo producto y cantidad MÁS
  // el recargo real del destino. Ver `flete-en-vivo.js`. Un impermeable suelto
  // con total confirmado por el dueño (Tadó, El Charco) conserva ese total.
  const esDificil = destino.estado === "dificil_sin_tarifa" || destino.estado === "dificil_con_tarifa";
  const productoDelTurno = opciones.producto || catalogo.PRODUCTO_POR_DEFECTO;
  const conTotalDelDueno =
    destino.estado === "dificil_con_tarifa" && productoDelTurno === catalogo.PRODUCTO_POR_DEFECTO && cantidad.uds === 1;
  if (
    esDificil &&
    !conTotalDelDueno &&
    opciones.fleteEnVivo &&
    Number.isFinite(Number(opciones.fleteEnVivo.recargo)) &&
    !cantidad.ambiguo &&
    !cantidad.escalar
  ) {
    const base = calcular(CIUDAD_REFERENCIA_BANDA_E, "", { producto: productoDelTurno, cantidad });
    if (base && base.ok && Number.isFinite(Number(base.total))) {
      const total = Math.ceil((Number(base.total) + Number(opciones.fleteEnVivo.recargo)) / 1000) * 1000;
      const producto = Number.isFinite(Number(base.producto)) ? Number(base.producto) : null;
      return {
        ...base,
        destino,
        ciudad: destino.ciudad,
        banda: "F",
        reconocida: true,
        producto,
        envio: producto != null ? total - producto : null,
        total,
        ahorro: null,
        rescate: null,
        comboDeRescate: null,
        dificilAcceso: true,
        fleteEnVivo: { ...opciones.fleteEnVivo },
        politica: POLITICA_VERSION,
        creado: Date.now(),
        firma: `${POLITICA_VERSION}|${fletes.normalizar(String(destino.ciudad || ""))}|${cantidad.uds}|${total}|vivo`,
      };
    }
  }
  if (destino.estado === "dificil_sin_tarifa") {
    return { ok: false, motivo: "dificil_sin_tarifa", destino, uds: cantidad.uds };
  }
  // 🔑 Cantidad ambigua: NO se cotiza. Un total equivocado acá es lo que disparó
  // todo el caso del 26-sep. Preguntar cuesta un mensaje.
  if (cantidad.ambiguo) {
    return {
      ok: false,
      motivo: "cantidad_ambigua",
      destino,
      uds: 0,
      detalle: cantidad.motivo,
      tallas: cantidad.tallas || [],
    };
  }
  if (cantidad.escalar) {
    return { ok: false, motivo: "cantidad_escalada", destino, uds: 0, detalle: cantidad.motivo };
  }

  // ========================================================================
  // 🎧 SEGUNDO PRODUCTO: PRECIO DE TABLA + ENVÍO DEL DESTINO
  //
  // Acá se bifurca, y la bifurcación va DESPUÉS de resolver el destino a
  // propósito: así el V10 hereda gratis toda la inteligencia de destinos que
  // costó semanas —normalización, homónimos de Madrid y Riosucio, "Santander de
  // Quilichao", localidades de Bogotá, ambigüedad, difícil acceso— sin copiar
  // una sola línea.
  //
  // Lo único distinto es cómo se arma el número: el impermeable saca el total del
  // tarifario (donde producto y flete vienen fusionados), y el V10 suma su precio
  // de tabla más el envío de la banda. Ver catalogo.js para de dónde sale ese
  // envío y por qué no es una tarifa nueva.
  // ========================================================================
  const productoId = opciones.producto || catalogo.PRODUCTO_POR_DEFECTO;
  const fichaProducto = catalogo.de(productoId);
  if (fichaProducto && fichaProducto.motorDePrecio === "producto_mas_envio") {
    return cotizarPorProductoMasEnvio({
      producto: fichaProducto,
      destino,
      uds: cantidad.uds,
      texto: texto || "",
    });
  }
  // ========================================================================
  // 🔴 `sinPromo2` NO PUEDE TUMBAR LA TARIFA DE UNA UNIDAD
  //
  // LO QUE SE ENCONTRÓ (revisión 26-sep): calcular("Tadó", "uno") devolvía
  // `dificil_sin_promo` y el bot se quedaba sin poder cotizar NADA en Tadó —
  // teniendo el total de una unidad confirmado por el dueño en $93.000.
  //
  // La condición mezclaba dos cosas distintas: `sinPromo2` significa "el envío no
  // se comparte al llevar DOS", no "acá no se vende". Se perdía la venta de una
  // unidad en un destino con tarifa buena y confirmada.
  //
  // ⚠️ Pero el desglose sí es desconocido: cotizar("Tadó",1) devuelve
  // `flete: null` y sin `producto`. Se cotiza el TOTAL y se marca que no hay
  // desglose, porque inventar el envío para que la resta cuadre es justo lo que
  // costó la venta de $158.000 el 22-sep.
  // ========================================================================
  if (destino.estado === "dificil_con_tarifa") {
    if (cantidad.uds > 1) {
      return { ok: false, motivo: "dificil_sin_promo", destino, uds: cantidad.uds };
    }
    const total = Number(destino.totalConfirmado);
    if (!Number.isFinite(total) || total <= 0) {
      return { ok: false, motivo: "sin_total", destino, uds: 1 };
    }
    return {
      ok: true,
      destino,
      ciudad: destino.ciudad,
      banda: "F",
      reconocida: true,
      uds: 1,
      // 🔑 null y no un número inventado. `bloqueDeDatos` prohíbe dar desglose y
      // `validarRespuesta` no autoriza ningún envío suelto en este caso.
      producto: null,
      envio: null,
      desgloseDesconocido: true,
      total,
      ahorro: null,
      // Sin desglose no hay precio de negociación: el margen de este destino no
      // está medido, así que rebajar acá es a ciegas.
      rescate: null,
      dificilAcceso: true,
      sinPromo2: destino.sinPromo2 === true,
      nota: destino.nota || null,
      politica: POLITICA_VERSION,
      creado: Date.now(),
      firma: `${POLITICA_VERSION}|${fletes.normalizar(String(destino.ciudad || ""))}|1|${total}`,
    };
  }

  const uds = cantidad.uds;
  const paraTarifario = destino.ciudadTarifario || destino.ciudad;
  const q = fletes.cotizar(paraTarifario, uds);

  // ⚠️ GUARD: un total nulo NUNCA puede convertirse en un precio.
  // `fletes.fmt(null)` devuelve "$0", así que un total nulo que llegue a un
  // mensaje le diría al cliente que su pedido vale cero.
  if (!q || q.total == null || !Number.isFinite(Number(q.total)) || Number(q.total) <= 0) {
    return { ok: false, motivo: "sin_total", destino, uds };
  }

  // El ahorro del combo se calcula contra comprar dos sueltos, que es la
  // comparación que el cliente puede hacer.
  let ahorro = null;
  if (uds === 2) {
    const una = fletes.cotizar(paraTarifario, 1);
    if (una && Number.isFinite(Number(una.total))) ahorro = una.total * 2 - q.total;
  }

  return {
    ok: true,
    destino,
    ciudad: destino.ciudad,
    banda: q.banda,
    reconocida: q.reconocida === true,
    uds,
    producto: q.producto,
    envio: q.flete,
    total: q.total,
    ahorro,
    // El rescate es el precio de negociación YA APROBADO para 2 unidades. Para 1
    // unidad el tope aprobado es $3.000 y se calcula aparte: no hay "precio de
    // rescate" de una unidad en la política vigente.
    rescate: uds === 2 ? q.rescate || null : q.total - TOPE_DESCUENTO_1_UNIDAD,
    // 🔑 El combo de DOS al precio autorizado, conservado incluso con una unidad
    // vigente. Solo se adjunta cuando quien llama lo pide, que es cuando el cliente
    // retrocedió de dos a una por precio. Ver `comboDeRescateDe`.
    comboDeRescate: opciones.ofrecerComboDeRescate && uds === 1 ? comboDeRescateDe(destino.ciudad) : null,
    politica: POLITICA_VERSION,
    creado: Date.now(),
    firma: `${POLITICA_VERSION}|${fletes.normalizar(String(destino.ciudad || ""))}|${uds}|${q.total}`,
  };
}

// ---------------------------------------------------------------------------
// ETAPA 4 — EL BLOQUE PARA EL MODELO
//
// Se genera en CÓDIGO. El modelo no calcula: recibe los números ya resueltos y
// su trabajo es la explicación comercial.
// ---------------------------------------------------------------------------
// ============================================================================
// 🏷️ LA FIRMA DE LAS CONDICIONES — Y LO QUE **NO** ES
//
// 🔴 CORRECCIÓN DE FONDO (revisión 26-sep). Esto se llamaba `idDeOferta` y se
// usaba como identidad de la oferta. **No lo es, y confundirlo costó una venta en
// la reproducción:** `política|ciudad|unidades|total` describe una TARIFA, así que
// dos compras distintas del mismo producto a la misma ciudad producen la MISMA
// cadena. Usarla para emparejar hizo que el pedido de un destinatario se
// escribiera encima del de otro.
//
// Lo que esta función devuelve es una FIRMA DE CONDICIONES: sirve para saber si la
// oferta cambió (otra ciudad, otra cantidad, otro total), no para saber de QUIÉN
// es. La identidad de la oferta la asigna `store.guardarCotizacion`, que es el
// único que sabe a qué chat pertenece y cuándo empezó.
// ============================================================================
function firmaDeCondiciones(cot) {
  if (!cot || !cot.ok) return "";
  const ciudad = fletes.normalizar(String(cot.ciudad || ""));
  return `${cot.politica}|${ciudad}|${cot.uds}|${cot.total}`;
}

const fmt = fletes.fmt;

/**
 * La línea de precio del V10, escrita por el código.
 *
 * Es la que se usa como reemplazo si el modelo dice algo que no valida. Nombra el
 * producto, separa producto y envío, y dice que se paga al recibir.
 */
// ============================================================================
// 📻 LOS RADIOS: PRECIO CERRADO CON ENVÍO GRATIS (23-oct)
//
// El precio de la tabla YA es el total. No hay "producto + envío": decirlo así
// sería mostrar un "+ $0 de envío" que suena a error. La línea nombra la opción
// en RADIOS (que es como lo dice el anuncio) y en cajas, para que el cliente
// sepa exactamente qué le llega.
// ============================================================================
function opcionDeRadios(ficha, uds) {
  const porCaja = ficha.radiosPorUnidad || 2;
  const radios = uds * porCaja;
  const nombre = (ficha.nombresDeCombo && ficha.nombresDeCombo[uds]) || `${radios} radios`;
  const cajas = uds === 1 ? "1 caja" : `${uds} cajas`;
  return { radios, nombre, cajas };
}

function lineaDePrecioRadio(cot) {
  const ficha = catalogo.de(cot.productoId);
  const o = opcionDeRadios(ficha, cot.uds);
  // 🚚 Zona de difícil acceso cotizada en vivo: ahí el envío NO es gratis.
  if (cot.fleteEnVivo && Number(cot.envio) > 0 && Number(cot.producto) > 0) {
    return (
      `El ${o.nombre} (${o.cajas}, ${o.radios} radios) te queda en ${fmt(cot.total)} en total: ` +
      `${fmt(cot.producto)} los radios + ${fmt(cot.envio)} de envío a ${cot.ciudad}, que es zona de ` +
      `difícil acceso, y pagás cuando lo recibís 📦`
    );
  }
  return (
    `El ${o.nombre} (${o.cajas}, ${o.radios} radios) te queda en ${fmt(cot.total)} con envío gratis ` +
    `a ${cot.ciudad}` +
    (cot.ahorro ? `, te ahorrás ${fmt(cot.ahorro)}` : "") +
    `, y pagás cuando lo recibís 📦`
  );
}

function bloqueDeDatosRadio(cot, contexto = {}) {
  const ficha = catalogo.de((cot && cot.productoId) || contexto.producto);
  if (!ficha) return "";
  const opciones = Object.keys(ficha.precios)
    .map(Number)
    .sort((a, b) => a - b)
    .map((n) => {
      const o = opcionDeRadios(ficha, n);
      return `   · ${o.nombre} = ${o.cajas} = ${o.radios} radios → ${fmt(ficha.precios[n])}`;
    })
    .join("\n");
  const base =
    `✅ Precios de catálogo, que SÍ podés decir siempre. YA INCLUYEN EL ENVÍO (envío gratis):\n` +
    opciones +
    `\n`;

  if (!cot || !cot.ok) {
    const d = (cot && cot.destino) || {};
    if (cot && cot.motivo === "cantidad_sin_precio") {
      return (
        `## PRECIO — ${cot.uds} CAJAS NO TIENEN PRECIO AUTORIZADO\n` +
        `⛔ NO inventes un precio ni un descuento por cantidad: no existe.\n` +
        base +
        `→ Decile las opciones que sí existen y, si de verdad quiere más, pasalo a un asesor ` +
        `(##HANDOFF##).`
      );
    }
    if (cot && cot.motivo === "producto_en_zona_dificil") {
      return (
        `## PRECIO — DESTINO DE DIFÍCIL ACCESO\n` +
        `${d.ciudad || "Ese destino"} es zona de difícil acceso y el envío ahí no está confirmado.\n` +
        `⛔ NO confirmes envío gratis a ese destino ni des un total.\n` +
        base +
        `→ Decí que confirmás el envío a ese destino y le escribís en un momento.`
      );
    }
    if (cot && cot.motivo === "ambiguo") {
      return (
        `## PRECIO — NOMBRE DE CIUDAD REPETIDO\n` +
        `"${d.ciudad}" existe en: ${(d.preguntarDepartamento || []).join(", ")}.\n` +
        `→ Preguntá de qué departamento es, para el despacho. Los precios no cambian.`
      );
    }
    return (
      `## PRECIO — TODAVÍA NO HAY CIUDAD\n` +
      base +
      `→ Podés decir el precio de cada opción con "envío gratis". Para tomar el pedido te falta la ` +
      `ciudad o municipio: preguntala.\n` +
      `⛔ No lo llames "total" hasta saber la ciudad.`
    );
  }

  const o = opcionDeRadios(ficha, cot.uds);
  return (
    notaDelTurnoV10({ ...contexto, productoId: ficha.id }) +
    `## PRECIO — YA CALCULADO, USALO TAL CUAL\n` +
    `Producto: ${ficha.nombre} — ${o.nombre} = ${o.cajas} = ${o.radios} radios\n` +
    `Destino: ${cot.ciudad}\n` +
    `· **TOTAL a pagar al recibir: ${fmt(cot.total)}** (el envío es GRATIS, ya está incluido)\n` +
    lineaBloqueAnticipado(cot.total) +
    (cot.ahorro ? `· Ahorro contra comprar las cajas por separado: ${fmt(cot.ahorro)}\n` : "") +
    `\n⛔ NO recalcules nada. NO sumes ningún envío: es gratis.\n` +
    `⛔ No hay descuentos en contraentrega: el único beneficio extra es el descuento por pago anticipado.\n` +
    `✅ Podés decirlo así: "${lineaDePrecioRadio(cot)}"`
  );
}

function lineaDePrecioV10(cot) {
  if (catalogo.esRadio(cot.productoId)) return lineaDePrecioRadio(cot);
  const ficha = catalogo.de(cot.productoId);
  const nombre = ficha ? ficha.nombreCorto : "intercomunicador";
  if (cot.uds === 2) {
    return (
      `Los dos ${nombre} te quedan en ${fmt(cot.total)} en total: ${fmt(cot.producto)} el combo ` +
      `+ ${fmt(cot.envio)} de envío a ${cot.ciudad}` +
      (cot.ahorro ? `. Te ahorrás ${fmt(cot.ahorro)} contra llevarlos por separado` : "") +
      `, y pagás todo junto al recibir 📦`
    );
  }
  if (cot.uds >= 3) {
    const combos = Math.floor(cot.uds / 2);
    const suelto = cot.uds % 2 ? " + 1 suelto" : "";
    return (
      `Los ${cot.uds} ${nombre} te quedan en ${fmt(cot.total)} en total: ${fmt(cot.producto)} ` +
      `(${combos} ${combos === 1 ? "combo" : "combos"} de 2${suelto}) + ${fmt(cot.envio)} de envío a ` +
      `${cot.ciudad}, todo en un solo paquete, y pagás al recibir 📦`
    );
  }
  return (
    `Te queda en ${fmt(cot.total)} en total: ${fmt(cot.producto)} el ${nombre} ` +
    `+ ${fmt(cot.envio)} de envío a ${cot.ciudad}, y pagás al recibir 📦`
  );
}

/** La línea de precio, escrita por el código. Es la que debería salir tal cual. */
function lineaDePrecio(cot) {
  if (!cot || !cot.ok) return "";
  // Cada producto tiene su forma de decir el precio: el impermeable habla de
  // "conjuntos", el V10 de "intercomunicadores". Decirle "conjunto" a un
  // intercomunicador delata que el bot está leyendo el guion equivocado.
  // Por capacidad: el Q58 Max también habla de "intercomunicadores", no de
  // "conjuntos". Con esV10 caía en la redacción del impermeable.
  if (catalogo.esProductoSimple(cot.productoId)) return lineaDePrecioV10(cot);
  // Difícil acceso: hay total confirmado pero NO hay desglose. Se dice el total y
  // nada más — inventar el envío para que la resta cuadre es lo que costó la
  // venta de $158.000 el 22-sep.
  if (cot.desgloseDesconocido) {
    return `Te queda en ${fmt(cot.total)} en total puesto en ${cot.ciudad}, y pagas al recibir 📦`;
  }
  if (cot.uds === 2) {
    return (
      `Dos conjuntos te quedan en ${fmt(cot.total)} en total: ${fmt(cot.producto)} los dos conjuntos ` +
      `+ ${fmt(cot.envio)} de envío a ${cot.ciudad}` +
      (cot.ahorro ? `. Te ahorrás ${fmt(cot.ahorro)} contra llevarlos por separado` : "") +
      `, y pagas todo junto al recibir 📦`
    );
  }
  return (
    `Te queda en ${fmt(cot.total)} en total: ${fmt(cot.producto)} el conjunto ` +
    `+ ${fmt(cot.envio)} de envío a ${cot.ciudad}, y pagas todo junto al recibir 📦`
  );
}

// ============================================================================
// 🎧 EL BLOQUE `## PRECIO` DEL V10
//
// Mismo principio que el del impermeable: el modelo NO calcula, recibe los
// números resueltos y su trabajo es la redacción. Lo único distinto es que acá
// producto y envío están siempre separados y explícitos, porque el precio del V10
// no incluye el envío y el dueño pidió que eso no se confunda nunca.
// ============================================================================
// ============================================================================
// 🛑 LA NOTA DEL TURNO: ¿ESTE MENSAJE PIDE CERRAR O PIDE INFORMACIÓN?
//
// 🔴 PROBLEMA REAL DE PRODUCCIÓN (29-sep). El bot intentaba cerrar después de
// CADA pregunta:
//
//     cliente: "¿tiene garantía?"          → responde y pide nombre/celular/dirección
//     cliente: "¿sirve para casco abierto?"→ responde y vuelve a pedir los datos
//     cliente: "¿cómo se instala?"         → responde y vuelve a intentar cerrar
//
// Un cliente que está averiguando se siente perseguido y se va.
//
// 🔑 POR QUÉ ESTO NO ES SOLO UNA LÍNEA MÁS EN EL GUION. Este repo tiene escrito en
// cinco lugares que "una instrucción al modelo no es un candado", y el guion ya
// decía "sé breve". Lo que cambia acá es que el CÓDIGO reconoce el tipo de turno
// —con la misma lista de preguntas de la ficha técnica— y se lo dice en el bloque
// de datos, que es el canal que el modelo respeta turno por turno porque ahí viene
// el precio.
//
// No bloquea ni reescribe nada: si el modelo igual pide los datos, el mensaje sale.
// Es una instrucción mejor dirigida, no un candado, y está dicho a propósito.
// ============================================================================
function notaDelTurnoV10(contexto = {}) {
  const texto = String(contexto.userText || "");
  if (!texto.trim()) return "";
  // ⚠️ El default dejó de ser "intercom_v10_2x" (15-oct): con dos
  // intercomunicadores, caer al V10 cuando no se sabe el producto significaba
  // imprimir los precios del V10 en una conversación del Q58.
  const productoId = contexto.producto || contexto.productoId || null;
  if (!productoId) return "";

  // ¿Es una pregunta de las que contesta la ficha técnica?
  const informativa =
    catalogo.respuestaConfirmada(texto, productoId) ||
    catalogo.preguntaSinDatoConfirmado(texto, productoId);
  if (!informativa) return "";

  // ⚠️ Salvo que ADEMÁS venga una señal de compra en el mismo mensaje
  // ("¿tiene garantía? dale, lo quiero") — ahí sí hay que cerrar.
  if (haySenalDeCompra(texto)) return "";

  return (
    `## 🛑 ESTE TURNO ES UNA PREGUNTA, NO UNA COMPRA\n` +
    `El cliente está preguntando por el producto. Respondé SU pregunta y nada más.\n` +
    `⛔ NO le pidas nombre, celular ni dirección en este mensaje.\n` +
    `⛔ Y no repitas el precio si ya lo dijiste antes.\n` +
    `Cuando dé una señal de compra o acepte el total, ahí sí le pedís los datos.\n\n`
  );
}

// Las formas en que la gente acepta el total o pide que se lo manden. Es lo que
// habilita el cierre, y lo que distingue "¿cuánto vale?" de "mándemelo".
const RE_SENAL_DE_COMPRA =
  /\b(?:lo\s+quiero|la\s+quiero|los\s+quiero|me\s+sirve|me\s+parece|dale|h[aá]gale|listo|de\s+una|mand[aá](?:me|melo|melos)?|env[ií]e(?:me|melo)?|env[ií]a(?:me|melo)?|lo\s+llevo|los\s+llevo|me\s+lo\s+llevo|c[oó]mo\s+(?:hago|pago)|quiero\s+(?:pedir|comprar|ordenar)|voy\s+a\s+(?:pedir|comprar|llevar)|s[ií],?\s+(?:por\s+favor|gracias)?\s*$)/i;

function haySenalDeCompra(texto) {
  return RE_SENAL_DE_COMPRA.test(String(texto || ""));
}

function bloqueDeDatosV10(cot, contexto = {}) {
  // 🔴 ANTES ESTE FALLBACK ERA `catalogo.de("intercom_v10_2x")`, y era una
  // bomba: si la ficha no resolvía, imprimía los PRECIOS DEL V10 en el bloque
  // de precio de cualquier producto. Con un solo intercomunicador no se notaba.
  const ficha = catalogo.de((cot && cot.productoId) || contexto.producto);
  if (!ficha) {
    console.error(
      "🔴 bloqueDeDatosV10 sin ficha de producto: no se arma el bloque de precio " +
        "en vez de imprimir el de otro producto."
    );
    return "";
  }
  const uno = fmt(ficha.precios[1]);
  const dos = fmt(ficha.precios[2]);
  const base =
    `✅ Precios de catálogo, que SÍ podés decir siempre (el envío va aparte):\n` +
    `   · 1 ${ficha.nombreCorto} = ${uno}\n` +
    `   · combo de 2 = ${dos}\n`;

  if (!cot || !cot.ok) {
    const d = (cot && cot.destino) || {};
    if (cot && cot.motivo === "cantidad_sin_precio") {
      return (
        `## PRECIO — ${cot.uds} UNIDADES NO TIENEN PRECIO AUTORIZADO\n` +
        `⛔ NO inventes un precio ni un descuento por cantidad: no existe.\n` +
        base +
        `→ Decile los precios que sí existen y ofrecele pasarlo con un asesor (##HANDOFF##) ` +
        `si de verdad quiere ${cot.uds}.`
      );
    }
    if (cot && cot.motivo === "producto_en_zona_dificil") {
      return (
        `## PRECIO — DESTINO SIN ENVÍO MEDIDO PARA ESTE PRODUCTO\n` +
        `${d.ciudad || "Ese destino"} es zona de difícil acceso y el envío del ${ficha.nombreCorto} ` +
        `ahí no está confirmado.\n` +
        `⛔ NO des ningún total ni ningún valor de envío.\n` +
        base +
        `→ Decí que confirmás el envío a ese destino y le escribís en un momento.`
      );
    }
    if (cot && (cot.motivo === "sin_destino" || cot.motivo === "varios_destinos")) {
      const nombró = cot.motivo === "varios_destinos" ? ` Nombró: ${(d.candidatas || []).join(", ")}.` : "";
      return (
        `## PRECIO — TODAVÍA NO HAY DESTINO\n` +
        `⛔ NO des ningún total ni ningún valor de envío: no sabés a dónde va.${nombró}\n` +
        base +
        `⛔ Y NO digas que el envío está incluido ni que es gratis: se suma aparte.\n` +
        `→ Preguntá la ciudad o municipio para dar el total exacto.`
      );
    }
    if (cot && cot.motivo === "ambiguo") {
      return (
        `## PRECIO — NOMBRE DE CIUDAD REPETIDO\n` +
        `"${d.ciudad}" existe en: ${(d.preguntarDepartamento || []).join(", ")}.\n` +
        `⛔ NO des ningún número. Preguntá de qué departamento es: el envío cambia mucho.`
      );
    }
    return (
      `## PRECIO — NO SE PUDO COTIZAR\n` +
      `⛔ NO des ningún total.\n` +
      base +
      `→ Preguntá la ciudad, o decí que confirmás el envío y le escribís.`
    );
  }

  const cuantos =
    cot.uds === 2 ? `los dos ${ficha.nombreCorto}` : cot.uds >= 3 ? `los ${cot.uds} ${ficha.nombreCorto}` : `un ${ficha.nombreCorto}`;
  return (
    notaDelTurnoV10({ ...contexto, productoId: ficha.id }) +
    `## PRECIO — YA CALCULADO, USALO TAL CUAL\n` +
    `Producto: ${ficha.nombre} × ${cot.uds}\n` +
    `Destino: ${cot.ciudad}\n` +
    `· Producto (${cuantos}): ${fmt(cot.producto)}\n` +
    `· Envío a ${cot.ciudad}: ${fmt(cot.envio)}\n` +
    `· **TOTAL a pagar al recibir: ${fmt(cot.total)}**\n` +
    lineaBloqueAnticipado(cot.total) +
    (cot.ahorro ? `· Ahorro del combo contra llevarlos por separado: ${fmt(cot.ahorro)}\n` : "") +
    `\n⛔ NO recalcules nada. NO sumes ni redondeés.\n` +
    `⛔ ${fmt(cot.producto)} es SOLO el producto: no lo presentes como el total.\n` +
    `⛔ El envío NO está incluido en el precio del producto, y NO es gratis.\n` +
    (contexto.ofertaSeguimiento && cot.rescate
      ? `🧪 PROMO DEL SEGUIMIENTO VIGENTE: ayer se le ofreció "solo por hoy" el combo en ${fmt(cot.rescate)} ` +
        `TOTAL contraentrega. Si la acepta, el TOTAL a cobrar es ${fmt(cot.rescate)} (usalo en el cuadro y en el pedido). ` +
        `No ofrezcas otro descuento encima: el pago anticipado NO se suma a esta promo.\n`
      : `⛔ No hay descuentos en contraentrega: el único beneficio extra es el descuento por pago anticipado.\n`) +
    `✅ Podés decirlo así: "${lineaDePrecioV10(cot)}"`
  );
}

/** El bloque de datos duros que se le inyecta al modelo para ESE turno. */
function bloqueDeDatos(cot, contexto = {}) {
  if (!cot) return "";

  // 🔑 El producto decide el bloque. Se mira el contexto además de la cotización,
  // porque cuando todavía no hay destino la cotización no sabe de qué producto es
  // —sale por un `return` temprano— y el contexto sí.
  const fichaBloque = productoDelTurno(cot, contexto);
  // Por capacidad: si no, el Q58 caía al bloque del impermeable, que inyecta
  // literalmente $59.900 y $110.000 — el cruce de precios que no puede pasar.
  // 📻 Los radios tienen su propio bloque: precio cerrado con envío gratis.
  if (fichaBloque && catalogo.esRadio(fichaBloque.id)) return bloqueDeDatosRadio(cot, contexto);
  if (fichaBloque && catalogo.esProductoSimple(fichaBloque.id)) return bloqueDeDatosV10(cot, contexto);

  if (!cot.ok) {
    const d = cot.destino || {};
    if (cot.motivo === "sin_destino") {
      return (
        `## PRECIO — TODAVÍA NO HAY DESTINO\n` +
        `⛔ NO des ningún total ni ningún valor de envío: no sabés a dónde va.\n` +
        `✅ SÍ podés decir el precio base del producto: ${fmt(fletes.PRECIO_PRODUCTO)} el conjunto ` +
        `(y ${fmt(fletes.PROMO_2_UNIDADES)} los dos), aclarando que el envío se suma aparte según la ciudad.\n` +
        `→ Preguntá la ciudad para dar el total exacto.`
      );
    }
    if (cot.motivo === "varios_destinos") {
      return (
        `## PRECIO — EL CLIENTE NOMBRÓ VARIOS DESTINOS\n` +
        `Nombró: ${(d.candidatas || []).join(", ")}.\n` +
        `⛔ NO des un total: no se sabe a cuál va el pedido. Preguntá cuál es el destino.\n` +
        `✅ Sí podés decir el precio base: ${fmt(fletes.PRECIO_PRODUCTO)} el conjunto, y que el envío ` +
        `depende de la ciudad.`
      );
    }
    if (cot.motivo === "ambiguo") {
      return (
        `## PRECIO — NOMBRE DE CIUDAD REPETIDO\n` +
        `"${d.ciudad}" existe en: ${(d.preguntarDepartamento || []).join(", ")}.\n` +
        `⛔ NO des ningún número. Preguntá de qué departamento es: el envío cambia mucho.`
      );
    }
    if (cot.motivo === "dificil_sin_tarifa") {
      return (
        `## PRECIO — DESTINO SIN TARIFA MEDIDA\n` +
        `${d.ciudad} es zona de difícil acceso y NO tiene tarifa confirmada.\n` +
        `⛔ NO des NINGÚN número, ni el de pueblos. Decí que confirmás el envío y escribís en un momento.`
      );
    }
    if (cot.motivo === "dificil_sin_promo") {
      return (
        `## PRECIO — DIFÍCIL ACCESO, SIN PROMO DE 2\n` +
        `En ${d.ciudad} el envío NO se comparte al llevar dos. ⛔ No ofrezcas la promo de 2 unidades.\n` +
        `Para una unidad el total confirmado es ${fmt(d.totalConfirmado)}.`
      );
    }
    if (cot.motivo === "cantidad_ambigua") {
      return (
        `## PRECIO — NO ESTÁ CLARO CUÁNTOS CONJUNTOS QUIERE\n` +
        `${cot.detalle || "la cantidad no quedó clara"}.\n` +
        `⛔ NO des ningún total todavía: si cotizás uno y quería dos (o al revés), el pedido sale ` +
        `con el recaudo mal.\n` +
        `✅ Preguntale DIRECTO y corto cuántos conjuntos quiere` +
        ((cot.tallas || []).length ? ` y confirmá las tallas (${cot.tallas.join(", ")})` : "") +
        `. Podés recordarle que el conjunto vale ${fmt(fletes.PRECIO_PRODUCTO)} más el envío, sin dar el total.`
      );
    }
    if (cot.motivo === "cantidad_escalada") {
      return (
        `## PRECIO — CANTIDAD AL POR MAYOR\n` +
        `⛔ NO cotices. El flete de esas cantidades no está medido.\n` +
        `Decí que para esas cantidades hay precio especial y que lo pasás con un asesor.`
      );
    }
    return `## PRECIO — NO SE PUEDE COTIZAR\n⛔ No des números. Escalá al dueño.`;
  }

  // ⚠️ Acá se distingue tarifa reconocida de predeterminada, SIN afirmar que el
  // costo específico esté verificado.
  const aviso = cot.reconocida
    ? ""
    : `\n⚠️ ${cot.ciudad} NO está en el tarifario: este total sale de la tarifa predeterminada y ` +
      `su costo de envío específico no está verificado. Si el cliente pregunta, no prometas plazos ` +
      `de entrega; y si algo no cuadra, pasalo al dueño antes de confirmar.`;

  // ⚠️ Difícil acceso con tarifa: el total está confirmado pero el desglose NO se
  // conoce. Se le prohíbe explícitamente inventar el envío, porque "para que la
  // suma cuadre" es exactamente cómo se perdió la venta de $158.000 el 22-sep.
  if (cot.desgloseDesconocido) {
    return (
      `## PRECIO YA CALCULADO — SOLO EL TOTAL, SIN DESGLOSE\n` +
      `Destino: ${cot.ciudad} (difícil acceso) · cantidad: ${cot.uds}\n` +
      `TOTAL A COBRAR: ${fmt(cot.total)}\n` +
      `\n⛔ NO des desglose: en este destino el envío NO está desglosado y NO se puede calcular.\n` +
      `⛔ NO digas ningún otro valor de dinero, ni el precio del conjunto suelto, ni un envío.\n` +
      `⛔ NO ofrezcas la promo de 2 unidades acá: el envío no se comparte.\n` +
      `✅ Si pide el desglose, decí que en su municipio el envío se cotiza individual y que el ` +
      `total ya incluye todo.` +
      aviso
    );
  }

  return (
    `## PRECIO YA CALCULADO — USÁ ESTOS NÚMEROS TAL CUAL\n` +
    `Destino: ${cot.ciudad} · cantidad: ${cot.uds}\n` +
    `Producto: ${fmt(cot.producto)}\n` +
    `Envío: ${fmt(cot.envio)}\n` +
    `TOTAL A COBRAR: ${fmt(cot.total)}\n` +
    lineaBloqueAnticipado(cot.total) +
    (cot.ahorro ? `Ahorro contra llevar dos sueltos: ${fmt(cot.ahorro)}\n` : "") +
    `\n⛔ NO sumes, NO redondees, NO calcules nada. Estos números ya están validados.\n` +
    `⛔ NO menciones ningún otro valor de dinero que no esté en esta lista.\n` +
    // El precio de negociación se NOMBRA solo cuando ya se cumplió su condición.
    // Antes vivía en una tabla que el modelo leía siempre: ahí podía ofrecerlo de
    // entrada, que es regalar plata a quien iba a comprar igual.
    (contexto.ofertaSeguimiento && cot.rescate
      ? `\n🧪 PROMO DEL SEGUIMIENTO VIGENTE: ayer se le ofreció "solo por hoy" ${fmt(cot.rescate)} ` +
        `TOTAL por los ${cot.uds}, contraentrega. Si la acepta, el TOTAL a cobrar es ${fmt(cot.rescate)} ` +
        `(usalo en el cuadro y en el pedido). No ofrezcas otro descuento encima. ` +
        `El pago anticipado NO se suma a esta promo.`
      : contexto.objecionDePrecio && cot.rescate
      ? `\n💬 El cliente YA se quejó del precio, así que podés ofrecer UNA sola vez ` +
        `${fmt(cot.rescate)} como precio final PAGANDO CONTRAENTREGA, condicionado a cerrar ahora. ` +
        `No negocies un tercer precio ni encadenes rebajas.\n` +
        `⛔ Ese descuento NO es del pago anticipado: nunca digas "si pagás anticipado te lo dejo en ${fmt(cot.rescate)}". ` +
        `El anticipado conserva su propio precio; si querés nombrarlo, va aparte.`
      : `⛔ NO ofrezcas ni menciones ningún descuento: el cliente no se ha quejado del precio.`) +
    // ========================================================================
    // 🔑 EL RESCATE DEL COMBO — caso Jorge. El cliente venía por DOS, vio el total
    // y retrocedió a UNA por el flete. Antes de aceptar perder la segunda unidad se
    // ofrece el combo al precio autorizado, UNA sola vez.
    //
    // ⚠️ Se vende el TOTAL, no "$110.000 + envío": el cliente compra un total, y
    // abrir con el desglose es justo lo que le hizo ver el envío duplicado. Si
    // pregunta el desglose, se le da completo y honesto.
    // ========================================================================
    (contexto.objecionDePrecio && cot.comboDeRescate && !contexto.rescateYaOfrecido
      ? `\n\n🎯 RESCATE DEL COMBO — UNA SOLA VEZ, Y AHORA ES EL MOMENTO\n` +
        `El cliente venía por DOS y está volviendo a UNA por el precio del envío.\n` +
        `✅ Antes de aceptar que se quede con una, ofrecele LOS DOS por ` +
        `${fmt(cot.comboDeRescate.rescate)} TOTAL puestos en ${cot.ciudad}, contraentrega.\n` +
        `✅ Decilo como TOTAL FINAL ("los dos te quedan en ${fmt(cot.comboDeRescate.rescate)} en total"), ` +
        `no como "${fmt(fletes.PROMO_2_UNIDADES)} + envío".\n` +
        `✅ Es un esfuerzo final para cerrar los dos, condicionado a cerrar ahora.\n` +
        `⛔ Si lo rechaza, NO insistas: cerrá la unidad que quiere sin volver a mencionarlo.\n` +
        `⛔ NO ofrezcas un tercer precio ni combines este con otro descuento.`
      : "") +
    aviso
  );
}

// ---------------------------------------------------------------------------
// ETAPA 5 — VALIDAR LA RESPUESTA ANTES DE QUE SALGA
// ---------------------------------------------------------------------------

// ⚠️ EXTRAER DINERO SIN CONFUNDIRLO CON DIRECCIONES NI TELÉFONOS.
//
// Una dirección colombiana está llena de números ("Cr 20 12328", "Calle 34
// #12-45") y un celular tiene 10 dígitos. Si el validador los toma por precios,
// bloquea mensajes buenos — y un validador que da falsas alarmas se apaga.
//
// Se reconoce dinero por SEÑAL EXPLÍCITA:
//   · con signo:        $83.000 · $ 83000
//   · con "mil":        83 mil · 83mil · $83 mil
//   · miles separados:  83.000 · 155.000  (el punto de millar es señal fuerte)
// Y se descartan los que vienen con marca de dirección o de teléfono.
const RE_DIRECCION_CERCA = /(?:calle|cll|cl|carrera|cra|kra|kr|diagonal|diag|transversal|tv|avenida|av|manzana|mz|casa|apto|apartamento|torre|bloque|interior|lote|km|kil[oó]metro)\s*\.?\s*$/i;

function extraerImportes(texto) {
  const t = String(texto == null ? "" : texto);
  const encontrados = [];

  const agregar = (valor, crudo, indice) => {
    if (!Number.isFinite(valor)) return;
    // Un precio de esta operación vive entre $10.000 y $500.000. Fuera de ese
    // rango es un número que no es dinero de una cotización.
    if (valor < 10000 || valor > 500000) return;
    encontrados.push({ valor, crudo, indice });
  };

  // 1) "83 mil" / "$83 mil" / "83mil"
  for (const m of t.matchAll(/\$?\s?(\d{1,3})\s*mil\b/gi)) {
    agregar(Number(m[1]) * 1000, m[0], m.index);
  }

  // 2) con signo de pesos, con o sin separadores
  for (const m of t.matchAll(/\$\s?(\d{1,3}(?:[.,]\d{3})+|\d{4,6})/g)) {
    agregar(Number(String(m[1]).replace(/[.,]/g, "")), m[0], m.index);
  }

  // 3) miles con separador, sin signo ("queda en 83.000")
  for (const m of t.matchAll(/(?<![\d.,$])(\d{1,3}(?:[.,]\d{3})+)(?![\d.,])/g)) {
    const antes = t.slice(Math.max(0, m.index - 24), m.index);
    // "Calle 34.000" no existe, pero una dirección puede traer separadores raros.
    if (RE_DIRECCION_CERCA.test(antes)) continue;
    agregar(Number(String(m[1]).replace(/[.,]/g, "")), m[0], m.index);
  }

  // Se quitan duplicados por posición (los patrones se solapan a propósito).
  const vistos = new Set();
  return encontrados.filter((e) => {
    const k = e.indice + ":" + e.valor;
    if (vistos.has(k)) return false;
    vistos.add(k);
    return true;
  });
}

/**
 * Los importes autorizados para ESTE turno, CON su significado.
 *
 * 🔑 No es una lista suelta de números: cada uno tiene un rol, y el rescate solo
 * entra si se cumplen sus condiciones. Un validador que solo revisa pertenencia
 * dejaría pasar el precio de rescate ofrecido de entrada, que es exactamente
 * regalar plata a quien iba a comprar igual.
 *
 * @param {object} cot
 * @param {{objecionDePrecio?:boolean}} contexto
 */
/**
 * Qué producto rige este turno, para sembrar los precios base correctos.
 *
 * 🔴 POR QUÉ HACE FALTA (28-sep, segundo producto): el validador sembraba SIEMPRE
 * los precios del impermeable ($59.900 y $110.000). En un hilo de
 * intercomunicadores eso hacía dos daños a la vez:
 *   · el bot NO podía decir $99.900 —el precio del combo publicitado— porque no
 *     estaba autorizado, así que el validador se lo borraba del mensaje;
 *   · y SÍ podía decir $110.000, que es el combo de DOS IMPERMEABLES, en una
 *     conversación sobre intercomunicadores.
 *
 * Se mira primero el contexto (que lo sabe incluso sin cotización, porque el
 * primer mensaje presenta el combo antes de tener ciudad) y después la cotización.
 */
function productoDelTurno(cot, contexto = {}) {
  const id = contexto.producto || (cot && cot.productoId) || catalogo.PRODUCTO_POR_DEFECTO;
  return catalogo.de(id) || catalogo.de(catalogo.PRODUCTO_POR_DEFECTO);
}

function importesAutorizados(cot, contexto = {}) {
  const mapa = new Map();
  const poner = (valor, rol) => {
    if (Number.isFinite(Number(valor)) && Number(valor) > 0) mapa.set(Number(valor), rol);
  };

  const ficha = productoDelTurno(cot, contexto);

  // El precio base del producto se puede decir siempre: no depende del destino.
  if (ficha && ficha.precios) {
    // Producto con tabla de precios propia (el V10). Se autorizan SUS precios y
    // nada más: el combo de impermeables no existe en esta conversación.
    // 📻 Todos los precios de la tabla, no solo 1 y 2: los radios tienen 3.
    for (const [n, v] of Object.entries(ficha.precios)) {
      poner(v, `precio base de ${n} ${ficha.nombreCorto}`);
    }
    // 11-dic: en un chat de un intercomunicador se puede nombrar el combo del
    // OTRO modelo (el cliente vio $99.900 del V10 hablando del Q58).
    const otroId = { intercom_v10_2x: "intercom_q58_max", intercom_q58_max: "intercom_v10_2x" }[ficha.id];
    const otro = otroId && catalogo.de(otroId);
    if (otro && otro.precios && otro.precios[2] && !mapa.has(Number(otro.precios[2]))) {
      poner(otro.precios[2], `precio base del combo de 2 ${otro.nombreCorto} (el otro modelo)`);
    }
  } else {
    poner(fletes.PRECIO_PRODUCTO, "precio base del conjunto");
    poner(fletes.PROMO_2_UNIDADES, "precio base de dos conjuntos");
  }

  if (cot && cot.ok) {
    poner(cot.producto, "producto de la cotización");
    poner(cot.envio, "envío de la cotización");
    poner(cot.total, "total de la cotización");
    const ant = infoPagoAnticipado(cot.total);
    if (ant) {
      poner(ant.totalAnticipado, "total con pago anticipado");
      poner(ant.descuento, "descuento por pago anticipado");
    }
    if (cot.ahorro) poner(cot.ahorro, "ahorro del combo");
    // ⚠️ El rescate SOLO si el cliente ya objetó el precio. Es la condición de
    // la política vigente, y acá es donde se hace cumplir.
    if (contexto.objecionDePrecio && cot.rescate) {
      poner(cot.rescate, "precio de negociación autorizado");
    }
    // 🔑 El combo de DOS al precio de rescate, para el turno donde el cliente
    // retrocedió a una por precio. Solo con objeción, y solo si NO se ofreció ya:
    // el dueño lo pidió explícito, una sola vez y sin regatear en bucle.
    if (contexto.objecionDePrecio && cot.comboDeRescate && !contexto.rescateYaOfrecido) {
      poner(cot.comboDeRescate.rescate, "los DOS al precio de rescate autorizado");
    }
  } else if (cot && cot.motivo === "dificil_con_tarifa" && cot.destino) {
    poner(cot.destino.totalConfirmado, "total confirmado de difícil acceso");
  }

  return mapa;
}

// ============================================================================
// 🔴 VALIDAR EL SIGNIFICADO, NO LA PERTENENCIA (revisión 26-sep)
//
// LO QUE SE ENCONTRÓ: `validarRespuesta` daba ok:true a esto, para Cali:
//
//     "El producto vale $22.100 y el envío $59.900. Total $82.000."
//
// Los tres números son los correctos. Están los tres en el mapa de autorizados.
// Y el mensaje es un disparate: dice que el producto cuesta $22.100 y que el
// envío cuesta $59.900, o sea el envío casi triplicando el producto.
//
// También pasaba esto, sin destino ninguno:
//
//     "Total con envío incluido: $59.900"
//
// $59.900 es el precio base del producto, así que "pertenecía". Pero la frase
// afirma que ESE es el total CON envío, que es falso en todo el país y le dice al
// cliente que el envío es gratis.
//
// 🔑 El mapa de autorizados YA guardaba el rol de cada importe ("producto de la
// cotización", "envío de la cotización"). La validación simplemente no lo usaba:
// preguntaba "¿está este número en la lista?" en vez de "¿está haciendo de lo que
// dice que hace?". Eso es lo que se corrige acá.
// ============================================================================

// Minúsculas y sin tildes CONSERVANDO LA LONGITUD: los índices tienen que seguir
// apuntando al mismo lugar del texto original. `normalize("NFD")` no sirve acá
// porque cambia el largo y desalinea todas las posiciones.
const aplanarIgualLargo = (s) =>
  String(s == null ? "" : s)
    .toLowerCase()
    .replace(/[áàäâ]/g, "a")
    .replace(/[éèëê]/g, "e")
    .replace(/[íìïî]/g, "i")
    .replace(/[óòöô]/g, "o")
    .replace(/[úùüû]/g, "u")
    .replace(/ñ/g, "n");

// ── ETIQUETAS FUERTES: sustantivos. Nombran el rol sin ambigüedad ──────────
const ETIQUETAS_ROL = [
  { rol: "envio", patron: /envio|flete|domicilio|transportadora|despacho|mensajeria/g },
  {
    rol: "producto",
    // 🔑 28-SEP: se agregaron las palabras del intercomunicador. Sin ellas, en un
    // hilo de V10 la frase "los intercomunicadores quedan en $99.900 + envío" no
    // tenía ninguna etiqueta reconocible, así que el rol salía null y el
    // validador no podía comprobar que el número estuviera haciendo de producto.
    //
    // ⛔ "combo" NO entra a propósito: en impermeables el combo de dos se comunica
    // como TOTAL con envío incluido ("el combo queda en $137.000"), así que
    // etiquetarlo como producto marcaría en falso mensajes correctos del flujo
    // que ya funciona.
    patron: /producto|conjuntos?|trajes?|impermeables?|prenda|cada uno|c\/u|precio base|intercomunicador(?:es)?|intercoms?|v10|radios?|walkies?|cajas?/g,
  },
  { rol: "total", patron: /total|todo junto|a pagar/g },
  { rol: "ahorro", patron: /ahorr\w*/g },
  {
    rol: "descuento",
    patron: /descuento|rebaja|precio final|te lo dejo|se lo dejo|ultimo precio|lo dejamos en/g,
  },
];

// ── ETIQUETAS DÉBILES: verbos ─────────────────────────────────────────────
//
// 🔑 "vale", "cuesta" y "queda" NO nombran un rol: lo nombra su sujeto. En "El
// conjunto cuesta $59.900" el rol es PRODUCTO, y el verbo solo está más cerca del
// número. Tomarlos como "total" marcaba en falso una frase perfectamente correcta.
//
// Por eso un sustantivo en la misma ventana SIEMPRE le gana a un verbo, aunque
// quede más lejos. El verbo solo decide cuando no hay ningún sustantivo.
const ETIQUETAS_DEBILES = [
  { rol: "total", patron: /vale|valen|cuesta|cuestan|queda|quedan|sale|salen|pagas|pagarias|pagaria/g },
];

// Después del número, la etiqueta solo "cuenta" si viene pegada por un conector:
// "$22.100 de envío" o "$59.900 el conjunto". Sin esto, "$22.100 y el envío
// $59.900" le colgaría la etiqueta "envío" al primer número, que es del otro.
const RE_CONECTOR_POSTERIOR = /^\s*(?:de|del|el|la|los|las|en|por|para)\s+/;

/**
 * Qué dice el texto que ES cada importe.
 *
 * @returns {Array<{valor:number, crudo:string, indice:number, rol:string|null, etiqueta:string|null}>}
 */
function rolesEnTexto(texto, importes) {
  const plano = aplanarIgualLargo(texto);
  const lista = importes || extraerImportes(texto);

  return lista.map((imp) => {
    const fin = imp.indice + String(imp.crudo).length;

    // ── 0) "$59.900 + envío" NUNCA es un total ─────────────────────────────
    //
    // 🔑 28-SEP. La frase "una sola unidad queda en $59.900 + envío" se rechazaba:
    // el verbo "queda" la etiquetaba como TOTAL, y $59.900 no es un total válido
    // en ninguna parte del país. Pero la frase es CORRECTA y es exactamente la
    // que hay que decir cuando todavía no se sabe la ciudad.
    //
    // El "+ envío" pegado al número es la señal más clara que existe de que ese
    // número es el PRODUCTO y que el envío va aparte. Gana sobre cualquier otra
    // etiqueta, incluido el verbo de adelante.
    const siguiente = plano.slice(fin, fin + 44);
    // "$59.900 + envío" — el número es el producto y el envío va aparte.
    if (/^\s*(?:\+|mas|más|y)\s+(?:el\s+|los\s+)?(?:envio|envío|flete|domicilio)/.test(siguiente)) {
      return { ...imp, rol: "producto", etiqueta: "+ envío" };
    }
    // 🔑 "$99.900 el combo + $13.100 de envío" — la misma señal, pero con un par de
    // palabras en medio que nombran lo que se compra.
    //
    // 🔴 ESTO LO ENCONTRÉ PROBANDO A MANO, Y ERA GRAVE: la frase de arriba es
    // LITERALMENTE la que genera `lineaDePrecioV10` como redacción correcta, y el
    // validador la rechazaba. Leía "en total:" de más atrás y concluía que $99.900
    // pretendía ser el total. O sea que el código proponía una frase que su propio
    // candado borraba — y el cliente se quedaba sin el desglose.
    //
    // La estructura "A + B de envío" es inequívoca: si a un número le sigue una
    // suma con un envío, ese número es el producto. Se permiten hasta 18 caracteres
    // de letras en medio ("el combo", "los dos", "el intercomunicador") pero ningún
    // dígito, porque un dígito ahí ya sería otro importe.
    if (/^\s*[a-z\s]{0,18}\+\s*\$?\s*[\d.,]+\s*(?:de\s+)?(?:envio|envío|flete|domicilio)/.test(siguiente)) {
      return { ...imp, rol: "producto", etiqueta: "+ … de envío" };
    }

    // ── 1) La etiqueta pegada DESPUÉS del número gana ─────────────────────
    //
    // 🔑 Es la forma normal de decir un desglose en español: "$110.000 los dos
    // conjuntos + $38.000 de envío". Una etiqueta anterior puede pertenecer al
    // número anterior ("...en total: $59.900 el conjunto"), así que la de después
    // —cuando viene pegada por un conector— es la confiable.
    //
    // Condición: entre el número y la etiqueta no puede haber OTRO importe. Si
    // hay dígitos en medio, la etiqueta ya es de otro número.
    const despues = plano.slice(fin, fin + 34);
    const conector = despues.match(RE_CONECTOR_POSTERIOR);
    if (conector) {
      const resto = despues.slice(conector[0].length);
      let post = null;
      for (const { rol, patron } of ETIQUETAS_ROL) {
        patron.lastIndex = 0;
        const m = patron.exec(resto);
        if (!m) continue;
        if (/\d/.test(resto.slice(0, m.index))) continue; // hay otro importe en medio
        const distancia = conector[0].length + m.index;
        if (!post || distancia < post.distancia) post = { rol, etiqueta: m[0], distancia };
      }
      // "$110.000 los dos" — el conector se comió el artículo y queda "dos". En
      // este negocio "los dos" son los dos conjuntos, así que es el PRODUCTO.
      // Sin este caso, la etiqueta anterior ("...en total:") se le colgaba al
      // número equivocado y marcaba en falso el desglose del combo.
      if (!post && /^(?:dos|2)\b/.test(resto) && /^\s*(?:el|la|los|las)\s+/.test(despues)) {
        post = { rol: "producto", etiqueta: "los dos", distancia: conector[0].length };
      }
      if (post) return { ...imp, rol: post.rol, etiqueta: post.etiqueta };
    }

    // ── 2) Si no hay etiqueta posterior, la de antes ───────────────────────
    const antes = plano.slice(Math.max(0, imp.indice - 45), imp.indice);
    const buscarEnAntes = (tablas) => {
      let mejor = null;
      for (const { rol, patron } of tablas) {
        patron.lastIndex = 0;
        let m, ultima = null;
        while ((m = patron.exec(antes)) !== null) ultima = m;
        if (!ultima) continue;
        const distancia = antes.length - (ultima.index + ultima[0].length);
        if (!mejor || distancia < mejor.distancia) mejor = { rol, etiqueta: ultima[0], distancia };
      }
      return mejor;
    };
    // El sustantivo manda sobre el verbo, esté más cerca o más lejos.
    const fuerte = buscarEnAntes(ETIQUETAS_ROL);
    const mejor = fuerte || buscarEnAntes(ETIQUETAS_DEBILES);

    return {
      ...imp,
      rol: mejor ? mejor.rol : null,
      etiqueta: mejor ? mejor.etiqueta : null,
      // 🔑 Se marca de dónde salió el rol. Un rol sacado de un VERBO ("queda en
      // $59.900") es una suposición mucho más débil que uno sacado de un
      // sustantivo ("el total es $59.900"), y `validarRespuesta` lo usa para no
      // rechazar frases correctas. Ver "rol débil" allá abajo.
      debil: Boolean(mejor && !fuerte),
    };
  });
}

/**
 * Qué valores puede tomar cada rol en ESTE turno.
 *
 * Un rol sin valores posibles (por ejemplo "envío" en un destino de difícil
 * acceso, donde el desglose no se conoce) significa que ese rol NO se puede
 * mencionar con ningún número.
 *
 * @returns {Map<string, Set<number>>}
 */
function valoresPorRol(cot, contexto = {}) {
  const ficha = productoDelTurno(cot, contexto);
  // 🔑 Los precios base que se siembran dependen del producto del turno. Ver
  // `productoDelTurno`: sembrar los del impermeable en un hilo de V10 le prohibía
  // al bot decir $99.900 y le permitía decir $110.000, las dos cosas mal.
  const preciosBase =
    ficha && ficha.precios
      ? Object.values(ficha.precios).filter((n) => Number.isFinite(Number(n)))
      : [fletes.PRECIO_PRODUCTO, fletes.PROMO_2_UNIDADES];

  const mapa = new Map([
    ["producto", new Set(preciosBase.map(Number))],
    ["envio", new Set()],
    ["total", new Set()],
    ["ahorro", new Set()],
    ["descuento", new Set()],
  ]);
  if (!cot || !cot.ok) return mapa;

  if (Number.isFinite(Number(cot.producto))) mapa.get("producto").add(Number(cot.producto));
  // ⚠️ Si el desglose no se conoce, `envio` queda VACÍO a propósito: cualquier
  // número presentado como envío en ese destino es inventado.
  if (!cot.desgloseDesconocido && Number.isFinite(Number(cot.envio))) {
    mapa.get("envio").add(Number(cot.envio));
  }
  if (Number.isFinite(Number(cot.total))) {
    mapa.get("total").add(Number(cot.total));
    const ant = infoPagoAnticipado(cot.total);
    if (ant) {
      mapa.get("total").add(ant.totalAnticipado);
      mapa.get("descuento").add(ant.totalAnticipado);
      mapa.get("descuento").add(ant.descuento);
      mapa.get("ahorro").add(ant.descuento);
    }
  }
  if (Number.isFinite(Number(cot.ahorro)) && cot.ahorro) mapa.get("ahorro").add(Number(cot.ahorro));
  if (contexto.objecionDePrecio && cot.rescate) {
    mapa.get("descuento").add(Number(cot.rescate));
    // Un precio de negociación también se dice como total ("te queda en X").
    mapa.get("total").add(Number(cot.rescate));
  }
  // 🔑 Los DOS al precio de rescate se dicen como TOTAL: "los dos te quedan en X".
  if (contexto.objecionDePrecio && cot.comboDeRescate && !contexto.rescateYaOfrecido) {
    mapa.get("total").add(Number(cot.comboDeRescate.rescate));
    mapa.get("descuento").add(Number(cot.comboDeRescate.rescate));
  }
  return mapa;
}

const NOMBRE_ROL = {
  envio: "el envío",
  producto: "el producto",
  total: "el total",
  ahorro: "el ahorro",
  descuento: "el descuento",
};

// ============================================================================
// ¿El mensaje le está pidiendo al cliente que confirme el pedido?
//
// Es el encabezado del cuadro o el «SÍ CONFIRMO». Se mide sobre el texto sin
// tildes: acordarse de que el `\b` de JavaScript es ASCII y ya rompió cuatro
// patrones en este repositorio.
// ============================================================================
const RE_PIDE_CONFIRMACION = /confirmemos tu pedido|si confirmo/;

/** ¿Este mensaje pide la confirmación del pedido? */
function pideConfirmacion(texto) {
  return RE_PIDE_CONFIRMACION.test(sinTilde(texto));
}

/**
 * Lo que hay que aclarar antes de poder pedir una confirmación.
 *
 * 🔑 Se usa cuando el modelo intentó pedir «SÍ CONFIRMO» sin una cotización válida:
 * en vez de mandar el cuadro sin total, se le dice al cliente QUÉ falta. Callar el
 * dato y pedir la confirmación igual es lo que produjo el resumen sin monto.
 */
function faltaParaConfirmar(cot) {
  const motivo = (cot && cot.motivo) || "";
  if (motivo === "sin_destino") {
    return "¡Casi listo! Solo me falta un dato para darte el total exacto: ¿para qué ciudad sería el envío? 📦";
  }
  if (motivo === "varios_destinos") {
    return "¡Casi listo! Para darte el total exacto, ¿a cuál de esas ciudades sería el envío? 📦";
  }
  if (motivo === "cantidad_ambigua") {
    return "¡Casi listo! Antes de confirmarte el total, ¿cuántos conjuntos querés llevar? 🏍️";
  }
  if (motivo === "ambiguo") {
    return (
      "¡Casi listo! Ese nombre de municipio existe en varios departamentos. " +
      "¿En qué departamento queda, para darte el total exacto? 📦"
    );
  }
  return (
    "Antes de confirmar quiero darte el total exacto, así que lo estoy revisando " +
    "para no darte un número equivocado. Te escribo en un momento 🙌"
  );
}

/**
 * Revisa el mensaje que produjo el modelo ANTES de enviarlo.
 *
 * Comprueba cinco cosas distintas:
 *   1. que todo importe mencionado esté autorizado
 *   2. 🔑 que cada importe esté haciendo DE LO QUE EL TEXTO DICE que hace
 *   3. que las sumas que afirme el texto cuadren (A + B = C)
 *   4. que no aparezca un total ni un envío cuando no hay destino
 *   5. 🔑 y que un mensaje que PIDE CONFIRMAR traiga el total — por ausencia
 *
 * @returns {{ok:boolean, problemas:Array<{tipo:string, detalle:string}>, importes:Array}}
 */
function validarRespuesta(texto, cot, contexto = {}) {
  const problemas = [];
  const importesCrudos = rolesEnTexto(texto, extraerImportes(texto));
  const autorizados = importesAutorizados(cot, contexto);
  const porRol = valoresPorRol(cot, contexto);

  // ========================================================================
  // 🔑 UN ROL SACADO DE UN VERBO NO PUEDE CONTRADECIR UN PRECIO DE CATÁLOGO
  //
  // 🔴 DE DÓNDE SALE (28-sep). Esta frase —que es LITERALMENTE la que pidió el
  // dueño para el V10— se estaba rechazando:
  //
  //     "Uno queda en $59.900; si necesitas dos, el combo queda en $99.900"
  //
  // El motivo: "queda" es una etiqueta débil que apunta al rol TOTAL, y sin
  // destino no hay ningún total válido. Pero la frase no afirma ningún total:
  // dice el precio de catálogo de cada opción, que es verdad siempre y no
  // depende de la ciudad.
  //
  // Así que cuando el rol vino de un VERBO (no de un sustantivo) y el número es
  // exactamente un precio base del producto, el rol se corrige a "producto".
  //
  // ⛔ Lo que NO se relaja: "Total con envío incluido: $59.900" sigue rechazado,
  // porque ahí "Total" es un SUSTANTIVO y el rol no es débil. Esa distinción es
  // la que mantiene en pie la corrección del 26-sep.
  // ========================================================================
  const fichaRoles = productoDelTurno(cot, contexto);
  const basesDelProducto =
    fichaRoles && fichaRoles.precios
      ? Object.values(fichaRoles.precios).map(Number)
      : [Number(fletes.PRECIO_PRODUCTO), Number(fletes.PROMO_2_UNIDADES)];

  const importes = importesCrudos.map((imp) =>
    imp.debil && imp.rol === "total" && basesDelProducto.includes(imp.valor)
      ? { ...imp, rol: "producto", etiqueta: `${imp.etiqueta} (precio de catálogo)` }
      : imp
  );

  // ========================================================================
  // 🔑 LA COMPROBACIÓN DE SIGNIFICADO
  //
  // Acá es donde "El producto vale $22.100 y el envío $59.900" deja de pasar:
  // los dos números existen, pero están intercambiados de rol.
  // ========================================================================
  for (const imp of importes) {
    if (!imp.rol) continue;
    const posibles = porRol.get(imp.rol);
    if (!posibles) continue;

    if (posibles.size === 0) {
      // El rol no tiene ningún valor posible en este turno.
      problemas.push({
        tipo: cot && cot.ok && cot.desgloseDesconocido && imp.rol === "envio"
          ? "desglose_inventado"
          : "rol_sin_valor",
        valor: imp.valor,
        detalle:
          `presenta ${fmt(imp.valor)} como ${NOMBRE_ROL[imp.rol] || imp.rol} ("${imp.etiqueta}") y en ` +
          `este turno no hay ningún valor válido para eso` +
          (cot && cot.ok && cot.desgloseDesconocido
            ? `: en ${cot.ciudad} solo está confirmado el TOTAL (${fmt(cot.total)}), el desglose no se conoce`
            : ""),
      });
      continue;
    }

    if (!posibles.has(imp.valor)) {
      problemas.push({
        tipo: "rol_equivocado",
        valor: imp.valor,
        detalle:
          `dice que ${fmt(imp.valor)} es ${NOMBRE_ROL[imp.rol] || imp.rol} ("${imp.etiqueta}"), y ` +
          `${NOMBRE_ROL[imp.rol] || imp.rol} es ${[...posibles].map((v) => fmt(v)).join(" o ")}`,
      });
    }
  }

  for (const imp of importes) {
    if (!autorizados.has(imp.valor)) {
      problemas.push({
        tipo: "importe_no_autorizado",
        valor: imp.valor,
        detalle:
          `dijo ${fmt(imp.valor)} ("${imp.crudo}") y no es ninguno de los valores validados` +
          (autorizados.size
            ? `: ${[...autorizados.entries()].map(([v, r]) => `${fmt(v)} (${r})`).join(", ")}`
            : " (no hay cotización válida para este turno)"),
      });
    }
  }

  // ========================================================================
  // Sin destino no puede aparecer un total ni un envío. El precio base sí.
  //
  // 🔑 Y acá el rol es decisivo, no el número: "Total con envío incluido:
  // $59.900" usa el precio base del producto, así que por PERTENENCIA pasaba.
  // Lo que está mal no es el número, es lo que afirma que ese número es.
  // ========================================================================
  if (cot && !cot.ok && (cot.motivo === "sin_destino" || cot.motivo === "varios_destinos")) {
    // Los precios base del producto de ESTE turno, no siempre los del impermeable:
    // en un hilo de V10 el precio que sí se puede decir sin destino es $59.900 o
    // $99.900, no $110.000.
    const fichaTurno = productoDelTurno(cot, contexto);
    const basesPermitidas =
      fichaTurno && fichaTurno.precios
        ? Object.values(fichaTurno.precios).map(Number)
        : [fletes.PRECIO_PRODUCTO, fletes.PROMO_2_UNIDADES];
    for (const imp of importes) {
      const esPrecioBase = basesPermitidas.includes(imp.valor);
      const rolProhibido = imp.rol === "total" || imp.rol === "envio";
      if (!esPrecioBase || rolProhibido) {
        problemas.push({
          tipo: "total_sin_destino",
          valor: imp.valor,
          detalle: rolProhibido
            ? `presenta ${fmt(imp.valor)} como ${NOMBRE_ROL[imp.rol]} ("${imp.etiqueta}") sin saber a dónde ` +
              `se despacha: el envío todavía no se puede sumar`
            : `dio ${fmt(imp.valor)} sin saber a dónde se despacha`,
        });
      }
    }
  }

  // ========================================================================
  // ⛔ NO SE DICE QUE EL ENVÍO ESTÁ INCLUIDO NI QUE ES GRATIS
  //
  // 🔴 DE DÓNDE SALE (28-sep, al agregar el V10). El dueño lo pidió dos veces y
  // en mayúsculas: "El envío NO está incluido en ninguno de esos precios" y "NO
  // ofrecer envío gratis". Y al probar el validador encontré que esto pasaba
  // limpio:
  //
  //     "El combo de 2 intercomunicadores sale $99.900 con envío incluido"
  //
  // Pasaba porque $99.900 SÍ es un importe autorizado y el sustantivo
  // "intercomunicadores" lo etiquetaba como producto. O sea: el número estaba
  // bien y la afirmación era falsa. Es el mismo tipo de error que costó la
  // corrección del 26-sep ("Total con envío incluido: $59.900").
  //
  // 🔑 La regla: la frase "con envío incluido" solo es verdad al lado del TOTAL de
  // la cotización. Al lado del precio del producto es mentira, y "envío gratis" es
  // mentira siempre.
  //
  // ⚠️ SE APLICA SOLO A LOS PRODUCTOS QUE LO DECLARAN (`envioIncluido: false`),
  // que hoy es el V10. En impermeables el total de banda SÍ lleva el envío dentro
  // y hay mensajes legítimos que lo dicen; meterle esta regla ahí sería cambiar
  // reglas comerciales que funcionan, que es justo lo que se pidió no hacer.
  // ========================================================================
  const fichaEnvio = productoDelTurno(cot, contexto);
  if (fichaEnvio && fichaEnvio.envioIncluido === false) {
    const plano = sinTilde(texto);
    const afirmaGratis = /envio\s+(?:es\s+)?(?:gratis|gratuito)|gratis\s+el\s+envio|sin\s+costo\s+de\s+envio|no\s+pagas\s+(?:el\s+)?envio|envio\s+sin\s+costo/.test(plano);
    const afirmaIncluido = /(?:con|incluye|incluido|incluida|incluyendo)\s*(?:el\s+)?envio|envio\s+(?:ya\s+)?inclu/.test(plano);

    if (afirmaGratis) {
      problemas.push({
        tipo: "promete_envio_gratis",
        detalle:
          `dice que el envío es gratis, y el ${fichaEnvio.nombreCorto} se cobra con el envío ` +
          `aparte según el destino. Nunca se ofrece envío gratis`,
      });
    } else if (afirmaIncluido) {
      // Solo vale al lado del total de verdad. Si no hay cotización, no hay total
      // posible, así que la frase es falsa por definición.
      const posiblesTotal = porRol.get("total");
      const loDiceDelTotal =
        cot && cot.ok && importes.some((i) => posiblesTotal && posiblesTotal.has(i.valor) && i.valor === Number(cot.total));
      if (!loDiceDelTotal) {
        problemas.push({
          tipo: "envio_incluido_falso",
          detalle:
            `dice que el envío está incluido sin estar al lado del total real` +
            (cot && cot.ok ? ` (${fmt(cot.total)})` : " (todavía no hay total: falta el destino)") +
            `. El precio del ${fichaEnvio.nombreCorto} NO incluye el envío`,
        });
      }
    }
  }

  // ========================================================================
  // 🔴 NO SE PIDE CONFIRMAR UN RESUMEN SIN TOTAL — caso 26-sep, 13:16
  //
  // LO QUE LE LLEGÓ AL CLIENTE: el cuadro completo, con sus datos, terminando en
  // **"TOTAL a pagar al recibir"** sin ninguna cifra, y aun así pidiéndole
  // «SÍ CONFIRMO». Se le pidió confirmar un pedido sin decirle cuánto paga.
  //
  // 🔎 EL MECANISMO, comprobado con `depurarImportes`: el modelo escribió el cuadro
  // con $85.000 (el total que el cliente venía viendo), pero la cotización ya se
  // había pasado sola a Bello/$83.000, así que la validación rechazó ese importe.
  // El rescate por depuración partió la línea en "TOTAL a pagar al recibir" y
  // "$85.000", tiró la cifra, y el resto del cuadro volvió a validar —porque ya no
  // quedaba ningún número que contradecir— y salió mutilado.
  //
  // 🔑 POR QUÉ HACÍA FALTA ESTA COMPROBACIÓN Y NO OTRA. Las cuatro de arriba son
  // bucles sobre los importes ENCONTRADOS: validan por PRESENCIA. Un resumen sin
  // cifras da `importes = []`, ningún bucle itera y el mensaje pasa por vacío. Esta
  // es la única que valida por AUSENCIA: si el mensaje pide confirmar, el total
  // tiene que estar, y tiene que ser el de ESTE destino y ESTA cantidad.
  //
  // ⚠️ No quita ninguna validación: agrega una. Los pedidos que de verdad no cuadran
  // se siguen frenando igual.
  // ========================================================================
  if (pideConfirmacion(texto)) {
    const posiblesTotal = porRol.get("total");
    const traeElTotal = importes.some(
      (i) => i.rol === "total" && posiblesTotal && posiblesTotal.has(i.valor)
    );
    if (!traeElTotal) {
      problemas.push({
        tipo: "resumen_sin_total",
        detalle:
          "pide confirmar el pedido sin decir el total" +
          (cot && cot.ok
            ? ` de ${cot.ciudad} para ${cot.uds === 2 ? "dos conjuntos" : `${cot.uds} conjunto${cot.uds > 1 ? "s" : ""}`} (${fmt(cot.total)})`
            : ": no hay una cotización válida para este turno") +
          ". No se le puede pedir «SÍ CONFIRMO» a alguien sin decirle cuánto paga",
      });
    }
  }

  // Las sumas que el texto afirme tienen que cuadrar. Es lo que falló en Palmira:
  // $59.900 + $23.100 = $83.000, y el mensaje decía $83.100.
  for (const m of String(texto || "").matchAll(
    /(\$?\s?\d{1,3}(?:[.,]\d{3})+)\s*(?:\+|más|mas)\s*(\$?\s?\d{1,3}(?:[.,]\d{3})+)\s*(?:=|son|da|queda en|quedan en|total)\s*(\$?\s?\d{1,3}(?:[.,]\d{3})+)/gi
  )) {
    const n = (s) => Number(String(s).replace(/[^\d]/g, ""));
    const a = n(m[1]), b = n(m[2]), c = n(m[3]);
    if (a + b !== c) {
      problemas.push({
        tipo: "suma_que_no_cierra",
        detalle: `dijo ${fmt(a)} + ${fmt(b)} = ${fmt(c)}, y da ${fmt(a + b)}`,
      });
    }
  }

  // 11-dic (Medellín): "si lo pagas anticipado, te lo puedo dejar en
  // $79.000", cuando anticipado ya era $77.000. El descuento de cierre es sobre
  // el precio CONTRAENTREGA; el anticipado tiene su propio precio. Si una frase
  // ata el precio de rescate al pago anticipado, se quita.
  if (contexto.objecionDePrecio && cot && cot.rescate) {
    // Se mira por tramo (cortado en emojis y en " y " / " o "), no por oración:
    // "$79.000 pagando al recibir 🙌 y si pagás por Nequi queda en $77.000" está bien.
    const tramos = enOraciones(texto).flatMap(({ cuerpo }) =>
      cuerpo.split(/\p{Extended_Pictographic}|\s+[yo]\s+/iu)
    );
    for (const tramo of tramos) {
      const plano = tramo.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      const conRescate = extraerImportes(tramo).some((x) => Number(x.valor) === Number(cot.rescate));
      if (conRescate && /anticipad|adelantad|nequi|daviplata|bre-?b|transferen/.test(plano)) {
        problemas.push({ tipo: "rescate_atado_al_anticipado", detalle: tramo.trim().slice(0, 120) });
      }
    }
  }
  return { ok: problemas.length === 0, problemas, importes };
}

// ============================================================================
// ✂️ QUITAR SOLO EL IMPORTE MALO, EN VEZ DE TIRAR LA RESPUESTA ENTERA
//
// 🔴 DE DÓNDE SALE: cuando la etapa 5 rechazaba una respuesta, se reemplazaba
// TODO por la línea de precio o por un "te escribo enseguida". El cliente que
// preguntó por las tallas perdía la explicación de las tallas, que estaba bien.
//
// Y escalar a un humano cada vez que aparece un número mal no resuelve la
// conversación: la deja esperando a una persona por algo que el propio texto ya
// contestaba.
//
// 🔑 La mayoría de estas respuestas son buenas salvo UNA frase. Se quita esa
// frase —o esa cláusula— y se conserva el resto. La intervención humana queda
// para lo que de verdad necesita verificación.
// ============================================================================

const ES_FIN_DE_ORACION = (ch) => ch === "." || ch === "!" || ch === "?" || ch === "\n";
const esSeparadorDeMiles = (t, i) =>
  (t[i] === "." || t[i] === ",") && /\d/.test(t[i - 1] || "") && /\d/.test(t[i + 1] || "");

/** Parte en oraciones sin romper "$82.000". Mismo criterio que promesas.js. */
function enOraciones(texto) {
  const t = String(texto == null ? "" : texto);
  const fuera = [];
  let cuerpo = "";
  let i = 0;
  while (i < t.length) {
    if (ES_FIN_DE_ORACION(t[i]) && !esSeparadorDeMiles(t, i)) {
      let cierre = "";
      while (i < t.length && ES_FIN_DE_ORACION(t[i]) && !esSeparadorDeMiles(t, i)) {
        cierre += t[i];
        i++;
      }
      fuera.push({ cuerpo, cierre });
      cuerpo = "";
      continue;
    }
    cuerpo += t[i];
    i++;
  }
  if (cuerpo !== "") fuera.push({ cuerpo, cierre: "" });
  return fuera;
}

const RE_CLAUSULA_IMPORTE = /(\s+(?:y|e|pero|aunque|adem[aá]s|tambi[eé]n|con|porque|as[ií] que)\s+|,\s*|;\s*|:\s*)/i;

/**
 * Devuelve el texto sin las partes que llevan importes no autorizados.
 *
 * @returns {{texto:string, quitadas:string[]}}
 */
function depurarImportes(texto, cot, contexto = {}) {
  const quitadas = [];
  const limpio = (pedazo) => validarRespuesta(pedazo, cot, contexto).ok;

  const salida = enOraciones(texto)
    .map(({ cuerpo, cierre }) => {
      if (!cuerpo.trim() || limpio(cuerpo)) return cuerpo + cierre;
      // El rescate atado al anticipado no se arregla quitando un pedazo: cae entera.
      if (validarRespuesta(cuerpo, cot, contexto).problemas.some((p) => p.tipo === "rescate_atado_al_anticipado")) {
        quitadas.push(cuerpo.trim());
        return " ";
      }
      if (cierre.includes("\n")) cierre = cierre.replace(/\n+/g, "");

      // La oración tiene algo mal: se intenta salvar cláusula por cláusula antes
      // de descartarla. "Las tallas van de S a 3XL y cada conjunto sale en
      // $70.000" conserva la primera mitad, que es la que contestaba la pregunta.
      const pedazos = cuerpo.split(RE_CLAUSULA_IMPORTE);
      const buenos = [];
      for (let i = 0; i < pedazos.length; i += 2) {
        const pedazo = pedazos[i];
        if (!pedazo || !pedazo.trim()) continue;
        if (limpio(pedazo)) buenos.push(pedazo.trim());
        else quitadas.push(pedazo.trim());
      }
      // 11-dic: rescatar pedazos sueltos armaba frases rotas ("¡Excelente
      // elección!Arauca), pagas al recibir"). Un pedazo se conserva solo si se
      // sostiene solo: 4+ palabras y paréntesis parejos. Si no, cae la oración.
      const seSostiene = (p) =>
        p.split(/\s+/).filter(Boolean).length >= 4 &&
        (p.match(/\(/g) || []).length === (p.match(/\)/g) || []).length;
      if (buenos.length === 0 || !buenos.every(seSostiene)) {
        buenos.forEach((b) => quitadas.push(b));
        // Se deja un separador: si no, la oración siguiente quedaba pegada a la
        // anterior ("¡Buenísimo!Si prefieres...").
        return " ";
      }
      return " " + buenos.join(", ") + (cierre || ".");
    })
    .join("");

  return {
    texto: salida
      .replace(/\s+/g, " ")
      .replace(/\s+([.,!?])/g, "$1")
      // 20-dic: "…a Bogotá.Te ahorrás": al unir pedazos se perdía el espacio.
      .replace(/([.!?])(?=[A-ZÁÉÍÓÚÑ¡¿])/g, "$1 ")
      .trim(),
    quitadas,
  };
}

// ---------------------------------------------------------------------------
// ETAPA 6 — EL PEDIDO NO PUEDE CONTRADECIR LA COTIZACIÓN
// ---------------------------------------------------------------------------
// ============================================================================
// 🔴 LA CANTIDAD TAMBIÉN TIENE QUE CUADRAR (revisión 26-sep)
//
// LO QUE SE ENCONTRÓ: `verificarPedido` daba ok:true a una cotización de DOS
// conjuntos con un pedido que decía `unidades: 1`, porque el total y la ciudad
// coincidían. Solo comparaba esas dos cosas.
//
// 🔑 Y es un error que se paga dos veces: si el pedido dice una unidad y el
// cliente pagó dos, se despacha UN conjunto contra un recaudo de dos —el cliente
// reclama en la puerta— y además el inventario queda mal contado. Que el total
// coincida no significa que el pedido sea el mismo pedido.
// ============================================================================

// El modelo a veces mete la cantidad dentro del campo de la talla:
// "2 unidades en talla XL". El guion ahora lo prohíbe, pero leerlo igual cuesta
// tres líneas y evita rechazar un combo que está bien.
const RE_CANTIDAD_EN_TALLA =
  /\b(\d{1,2}|dos|tres)\s*(?:unidades?|conjuntos?|trajes?|kits?|juegos?|piezas de conjunto)\b/i;
const PALABRA_A_NUMERO = { dos: 2, tres: 3 };

/** Las tallas que nombra el pedido. "L y M" son dos; "L" es una. */
function tallasDelPedido(order) {
  let crudo = String((order && order.talla) || "").trim();
  if (!crudo) return [];
  // Se le quita la cantidad y las palabras de relleno ("en talla") antes de leer
  // las tallas, para que "2 unidades en talla XL" deje "XL" y no basura.
  crudo = crudo
    .replace(RE_CANTIDAD_EN_TALLA, " ")
    .replace(/\b(?:en|de|talla|tallas|cada una|c\/u)\b/gi, " ")
    .trim();
  return crudo
    .split(/\s+|\s*(?:,|\/|\+|\by\b|\be\b)\s*/i)
    .map((s) => s.trim())
    .filter((s) => /^(xs|s|m|l|xl|2xl|3xl|xxl|xxxl|\d{1,2})$/i.test(s));
}

/**
 * Cuántas unidades dice el pedido.
 *
 * Se respeta el campo `unidades` si viene; si no, se deduce del texto igual que
 * `resumen.unidadesDe`, para no tener dos criterios distintos en el mismo repo.
 *
 * @returns {{uds:number, origen:string}}
 */
function unidadesDelPedido(order) {
  const explicito = Number(order && order.unidades);
  if (Number.isFinite(explicito) && explicito > 0) {
    return { uds: explicito, origen: "el campo unidades del pedido" };
  }
  // "2 unidades en talla XL" — cantidad escrita dentro del campo de la talla.
  // ⚠️ Se lee ANTES de contar tallas: si no, "XL" cuenta como una sola y un combo
  // perfectamente válido se rechazaba por cantidad.
  const enTalla = String((order && order.talla) || "").match(RE_CANTIDAD_EN_TALLA);
  if (enTalla) {
    const n = PALABRA_A_NUMERO[enTalla[1].toLowerCase()] || Number(enTalla[1]);
    if (Number.isFinite(n) && n > 0) return { uds: n, origen: "la cantidad escrita en el campo de la talla" };
  }

  const tallas = tallasDelPedido(order);
  if (tallas.length > 1) return { uds: tallas.length, origen: `las ${tallas.length} tallas del pedido` };

  // ⚠️ El texto que se mira es el del PRODUCTO, no el de la talla. Una talla
  // "2XL" contiene "2x" y el criterio heredado la contaba como DOS UNIDADES: un
  // cliente que pide una talla 2XL quedaba registrado como una venta de dos.
  const t = String((order && order.producto) || "").toLowerCase();
  if (/\b3\b|tres/.test(t)) return { uds: 3, origen: "el texto del producto" };
  if (/\b2\b|\bdos\b|x2|2x|promo 2|combo/.test(t)) return { uds: 2, origen: "el texto del producto" };

  // ⛔ NO se deduce del precio. Un total alto sugiere dos conjuntos, pero
  // sugerir no es saber: si la cantidad falta, se dice que falta y el pedido se
  // revisa. Inventarla desde el precio es justo lo que hace que un error de
  // total se convierta en un error de empaque sin que nadie lo note.
  return { uds: 1, origen: "no lo dice", incierta: true };
}

// ============================================================================
// 🔴 «MADRID» Y «MADRID, CUNDINAMARCA» SON EL MISMO DESTINO — caso Diana
//
// LO QUE PASÓ. Diana cerró: Madrid, 2 unidades 2XL, $133.000, y contestó "Si". El
// pedido quedó registrado y pendiente de despacho, pero marcado PRECIO NO CUADRA, y
// el bot le frenó el cierre y le mandó a esperar una verificación que no hacía falta.
//
// 🔎 DÓNDE NACÍA, reproducido:
//
//   fletes.normalizar("Madrid, Cundinamarca") → "MADRID CUNDINAMARCA"
//   fletes.normalizar("Madrid")               → "MADRID"
//   → distintas → ciudad_distinta → precio_no_cuadra → pendiente_revision
//
// Era una IGUALDAD DE CADENAS. El modelo escribió el departamento en el pedido
// —porque la clienta lo había dicho así— y la cotización tenía el municipio pelado,
// que es justamente como lo dejan `municipioEn` y el recorte de #171. Las dos
// representaciones eran correctas y el sistema las leyó como destinos distintos.
//
// ⚠️ POR QUÉ NO SE ARREGLA COMPARANDO EL FLETE. Lo comprobé: `bandaDe("Madrid")` y
// `bandaDe("Mosquera")` son las DOS banda A. Dos municipios distintos con el mismo
// flete existen, así que "misma tarifa" no significa "mismo destino". La tarifa se
// usa acá solo como comprobación EXTRA, nunca como criterio.
//
// 🔑 LA REGLA, semántica y no laxa. Son el mismo destino cuando:
//   · el MUNICIPIO es el mismo, una vez separado el departamento; y
//   · los departamentos no se contradicen (uno puede faltar); y
//   · el nombre NO es de los que se repiten en varios departamentos —ahí el
//     departamento ES el dato que decide el flete, y sin él no se puede afirmar
//     nada: "La Unión" no es "La Unión Nariño"; y
//   · la tarifa resuelve igual para las dos cadenas.
//
// Lo que sigue frenándose, igual que antes: municipio distinto, departamento que se
// contradice, nombre ambiguo sin departamento, y cualquier cambio de flete.
// ============================================================================

// ============================================================================
// 🔴 EL DEPARTAMENTO SE BUSCABA EN TODA LA CADENA, NO COMO SUFIJO
//
// La intención del código decía "recortar solo si va al final", pero empezaba por
// `departamentoEn(plano)`, que busca un departamento en CUALQUIER parte. Y hay
// municipios cuyo nombre CONTIENE el nombre de un departamento:
//
//   partesDelDestino("Santander de Quilichao, Cauca")
//     → departamentoEn(...) elegía "SANTANDER" (está dentro del municipio)
//     → "SANTANDER" no es sufijo, así que no se recortaba nada
//     → municipio "SANTANDER DE QUILICHAO CAUCA", con el departamento pegado
//   y contra "Santander de Quilichao" → mismoDestino = false  🔴
//
// 🔎 Y reproduciéndolo apareció una SEGUNDA familia, peor: los municipios cuyo
// nombre TERMINA en una palabra que es departamento quedaban partidos en dos:
//
//   "Puerto Boyacá"    → municipio "PUERTO"    🔴
//   "Ciudad Bolívar"   → municipio "CIUDAD"    🔴
//   "Puerto Santander" → municipio "PUERTO"    🔴
//
// 🔑 LA SOLUCIÓN, general y sin excepciones, en dos piezas:
//
//   1. El departamento separable es el que es SUFIJO COMPLETO del destino, y gana
//      el más largo: en "CUCUTA NORTE DE SANTANDER" el sufijo es
//      "NORTE DE SANTANDER" y no "SANTANDER". Eso arregla la primera familia.
//
//   2. Para COMPARAR no se usa una sola lectura, sino las lecturas POSIBLES: la
//      cadena entera y la cadena sin su sufijo de departamento. Dos destinos son el
//      mismo si comparten una lectura. Eso arregla la segunda familia sin tener que
//      saber si "Puerto" o "Puerto Boyacá" es el municipio:
//
//        "Puerto Boyacá"        → ["PUERTO BOYACA", "PUERTO"]
//        "Puerto Boyacá Boyacá" → ["PUERTO BOYACA BOYACA", "PUERTO BOYACA"]
//        comparten "PUERTO BOYACA" → mismo destino ✅
//
// ⚠️ `departamentoEn` NO se toca: la usan `municipioEn` y `senalDeDestinoPara`, que
// son el corazón de #171. Acá solo se deja de usar para esta separación.
// ============================================================================

// Los departamentos normalizados, del más largo al más corto, para que gane el
// sufijo más largo. Se deduplican porque la lista trae "cundinamarca" dos veces.
const DEPTOS_POR_LARGO = [...new Set(DEPARTAMENTOS.map((d) => fletes.normalizar(d)))].sort(
  (a, b) => b.length - a.length
);

/**
 * El departamento que es SUFIJO COMPLETO del destino normalizado, o "".
 *
 * Gana el más largo. Y nunca se devuelve si dejaría el municipio vacío: en
 * "Bogotá" el nombre ES el del departamento, y el municipio es Bogotá.
 */
function departamentoSufijoDe(plano) {
  for (const d of DEPTOS_POR_LARGO) {
    if (plano === d) return ""; // el destino ES el departamento: Bogotá
    if (!plano.endsWith(d)) continue;
    const corte = plano.length - d.length;
    // Tiene que ser una palabra completa: sin esto "VALLEDUPAR" terminaría en
    // "DUPAR"… y algo como "XCAUCA" pasaría por Cauca.
    if (plano[corte - 1] !== " ") continue;
    if (!plano.slice(0, corte).trim()) continue;
    return d;
  }
  return "";
}

/**
 * Separa un destino en municipio y departamento, sobre el nombre normalizado.
 * @returns {{municipio:string, depto:string}}
 */
function partesDelDestino(valor) {
  const plano = fletes.normalizar(valor);
  if (!plano) return { municipio: "", depto: "" };

  const depto = departamentoSufijoDe(plano);
  if (!depto) return { municipio: plano, depto: "" };
  return { municipio: plano.slice(0, plano.length - depto.length).trim(), depto };
}

/**
 * Las lecturas posibles del municipio: la cadena entera y, si termina en un
 * departamento, la cadena sin él.
 *
 * 🔑 Se devuelven LAS DOS a propósito. Con "Puerto Boyacá" no hay forma de saber si
 * el municipio es "Puerto Boyacá" o "Puerto" en el departamento de Boyacá —haría
 * falta la tabla de los 1.100 municipios—, así que no se elige: se comparan las
 * lecturas y basta con que coincida una.
 */
function lecturasDelMunicipio(plano) {
  const salida = [plano];
  const depto = departamentoSufijoDe(plano);
  if (depto) salida.push(plano.slice(0, plano.length - depto.length).trim());
  return salida.filter(Boolean);
}

/** ¿Las dos cadenas resuelven a la misma tarifa? Comprobación extra, no criterio. */
function mismaTarifa(a, b) {
  const da = resolverDestino(String(a == null ? "" : a));
  const db = resolverDestino(String(b == null ? "" : b));
  return (
    da.estado === db.estado &&
    String(da.banda || "") === String(db.banda || "") &&
    String(da.totalConfirmado == null ? "" : da.totalConfirmado) ===
      String(db.totalConfirmado == null ? "" : db.totalConfirmado)
  );
}

/**
 * ¿Las dos cadenas nombran el MISMO destino?
 *
 * Se usa para comparar la ciudad del pedido con la de la cotización. No es una
 * comparación laxa: exige que el municipio coincida y que nada se contradiga.
 */
function mismoDestino(a, b) {
  const A = fletes.normalizar(a);
  const B = fletes.normalizar(b);
  if (!A || !B) return A === B;
  if (A === B) return true;

  // 🔑 Se comparan las LECTURAS posibles, no una sola. Ver `lecturasDelMunicipio`:
  // es lo que hace que "Puerto Boyacá" y "Puerto Boyacá, Boyacá" se reconozcan sin
  // tener que decidir si el municipio es "Puerto" o "Puerto Boyacá".
  const la = lecturasDelMunicipio(A);
  const lb = lecturasDelMunicipio(B);
  const municipioComun = la.find((m) => lb.includes(m));
  if (!municipioComun) return false; // municipios distintos: cambio de destino real

  // Departamentos que se contradicen: "Mosquera Cundinamarca" no es
  // "Mosquera Nariño", y entre las dos hay un abismo de flete.
  //
  // ⚠️ El departamento se mide RELATIVO A LA LECTURA COMÚN, no con
  // `departamentoSufijoDe` sobre cada cadena. Si no, en "Ciudad Bolívar" contra
  // "Ciudad Bolívar, Antioquia" se tomaba "BOLIVAR" como departamento de la primera
  // —cuando es parte del nombre del municipio— y se leía como una contradicción con
  // "ANTIOQUIA". Lo que sobra DESPUÉS del municipio común es el departamento, y
  // ambas lecturas son prefijos de su cadena, así que esto siempre está definido.
  const deptoTras = (plano) => plano.slice(municipioComun.length).trim();
  const da = deptoTras(A);
  const db = deptoTras(B);
  if (da && db && da !== db) return false;

  // 🛡️ Nombre repetido en varios departamentos y el departamento solo en un lado:
  // no se puede afirmar que sea el mismo destino, porque el departamento es lo que
  // decide la tarifa. Se sigue marcando, como antes.
  if (fletes.departamentosPosibles(municipioComun) && !(da && db)) return false;

  return mismaTarifa(a, b);
}

// ============================================================================
// 🔴 CUANDO EL HILO YA RESOLVIÓ QUE SON EL MISMO SITIO — casos Humberto y Jhon
//
// HUMBERTO (27-sep): escribió **"santabara de pinto"**. El sistema lo entendió y le
// cotizó $85.000, él dio todos sus datos y contestó "Si". El pedido salió con
// **"Santa Bárbara de Pinto"** y la cotización tenía el texto crudo del cliente, así
// que `mismoDestino` dijo que no y quedó en PRECIO NO CUADRA.
//
// JHON (27-sep): cotizó **Arjona**, después aclaró "Yo vivo en sincerin", y el bot
// contestó —correctamente— que Sincerín es corregimiento de Arjona, manteniendo los
// $85.000. El pedido quedó como **"Sincerín, Arjona"** y se frenó igual.
//
// 🔑 LA EVIDENCIA ES EL HILO, no el parecido de las cadenas. Se aceptan como el
// mismo destino solo si se cumplen LAS CUATRO:
//
//   1. la tarifa resuelve IGUAL para las dos cadenas (mismo estado, banda y total);
//   2. ninguno de los dos municipios es de los que se repiten en varios
//      departamentos —ahí el departamento decide el flete y no se adivina—;
//   3. comparten al menos una palabra significativa: "Sincerín, Arjona" y "Arjona"
//      comparten *arjona*; "santabara de pinto" y "Santa Bárbara de Pinto"
//      comparten *pinto*. Cali y Medellín no comparten nada, así que jamás entran
//      —aunque las dos sean banda C con el mismo total—;
//   4. y el BOT nombró ese destino en el hilo, en una frase donde estaba diciendo
//      a dónde va el paquete. Los mensajes del bot pasan por la validación de
//      precio, así que no son texto arbitrario.
//
// ⚠️ ESTO NO ES FUZZY MATCHING. No hay distancia de edición ni umbral de parecido:
// hay una condición de tarifa, una de vocabulario compartido y una de evidencia
// explícita en la conversación. Sin las cuatro, el pedido se sigue frenando.
// ============================================================================

// El bot diciendo a dónde va el paquete. No alcanza con que mencione la ciudad.
const RE_BOT_HABLA_DEL_DESTINO =
  /\b(puesto en|puestos en|env[ií]o a|envi[ao]mos a|enviarlo a|para|en)\b|\b(corregimiento|pertenece|queda en|jurisdicci[oó]n|municipio de)\b/i;

// ============================================================================
// 🔴 COMPARTIR UNA PALABRA NO ES SER EL MISMO MUNICIPIO
//
// 🔎 REPRODUCIDO en la revisión de #173, y era grave:
//
//   cotización: Santa Rosa de Cabal   ·   pedido: Santa Rosa de Osos
//   elHiloResolvioElDestino(...) → true
//   verificarPedido(...)          → []   sin ningún problema  🔴
//
// Las dos están en banda E, cuestan lo mismo y comparten SANTA y ROSA. El criterio
// de "comparten al menos una palabra significativa" las daba por el mismo sitio, o
// sea que un paquete podía despacharse a otro municipio sin que nada lo marcara.
// Igual con "San Pedro de los Milagros" vs "San Pedro de Urabá" y "Puerto Colombia"
// vs "Puerto Boyacá".
//
// 🔑 EL CRITERIO GENERAL, en dos ramas, cada una con su evidencia. Ya no basta con
// compartir vocabulario: lo que DIFERENCIA a las dos cadenas tiene que estar
// explicado.
//
//   RAMA 1 — CONTENCIÓN CON RELACIÓN DECLARADA.
//   Los nombres significativos de un lado están contenidos en el otro, y el bot
//   dijo explícitamente la relación ("Sincerín es CORREGIMIENTO de Arjona"). Eso
//   cubre el caso de Jhon. No cubre "Santa Rosa de Osos" contra "Santa Rosa",
//   porque el bot nunca va a decir que Osos es corregimiento de Santa Rosa.
//
//   RAMA 2 — LA DIFERENCIA ES LA MISMA PALABRA MAL ESCRITA.
//   Todo lo compartido coincide, y lo que sobra de cada lado es una variante de
//   escritura acotada: mismo arranque de al menos 4 letras y longitudes parecidas.
//   Eso cubre "santabara de pinto" contra "Santa Bárbara de Pinto"
//   (SANTABARA / SANTABARBARA: arrancan igual en 8 letras). Y NO cubre OSOS contra
//   CABAL, que no comparten ni una letra inicial.
//
// ⚠️ NO es fuzzy matching global: la comparación de escritura se aplica SOLO al
// residuo, después de exigir que todo lo demás coincida, y sigue dentro de las
// condiciones de tarifa, ambigüedad y evidencia del bot.
// ============================================================================

// El bot declarando que un lugar PERTENECE a otro.
const RE_RELACION_DECLARADA =
  /\b(corregimiento|vereda|pertenece|queda en|jurisdicci[oó]n|municipio de|zona rural de|area rural de)\b/i;

/** ¿`corta` es una variante de escritura acotada de `larga`? */
function esVarianteDeEscritura(a, b) {
  const [corta, larga] = a.length <= b.length ? [a, b] : [b, a];
  if (!corta || !larga) return false;
  // Longitudes parecidas: la corta al menos el 70% de la larga.
  if (corta.length / larga.length < 0.7) return false;
  // Y el mismo arranque, de al menos 4 letras.
  let i = 0;
  while (i < corta.length && corta[i] === larga[i]) i++;
  return i >= 4;
}

/** Las palabras significativas de un destino: ["SINCERIN","ARJONA"]. */
function palabrasDelDestino(valor) {
  return fletes
    .normalizar(valor)
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !["DEPTO", "DEPARTAMENTO"].includes(w));
}

/**
 * ¿El hilo ya estableció que estas dos cadenas son el mismo destino?
 *
 * @param {Array} messages   la conversación
 * @param {string} delPedido la ciudad que trae el pedido
 * @param {string} deLaCotizacion la ciudad de la cotización vigente
 */
function elHiloResolvioElDestino(messages, delPedido, deLaCotizacion) {
  const a = String(delPedido || "");
  const b = String(deLaCotizacion || "");
  if (!a || !b) return false;

  // 1. misma tarifa.
  if (!mismaTarifa(a, b)) return false;

  // 2. nada ambiguo de por medio.
  const pa = partesDelDestino(a);
  const pb = partesDelDestino(b);
  if (fletes.departamentosPosibles(pa.municipio) || fletes.departamentosPosibles(pb.municipio)) {
    return false;
  }

  // 3. 🔑 La DIFERENCIA entre las dos cadenas tiene que estar explicada.
  const wa = palabrasDelDestino(a);
  const wb = palabrasDelDestino(b);
  if (!wa.length || !wb.length) return false;

  const soloEnA = wa.filter((w) => !wb.includes(w));
  const soloEnB = wb.filter((w) => !wa.includes(w));
  const compartidas = wa.filter((w) => wb.includes(w));
  if (!compartidas.length) return false;

  // RAMA 1 — contención: un lado está entero dentro del otro.
  const hayContencion = soloEnA.length === 0 || soloEnB.length === 0;
  // RAMA 2 — el residuo de cada lado es la misma palabra mal escrita.
  const esElMismoNombreMalEscrito =
    soloEnA.length > 0 &&
    soloEnB.length > 0 &&
    esVarianteDeEscritura(soloEnA.join(""), soloEnB.join(""));

  if (!hayContencion && !esElMismoNombreMalEscrito) return false;

  // 4. el bot nombró el destino del pedido, hablando de a dónde va. Y si la
  // evidencia es una CONTENCIÓN, además tiene que haber declarado la relación:
  // que un nombre contenga al otro no dice que uno pertenezca al otro.
  const exigeRelacion = hayContencion && !esElMismoNombreMalEscrito;
  return (messages || []).some((m) => {
    if (!m || m.role !== "assistant") return false;
    const texto = String(m.content || "");
    if (!RE_BOT_HABLA_DEL_DESTINO.test(texto)) return false;
    if (exigeRelacion && !RE_RELACION_DECLARADA.test(texto)) return false;
    const plano = fletes.normalizar(texto);
    return wa.every((w) => plano.includes(w));
  });
}

// ============================================================================
// 🔴 "NO CUADRA CON LA COTIZACIÓN" POR UNA CIUDAD MAL ESCRITA (9 y 10-dic)
//
// Pedidos confirmados quedaban en REVISAR y al cliente se le decía "estoy
// confirmando el valor del envío"… y nadie le volvía a escribir. La cotización
// guardaba la ciudad tal como la escribió el cliente ("Abejoral", "el municipio
// de Suárez", "Fontibon", y hasta "Y los cables") y el pedido la trae bien escrita
// ("Abejorral, Antioquia", "Bogotá (Fontibón)"). El total era el mismo.
//
// 🔑 Lo que importa no es la cadena sino el PRECIO: se re-cotiza con la ciudad del
// pedido (mismo producto, mismas unidades). Si esa ciudad se resuelve y da el MISMO
// total que la cotización validada, no hay nada que revisar.
// ============================================================================
//
// ⚠️ Mismo total NO basta si las dos ciudades son municipios reales distintos
// (Santa Rosa de Osos ≠ Santa Rosa de Cabal: misma banda, otro pueblo, y la guía
// iría al equivocado). Solo se perdona cuando la ciudad cotizada NO es un
// municipio reconocido (un typo o una frase: quedó en tarifa predeterminada) o
// cuando las dos se resuelven al MISMO municipio.
function mismaTarifaEnElDestinoDelPedido(order, cot) {
  if (!order || !cot || !cot.ok || !String(order.ciudad || "").trim()) return false;
  try {
    const dCot = resolverDestino(String(cot.ciudad || ""));
    const dPed = resolverDestino(String(order.ciudad));
    const norm = (s) =>
      String(s || "")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .trim();
    const cotNoEsMunicipio = !dCot || dCot.estado !== "reconocida";
    // Reconocidas las dos: el mismo sitio si un nombre contiene al otro
    // ("Fontibon" ⊂ "Bogotá (Fontibón)"). Osos y Cabal no se contienen.
    const a = norm(dCot && dCot.ciudad);
    const b = norm(dPed && dPed.ciudad);
    const mismoMunicipio =
      dCot && dPed && dCot.estado === "reconocida" && dPed.estado === "reconocida" &&
      a && b && (a === b || a.includes(b) || b.includes(a));
    // 11-dic: el pedido dice "Mosquera" y la cotización "MOSQUERA (Cundinamarca)":
    // el homónimo ya se resolvió al cotizar, así que es el mismo destino.
    if (
      dPed && dPed.estado === "ambiguo" && dCot && dCot.desambiguada &&
      b && a.replace(/\s*\(.*$/, "").trim() === b
    ) {
      return true;
    }
    if (!cotNoEsMunicipio && !mismoMunicipio) return false;
    const re = calcular(String(order.ciudad), "", {
      producto: cot.productoId,
      cantidad: { uds: Number(cot.uds) },
    });
    return Boolean(re && re.ok && Number(re.total) === Number(cot.total));
  } catch (e) {
    return false;
  }
}

/**
 * @returns {{ok:boolean, problemas:Array, totalEsperado:number|null}}
 */
function verificarPedido(order, cot, contexto = {}) {
  const problemas = [];
  if (!order) return { ok: true, problemas, totalEsperado: null };

  const total = Number(order.total);
  if (!Number.isFinite(total) || total <= 0) {
    problemas.push({ tipo: "total_invalido", detalle: `el pedido trae total ${JSON.stringify(order.total)}` });
    return { ok: false, problemas, totalEsperado: cot && cot.ok ? cot.total : null };
  }

  if (!cot || !cot.ok) {
    problemas.push({
      tipo: "sin_cotizacion_validada",
      detalle:
        `el pedido se guardó por ${fmt(total)} pero no hay una cotización validada para este chat` +
        (cot && cot.motivo ? ` (${cot.motivo})` : ""),
    });
    return { ok: false, problemas, totalEsperado: null };
  }

  // La ciudad del pedido tiene que ser la de la cotización: si el cliente la
  // cambió, hay que re-cotizar, no despachar con el total viejo.
  //
  // 🔑 Pero se compara el DESTINO, no la cadena. Ver `mismoDestino`: acá nacía el
  // PRECIO NO CUADRA de Diana, con "Madrid" y "Madrid, Cundinamarca".
  // 🔑 Y si no coinciden como cadenas, se mira si el HILO ya resolvió que son el
  // mismo sitio (typo que el bot corrigió, corregimiento que el bot explicó). Ver
  // `elHiloResolvioElDestino`: exige misma tarifa, vocabulario compartido y que el
  // bot lo haya nombrado como destino.
  const mismaCiudad =
    mismoDestino(order.ciudad, cot.ciudad) ||
    elHiloResolvioElDestino(contexto.messages, order.ciudad, cot.ciudad);
  // 📻 27-oct: 6 de los 7 pedidos de radios en REVISAR eran esto, con la
  // cotización "para" cosas como "enviar unpar", "el departamento" o el nombre
  // del cliente. Con ENVÍO GRATIS el precio no depende del destino, así que una
  // ciudad distinta no cambia el total: no es un problema de precio. Lo único que
  // sí importa es que el destino REAL tenga cobertura, y eso se mira aparte.
  const fichaPed = catalogo.de(cot.productoId);
  const precioCerrado = Boolean(fichaPed && catalogo.envioEsGratis(fichaPed.id));
  if (!mismaCiudad && precioCerrado) {
    const real = resolverDestino(String(order.ciudad || ""));
    if (real && (real.estado === "dificil_sin_tarifa" || real.estado === "dificil_con_tarifa")) {
      problemas.push({
        tipo: "destino_dificil",
        detalle: `el pedido va a "${order.ciudad}", que es zona de difícil acceso: confirmá cobertura antes de despachar`,
      });
    }
  } else if (!mismaCiudad && !mismaTarifaEnElDestinoDelPedido(order, cot)) {
    problemas.push({
      tipo: "ciudad_distinta",
      detalle: `el pedido va a "${order.ciudad}" y la cotización era para "${cot.ciudad}"`,
    });
  }

  // ========================================================================
  // La cantidad del pedido tiene que ser la cotizada, y las tallas tienen que
  // poder corresponder a esa cantidad.
  // ========================================================================
  const cantidadPedido = unidadesDelPedido(order);
  if (Number.isFinite(Number(cot.uds)) && cantidadPedido.uds !== Number(cot.uds)) {
    problemas.push({
      tipo: "cantidad_distinta",
      detalle:
        `el pedido es de ${cantidadPedido.uds} ${cantidadPedido.uds === 1 ? "unidad" : "unidades"} ` +
        `(según ${cantidadPedido.origen}) y la cotización validada es de ${cot.uds}, por ${fmt(cot.total)}`,
    });
  }

  // Más tallas que unidades no puede ser. Al revés SÍ: dos conjuntos de la misma
  // talla es un pedido perfectamente normal.
  const tallas = tallasDelPedido(order);
  if (tallas.length > cantidadPedido.uds) {
    problemas.push({
      tipo: "tallas_incoherentes",
      detalle:
        `el pedido nombra ${tallas.length} tallas (${tallas.join(", ")}) pero ` +
        `${cantidadPedido.uds} ${cantidadPedido.uds === 1 ? "unidad" : "unidades"}`,
    });
  }

  // El total aceptado es el de lista, el de pago anticipado (si el método es transferencia/anticipado)
  // o el de negociación SI estaba autorizado.
  const aceptados = [cot.total];
  const esAnticipado = RE_METODO_ANTICIPADO.test(String(order.pago || order.metodo || ""));
  const ant = esAnticipado ? infoPagoAnticipado(cot.total) : null;
  if (ant) aceptados.push(ant.totalAnticipado);
  if (contexto.objecionDePrecio && cot.rescate) aceptados.push(cot.rescate);
  if (!aceptados.includes(total)) {
    problemas.push({
      tipo: "total_distinto",
      detalle:
        `el pedido dice ${fmt(total)} y la cotización validada es ${fmt(cot.total)}` +
        (cot.rescate
          ? ` (negociación autorizada: ${fmt(cot.rescate)}${contexto.objecionDePrecio ? "" : ", pero el cliente no objetó el precio"})`
          : ""),
    });
  }

  return { ok: problemas.length === 0, problemas, totalEsperado: cot.total };
}

// ============================================================================
// 🔴 NO SE LE CONFIRMA AL CLIENTE UNA VENTA QUE NO SE PUEDE DESPACHAR
//
// LO QUE FALTABA (revisión 26-sep): cuando el total del pedido no cuadraba con la
// cotización, el pedido se guardaba marcado… y al cliente se le contestaba
// "¡Listo, confirmado, te lo despacho!" igual que siempre.
//
// 🔑 Eso es lo peor de los dos mundos: el cliente queda esperando un paquete a un
// precio que no podemos sostener, y el dueño tiene que llamarlo para corregirlo o
// comerse la diferencia. La marca interna no sirve de nada si al cliente ya se le
// prometió.
//
// ⚠️ Y NO se resuelve con silencio: el cliente dio sus datos y merece respuesta.
// Se reemplaza la AFIRMACIÓN de cierre por una respuesta que conserva lo que sí
// es cierto (tenemos sus datos) sin afirmar lo que no (que ya está despachado), y
// el chat pasa a manos del dueño.
// ============================================================================

// ⚠️ ESTE PATRÓN SE AMPLIÓ CON EL CASO DEL 26-SEP. No reconocía ninguna de las
// dos frases con las que se le dio la venta por cerrada a un cliente cuyo pedido
// estaba bloqueado:
//
//   "¡Excelente, Petronel! Todo listo. En cuanto la transportadora genere tu
//    número de guía, te lo estaré enviando por aquí..."
//   "Ya quedó registrado con franja verde... ¡Muchas gracias por tu compra!"
//
// Las dos le dicen al cliente que su compra está hecha. Ninguna usa las palabras
// que el patrón buscaba.
const RE_AFIRMA_CIERRE =
  /\b(confirmad[oa]|ya (qued[oó]|est[aá] listo|lo despach|te lo despach)|lo despacho|te lo despacho|sale hoy|se despacha|pedido confirmado|queda confirmado|listo tu pedido|tu pedido qued|ya lo tengo listo|en camino|todo listo|ya (lo )?registr|qued[oó] registrado|gracias por tu compra|gracias por su compra|cuando la transportadora genere|genere tu (n[uú]mero de )?gu[ií]a|te (lo )?estar[eé] enviando)\b/i;

/** ¿La respuesta le AFIRMA al cliente que la venta quedó cerrada? */
function afirmaCierre(texto) {
  return RE_AFIRMA_CIERRE.test(String(texto == null ? "" : texto));
}

/**
 * Lo que se le dice al cliente cuando el pedido quedó en revisión.
 *
 * Conserva la información útil (tenemos los datos), no promete fecha ni despacho,
 * y no lo deja sin respuesta.
 */
function respuestaEnRevision(order, { porPrecio = true } = {}) {
  const nombre = String((order && order.nombre) || "").trim().split(/\s+/)[0];
  const ciudad = String((order && order.ciudad) || "").trim();
  // 20-dic: si lo que hay que mirar NO es el precio, no se le siembra la duda del
  // valor a un cliente que ya aceptó el total.
  if (!porPrecio) {
    return (
      `${nombre ? `¡Gracias ${nombre}! ` : "¡Gracias! "}Ya tengo tus datos anotados ✅ ` +
      "El equipo revisa un último detalle de tu pedido antes de sacar la guía y te escribe por acá 🙌"
    );
  }
  return (
    `${nombre ? `¡Gracias ${nombre}! ` : "¡Gracias! "}Ya tengo tus datos anotados ✅ ` +
    `Antes de despachar estoy confirmando el valor final${ciudad ? ` del envío a ${ciudad}` : ""} ` +
    `con el equipo, para no darte un número equivocado. Te escribo en un rato con la confirmación 🙌`
  );
}

// ---------------------------------------------------------------------------
// ¿El cliente objetó el precio? Condición para liberar el precio de negociación.
// ---------------------------------------------------------------------------
const RE_OBJECION_PRECIO =
  /\b(muy caro|est[aá] caro|car[oa]s?|car[ií]simo|descuento|rebaja|m[aá]s barato|no tengo tanto|no me alcanza|mejor precio|[uú]ltimo precio|se puede menos|me lo deja|baja[rs]?|econ[oó]mico)\b/i;

// ============================================================================
// 🔴 EL RESCATE DEL COMBO NUNCA SE DISPARÓ — caso Jorge (27-sep)
//
// LO QUE PASÓ. Jorge tenía 1 unidad confirmada en Cali ($82.000), preguntó por la
// promo de dos, el bot cotizó $110.000 + $45.000 = $155.000, y él contestó:
//
//   "Pensé que era un solo envio doble no entonces si haci como estamos solo 1"
//
// El bot aceptó la caída de 2 a 1 en el acto. El rescate del combo existía, estaba
// autorizado y era rentable — y no se ofreció.
//
// 🔎 REPRODUCIDO: `hayObjecionDePrecio` no reconocía 10 de 12 frases de este tipo,
// incluida la de Jorge. El patrón solo veía variantes literales de "caro".
//
// 🔑 Y NO se arregla enumerando frases. Lo que delata la objeción es el CONTEXTO:
// el cliente venía por dos, vio el total, y retrocedió a una. Eso se detecta con
// la estructura del hilo, que es determinista, y no con un diccionario que siempre
// va a estar incompleto. Las frases sueltas ("está mucho el envío", "pensé que era
// un solo envío") se agregan como refuerzo, no como mecanismo principal.
// ============================================================================

// Quejas sobre el ENVÍO, que es lo que rompe el combo: el cliente no discute el
// producto, discute que el flete se le duplique.
const RE_QUEJA_DE_FLETE =
  /\b(un\s+solo\s+env[ií]o|un\s+env[ií]o\s+solo|doble\s+env[ií]o|dos\s+env[ií]os|mucho\s+el\s+env[ií]o|el\s+env[ií]o\s+est[aá]\s+mucho|est[aá]\s+mucho|se\s+(?:me\s+)?sube|sale\s+m[aá]s\s+barato|m[aá]s\s+barato\s+llevando|salen?\s+muy\s+car|se\s+va\s+mucho|mucho\s+m[aá]s\s+caro)\b/i;

/**
 * ¿El cliente está abandonando el combo de dos POR PRECIO?
 *
 * 🔑 Señal estructural, no de vocabulario: venía en dos y este turno vuelve a uno.
 * Da igual con qué palabras lo diga.
 *
 * @param {number} previa  las unidades que ya tenía la cotización vigente
 * @param {string} userText lo que dijo en este turno
 */
function retrocedioDeDosAUno(previa, userText) {
  if (Number(previa) < 2) return false;
  const ahora = resolverCantidad(userText || "", previa);
  return ahora.explicita === true && ahora.uds === 1;
}

/**
 * ¿Hay una objeción de precio en el hilo?
 *
 * @param {Array} mensajes
 * @param {{previaUds?:number, userText?:string}} [opciones]
 *   Con `previaUds` y `userText` se detecta además el retroceso de dos a una,
 *   que es una objeción de precio aunque el cliente no use ninguna palabra de la
 *   lista. Ver `retrocedioDeDosAUno`.
 */
function hayObjecionDePrecio(mensajes, opciones = {}) {
  const delCliente = (mensajes || []).filter((m) => m && m.role === "user");
  const porPalabras = delCliente.some(
    (m) =>
      RE_OBJECION_PRECIO.test(String(m.content || "")) ||
      RE_QUEJA_DE_FLETE.test(String(m.content || ""))
  );
  if (porPalabras) return true;

  // 🔑 La señal estructural: venía por dos y retrocedió a una.
  if (opciones && opciones.userText !== undefined) {
    if (retrocedioDeDosAUno(opciones.previaUds, opciones.userText)) return true;
  }
  return false;
}

module.exports = {
  POLITICA_VERSION,
  ciudadEsMunicipio,
  TOPE_DESCUENTO_1_UNIDAD,
  resolverDestino,
  resolverConDepartamento,
  resolverCantidad,
  dosPorTallas,
  tallasEnumeradas,
  cantidadDelHilo,
  destinoDelHilo,
  ciudadPlausible,
  departamentoEn,
  destinoPlausibleEn,
  botPidioCiudad,
  esMensajeDeDatos,
  senalDeDestinoPara,
  preguntaPorDos,
  retrocedioDeDosAUno,
  comboDeRescateDe,
  yaSeOfrecioElRescate,
  pideConfirmacion,
  faltaParaConfirmar,
  mismoDestino,
  partesDelDestino,
  elHiloResolvioElDestino,
  calcular,
  lineaDePrecio,
  bloqueDeDatos,
  ciudadesEn,
  firmaDeCondiciones,
  extraerImportes,
  importesAutorizados,
  rolesEnTexto,
  valoresPorRol,
  validarRespuesta,
  depurarImportes,
  enOraciones,
  verificarPedido,
  unidadesDelPedido,
  tallasDelPedido,
  afirmaCierre,
  respuestaEnRevision,
  hayObjecionDePrecio,
  infoPagoAnticipado,
  lineaOfertaAnticipado,
  asegurarOfertaAnticipado,
};
