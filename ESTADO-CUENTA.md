# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-23 15:07 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$391,353** |
| gastado hoy (hasta las 15h) | $238,904 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $581,470 |
| saldo proyectado a medianoche | $48,788 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–15:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-19 | $326,400 | 283 | **$1,153** | $4,117 | 3.57 |
| 2026-12-20 | $362,540 | 318 | **$1,140** | $3,541 | 3.11 |
| 2026-12-21 | $346,994 | 352 | **$986** | $3,965 | 4.02 |
| 2026-12-22 | $447,960 | 346 | **$1,295** | $3,779 | 2.92 |
| 2026-12-23 **HOY** | $238,904 | 216 | **$1,106** | $3,733 | 3.37 |

🟢 **Hoy va mejor que ayer a la misma hora** ($1,106 vs $1,295).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,106  =  $ 3,733  ÷  3.37
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,733 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.37 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $68,272 | — | 35 | $1,951 | 2.04 |
| CAPI Nativo · Q58 MAX | $0 | $24,637 | — | 9 | $2,737 | 2.56 |
| Domiciliarios VIDEO Q58 - | $40,500 | $24,255 | 60% | 18 | $1,348 | 2.53 |
| Domiciliarios VIDEO INTER - API | $35,000 | $20,583 | 59% | 14 | $1,470 | 2.33 |
| Motorizados - INTER | $35,000 | $20,227 | 58% | 33 | $613 | 6.01 |
| Motorizados - Q58 | $34,500 | $18,384 | 53% | 29 | $634 | 4.59 |
| Domiciliarios - Expancion - INTER | $28,000 | $13,685 | 49% | 15 | $912 | 2.72 |
| Domiciliarios VIDEO - API | $21,000 | $10,513 | 50% | 13 | $809 | 6.29 |
| Domiciliarios INTER - API | $18,000 | $7,801 | 43% | 12 | $650 | 3.33 |
| Domiciliarios Q58 - | $10,500 | $6,725 | 64% | 9 | $747 | 4.91 |
| TEST Creativos - API | $7,000 | $5,252 | 75% | 8 | $656 | 5.47 |
| Domiciliarios - API | $10,000 | $4,547 | 45% | 5 | $909 | 6.16 |
| CAPI Nativo · Impermeables | $0 | $4,011 | — | 2 | $2,006 | 4.36 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $3,057 | 56% | 6 | $510 | 7.19 |
| Domiciliarios - Expancion - Q58 | $6,500 | $2,938 | 45% | 6 | $490 | 7.47 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $2,034 | 37% | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $1,983 | 40% | 2 | $992 | 6.62 |
| RADIO - Moteros | $0 | $0 | — | 0 | — | 0.00 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $0 | $0 | — | 0 | — | 0.00 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $0 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $238,904 | 216 | **$1,106** | $2,402 | **46%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$20,332**/pedido |
| utilidad estimada de lo que va del día | **$107,831** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | 12-23 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,017 | $1,584 | $2,650 | $2,377 | $2,723 | $1,951 | 🟢 |
| CAPI Nativo · Q58 MAX | $2,414 | $5,741 | $4,718 | $3,401 | $4,663 | $2,737 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,022 | $1,341 | $1,506 | $1,091 | $1,172 | $1,348 | 🔴 |
| Domiciliarios VIDEO INTER - API | $1,267 | $1,131 | $926 | $802 | $936 | $1,470 | 🔴 |
| Motorizados - INTER | $984 | $928 | $790 | $686 | $793 | $613 | 🟢 |
| Motorizados - Q58 | $988 | $1,075 | $1,020 | $924 | $835 | $634 | 🟢 |
| Domiciliarios - Expancion - INTER | $972 | $1,260 | $871 | $867 | $863 | $912 | 🟡 |
| Domiciliarios VIDEO - API | $1,348 | $871 | $840 | $888 | $891 | $809 | 🟢 |
| Domiciliarios INTER - API | $624 | $662 | $444 | $559 | $426 | $650 | 🔴 |
| Domiciliarios Q58 - | $1,036 | $1,642 | $1,343 | $1,683 | $1,269 | $747 | 🟢 |
| TEST Creativos - API | $1,408 | $1,399 | $1,266 | $1,559 | $1,369 | $656 | 🟢 |
| Domiciliarios - API | $1,028 | $727 | $852 | $671 | $798 | $909 | 🟡 |
| CAPI Nativo · Impermeables | $2,736 | — | $1,424 | $2,534 | $1,972 | $2,006 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,226 | $2,092 | $931 | $968 | $1,372 | $510 | 🟢 |
| Domiciliarios - Expancion - Q58 | $652 | $461 | $492 | $363 | $367 | $490 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $2,474 | $724 | $697 | $1,171 | $814 | — | 🟢 |
| Motorizados - API | $506 | $756 | $460 | $638 | $830 | $992 | 🔴 |
| RADIO - Fincas | $4,514 | $860 | $2,098 | $1,086 | $2,021 | — | 🔴 |
| RADIO - Seguridad / Negocios | $1,690 | $1,534 | $1,231 | $1,246 | $1,907 | — | 🔴 |
| RADIO - Moteros | $1,645 | $1,568 | $1,766 | $1,892 | $1,610 | — | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,498 | $2,282 | $1,939 | $2,241 | $1,554 | — | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $4,931 | — | $6,315 | $5,414 | $3,120 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | 12-23 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.90 | 2.80 | 1.64 | 1.61 | 1.50 | 2.04 | 🟢 |
| CAPI Nativo · Q58 MAX | 4.49 | 1.54 | 1.95 | 2.62 | 1.79 | 2.56 | 🟢 |
| Domiciliarios VIDEO Q58 - | 4.50 | 2.94 | 2.36 | 3.65 | 2.88 | 2.53 | 🟡 |
| Domiciliarios VIDEO INTER - API | 3.40 | 3.71 | 4.46 | 5.40 | 4.02 | 2.33 | 🔴 |
| Motorizados - INTER | 4.94 | 4.55 | 4.56 | 6.02 | 4.88 | 6.01 | 🟢 |
| Motorizados - Q58 | 3.98 | 3.18 | 2.99 | 3.85 | 3.67 | 4.59 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.91 | 1.98 | 2.62 | 2.87 | 2.84 | 2.72 | 🟡 |
| Domiciliarios VIDEO - API | 3.55 | 5.48 | 5.51 | 5.84 | 5.38 | 6.29 | 🟢 |
| Domiciliarios INTER - API | 5.29 | 4.41 | 6.11 | 5.01 | 6.15 | 3.33 | 🔴 |
| Domiciliarios Q58 - | 6.09 | 3.03 | 3.47 | 3.24 | 3.00 | 4.91 | 🟢 |
| TEST Creativos - API | 4.16 | 3.75 | 3.93 | 4.03 | 3.07 | 5.47 | 🟢 |
| Domiciliarios - API | 5.18 | 7.76 | 7.11 | 8.36 | 7.12 | 6.16 | 🟡 |
| CAPI Nativo · Impermeables | 3.22 | — | 6.64 | 3.88 | 5.52 | 4.36 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.14 | 1.78 | 4.46 | 4.31 | 2.55 | 7.19 | 🟢 |
| Domiciliarios - Expancion - Q58 | 6.73 | 7.39 | 6.61 | 9.52 | 10.33 | 7.47 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 1.83 | 3.66 | 5.12 | 3.14 | 4.25 | — | 🟢 |
| Motorizados - API | 12.38 | 8.08 | 13.89 | 10.84 | 7.62 | 6.62 | 🟡 |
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
| 2026-12-22 | $757,380 | 639 | $1,185 | $3,717 | 3.14 | $268,377 |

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
