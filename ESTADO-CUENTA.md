# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-29 12:23 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$1,225,162** |
| gastado hoy (hasta las 12h) | $119,253 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $352,327 |
| saldo proyectado a medianoche | $992,088 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–12:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-25 | $86,840 | 92 | **$944** | $2,741 | 2.90 |
| 2026-12-26 | $197,330 | 191 | **$1,033** | $3,460 | 3.35 |
| 2026-12-27 | $267,425 | 218 | **$1,227** | $3,320 | 2.71 |
| 2026-12-28 | $147,910 | 141 | **$1,049** | $2,785 | 2.65 |
| 2026-12-29 **HOY** | $119,253 | 137 | **$870** | $3,648 | 4.19 |

🟢 **Hoy va mejor que ayer a la misma hora** ($870 vs $1,049).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   870  =  $ 3,648  ÷  4.19
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,648 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 4.19 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $33,141 | — | 23 | $1,441 | 3.29 |
| CAPI Nativo · Q58 MAX | $0 | $13,624 | — | 4 | $3,406 | 2.88 |
| Domiciliarios VIDEO INTER - API | $35,000 | $11,717 | 33% | 12 | $976 | 3.74 |
| Motorizados - Q58 | $34,500 | $9,850 | 29% | 13 | $758 | 3.22 |
| Domiciliarios VIDEO Q58 - | $40,500 | $9,467 | 23% | 18 | $526 | 5.00 |
| Motorizados - INTER | $35,000 | $9,059 | 26% | 17 | $533 | 5.96 |
| Domiciliarios - Expancion - INTER | $28,000 | $6,148 | 22% | 15 | $410 | 4.50 |
| Domiciliarios VIDEO - API | $21,000 | $5,478 | 26% | 6 | $913 | 4.72 |
| Domiciliarios - API | $10,000 | $4,270 | 43% | 4 | $1,068 | 4.31 |
| Domiciliarios INTER - API | $18,000 | $3,283 | 18% | 9 | $365 | 5.74 |
| CAPI Nativo · Impermeables | $0 | $2,319 | — | 2 | $1,160 | 7.58 |
| Domiciliarios Q58 - | $10,500 | $2,136 | 20% | 2 | $1,068 | 2.91 |
| Motorizados - API | $5,000 | $1,969 | 39% | 1 | $1,969 | 2.39 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $1,816 | 33% | 0 | — | 0.00 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $1,708 | 31% | 5 | $342 | 10.48 |
| TEST Creativos - API | $7,000 | $1,655 | 24% | 1 | $1,655 | 2.11 |
| Domiciliarios - Expancion - Q58 | $6,500 | $1,613 | 25% | 5 | $323 | 7.41 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $119,253 | 137 | **$870** | $2,402 | **36%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$16,001**/pedido |
| utilidad estimada de lo que va del día | **$100,667** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-24 | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,620 | $1,444 | $1,808 | $2,652 | $2,035 | $1,441 | 🟢 |
| CAPI Nativo · Q58 MAX | $17,546 | $2,574 | $2,222 | $4,372 | $12,851 | $3,406 | 🟢 |
| Domiciliarios VIDEO INTER - API | $768 | $692 | $827 | $874 | $763 | $976 | 🔴 |
| Motorizados - Q58 | $654 | $1,146 | $924 | $972 | $984 | $758 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,322 | $1,178 | $815 | $853 | $696 | $526 | 🟢 |
| Motorizados - INTER | $474 | $688 | $752 | $897 | $723 | $533 | 🟢 |
| Domiciliarios - Expancion - INTER | $977 | $520 | $951 | $878 | $502 | $410 | 🟢 |
| Domiciliarios VIDEO - API | $1,014 | $668 | $673 | $548 | $571 | $913 | 🔴 |
| Domiciliarios - API | $1,467 | $913 | $923 | $616 | $560 | $1,068 | 🔴 |
| Domiciliarios INTER - API | $615 | $345 | $405 | $740 | $578 | $365 | 🟢 |
| CAPI Nativo · Impermeables | — | $860 | — | $1,471 | $4,811 | $1,160 | 🟢 |
| Domiciliarios Q58 - | $810 | $1,765 | $1,071 | $1,863 | $1,018 | $1,068 | 🟡 |
| Motorizados - API | — | $2,646 | $987 | $471 | $645 | $1,969 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | — | $871 | $1,407 | $1,488 | $2,260 | — | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $707 | $1,343 | $708 | $1,794 | $621 | $342 | 🟢 |
| TEST Creativos - API | $1,536 | $1,644 | $802 | $3,139 | $1,422 | $1,655 | 🔴 |
| Domiciliarios - Expancion - Q58 | $324 | $352 | $418 | $612 | $370 | $323 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-24 | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.87 | 2.82 | 2.20 | 1.40 | 1.51 | 3.29 | 🟢 |
| CAPI Nativo · Q58 MAX | 0.38 | 2.85 | 5.01 | 1.77 | 0.55 | 2.88 | 🟢 |
| Domiciliarios VIDEO INTER - API | 5.33 | 5.58 | 3.94 | 3.64 | 4.33 | 3.74 | 🟡 |
| Motorizados - Q58 | 2.80 | 1.87 | 2.38 | 2.27 | 2.05 | 3.22 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.00 | 2.55 | 3.62 | 2.85 | 3.38 | 5.00 | 🟢 |
| Motorizados - INTER | 6.72 | 4.55 | 3.96 | 3.38 | 3.93 | 5.96 | 🟢 |
| Domiciliarios - Expancion - INTER | 1.71 | 3.42 | 2.11 | 1.91 | 3.21 | 4.50 | 🟢 |
| Domiciliarios VIDEO - API | 3.37 | 5.24 | 7.57 | 8.13 | 8.56 | 4.72 | 🔴 |
| Domiciliarios - API | 2.80 | 4.90 | 6.61 | 8.00 | 8.11 | 4.31 | 🔴 |
| Domiciliarios INTER - API | 2.82 | 6.79 | 5.14 | 2.73 | 2.98 | 5.74 | 🟢 |
| CAPI Nativo · Impermeables | — | 14.93 | — | 7.13 | 1.63 | 7.58 | 🟢 |
| Domiciliarios Q58 - | 4.50 | 2.49 | 2.93 | 1.54 | 3.11 | 2.91 | 🟡 |
| Motorizados - API | — | 1.94 | 6.05 | 11.87 | 8.92 | 2.39 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | — | 3.08 | 2.63 | 1.93 | 1.39 | — | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.88 | 2.62 | 4.82 | 1.96 | 5.37 | 10.48 | 🟢 |
| TEST Creativos - API | 2.02 | 2.11 | 5.48 | 1.67 | 2.79 | 2.11 | 🔴 |
| Domiciliarios - Expancion - Q58 | 8.76 | 8.72 | 6.25 | 4.03 | 6.30 | 7.41 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-23 | $463,695 | 404 | $1,148 | $3,412 | 2.97 | $184,828 |
| 2026-12-24 | $193,046 | 194 | $995 | $3,098 | 3.11 | $118,373 |
| 2026-12-25 | $208,522 | 254 | $821 | $3,102 | 3.78 | $199,213 |
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,979 | 432 | $1,079 | $3,002 | 2.78 | $227,491 |
| 2026-12-28 | $415,504 | 429 | $969 | $2,850 | 2.94 | $273,150 |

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
