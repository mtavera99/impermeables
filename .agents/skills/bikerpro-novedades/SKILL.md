---
name: bikerpro-novedades
description: >-
  Consolida novedades logísticas de 99 Envíos (Reclame en oficina, Novedad por gestionar,
  Autogestión y Panel Antiguo), las cruza con BikerPro y despacha los avisos por WhatsApp.
---

# Agente de Novedades Logísticas — BikerPro

## Objetivo
Extraer todas las novedades activas (Reclame en Oficina, Destinatario Ausente, Dirección Incompleta, Autogestión) de 99 Envíos, evitar duplicados por número de guía y enviar las notificaciones por WhatsApp a través de `/novedades/revisar` y `/novedades/enviar`.

## Reglas de Trabajo
1. **Deduplicación estricta:** Consolidar siempre por número de guía única (un cliente no debe recibir 2 avisos por la misma guía).
2. **Cruzar detalle completo en Autogestión:** Si una guía en `NOVEDAD` viene sin motivo detallado, consultar el campo `novelty_description` en `/shipping/shipments/novelties?status=ACTIVA` (Autogestión) antes de clasificarla como "sin motivo".
3. **Plazo claro en oficina:** Indicar siempre la fecha límite real de retiro en oficina de Interrapidísimo/Coordinadora (ej. 2 días hábiles adelante) para evitar devolución regional.
4. **Envío en lotes seguros:** Enviar máximo **20 guías por lote** a `POST /novedades/enviar` para evitar timeouts en Render.
5. **Casos especiales manuales:** Separar para gestión humana directa los casos de **incautación/retención (Seguro PLUS)**, clientes que exigen otra transportadora o paquetes ya en **devolución regional**.

## Extracción directa en la nube (sin Chrome)
```bash
python3 .agents/skills/bikerpro-novedades/scripts/novedades_cli.py fetch-v2 --days 30
```
*(Requiere `N99_EMAIL` y `N99_PASSWORD` en variables de entorno o `.env`).*

## Endpoints de BikerPro
- `POST /novedades/revisar?token=$BIKERPRO_PANEL_TOKEN` — Crea plan de envío cruzando Excel/CSV o listado con la base de pedidos.
- `POST /novedades/enviar?token=$BIKERPRO_PANEL_TOKEN` — Dispara un lote `{ "id": "<plan_id>", "filas": [...] }`.

## Protocolo de guías quietas (lunes y jueves)
Objetivo: que ningún paquete quede semanas quieto en una oficina o terminal. Herramienta: pestaña **⏸️ Quietas** de `/radar?token=…`.
1. **Sincronizar**: botón de sync del radar (también corre solo cada 6 h).
2. **Cargar el último movimiento real** (la API B2B no lo trae): desde una pestaña de 99envios.co, leer `GET /api/v2/shipping/guides/{guia}/track` de las guías activas (fecha del evento más reciente) y enviarlo a `POST /radar/movimientos?token=…` con `{"items":[{"tracking","ultimo_movimiento_at","descripcion"}]}`. Hacerlo con concurrencia baja (la pestaña se congela con muchas peticiones en un solo `evaluate`: lanzar el bucle sin `await` y leer el avance después).
3. **Umbrales** (días sin moverse): oficina ≥ 6 · novedad ≥ 5 · en distribución ≥ 7 · creado ≥ 3.
4. **Antes de pedir nada, excluir**: clientes que en el chat dicen que ya lo recogieron o que van en una fecha concreta (revisar `/chat?token&id=57<cel>`), guías de ciudad errada con reexpedición abierta, incautados y novedades ya en `PENDIENTE_GESTION`.
5. **Acción en 99** (Autogestión Logística, o la API que usa el modal: `POST /api/v2/logistics/pqrs` con `{category:"LOGISTICA", type, guide_id, description, evidence_urls:[]}`; `guide_id` = `id` de `/shipping/guides/national?search=<guia>`):
   - Oficina / punto drop con plazo vencido → `SOLICITUD_DEVOLUCION`.
   - En distribución sin movimiento → `OTRO_LOGISTICO` ("ubicar, intentar entrega o devolver").
   - Creado (no recogida) → no es devolución: agendar recolección o anular (decide el dueño).
   - Si responde "ya tiene una PQR activa", ya está en gestión.
6. **Marcar en el radar**: botón "🛠️ Pedida en 99" (o `POST /radar/guia` con `accion: "marcar_gestion_99"`). La guía pasa a "En gestión 99" y vuelve a la lista si a los 7 días sigue quieta.
7. Las devoluciones que llegan a bodega se pistolean en el radar (modo Devolución).
