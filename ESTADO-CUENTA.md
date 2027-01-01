# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-31 20:44 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$311,347** |
| gastado hoy (hasta las 20h) | $268,996 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $321,192 |
| saldo proyectado a medianoche | $259,150 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–20:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-27 | $436,868 | 388 | **$1,126** | $3,057 | 2.71 |
| 2026-12-28 | $360,015 | 346 | **$1,041** | $2,850 | 2.74 |
| 2026-12-29 | $369,782 | 401 | **$922** | $2,981 | 3.23 |
| 2026-12-30 | $288,789 | 361 | **$800** | $2,851 | 3.56 |
| 2026-12-31 **HOY** | $268,996 | 275 | **$978** | $2,239 | 2.29 |

🟠 Hoy va 22% más caro que ayer a la misma hora ($978 vs $800).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   978  =  $ 2,239  ÷  2.29
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $2,239 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 2.29 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $67,172 | — | 33 | $2,036 | 1.01 |
| Domiciliarios VIDEO Q58 - | $40,500 | $26,738 | 66% | 29 | $922 | 1.99 |
| Motorizados - INTER | $35,000 | $25,466 | 73% | 34 | $749 | 3.54 |
| Domiciliarios VIDEO INTER - API | $35,000 | $23,864 | 68% | 26 | $918 | 3.21 |
| Motorizados - Q58 | $34,500 | $23,482 | 68% | 26 | $903 | 1.93 |
| Domiciliarios - Expancion - INTER | $28,000 | $20,951 | 75% | 31 | $676 | 2.16 |
| CAPI Nativo · Q58 MAX | $0 | $19,446 | — | 5 | $3,889 | 1.11 |
| Domiciliarios VIDEO - API | $21,000 | $15,676 | 75% | 23 | $682 | 5.40 |
| Domiciliarios INTER - API | $18,000 | $10,431 | 58% | 21 | $497 | 3.32 |
| Domiciliarios - API | $10,000 | $6,518 | 65% | 11 | $593 | 5.36 |
| Domiciliarios Q58 - | $10,500 | $6,381 | 61% | 3 | $2,127 | 1.02 |
| TEST Creativos - API | $7,000 | $4,248 | 61% | 5 | $850 | 3.62 |
| Domiciliarios - Expancion - Q58 | $6,500 | $4,240 | 65% | 15 | $283 | 7.99 |
| CAPI Nativo · Impermeables | $0 | $3,847 | — | 1 | $3,847 | 2.33 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $3,844 | 70% | 1 | $3,844 | 0.73 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $3,644 | 66% | 4 | $911 | 2.95 |
| Motorizados - API | $5,000 | $3,048 | 61% | 7 | $435 | 8.46 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $268,996 | 275 | **$978** | $2,402 | **41%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$17,981**/pedido |
| utilidad estimada de lo que va del día | **$172,449** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,808 | $2,652 | $2,039 | $1,473 | $1,732 | $2,036 | 🔴 |
| Domiciliarios VIDEO Q58 - | $815 | $853 | $697 | $735 | $637 | $922 | 🔴 |
| Motorizados - INTER | $752 | $897 | $723 | $654 | $589 | $749 | 🔴 |
| Domiciliarios VIDEO INTER - API | $827 | $874 | $765 | $951 | $699 | $918 | 🔴 |
| Motorizados - Q58 | $924 | $972 | $985 | $1,009 | $633 | $903 | 🔴 |
| Domiciliarios - Expancion - INTER | $951 | $878 | $503 | $663 | $719 | $676 | 🟢 |
| CAPI Nativo · Q58 MAX | $2,222 | $4,372 | $12,877 | $3,951 | $3,865 | $3,889 | 🟡 |
| Domiciliarios VIDEO - API | $673 | $548 | $571 | $811 | $648 | $682 | 🟡 |
| Domiciliarios INTER - API | $405 | $740 | $578 | $408 | $479 | $497 | 🟡 |
| Domiciliarios - API | $923 | $616 | $560 | $572 | $392 | $593 | 🔴 |
| Domiciliarios Q58 - | $1,071 | $1,863 | $1,020 | $1,596 | $772 | $2,127 | 🔴 |
| TEST Creativos - API | $802 | $3,139 | $1,423 | $1,253 | $1,565 | $850 | 🟢 |
| Domiciliarios - Expancion - Q58 | $418 | $612 | $371 | $374 | $223 | $283 | 🔴 |
| CAPI Nativo · Impermeables | — | $1,471 | $4,811 | $1,839 | — | $3,847 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,407 | $1,488 | $2,262 | $3,128 | $1,641 | $3,844 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $708 | $1,794 | $622 | $672 | $962 | $911 | 🟢 |
| Motorizados - API | $987 | $471 | $649 | $890 | $697 | $435 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.20 | 1.40 | 1.51 | 2.76 | 2.04 | 1.01 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.62 | 2.85 | 3.37 | 2.98 | 3.42 | 1.99 | 🔴 |
| Motorizados - INTER | 3.96 | 3.38 | 3.93 | 4.22 | 4.64 | 3.54 | 🔴 |
| Domiciliarios VIDEO INTER - API | 3.94 | 3.64 | 4.32 | 3.43 | 4.74 | 3.21 | 🔴 |
| Motorizados - Q58 | 2.38 | 2.27 | 2.05 | 2.11 | 3.28 | 1.93 | 🔴 |
| Domiciliarios - Expancion - INTER | 2.11 | 1.91 | 3.21 | 2.65 | 2.52 | 2.16 | 🟡 |
| CAPI Nativo · Q58 MAX | 5.01 | 1.77 | 0.55 | 2.18 | 1.81 | 1.11 | 🔴 |
| Domiciliarios VIDEO - API | 7.57 | 8.13 | 8.55 | 4.81 | 5.17 | 5.40 | 🟡 |
| Domiciliarios INTER - API | 5.14 | 2.73 | 2.98 | 4.00 | 3.45 | 3.32 | 🟡 |
| Domiciliarios - API | 6.61 | 8.00 | 8.09 | 7.22 | 10.18 | 5.36 | 🔴 |
| Domiciliarios Q58 - | 2.93 | 1.54 | 3.11 | 1.66 | 3.63 | 1.02 | 🔴 |
| TEST Creativos - API | 5.48 | 1.67 | 2.79 | 2.83 | 2.15 | 3.62 | 🟢 |
| Domiciliarios - Expancion - Q58 | 6.25 | 4.03 | 6.27 | 5.21 | 9.29 | 7.99 | 🟡 |
| CAPI Nativo · Impermeables | — | 7.13 | 1.63 | 4.41 | — | 2.33 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.63 | 1.93 | 1.39 | 1.10 | 1.67 | 0.73 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.82 | 1.96 | 5.36 | 5.04 | 3.04 | 2.95 | 🟡 |
| Motorizados - API | 6.05 | 11.87 | 8.89 | 4.85 | 6.52 | 8.46 | 🟢 |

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
| 2026-12-30 | $335,574 | 441 | $761 | $2,756 | 3.62 | $372,343 |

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
