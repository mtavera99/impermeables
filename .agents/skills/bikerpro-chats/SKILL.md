---
name: bikerpro-chats
description: >-
  Audita, filtra y resuelve chats pendientes del panel de BikerPro (WhatsApp / Messenger).
  Usa este skill cuando el usuario pida limpiar chats pendientes, responder consultas
  comerciales o sacar la lista de casos manuales en BikerPro.
---

# Agente de Chats y Ventas — BikerPro

## Objetivo
Resolver la mayor cantidad de chats pendientes en `/panel` gastando el mínimo de tokens, manteniendo la calidad comercial y dejando únicamente los casos que requieren verificación manual humana (comprobantes de pago, garantías, devoluciones, reclamos de guía).

## Flujo de trabajo (en 3 pasos)

### 1. Extraer y pre-clasificar pendientes (0 créditos de razonamiento)
Ejecuta el script auxiliar desde la raíz del repo:
```bash
python3 .agents/skills/bikerpro-chats/scripts/chats_cli.py fetch
```
Esto descarga `/panel` y agrupa las conversaciones en:
- `posibles_ventas_perdidas`: **PRIORIDAD MÁXIMA.** Chats sin marca `compró` donde el cliente ya dio datos/confirmación o recibió el cuadro de confirmación (suele pasar cuando el chat quedó pausado en modo humano o el bot no emitió `##ORDER##`). **Nunca se cierran sin verificar si hay venta por recuperar.**
- `triviales`: saludos/despedidas cerradas (`gracias`, `ok`, `dale`), reacciones/stickers, rechazos ya despedidos (`no gracias`, `ya compré`), o consultas donde el bot ya dio la respuesta completa y espera datos.
- `razonar`: cotizaciones faltantes (ej. ciudades abreviadas como `2qbradas`, mayoristas 4+ unidades, dudas técnicas).
- `manuales`: posibles comprobantes de pago (`imagen: posible comprobante`), garantías/fallas posventa, reclamos de devolución o cambios de dirección en pedidos ya despachados.

### 2. Recuperar pedidos perdidos + ejecutar limpieza y respuestas
1. Revisa primero `posibles_ventas_perdidas`: si el cliente ya dio **nombre, celular, ciudad, dirección** y confirmó (`sí`, `okey`, `listo`, `dale`, `está bien`), **NO te limites a responderle**: **regístrale obligatoriamente la venta dentro del panel** usando `recover_orders` (`POST /pedido-manual`) para que aparezca en **Pendientes de despachar**, y envíale la confirmación de despacho.
   - En tu reporte final al usuario, **separa siempre** los **pedidos registrados en el panel vía `/pedido-manual`** de los simples **mensajes de seguimiento/cotización** (no llames "venta recuperada" a un chat si todavía no quedó guardado como pedido en el panel).
2. Revisa los chats en `razonar` y redacta respuestas exactas según el catálogo BikerPro:
   - **V10 2X:** combo x2 `$99.900` + envío (Bogotá/Medellín/principales `$122.000`, intermedios `$125.000`). Accesorios: unidad principal, parlantes, micrófono, soportes/velcro de montaje, cable de carga y manual.
   - **Q58 Max:** combo x2 `$129.900` + envío (`$143.000` Bogotá, `$152.000`–`$155.000` otras ciudades) · 1 unidad `$79.900` + envío. Accesorios: unidad principal, micrófono rígido/blando, parlantes, base/clip de montaje, cable USB-C y manual.
   - **Radios Baofeng BF-777S:** par (2 radios) `$99.000` **envío gratis** · Megacombo x4 `$169.000` · x6 `$229.000` · x8 `$310.000` · x10 `$375.000` · x12 `$440.000` (todos envío gratis).
   - **Impermeable 4 piezas:** 1 conjunto `$59.900` + envío (`$73.000`–`$85.000`) · 2 conjuntos `$110.000` + envío (`$135.000`–`$148.000`).
   - **Regla de Bodega / Punto Físico en Bogotá:** Cuando un cliente pregunte si hay punto físico o si puede recoger personalmente en Bogotá, **sí se le puede dar la dirección de la bodega** (`Calle 62bis #67-12, Bogotá`) y se le debe indicar que **antes de pasar debe comunicarse al `304-663-0407`** para que la persona encargada de la bodega esté pendiente y le pueda despachar/entregar su producto.
3. Envía pedidos recuperados, respuestas y cierres en lote usando un JSON temporal:
   ```bash
   python3 .agents/skills/bikerpro-chats/scripts/chats_cli.py apply --plan /tmp/chats_plan.json
   ```
   Formato de `/tmp/chats_plan.json`:
   ```json
   {
     "recover_orders": [{"telefono_chat": "573...", "nombre": "...", "celular": "3...", "ciudad": "...", "direccion": "...", "producto": "intercom_v10_2x", "unidades": 2, "total": 122000}],
     "reply_and_close": [{"to": "573...", "texto": "..."}],
     "close_only": ["573...", "CO...."]
   }
   ```
   - **`producto` usa el id del catálogo:** `intercom_v10_2x`, `intercom_q58_max`, `radio_bf777s` o `impermeable` ("v10" a secas no lo reconoce el catálogo).
   - **Radios BF-777S:** en `unidades` va el número de **CAJAS**, no de radios (1 caja = 2 radios; 2 cajas = $169.000). Ejemplo: 4 radios = `unidades: 2`.
4. Si el panel mostraba tope de 60 chats, vuelve a correr `fetch` hasta que solo queden los `manuales`.

### 3. Regla de oro (qué NO cerrar nunca)
Nunca marques como atendido ni respondas automáticamente sin verificar:
- Chats con `posible comprobante de pago` (sin haber visto la imagen).
- Garantías, productos defectuosos o reclamos de envío/devolución.
- Solicitudes de cambio de dirección/oficina en pedidos ya comprados.
