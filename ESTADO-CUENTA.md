# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-31 18:43 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$342,090** |
| gastado hoy (hasta las 18h) | $238,142 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $348,200 |
| saldo proyectado a medianoche | $232,032 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–18:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-27 | $396,123 | 337 | **$1,175** | $3,138 | 2.67 |
| 2026-12-28 | $290,251 | 283 | **$1,026** | $2,828 | 2.76 |
| 2026-12-29 | $299,003 | 328 | **$912** | $3,100 | 3.40 |
| 2026-12-30 | $243,795 | 313 | **$779** | $3,007 | 3.86 |
| 2026-12-31 **HOY** | $238,142 | 249 | **$956** | $2,324 | 2.43 |

🟠 Hoy va 23% más caro que ayer a la misma hora ($956 vs $779).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   956  =  $ 2,324  ÷  2.43
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $2,324 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 2.43 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $58,039 | — | 28 | $2,073 | 1.02 |
| Domiciliarios VIDEO Q58 - | $40,500 | $23,879 | 59% | 27 | $884 | 2.13 |
| Motorizados - INTER | $35,000 | $22,549 | 64% | 32 | $705 | 3.85 |
| Domiciliarios VIDEO INTER - API | $35,000 | $21,900 | 63% | 25 | $876 | 3.37 |
| Motorizados - Q58 | $34,500 | $20,430 | 59% | 21 | $973 | 1.95 |
| Domiciliarios - Expancion - INTER | $28,000 | $19,095 | 68% | 28 | $682 | 2.23 |
| CAPI Nativo · Q58 MAX | $0 | $18,036 | — | 5 | $3,607 | 1.22 |
| Domiciliarios VIDEO - API | $21,000 | $14,193 | 68% | 23 | $617 | 5.97 |
| Domiciliarios INTER - API | $18,000 | $8,849 | 49% | 17 | $521 | 3.33 |
| Domiciliarios - API | $10,000 | $6,031 | 60% | 9 | $670 | 4.75 |
| Domiciliarios Q58 - | $10,500 | $5,318 | 51% | 3 | $1,773 | 1.38 |
| Domiciliarios - Expancion - Q58 | $6,500 | $3,623 | 56% | 13 | $279 | 8.41 |
| TEST Creativos - API | $7,000 | $3,547 | 51% | 5 | $709 | 4.61 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $3,498 | 64% | 1 | $3,498 | 0.79 |
| CAPI Nativo · Impermeables | $0 | $3,420 | — | 1 | $3,420 | 2.71 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $3,141 | 57% | 4 | $785 | 3.43 |
| Motorizados - API | $5,000 | $2,594 | 52% | 5 | $519 | 7.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $238,142 | 247 | **$964** | $2,402 | **40%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$17,723**/pedido |
| utilidad estimada de lo que va del día | **$158,356** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,808 | $2,652 | $2,039 | $1,473 | $1,732 | $2,073 | 🔴 |
| Domiciliarios VIDEO Q58 - | $815 | $853 | $697 | $735 | $637 | $884 | 🔴 |
| Motorizados - INTER | $752 | $897 | $723 | $654 | $589 | $705 | 🔴 |
| Domiciliarios VIDEO INTER - API | $827 | $874 | $765 | $951 | $699 | $876 | 🔴 |
| Motorizados - Q58 | $924 | $972 | $985 | $1,009 | $633 | $973 | 🔴 |
| Domiciliarios - Expancion - INTER | $951 | $878 | $503 | $663 | $719 | $682 | 🟢 |
| CAPI Nativo · Q58 MAX | $2,222 | $4,372 | $12,877 | $3,951 | $3,864 | $3,607 | 🟢 |
| Domiciliarios VIDEO - API | $673 | $548 | $571 | $811 | $648 | $617 | 🟡 |
| Domiciliarios INTER - API | $405 | $740 | $578 | $408 | $479 | $521 | 🟡 |
| Domiciliarios - API | $923 | $616 | $560 | $572 | $392 | $670 | 🔴 |
| Domiciliarios Q58 - | $1,071 | $1,863 | $1,020 | $1,596 | $771 | $1,773 | 🔴 |
| Domiciliarios - Expancion - Q58 | $418 | $612 | $371 | $374 | $223 | $279 | 🔴 |
| TEST Creativos - API | $802 | $3,139 | $1,423 | $1,253 | $1,565 | $709 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,407 | $1,488 | $2,262 | $3,128 | $1,639 | $3,498 | 🔴 |
| CAPI Nativo · Impermeables | — | $1,471 | $4,811 | $1,839 | — | $3,420 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $708 | $1,794 | $622 | $672 | $962 | $785 | 🟢 |
| Motorizados - API | $987 | $471 | $649 | $890 | $697 | $432 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.20 | 1.40 | 1.51 | 2.76 | 2.05 | 1.02 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.62 | 2.85 | 3.37 | 2.98 | 3.42 | 2.13 | 🔴 |
| Motorizados - INTER | 3.96 | 3.38 | 3.93 | 4.22 | 4.64 | 3.85 | 🔴 |
| Domiciliarios VIDEO INTER - API | 3.94 | 3.64 | 4.32 | 3.43 | 4.74 | 3.37 | 🔴 |
| Motorizados - Q58 | 2.38 | 2.27 | 2.05 | 2.11 | 3.28 | 1.95 | 🔴 |
| Domiciliarios - Expancion - INTER | 2.11 | 1.91 | 3.21 | 2.65 | 2.52 | 2.23 | 🟡 |
| CAPI Nativo · Q58 MAX | 5.01 | 1.77 | 0.55 | 2.18 | 1.81 | 1.22 | 🔴 |
| Domiciliarios VIDEO - API | 7.57 | 8.13 | 8.55 | 4.81 | 5.17 | 5.97 | 🟢 |
| Domiciliarios INTER - API | 5.14 | 2.73 | 2.98 | 4.00 | 3.45 | 3.33 | 🟡 |
| Domiciliarios - API | 6.61 | 8.00 | 8.09 | 7.22 | 10.18 | 4.75 | 🔴 |
| Domiciliarios Q58 - | 2.93 | 1.54 | 3.11 | 1.66 | 3.63 | 1.38 | 🔴 |
| Domiciliarios - Expancion - Q58 | 6.25 | 4.03 | 6.27 | 5.21 | 9.29 | 8.41 | 🟡 |
| TEST Creativos - API | 5.48 | 1.67 | 2.79 | 2.83 | 2.15 | 4.61 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.63 | 1.93 | 1.39 | 1.10 | 1.67 | 0.79 | 🔴 |
| CAPI Nativo · Impermeables | — | 7.13 | 1.63 | 4.41 | — | 2.71 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.82 | 1.96 | 5.36 | 5.04 | 3.04 | 3.43 | 🟢 |
| Motorizados - API | 6.05 | 11.87 | 8.89 | 4.85 | 6.52 | 8.40 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-25 | $208,522 | 254 | $821 | $3,102 | 3.78 | $199,213 |
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,984 | 432 | $1,079 | $3,002 | 2.78 | $227,486 |
| 2026-12-28 | $416,125 | 429 | $970 | $2,850 | 2.94 | $272,529 |
| 2026-12-29 | $427,390 | 477 | $896 | $2,888 | 3.22 | $338,316 |
| 2026-12-30 | $335,525 | 441 | $761 | $2,756 | 3.62 | $372,392 |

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
