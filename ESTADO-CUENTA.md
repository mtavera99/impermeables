# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-15 19:26 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$378,774** |
| gastado hoy (hasta las 19h) | $531,397 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $642,358 |
| saldo proyectado a medianoche | $267,813 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–19:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-11 | $568,515 | 528 | **$1,077** | $3,466 | 3.22 |
| 2026-12-12 | $553,485 | 498 | **$1,111** | $4,099 | 3.69 |
| 2026-12-13 | $621,892 | 586 | **$1,061** | $3,581 | 3.37 |
| 2026-12-14 | $611,181 | 425 | **$1,438** | $4,345 | 3.02 |
| 2026-12-15 **HOY** | $533,407 | 459 | **$1,162** | $4,810 | 4.14 |

🟢 **Hoy va mejor que ayer a la misma hora** ($1,162 vs $1,438).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,162  =  $ 4,810  ÷  4.14
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,810 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 4.14 | 5,33 | 🟠 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | $0 | $68,778 | — | 47 | $1,463 | 6.30 |
| CAPI Nativo · V10 2X | $0 | $68,582 | — | 28 | $2,449 | 3.14 |
| RADIO - Seguridad / Negocios | $68,000 | $51,744 | 76% | 32 | $1,617 | 2.31 |
| Domiciliarios VIDEO Q58 - | $58,000 | $43,683 | 75% | 35 | $1,248 | 3.29 |
| Motorizados - INTER | $50,000 | $35,590 | 71% | 42 | $847 | 5.35 |
| Motorizados - Q58 | $49,000 | $32,409 | 66% | 30 | $1,080 | 2.87 |
| Domiciliarios - Expancion - INTER | $40,000 | $31,801 | 80% | 39 | $815 | 3.28 |
| Domiciliarios VIDEO INTER - API | $50,000 | $31,425 | 63% | 35 | $898 | 5.17 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $28,572 | — | 6 | $4,762 | 2.20 |
| Domiciliarios INTER - API | $37,000 | $23,710 | 64% | 31 | $765 | 4.70 |
| Domiciliarios VIDEO - API | $34,000 | $21,293 | 63% | 22 | $968 | 5.10 |
| RADIO - Moteros | $18,000 | $11,772 | 65% | 5 | $2,354 | 2.20 |
| TEST Creativos - API | $12,000 | $11,698 | 97% | 15 | $780 | 8.58 |
| Domiciliarios - API | $18,000 | $11,373 | 63% | 26 | $437 | 13.74 |
| Domiciliarios - Expancion - Q58 | $12,000 | $10,592 | 88% | 20 | $530 | 7.52 |
| Domiciliarios Q58 - | $12,000 | $9,965 | 83% | 10 | $996 | 4.85 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $8,713 | 87% | 3 | $2,904 | 1.31 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $8,225 | 103% | 8 | $1,028 | 3.28 |
| CAPI Nativo · Impermeables | $0 | $7,705 | — | 2 | $3,852 | 2.78 |
| RADIO - Fincas | $10,000 | $7,304 | 73% | 8 | $913 | 6.06 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $5,661 | 57% | 8 | $708 | 4.76 |
| Motorizados - API | $5,000 | $3,639 | 73% | 7 | $520 | 14.52 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $534,234 | 459 | **$1,164** | $2,402 | **48%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$21,395**/pedido |
| utilidad estimada de lo que va del día | **$202,578** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-10 | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | $1,471 | $1,150 | $1,032 | $787 | $1,587 | $1,463 | 🟢 |
| CAPI Nativo · V10 2X | $1,871 | $2,314 | $1,845 | $1,567 | $3,163 | $2,449 | 🟢 |
| RADIO - Seguridad / Negocios | $1,307 | $2,125 | $2,318 | $2,267 | $1,601 | $1,617 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,290 | $1,162 | $1,247 | $1,066 | $1,728 | $1,248 | 🟢 |
| Motorizados - INTER | $750 | $844 | $776 | $740 | $941 | $847 | 🟢 |
| Motorizados - Q58 | $797 | $900 | $862 | $1,087 | $997 | $1,084 | 🟡 |
| Domiciliarios - Expancion - INTER | $756 | $1,094 | $949 | $816 | $1,112 | $815 | 🟢 |
| Domiciliarios VIDEO INTER - API | $694 | $823 | $917 | $932 | $1,155 | $898 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,292 | $2,212 | $2,255 | $2,310 | $4,017 | $4,762 | 🔴 |
| Domiciliarios INTER - API | $669 | $682 | $637 | $741 | $998 | $765 | 🟢 |
| Domiciliarios VIDEO - API | $461 | $564 | $634 | $694 | $834 | $968 | 🔴 |
| RADIO - Moteros | $2,529 | $1,373 | $708 | $1,537 | $1,811 | $2,354 | 🔴 |
| TEST Creativos - API | $2,340 | $1,409 | $1,116 | $3,738 | $1,253 | $780 | 🟢 |
| Domiciliarios - API | $820 | $709 | $1,005 | $1,021 | $1,506 | $437 | 🟢 |
| Domiciliarios - Expancion - Q58 | $467 | $562 | $628 | $569 | $613 | $530 | 🟢 |
| Domiciliarios Q58 - | $1,029 | $819 | $1,027 | $1,942 | $1,965 | $996 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,905 | $1,567 | $2,063 | $3,428 | $1,842 | $2,904 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $467 | $796 | $837 | $709 | $635 | $1,028 | 🔴 |
| CAPI Nativo · Impermeables | $2,970 | $2,268 | $1,887 | $3,554 | — | $3,852 | 🟡 |
| RADIO - Fincas | $950 | $1,304 | $2,116 | $2,132 | $1,066 | $913 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $958 | $995 | $1,294 | $1,025 | $1,201 | $708 | 🟢 |
| Motorizados - API | $897 | $856 | $504 | $678 | $834 | $520 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-10 | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | 4.04 | 5.53 | 7.98 | 7.81 | 3.41 | 6.30 | 🟢 |
| CAPI Nativo · V10 2X | 1.90 | 1.75 | 3.00 | 3.32 | 1.60 | 3.14 | 🟢 |
| RADIO - Seguridad / Negocios | 2.77 | 1.55 | 1.58 | 1.56 | 2.70 | 2.31 | 🟡 |
| Domiciliarios VIDEO Q58 - | 2.78 | 2.78 | 2.67 | 3.19 | 2.12 | 3.29 | 🟢 |
| Motorizados - INTER | 6.89 | 4.75 | 6.23 | 5.42 | 4.91 | 5.35 | 🟢 |
| Motorizados - Q58 | 3.46 | 2.77 | 2.62 | 2.34 | 3.51 | 2.85 | 🔴 |
| Domiciliarios - Expancion - INTER | 3.47 | 2.07 | 2.41 | 2.86 | 2.75 | 3.28 | 🟢 |
| Domiciliarios VIDEO INTER - API | 6.06 | 6.07 | 5.35 | 4.27 | 3.68 | 5.17 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.40 | 3.87 | 4.40 | 3.77 | 1.66 | 2.20 | 🟢 |
| Domiciliarios INTER - API | 5.00 | 3.40 | 5.07 | 3.63 | 3.08 | 4.70 | 🟢 |
| Domiciliarios VIDEO - API | 9.32 | 7.78 | 6.70 | 5.65 | 5.56 | 5.10 | 🟡 |
| RADIO - Moteros | 2.31 | 3.42 | 7.10 | 2.88 | 2.92 | 2.20 | 🔴 |
| TEST Creativos - API | 2.23 | 4.24 | 3.08 | 0.92 | 3.95 | 8.58 | 🟢 |
| Domiciliarios - API | 5.86 | 6.72 | 5.50 | 5.20 | 3.70 | 13.74 | 🟢 |
| Domiciliarios - Expancion - Q58 | 7.48 | 4.23 | 5.61 | 4.83 | 4.70 | 7.52 | 🟢 |
| Domiciliarios Q58 - | 5.20 | 5.59 | 4.63 | 2.47 | 3.26 | 4.85 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.12 | 2.42 | 1.88 | 1.05 | 2.20 | 1.31 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 6.83 | 3.00 | 4.26 | 3.66 | 7.66 | 3.28 | 🔴 |
| CAPI Nativo · Impermeables | 1.40 | 3.14 | 3.41 | 1.48 | — | 2.78 | 🟢 |
| RADIO - Fincas | 4.63 | 3.05 | 2.11 | 2.24 | 4.99 | 6.06 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.09 | 3.31 | 2.89 | 3.28 | 3.27 | 4.76 | 🟢 |
| Motorizados - API | 5.82 | 6.16 | 11.96 | 8.85 | 7.11 | 14.52 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-09 | $769,858 | 748 | $1,029 | $4,032 | 3.92 | $430,872 |
| 2026-12-10 | $689,561 | 622 | $1,109 | $3,848 | 3.47 | $308,907 |
| 2026-12-11 | $688,452 | 664 | $1,037 | $3,418 | 3.30 | $377,437 |
| 2026-12-12 | $639,342 | 610 | $1,048 | $4,020 | 3.84 | $339,863 |
| 2026-12-13 | $741,909 | 717 | $1,035 | $3,554 | 3.43 | $409,058 |
| 2026-12-14 | $739,285 | 554 | $1,334 | $4,384 | 3.29 | $150,026 |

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
