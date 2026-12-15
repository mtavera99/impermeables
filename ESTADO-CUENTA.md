# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-15 18:26 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$434,489** |
| gastado hoy (hasta las 18h) | $478,513 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $633,814 |
| saldo proyectado a medianoche | $279,188 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–18:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-11 | $518,987 | 481 | **$1,079** | $3,503 | 3.25 |
| 2026-12-12 | $493,933 | 446 | **$1,107** | $4,237 | 3.83 |
| 2026-12-13 | $576,869 | 543 | **$1,062** | $3,645 | 3.43 |
| 2026-12-14 | $573,768 | 399 | **$1,438** | $4,327 | 3.01 |
| 2026-12-15 **HOY** | $478,513 | 411 | **$1,164** | $4,942 | 4.24 |

🟢 **Hoy va mejor que ayer a la misma hora** ($1,164 vs $1,438).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,164  =  $ 4,942  ÷  4.24
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,942 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 4.24 | 5,33 | 🟠 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $65,421 | — | 28 | $2,336 | 3.29 |
| CAPI Nativo · Q58 MAX | $0 | $63,440 | — | 41 | $1,547 | 5.97 |
| RADIO - Seguridad / Negocios | $68,000 | $45,169 | 66% | 29 | $1,558 | 2.54 |
| Domiciliarios VIDEO Q58 - | $58,000 | $39,670 | 68% | 30 | $1,322 | 3.16 |
| Motorizados - INTER | $50,000 | $30,769 | 62% | 36 | $855 | 5.45 |
| Motorizados - Q58 | $49,000 | $29,601 | 60% | 27 | $1,096 | 2.89 |
| Domiciliarios - Expancion - INTER | $40,000 | $29,118 | 73% | 38 | $766 | 3.53 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $27,071 | — | 5 | $5,414 | 1.95 |
| Domiciliarios VIDEO INTER - API | $50,000 | $26,106 | 52% | 29 | $900 | 5.32 |
| Domiciliarios INTER - API | $37,000 | $20,089 | 54% | 28 | $717 | 5.12 |
| Domiciliarios VIDEO - API | $34,000 | $19,097 | 56% | 21 | $909 | 5.45 |
| RADIO - Moteros | $18,000 | $10,193 | 57% | 5 | $2,039 | 2.63 |
| TEST Creativos - API | $12,000 | $10,093 | 84% | 13 | $776 | 9.13 |
| Domiciliarios - API | $18,000 | $9,887 | 55% | 24 | $412 | 14.87 |
| Domiciliarios Q58 - | $12,000 | $8,428 | 70% | 10 | $843 | 5.66 |
| Domiciliarios - Expancion - Q58 | $12,000 | $8,063 | 67% | 17 | $474 | 8.35 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $7,551 | 94% | 8 | $944 | 3.52 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $7,389 | 74% | 2 | $3,694 | 1.03 |
| CAPI Nativo · Impermeables | $0 | $7,270 | — | 2 | $3,635 | 3.05 |
| RADIO - Fincas | $10,000 | $6,171 | 62% | 6 | $1,028 | 5.53 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $4,680 | 47% | 5 | $936 | 3.64 |
| Motorizados - API | $5,000 | $3,237 | 65% | 7 | $462 | 16.87 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $478,513 | 411 | **$1,164** | $2,402 | **48%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$21,402**/pedido |
| utilidad estimada de lo que va del día | **$181,246** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-10 | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,871 | $2,314 | $1,845 | $1,567 | $3,163 | $2,336 | 🟢 |
| CAPI Nativo · Q58 MAX | $1,471 | $1,150 | $1,032 | $787 | $1,587 | $1,547 | 🟡 |
| RADIO - Seguridad / Negocios | $1,307 | $2,125 | $2,318 | $2,267 | $1,600 | $1,558 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,290 | $1,162 | $1,247 | $1,066 | $1,728 | $1,322 | 🟢 |
| Motorizados - INTER | $750 | $844 | $776 | $740 | $941 | $855 | 🟢 |
| Motorizados - Q58 | $797 | $900 | $862 | $1,087 | $997 | $1,096 | 🟡 |
| Domiciliarios - Expancion - INTER | $756 | $1,094 | $949 | $816 | $1,112 | $766 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,292 | $2,212 | $2,255 | $2,310 | $4,016 | $5,414 | 🔴 |
| Domiciliarios VIDEO INTER - API | $694 | $823 | $917 | $932 | $1,154 | $900 | 🟢 |
| Domiciliarios INTER - API | $669 | $682 | $637 | $741 | $998 | $717 | 🟢 |
| Domiciliarios VIDEO - API | $461 | $564 | $634 | $694 | $834 | $909 | 🟡 |
| RADIO - Moteros | $2,529 | $1,373 | $708 | $1,537 | $1,811 | $2,039 | 🟡 |
| TEST Creativos - API | $2,340 | $1,409 | $1,116 | $3,738 | $1,253 | $776 | 🟢 |
| Domiciliarios - API | $820 | $709 | $1,005 | $1,021 | $1,506 | $412 | 🟢 |
| Domiciliarios Q58 - | $1,029 | $819 | $1,027 | $1,942 | $1,965 | $843 | 🟢 |
| Domiciliarios - Expancion - Q58 | $467 | $562 | $628 | $569 | $613 | $474 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $467 | $796 | $837 | $709 | $635 | $944 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,905 | $1,567 | $2,063 | $3,428 | $1,842 | $3,694 | 🔴 |
| CAPI Nativo · Impermeables | $2,970 | $2,268 | $1,887 | $3,554 | — | $3,635 | 🟡 |
| RADIO - Fincas | $950 | $1,304 | $2,116 | $2,132 | $1,066 | $1,028 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $958 | $995 | $1,294 | $1,025 | $1,201 | $936 | 🟢 |
| Motorizados - API | $897 | $856 | $504 | $678 | $834 | $462 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-10 | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.90 | 1.75 | 3.00 | 3.32 | 1.60 | 3.29 | 🟢 |
| CAPI Nativo · Q58 MAX | 4.04 | 5.53 | 7.98 | 7.81 | 3.41 | 5.97 | 🟢 |
| RADIO - Seguridad / Negocios | 2.77 | 1.55 | 1.58 | 1.56 | 2.70 | 2.54 | 🟡 |
| Domiciliarios VIDEO Q58 - | 2.78 | 2.78 | 2.67 | 3.19 | 2.12 | 3.16 | 🟢 |
| Motorizados - INTER | 6.89 | 4.75 | 6.23 | 5.42 | 4.91 | 5.45 | 🟢 |
| Motorizados - Q58 | 3.46 | 2.77 | 2.62 | 2.34 | 3.51 | 2.89 | 🔴 |
| Domiciliarios - Expancion - INTER | 3.47 | 2.07 | 2.41 | 2.86 | 2.75 | 3.53 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.40 | 3.87 | 4.40 | 3.77 | 1.66 | 1.95 | 🟢 |
| Domiciliarios VIDEO INTER - API | 6.06 | 6.07 | 5.35 | 4.27 | 3.68 | 5.32 | 🟢 |
| Domiciliarios INTER - API | 5.00 | 3.40 | 5.07 | 3.63 | 3.08 | 5.12 | 🟢 |
| Domiciliarios VIDEO - API | 9.32 | 7.78 | 6.70 | 5.65 | 5.57 | 5.45 | 🟡 |
| RADIO - Moteros | 2.31 | 3.42 | 7.10 | 2.88 | 2.92 | 2.63 | 🟡 |
| TEST Creativos - API | 2.23 | 4.24 | 3.08 | 0.92 | 3.95 | 9.13 | 🟢 |
| Domiciliarios - API | 5.86 | 6.72 | 5.50 | 5.20 | 3.70 | 14.87 | 🟢 |
| Domiciliarios Q58 - | 5.20 | 5.59 | 4.63 | 2.47 | 3.26 | 5.66 | 🟢 |
| Domiciliarios - Expancion - Q58 | 7.48 | 4.23 | 5.61 | 4.83 | 4.70 | 8.35 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 6.83 | 3.00 | 4.26 | 3.66 | 7.66 | 3.52 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.12 | 2.42 | 1.88 | 1.05 | 2.20 | 1.03 | 🔴 |
| CAPI Nativo · Impermeables | 1.40 | 3.14 | 3.41 | 1.48 | — | 3.05 | 🟢 |
| RADIO - Fincas | 4.63 | 3.05 | 2.11 | 2.24 | 4.99 | 5.53 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.09 | 3.31 | 2.89 | 3.28 | 3.27 | 3.64 | 🟢 |
| Motorizados - API | 5.82 | 6.16 | 11.96 | 8.86 | 7.11 | 16.87 | 🟢 |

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
| 2026-12-14 | $739,207 | 554 | $1,334 | $4,384 | 3.29 | $150,104 |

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
