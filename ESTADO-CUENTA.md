# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2027-01-01 20:51 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$984,901** |
| gastado hoy (hasta las 20h) | $262,151 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $310,086 |
| saldo proyectado a medianoche | $936,966 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–20:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-28 | $360,015 | 346 | **$1,041** | $2,850 | 2.74 |
| 2026-12-29 | $369,782 | 401 | **$922** | $2,981 | 3.23 |
| 2026-12-30 | $288,850 | 361 | **$800** | $2,851 | 3.56 |
| 2026-12-31 | $284,675 | 287 | **$992** | $2,189 | 2.21 |
| 2027-01-01 **HOY** | $262,541 | 362 | **$725** | $1,545 | 2.13 |

🟢 **Hoy va mejor que ayer a la misma hora** ($725 vs $992).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   725  =  $ 1,545  ÷  2.13
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $1,545 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 2.13 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $41,174 | — | 31 | $1,328 | 1.15 |
| Domiciliarios VIDEO INTER - API | $35,000 | $32,403 | 93% | 41 | $790 | 2.84 |
| Domiciliarios VIDEO Q58 - | $40,500 | $29,600 | 73% | 26 | $1,138 | 1.04 |
| Motorizados - INTER | $35,000 | $28,684 | 82% | 63 | $455 | 4.02 |
| Motorizados - Q58 | $34,500 | $23,385 | 68% | 24 | $974 | 1.05 |
| Domiciliarios VIDEO - API | $21,000 | $21,859 | 104% | 39 | $560 | 4.56 |
| Domiciliarios - Expancion - INTER | $28,000 | $16,844 | 60% | 28 | $602 | 1.41 |
| Domiciliarios INTER - API | $18,000 | $12,950 | 72% | 41 | $316 | 3.01 |
| Domiciliarios - API | $10,000 | $9,675 | 97% | 17 | $569 | 4.84 |
| CAPI Nativo · Q58 MAX | $0 | $8,968 | — | 5 | $1,794 | 3.48 |
| Domiciliarios Q58 - | $10,500 | $7,275 | 69% | 7 | $1,039 | 1.38 |
| TEST Creativos - API | $7,000 | $6,516 | 93% | 5 | $1,303 | 1.76 |
| Domiciliarios - Expancion - Q58 | $6,500 | $5,882 | 90% | 14 | $420 | 3.48 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $5,648 | 103% | 8 | $706 | 3.18 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $4,636 | 84% | 2 | $2,318 | 1.06 |
| Motorizados - API | $5,000 | $4,518 | 90% | 9 | $502 | 6.92 |
| CAPI Nativo · Impermeables | $0 | $2,534 | — | 2 | $1,267 | 3.84 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $262,551 | 362 | **$725** | $2,402 | **30%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$13,332**/pedido |
| utilidad estimada de lo que va del día | **$318,551** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,652 | $2,039 | $1,473 | $1,733 | $2,073 | $1,330 | 🟢 |
| Domiciliarios VIDEO INTER - API | $874 | $765 | $951 | $700 | $1,009 | $790 | 🟢 |
| Domiciliarios VIDEO Q58 - | $853 | $697 | $735 | $638 | $944 | $1,138 | 🔴 |
| Motorizados - INTER | $897 | $723 | $654 | $589 | $699 | $455 | 🟢 |
| Motorizados - Q58 | $972 | $985 | $1,009 | $633 | $787 | $974 | 🔴 |
| Domiciliarios VIDEO - API | $548 | $571 | $811 | $648 | $631 | $560 | 🟢 |
| Domiciliarios - Expancion - INTER | $878 | $503 | $663 | $722 | $634 | $602 | 🟢 |
| Domiciliarios INTER - API | $740 | $578 | $408 | $479 | $623 | $316 | 🟢 |
| Domiciliarios - API | $616 | $560 | $572 | $392 | $485 | $569 | 🔴 |
| CAPI Nativo · Q58 MAX | $4,372 | $12,877 | $3,951 | $3,866 | $4,467 | $1,794 | 🟢 |
| Domiciliarios Q58 - | $1,863 | $1,020 | $1,596 | $773 | $1,085 | $1,039 | 🟡 |
| TEST Creativos - API | $3,139 | $1,423 | $1,253 | $1,565 | $804 | $1,303 | 🔴 |
| Domiciliarios - Expancion - Q58 | $612 | $371 | $374 | $223 | $295 | $422 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,488 | $2,262 | $3,128 | $1,641 | $4,448 | $706 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $1,794 | $622 | $672 | $962 | $880 | $2,318 | 🔴 |
| Motorizados - API | $471 | $649 | $890 | $697 | $555 | $502 | 🟢 |
| CAPI Nativo · Impermeables | $1,471 | $4,811 | $1,839 | — | $4,240 | $1,268 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.40 | 1.51 | 2.76 | 2.04 | 0.93 | 1.15 | 🟢 |
| Domiciliarios VIDEO INTER - API | 3.64 | 4.32 | 3.43 | 4.74 | 2.72 | 2.84 | 🟡 |
| Domiciliarios VIDEO Q58 - | 2.85 | 3.37 | 2.98 | 3.42 | 1.61 | 1.04 | 🔴 |
| Motorizados - INTER | 3.38 | 3.93 | 4.22 | 4.64 | 3.25 | 4.02 | 🟢 |
| Motorizados - Q58 | 2.27 | 2.05 | 2.11 | 3.28 | 1.58 | 1.05 | 🔴 |
| Domiciliarios VIDEO - API | 8.13 | 8.55 | 4.81 | 5.17 | 5.58 | 4.56 | 🔴 |
| Domiciliarios - Expancion - INTER | 1.91 | 3.21 | 2.65 | 2.52 | 1.82 | 1.41 | 🔴 |
| Domiciliarios INTER - API | 2.73 | 2.98 | 4.00 | 3.45 | 2.02 | 3.01 | 🟢 |
| Domiciliarios - API | 8.00 | 8.09 | 7.22 | 10.18 | 6.51 | 4.84 | 🔴 |
| CAPI Nativo · Q58 MAX | 1.77 | 0.55 | 2.18 | 1.81 | 0.95 | 3.48 | 🟢 |
| Domiciliarios Q58 - | 1.54 | 3.11 | 1.66 | 3.63 | 1.48 | 1.38 | 🟡 |
| TEST Creativos - API | 1.67 | 2.79 | 2.83 | 2.15 | 2.95 | 1.76 | 🔴 |
| Domiciliarios - Expancion - Q58 | 4.03 | 6.27 | 5.21 | 9.29 | 6.89 | 3.47 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 1.93 | 1.39 | 1.10 | 1.67 | 0.59 | 3.18 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 1.96 | 5.36 | 5.04 | 3.04 | 2.89 | 1.06 | 🔴 |
| Motorizados - API | 11.87 | 8.89 | 4.85 | 6.52 | 6.53 | 6.92 | 🟢 |
| CAPI Nativo · Impermeables | 7.13 | 1.63 | 4.41 | — | 2.02 | 3.83 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,984 | 432 | $1,079 | $3,002 | 2.78 | $227,486 |
| 2026-12-28 | $416,125 | 429 | $970 | $2,850 | 2.94 | $272,529 |
| 2026-12-29 | $427,390 | 477 | $896 | $2,888 | 3.22 | $338,316 |
| 2026-12-30 | $335,784 | 441 | $761 | $2,758 | 3.62 | $372,133 |
| 2026-12-31 | $333,610 | 351 | $950 | $1,877 | 1.97 | $229,834 |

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
