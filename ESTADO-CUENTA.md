# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-16 16:13 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$354,909** |
| gastado hoy (hasta las 16h) | $420,880 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $727,655 |
| saldo proyectado a medianoche | $48,134 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–16:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-12 | $400,586 | 367 | **$1,092** | $4,526 | 4.15 |
| 2026-12-13 | $486,500 | 446 | **$1,091** | $3,822 | 3.50 |
| 2026-12-14 | $426,345 | 316 | **$1,349** | $4,252 | 3.15 |
| 2026-12-15 | $372,492 | 327 | **$1,139** | $4,722 | 4.15 |
| 2026-12-16 **HOY** | $420,880 | 341 | **$1,234** | $4,291 | 3.48 |

🟠 Hoy va 8% más caro que ayer a la misma hora ($1,234 vs $1,139).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,234  =  $ 4,291  ÷  3.48
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,291 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 3.48 | 5,33 | 🔴 bajo |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $141,338 | — | 67 | $2,110 | 1.98 |
| CAPI Nativo · Q58 MAX | $0 | $39,253 | — | 34 | $1,154 | 4.98 |
| Domiciliarios VIDEO Q58 - | $58,000 | $31,996 | 55% | 32 | $1,000 | 4.31 |
| RADIO - Seguridad / Negocios | $68,000 | $27,533 | 40% | 23 | $1,197 | 3.28 |
| Domiciliarios VIDEO INTER - API | $50,000 | $25,185 | 50% | 26 | $969 | 4.49 |
| Motorizados - Q58 | $49,000 | $21,385 | 44% | 26 | $822 | 4.39 |
| Motorizados - INTER | $50,000 | $18,597 | 37% | 22 | $845 | 5.49 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $17,153 | — | 7 | $2,450 | 2.46 |
| Domiciliarios - Expancion - INTER | $40,000 | $16,525 | 41% | 18 | $918 | 2.97 |
| Domiciliarios INTER - API | $37,000 | $15,088 | 41% | 21 | $718 | 4.63 |
| Domiciliarios VIDEO - API | $34,000 | $14,452 | 43% | 15 | $963 | 4.60 |
| Domiciliarios - API | $18,000 | $7,738 | 43% | 6 | $1,290 | 4.23 |
| RADIO - Moteros | $18,000 | $6,948 | 39% | 4 | $1,737 | 2.60 |
| Domiciliarios Q58 - | $12,000 | $5,340 | 44% | 4 | $1,335 | 4.36 |
| Domiciliarios - Expancion - Q58 | $12,000 | $4,680 | 39% | 10 | $468 | 7.39 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $4,675 | 58% | 6 | $779 | 6.22 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $4,666 | 47% | 3 | $1,555 | 3.04 |
| RADIO - Fincas | $10,000 | $4,649 | 46% | 4 | $1,162 | 4.71 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $4,257 | 43% | 3 | $1,419 | 2.71 |
| TEST Creativos - API | $12,000 | $3,729 | 31% | 2 | $1,864 | 3.21 |
| Motorizados - API | $5,000 | $2,967 | 59% | 6 | $494 | 14.15 |
| CAPI Nativo · Impermeables | $0 | $2,726 | — | 2 | $1,363 | 6.08 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $420,880 | 341 | **$1,234** | $2,402 | **51%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$22,688**/pedido |
| utilidad estimada de lo que va del día | **$126,512** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,314 | $1,845 | $1,567 | $3,163 | $2,333 | $2,110 | 🟢 |
| CAPI Nativo · Q58 MAX | $1,150 | $1,032 | $787 | $1,588 | $1,327 | $1,154 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,162 | $1,247 | $1,066 | $1,730 | $1,314 | $1,000 | 🟢 |
| RADIO - Seguridad / Negocios | $2,125 | $2,318 | $2,267 | $1,602 | $1,609 | $1,197 | 🟢 |
| Domiciliarios VIDEO INTER - API | $823 | $917 | $932 | $1,155 | $925 | $969 | 🟡 |
| Motorizados - Q58 | $900 | $862 | $1,087 | $997 | $1,142 | $822 | 🟢 |
| Motorizados - INTER | $844 | $776 | $740 | $941 | $914 | $845 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,212 | $2,255 | $2,310 | $4,017 | $3,498 | $2,450 | 🟢 |
| Domiciliarios - Expancion - INTER | $1,094 | $949 | $816 | $1,114 | $843 | $918 | 🟡 |
| Domiciliarios INTER - API | $682 | $637 | $741 | $998 | $699 | $718 | 🟡 |
| Domiciliarios VIDEO - API | $564 | $634 | $694 | $837 | $936 | $963 | 🟡 |
| Domiciliarios - API | $709 | $1,005 | $1,021 | $1,507 | $448 | $1,290 | 🔴 |
| RADIO - Moteros | $1,373 | $708 | $1,537 | $1,812 | $2,461 | $1,737 | 🟢 |
| Domiciliarios Q58 - | $819 | $1,027 | $1,942 | $1,972 | $1,062 | $1,335 | 🔴 |
| Domiciliarios - Expancion - Q58 | $562 | $628 | $569 | $613 | $475 | $468 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $796 | $837 | $709 | $635 | $787 | $779 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,567 | $2,063 | $3,428 | $1,847 | $3,698 | $1,555 | 🟢 |
| RADIO - Fincas | $1,304 | $2,116 | $2,132 | $1,073 | $1,103 | $1,162 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $995 | $1,294 | $1,025 | $1,201 | $940 | $1,419 | 🔴 |
| TEST Creativos - API | $1,409 | $1,116 | $3,738 | $1,253 | $794 | $1,864 | 🔴 |
| Motorizados - API | $856 | $504 | $678 | $834 | $587 | $494 | 🟢 |
| CAPI Nativo · Impermeables | $2,268 | $1,887 | $3,554 | — | $3,272 | $1,363 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.75 | 3.00 | 3.32 | 1.60 | 3.34 | 1.98 | 🔴 |
| CAPI Nativo · Q58 MAX | 5.53 | 7.98 | 7.81 | 3.40 | 6.68 | 4.98 | 🔴 |
| Domiciliarios VIDEO Q58 - | 2.78 | 2.67 | 3.19 | 2.12 | 3.03 | 4.31 | 🟢 |
| RADIO - Seguridad / Negocios | 1.55 | 1.58 | 1.56 | 2.70 | 2.14 | 3.28 | 🟢 |
| Domiciliarios VIDEO INTER - API | 6.07 | 5.35 | 4.27 | 3.68 | 4.91 | 4.49 | 🟡 |
| Motorizados - Q58 | 2.77 | 2.62 | 2.34 | 3.51 | 2.58 | 4.39 | 🟢 |
| Motorizados - INTER | 4.75 | 6.23 | 5.42 | 4.91 | 4.93 | 5.49 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | 3.87 | 4.40 | 3.77 | 1.66 | 2.93 | 2.46 | 🔴 |
| Domiciliarios - Expancion - INTER | 2.07 | 2.41 | 2.86 | 2.75 | 3.05 | 2.97 | 🟡 |
| Domiciliarios INTER - API | 3.40 | 5.07 | 3.63 | 3.08 | 4.93 | 4.63 | 🟡 |
| Domiciliarios VIDEO - API | 7.78 | 6.70 | 5.65 | 5.56 | 5.09 | 4.60 | 🟡 |
| Domiciliarios - API | 6.72 | 5.50 | 5.20 | 3.70 | 13.21 | 4.23 | 🔴 |
| RADIO - Moteros | 3.42 | 7.10 | 2.88 | 2.92 | 2.06 | 2.60 | 🟢 |
| Domiciliarios Q58 - | 5.59 | 4.63 | 2.47 | 3.26 | 4.58 | 4.36 | 🟡 |
| Domiciliarios - Expancion - Q58 | 4.23 | 5.61 | 4.83 | 4.70 | 8.24 | 7.39 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.00 | 4.26 | 3.66 | 7.66 | 4.22 | 6.22 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.42 | 1.88 | 1.05 | 2.19 | 1.00 | 3.04 | 🟢 |
| RADIO - Fincas | 3.05 | 2.11 | 2.24 | 4.99 | 4.95 | 4.71 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.31 | 2.89 | 3.28 | 3.27 | 3.43 | 2.71 | 🔴 |
| TEST Creativos - API | 4.24 | 3.08 | 0.92 | 3.95 | 8.09 | 3.21 | 🔴 |
| Motorizados - API | 6.16 | 11.96 | 8.85 | 7.11 | 11.78 | 14.15 | 🟢 |
| CAPI Nativo · Impermeables | 3.14 | 3.41 | 1.48 | — | 3.33 | 6.08 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-10 | $689,561 | 622 | $1,109 | $3,848 | 3.47 | $308,907 |
| 2026-12-11 | $688,452 | 664 | $1,037 | $3,418 | 3.30 | $377,437 |
| 2026-12-12 | $639,342 | 610 | $1,048 | $4,020 | 3.84 | $339,863 |
| 2026-12-13 | $741,909 | 717 | $1,035 | $3,554 | 3.43 | $409,058 |
| 2026-12-14 | $739,873 | 554 | $1,336 | $4,385 | 3.28 | $149,438 |
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,580 | 4.02 | $298,748 |

---

## 🔢 Con qué números se calculó lo de arriba

*(Van impresos a propósito: el 5-oct tres de estos estaban viejos y este informe sobreestimaba la utilidad del día en un 78% sin que se notara.)*

| supuesto | valor | medido en |
|---|---|---|
| cierre (pedidos / conversaciones) | **5.44%** | 188 pedidos / 3.454 conv · 6 días cerrados al 4-oct |
| tasa de devolución | **22.8%** | 386 guías, corte 30-sep (IC 16,8–30,2%) |
| costo de una devolución | **$3,109** | solo la prima del seguro — regla 0-AY |
| margen por unidad | $23,244 | 39 unidades (0-AX) |
| unidades por pedido | 1.3 | |

⚠️ **El margen y las unidades son los del impermeable.** Con dos productos vendiendo mitad y mitad, un solo margen promedia cosas distintas: el CPA y la utilidad de cada producto están en [`CPA-POR-PRODUCTO.md`](CPA-POR-PRODUCTO.md), que cruza el gasto **por anuncio** contra los pedidos y no estima nada.

## ⚠️ Lo que este archivo NO hace

| | |
|---|---|
| ✅ **solo lee** | el token no tiene `ads_management`. No puede mover un presupuesto ni con un error de código |
| ❌ no decide | los umbrales son referencias, no órdenes |
| ❌ no reemplaza el análisis | descomponer, buscar contraejemplos y corregir errores no lo hace un cron |

*Cuenta `act_4330882710457791` · BikerPro · COP · America/Bogota*
