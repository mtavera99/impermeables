# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2027-01-01 02:14 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$1,233,495** |
| gastado hoy (hasta las 2h) | $16,302 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $336,748 |
| saldo proyectado a medianoche | $913,050 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–2:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-28 | $5,629 | 14 | **$402** | $2,048 | 5.09 |
| 2026-12-29 | $8,418 | 11 | **$765** | $3,181 | 4.16 |
| 2026-12-30 | $11,548 | 22 | **$525** | $2,519 | 4.80 |
| 2026-12-31 | $13,787 | 22 | **$627** | $1,980 | 3.16 |
| 2027-01-01 **HOY** | $16,318 | 31 | **$526** | $635 | 1.21 |

🟢 **Hoy va mejor que ayer a la misma hora** ($526 vs $627).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   526  =  $   635  ÷  1.21
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $635 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 1.21 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $3,367 | — | 2 | $1,684 | 0.68 |
| Motorizados - Q58 | $34,500 | $2,461 | 7% | 2 | $1,230 | 0.33 |
| Domiciliarios - Expancion - INTER | $28,000 | $2,016 | 7% | 5 | $403 | 1.10 |
| Motorizados - INTER | $35,000 | $1,827 | 5% | 7 | $261 | 3.13 |
| Domiciliarios VIDEO Q58 - | $40,500 | $1,644 | 4% | 4 | $411 | 1.22 |
| Domiciliarios INTER - API | $18,000 | $1,318 | 7% | 2 | $659 | 0.72 |
| Domiciliarios VIDEO INTER - API | $35,000 | $909 | 3% | 2 | $454 | 2.23 |
| Domiciliarios Q58 - | $10,500 | $563 | 5% | 0 | — | 0.00 |
| Domiciliarios VIDEO - API | $21,000 | $485 | 2% | 0 | — | 0.00 |
| TEST Creativos - API | $7,000 | $484 | 7% | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $6,500 | $284 | 4% | 2 | $142 | 6.97 |
| Domiciliarios - API | $10,000 | $237 | 2% | 2 | $118 | 16.67 |
| CAPI Nativo · Q58 MAX | $0 | $219 | — | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $163 | 3% | 1 | $163 | 16.67 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $136 | 2% | 1 | $136 | 9.80 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $126 | 2% | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $90 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $16,329 | 30 | **$544** | $2,402 | **23%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$10,006**/pedido |
| utilidad estimada de lo que va del día | **$31,829** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,652 | $2,039 | $1,473 | $1,732 | $2,047 | $1,684 | 🟢 |
| Motorizados - Q58 | $972 | $985 | $1,009 | $633 | $780 | $1,230 | 🔴 |
| Domiciliarios - Expancion - INTER | $878 | $503 | $663 | $722 | $630 | $403 | 🟢 |
| Motorizados - INTER | $897 | $723 | $654 | $589 | $693 | $261 | 🟢 |
| Domiciliarios VIDEO Q58 - | $853 | $697 | $735 | $637 | $936 | $411 | 🟢 |
| Domiciliarios INTER - API | $740 | $578 | $408 | $479 | $620 | $659 | 🟡 |
| Domiciliarios VIDEO INTER - API | $874 | $765 | $951 | $700 | $998 | $454 | 🟢 |
| Domiciliarios Q58 - | $1,863 | $1,020 | $1,596 | $773 | $1,079 | — | 🔴 |
| Domiciliarios VIDEO - API | $548 | $571 | $811 | $648 | $628 | — | 🟡 |
| TEST Creativos - API | $3,139 | $1,423 | $1,253 | $1,565 | $802 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | $612 | $371 | $374 | $223 | $292 | $142 | 🟢 |
| Domiciliarios - API | $616 | $560 | $572 | $392 | $478 | $118 | 🟢 |
| CAPI Nativo · Q58 MAX | $4,372 | $12,877 | $3,951 | $3,865 | $4,427 | — | 🟡 |
| Motorizados - API | $471 | $649 | $890 | $697 | $549 | $163 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,488 | $2,262 | $3,128 | $1,641 | $4,394 | $136 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $1,794 | $622 | $672 | $962 | $865 | — | 🟢 |
| CAPI Nativo · Impermeables | $1,471 | $4,811 | $1,839 | — | $4,231 | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.40 | 1.51 | 2.76 | 2.04 | 0.95 | 0.68 | 🔴 |
| Motorizados - Q58 | 2.27 | 2.05 | 2.11 | 3.28 | 1.59 | 0.33 | 🔴 |
| Domiciliarios - Expancion - INTER | 1.91 | 3.21 | 2.65 | 2.52 | 1.83 | 1.10 | 🔴 |
| Motorizados - INTER | 3.38 | 3.93 | 4.22 | 4.64 | 3.29 | 3.13 | 🟡 |
| Domiciliarios VIDEO Q58 - | 2.85 | 3.37 | 2.98 | 3.42 | 1.63 | 1.22 | 🔴 |
| Domiciliarios INTER - API | 2.73 | 2.98 | 4.00 | 3.45 | 2.03 | 0.72 | 🔴 |
| Domiciliarios VIDEO INTER - API | 3.64 | 4.32 | 3.43 | 4.74 | 2.75 | 2.23 | 🔴 |
| Domiciliarios Q58 - | 1.54 | 3.11 | 1.66 | 3.63 | 1.49 | — | 🔴 |
| Domiciliarios VIDEO - API | 8.13 | 8.55 | 4.81 | 5.17 | 5.63 | — | 🟢 |
| TEST Creativos - API | 1.67 | 2.79 | 2.83 | 2.15 | 2.97 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | 4.03 | 6.27 | 5.21 | 9.29 | 6.98 | 6.97 | 🟡 |
| Domiciliarios - API | 8.00 | 8.09 | 7.22 | 10.18 | 6.61 | 16.67 | 🟢 |
| CAPI Nativo · Q58 MAX | 1.77 | 0.55 | 2.18 | 1.81 | 0.97 | — | 🔴 |
| Motorizados - API | 11.87 | 8.89 | 4.85 | 6.52 | 6.65 | 16.67 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 1.93 | 1.39 | 1.10 | 1.67 | 0.60 | 9.80 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 1.96 | 5.36 | 5.04 | 3.04 | 2.97 | — | 🟡 |
| CAPI Nativo · Impermeables | 7.13 | 1.63 | 4.41 | — | 2.03 | — | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,984 | 432 | $1,079 | $3,002 | 2.78 | $227,486 |
| 2026-12-28 | $416,125 | 429 | $970 | $2,850 | 2.94 | $272,529 |
| 2026-12-29 | $427,390 | 477 | $896 | $2,888 | 3.22 | $338,316 |
| 2026-12-30 | $335,720 | 441 | $761 | $2,757 | 3.62 | $372,197 |
| 2026-12-31 | $330,509 | 351 | $942 | $1,878 | 1.99 | $232,935 |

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
