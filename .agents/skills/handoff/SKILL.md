---
name: handoff
description: >-
  Prepara el relevo limpio entre cuentas de Antigravity (Cuenta 1 Pro, Cuenta 2 Cloud)
  o entre Antigravity y Claude Code, actualizando ESTADO_OPERATIVO.md sin PII ni secretos
  y subiendo los cambios a GitHub.
---

# Skill: Handoff entre Cuentas / Agentes

Usa este skill cuando el usuario diga "haz handoff", "pasa a la cuenta 2", "cambia a Claude" o al cerrar un bloque operativo.

## Pasos obligatorios
1. **Revisar qué quedó pendiente (solo resúmenes agregados, SIN PII):**
   - Estado del bot (`git log -1`, pruebas si hubo cambios).
   - Resumen operativo del día (ej. cantidad de guías emitidas, novedades enviadas, chats pendientes restantes, tareas programadas activas como Reels).
   - Qué quedó pendiente para la siguiente sesión.
2. **Actualizar `ESTADO_OPERATIVO.md`:**
   - **Prohibido** incluir nombres, celulares, direcciones de clientes, números de guía ligados a personas o valores de `.env` (el repo es público).
3. **Subir a GitHub (`origin/main`):**
   - `git add AGENTS.md GEMINI.md CLAUDE.md ESTADO_OPERATIVO.md .agents/`
   - `git commit -m "chore: handoff operativo <YYYY-MM-DD>"`
   - `git push origin main`
4. **Indicar al usuario el prompt corto de arranque** para la otra cuenta:
   > `Haz git pull, lee AGENTS.md y ESTADO_OPERATIVO.md, y continúa con los pendientes.`
