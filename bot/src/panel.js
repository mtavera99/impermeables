// ============================================================================
// PANEL WEB PARA VER LAS CONVERSACIONES Y LOS PEDIDOS
//
// POR QUÉ EXISTE: el dueño preguntó "¿dónde veo los mensajes que van a entrar?"
// y la respuesta era: en ningún lado. Solo había /eventos, que es JSON técnico
// y se borra en cada despliegue. Iba a recibir clientes pagados sin poder verlos.
//
// 🔴 DOS LIMITACIONES QUE HAY QUE SABER, Y SON IMPORTANTES:
//
// 1. LOS DATOS SE BORRAN EN CADA DESPLIEGUE. El store escribe en un archivo del
//    disco de Render, que es efímero. Cada vez que se sube código, se pierden
//    las conversaciones Y LOS PEDIDOS. Para una operación real hace falta una
//    base de datos: es el pendiente más urgente que queda.
//
// 2. EL AVISO DE PEDIDO AL DUEÑO PUEDE NO LLEGAR. Un mensaje que inicia el
//    negocio (no una respuesta) solo se entrega dentro de la ventana de 24h o
//    con plantilla aprobada. Ya se comprobó: Meta aceptó un mensaje al número
//    del dueño (ok:true, con wamid) y nunca se entregó.
//    → Mientras no haya plantilla, ESTE PANEL es la forma confiable de ver los
//      pedidos. No confiar en el WhatsApp del dueño.
// ============================================================================

// La contraseña del panel. Se prefiere PANEL_TOKEN y se cae a
// WHATSAPP_VERIFY_TOKEN solo por compatibilidad: ver la explicación larga en
// server.js (el valor viejo quedó publicado en el repo, que es público).
function panelToken() {
  return process.env.PANEL_TOKEN || process.env.WHATSAPP_VERIFY_TOKEN || "";
}

const store = require("./store");
// 📷 Para reusar el visor de fotos del chat (visorDeMedia / estilos / script).
const panelChat = require("./panel-chat");
const catalogo = require("./catalogo");
const resumen = require("./resumen");
const atencion = require("./atencion");
const embudo = require("./embudo");
const saldoIA = require("./saldo-ia");
const panelApp = require("./panel-app");

const esc = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const HORA = (ms) =>
  new Date(ms).toLocaleString("es-CO", {
    timeZone: "America/Bogota",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

const fmtCOP = (n) =>
  "$" + Number(n || 0).toLocaleString("es-CO").replace(/,/g, ".");

// Tiempo transcurrido en palabras, para saber qué está caliente
function hace(ms) {
  const min = Math.floor((Date.now() - ms) / 60000);
  if (min < 1) return "ahora";
  if (min < 60) return `hace ${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return `hace ${h} h`;
  return `hace ${Math.floor(h / 24)} d`;
}

// ============================================================================
// El número del bot NO va escrito a mano.
//
// Estaba puesto a mano en dos lugares ("+57 322 7545695"). El día que el número
// cambia —y ya pasó— hay que editar el código y volver a desplegar para algo
// que es pura configuración. Peor: el panel seguiría diciendo el número viejo,
// que es justo donde el dueño va a mirar para confirmar cuál está usando.
//
// Ahora sale de BOT_WHATSAPP (en Render). Si no está, se dice "el número del
// bot" en vez de afirmar uno que puede estar equivocado.
// ============================================================================
// 🔴 Cómo se muestra un cliente SIN TELÉFONO (función username de WhatsApp).
// Su clave de conversación es un BSUID como "CO.1098944123092301". Mostrar
// "+CO.1098944123092301" no le sirve de nada al dueño: no sabe con quién habla
// ni puede llamarlo. Se muestra el nombre del perfil y el @username, y se avisa
// que no hay teléfono — porque para despachar contraentrega hace falta y se lo
// va a tener que pedir en el chat.
const RE_BSUID = /^[A-Za-z]{2}\.[A-Za-z0-9]{1,128}$/;

// ============================================================================
// 🛒 QUÉ SE VENDIÓ, EN UNA CELDA
//
// 🔴 POR QUÉ CAMBIÓ ESTA COLUMNA (28-sep). Antes decía "Talla / color", que
// alcanzaba cuando BikerPro vendía UNA sola cosa. Con dos productos eso es
// peligroso: un pedido de intercomunicadores —que no tiene talla ni color— se
// veía como " / ", o sea igual a un pedido de impermeable al que le faltaran los
// datos. El dueño lo pidió explícito: "en el panel debe ser visualmente imposible
// confundir un pedido de impermeable con uno de intercomunicador".
//
// Ahora la línea grande dice el producto y la cantidad, y la talla/color quedan
// abajo en chico — donde siguen siendo útiles para el impermeable y simplemente no
// aparecen cuando el producto no las usa.
//
// ⚠️ LOS PEDIDOS VIEJOS NO TIENEN EL CAMPO `producto`, y son todos impermeables.
// Se los trata como tal en vez de mostrarlos como "?": el panel sigue mostrando
// el historial igual que siempre, sin tocar un solo dato guardado.
// ============================================================================
function celdaDeProducto(p) {
  const id = p.producto || "impermeable";
  const ficha = catalogo.de(id);
  const etiqueta = ficha ? ficha.etiquetaPanel : `📦 ${id}`;
  const uds = Number(p.unidades) || 1;
  // La cantidad se muestra siempre, también cuando es 1: así "× 2" no es lo único
  // que llama la atención y no hay que adivinar si la ausencia significa uno.
  const titulo = `${etiqueta} × ${uds}`;

  // Talla y color solo si el producto los usa Y el pedido los trae.
  const detalle =
    ficha && ficha.pideTalla && (p.talla || p.color)
      ? `${esc(p.talla || "—")} / ${esc(p.color || "—")}`
      : "";

  return (
    `<b class="prod ${id === "impermeable" ? "prodA" : "prodB"}">${esc(titulo)}</b>` +
    (detalle ? `<div class="sub">${detalle}</div>` : "")
  );
}

function comoSeLlama(tel, conv) {
  if (!RE_BSUID.test(String(tel))) return { texto: "+" + tel, sinTelefono: false };
  const p = conv?.perfil || {};
  const nombre = p.nombre || null;
  const user = p.username ? "@" + String(p.username).replace(/^@/, "") : null;
  const etiqueta = [nombre, user].filter(Boolean).join(" · ") || "cliente sin teléfono";
  return { texto: etiqueta, sinTelefono: true };
}

function numeroDelBot() {
  const n = String(process.env.BOT_WHATSAPP || "").replace(/\D/g, "");
  if (!n) return null;
  const sinPais = n.startsWith("57") && n.length > 10 ? n.slice(2) : n;
  return sinPais.length === 10
    ? `+57 ${sinPais.slice(0, 3)} ${sinPais.slice(3)}`
    : `+${n}`;
}

function render(aviso, opciones = {}) {
  // ?todos=1 muestra todos los chats (por defecto, los 60 primeros).
  const maxChats = opciones.todos ? Infinity : 60;
  const tk = panelToken();
  const numBot = numeroDelBot();
  const convs = store.todasLasConversaciones();
  const pedidos = store.todosLosPedidos();

  // 🧠 Saldo de la API de IA (prepago / VNAI Pro)
  const saldo = saldoIA.obtener();
  let bloqueSaldoIA = "";
  let alertaSaldoBanner = "";
  if (saldo && saldo.ok && saldo.ilimitada) {
    // La clave no tiene cuota propia: el proveedor no dice cuánto queda.
    bloqueSaldoIA = `<div class="badge-saldo amarillo" title="La clave de IA tiene cuota ilimitada: el saldo real se ve en el panel del proveedor">
      <span>🟡</span> <b>Saldo IA:</b> no se puede leer (clave sin cuota) · usado $${saldo.usadoUsd} USD
    </div>`;
  } else if (saldo && saldo.ok) {
    const semaforo = saldo.nivel === "verde" ? "🟢" : saldo.nivel === "amarillo" ? "🟡" : "🔴";
    bloqueSaldoIA = `<div class="badge-saldo ${saldo.nivel}" title="Saldo en tu API de IA (${esc(saldo.proveedor)})">
      <span>${semaforo}</span> <b>Saldo IA:</b> $${saldo.restanteUsd} USD restantes de $${saldo.totalUsd} (${saldo.porcentaje}%)
    </div>`;
    if (saldo.alerta) {
      alertaSaldoBanner = `<div class="alerta-saldo-ia">
        ⚠️ <b>ALERTA SALDO IA:</b> Te quedan solo <b>$${saldo.restanteUsd} USD</b> (${saldo.porcentaje}%). 
        Comprá o rotá la clave pronto antes de que se agote y el bot se pause.
      </div>`;
    }
  }

  // 📋 Pendientes de despachar vs ya despachados. Se calcula acá arriba porque
  // la tarjeta de "pendientes" va en los KPIs, antes de las tablas.
  // Un pedido está despachado cuando tiene la guía anotada, que es lo que pasa
  // al mandársela al cliente. Los pendientes van del MÁS VIEJO al más nuevo: en
  // una lista de trabajo lo urgente es lo que lleva más tiempo esperando.
  const pendientes = pedidos.filter((p) => !p.guia).slice().reverse();
  const despachados = pedidos.filter((p) => p.guia);
  // 🚦 De los pendientes, los que NO se pueden despachar todavía se cuentan
  // aparte. Antes un pedido con el total mal cuadraba dentro de "pendientes de
  // despachar" como si estuviera listo, y el número de arriba decía que había
  // plata por recaudar que en realidad no estaba confirmada.
  const paraRevisar = pendientes.filter((p) => store.requiereRevision(p));
  const listos = pendientes.filter((p) => store.listoParaDespachar(p));
  // ⚠️ La plata por recaudar sigue siendo la de TODOS los pendientes, no solo la
  // de los listos: la venta existe aunque falte revisarla, y descontarla de acá
  // haría parecer que hay menos por cobrar del que hay. Lo que cambia es que
  // ahora se ve, aparte, cuántos no se pueden despachar todavía.
  const totalPendiente = pendientes.reduce((s, p) => s + (Number.isFinite(Number(p.total)) ? Number(p.total) : 0), 0);
  const totalPorRevisar = paraRevisar.reduce((s, p) => s + (Number.isFinite(Number(p.total)) ? Number(p.total) : 0), 0);
  const sinCelularCuantos = pendientes.filter((p) => !String(p.celular || "").trim()).length;
  // 💸 PAGOS ANTICIPADOS ESPERANDO QUE ALGUIEN MIRE EL BANCO (8-oct).
  // Su propia tarjeta porque es una cola de trabajo distinta: acá no falta un
  // dato del pedido, falta una comprobación en la cuenta. Los que YA mandaron
  // el comprobante se cuentan aparte: esos son los urgentes —el cliente ya
  // pagó y está esperando—, y son exactamente el caso que se nos perdió.
  // 📇 UNA sola lectura del archivo de guías para todo el render. Antes se leía
  // completo una vez POR PEDIDO PENDIENTE: 41 lecturas y 8,8 MB de basura por
  // render, cada 45 segundos. Ver indiceDeGuiasPorTelefono() en store.js.
  const GUIAS_POR_TEL = store.indiceDeGuiasPorTelefono();
  const pagosPorVerificar = pendientes.filter(
    (p) => (store.esPagoAnticipado(p) || p.comprobante_recibido === true) && p.pago_verificado !== true
  );
  const conComprobante = pagosPorVerificar.filter((p) => p.comprobante_recibido === true);

  // Ordenar por el último mensaje del cliente: lo más reciente arriba
  const lista = Object.entries(convs)
    .filter(([tel]) => !tel.startsWith("prueba-"))
    .map(([tel, c]) => {
      const msgs = c.messages || [];
      const ultimo = msgs.length ? msgs[msgs.length - 1] : null;
      return {
        tel,
        c,
        msgs,
        cuando: c.ultimoDelCliente || (ultimo && ultimo.at) || 0,
      };
    })
    .sort((a, b) => b.cuando - a.cuando);

  // ---- Prioridad de atención: quién necesita que entres vos ----
  // ♻️ `evaluadas` guarda TODAS las evaluaciones, no solo las que tienen nivel.
  // `prior` solo necesita las que escalan, pero `atencion.atendidos()` de más
  // abajo necesita las demás, y sin esto las recalculaba todas de cero. Ver el
  // comentario de `atendidos()` en atencion.js.
  const evaluadas = new Map();
  const prior = new Map();
  for (const x of lista) {
    const e = atencion.evaluar(x.tel, x.c);
    evaluadas.set(x.tel, e);
    if (e.nivel) prior.set(x.tel, e);
  }
  // Los que requieren atención van primero, y entre ellos el más urgente arriba
  lista.sort((a, b) => {
    const pa = prior.get(a.tel), pb = prior.get(b.tel);
    if (pa && pb) return pb.puntos - pa.puntos;
    if (pa) return -1;
    if (pb) return 1;
    return b.cuando - a.cuando;
  });
  const urgentes = lista.filter((x) => prior.get(x.tel)?.nivel === "alta");
  const medios = lista.filter((x) => prior.get(x.tel)?.nivel === "media");

  // ==========================================================================
  // 📅 AGRUPADO POR DÍA (25-sep), a pedido del dueño:
  //
  //   "deberíamos crear algo en el que el día de hoy me salgan los del día de
  //    hoy y no los de dos o tres días atrás, o sea organizar eso más para que
  //    visualmente sea más fácil y más rápido"
  //
  // Se agrupa por el día del ÚLTIMO MENSAJE DEL CLIENTE, no por cuándo se
  // escaló: lo que importa es desde cuándo está esperando él.
  //
  // ⚠️ El día se calcula en hora de Bogotá con `resumen.diaBogota`. Render corre
  // en UTC, y a partir de las 19:00 de Bogotá un `new Date()` pelado ya dice
  // "mañana": los chats de la tarde saldrían en el grupo equivocado.
  // ==========================================================================
  const HOY = resumen.hoyBogota();
  const AYER = resumen.ayerBogota();
  const chatsPendientes = [...urgentes, ...medios];
  // 🛟 Los de posventa YA ESTÁN en `urgentes` (salen con nivel "alta"). Esto es
  // solo para contarlos y poder llevar el dedo directo: son los que se atienden
  // distinto, porque el cliente ya pagó y tiene el producto con un problema.
  const dePosventa = chatsPendientes.filter((x) => prior.get(x.tel)?.posventa);

  // ==========================================================================
  // 🔘 UN PUNTO QUE SE PRENDE AL TOQUE — UNA SOLA LISTA (25-sep)
  //
  // DE DÓNDE SALE, en palabras del dueño:
  //
  //   "optimizá más lo de los mensajes que ya se van respondiendo, los de
  //    atención humana, porque el sistema para saber que ya se respondieron o no
  //    está muy obsoleto. Ponle algún punto o algo que reaccione rápido, y no
  //    que se vaya a otras listas o cosas más complejas"
  //
  // 🔴 LO QUE ESTABA MAL EN MI PRIMERA VERSIÓN: el ✅ era un formulario que hacía
  // POST, el servidor respondía un redirect y el navegador RECARGABA TODO EL
  // PANEL. En un celular con datos eso es un segundo largo de pantalla en
  // blanco. Y encima el chat desaparecía de la lista y reaparecía en otro bloque
  // más abajo, así que había que buscarlo con el ojo para confirmar que pasó algo.
  //
  // Tres problemas: lento, la fila salta, y la información del mismo chat vivía
  // en dos lugares distintos.
  //
  // 🔑 AHORA: un punto al lado de cada chat, se toca y cambia de color EN EL
  // MOMENTO, sin esperar la red y sin recargar nada. Un solo listado: los
  // respondidos se quedan donde están, apagados. Se lee como una lista de
  // tareas tachadas.
  //
  // ⚠️ La fila NO se reordena al tocarla, y es a propósito: si se moviera, el
  // dedo quedaría sobre otro chat y el siguiente toque marcaría al equivocado.
  // El orden se acomoda en el próximo refresco, cuando ya no hay un dedo encima.
  // ==========================================================================
  const todosAtendidos = atencion.atendidos(convs, evaluadas);
  const atendidoDe = new Map(todosAtendidos.map((a) => [a.tel, a]));

  // Los atendidos siguen en la MISMA lista. Solo se muestran los de hoy y ayer:
  // un chat resuelto anteayer ya no es información, es ruido.
  const atendidosVisibles = todosAtendidos.filter((a) => {
    const d = resumen.diaBogota(a.esperaDesde || a.atendidoAt);
    return d === HOY || d === AYER;
  });

  // 📅 Memorizado: `armarGrupo` llama a `diaDe` dentro de tres filtros, y en el
  // de "Más viejos" lo llama DOS veces por chat. Son 4 cálculos por chat de un
  // valor que no puede cambiar en el medio de un render.
  const diasCache = new Map();
  const diaDe = (x) => {
    if (diasCache.has(x.tel)) return diasCache.get(x.tel);
    const e = prior.get(x.tel) || atendidoDe.get(x.tel);
    const d = resumen.diaBogota(e?.esperaDesde || x.cuando || e?.atendidoAt);
    diasCache.set(x.tel, d);
    return d;
  };
  const todosLosChats = [...chatsPendientes, ...atendidosVisibles];
  const armarGrupo = (titulo, filtro) => {
    const items = todosLosChats.filter(filtro);
    // Los pendientes primero; los ya respondidos abajo, apagados.
    items.sort((a, b) => {
      const la = atendidoDe.has(a.tel) ? 1 : 0;
      const lb = atendidoDe.has(b.tel) ? 1 : 0;
      if (la !== lb) return la - lb;
      return (prior.get(b.tel)?.puntos || 0) - (prior.get(a.tel)?.puntos || 0);
    });
    return { titulo, items, faltan: items.filter((x) => !atendidoDe.has(x.tel)).length };
  };
  const grupos = [
    armarGrupo("Hoy", (x) => diaDe(x) === HOY),
    armarGrupo("Ayer", (x) => diaDe(x) === AYER),
    armarGrupo("Más viejos", (x) => diaDe(x) !== HOY && diaDe(x) !== AYER),
  ].filter((g) => g.items.length);

  const filaAtencion = (x) => {
    const hecho = atendidoDe.get(x.tel);
    const e = prior.get(x.tel) || hecho;
    const q = comoSeLlama(x.tel, x.c);
    // Si ya se atendió, el renglón dice CÓMO: escribirle queda en el chat,
    // marcarlo pudo ser una llamada. Es el control de lo que se respondió.
    const texto = hecho
      ? hecho.atendidoComo === "marca"
        ? "lo marcaste como resuelto"
        : "le respondiste vos"
      : e.motivos?.[0] || "";
    // 🛟 La clase de posventa se SUMA a la del nivel, no la reemplaza: así el
    // chat sigue contando como urgente en todas las listas y solo cambia de
    // color. Si ya se atendió manda `hecho`, que apaga el renglón.
    const clasePosventa = !hecho && e.posventa ? " posventa" : "";
    return `<div class="fila ${hecho ? "hecho" : e.nivel}${clasePosventa}" data-tel="${esc(x.tel)}" data-listo="${
      hecho ? "1" : "0"
    }">
      <button type="button" class="punto" onclick="marcarChat(this)"
        title="Tocar para marcar que ya lo respondiste"><span></span></button>
      <a class="filaLink" href="#c${esc(x.tel)}">
        <b>${esc(q.texto)}${q.sinTelefono ? " 🕵️" : ""}</b>
        <span class="por">${esc(texto)}</span>
      </a>
      <span class="cuando">${esc(hace(hecho ? hecho.atendidoAt : e.esperaDesde || x.cuando))}</span>
      <a class="vendio" title="Registrar la venta de este cliente"
         href="/chat?token=${esc(panelToken())}&id=${encodeURIComponent(x.tel)}#venta">💰</a>
    </div>`;
  };

  const faltanTotal = chatsPendientes.length;
  const bloqueAtencion = todosLosChats.length
    ? `<div class="atencion">
         <h3><span id="faltan">${faltanTotal}</span> chat(s) esperando respuesta${
           grupos.length > 1
             ? ` · <span class="desglose">${grupos
                 .map((g) => `${g.faltan} ${g.titulo.toLowerCase()}`)
                 .join(" · ")}</span>`
             : ""
         }</h3>
         ${grupos
           .map(
             (g) => `<div class="grupo">
               <h4>${esc(g.titulo)} · ${g.faltan}</h4>
               ${g.items.slice(0, 20).map(filaAtencion).join("")}
               ${
                 g.items.length > 20
                   ? `<p class="nota">…y ${g.items.length - 20} más de ${g.titulo.toLowerCase()}.</p>`
                   : ""
               }
             </div>`
           )
           .join("")}
         <p class="nota">Tocá el punto cuando ya le respondiste. Si el cliente vuelve a escribir, se prende solo.</p>
       </div>`
    : `<div class="atencion ok"><h3>🟢 Ningún chat está esperando respuesta</h3></div>`;

  const totalMsgsCliente = lista.reduce(
    (s, x) => s + x.msgs.filter((m) => m.role === "user").length,
    0
  );
  const conPedido = lista.filter((x) => x.c.compro).length;
  // ⚠️ Antes esto contaba `paused`, y `paused` no se apaga al contestar: el KPI
  // decía "12 esperando humano" cuando los 12 ya estaban respondidos. Ahora
  // cuenta los que de verdad esperan una respuesta.
  const enHumano = chatsPendientes.length;

  // ---- Números del día, en hora de Bogotá, comparados contra ayer ----
  // ♻ Con los datos que ya están en memoria: antes cada una de estas dos
  // llamadas releía conversations.json completo (26-oct, el 502 del panel).
  const hoy = resumen.delDia(resumen.hoyBogota(), { convs, pedidos });
  const ayer = resumen.delDia(resumen.ayerBogota(), { convs, pedidos });

  const delta = (a, b) => {
    if (!b) return "";
    const d = ((a - b) / b) * 100;
    if (!isFinite(d) || Math.abs(d) < 1) return `<i class="d">= ayer</i>`;
    return d > 0
      ? `<i class="d up">▲ ${d.toFixed(0)}%</i>`
      : `<i class="d dn">▼ ${Math.abs(d).toFixed(0)}%</i>`;
  };

  const tarjetas = `
    <div class="kpis">
      <div class="kpi big ok"><b>${hoy.pedidos}</b><span>pedidos hoy</span>${delta(hoy.pedidos, ayer.pedidos)}</div>
      <div class="kpi big ok"><b>${resumen.fmtCOP(hoy.ingresos)}</b><span>recaudo hoy</span>${delta(hoy.ingresos, ayer.ingresos)}</div>
      <div class="kpi"><b>${hoy.unidades}</b><span>unidades</span></div>
      <div class="kpi"><b>${resumen.fmtCOP(hoy.ticketPromedio)}</b><span>ticket promedio</span></div>
      <div class="kpi"><b>${hoy.conversaciones}</b><span>conversaciones hoy</span>${delta(hoy.conversaciones, ayer.conversaciones)}${hoy.seguimientosSinRespuesta ? `<i class="d" title="Seguimientos del bot sin respuesta del cliente: no cuentan como conversación">${hoy.seguimientosSinRespuesta} seguimientos</i>` : ""}</div>
      <div class="kpi"><b>${hoy.cierre.toFixed(1)}%${hoy.cierreTopado ? "*" : ""}</b><span>cierre</span></div>
      <div class="kpi"><b>${hoy.share2uds.toFixed(0)}%</b><span>share 2 uds</span></div>
      <div class="kpi ${hoy.esperandoHumano ? "warn" : ""}"><b>${hoy.esperandoHumano}</b><span>esperando humano</span></div>
      <!-- Esta tarjeta NO es de hoy: es el trabajo acumulado. Un pedido de
           anteayer sin despachar importa más que uno de hoy, y en un panel
           donde todo lo demás dice "hoy" hay que decirlo explícito. -->
      <div class="kpi ${pendientes.length ? "warn" : "ok"}"><b>${pendientes.length}</b><span>pendientes de despachar</span>
        <span class="d">${pendientes.length ? esc(fmtCOP(totalPendiente)) + " por recaudar" : "todo despachado"}</span>
      </div>
      <!-- 🚦 De los pendientes, cuántos NO se pueden despachar todavía. Va en su
           propia tarjeta porque antes esta información no existía en ninguna
           parte: la marca se guardaba en el pedido y nadie la leía. -->
      ${
        paraRevisar.length
          ? `<div class="kpi no"><b>${paraRevisar.length}</b><span>🔴 revisar antes de despachar</span>
        <span class="d">${esc(fmtCOP(totalPorRevisar))} sin confirmar</span>
      </div>`
          : ""
      }
      <!-- 💸 Pagos anticipados sin verificar. Esta tarjeta existe por el caso
           del 8-oct: un cliente pagó, mandó la captura, el bot no supo leerla y
           el pedido se quedó quieto sin que nadie se enterara. El número de
           "ya mandó el comprobante" es el que hay que atender hoy. -->
      ${
        pagosPorVerificar.length
          ? `<div class="kpi ${conComprobante.length ? "no" : "warn"}"><b>${pagosPorVerificar.length}</b><span>💸 pagos por verificar</span>
        <span class="d">${
          conComprobante.length
            ? `${conComprobante.length} ya mandó comprobante — mirá la cuenta`
            : "esperando que paguen"
        }</span>
      </div>`
          : ""
      }
    </div>
    ${hoy.cierreTopado ? `<p class="nota">* Hay más pedidos que conversaciones de hoy: alguien escribió ayer y confirmó hoy. El cierre se topa en 100%.</p>` : ""}
    ${hoy.topCiudades.length ? `<p class="nota">📍 ${hoy.topCiudades.map(([c, n]) => `${esc(c)} <b>${n}</b>`).join(" · ")}</p>` : ""}
    <div class="acciones">
      <a class="btn destacado" href="/guias?token=${esc(panelToken())}">📦 Enviar guías (subir el PDF)</a>
      <a class="btn destacado" href="/radar?token=${esc(panelToken())}">📡 Escáner &amp; Radar 99 Envíos</a>
      <a class="btn" href="/auditoria?token=${esc(panelToken())}">🔍 Auditar el día (¿se perdió una venta?)</a>
      <a class="btn" href="/novedades?token=${esc(panelToken())}">📮 Avisar novedades de entrega</a>
      <a class="btn" href="/pedidos.csv?token=${esc(panelToken())}">⬇️ Descargar pedidos (CSV)</a>
      <a class="btn" href="/cierre?token=${esc(panelToken())}&enviar=1">📲 Mandarme el cierre por WhatsApp</a>
      <a class="btn" href="/limpiar-duplicados?token=${esc(panelToken())}">🧹 Revisar pedidos duplicados</a>
      ${
        // 🔄 Solo aparece si de verdad hay algo que conciliar. Un botón que
        // nunca hace nada estorba.
        pendientes.some((p) => store.guiaEnviadaAlCliente(p, GUIAS_POR_TEL))
          ? `<form method="post" action="/conciliar-guias" style="display:inline">
               <input type="hidden" name="token" value="${esc(panelToken())}">
               <button type="submit" class="btn destacado">🔄 Cerrar los pedidos cuya guía ya salió</button>
             </form>`
          : ""
      }
    </div>`;

  // ==========================================================================
  // 📋 PENDIENTES DE DESPACHAR vs YA DESPACHADOS
  //
  // POR QUÉ: los pedidos se acumulan para siempre (bien: son la contabilidad),
  // y el panel los mostraba TODOS mezclados. Con 8 se maneja; con 30 al día, en
  // una semana no hay forma de saber cuál ya se mandó. El dueño lo preguntó
  // así: "cómo va a manejar ese orden para no enredarnos con las ventas".
  //
  // El dato ya existía y no se estaba usando: cuando se le manda la guía a un
  // cliente, queda anotada en su pedido (`guia`). Con guía = despachado.
  //
  // Los pendientes van PRIMERO y del MÁS VIEJO al más nuevo, al revés que el
  // resto del panel. Es a propósito: en una lista de trabajo lo urgente es lo
  // que lleva más tiempo esperando, no lo que acaba de entrar.
  // ==========================================================================
  const UN_DIA = 24 * 60 * 60 * 1000;

  const filaPedido = (p, opciones = {}) => {
    const cuando = new Date(p.fecha).getTime();
    const viejo = Date.now() - cuando > UN_DIA;
    // Sin celular no se puede hacer la guía: la transportadora lo exige. Vale
    // marcarlo acá para no descubrirlo con el PDF ya subido.
    const sinCelular = !String(p.celular || "").trim();
    // ========================================================================
    // 🔴 SIN DIRECCIÓN TAMPOCO SE PUEDE DESPACHAR (23-sep)
    //
    // Lo encontró el dueño cargando guías: el pedido de un cliente traía solo
    // la ciudad, sin dirección, y no había forma de saber si era una oficina de
    // Interrapidísimo o si el bot simplemente nunca la pidió.
    //
    // Es el mismo agujero que el del celular, y se marca igual: descubrirlo con
    // el PDF ya subido cuesta una llamada y un despacho trabado.
    // ========================================================================
    const sinDireccion = !String(p.direccion || "").trim();
    // ========================================================================
    // 💸 PAGO ANTICIPADO SIN VERIFICAR (8-oct)
    //
    // El caso: un cliente pagó por adelantado, mandó la captura por el chat, el
    // bot no supo abrirla y el pedido se quedó quieto sin que nadie lo supiera.
    // Acá se ve de un vistazo y desde acá se desbloquea.
    //
    // 🔑 Que el cliente haya mandado el comprobante NO es que el pago esté
    // verificado. Son dos cosas distintas y el panel las muestra distinto: una
    // la hace el cliente, la otra solo la puede cerrar el dueño mirando el banco.
    // ========================================================================
    const pagoPorVerificar =
      (store.esPagoAnticipado(p) || p.comprobante_recibido === true) && p.pago_verificado !== true;
    // ========================================================================
    // 🔎 ¿YA SE LE MANDÓ LA GUÍA AUNQUE EL PEDIDO NO LO DIGA? (9-oct, Yordy)
    //
    // Las guías enviadas y los pedidos son dos archivos distintos y se
    // desincronizaron: la guía había salido a las 4:38 p.m. y el pedido seguía
    // en esta cola. El dueño lo vio y no tenía forma de saber por qué.
    //
    // Acá se cruzan los dos por teléfono. Si aparece, se avisa y el botón de
    // "ya la envié" viene con el número puesto: un clic y queda cerrado.
    // ========================================================================
    const guiaHuerfana =
      !p.guia && !opciones.despachado ? store.guiaEnviadaAlCliente(p, GUIAS_POR_TEL) : null;
    // Enlace para leer el chat completo de ese cliente desde el celular, sin
    // tener que entrar al shell de Render.
    const verChat = p.telefono_chat
      ? ` <a class="chatlink" href="/chat?token=${esc(panelToken())}&id=${encodeURIComponent(
          p.telefono_chat
        )}">ver chat</a>`
      : "";
    return `<tr${opciones.anulado ? ' class="anulado"' : ""}>
      <td class="nowrap" data-label="Fecha">${esc(HORA(cuando))}${
      viejo && !opciones.despachado ? ' <span class="tag warn">+1 día</span>' : ""
    }</td>
      <td data-label="Cliente"><b>${esc(p.nombre)}</b>${verChat}${
      // ⚠️ Ya le habíamos vendido antes. Puede ser real o el bot tomando por
      // pedido la respuesta de alguien que ya tiene su guía. No se despacha sin
      // confirmar: eso ya pasó el 23-sep y ensució el conteo de ventas.
      p.posible_duplicado ? ' <span class="tag no">⚠️ ¿REPETIDO?</span>' : ""
    }${
      // 🔴 El cliente no dijo un "sí" reconocible. Puede ser un "hágale" que no
      // entendimos, o puede que no haya comprado. No se despacha sin leer el chat.
      p.sin_confirmar ? ' <span class="tag no">🔴 SIN CONFIRMAR</span>' : ""
    }${
      // 🔴 El total del pedido no coincide con la cotización validada. Es el
      // motivo más caro de todos: despachar así cobra mal en la puerta del
      // cliente. Antes esta marca se guardaba y NADIE la miraba.
      p.precio_no_cuadra ? ' <span class="tag no">🔴 PRECIO NO CUADRA</span>' : ""
    }${
      // 💸 Pago anticipado: la etiqueta dice en qué paso va. "Mandó comprobante"
      // es una cosa; "la plata entró" es otra, y mezclarlas es justo lo que
      // dejó un pedido sin despachar.
      pagoPorVerificar
        ? p.comprobante_recibido
          ? ' <span class="tag no">💸 COMPROBANTE SIN VERIFICAR</span>'
          : ' <span class="tag warn">💸 ESPERANDO PAGO</span>'
        : store.esPagoAnticipado(p) && p.pago_verificado
        ? ' <span class="tag ok">💸 PAGADO</span>'
        : ""
    }${
      // 📦 Ya tiene guía enviada pero el pedido no quedó marcado.
      guiaHuerfana ? ' <span class="tag ok">📦 GUÍA YA ENVIADA</span>' : ""
    }<div class="sub">${esc(p.celular || p.telefono_chat)}${
      sinCelular ? ' · <b style="color:#ff9aa4">🔴 falta celular</b>' : ""
    }${
      p.posible_duplicado
        ? `<br><b style="color:#ff9aa4">⚠️ ya tenía un pedido de ${esc(
            fmtCOP(p.pedido_previo_total)
          )} — confirmá antes de despachar</b>`
        : ""
    }${
      p.sin_confirmar
        ? '<br><b style="color:#ff9aa4">🔴 no dijo un "sí" claro — leé el chat antes de despachar</b>'
        : ""
    }${
      // 💸 El detalle del pago anticipado, con lo que se leyó de la captura.
      guiaHuerfana
        ? `<br><b style="color:#7ee2a8">📦 ya se le envió la guía ${esc(guiaHuerfana.guia)}${
            guiaHuerfana.fecha ? ` el ${esc(HORA(Number(guiaHuerfana.fecha)))}` : ""
          } — el pedido quedó sin marcar. Tocá «✅ ya la envié» para cerrarlo.</b>`
        : ""
    }${
      pagoPorVerificar
        ? `<br><b style="color:#ff9aa4">💸 ${
            p.comprobante_recibido
              ? `mandó el comprobante${
                  p.comprobante_recibido_el ? ` el ${esc(HORA(new Date(p.comprobante_recibido_el).getTime()))}` : ""
                }${p.comprobante_monto ? ` por ${esc(fmtCOP(p.comprobante_monto))}` : ""}${
                  p.comprobante_banco ? ` (${esc(p.comprobante_banco)})` : ""
                } — revisá la cuenta`
              : "pago anticipado: todavía no mandó el comprobante"
          }</b>${
            // Si el monto de la captura no coincide con el pedido, se dice acá.
            p.comprobante_monto && Number(p.total) && Number(p.comprobante_monto) !== Number(p.total)
              ? `<br><b style="color:#ff9aa4">🔴 el comprobante dice ${esc(
                  fmtCOP(p.comprobante_monto)
                )} y el pedido es de ${esc(fmtCOP(p.total))}</b>`
              : ""
          }`
        : ""
    }${
      // ⚠️ "debería ser $X" SOLO si el total esperado es distinto al del pedido.
      // En el caso del 26-sep los dos eran $82.000 y el aviso decía "debería ser
      // $82.000" al lado de un pedido de $82.000: lo que no cuadraba era la
      // cantidad. El motivo real va primero y en grande.
      p.precio_no_cuadra
        ? `<br><b style="color:#ff9aa4">🔴 ${
            p.motivo_precio ? esc(p.motivo_precio) : "el pedido no cuadra con la cotización"
          }${
            p.total_esperado && Number(p.total_esperado) !== Number(p.total)
              ? ` — el total debería ser ${esc(fmtCOP(p.total_esperado))}`
              : ""
          }</b>`
        : ""
    }</div></td>
      <td data-label="Dirección">${esc(p.ciudad)}${
      // 🏢 Entrega en oficina: no va con mensajero a una casa. Verlo de un
      // vistazo evita mandar un domicilio a una recogida y al revés.
      p.entrega === "oficina" ? ' <span class="tag oficina">🏢 OFICINA</span>' : ""
    }<div class="sub">${
      sinDireccion
        ? '<b style="color:#ff9aa4">🔴 falta dirección — abrí el chat</b>'
        : esc(p.direccion) +
          (p.direccion_dudosa
            ? '<br><b style="color:#ff9aa4">🔴 dirección sin confirmar' +
              (p.direccion_falta ? ` — falta ${esc(p.direccion_falta)}` : "") +
              "</b>"
            : "")
    }</div></td>
      <td data-label="Producto">${celdaDeProducto(p)}</td>
      <td class="nowrap" data-label="Total"><b>${esc(fmtCOP(p.total))}</b><div class="sub">${esc(p.pago)}</div></td>
      <td class="nowrap" data-label="${
        opciones.anulado ? "Motivo" : opciones.despachado ? "Guía" : "Anuncio"
      }">${
      opciones.anulado
        ? `<span class="sub">${esc(p.motivo_anulacion || "sin motivo")}</span>`
        : opciones.despachado
        ? `<code>${esc(p.guia)}</code>${
            // 🖐️ Distinguir la guía que mandó el bot de la que alguien dijo que
            // mandó. Si mañana hay que auditar por qué un cliente no recibió su
            // guía, son dos problemas distintos.
            p.guia_a_mano
              ? `<div class="sub">🖐️ marcada a mano</div>
                 <form method="post" action="/desmarcar-despachado" class="acc"
                   onsubmit="return confirm('¿Devolver este pedido a pendientes de despachar?')">
                   <input type="hidden" name="token" value="${esc(panelToken())}">
                   <input type="hidden" name="fecha" value="${esc(p.id || p.fecha)}">
                   <button type="submit" class="mini">↩️ sigue pendiente</button>
                 </form>`
              : ""
          }`
        : p.anuncio_id
        ? `<span title="${esc(p.anuncio_origen || "")}">…${esc(String(p.anuncio_id).slice(-6))}</span>`
        : `<span class="sub">—</span>`
    }</td>
      <td class="nowrap" data-label="">${
        // 🚫 Anular: para el pedido que el bot tomó de más, o el que el cliente
        // canceló. No borra nada — deja de contar como venta y queda el registro.
        opciones.anulado
          ? `<form method="post" action="/reactivar" class="acc">
               <input type="hidden" name="token" value="${esc(panelToken())}">
               <input type="hidden" name="fecha" value="${esc(p.id || p.fecha)}">
               <button type="submit" class="mini">↩️ reactivar</button>
             </form>`
          : // 💸 Si es anticipado y falta confirmar la plata, el botón de
            // "la plata entró" va PRIMERO: es lo que desbloquea el despacho.
            `${
              // ✅ "YA LA MANDÉ YO" (9-oct). Un pedido cuya guía salió por fuera
              // del panel se quedaba en esta cola para siempre, inflando el
              // contador de pendientes y el total por recaudar. No le escribe
              // nada al cliente: solo lo registra.
              !opciones.despachado
                ? `<form method="post" action="/marcar-despachado" class="acc despachar"
                 onsubmit="return confirm('¿La guía de ${esc(
                   String(p.nombre || "").replace(/'/g, "")
                 )} ya se envió? Sale de la cola de despacho. NO se le escribe nada al cliente.')">
               <input type="hidden" name="token" value="${esc(panelToken())}">
               <input type="hidden" name="fecha" value="${esc(p.id || p.fecha)}">
               <input type="text" name="guia" placeholder="N° guía" inputmode="numeric" autocomplete="off"
                 value="${esc(guiaHuerfana ? guiaHuerfana.guia : "")}">
               <button type="submit" class="mini${guiaHuerfana ? " destacado" : ""}">✅ ya la envié</button>
             </form>`
                : ""
            }${
              pagoPorVerificar && !opciones.despachado
                ? `<form method="post" action="/pago-verificado" class="acc"
                 onsubmit="return confirm('¿Confirmás que la plata de ${esc(
                   String(p.nombre || "").replace(/'/g, "")
                 )} YA ESTÁ en la cuenta? Con esto el pedido queda listo para despachar.')">
               <input type="hidden" name="token" value="${esc(panelToken())}">
               <input type="hidden" name="fecha" value="${esc(p.id || p.fecha)}">
               <button type="submit" class="mini destacado">✅ la plata entró</button>
             </form>`
                : ""
            }${
              // ✅ "Ya lo revisé" (10-dic): pasa a LISTO lo que el bot frenó por
              // precaución. No aplica al pago anticipado (eso es "la plata entró").
              !opciones.despachado &&
              store.motivosDeRevision(p).some((m) => m.clave !== "pago_anticipado_sin_verificar")
                ? `<form method="post" action="/aprobar-revision" class="acc"
                 onsubmit="return confirm('¿Ya revisaste el pedido de ${esc(
                   String(p.nombre || "").replace(/'/g, "")
                 )} y está bien? Pasa a LISTO y sale en la cola de despacho.')">
               <input type="hidden" name="token" value="${esc(panelToken())}">
               <input type="hidden" name="fecha" value="${esc(p.id || p.fecha)}">
               <button type="submit" class="mini destacado">✅ revisado, a LISTO</button>
             </form>`
                : ""
            }<form method="post" action="/anular" class="acc"
                 onsubmit="return confirm('¿Anular el pedido de ${esc(
                   String(p.nombre || "").replace(/'/g, "")
                 )}? Deja de contar como venta, pero queda en el registro.')">
               <input type="hidden" name="token" value="${esc(panelToken())}">
               <input type="hidden" name="fecha" value="${esc(p.id || p.fecha)}">
               <input type="hidden" name="motivo" value="anulado desde el panel">
               <button type="submit" class="mini">🚫 anular</button>
             </form>`
      }</td>
    </tr>`;
  };

  // ⚠️ El orden NO se toca: los pendientes van del más viejo al más nuevo, porque
  // en una lista de trabajo lo urgente es lo que lleva más tiempo esperando. Esa
  // decisión está documentada y protegida por test-pendientes-despachados.js, y
  // los que hay que revisar ya se distinguen por su etiqueta y por la tarjeta de
  // arriba. No hacía falta romper el orden para que se vieran.
  const filasPendientes = pendientes.length
    ? pendientes.map((p) => filaPedido(p)).join("")
    : `<tr><td colspan="7" class="vacio">🎉 No hay nada pendiente: todos los pedidos tienen su guía enviada.</td></tr>`;

  const filasDespachados = despachados.length
    ? despachados.slice(0, 60).map((p) => filaPedido(p, { despachado: true })).join("")
    : `<tr><td colspan="7" class="vacio">Todavía no se ha despachado ningún pedido.</td></tr>`;

  // 🚫 Los anulados: quedan a la vista para poder revisarlos y revertir si se
  // anuló uno por error. No cuentan como venta en ninguna parte.
  const anulados = store.pedidosAnulados();
  const bloqueAnulados = anulados.length
    ? `<h2>🚫 Anulados · ${anulados.length}</h2>
       <p class="nota">No cuentan como venta ni aparecen para despachar, pero <b>quedan en el
         registro</b>. Si anulaste uno por error, reactivalo acá.</p>
       <div class="tabla"><table>
         <tr><th>Fecha</th><th>Cliente</th><th>Dirección</th><th>Producto</th><th>Total</th><th>Motivo</th><th></th></tr>
         ${anulados
           .slice(0, 40)
           .map((p) => filaPedido(p, { anulado: true }))
           .join("")}
       </table></div>`
    : "";



  // ==========================================================================
  // 📉 EL EMBUDO — dónde se caen los clientes
  //
  // El dueño vio 97 conversaciones y 4 pedidos sin poder saber qué pasó en el
  // medio. Un 4% de cierre puede venir de tres problemas distintos y cada uno
  // se arregla en otro lado. Esto contesta cuál es.
  // ==========================================================================
  // ♻️ `convs`, no `store.todasLasConversaciones()` otra vez. Acá se volvía a leer
  // y a parsear el conversations.json COMPLETO (5,9 MB en producción) por segunda
  // vez en el mismo render, para obtener exactamente los mismos datos que ya
  // están en memoria desde el principio de la función.
  const emb = embudo.calcular(convs, pedidos);
  const pct = (x) => Math.round(x * 100) + "%";
  const filasEmbudo = emb.etapas
    .map((e, i) => {
      const ancho = emb.total > 0 ? Math.max(4, Math.round((e.n / emb.total) * 100)) : 0;
      const esFuga = emb.fuga && emb.fuga.clave === e.clave;
      // Contra la referencia del agente viejo: 🟢 igual o mejor, 🟡 hasta 20%
      // abajo, 🔴 peor que eso. Sin esto, un "−46%" no dice si está bien o mal.
      let marca = "";
      if (i > 0 && e.indice != null) {
        const icono = e.indice >= 1 ? "🟢" : e.indice >= 0.8 ? "🟡" : "🔴";
        marca = `<span class="ref">${icono} pasa ${pct(e.pasan)} · el agente viejo ${pct(
          e.referencia
        )}</span>`;
      }
      return `<div class="paso${esFuga ? " fuga" : ""}">
          <div class="barra" style="width:${ancho}%"></div>
          <div class="etiq">
            <b>${e.n}</b> ${esc(e.nombre)}
            <span class="sub">${esc(e.que)}</span>
            ${marca}
          </div>
          ${
            i > 0
              ? `<div class="baja">${e.perdidos > 0 ? `−${e.perdidos}` : "—"}<span class="sub">${
                  e.perdidos > 0 ? pct(e.caida) : ""
                }</span></div>`
              : `<div class="baja"><span class="sub">total</span></div>`
          }
        </div>`;
    })
    .join("");

  const bloqueEmbudo =
    emb.total > 0
      ? `<h2>📉 Dónde se caen los clientes</h2>
         <div class="embudo">
           ${filasEmbudo}
           ${
             emb.fuga
               ? `<div class="porque"><b>El escalón más flojo es "${esc(emb.fuga.nombre)}"</b> —
                   pasa ${pct(emb.fuga.pasan)} donde el agente viejo pasaba ${pct(
                   emb.fuga.referencia
                 )}, y se perdieron ${emb.fuga.perdidos} ahí.<br>${esc(emb.diagnostico)}</div>`
               : `<div class="porque">${esc(emb.diagnostico)}</div>`
           }
           <p class="nota">Cierre total: <b>${pct(emb.cierre)}</b> · Cada escalón se compara con lo
             que lograba el <b>agente viejo de Meta</b> sobre 6.317 conversaciones, medido con este
             mismo código. <b>No se señala el escalón que pierde más gente</b> —ese siempre es el
             primero, porque es el más ancho— sino el que está peor <b>contra su referencia</b>.
             ${
               emb.comparable
                 ? ""
                 : "⚠️ Todavía hay pocas conversaciones para comparar: esta lectura es prematura."
             }
             Las etapas se deducen de lo que se habló en cada chat, no de una marca del bot: sirve
             para ver la tendencia y dónde mirar, no como contabilidad exacta.</p>
         </div>`
      : "";

  // ==========================================================================
  // 🎯 VENTAS POR ANUNCIO — la tabla que decide dónde va el presupuesto
  //
  // Hasta hoy Meta solo mostraba el costo por CONVERSACIÓN. Esto muestra qué
  // anuncio deja PEDIDOS. Son cosas distintas: un anuncio puede traer charlas
  // baratas y no vender, y ese es justo el que se venía premiando con más
  // presupuesto.
  //
  // Los pedidos viejos (de antes de este cambio) no tienen anuncio y salen
  // agrupados como "sin dato": no se inventa una atribución que no se midió.
  // ==========================================================================
  // ==========================================================================
  // 🔴 LA TABLA SOLO CONTABA PEDIDOS, Y ASÍ UN ANUNCIO NUEVO ES INVISIBLE
  //    (16-oct)
  //
  // El comentario de arriba decía la idea correcta —"un anuncio puede traer
  // charlas baratas y no vender, y ese es justo el que se venía premiando"—
  // pero solo se construyó la mitad: la de los pedidos. Entonces un anuncio con
  // CERO pedidos no aparece en ninguna fila, y es exactamente el que hay que
  // mirar.
  //
  // Pasó con el Q58: la primera noche de pauta trajo 28 conversaciones y 0
  // ventas, y esta tabla estaba vacía para sus tres anuncios. No se podía saber
  // cuál de los tres creativos traía los clics malos.
  //
  // 🔑 Y LA COLUMNA QUE DE VERDAD DECIDE ES "se fueron sin escribir". Medido esa
  // noche: de los 28 leads del Q58, **20 (71%) nunca escribieron una sola
  // letra** — solo el texto que WhatsApp manda solo al tocar el botón del
  // anuncio. En el V10, en la misma ventana, eran 35%. Ese número separa "el
  // guion no convence" de "el anuncio trae gente que no quiere hablar", que son
  // problemas distintos y se arreglan en lugares distintos.
  //
  // Cómo se cuenta: una conversación con UN SOLO mensaje del cliente. El primer
  // mensaje de un lead de anuncio es siempre el prellenado, así que uno solo
  // significa que nunca tecleó nada. Se comprobó contra el texto exacto del
  // prellenado en los tres productos y coincidió 20/20, 13/13 y 25/25, así que
  // se usa la forma de contar —que no depende de adivinar la redacción del
  // anuncio, y sigue sirviendo cuando el dueño la cambie.
  //
  // ♻️ Se calcula sobre `convs`, que YA está en memoria desde la línea 146. NO
  // se lee el disco otra vez: esa fue la regresión del PR #211 (de 13 a 54
  // lecturas por render) y no se repite.
  // ==========================================================================
  const porAnuncio = new Map();
  const filaDeAnuncio = (k) => {
    if (!porAnuncio.has(k)) {
      porAnuncio.set(k, {
        pedidos: 0,
        total: 0,
        origen: "",
        charlas: 0,
        sinEscribir: 0,
        producto: "",
      });
    }
    return porAnuncio.get(k);
  };

  Object.values(convs || {}).forEach((c) => {
    const id = c && c.anuncio && c.anuncio.source_id;
    if (!id) return; // sin atribución no se inventa de dónde vino
    const a = filaDeAnuncio(String(id));
    a.charlas += 1;
    const delCliente = (c.messages || []).filter((m) => m.role === "user").length;
    if (delCliente <= 1) a.sinEscribir += 1;
    if (!a.origen) a.origen = c.anuncio.source_url || "";
    if (!a.producto) {
      try {
        const pid = catalogo.productoDelAnuncio(c.anuncio);
        a.producto = pid ? (catalogo.de(pid) || {}).nombreCorto || "" : "";
      } catch {
        /* si el catálogo no lo reconoce, la fila igual sirve */
      }
    }
  });

  pedidos.forEach((p) => {
    const k = p.anuncio_id || "(sin dato)";
    const a = filaDeAnuncio(k);
    a.pedidos += 1;
    a.total += Number(p.total) || 0;
    if (!a.origen) a.origen = p.anuncio_origen || "";
  });
  // Se ordena por charlas y no por pedidos: con un producto nuevo, las filas
  // interesantes son justo las que todavía tienen 0 pedidos.
  const filasAnuncios = [...porAnuncio.entries()]
    .sort((a, b) => b[1].charlas - a[1].charlas || b[1].pedidos - a[1].pedidos)
    .map(([id, a]) => {
      const pct = a.charlas ? Math.round((100 * a.sinEscribir) / a.charlas) : null;
      // 🔴 arriba de 60% el anuncio trae clics que no quieren hablar. El umbral
      // sale de la medición del 15-oct: V10 35% (sano) vs Q58 71% (no).
      const clase = pct === null ? "" : pct >= 60 ? "mal" : pct >= 45 ? "medio" : "bien";
      const cierre = a.charlas ? ((100 * a.pedidos) / a.charlas).toFixed(1) + "%" : "—";
      return `<tr>
          <td class="nowrap" data-label="Anuncio">${id === "(sin dato)" ? '<span class="sub">(sin dato)</span>' : esc(id)}</td>
          <td class="nowrap" data-label="Producto">${esc(a.producto || "")}</td>
          <td data-label="De dónde">${esc(a.origen || "")}</td>
          <td class="nowrap" data-label="Charlas"><b>${a.charlas || 0}</b></td>
          <td class="nowrap ${clase}" data-label="Se fueron sin escribir">${
            pct === null ? "—" : `<b>${a.sinEscribir}</b> <span class="sub">(${pct}%)</span>`
          }</td>
          <td class="nowrap" data-label="Pedidos"><b>${a.pedidos}</b></td>
          <td class="nowrap" data-label="Cierre">${cierre}</td>
          <td class="nowrap" data-label="Vendido"><b>${esc(fmtCOP(a.total))}</b></td>
        </tr>`;
    })
    .join("");
  const bloqueAnuncios = porAnuncio.size
    ? `<h2>🎯 Por anuncio: charlas, clics muertos y ventas</h2>
       <p class="sub">Cruzá el <b>id</b> con el gasto de ese anuncio en Meta Ads y tenés el costo real por venta.<br>
       <b>«Se fueron sin escribir»</b> son los que tocaron el botón del anuncio y nunca teclearon nada:
       WhatsApp manda el saludo solo, y ahí se acabó. Arriba del 60% el problema está en el
       <b>creativo</b>, no en el guion — el anuncio promete algo que al abrir el chat no engancha.</p>
       <div class="tabla"><table>
         <tr><th>Anuncio</th><th>Producto</th><th>De dónde</th><th>Charlas</th>
             <th>Se fueron sin escribir</th><th>Pedidos</th><th>Cierre</th><th>Vendido</th></tr>
         ${filasAnuncios}
       </table></div>`
    : "";

  const bloquesConv = lista.length
    ? lista
        .slice(0, maxChats)
        .map((x) => {
          const e = prior.get(x.tel);
          const etiquetaAtencion = e
            ? `<span class="tag ${e.nivel === "alta" ? "alta" : "media"}">${e.nivel === "alta" ? "🔴 atender" : "🟡 revisar"}</span>`
            : "";
          // 🛟 La etiqueta de posventa va ANTES de la de atención: es lo que
          // define el caso. Las dos conviven —sigue siendo urgente— pero lo
          // primero que se lee es de qué se trata.
          const etiquetaPosventa = e && e.posventa
            ? `<span class="tag posventa">🛟 posventa</span>`
            : "";
          const porQue = e && e.motivos.length
            ? `<div class="porque">${e.posventa ? "🛟" : e.nivel === "alta" ? "🔴" : "🟡"} ${e.motivos.map(esc).join(" · ")}</div>`
            : "";
          const etiquetas = [
            etiquetaPosventa,
            etiquetaAtencion,
            x.c.compro ? `<span class="tag ok">compró</span>` : "",
            // ✅ Ya se le contestó después de su último mensaje. Se distingue de
            // "esperando humano", que antes salía igual en los dos casos y era
            // la razón de que la lista pareciera un desorden de cosas sin hacer.
            atendidoDe.get(x.tel)
              ? `<span class="tag ok">✅ respondido</span>`
              : x.c.paused
                ? `<span class="tag warn">esperando humano</span>`
                : "",
            x.c.noMolestar ? `<span class="tag no">no molestar</span>` : "",
          ].join("");
          const burbujas = x.msgs
            .slice(-14)
            .map(
              (m) =>
                `<div class="msg ${m.role === "user" ? "cli" : "bot"}">
                   <div class="txt">${esc(m.content).replace(/\n/g, "<br>")}</div>
                   ${
                     // 📷 EL BOTÓN DE VER LA FOTO, TAMBIÉN ACÁ (15-oct)
                     //
                     // 🔴 El dueño mandó una foto de prueba, abrió el panel y no
                     // vio ningún botón. El botón existía, pero solo en /chat:
                     // esta lista dibuja los mensajes con su propio HTML y se
                     // había quedado sin visor. Y mirar acá es lo natural, porque
                     // es la primera pantalla que se abre.
                     //
                     // Se reusa `visorDeMedia` de panel-chat.js en vez de copiar
                     // el markup: una sola copia que arreglar.
                     panelChat.visorDeMedia(m, panelToken())
                   }
                   <div class="hora">${esc(HORA(m.at))}</div>
                 </div>`
            )
            .join("");
          return `<details class="conv" id="c${esc(x.tel)}">
            <summary>
              <span class="tel">${esc(comoSeLlama(x.tel, x.c).texto)}${
                comoSeLlama(x.tel, x.c).sinTelefono
                  ? ` <b style="color:#ffc857">🕵️ sin teléfono</b>`
                  : ""
              }</span>
              ${etiquetas}
              <span class="meta">${x.msgs.filter((m) => m.role === "user").length} msg · ${esc(hace(x.cuando))}</span>
            </summary>
            ${porQue}
            <div class="chat">${burbujas}</div>
            <form class="resp" method="POST" action="/responder" data-tel="${esc(x.tel)}">
              <input type="hidden" name="token" value="${esc(tk)}">
              <input type="hidden" name="to" value="${esc(x.tel)}">
              <textarea name="texto" rows="2" placeholder="Escribile como BikerPro… (sale ${esc(numBot ? "del " + numBot : "del número del bot")}, no de tu WhatsApp)"></textarea>
              <button type="submit">Enviar como BikerPro</button>
            </form>
            <div class="envio"></div>
            <form class="pausa" method="POST" action="/pausar">
              <input type="hidden" name="token" value="${esc(tk)}">
              <input type="hidden" name="tel" value="${esc(x.tel)}">
              <input type="hidden" name="valor" value="${x.c.paused ? "0" : "1"}">
              <button type="submit" class="${x.c.paused ? "verde" : ""}">${
                x.c.paused
                  ? "▶️ Devolverle el chat al bot"
                  : "⏸️ Silenciar el bot en este chat"
              }</button>
            </form>
          </details>`;
        })
        .join("")
    : `<p class="vacio">Todavía no ha escrito nadie. Cuando entre el primer cliente aparece acá.</p>`;

  // Estado de la persistencia. Antes esta advertencia era FIJA, y una vez
  // montado el disco pasó a ser falsa — peor que no avisar, porque enseña a
  // ignorar los avisos. Ahora refleja la realidad y sirve para verificar de un
  // vistazo que el disco quedó bien configurado.
  // 🔴 Antes esto era `Boolean(process.env.DATA_DIR)`: daba el aviso VERDE con
  // solo existir la variable, sin comprobar que hubiera un disco. Si la ruta
  // del disco no coincidía con DATA_DIR, decía "todo bien" y los datos se
  // borraban igual. Ahora se pregunta al sistema de archivos.
  const disco = store.estadoDelDisco();
  const aguanto = disco.arranques > 1;
  const desdeTxto = disco.desde
    ? new Date(disco.desde).toLocaleDateString("es-CO", { day: "numeric", month: "short" })
    : null;

  let avisoDatos;
  if (!disco.configurado) {
    avisoDatos = `<div class="aviso">
         ⚠️ <b>DATA_DIR no está configurado: estos datos se borran en el próximo despliegue.</b>
         Montá un disco persistente en Render (Settings → Disks, mount <code>/var/data</code>)
         y poné <code>DATA_DIR=/var/data</code>. Mientras tanto, anotá los pedidos aparte —
         aunque cada uno también queda en el log como <code>PEDIDO_JSON</code>.
       </div>`;
  } else if (disco.discoAparte === false) {
    // El caso peligroso que antes salía en verde.
    avisoDatos = `<div class="aviso mal">
         🔴 <b>DATA_DIR apunta a <code>${esc(disco.dir)}</code>, pero ahí NO hay un disco montado:
         es una carpeta del contenedor y se borra en el próximo despliegue.</b>
         En Render → Settings → Disks, revisá que el <i>Mount Path</i> del disco sea
         exactamente <code>${esc(disco.dir)}</code>. Los pedidos igual quedan en el log
         como <code>PEDIDO_JSON</code>.
       </div>`;
  } else if (disco.discoAparte === true) {
    avisoDatos = `<div class="aviso ok">
         💾 <b>Disco persistente comprobado</b> (<code>${esc(disco.dir)}</code>${
      desdeTxto ? `, con datos desde el ${esc(desdeTxto)}` : ""
    }).
         ${
           aguanto
             ? `Ya sobrevivió <b>${disco.arranques} arranques</b> del bot: está probado, no supuesto.`
             : "Primer arranque con el disco: el contador de arranques empieza ahora."
         }
         Cada pedido queda además en el log de Render como <code>PEDIDO_JSON</code>.
       </div>`;
  } else {
    // No se pudo determinar. Se dice, en vez de elegir el mensaje optimista.
    avisoDatos = `<div class="aviso">
         ⚠️ <b>No se pudo comprobar si <code>${esc(disco.dir)}</code> es un disco persistente.</b>
         La variable está puesta, pero la verificación falló, así que no se puede
         afirmar que los datos sobrevivan a un despliegue. Revisá Settings → Disks.
       </div>`;
  }

  return `<!doctype html>
<html lang="es"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>BikerPro · panel del bot</title>
${panelApp.etiquetasHead(panelToken())}
<style>${panelApp.estilos}
  /* ==========================================================================
     DISEÑO MÓVIL PRIMERO (rehecho el 22-sep)
     El dueño usa este panel DESDE EL IPHONE y se veía mal. La causa era simple
     y grave: no había UNA SOLA media query. Lo que se arregló y por qué:

       · Las tablas de 6 columnas no caben en 390px: se salían o se aplastaban.
         En móvil cada fila se convierte en una TARJETA, con la etiqueta de cada
         dato al lado (sale de data-label, no de texto duplicado en el HTML).
       · Los cuadros de texto tenían 13px. iOS hace ZOOM automático en cualquier
         input de menos de 16px, y al escribirle a un cliente la página se
         agrandaba sola. Ahora los campos son de 16px: el zoom no se dispara.
       · Los botones medían ~30px de alto. La guía de Apple pide 44px para que
         el dedo acierte. Todos los botones tienen min-height 44px en móvil.
       · Faltaba el área segura del iPhone: el último botón quedaba debajo de la
         barra de gestos. Ahora hay padding con env(safe-area-inset-bottom).
       · touch-action:manipulation quita el retardo de ~300ms del doble toque,
         que es lo que hacía sentir el panel "pesado".
     ========================================================================== */
  :root{
    color-scheme:dark;
    --bg:#0f1115; --card:#161a21; --card2:#1b212b; --linea:#242a35;
    --txt:#e7e9ee; --gris:#8b93a4; --verde:#3ddc84; --amarillo:#ffb020;
    --rojo:#ff6b6b; --azul:#2563eb;
  }
  *{box-sizing:border-box}
  html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
  body{
    margin:0;font:16px/1.5 -apple-system,BlinkMacSystemFont,system-ui,"Segoe UI",sans-serif;
    background:var(--bg);color:var(--txt);
    -webkit-font-smoothing:antialiased;
    padding-bottom:calc(24px + env(safe-area-inset-bottom));
    overflow-x:hidden;
  }
  header{
    padding:12px max(16px,env(safe-area-inset-left));
    background:rgba(22,26,33,.92);backdrop-filter:saturate(180%) blur(12px);
    border-bottom:1px solid var(--linea);position:sticky;top:0;z-index:20;
  }
  h1{margin:0;font-size:17px;letter-spacing:-.01em}
  .sub2{color:var(--gris);font-size:12px;margin-top:2px}
  .badge-saldo{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:600;margin-top:6px;border:1px solid var(--linea)}
  .badge-saldo.verde{background:rgba(61,220,132,.12);color:#3ddc84;border-color:rgba(61,220,132,.3)}
  .badge-saldo.amarillo{background:rgba(255,176,32,.12);color:#ffb020;border-color:rgba(255,176,32,.3)}
  .badge-saldo.rojo{background:rgba(255,107,107,.15);color:#ff6b6b;border-color:rgba(255,107,107,.4)}
  .alerta-saldo-ia{background:#42161a;border:1px solid #ff6b6b;color:#ffb3b8;padding:12px 16px;border-radius:12px;font-size:14px;margin-bottom:14px}
  main{padding:16px;max-width:920px;margin:0 auto}
  /* scroll-margin-top deja el título visible cuando se salta a una sección:
     sin esto la cabecera fija (sticky) le tapa la primera línea. */
  h2{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--gris);margin:26px 0 10px;scroll-margin-top:76px}
  .conv{scroll-margin-top:76px}

  /* --- Tarjetas de números --- */
  .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
  .kpi{background:var(--card);border:1px solid var(--linea);border-radius:14px;padding:14px;text-align:center}
  .kpi b{display:block;font-size:24px;letter-spacing:-.02em}
  .kpi span{font-size:11px;color:var(--gris)}
  .kpi.ok b{color:var(--verde)}.kpi.warn b{color:var(--amarillo)}

  /* --- Tablas --- */
  .tabla{background:var(--card);border:1px solid var(--linea);border-radius:14px;overflow:hidden}
  table{width:100%;border-collapse:collapse}
  th,td{padding:11px 12px;text-align:left;border-bottom:1px solid var(--linea);vertical-align:top;font-size:13px}
  tr:last-child td{border-bottom:0}
  th{background:var(--card2);font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:var(--gris)}
  .sub{color:var(--gris);font-size:12px;margin-top:2px}
  /* 🛒 El producto de cada pedido, con color propio. Dos productos que se
     distinguen solo por el texto se confunden leyendo rápido una lista de 30
     pedidos; con el color puesto, no. */
  .prod{display:inline-block;padding:2px 8px;border-radius:99px;font-size:12px;white-space:nowrap}
  .prodA{background:#16304a;color:#a9cdf5;border:1px solid #2b5480}
  .prodB{background:#3a2555;color:#d9b8ff;border:1px solid #6b3fa0}
  .nowrap{white-space:nowrap}
  .vacio{color:var(--gris);text-align:center;padding:26px}

  /* --- Conversaciones --- */
  .conv{background:var(--card);border:1px solid var(--linea);border-radius:14px;margin-bottom:10px;padding:12px 14px}
  .conv[open]{border-color:#2f3947;background:#171c24}
  .conv summary{
    cursor:pointer;display:flex;gap:8px;align-items:center;flex-wrap:wrap;
    list-style:none;min-height:32px;
  }
  .conv summary::-webkit-details-marker{display:none}
  /* 🧭 Barra de atajos, pegada arriba. Con scroll-margin en los destinos para que
     el título no quede tapado por ella al saltar. */
  .atajos{position:sticky;top:0;z-index:20;display:flex;gap:6px;
    background:rgba(13,17,23,.94);backdrop-filter:blur(6px);
    padding:8px 0 9px;margin:0 0 10px;border-bottom:1px solid #242a35}
  .atajos a{flex:1;text-align:center;text-decoration:none;color:#c8cfdd;font-size:13px;
    font-weight:600;background:#1b212b;border:1px solid #2c3340;border-radius:9px;
    padding:10px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .atajos a:active{background:#232b36}
  h2,.atencion,#atencion,#chats{scroll-margin-top:64px}
  /* 📁 Secciones plegadas: lo que es de consulta no ocupa media pantalla. */
  .plegable{background:#161a21;border:1px solid #242a35;border-radius:10px;
    padding:10px 12px;margin:14px 0}
  .plegable>summary{cursor:pointer;list-style:none;font-size:15px;color:#e7e9ee}
  .plegable>summary::-webkit-details-marker{display:none}
  .plegable>summary::after{content:"▸";float:right;color:#8b93a4;transition:transform .15s}
  .plegable[open]>summary::after{transform:rotate(90deg)}
  .plegable .pista{display:block;font-size:11px;color:#8b93a4;font-weight:400;margin-top:2px}
  /* ⬆️ Volver arriba. Aparece solo cuando ya se bajó, para no tapar nada. */
  .subir{position:fixed;right:14px;bottom:16px;z-index:30;width:46px;height:46px;
    display:none;align-items:center;justify-content:center;text-decoration:none;
    font-size:22px;color:#e7e9ee;background:#1f6feb;border-radius:50%;
    box-shadow:0 3px 12px rgba(0,0,0,.45)}
  .subir.verse{display:flex}
  .conv summary::after{
    content:"›";margin-left:auto;color:var(--gris);font-size:22px;line-height:1;
    transition:transform .18s ease;
  }
  .conv[open] summary::after{transform:rotate(90deg)}
  .tel{font-weight:650;letter-spacing:-.01em}
  .meta{color:var(--gris);font-size:12px}
  .tag{font-size:10px;padding:3px 8px;border-radius:99px;background:#2a313d;color:#c8cfdd;white-space:nowrap}
  .tag.ok{background:#12351f;color:var(--verde)}.tag.warn{background:#3a2d0c;color:var(--amarillo)}.tag.no{background:#3a1414;color:var(--rojo)}
  .tag.oficina{background:#132c40;color:#7fd1ff}
  /* 🔴🟡 Estas dos se usaban desde siempre en la etiqueta de atención y NUNCA
     estuvieron definidas: salían con el gris de .tag a secas, así que "atender"
     y "revisar" se veían igual. */
  .tag.alta{background:#3a1414;color:#ff9aa4}
  .tag.media{background:#3a2d0c;color:#ffd479}
  /* 🛟 POSVENTA. Violeta, que no choca con el rojo de urgente ni el amarillo de
     revisar: es una categoría distinta, no un nivel más de lo mismo. */
  .tag.posventa{background:#33204d;color:#d9b8ff;border:1px solid #6b3fa0;font-weight:700}

  /* --- Burbujas del chat --- */
  .chat{
    margin-top:12px;display:flex;flex-direction:column;gap:7px;
    max-height:58vh;overflow-y:auto;-webkit-overflow-scrolling:touch;
    padding-right:2px;overscroll-behavior:contain;
  }
  .msg{max-width:84%;padding:8px 11px;border-radius:14px;font-size:14px;word-break:break-word}
  .msg.cli{align-self:flex-start;background:#222834;border-bottom-left-radius:5px}
  .msg.bot{align-self:flex-end;background:#12563a;border-bottom-right-radius:5px}
  .hora{font-size:10px;color:var(--gris);margin-top:3px;opacity:.85}

  /* --- Responder --- */
  .resp{margin-top:12px;display:flex;gap:8px;align-items:flex-start}
  .resp textarea{
    flex:1;background:#0f1319;border:1px solid #2d3542;color:var(--txt);
    border-radius:12px;padding:11px;
    /* 16px NO es decorativo: menos que eso hace que iOS agrande la página */
    font:16px/1.45 inherit;resize:vertical;min-height:46px;
    transition:border-color .15s ease;
  }
  .resp textarea:focus{outline:none;border-color:#3b82f6}
  .resp button{
    background:#12693f;border:0;color:#fff;padding:0 16px;min-height:46px;
    border-radius:12px;font-size:15px;font-weight:600;cursor:pointer;
    white-space:nowrap;touch-action:manipulation;transition:background .15s ease,transform .1s ease;
  }
  .resp button:active{transform:scale(.97)}
  .resp button:hover{background:#158a51}
  .envio{margin-top:8px;font-size:13px;min-height:18px}
  .envio.ok{color:var(--verde)}.envio.mal{color:var(--rojo)}.envio.wait{color:#ffd479}
  /* 🎯 Columna "se fueron sin escribir": el color es el que hace leer la tabla de
     un vistazo. Rojo = el creativo trae clics que no quieren hablar. */
  td.mal{color:var(--rojo);font-weight:700}td.medio{color:#ffd479}td.bien{color:var(--verde)}
  .resp button:disabled{opacity:.5;cursor:default}
  .pausa{margin-top:8px}
  .pausa button{
    background:#2a313d;border:1px solid #3a4250;color:#c8cfdd;padding:9px 14px;
    border-radius:10px;font-size:13px;cursor:pointer;touch-action:manipulation;min-height:38px;
  }
  .pausa button:active{transform:scale(.97)}
  .pausa button.verde{background:#12351f;border-color:#1d6b3d;color:#8ff0b5}
  .res{padding:10px 13px;border-radius:10px;margin-bottom:12px;font-size:13px}
  .res.ok{background:#12351f;border:1px solid #1d6b3d;color:#8ff0b5}
  .atencion{background:#161a21;border:1px solid #242a35;border-radius:10px;padding:12px;margin:14px 0}
  .atencion h3{margin:0 0 8px;font-size:14px}
  .atencion.ok h3{margin:0;color:#8ff0b5}
  .fila{display:flex;gap:8px;align-items:center;padding:7px 9px;border-radius:8px;margin-bottom:5px;text-decoration:none;color:#e7e9ee;background:#1b212b;border-left:3px solid #6b5416}
  .fila.alta{border-left-color:#ff6b6b;background:#241417}
  .fila.media{border-left-color:#ffb020;background:#241f14}
  /* 🛟 POSVENTA — garantía, cambio, o algo que llegó mal.
     Va DESPUÉS de .alta y .media para ganarle al borde: el chat sigue siendo
     urgente, pero se tiene que poder separar de un vistazo de los otros
     urgentes, porque se atiende distinto (no es una venta que se puede perder,
     es un cliente que ya pagó y tiene un problema).
     El borde es más grueso a propósito: en un celular, al sol, el color solo no
     alcanza para distinguirlo. */
  .fila.posventa{border-left-color:#a06bff;border-left-width:5px;background:#1d1630}
  .fila.posventa .punto span{border-color:#a06bff}
  /* El atajo de arriba, del mismo violeta, para que la asociación sea inmediata. */
  .atajos a.atajoPosventa{background:#33204d;border-color:#6b3fa0;color:#d9b8ff}
  .fila:hover{background:#232b36}
  .fila .por{font-size:12px;color:#c8cfdd;flex:1}
  .fila .cuando{font-size:11px;color:#8b93a4}
  /* Agrupado por día. */
  .atencion .grupo{margin-bottom:10px}
  .atencion .grupo h4{margin:8px 0 5px;font-size:12px;color:#9aa4b8;text-transform:uppercase;
    letter-spacing:.5px;font-weight:600}
  .atencion .desglose{font-weight:400;color:#9aa4b8;font-size:12px}
  .fila .filaLink{display:flex;gap:8px;align-items:center;flex:1;min-width:0;
    text-decoration:none;color:#e7e9ee}
  .fila .filaLink b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:45%}
  /* 🔘 EL PUNTO. El área de toque es de 34px aunque el círculo mida 15: el dueño
     opera del celular y un blanco de 15px se falla. El círculo chico es solo lo
     que se VE; lo que se toca es el botón entero. */
  .fila .punto{-webkit-appearance:none;appearance:none;background:transparent;border:0;
    padding:0;margin:0;width:34px;height:34px;min-width:34px;display:flex;
    align-items:center;justify-content:center;cursor:pointer;flex:none}
  .fila .punto span{display:block;width:15px;height:15px;border-radius:50%;
    border:2px solid #7d8698;background:transparent;transition:background .12s,border-color .12s}
  .fila.alta .punto span{border-color:#ff6b6b}
  .fila.media .punto span{border-color:#ffb020}
  .fila .punto:active span{transform:scale(.88)}
  /* Respondido: el punto se llena de verde y el renglón se apaga. Se queda en su
     lugar — se lee como una lista de tareas tachadas. */
  .fila.hecho{border-left-color:#2ea043;background:#151a18;opacity:.55}
  .fila.hecho .punto span{background:#2ea043;border-color:#2ea043}
  .fila.hecho .filaLink b{text-decoration:line-through;text-decoration-color:#6b7280}
  /* 💰 Atajo para registrar la venta sin entrar a buscar el formulario. El bot no
     puede tomar el pedido en un chat que atiende un humano, así que este camino
     es el único que existe para esas ventas. */
  .fila .vendio{display:flex;align-items:center;justify-content:center;
    width:34px;height:34px;min-width:34px;flex:none;text-decoration:none;
    border:1px solid #2c3340;border-radius:8px;background:#1f2630;font-size:14px}
  .fila .vendio:hover{background:#16341f;border-color:#2ea043}
  .tag.alta{background:#3a1414;color:#ff9b9b}
  .tag.media{background:#3a2d0c;color:#ffd479}
  .porque{margin-top:8px;font-size:12px;color:#ffd479;background:#241f14;padding:7px 9px;border-radius:8px}
  .res.mal{background:#3a1414;border:1px solid #6b1616;color:#ffb3b3}
  .aviso{background:#3a2d0c;border:1px solid #6b5416;color:#ffd479;padding:11px 13px;border-radius:10px;font-size:13px;margin-bottom:14px}
  .aviso.ok{background:#12351f;border-color:#1d6b3d;color:#8ff0b5}
  .aviso.mal{background:#3d1418;border-color:#7d2630;color:#ff9aa4}
  code{background:#0b0d11;padding:1px 5px;border-radius:4px;font-size:12px}
  .kpi.big b{font-size:26px}
  .kpi .d{display:block;font-size:11px;font-style:normal;margin-top:3px;color:#8b93a4}
  .kpi .d.up{color:#3ddc84}.kpi .d.dn{color:#ff6b6b}
  .nota{color:#8b93a4;font-size:12px;margin:8px 0 0}
  /* ✅ "ya la envié": el campo del número de guía va angosto y al lado del
     botón, para que la fila no crezca en el celular. */
  .acc.despachar{display:flex;gap:4px;align-items:center;margin-bottom:4px}
  .acc.despachar input{width:78px;min-width:0;background:#0f141b;border:1px solid #263041;
    color:#e6edf3;border-radius:7px;padding:5px 7px;font-size:12px;font-family:inherit}
  ${panelChat.estilosDelVisor()}
  /* 🔎 Buscador de chats. Ancho completo y alto generoso: se usa con el pulgar. */
  .buscarChat{display:flex;gap:8px;margin:12px 0 0}
  .buscarChat input{flex:1;min-width:0;background:#0f141b;border:1px solid #263041;
    color:#e6edf3;border-radius:10px;padding:11px 13px;font-size:15px;font-family:inherit}
  .buscarChat button{background:#1f6feb;border:0;color:#fff;border-radius:10px;
    padding:11px 18px;font-size:15px;font-weight:700;white-space:nowrap}
  /* --- Embudo --- */
  .embudo{background:var(--card);border:1px solid var(--linea);border-radius:14px;padding:14px}
  .paso{position:relative;display:flex;align-items:center;gap:12px;padding:10px 12px;margin-bottom:6px;border-radius:10px;overflow:hidden;background:#12161d}
  .paso .barra{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#1d4ed8,#2563eb);opacity:.28}
  .paso.fuga .barra{background:linear-gradient(90deg,#7d2630,#c2410c);opacity:.34}
  .paso .etiq{position:relative;flex:1;font-size:14px}
  .paso .etiq b{font-size:19px;margin-right:6px}
  .paso .etiq .sub{display:block;font-size:11px}
  .paso .etiq .ref{display:block;font-size:11px;color:#9fb3c8;margin-top:3px}
  .chatlink{font-size:11px;font-weight:600;color:#7fd1ff;text-decoration:none;border:1px solid #2a4a5e;
    border-radius:6px;padding:1px 6px;margin-left:6px;white-space:nowrap}
  .acc{display:inline}
  .mini{background:#2a1a1c;border:1px solid #5e2a2a;color:#ff9aa4;border-radius:7px;
    padding:4px 8px;font-size:11px;font-weight:600}
  tr.anulado{opacity:.55}
  tr.anulado .mini{background:#1a2a1e;border-color:#2a5e3a;color:#7ee2a8}
  .paso .baja{position:relative;text-align:right;font-size:14px;color:var(--rojo);font-weight:600;white-space:nowrap}
  .paso .baja .sub{display:block;font-weight:400}
  .paso.fuga{outline:1px solid #7d2630}

  .acciones{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 0}
  .btn{
    background:var(--card2);border:1px solid #2d3542;color:var(--txt);
    padding:0 14px;min-height:44px;display:inline-flex;align-items:center;gap:6px;
    border-radius:12px;text-decoration:none;font-size:14px;font-weight:500;
    touch-action:manipulation;transition:background .15s ease,transform .1s ease;
  }
  .btn:hover{background:#232b36}
  .btn:active{transform:scale(.98)}
  .btn.destacado{background:#1d4ed8;border-color:var(--azul);font-weight:700}
  .btn.destacado:hover{background:var(--azul)}

  /* ==========================================================================
     MÓVIL — hasta 640px. Es la pantalla real de uso.
     ========================================================================== */
  @media (max-width:640px){
    main{padding:12px}
    h1{font-size:16px}
    h2{margin:22px 0 8px}

    /* Dos columnas fijas: el auto-fit metía tres KPIs apretados y se cortaban */
    .kpis{grid-template-columns:1fr 1fr;gap:8px}
    .kpi{padding:12px 10px}
    .kpi b{font-size:21px}
    .kpi.big b{font-size:23px}

    /* --- LA TABLA SE VUELVE TARJETAS ---
       Una tabla de 6 columnas en 390px es ilegible. Cada fila pasa a ser una
       tarjeta y cada celda muestra su etiqueta, que viene de data-label. */
    .tabla{background:transparent;border:0;border-radius:0;overflow:visible}
    .tabla table,.tabla tbody,.tabla tr,.tabla td{display:block;width:100%}
    .tabla tr:first-child{display:none}          /* la fila de encabezados */
    .tabla tr{
      background:var(--card);border:1px solid var(--linea);border-radius:14px;
      padding:10px 12px;margin-bottom:10px;
    }
    /* La etiqueta a la izquierda y el valor a la derecha, y si el valor es
       largo se va solo al renglón siguiente en vez de partirse en pedazos.
       El margin-right:auto de la etiqueta es lo que empuja el valor a la
       derecha sin necesitar un div extra alrededor del valor. */
    .tabla td{
      border:0;padding:6px 0;display:flex;flex-wrap:wrap;
      justify-content:flex-end;align-items:baseline;gap:2px 12px;
      font-size:14px;text-align:right;
    }
    .tabla td::before{
      content:attr(data-label);color:var(--gris);font-size:11px;
      text-transform:uppercase;letter-spacing:.04em;
      margin-right:auto;text-align:left;flex:0 0 auto;max-width:42%;
    }
    /* El dato secundario (teléfono, dirección, forma de pago) baja a su propio
       renglón. Antes quedaba pegado al lado del principal: "Bogota Cra 7 #80". */
    .tabla td .sub{flex:0 0 100%;text-align:right;margin-top:0}
    .tabla td:empty{display:none}
    /* La celda vacía de "todavía no hay pedidos" no debe verse como tarjeta */
    .tabla td.vacio{display:block;text-align:center;padding:20px}
    .tabla td.vacio::before{content:none}

    .conv{padding:12px;border-radius:14px}
    .meta{width:100%;order:3}
    .msg{max-width:90%;font-size:14px}
    .chat{max-height:62vh}

    /* El botón de enviar abajo y a lo ancho: al lado quedaba de 60px y el
       cuadro de texto sin espacio para leer lo que se estaba escribiendo. */
    .resp{flex-direction:column;gap:8px}
    .resp textarea{width:100%;min-height:76px}
    .resp button{width:100%;min-height:48px;font-size:16px}

    .acciones{flex-direction:column}
    .btn{width:100%;justify-content:center}

    .fila{padding:10px;min-height:44px}
    .aviso,.res{font-size:13px;padding:11px 12px;border-radius:12px}
  }

  /* Pantallas muy angostas (iPhone SE y similares) */
  @media (max-width:360px){
    .kpis{grid-template-columns:1fr}
    .tabla td{flex-direction:column;gap:2px}
    .tabla td::before{flex:none}
  }

  /* Respeta a quien pidió menos animación en el sistema */
  @media (prefers-reduced-motion:reduce){
    *{transition:none!important;scroll-behavior:auto!important}
  }
</style></head>
<body>
<header>
  <h1>🏍️ BikerPro · panel del bot</h1>
  <div class="sub2">${esc(numBot || "poné BOT_WHATSAPP en Render para ver acá el número del bot")} · se refresca cada 45 s (nunca mientras escribís)</div>
  ${bloqueSaldoIA}
  ${panelApp.boton}
</header>
<main id="arriba">
  ${alertaSaldoBanner}
  <!-- 🧭 ATAJOS. Barra pegada arriba: de acá se salta directo a lo que se usa,
       sobre todo a las conversaciones, que están al final de la página porque
       arriba van los números y los pendientes. Antes había que deslizar por los
       38 despachados para llegar a un chat. -->
  <nav class="atajos">
    <a href="#atencion">🔴 Atender${chatsPendientes.length ? ` (${chatsPendientes.length})` : ""}</a>
    ${dePosventa.length ? `<a class="atajoPosventa" href="#atencion">🛟 Posventa (${dePosventa.length})</a>` : ""}
    <a href="#pendientes">📋 Despachar${pendientes.length ? ` (${pendientes.length})` : ""}</a>
    <a href="/radar?token=${esc(panelToken())}">📡 Radar 99E</a>
    <a href="#chats">💬 Chats</a>
  </nav>
  ${aviso || ""}
  ${avisoDatos}
  ${
    // ======================================================================
    // 💰 LOS NÚMEROS DEL DÍA, PRIMERO (25-sep)
    //
    // El dueño: "lo único que cambiaría es dejar el apartado de ventas —cuántas
    // ventas, unidades y todo eso— como arriba, para que se viera cuando entro".
    //
    // Es la primera pregunta cuando se abre el panel: cómo vamos hoy. Antes
    // había que pasar por la lista de chats por atender para llegar a los
    // números.
    //
    // 🔑 Y ESTO SE PUEDE MOVER AHORA SIN RIESGO, no antes: la barra de atajos
    // muestra "Atender (N)" con el conteo y salta ahí de un toque. Sin esa
    // barra, bajar la lista de atención habría sido enterrar plata en riesgo —
    // los chats que esperan respuesta son lo único de esta pantalla que se
    // pierde si nadie lo ve.
    // ======================================================================
    tarjetas
  }
  <span id="atencion"></span>
  ${bloqueAtencion}
  ${bloqueEmbudo}
  <h2 id="pendientes">📋 Pendientes de despachar${pendientes.length ? ` · ${pendientes.length}` : ""}</h2>
  ${
    pendientes.length
      ? `<p class="nota">Del más viejo al más nuevo: lo de arriba es lo que lleva más tiempo esperando.
         Suman <b>${esc(fmtCOP(totalPendiente))}</b> por recaudar.${
           sinCelularCuantos
             ? ` <b style="color:#ff9aa4">${sinCelularCuantos} sin celular: a esos no les podés hacer la guía todavía.</b>`
             : ""
         }</p>`
      : ""
  }
  <div class="tabla"><table>
    <tr><th>Fecha</th><th>Cliente</th><th>Dirección</th><th>Producto</th><th>Total</th><th>Anuncio</th><th></th></tr>
    ${filasPendientes}
  </table></div>

  ${bloqueAnulados}

  ${
    // ======================================================================
    // 📁 LOS DESPACHADOS VAN PLEGADOS (25-sep)
    //
    // DE DÓNDE SALE. El dueño: "ya hay como 38 pedidos que se han despachado,
    // entonces salen literalmente el listado de los 38 para abajo. Cuando estoy
    // respondiendo al chat, que lo hago desde el celular, me baja de una vez a
    // los chats de abajo y para subir toca deslizar mucho mucho".
    //
    // 🔑 Y EL PROBLEMA CRECE SOLO: los despachados no se borran nunca (a
    // propósito, es contabilidad), así que cada día que pasa la página es más
    // larga y las conversaciones —lo que más se usa— quedan más abajo.
    //
    // Plegado se ve el número, que es lo que se consulta de un vistazo, y la
    // tabla se abre solo cuando hace falta buscar una guía.
    // ======================================================================
    despachados.length
      ? `<details class="plegable">
           <summary><b>✅ Ya despachados · ${despachados.length}</b><span
             class="pista">tocá para ver la lista</span></summary>
           <p class="nota">Ya tienen su guía enviada al cliente. Quedan acá para consultar:
             <b>no se borran nunca</b>.</p>
           <div class="tabla"><table>
             <tr><th>Fecha</th><th>Cliente</th><th>Dirección</th><th>Producto</th><th>Total</th><th>Guía</th><th></th></tr>
             ${filasDespachados}
           </table></div>
         </details>`
      : `<h2>✅ Ya despachados</h2><p class="nota">Todavía no hay ninguno despachado hoy.</p>`
  }
  ${
    // La tabla de anuncios es de consulta, no de trabajo diario: también plegada.
    bloqueAnuncios
      ? `<details class="plegable">
           <summary><b>📣 Por anuncio: charlas, clics muertos y ventas</b>
             <span class="pista">cuál creativo trae gente que sí habla</span></summary>
           ${bloqueAnuncios}
         </details>`
      : ""
  }
  <h2 id="chats">💬 Conversaciones</h2>
  <!-- ====================================================================
       🔎 BUSCADOR DE CHATS (9-oct)

       DE DÓNDE SALE, textual: *"No hay un buscador para los chats"*. Y no lo
       había: el atajo «💬 Chats» de arriba solo bajaba a esta lista, que
       muestra las conversaciones recientes. Con 315 conversaciones en un día,
       un cliente de ayer no se encuentra scrolleando.

       El buscador vivía escondido DENTRO de /chat, o sea que había que llegar a
       la pantalla de un cliente para poder buscar otro. Y encima solo miraba
       los pedidos. Ahora busca también en los chats: ver buscarChats() en
       panel-chat.js.
       ==================================================================== -->
  <form class="buscarChat" method="get" action="/chat">
    <input type="hidden" name="token" value="${esc(panelToken())}">
    <input type="search" name="q" placeholder="🔎 Buscar un chat por nombre o celular"
      autocomplete="off" enterkeyhint="search">
    <button type="submit">Buscar</button>
  </form>
  <p class="nota">Encuentra también a los clientes <b>sin pedido</b> — los que quedaron a medias
    o pagaron y nunca se cerró la venta. Sirve el celular con o sin el 57, con espacios o guiones.</p>
  ${bloquesConv}
</main>
<!-- ⬆️ Volver arriba. Fijo, porque el dueño trabaja del celular y la página es
     larga por diseño: los despachados no se borran nunca. -->
${panelChat.scriptDelVisor()}
<a href="#arriba" class="subir" id="subir" title="Volver arriba">↑</a>
<script>
// La clave del panel, para los envíos que van por fetch. No agrega exposición:
// ya viaja en los campos ocultos de cada formulario de esta misma página.
var PANEL_TOKEN_JS = ${JSON.stringify(panelToken())};

// ── ENVIAR SIN RECARGAR ──────────────────────────────────────────────────────
// Antes el formulario hacía POST normal y el navegador recargaba la página.
// Eso cerraba la conversación abierta y no dejaba ver si el mensaje salió, así
// que el dueño le daba enviar 2-3 veces y el cliente recibía duplicados.
document.querySelectorAll("form.resp").forEach(function (f) {
  var estado = f.parentElement.querySelector(".envio");
  var btn = f.querySelector("button");
  var ta = f.querySelector("textarea");
  f.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var texto = ta.value.trim();
    if (!texto) return;
    btn.disabled = true;                       // candado contra el doble clic
    estado.className = "envio wait";
    estado.textContent = "Enviando…";
    // ========================================================================
    // 🔴 POR QUÉ ACÁ NO SE USA FormData (bug encontrado el 22-sep, iPhone)
    //
    // Esto era "body: new FormData(f)" y el botón NO FUNCIONABA NUNCA. Dos
    // fallas encimadas, las dos medidas contra el servicio real:
    //
    //  1. El servidor solo parsea JSON y urlencoded (express.urlencoded). Un
    //     cuerpo multipart/form-data le llega VACÍO, así que req.body.token
    //     queda undefined y responde 403.
    //       multipart  -> HTTP 403 Forbidden
    //       urlencoded -> HTTP 200  ✅
    //
    //  2. En el Safari del iPhone el fetch con FormData ni siquiera salía:
    //     tiraba "The string did not match the expected pattern", que este
    //     panel mostraba como "Error de red" — y eso manda a buscar el
    //     problema en la conexión o en Meta, cuando estaba acá.
    //
    // Se arma a mano en vez de "new URLSearchParams(new FormData(f))" para no
    // tocar FormData en absoluto, que es justamente lo que rompe en Safari.
    //
    // ⚠️ OJO al editar: este bloque vive DENTRO de un template literal de
    // JavaScript. Acá NO se pueden usar comillas invertidas, ni el signo de
    // dólar seguido de llave: las dos cosas cortan el texto y dejan el panel
    // con SyntaxError. Ya rompió dos veces, incluso en un comentario.
    // ========================================================================
    var datos = new URLSearchParams();
    Array.prototype.forEach.call(f.elements, function (el) {
      if (el.name) datos.append(el.name, el.value);
    });

    fetch("/responder?json=1", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: datos.toString()
    })
      .then(function (r) {
        // Un 403 devuelve "Forbidden" en texto plano, no JSON: sin esto
        // r.json() explota y el fallo sale disfrazado de "Error de red".
        if (r.status === 403) {
          throw new Error(
            "la clave del panel no coincide. Volvé a abrir el panel con el token " +
              "correcto (el valor de PANEL_TOKEN en Render)."
          );
        }
        if (!r.ok) throw new Error("el servidor respondió " + r.status + ".");
        return r.json();
      })
      .then(function (d) {
        if (d.duplicado) {
          estado.className = "envio wait";
          estado.textContent = "⏭️ " + d.aviso;
          ta.value = "";
          return;
        }
        if (d.ok) {
          estado.className = "envio ok";
          estado.textContent = "✅ Enviado como BikerPro a las " + (d.hora || "");
          // Pintar la burbuja de una, sin esperar a recargar
          var chat = f.parentElement.querySelector(".chat");
          if (chat) {
            var b = document.createElement("div");
            b.className = "msg bot";
            b.innerHTML = '<div class="txt"></div><div class="hora">' + (d.hora || "") + " · vos</div>";
            b.querySelector(".txt").textContent = texto;
            chat.appendChild(b);
            chat.scrollTop = chat.scrollHeight;
          }
          ta.value = "";
        } else {
          estado.className = "envio mal";
          estado.textContent = "🔴 " + (d.error || "No se pudo enviar.");
        }
      })
      .catch(function (e) {
        estado.className = "envio mal";
        estado.textContent = "🔴 No salió: " + e.message + " El mensaje NO se envió, se puede reintentar.";
      })
      .finally(function () { btn.disabled = false; });
  });
});

// ── REFRESCO QUE NO INTERRUMPE ───────────────────────────────────────────────
// El refresco fijo cada 30s cerraba la conversación abierta: parecía que la
// ventana "se cerraba sola". Ahora espera a que no estés ocupado, y recuerda
// cuál conversación tenías abierta.
(function () {
  var CLAVE = "bikerpro_chat_abierto";

  // Al cargar, volver a abrir la conversación que estaba abierta
  try {
    var abierto = localStorage.getItem(CLAVE);
    if (abierto) {
      var d = document.getElementById(abierto);
      if (d) { d.open = true; d.scrollIntoView({ block: "center" }); }
    }
  } catch (e) {}

  document.querySelectorAll("details.conv").forEach(function (d) {
    d.addEventListener("toggle", function () {
      try {
        if (d.open) localStorage.setItem(CLAVE, d.id);
        else if (localStorage.getItem(CLAVE) === d.id) localStorage.removeItem(CLAVE);
      } catch (e) {}
    });
  });

  function ocupado() {
    var a = document.activeElement;
    // Escribiendo en un cuadro de texto
    if (a && (a.tagName === "TEXTAREA" || a.tagName === "INPUT")) return true;
    // Hay texto sin enviar en algún cuadro
    var hayTexto = false;
    document.querySelectorAll("form.resp textarea").forEach(function (t) {
      if (t.value.trim()) hayTexto = true;
    });
    if (hayTexto) return true;
    // Hay un mensaje enviándose
    if (document.querySelector(".envio.wait")) return true;
    // 🔘 Hay un punto guardándose. Si se recargara justo ahora, el panel podría
    // pintarse con el estado viejo y el punto "se desprendería" solo a la vista.
    if (window.__puntosEnVuelo > 0) return true;
    return false;
  }

  // ==========================================================================
  // 30-sep · CADA 3 MINUTOS, Y NADA SI LA PESTAÑA NO SE ESTA MIRANDO
  //
  // Esto recargaba cada 45 segundos, SIEMPRE: con la pestaña en el fondo, con el
  // celular en el bolsillo, toda la noche. Y cada recarga del panel le cuesta al
  // bot cientos de MB (medido en analisis/memoria-del-panel-30sep.js), asi que
  // una pestaña olvidada abierta alcanzaba para que Render lo matara por memoria.
  // Fueron 74 reinicios.
  //
  // Dos cambios, y el segundo es el que importa:
  //   1. de 45 segundos a 3 minutos
  //   2. si la pestaña no esta a la vista, no recarga nada
  //
  // Y para no perder frescura donde si se nota: al volver a la pestaña se
  // refresca en el momento. O sea que ve datos mas frescos que antes justo
  // cuando esta mirando, y el bot no trabaja cuando no lo mira.
  // ==========================================================================
  var cargadoEn = Date.now();

  setInterval(function () {
    if (document.hidden) return;
    if (!ocupado()) location.reload();
  }, 180000);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) return;
    if (ocupado()) return;
    // El minuto de gracia evita una recarga si solo cambio de pestaña y volvio.
    if (Date.now() - cargadoEn > 60000) location.reload();
  });
})();

// ============================================================================
// 🔘 MARCAR UN CHAT COMO RESPONDIDO, SIN RECARGAR NADA
//
// Antes esto era un formulario: POST → redirect → el navegador recargaba el
// panel entero. En un celular con datos es un segundo largo de pantalla en
// blanco, y el chat además saltaba a otro bloque.
//
// 🔑 AHORA SE PINTA PRIMERO Y SE GUARDA DESPUÉS (respuesta optimista). El punto
// cambia de color en el mismo toque, sin esperar la red. Si el guardado falla,
// se revierte y se avisa: es mejor eso que un dedo esperando a que el servidor
// conteste para saber si el toque sirvió.
// ============================================================================
// ============================================================================
// ⬆️ EL BOTÓN DE VOLVER ARRIBA
//
// Aparece recién cuando ya se bajó una pantalla, para no tapar nada mientras se
// lee el principio. La página es larga por diseño —los despachados no se borran
// nunca— así que este botón no es un adorno: es el atajo de vuelta.
//
// ⚠️ Nada de comillas invertidas ni de dólar-llave acá: este bloque vive dentro
// de un template literal y eso ya rompió el panel dos veces.
// ============================================================================
(function () {
  var btn = document.getElementById("subir");
  if (!btn) return;
  function revisar() {
    if (window.scrollY > 400) btn.classList.add("verse");
    else btn.classList.remove("verse");
  }
  window.addEventListener("scroll", revisar, { passive: true });
  revisar();
  btn.addEventListener("click", function (ev) {
    ev.preventDefault();
    // Suave, y sin dejar "#arriba" pegado en la barra de direcciones: si queda,
    // el refresco automático vuelve a saltar ahí solo.
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

window.__puntosEnVuelo = 0;
function marcarChat(btn) {
  var fila = btn.closest(".fila");
  if (!fila || fila.dataset.guardando === "1") return;
  var tel = fila.dataset.tel;
  var estaba = fila.dataset.listo === "1";

  // 1) Reacciona YA.
  fila.dataset.listo = estaba ? "0" : "1";
  fila.classList.toggle("hecho", !estaba);
  fila.dataset.guardando = "1";
  window.__puntosEnVuelo++;
  recontarFaltan();

  // 2) Y recién después se guarda.
  var cuerpo =
    "token=" + encodeURIComponent(PANEL_TOKEN_JS) + "&tel=" + encodeURIComponent(tel) + "&json=1";
  if (estaba) cuerpo += "&deshacer=1";

  fetch("/atendido?json=1", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: cuerpo,
  })
    .then(function (r) {
      // 🔴 Un 403 es la clave del panel, no un problema de conexión. Sin este
      // caso el dueño leía "No se pudo guardar. Revisá la conexión" y se iba a
      // buscar el problema al router. Mismo tratamiento que /responder.
      if (r.status === 403) {
        throw new Error(
          "la clave del panel no coincide. Volvé a abrir el panel con el token correcto."
        );
      }
      if (!r.ok) throw new Error("el servidor respondió " + r.status + ".");
    })
    .catch(function (e) {
      // Revertir: que la pantalla no diga algo que el servidor no guardó.
      fila.dataset.listo = estaba ? "1" : "0";
      fila.classList.toggle("hecho", estaba);
      recontarFaltan();
      alert("No se pudo guardar: " + (e && e.message ? e.message : "revisá la conexión") + " Tocá de nuevo.");
    })
    .then(function () {
      fila.dataset.guardando = "0";
      window.__puntosEnVuelo--;
    });
}

/** Mantiene los contadores al día sin ir al servidor. */
function recontarFaltan() {
  var total = 0;
  document.querySelectorAll(".atencion .grupo").forEach(function (g) {
    var faltan = g.querySelectorAll('.fila[data-listo="0"]').length;
    total += faltan;
    var h4 = g.querySelector("h4");
    // ⚠️ Las barras invertidas van DOBLES, y no es un descuido. Este bloque vive
    // dentro de un template literal de JavaScript, y ahí una barra invertida
    // sola se descarta al generar la página: los atajos de la expresión regular
    // llegarían al navegador convertidos en letras sueltas y no coincidirían con
    // nada. Parsea igual, así que no hay error: el contador simplemente no se
    // actualiza nunca. Lo vigila test-atendido-y-orden.js.
    if (h4) h4.textContent = h4.textContent.replace(/·\\s*\\d+\\s*$/, "· " + faltan);
  });
  var etiqueta = document.getElementById("faltan");
  if (etiqueta) etiqueta.textContent = total;
}
${panelApp.guion()}
</script>
</body></html>`;
}

module.exports = { render };
