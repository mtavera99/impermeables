# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-16 06:47 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$193,461** |
| gastado hoy (hasta las 6h) | $90,730 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $726,875 |
| saldo proyectado a medianoche | $-442,684 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🔴 RECARGAR $452,239 — entra en zona de freno a las 12:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–6:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-12 | $46,170 | 50 | **$923** | $4,092 | 4.43 |
| 2026-12-13 | $67,711 | 61 | **$1,110** | $3,238 | 2.92 |
| 2026-12-14 | $100,501 | 71 | **$1,416** | $4,019 | 2.84 |
| 2026-12-15 | $74,101 | 40 | **$1,853** | $5,464 | 2.95 |
| 2026-12-16 **HOY** | $90,730 | 67 | **$1,354** | $4,809 | 3.55 |

🟢 **Hoy va mejor que ayer a la misma hora** ($1,354 vs $1,853).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,354  =  $ 4,809  ÷  3.55
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,809 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 3.55 | 5,33 | 🟠 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $34,671 | — | 14 | $2,476 | 2.08 |
| CAPI Nativo · Q58 MAX | $0 | $12,693 | — | 5 | $2,539 | 2.20 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $6,811 | — | 0 | — | 0.00 |
| Domiciliarios VIDEO INTER - API | $50,000 | $4,998 | 10% | 5 | $1,000 | 4.56 |
| Domiciliarios VIDEO Q58 - | $58,000 | $4,482 | 8% | 8 | $560 | 7.66 |
| RADIO - Seguridad / Negocios | $68,000 | $4,466 | 7% | 7 | $638 | 6.23 |
| Motorizados - Q58 | $49,000 | $3,206 | 7% | 4 | $802 | 4.08 |
| Domiciliarios VIDEO - API | $34,000 | $2,933 | 9% | 5 | $587 | 7.70 |
| Motorizados - INTER | $50,000 | $2,659 | 5% | 5 | $532 | 9.14 |
| Domiciliarios INTER - API | $37,000 | $2,027 | 5% | 1 | $2,027 | 1.52 |
| Domiciliarios - Expancion - INTER | $40,000 | $1,913 | 5% | 2 | $956 | 2.77 |
| Domiciliarios - API | $18,000 | $1,376 | 8% | 2 | $688 | 7.33 |
| RADIO - Moteros | $18,000 | $1,300 | 7% | 0 | — | 0.00 |
| Domiciliarios Q58 - | $12,000 | $1,005 | 8% | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $822 | 16% | 2 | $411 | 16.39 |
| Domiciliarios - Expancion - Q58 | $12,000 | $803 | 7% | 1 | $803 | 5.32 |
| TEST Creativos - API | $12,000 | $790 | 7% | 0 | — | 0.00 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $788 | 8% | 1 | $788 | 4.48 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $778 | 10% | 1 | $778 | 4.83 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $749 | 7% | 2 | $374 | 8.30 |
| CAPI Nativo · Impermeables | $0 | $745 | — | 0 | — | 0.00 |
| RADIO - Fincas | $10,000 | $715 | 7% | 2 | $358 | 16.95 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $90,730 | 67 | **$1,354** | $2,402 | **56%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$24,893**/pedido |
| utilidad estimada de lo que va del día | **$16,822** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,314 | $1,845 | $1,567 | $3,163 | $2,327 | $2,476 | 🟡 |
| CAPI Nativo · Q58 MAX | $1,150 | $1,032 | $787 | $1,587 | $1,322 | $2,539 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,212 | $2,255 | $2,310 | $4,017 | $3,487 | — | 🟢 |
| Domiciliarios VIDEO INTER - API | $823 | $917 | $932 | $1,155 | $920 | $1,000 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,162 | $1,247 | $1,066 | $1,730 | $1,311 | $560 | 🟢 |
| RADIO - Seguridad / Negocios | $2,125 | $2,318 | $2,267 | $1,601 | $1,602 | $638 | 🟢 |
| Motorizados - Q58 | $900 | $862 | $1,087 | $997 | $1,137 | $802 | 🟢 |
| Domiciliarios VIDEO - API | $564 | $634 | $694 | $835 | $933 | $587 | 🟢 |
| Motorizados - INTER | $844 | $776 | $740 | $941 | $909 | $532 | 🟢 |
| Domiciliarios INTER - API | $682 | $637 | $741 | $998 | $696 | $2,027 | 🔴 |
| Domiciliarios - Expancion - INTER | $1,094 | $949 | $816 | $1,114 | $841 | $956 | 🟡 |
| Domiciliarios - API | $709 | $1,005 | $1,021 | $1,507 | $447 | $688 | 🔴 |
| RADIO - Moteros | $1,373 | $708 | $1,537 | $1,812 | $2,441 | — | 🔴 |
| Domiciliarios Q58 - | $819 | $1,027 | $1,942 | $1,969 | $1,061 | — | 🟢 |
| Motorizados - API | $856 | $504 | $678 | $834 | $585 | $411 | 🟢 |
| Domiciliarios - Expancion - Q58 | $562 | $628 | $569 | $613 | $473 | $803 | 🔴 |
| TEST Creativos - API | $1,409 | $1,116 | $3,738 | $1,253 | $789 | — | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,567 | $2,063 | $3,428 | $1,847 | $3,685 | $788 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $796 | $837 | $709 | $635 | $784 | $778 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $995 | $1,294 | $1,025 | $1,201 | $938 | $374 | 🟢 |
| CAPI Nativo · Impermeables | $2,268 | $1,887 | $3,554 | — | $3,252 | — | 🟢 |
| RADIO - Fincas | $1,304 | $2,116 | $2,132 | $1,073 | $1,092 | $358 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.75 | 3.00 | 3.32 | 1.60 | 3.35 | 2.08 | 🔴 |
| CAPI Nativo · Q58 MAX | 5.53 | 7.98 | 7.81 | 3.41 | 6.71 | 2.20 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 3.87 | 4.40 | 3.77 | 1.66 | 2.94 | — | 🟢 |
| Domiciliarios VIDEO INTER - API | 6.07 | 5.35 | 4.27 | 3.68 | 4.95 | 4.56 | 🟡 |
| Domiciliarios VIDEO Q58 - | 2.78 | 2.67 | 3.19 | 2.12 | 3.04 | 7.66 | 🟢 |
| RADIO - Seguridad / Negocios | 1.55 | 1.58 | 1.56 | 2.70 | 2.15 | 6.23 | 🟢 |
| Motorizados - Q58 | 2.77 | 2.62 | 2.34 | 3.51 | 2.58 | 4.08 | 🟢 |
| Domiciliarios VIDEO - API | 7.78 | 6.70 | 5.65 | 5.56 | 5.11 | 7.70 | 🟢 |
| Motorizados - INTER | 4.75 | 6.23 | 5.42 | 4.91 | 4.96 | 9.14 | 🟢 |
| Domiciliarios INTER - API | 3.40 | 5.07 | 3.63 | 3.08 | 4.97 | 1.52 | 🔴 |
| Domiciliarios - Expancion - INTER | 2.07 | 2.41 | 2.86 | 2.75 | 3.05 | 2.77 | 🟡 |
| Domiciliarios - API | 6.72 | 5.50 | 5.20 | 3.70 | 13.32 | 7.33 | 🔴 |
| RADIO - Moteros | 3.42 | 7.10 | 2.88 | 2.92 | 2.08 | — | 🔴 |
| Domiciliarios Q58 - | 5.59 | 4.63 | 2.47 | 3.26 | 4.59 | — | 🟢 |
| Motorizados - API | 6.16 | 11.96 | 8.85 | 7.11 | 11.83 | 16.39 | 🟢 |
| Domiciliarios - Expancion - Q58 | 4.23 | 5.61 | 4.83 | 4.70 | 8.33 | 5.32 | 🔴 |
| TEST Creativos - API | 4.24 | 3.08 | 0.92 | 3.95 | 8.15 | — | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.42 | 1.88 | 1.05 | 2.19 | 1.00 | 4.48 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.00 | 4.26 | 3.66 | 7.66 | 4.23 | 4.83 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.31 | 2.89 | 3.28 | 3.27 | 3.44 | 8.30 | 🟢 |
| CAPI Nativo · Impermeables | 3.14 | 3.41 | 1.48 | — | 3.35 | — | 🟢 |
| RADIO - Fincas | 3.05 | 2.11 | 2.24 | 4.99 | 4.99 | 16.95 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-10 | $689,561 | 622 | $1,109 | $3,848 | 3.47 | $308,907 |
| 2026-12-11 | $688,452 | 664 | $1,037 | $3,418 | 3.30 | $377,437 |
| 2026-12-12 | $639,342 | 610 | $1,048 | $4,020 | 3.84 | $339,863 |
| 2026-12-13 | $741,909 | 717 | $1,035 | $3,554 | 3.43 | $409,058 |
| 2026-12-14 | $739,707 | 554 | $1,335 | $4,385 | 3.28 | $149,604 |
| 2026-12-15 | $730,435 | 643 | $1,136 | $4,584 | 4.04 | $301,743 |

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
