# Agentes Operativos — BikerPro (`mtavera99/impermeables`)

> [!IMPORTANT]
> **Este repositorio es PÚBLICO.** Nunca subas datos personales de clientes (nombres, teléfonos, direcciones, comprobantes) ni tokens/secretos (`.env`, `bot/data/`, `datos-privados/`). Todo archivo versionado en Git debe ser 100% anonimizado.

Para ahorrar contexto y créditos, **no explores ni re-escribas scripts desde cero** para las tareas diarias. Usa directamente los Skills de `.agents/skills/`:

1. **Chats pendientes y ventas (`bikerpro-chats`):**
   - Leer `.agents/skills/bikerpro-chats/SKILL.md`
   - Ejecutar primero `python3 .agents/skills/bikerpro-chats/scripts/chats_cli.py fetch`
   - Regla crítica: inspeccionar siempre `/media?...` antes de cerrar chats con adjuntos (muchos no son comprobantes sino fotos de dirección, stickers o placas).
2. **Auditoría de pedidos, PDFs y envío de guías (`bikerpro-despacho`):**
   - Leer `.agents/skills/bikerpro-despacho/SKILL.md`
   - Ejecutar primero `python3 .agents/skills/bikerpro-despacho/scripts/despacho_cli.py audit --full-chats`
   - Emisión vía API B2B 99 Envíos (`n99_b2b.py`): `POST /api/dev/v1/quotes` -> `POST /api/dev/v1/shipments` aplicando mapa de transportadoras (`envia` Caribe, `coordinadora`/`tcc` principales, `interrapidisimo`/`servientrega` pueblos y oficinas) y seguro (`PLUS` obligatorio en zonas >=35% devolución como Soacha, Costa, Meta, Norte de Santander, oficinas/hoteles/torres; `BASIC` en estándar).
3. **Novedades logísticas 99 Envíos (`bikerpro-novedades`):**
   - Leer `.agents/skills/bikerpro-novedades/SKILL.md`
   - Ejecutar `python3 .agents/skills/bikerpro-novedades/scripts/novedades_cli.py fetch-v2 --days 30`
4. **Reels diarios (`reels/`):**
   - Render animado: `reels/render_animado.js` (voz ElevenLabs + escena HTML).
   - Publicación a `@bikerproco` (IG) y `BikerPro` (FB): `node reels/publicar_reel.js --video=<ruta.mp4> --caption-file=<ruta_caption.txt>`.
5. **Relevo entre cuentas o agentes (`handoff`):**
   - Leer `.agents/skills/handoff/SKILL.md`
   - Al cambiar entre Antigravity (Cuenta 1 / Cuenta 2 Cloud) o Claude Code, actualizar `ESTADO_OPERATIVO.md` (sin PII ni secretos) y hacer `git push`.

## Reglas comerciales vigentes del bot (`bot/src/cotizacion.js`)
- Descuento por **pago anticipado** (`transferencia` / `anticipado` / `nequi` / `daviplata` / `bre-b`):
  - Pedidos `< $150.000`: **`-$5.000`**
  - Pedidos `>= $150.000`: **`-$7.000`**

## Variables de entorno requeridas (solo en `.env` local o secretos Cloud, nunca en Git)
- `BIKERPRO_PANEL_TOKEN`: Token del panel de BikerPro en Render.
- `BIKERPRO_PRINT_PHONES`: Números de WhatsApp separados por coma para enviar guías Carta y manifiestos.
- `N99_API_KEY`, `N99_HMAC_SECRET`: Acceso API B2B 99 Envíos (`n99_b2b.py`).
- `N99_EMAIL`, `N99_PASSWORD`: Acceso portal 99 Envíos (si se usa navegador/v2).
- `META_ADS_TOKEN`, `META_PUBLISH_TOKEN`: Meta Ads CAPI/análisis y publicación de Reels IG/FB.
- `ELEVENLABS_API_KEY`: Síntesis de voz para `reels/render_animado.js`.
