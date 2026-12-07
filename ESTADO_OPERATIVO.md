# Estado Operativo — BikerPro

**Última actualización:** 2026-12-07 (COT)  
**Último commit de código del bot:** `1f8a738` (descuento pago anticipado: `-$5.000` en `< $150.000`, `-$7.000` en `>= $150.000`)

## Resumen de hoy (2026-12-04)
- **Despacho:** `51` guías emitidas en la jornada principal + `2` guías adicionales de la tarde (`53` en total), enviadas a clientes y números de impresión con sus manifiestos.
- **Novedades 99 Envíos:** `9/9` novedades nuevas enviadas (`fallaron: 0`).
- **Panel de chats pendientes:** reducido de `110` a `64` chats pendientes; permanecen abiertos casos reales de posventa/garantía y pedidos con datos incompletos.
- **Reels:** Reel 07 (`reel07_costuras_impermeable_ELEVEN.mp4`) renderizado en local y programado para las 18:00 COT en la sesión dedicada `Reels Diarios BikerPro (6 PM)`.

## Novedades 99 Envíos (2026-12-07, Claude Code)
- **Avisos WhatsApp:** `93/93` enviados uno por uno por el panel (`fallaron: 0`): `82` Reclame en oficina (plazo miércoles 9-dic; el 8-dic es festivo), `7` intento de entrega y `4` dirección no encontrada. No se avisaron 6 guías que ya figuran entregadas ni 2 que volvieron a "En distribución".
- **Error de ciudad en despacho (urgente):** ya son `7` guías Interrapidísimo creadas con un municipio distinto al de la dirección del cliente (p. ej. dirección en Bogotá → guía a La Primavera, Vichada; Medellín → Planadas; Morales, Cauca → Belén de Umbría). Autogestión solo deja reprogramar o devolver. Dos clientes ya confirmaron su municipio real (Villanueva, Casanare y Choachí): pendiente de reexpedir. A los demás se les pidió la dirección. Revisar el mapeo de ciudad (DIVIPOLA) antes de despachar.
- **Bot:** a un cliente con novedad de dirección que respondió con su municipio, el bot le cotizó como si fuera una venta nueva en lugar de tratarlo como una corrección de dirección.
- **Reexpediciones por ciudad errada (actualización 12:35):** ya son `10` guías afectadas, todas de los lotes del 1 al 3-dic. La causa, según la sesión de Despachos: el script de Antigravity `despacho_b2b_30nov.py` tenía códigos DANE fijos según la posición del pedido en el listado. Reclamos abiertos en 99 (`OTRO_LOGISTICO`, se pide reexpedir manteniendo el recaudo o, si no se puede, devolver a origen): …309548 Tumaco→Bogotá (abierto por la sesión de Chats), …309492 La Primavera→Ricaurte, Nariño, y …308507 San Benito Abad→Cali. 99 no dejó abrir reclamo para …413990 (Villanueva, Casanare) ni para …308543 (Choachí), porque 99 ya les tiene abierta una reprogramación automática por inactividad. Hay que pedirlo por soporte o cuando esa gestión se cierre.
- **Aviso equivocado:** a …309492 y …308507 les llegó hoy el aviso de oficina en el municipio errado. No se pudo corregir por WhatsApp: tienen la ventana de 24 h cerrada y no existe una plantilla aprobada de corrección. Contactarlos a mano o crear y aprobar en Meta una plantilla UTILITY de corrección.
- **Sin cambio:** Envía `014166431411` (vía cerrada), el incautado de Interrapidísimo y la guía de Coordinadora no reclamada siguen en gestión manual.

## Novedades 99 Envíos (2026-12-05, Claude Code)
- **Avisos WhatsApp:** `90/90` enviados vía panel (`/novedades/revisar` + `/novedades/enviar`, lotes de 20, `fallaron: 0`): `74` Reclame en oficina (oficina `Interrapidísimo <municipio>` tomada del tracking, plazo miércoles 9-dic), `12` intento de entrega/telemercadeo y `4` dirección no encontrada.
- **Autogestión 99:** `12` novedades Interrapidísimo reprogramadas para el lunes 7-dic con la instrucción de llamar antes de llegar (estado `PENDIENTE_GESTION`).
- **Abiertos para gestión manual:**
  - `4` guías despachadas a un municipio distinto al de la dirección del cliente (la autogestión no permite cambiar la ciudad: solo reprogramar o devolver). Ya se le pidió la dirección al cliente; definir reexpedición o devolución cuando responda. Revisar el mapeo de ciudad en despacho.
  - Envía `014166431411`: vía cerrada por el puente festivo; Envía rechaza reprogramación y comentario, la retoma la transportadora.
  - Incautado Interrapidísimo (desde 10-nov) y Coordinadora "no reclamada en punto drop" (desde 3-nov): gestión humana.
  - `2` guías de oficina que volvieron a "En distribución" (posible devolución): verificar.
- **Herramienta:** `novedades_cli.py fetch-v2` falla porque el login v2 ahora pide 2FA (`2FA_REQUIRED`). Alternativas: API B2B `GET /api/dev/v1/novelties` y `/api/dev/v1/shipments?status=...` (sin 2FA, sin tracking), o la sesión del navegador en 99 Envíos (`/api/v2/shipping/guides/{guia}/track` trae la oficina y la fecha).

## Pendientes para la siguiente sesión / cuenta de respaldo
1. Configurar las 9 variables de entorno listadas en `AGENTS.md` en el entorno Cloud de la Cuenta 2 (o entorno Claude).
2. Dar seguimiento en el próximo turno operativo a los chats de posventa abiertos y nuevos pedidos en `/guias`.
3. En la sesión Cloud de Reels, definir flujo diario de aprobación antes de las 18:00 COT.
