# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-23 16:08 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$375,063** |
| gastado hoy (hasta las 16h) | $255,241 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $565,049 |
| saldo proyectado a medianoche | $65,255 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–16:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-19 | $348,348 | 300 | **$1,161** | $4,096 | 3.53 |
| 2026-12-20 | $397,267 | 351 | **$1,132** | $3,531 | 3.12 |
| 2026-12-21 | $380,812 | 376 | **$1,013** | $4,002 | 3.95 |
| 2026-12-22 | $476,324 | 371 | **$1,284** | $3,793 | 2.95 |
| 2026-12-23 **HOY** | $255,241 | 235 | **$1,086** | $3,729 | 3.43 |

🟢 **Hoy va mejor que ayer a la misma hora** ($1,086 vs $1,284).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,086  =  $ 3,729  ÷  3.43
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,729 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.43 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $72,602 | — | 38 | $1,911 | 2.09 |
| CAPI Nativo · Q58 MAX | $0 | $26,198 | — | 9 | $2,911 | 2.39 |
| Domiciliarios VIDEO Q58 - | $40,500 | $25,892 | 64% | 18 | $1,438 | 2.38 |
| Domiciliarios VIDEO INTER - API | $35,000 | $21,988 | 63% | 17 | $1,293 | 2.64 |
| Motorizados - INTER | $35,000 | $21,747 | 62% | 36 | $604 | 6.07 |
| Motorizados - Q58 | $34,500 | $19,911 | 58% | 31 | $642 | 4.57 |
| Domiciliarios - Expancion - INTER | $28,000 | $14,620 | 52% | 17 | $860 | 2.87 |
| Domiciliarios VIDEO - API | $21,000 | $11,305 | 54% | 14 | $808 | 6.30 |
| Domiciliarios INTER - API | $18,000 | $8,647 | 48% | 13 | $665 | 3.31 |
| Domiciliarios Q58 - | $10,500 | $7,096 | 68% | 10 | $710 | 5.14 |
| TEST Creativos - API | $7,000 | $5,494 | 78% | 8 | $687 | 5.19 |
| Domiciliarios - API | $10,000 | $4,905 | 49% | 7 | $701 | 7.91 |
| CAPI Nativo · Impermeables | $0 | $4,137 | — | 2 | $2,068 | 4.10 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $3,341 | 61% | 6 | $557 | 6.83 |
| Domiciliarios - Expancion - Q58 | $6,500 | $3,107 | 48% | 6 | $518 | 6.94 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $2,180 | 40% | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $2,071 | 41% | 2 | $1,036 | 6.19 |
| RADIO - Seguridad / Negocios | $0 | $0 | — | 0 | — | 0.00 |
| RADIO - Moteros | $0 | $0 | — | 0 | — | 0.00 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $0 | $0 | — | 0 | — | 0.00 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $0 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $255,241 | 234 | **$1,091** | $2,402 | **45%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$20,051**/pedido |
| utilidad estimada de lo que va del día | **$120,388** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | 12-23 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,017 | $1,584 | $2,650 | $2,377 | $2,725 | $1,911 | 🟢 |
| CAPI Nativo · Q58 MAX | $2,414 | $5,741 | $4,718 | $3,401 | $4,663 | $2,911 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,022 | $1,341 | $1,506 | $1,091 | $1,172 | $1,438 | 🔴 |
| Domiciliarios VIDEO INTER - API | $1,267 | $1,131 | $926 | $802 | $936 | $1,293 | 🔴 |
| Motorizados - INTER | $984 | $928 | $790 | $686 | $793 | $604 | 🟢 |
| Motorizados - Q58 | $988 | $1,075 | $1,020 | $924 | $835 | $642 | 🟢 |
| Domiciliarios - Expancion - INTER | $972 | $1,260 | $871 | $867 | $863 | $860 | 🟡 |
| Domiciliarios VIDEO - API | $1,348 | $871 | $840 | $888 | $891 | $808 | 🟢 |
| Domiciliarios INTER - API | $624 | $662 | $444 | $559 | $426 | $665 | 🔴 |
| Domiciliarios Q58 - | $1,036 | $1,642 | $1,343 | $1,683 | $1,269 | $710 | 🟢 |
| TEST Creativos - API | $1,408 | $1,399 | $1,266 | $1,559 | $1,369 | $687 | 🟢 |
| Domiciliarios - API | $1,028 | $727 | $852 | $671 | $798 | $701 | 🟢 |
| CAPI Nativo · Impermeables | $2,736 | — | $1,424 | $2,534 | $1,972 | $2,068 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,226 | $2,092 | $931 | $968 | $1,372 | $557 | 🟢 |
| Domiciliarios - Expancion - Q58 | $652 | $461 | $492 | $363 | $367 | $518 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $2,474 | $724 | $697 | $1,171 | $815 | — | 🟢 |
| Motorizados - API | $506 | $756 | $460 | $638 | $830 | $1,036 | 🔴 |
| RADIO - Fincas | $4,514 | $860 | $2,098 | $1,086 | $2,021 | — | 🔴 |
| RADIO - Seguridad / Negocios | $1,690 | $1,534 | $1,231 | $1,246 | $1,907 | — | 🔴 |
| RADIO - Moteros | $1,645 | $1,568 | $1,766 | $1,892 | $1,611 | — | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,498 | $2,282 | $1,939 | $2,241 | $1,554 | — | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $4,931 | — | $6,315 | $5,414 | $3,122 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | 12-23 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.90 | 2.80 | 1.64 | 1.61 | 1.50 | 2.09 | 🟢 |
| CAPI Nativo · Q58 MAX | 4.49 | 1.54 | 1.95 | 2.62 | 1.79 | 2.39 | 🟢 |
| Domiciliarios VIDEO Q58 - | 4.50 | 2.94 | 2.36 | 3.65 | 2.88 | 2.38 | 🔴 |
| Domiciliarios VIDEO INTER - API | 3.40 | 3.71 | 4.46 | 5.40 | 4.02 | 2.64 | 🔴 |
| Motorizados - INTER | 4.94 | 4.55 | 4.56 | 6.02 | 4.88 | 6.07 | 🟢 |
| Motorizados - Q58 | 3.98 | 3.18 | 2.99 | 3.85 | 3.67 | 4.57 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.91 | 1.98 | 2.62 | 2.87 | 2.84 | 2.87 | 🟡 |
| Domiciliarios VIDEO - API | 3.55 | 5.48 | 5.51 | 5.84 | 5.38 | 6.30 | 🟢 |
| Domiciliarios INTER - API | 5.29 | 4.41 | 6.11 | 5.01 | 6.15 | 3.31 | 🔴 |
| Domiciliarios Q58 - | 6.09 | 3.03 | 3.47 | 3.24 | 3.00 | 5.14 | 🟢 |
| TEST Creativos - API | 4.16 | 3.75 | 3.93 | 4.03 | 3.07 | 5.19 | 🟢 |
| Domiciliarios - API | 5.18 | 7.76 | 7.11 | 8.36 | 7.12 | 7.91 | 🟢 |
| CAPI Nativo · Impermeables | 3.22 | — | 6.64 | 3.88 | 5.52 | 4.10 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.14 | 1.78 | 4.46 | 4.31 | 2.55 | 6.83 | 🟢 |
| Domiciliarios - Expancion - Q58 | 6.73 | 7.39 | 6.61 | 9.52 | 10.33 | 6.94 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 1.83 | 3.66 | 5.12 | 3.14 | 4.25 | — | 🟢 |
| Motorizados - API | 12.38 | 8.08 | 13.89 | 10.84 | 7.62 | 6.19 | 🔴 |
| RADIO - Fincas | 1.21 | 5.22 | 2.46 | 3.66 | 2.30 | — | 🔴 |
| RADIO - Seguridad / Negocios | 2.21 | 2.03 | 2.02 | 2.24 | 1.59 | — | 🔴 |
| RADIO - Moteros | 2.88 | 2.62 | 1.88 | 1.94 | 2.35 | — | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.75 | 1.54 | 1.80 | 1.61 | 2.24 | — | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.02 | — | 1.18 | 1.19 | 2.92 | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-17 | $689,481 | 605 | $1,140 | $3,855 | 3.38 | $281,698 |
| 2026-12-18 | $596,216 | 493 | $1,209 | $4,469 | 3.70 | $195,174 |
| 2026-12-19 | $521,903 | 449 | $1,162 | $3,849 | 3.31 | $198,856 |
| 2026-12-20 | $625,815 | 596 | $1,050 | $3,483 | 3.32 | $330,916 |
| 2026-12-21 | $757,412 | 666 | $1,137 | $3,802 | 3.34 | $311,687 |
| 2026-12-22 | $757,542 | 639 | $1,186 | $3,717 | 3.14 | $268,215 |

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
