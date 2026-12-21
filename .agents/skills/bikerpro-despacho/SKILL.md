---
name: bikerpro-despacho
description: >-
  Audita pedidos pendientes de BikerPro, genera el Excel para 99 Envíos 2.0 con
  transportadora y seguro según zona, recorta PDFs multi-etiqueta (1 guía por página),
  envía las guías por WhatsApp y concilia el panel.
---

# Agente de Auditoría, Guías y Despacho — BikerPro

## Reglas de Negocio
1. **Nunca despachar a ciegas pedidos con alertas:** revisar su chat (`/chat?token=...&id=...`) **completo desde el primer mensaje** antes de incluirlos o preguntar al cliente:
   - **Ciudades homónimas** (`Restrepo` Meta/Valle, `La Unión` Ant./Valle/Nariño, `Ciudad Bolívar` Ant./Bogotá, `Rionegro` Ant./Santander, `Granada` Meta/Ant./Cund.): **leer todo el historial del chat desde el inicio** antes de decir que falta el departamento (muchas veces el cliente ya lo escribió al principio).
   - `🔴 falta celular`: no se puede generar guía; dejar pendiente y pedir celular.
   - `🔴 PRECIO NO CUADRA` / `🔴 SIN CONFIRMAR`: leer el chat para validar producto, unidades y confirmación real.
   - `📦 GUÍA YA ENVIADA`: verificar si es pedido repetido o una compra nueva.
   - `💸 COMPROBANTE SIN VERIFICAR`: abrir la imagen `/media?token=...&id=...` con `view_file` para confirmar si es pago real, foto del producto o cédula (si es foto/cédula, va `COD`).
2. **Transportadora y Seguro Antidevolución por territorio (mapa principal — siempre validar disponibilidad COD y métricas vigentes en 99 Envíos antes de emitir):**
   - ⛔ **Servientrega y TCC en pausa (desde el 11-dic, orden del dueño):** en los puntos de entrega le cobran $1.000 extra por paquete. No se usan ni como respaldo: solo **Envía** (Caribe), **Interrapidísimo** y **Coordinadora**. Si el cliente pidió oficina Servientrega, va a la oficina Interrapidísimo de su municipio y se le avisa. Vale hasta que el dueño diga otra cosa; donde abajo se nombra TCC o Servientrega, léase Coordinadora o Interrapidísimo.
   - **Costa Atlántica / Zona Caribe → Envía** (`ATLÁNTICO`, `BOLÍVAR`, `MAGDALENA`, `CÓRDOBA`, `SUCRE`, `CESAR`, `LA GUAJIRA`, `SAN ANDRÉS`). *Excepción:* si el cliente pide explícitamente **Oficina Interrapidísimo**, va por Interrapidísimo; si Envía no tiene cobertura COD en el municipio, respaldo **Interrapidísimo**.
   - **Ciudades principales y área metropolitana → Coordinadora o TCC** (`BOGOTÁ D.C.`, `MEDELLÍN` y Valle de Aburrá, `CALI` y área metro, `BUCARAMANGA`, `PEREIRA`, `MANIZALES`, `ARMENIA`, `IBAGUÉ`, `CÚCUTA`, `VILLAVICENCIO`, `NEIVA`, `PASTO`, `POPAYÁN`, `TUNJA`, etc.). Evitar Interrapidísimo a domicilio en principales; alternar/testear **TCC** en plazas con devolución alta (ej. Medellín, Bogotá, Cali, Soacha).
   - **Pueblos, municipios intermedios y veredas → Interrapidísimo o Servientrega** (priorizar **Servientrega** en pueblos donde Interrapidísimo tenga alta devolución o tránsito largo, y **Interrapidísimo** en todas las entregas en **OFICINA** y zonas con buena efectividad histórica como Santander, Boyacá, Cauca, Risaralda, Valle).
   - **Seguro Antidevolución:**
     - **Seguro `PLUS` (el más completo/costoso) OBLIGATORIO** en departamentos o ciudades con alta tasa de devolución (**≥ 35%** según métricas de 99 Envíos — especialmente **Meta** `47.8%`, **Bolívar** `40%`, **Atlántico** `40%`, **Norte de Santander** `40%`, **Sucre** `36.4%`, **La Guajira** `36.4%`, **Soacha** `50%`, **Turbo** `66.7%`), así como en entregas en **oficina**, hoteles o direcciones complejas.
     - **Seguro `BASIC`** en domicilios estándar de ciudades principales y zonas con devolución baja.
    - **Pago anticipado (ya pagado) → SIN seguro: `insurance_type: "NONE"`** (seguro $0), aunque sea zona de riesgo, torre, apto u oficina. El seguro cubre devoluciones y un pedido ya pagado no tiene ese riesgo (orden del dueño, 14-dic-2026; reemplaza la de BASIC del 13-dic). `BASIC`/`PLUS` solo para contraentrega. Probado: la API de cotización acepta `NONE` y devuelve `insurance_value: 0`.
   - **Revisión periódica de métricas:** consultar `GET /api/dev/v1/shipments` (y las métricas de la app de 99 Envíos) para ajustar transportadora y seguro según la tasa real de devolución por zona.
3. **Producto SIEMPRE visible en la etiqueta (obligatorio):** Coordinadora, TCC e Interrapidísimo imprimen el campo `observations` (no `content` ni `items`). Arma la cotización con `n99_b2b.quote_payload(p, carrier, ins, branch_id)` o, si armas el payload a mano, usa `observations = n99_b2b.observaciones(producto, anticipado, oficina)`: el producto exacto (cantidad, referencia, talla/color) va primero. Nunca mandes solo "Pedido BikerPro. Cobrar al recibir." (lotes 7 y 9-dic: bodega no supo qué empacar).
3b. **Candado de destino (obligatorio, desde el 10-dic):** entre el 30-nov y el 3-dic salieron 15 guías Interrapidísimo a otro municipio (Bogotá → La Primavera, Medellín → Planadas, Toledo N. de Santander → Toledo Antioquia…) porque un script tenía los códigos DANE fijos por posición. Ahora `n99_b2b` no deja cotizar si el código no corresponde al cliente:
   - Saca el código con `n99_b2b.codigo_municipio(municipio, departamento)` (DIVIPOLA). Nunca tablas fijas ni índices.
   - Pasa en `p["ciudad_pedido"]` la ciudad + dirección tal como están en el panel. `quote_payload` llama `verificar_destino` y `call()` rechaza cualquier `POST /quotes` con un código no verificado.
   - Si lanza `DestinoErrado`, **esa guía no se emite**: se revisa el chat. Si es un homónimo (Armenia, Rionegro, Florencia, Mosquera, San Martín, Toledo…) y el chat confirma el departamento, pasa `p["depto_confirmado"]`. Nunca adivinar "la ciudad más grande".
   - Antes de cada lote: `python3 scripts/n99_b2b.py --probar-destino` (debe decir `fallas: 0`).
4. **Envía, Servientrega y TCC vienen en hoja Carta completa:** nunca las recortes a media hoja (el 9-dic Envía salió cortada). Solo Coordinadora (etiqueta pequeña) e Interrapidísimo se agrupan varias por hoja.
5. **Pesos y dimensiones estándar (orden del dueño, 16-dic: siempre lo más barato en peso y medidas; el seguro y la transportadora se eligen por efectividad, no por precio):**
   - Intercomunicadores (`V10 2X`, `Q58 Max`), **cualquier cantidad** (2, 3 o 4): `0.5 kg`, `10x10x10`
   - Impermeable x1: `1.0 kg`, `10x10x10` (x2: `1.5 kg`, `10x10x10`)
   - Radios `BF-777S`, **cualquier número de cajas** (1, 2, 3 o más): `1.0 kg`, `15x10x8`
   - Por qué: Interrapidísimo cobra por escalones de medio kilo arriba de 1 kg (3 cajas a Moniquirá: $46.422 en 2,2 kg vs $36.058 en 1 kg). Por debajo de 1 kg no hay ahorro.

6. **Comprobantes de último minuto:** justo antes de emitir, revisar en los chats del lote si llegaron comprobantes nuevos. Si un pedido ya se pagó, va como anticipado: sin recaudo, con seguro NONE y la nota "NO cobrar". Motivo: el 16-dic el bot le ofreció el pago anticipado a una clienta un minuto después de enviarle la guía contraentrega. Ella pagó, pero la guía quedó con cobro.

7. **Radios: las cajas salen del precio, no del campo `unidades`.** Tarifa: $99.000 = 1 caja (2 radios), $169.000 = 2 cajas (4), $229.000 = 3 cajas (6), $328.000 = 4 cajas (8). La descripción de la guía se arma con esa tabla. Si `unidades` dice otra cosa, el pedido se frena y se revisa en el chat. Motivo: el 17-dic, en Turbo (guía 240068807757), el pedido se registró a mano con `unidades: 4` (que eran radios, no cajas), así que la guía salió "4 cajas (8 radios)" con un cobro de $169.000. Lo acordado eran 2 cajas y bodega mandó 2. Excepción: en zonas de difícil acceso el bot cotiza el flete en vivo con 99 (`bot/src/flete-en-vivo.js`) y el total sube por encima de la tabla (Cumaribo, 20-dic: 1 caja por $125.000). Ese total sí está autorizado; las cajas se sacan del chat. Se frena solo si el bot dio un total que no sale de ninguna cotización.
8. **Revisar antes de pagar = Interrapidísimo siempre (orden del dueño, 20-dic):** si el cliente pidió revisar el paquete antes de pagar, la guía va por Interrapidísimo, aunque por la zona le tocara otra, porque es la única transportadora que deja abrirlo. En `/pedidos.csv` esos pedidos traen `interrapidisimo (revisa antes de pagar)` en la columna `transportadora_exigida`. Si esa columna tiene un valor, manda sobre el mapa de zonas y no se aplica el fallback a otra transportadora: si Inter no cotiza el destino, se frena y se avisa a Chats. Además, va en observaciones "Cliente revisa antes de pagar".

## Flujo de Trabajo

### 1. Auditar pedidos pendientes (con historial completo y cruce de chat)
```bash
python3 .agents/skills/bikerpro-despacho/scripts/despacho_cli.py audit --full-chats
```
Descarga **todos** los chats en paralelo y cruza automáticamente cada pedido contra su chat (`alertas_cruce_chat`): detecta si el panel guardó `× 1` o un precio menor cuando en el chat se cotizó/confirmó un **combo (`x 2`)** o un total distinto, además de posibles cancelaciones/aplazamientos, ciudades homónimas y alertas rojas. Lee `chat_completo` de principio a fin en todo lo que caiga en `con_alertas` antes de generar el Excel.

### 3. Generar guías y manifiestos originales y enviarlos por WhatsApp para imprimir
Después de crear los preenvíos en 99 Envíos 2.0:
1. Emitir/generar las guías en **Despachos → Pendientes de Impresión** y descargar el **PDF masivo original de guías** (Media Carta / Carta multi-guía tal cual lo entrega 99 Envíos, **sin separar 1 por hoja**). Si por algún motivo solo se pudieron bajar las etiquetas individuales 1 por página desde la API, agruparlas primero en formato Carta con `pack-carta` (2 Interrapidísimo por Carta / 4 Coordinadora por Carta) antes de enviar a imprimir:
   ```bash
   python3 .agents/skills/bikerpro-despacho/scripts/despacho_cli.py pack-carta --pdf /ruta/guias_individuales.pdf --out /ruta/guias_carta.pdf
   ```
2. Generar y cerrar los **Manifiestos Oficiales de 99 Envíos 2.0**. Flujo vigente (11-dic) en `www.99envios.co/dispatch`: **Pendientes de Despacho** → filtro "< 24 Horas" → Mostrar 100 → seleccionar página → **Empacar**; luego **Listo para Despachar** → filtrar transportadora → "Seleccionar todas" → **Revisar manifiesto** → **Crear 1 manifiesto**. Sale la "Previsualización de Impresión" con el número `MAN-...`; su HTML se guarda (Blob) y se pasa a PDF con Chrome headless, con la hoja de estilos de 99. Confirmar antes que la lista de 99 coincida exactamente con las guías emitidas. (uno por transportadora: Interrapidísimo y Coordinadora). **Nunca inventes un PDF adaptado o `.md` haciéndolo pasar por el manifiesto original**: el manifiesto original se descarga/imprime desde **Despacho → Manifiestos → Reimprimir** en 99 Envíos 2.0 (si estás en remoto sin navegador y `pdf_url` viene vacío en la API, dilo explícitamente con el número `MAN-...` ya cerrado para que Santiago lo imprima directo de 99 Envíos).
3. **Ejecutar obligatoriamente `send-doc`** para enviar los PDFs originales (guías en formato Carta/Media Carta + manifiestos oficiales) por WhatsApp a los 3 números configurados en `BIKERPRO_PRINT_PHONES` (y confirmar en tu reporte el `"ok": true` y `porPlantilla` real de cada número; si algún número tiene `porPlantilla: true` y no le llega o llega con texto de cliente, pedirle que envíe `"hola"` al bot para abrir la ventana de 24h):
   ```bash
   python3 .agents/skills/bikerpro-despacho/scripts/despacho_cli.py send-doc --pdf /ruta/guias_carta_o_original.pdf --caption "Guías originales para imprimir 📦"
   python3 .agents/skills/bikerpro-despacho/scripts/despacho_cli.py send-doc --pdf /ruta/manifiestos_oficiales.pdf --caption "Manifiesto oficial 99 Envíos 📋"
   ```

### 4. Dividir PDF, enviar a clientes por WhatsApp y conciliar
```bash
python3 .agents/skills/bikerpro-despacho/scripts/despacho_cli.py split-pdf --inputs /ruta/pdf1.pdf /ruta/pdf2.pdf --out /tmp/guias_individuales.pdf
```
Detecta automáticamente páginas de **Coordinadora** (`612x264`, 2 o 3 por hoja) e **Interrapidísimo** (`612x396`, 2 por hoja) y verifica que todas las páginas tengan texto legible.

```bash
python3 .agents/skills/bikerpro-despacho/scripts/despacho_cli.py dispatch-pdf --pdf /tmp/guias_individuales.pdf
```
Sube el PDF dividido a `/guias/revisar`, valida emparejamiento, envía las guías por `/guias/enviar` en lotes seguros y ejecuta `POST /conciliar-guias`.
