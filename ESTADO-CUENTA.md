# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-30 01:48 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$912,455** |
| gastado hoy (hasta las 1h) | $7,917 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $422,172 |
| saldo proyectado a medianoche | $498,200 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–1:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-26 | $5,614 | 10 | **$561** | $2,704 | 4.82 |
| 2026-12-27 | $16,659 | 26 | **$641** | $2,513 | 3.92 |
| 2026-12-28 | $4,584 | 11 | **$417** | $2,069 | 4.96 |
| 2026-12-29 | $6,774 | 8 | **$847** | $3,129 | 3.70 |
| 2026-12-30 **HOY** | $7,917 | 14 | **$566** | $2,565 | 4.54 |

🟢 **Hoy va mejor que ayer a la misma hora** ($566 vs $847).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   566  =  $ 2,565  ÷  4.54
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $2,565 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 4.54 | 5,33 | 🟢 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $1,167 | — | 2 | $584 | 6.51 |
| Domiciliarios VIDEO INTER - API | $35,000 | $1,051 | 3% | 3 | $350 | 9.77 |
| Domiciliarios VIDEO Q58 - | $40,500 | $962 | 2% | 3 | $321 | 6.01 |
| Domiciliarios - Expancion - INTER | $28,000 | $810 | 3% | 0 | — | 0.00 |
| Motorizados - INTER | $35,000 | $810 | 2% | 3 | $270 | 8.50 |
| Motorizados - Q58 | $34,500 | $807 | 2% | 0 | — | 0.00 |
| CAPI Nativo · Q58 MAX | $0 | $783 | — | 1 | $783 | 12.66 |
| Domiciliarios INTER - API | $18,000 | $436 | 2% | 1 | $436 | 3.55 |
| Domiciliarios VIDEO - API | $21,000 | $266 | 1% | 0 | — | 0.00 |
| Domiciliarios Q58 - | $10,500 | $240 | 2% | 0 | — | 0.00 |
| Domiciliarios - API | $10,000 | $235 | 2% | 1 | $235 | 20.00 |
| TEST Creativos - API | $7,000 | $122 | 2% | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $6,500 | $83 | 1% | 0 | — | 0.00 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $51 | 1% | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $42 | — | 0 | — | 0.00 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $32 | 1% | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $20 | 0% | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $7,917 | 14 | **$566** | $2,402 | **24%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$10,395**/pedido |
| utilidad estimada de lo que va del día | **$14,557** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,444 | $1,808 | $2,652 | $2,038 | $1,458 | $584 | 🟢 |
| Domiciliarios VIDEO INTER - API | $692 | $827 | $874 | $765 | $938 | $350 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,178 | $815 | $853 | $697 | $730 | $321 | 🟢 |
| Domiciliarios - Expancion - INTER | $520 | $951 | $878 | $503 | $660 | — | 🔴 |
| Motorizados - INTER | $688 | $752 | $897 | $723 | $651 | $270 | 🟢 |
| Motorizados - Q58 | $1,146 | $924 | $972 | $984 | $1,005 | — | 🟡 |
| CAPI Nativo · Q58 MAX | $2,574 | $2,222 | $4,372 | $12,870 | $3,908 | $783 | 🟢 |
| Domiciliarios INTER - API | $345 | $405 | $740 | $578 | $405 | $436 | 🟡 |
| Domiciliarios VIDEO - API | $668 | $673 | $548 | $571 | $797 | — | 🔴 |
| Domiciliarios Q58 - | $1,765 | $1,071 | $1,863 | $1,020 | $1,588 | — | 🔴 |
| Domiciliarios - API | $913 | $923 | $616 | $560 | $570 | $235 | 🟢 |
| TEST Creativos - API | $1,644 | $802 | $3,139 | $1,423 | $1,251 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | $352 | $418 | $612 | $371 | $367 | — | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $871 | $1,407 | $1,488 | $2,262 | $3,109 | — | 🔴 |
| CAPI Nativo · Impermeables | $860 | — | $1,471 | $4,811 | $1,836 | — | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $1,343 | $708 | $1,794 | $622 | $660 | — | 🟡 |
| Motorizados - API | $2,646 | $987 | $471 | $647 | $887 | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.82 | 2.20 | 1.40 | 1.51 | 2.78 | 6.51 | 🟢 |
| Domiciliarios VIDEO INTER - API | 5.58 | 3.94 | 3.64 | 4.32 | 3.47 | 9.77 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.55 | 3.62 | 2.85 | 3.37 | 3.00 | 6.01 | 🟢 |
| Domiciliarios - Expancion - INTER | 3.42 | 2.11 | 1.91 | 3.21 | 2.66 | — | 🔴 |
| Motorizados - INTER | 4.55 | 3.96 | 3.38 | 3.93 | 4.25 | 8.50 | 🟢 |
| Motorizados - Q58 | 1.87 | 2.38 | 2.27 | 2.05 | 2.12 | — | 🟡 |
| CAPI Nativo · Q58 MAX | 2.85 | 5.01 | 1.77 | 0.55 | 2.21 | 12.66 | 🟢 |
| Domiciliarios INTER - API | 6.79 | 5.14 | 2.73 | 2.98 | 4.03 | 3.55 | 🟡 |
| Domiciliarios VIDEO - API | 5.24 | 7.57 | 8.13 | 8.55 | 4.89 | — | 🔴 |
| Domiciliarios Q58 - | 2.49 | 2.93 | 1.54 | 3.11 | 1.66 | — | 🔴 |
| Domiciliarios - API | 4.90 | 6.61 | 8.00 | 8.09 | 7.29 | 20.00 | 🟢 |
| TEST Creativos - API | 2.11 | 5.48 | 1.67 | 2.79 | 2.85 | — | 🟡 |
| Domiciliarios - Expancion - Q58 | 8.72 | 6.25 | 4.03 | 6.27 | 5.31 | — | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.08 | 2.63 | 1.93 | 1.39 | 1.11 | — | 🔴 |
| CAPI Nativo · Impermeables | 14.93 | — | 7.13 | 1.63 | 4.43 | — | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 2.62 | 4.82 | 1.96 | 5.36 | 5.12 | — | 🟡 |
| Motorizados - API | 1.94 | 6.05 | 11.87 | 8.90 | 4.88 | — | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-24 | $193,046 | 194 | $995 | $3,098 | 3.11 | $118,373 |
| 2026-12-25 | $208,522 | 254 | $821 | $3,102 | 3.78 | $199,213 |
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,984 | 432 | $1,079 | $3,002 | 2.78 | $227,486 |
| 2026-12-28 | $416,036 | 429 | $970 | $2,850 | 2.94 | $272,618 |
| 2026-12-29 | $423,833 | 477 | $889 | $2,885 | 3.25 | $341,873 |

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
