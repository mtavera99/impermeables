# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-30 15:09 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$738,027** |
| gastado hoy (hasta las 15h) | $178,079 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $381,300 |
| saldo proyectado a medianoche | $534,806 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–15:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-26 | $288,333 | 273 | **$1,056** | $3,400 | 3.22 |
| 2026-12-27 | $336,868 | 284 | **$1,186** | $3,247 | 2.74 |
| 2026-12-28 | $216,139 | 208 | **$1,039** | $2,792 | 2.69 |
| 2026-12-29 | $220,606 | 243 | **$908** | $3,367 | 3.71 |
| 2026-12-30 **HOY** | $178,079 | 234 | **$761** | $3,132 | 4.12 |

🟢 **Hoy va mejor que ayer a la misma hora** ($761 vs $908).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   761  =  $ 3,132  ÷  4.12
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,132 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 4.12 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $30,438 | — | 13 | $2,341 | 1.82 |
| Domiciliarios VIDEO Q58 - | $40,500 | $20,510 | 51% | 35 | $586 | 4.14 |
| Domiciliarios VIDEO INTER - API | $35,000 | $18,793 | 54% | 30 | $626 | 5.51 |
| Motorizados - INTER | $35,000 | $18,699 | 53% | 33 | $567 | 5.40 |
| Motorizados - Q58 | $34,500 | $16,751 | 49% | 26 | $644 | 3.88 |
| CAPI Nativo · Q58 MAX | $0 | $14,980 | — | 5 | $2,996 | 2.71 |
| Domiciliarios - Expancion - INTER | $28,000 | $12,807 | 46% | 15 | $854 | 2.52 |
| Domiciliarios VIDEO - API | $21,000 | $9,262 | 44% | 14 | $662 | 5.27 |
| Domiciliarios INTER - API | $18,000 | $8,092 | 45% | 15 | $539 | 3.47 |
| Domiciliarios Q58 - | $10,500 | $5,541 | 53% | 9 | $616 | 5.34 |
| Domiciliarios - API | $10,000 | $5,411 | 54% | 13 | $416 | 9.91 |
| TEST Creativos - API | $7,000 | $3,586 | 51% | 3 | $1,195 | 3.30 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $3,235 | 59% | 5 | $647 | 4.57 |
| Domiciliarios - Expancion - Q58 | $6,500 | $3,164 | 49% | 12 | $264 | 7.91 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $2,638 | 48% | 2 | $1,319 | 2.16 |
| Motorizados - API | $5,000 | $2,558 | 51% | 4 | $640 | 6.72 |
| CAPI Nativo · Impermeables | $0 | $1,614 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $178,079 | 234 | **$761** | $2,402 | **32%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$13,989**/pedido |
| utilidad estimada de lo que va del día | **$197,550** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,444 | $1,808 | $2,652 | $2,039 | $1,472 | $2,341 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,178 | $815 | $853 | $697 | $734 | $586 | 🟢 |
| Domiciliarios VIDEO INTER - API | $692 | $827 | $874 | $765 | $950 | $626 | 🟢 |
| Motorizados - INTER | $688 | $752 | $897 | $723 | $654 | $567 | 🟢 |
| Motorizados - Q58 | $1,146 | $924 | $972 | $985 | $1,009 | $644 | 🟢 |
| CAPI Nativo · Q58 MAX | $2,574 | $2,222 | $4,372 | $12,877 | $3,947 | $2,996 | 🟢 |
| Domiciliarios - Expancion - INTER | $520 | $951 | $878 | $503 | $663 | $854 | 🔴 |
| Domiciliarios VIDEO - API | $668 | $673 | $548 | $571 | $809 | $662 | 🟢 |
| Domiciliarios INTER - API | $345 | $405 | $740 | $578 | $408 | $539 | 🔴 |
| Domiciliarios Q58 - | $1,765 | $1,071 | $1,863 | $1,020 | $1,596 | $616 | 🟢 |
| Domiciliarios - API | $913 | $923 | $616 | $560 | $572 | $416 | 🟢 |
| TEST Creativos - API | $1,644 | $802 | $3,139 | $1,423 | $1,253 | $1,195 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $1,343 | $708 | $1,794 | $622 | $670 | $647 | 🟡 |
| Domiciliarios - Expancion - Q58 | $352 | $418 | $612 | $371 | $372 | $264 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $871 | $1,407 | $1,488 | $2,262 | $3,126 | $1,319 | 🟢 |
| Motorizados - API | $2,646 | $987 | $471 | $649 | $890 | $640 | 🟢 |
| CAPI Nativo · Impermeables | $860 | — | $1,471 | $4,811 | $1,839 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.82 | 2.20 | 1.40 | 1.51 | 2.76 | 1.82 | 🔴 |
| Domiciliarios VIDEO Q58 - | 2.55 | 3.62 | 2.85 | 3.37 | 2.98 | 4.14 | 🟢 |
| Domiciliarios VIDEO INTER - API | 5.58 | 3.94 | 3.64 | 4.32 | 3.43 | 5.51 | 🟢 |
| Motorizados - INTER | 4.55 | 3.96 | 3.38 | 3.93 | 4.22 | 5.40 | 🟢 |
| Motorizados - Q58 | 1.87 | 2.38 | 2.27 | 2.05 | 2.11 | 3.88 | 🟢 |
| CAPI Nativo · Q58 MAX | 2.85 | 5.01 | 1.77 | 0.55 | 2.18 | 2.71 | 🟢 |
| Domiciliarios - Expancion - INTER | 3.42 | 2.11 | 1.91 | 3.21 | 2.65 | 2.52 | 🟡 |
| Domiciliarios VIDEO - API | 5.24 | 7.57 | 8.13 | 8.55 | 4.82 | 5.27 | 🟢 |
| Domiciliarios INTER - API | 6.79 | 5.14 | 2.73 | 2.98 | 4.01 | 3.47 | 🟡 |
| Domiciliarios Q58 - | 2.49 | 2.93 | 1.54 | 3.11 | 1.66 | 5.34 | 🟢 |
| Domiciliarios - API | 4.90 | 6.61 | 8.00 | 8.09 | 7.22 | 9.91 | 🟢 |
| TEST Creativos - API | 2.11 | 5.48 | 1.67 | 2.79 | 2.83 | 3.30 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 2.62 | 4.82 | 1.96 | 5.36 | 5.05 | 4.57 | 🟡 |
| Domiciliarios - Expancion - Q58 | 8.72 | 6.25 | 4.03 | 6.27 | 5.22 | 7.91 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.08 | 2.63 | 1.93 | 1.39 | 1.10 | 2.16 | 🟢 |
| Motorizados - API | 1.94 | 6.05 | 11.87 | 8.89 | 4.85 | 6.72 | 🟢 |
| CAPI Nativo · Impermeables | 14.93 | — | 7.13 | 1.63 | 4.41 | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-24 | $193,046 | 194 | $995 | $3,098 | 3.11 | $118,373 |
| 2026-12-25 | $208,522 | 254 | $821 | $3,102 | 3.78 | $199,213 |
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,984 | 432 | $1,079 | $3,002 | 2.78 | $227,486 |
| 2026-12-28 | $416,125 | 429 | $970 | $2,850 | 2.94 | $272,529 |
| 2026-12-29 | $427,061 | 477 | $895 | $2,888 | 3.23 | $338,645 |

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
