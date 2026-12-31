# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-31 04:49 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$565,872** |
| gastado hoy (hasta las 4h) | $17,166 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $383,070 |
| saldo proyectado a medianoche | $199,968 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–4:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-27 | $25,561 | 34 | **$752** | $2,716 | 3.61 |
| 2026-12-28 | $8,559 | 18 | **$476** | $2,091 | 4.40 |
| 2026-12-29 | $11,895 | 15 | **$793** | $3,207 | 4.04 |
| 2026-12-30 | $16,907 | 35 | **$483** | $2,601 | 5.39 |
| 2026-12-31 **HOY** | $17,166 | 29 | **$592** | $2,026 | 3.42 |

🟠 Hoy va 23% más caro que ayer a la misma hora ($592 vs $483).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   592  =  $ 2,026  ÷  3.42
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $2,026 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.42 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| Domiciliarios VIDEO INTER - API | $35,000 | $2,634 | 8% | 1 | $2,634 | 1.15 |
| CAPI Nativo · V10 2X | $0 | $2,408 | — | 5 | $482 | 5.10 |
| Domiciliarios VIDEO Q58 - | $40,500 | $2,196 | 5% | 2 | $1,098 | 1.42 |
| Motorizados - INTER | $35,000 | $1,759 | 5% | 2 | $880 | 2.41 |
| Motorizados - Q58 | $34,500 | $1,599 | 5% | 5 | $320 | 3.89 |
| Domiciliarios - Expancion - INTER | $28,000 | $1,360 | 5% | 4 | $340 | 3.46 |
| Domiciliarios VIDEO - API | $21,000 | $1,179 | 6% | 2 | $590 | 6.45 |
| Domiciliarios INTER - API | $18,000 | $907 | 5% | 2 | $454 | 3.13 |
| CAPI Nativo · Q58 MAX | $0 | $669 | — | 0 | — | 0.00 |
| TEST Creativos - API | $7,000 | $359 | 5% | 2 | $180 | 16.53 |
| Domiciliarios - Expancion - Q58 | $6,500 | $359 | 6% | 0 | — | 0.00 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $356 | 6% | 1 | $356 | 9.43 |
| Domiciliarios - API | $10,000 | $339 | 3% | 1 | $339 | 8.55 |
| CAPI Nativo · Impermeables | $0 | $328 | — | 0 | — | 0.00 |
| Domiciliarios Q58 - | $10,500 | $262 | 2% | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $231 | 5% | 1 | $231 | 16.95 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $221 | 4% | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $17,166 | 28 | **$613** | $2,402 | **26%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$11,270**/pedido |
| utilidad estimada de lo que va del día | **$27,781** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | |
|---|---|---|---|---|---|---|---|
| Domiciliarios VIDEO INTER - API | $827 | $874 | $765 | $950 | $694 | $2,634 | 🔴 |
| CAPI Nativo · V10 2X | $1,808 | $2,652 | $2,039 | $1,473 | $1,718 | $482 | 🟢 |
| Domiciliarios VIDEO Q58 - | $815 | $853 | $697 | $735 | $635 | $1,098 | 🔴 |
| Motorizados - INTER | $752 | $897 | $723 | $654 | $586 | $880 | 🔴 |
| Motorizados - Q58 | $924 | $972 | $985 | $1,009 | $630 | $320 | 🟢 |
| Domiciliarios - Expancion - INTER | $951 | $878 | $503 | $663 | $715 | $340 | 🟢 |
| Domiciliarios VIDEO - API | $673 | $548 | $571 | $810 | $645 | $590 | 🟢 |
| Domiciliarios INTER - API | $405 | $740 | $578 | $408 | $476 | $454 | 🟡 |
| CAPI Nativo · Q58 MAX | $2,222 | $4,372 | $12,877 | $3,951 | $3,839 | — | 🟡 |
| TEST Creativos - API | $802 | $3,139 | $1,423 | $1,253 | $1,546 | $180 | 🟢 |
| Domiciliarios - Expancion - Q58 | $418 | $612 | $371 | $374 | $220 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,407 | $1,488 | $2,262 | $3,128 | $1,628 | $356 | 🟢 |
| Domiciliarios - API | $923 | $616 | $560 | $572 | $386 | $339 | 🟢 |
| CAPI Nativo · Impermeables | — | $1,471 | $4,811 | $1,839 | — | — | 🟢 |
| Domiciliarios Q58 - | $1,071 | $1,863 | $1,020 | $1,596 | $767 | — | 🟢 |
| Motorizados - API | $987 | $471 | $649 | $890 | $693 | $231 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $708 | $1,794 | $622 | $671 | $947 | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | |
|---|---|---|---|---|---|---|---|
| Domiciliarios VIDEO INTER - API | 3.94 | 3.64 | 4.32 | 3.43 | 4.78 | 1.15 | 🔴 |
| CAPI Nativo · V10 2X | 2.20 | 1.40 | 1.51 | 2.76 | 2.06 | 5.10 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.62 | 2.85 | 3.37 | 2.98 | 3.44 | 1.42 | 🔴 |
| Motorizados - INTER | 3.96 | 3.38 | 3.93 | 4.22 | 4.66 | 2.41 | 🔴 |
| Motorizados - Q58 | 2.38 | 2.27 | 2.05 | 2.11 | 3.29 | 3.89 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.11 | 1.91 | 3.21 | 2.65 | 2.53 | 3.46 | 🟢 |
| Domiciliarios VIDEO - API | 7.57 | 8.13 | 8.55 | 4.81 | 5.20 | 6.45 | 🟢 |
| Domiciliarios INTER - API | 5.14 | 2.73 | 2.98 | 4.00 | 3.47 | 3.13 | 🟡 |
| CAPI Nativo · Q58 MAX | 5.01 | 1.77 | 0.55 | 2.18 | 1.83 | — | 🔴 |
| TEST Creativos - API | 5.48 | 1.67 | 2.79 | 2.83 | 2.16 | 16.53 | 🟢 |
| Domiciliarios - Expancion - Q58 | 6.25 | 4.03 | 6.27 | 5.21 | 9.45 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.63 | 1.93 | 1.39 | 1.10 | 1.68 | 9.43 | 🟢 |
| Domiciliarios - API | 6.61 | 8.00 | 8.09 | 7.22 | 10.28 | 8.55 | 🔴 |
| CAPI Nativo · Impermeables | — | 7.13 | 1.63 | 4.41 | — | — | 🟢 |
| Domiciliarios Q58 - | 2.93 | 1.54 | 3.11 | 1.66 | 3.64 | — | 🟢 |
| Motorizados - API | 6.05 | 11.87 | 8.89 | 4.85 | 6.56 | 16.95 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.82 | 1.96 | 5.36 | 5.04 | 3.07 | — | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-25 | $208,522 | 254 | $821 | $3,102 | 3.78 | $199,213 |
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,984 | 432 | $1,079 | $3,002 | 2.78 | $227,486 |
| 2026-12-28 | $416,125 | 429 | $970 | $2,850 | 2.94 | $272,529 |
| 2026-12-29 | $427,311 | 477 | $896 | $2,887 | 3.22 | $338,395 |
| 2026-12-30 | $333,300 | 441 | $756 | $2,755 | 3.65 | $374,617 |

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
