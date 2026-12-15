# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-14 21:09 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$202,986** |
| gastado hoy (hasta las 21h) | $646,567 |
| presupuesto activo | $495,000/día |
| cierre proyectado del día | $661,886 |
| saldo proyectado a medianoche | $187,668 |
| objetivo (cubrir un día de 143% + colchón) | $727,850 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–21:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-10 | $641,585 | 542 | **$1,184** | $3,897 | 3.29 |
| 2026-12-11 | $637,613 | 602 | **$1,059** | $3,415 | 3.22 |
| 2026-12-12 | $622,517 | 582 | **$1,070** | $3,982 | 3.72 |
| 2026-12-13 | $695,426 | 675 | **$1,030** | $3,525 | 3.42 |
| 2026-12-14 **HOY** | $646,567 | 458 | **$1,412** | $4,403 | 3.12 |

🟠 Hoy va 37% más caro que ayer a la misma hora ($1,412 vs $1,030).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,412  =  $ 4,403  ÷  3.12
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,403 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 3.12 | 5,33 | 🔴 bajo |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | $0 | $94,879 | — | 57 | $1,665 | 3.18 |
| CAPI Nativo · V10 2X | $0 | $61,206 | — | 19 | $3,221 | 1.53 |
| Motorizados - INTER | $50,000 | $52,786 | 106% | 57 | $926 | 4.99 |
| Domiciliarios VIDEO INTER - API | $50,000 | $50,979 | 102% | 43 | $1,186 | 3.55 |
| Domiciliarios VIDEO Q58 - | $58,000 | $50,655 | 87% | 27 | $1,876 | 1.94 |
| RADIO - Seguridad / Negocios | $68,000 | $48,196 | 71% | 28 | $1,721 | 2.58 |
| Motorizados - Q58 | $49,000 | $41,823 | 85% | 38 | $1,101 | 3.40 |
| Domiciliarios VIDEO - API | $34,000 | $35,685 | 105% | 40 | $892 | 5.22 |
| Domiciliarios - Expancion - INTER | $40,000 | $33,462 | 84% | 27 | $1,239 | 2.57 |
| Domiciliarios INTER - API | $37,000 | $33,365 | 90% | 27 | $1,236 | 2.44 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $31,941 | — | 6 | $5,324 | 1.24 |
| Domiciliarios - API | $18,000 | $18,845 | 105% | 13 | $1,450 | 3.79 |
| RADIO - Moteros | $18,000 | $15,858 | 88% | 9 | $1,762 | 3.04 |
| Domiciliarios - Expancion - Q58 | $12,000 | $12,383 | 103% | 19 | $652 | 4.33 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $10,680 | 107% | 9 | $1,187 | 3.29 |
| Domiciliarios Q58 - | $12,000 | $10,330 | 86% | 6 | $1,722 | 3.74 |
| CAPI Nativo · Impermeables | $0 | $8,811 | — | 0 | — | 0.00 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $8,400 | 84% | 4 | $2,100 | 1.96 |
| RADIO - Fincas | $10,000 | $8,378 | 84% | 7 | $1,197 | 4.48 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $6,917 | 86% | 12 | $576 | 8.12 |
| TEST Creativos - API | $6,000 | $5,717 | 95% | 5 | $1,143 | 4.23 |
| Motorizados - API | $5,000 | $5,271 | 105% | 6 | $878 | 6.75 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $646,567 | 459 | **$1,409** | $2,402 | **59%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$25,894**/pedido |
| utilidad estimada de lo que va del día | **$90,245** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-09 | 12-10 | 12-11 | 12-12 | 12-13 | 12-14 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | $2,643 | $1,471 | $1,150 | $1,032 | $787 | $1,665 | 🔴 |
| CAPI Nativo · V10 2X | $1,704 | $1,871 | $2,314 | $1,845 | $1,567 | $3,221 | 🔴 |
| Motorizados - INTER | $838 | $750 | $844 | $776 | $740 | $926 | 🔴 |
| Domiciliarios VIDEO INTER - API | — | $694 | $823 | $917 | $932 | $1,186 | 🔴 |
| Domiciliarios VIDEO Q58 - | $922 | $1,290 | $1,162 | $1,247 | $1,066 | $1,876 | 🔴 |
| RADIO - Seguridad / Negocios | $1,799 | $1,307 | $2,125 | $2,318 | $2,267 | $1,721 | 🟢 |
| Motorizados - Q58 | $993 | $797 | $900 | $862 | $1,086 | $1,101 | 🟡 |
| Domiciliarios VIDEO - API | $708 | $461 | $564 | $634 | $694 | $892 | 🔴 |
| Domiciliarios - Expancion - INTER | $825 | $756 | $1,094 | $949 | $816 | $1,239 | 🔴 |
| Domiciliarios INTER - API | $564 | $669 | $682 | $637 | $741 | $1,236 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $7,027 | $3,292 | $2,212 | $2,255 | $2,310 | $5,324 | 🔴 |
| Domiciliarios - API | $949 | $820 | $709 | $1,005 | $1,021 | $1,450 | 🔴 |
| RADIO - Moteros | $3,574 | $2,529 | $1,373 | $708 | $1,535 | $1,762 | 🟡 |
| Domiciliarios - Expancion - Q58 | $414 | $467 | $562 | $628 | $568 | $652 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $742 | $958 | $995 | $1,294 | $1,023 | $1,187 | 🔴 |
| Domiciliarios Q58 - | $2,903 | $1,029 | $819 | $1,027 | $1,942 | $1,722 | 🟢 |
| CAPI Nativo · Impermeables | $3,678 | $2,970 | $2,268 | $1,887 | $3,554 | — | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,833 | $1,905 | $1,567 | $2,063 | $3,428 | $2,100 | 🟢 |
| RADIO - Fincas | $2,037 | $950 | $1,304 | $2,116 | $2,132 | $1,197 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $632 | $467 | $796 | $837 | $709 | $576 | 🟢 |
| TEST Creativos - API | $1,142 | $2,340 | $1,409 | $1,116 | $3,738 | $1,143 | 🟢 |
| Motorizados - API | $716 | $897 | $856 | $504 | $678 | $878 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-09 | 12-10 | 12-11 | 12-12 | 12-13 | 12-14 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | 3.28 | 4.04 | 5.53 | 7.98 | 7.81 | 3.18 | 🔴 |
| CAPI Nativo · V10 2X | 3.19 | 1.90 | 1.75 | 3.00 | 3.32 | 1.53 | 🔴 |
| Motorizados - INTER | 4.68 | 6.89 | 4.75 | 6.23 | 5.42 | 4.99 | 🟡 |
| Domiciliarios VIDEO INTER - API | — | 6.06 | 6.07 | 5.35 | 4.27 | 3.55 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.89 | 2.78 | 2.78 | 2.67 | 3.19 | 1.94 | 🔴 |
| RADIO - Seguridad / Negocios | 2.35 | 2.77 | 1.55 | 1.58 | 1.56 | 2.58 | 🟢 |
| Motorizados - Q58 | 3.46 | 3.46 | 2.77 | 2.62 | 2.34 | 3.40 | 🟢 |
| Domiciliarios VIDEO - API | 5.33 | 9.32 | 7.78 | 6.70 | 5.65 | 5.22 | 🟡 |
| Domiciliarios - Expancion - INTER | 3.69 | 3.47 | 2.07 | 2.41 | 2.86 | 2.57 | 🟡 |
| Domiciliarios INTER - API | 5.25 | 5.00 | 3.40 | 5.07 | 3.63 | 2.44 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 1.34 | 2.40 | 3.87 | 4.40 | 3.77 | 1.24 | 🔴 |
| Domiciliarios - API | 4.80 | 5.86 | 6.72 | 5.50 | 5.20 | 3.79 | 🔴 |
| RADIO - Moteros | 1.56 | 2.31 | 3.42 | 7.10 | 2.88 | 3.04 | 🟢 |
| Domiciliarios - Expancion - Q58 | 7.13 | 7.48 | 4.23 | 5.61 | 4.83 | 4.33 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.09 | 3.09 | 3.31 | 2.89 | 3.28 | 3.29 | 🟡 |
| Domiciliarios Q58 - | 2.44 | 5.20 | 5.59 | 4.63 | 2.47 | 3.74 | 🟢 |
| CAPI Nativo · Impermeables | 1.69 | 1.40 | 3.14 | 3.41 | 1.48 | — | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.34 | 2.12 | 2.42 | 1.88 | 1.05 | 1.96 | 🟢 |
| RADIO - Fincas | 2.10 | 4.63 | 3.05 | 2.11 | 2.24 | 4.48 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.86 | 6.83 | 3.00 | 4.26 | 3.66 | 8.12 | 🟢 |
| TEST Creativos - API | 4.26 | 2.23 | 4.24 | 3.08 | 0.92 | 4.23 | 🟢 |
| Motorizados - API | 6.88 | 5.82 | 6.16 | 11.96 | 8.86 | 6.75 | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-08 | $652,757 | 708 | $922 | $3,357 | 3.64 | $483,763 |
| 2026-12-09 | $769,858 | 748 | $1,029 | $4,032 | 3.92 | $430,872 |
| 2026-12-10 | $689,561 | 622 | $1,109 | $3,848 | 3.47 | $308,907 |
| 2026-12-11 | $688,452 | 664 | $1,037 | $3,418 | 3.30 | $377,437 |
| 2026-12-12 | $639,342 | 610 | $1,048 | $4,020 | 3.84 | $339,863 |
| 2026-12-13 | $741,745 | 717 | $1,035 | $3,553 | 3.43 | $409,222 |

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
