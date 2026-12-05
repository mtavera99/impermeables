# Plan Maestro Diciembre 2026 – Enero 2027 · BikerPro

> Guardado el 2026-12-02 · Basado en márgenes reales de `CPA-POR-PRODUCTO.md` (25 nov – 1 dic 2026) y presupuesto activo (`$663.000 COP/día`).

## 1. Punto de equilibrio de devoluciones por producto (Seguro `PLUS` + CPA `+25%`)

| Producto | Contribución / entregado | CPA base | CPA `+25%` (20–31 dic) | Máx. % devolución equilibrio | Utilidad / pedido al 35% dev. |
| :--- | ---: | ---: | ---: | :---: | ---: |
| **V10 2X** | `$36.868` | `$8.276` | `$10.345` | **62.4%** | `+$10.119` 🟢 |
| **Q58 MAX** | `$41.159` | `$11.262` | `$14.078` | **57.3%** | `+$9.176` 🟢 |
| **Radios BF-777S** | `$56.512` | `$16.490` | `$20.612` | **57.3%** | `+$12.620` 🟢 |
| **Impermeable** | `$25.636` | `$12.584` | `$15.730` | **25.0%** | `-$2.567` 🔴 |

---

## 2. Calendario Operativo por Fases

### Fase 1: Ataque fuerte (`2 dic → 16 dic`)
- **Objetivo:** Capturar prima navideña mientras los despachos aún llegan antes del 22–24 de diciembre.
- **Pauta:** Escalar sano **`+15%` a `+20%` cada 72 horas** solo en conjuntos ganadores con ventana de 5 días (próxima auditoría: **sábado 5 de diciembre**, revisando `[CAPI NATIVO]` y `TEST Creativos - API`).
- **Logística:** Aplicar nueva matriz de transportadoras (**Envía** en Costa, **Coordinadora/TCC** en principales, **Interrapidísimo/Servientrega** en pueblos y oficinas; **Seguro `PLUS`** obligatorio en Meta y zonas con devolución `≥ 35%`).

### Fase 2: Filtro anti-devoluciones (`17 dic → 22 dic`)
- **No pausar campañas** (proteger fase de aprendizaje).
- **Bot WhatsApp (`prompt.js`):** Activar aviso obligatorio antes de confirmar:
  > *"Por temporada navideña, los pedidos confirmados desde hoy llegan entre el 26 y 30 de diciembre. ¿Confirmas que estarás disponible para recibir?"*
- **Presupuestos:**
  - **Impermeables:** Recortar **`-35%`** (primer producto en perder margen si sube CPA/devolución).
  - **V10, Q58, Radios y `[CAPI NATIVO]`:** Mantener estables mientras el CPA siga sano.
- **Seguro:** Subir **Seguro `PLUS`** a todos los despachos fuera de Bogotá y Medellín.

### Fase 3: Mantenimiento inteligente (`23 dic → 3 ene`)
- **No apagar al 0%** (mantener algoritmo y CAPI calientes).
- **Presupuestos:** Reducir **`-50%` a `-60%`** (llevar la cuenta a `~$250k–$300k/día` concentrada en **V10, Q58, Radios y `[CAPI NATIVO]`**, con Impermeables al mínimo).
- **Bot:** Empujar **pago anticipado** para quien compre en esa semana.
- **Caja e inventario:** Liquidar recaudos de 99 Envíos, recibir y reingresar devoluciones, y dejar bodega abastecida al 100% para enero.

### Fase 4: Escalado agresivo de enero (`5 ene → 31 ene`)
- **Contexto:** Pasando Reyes, las grandes marcas apagan pauta → CPMs de Meta bajan, transportadoras despejadas y `[CAPI NATIVO]` ya entrenado con un mes de compras reales.
- **Acción:** Escalar fuerte sobre los ganadores con caja líquida y bodega llena.

---

## 3. Reglas clave de seguimiento
- **Nunca escalar/recortar por 1 solo día:** usar siempre ventana de **5 días** (`cierre %`, `CPA`, `ROAS`, `frecuencia`).
- **Seguro `PLUS` selectivo:** no aplicar a ciegas al 100% de Bogotá/Medellín salvo en congestión del 20–31 dic; obligatorio siempre en Costa, Meta, pueblos, oficinas y zonas `≥ 35%` devolución.
- **Recordatorio clave:** el **5 de diciembre** revisar resultados de `[CAPI NATIVO]` y `TEST Creativos - API`; el **16 de diciembre** activar aviso navideño en el bot.
