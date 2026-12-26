# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-26 08:18 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$359,422** |
| gastado hoy (hasta las 8h) | $55,823 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $213,045 |
| saldo proyectado a medianoche | $202,200 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–8:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-22 | $162,799 | 119 | **$1,368** | $3,702 | 2.71 |
| 2026-12-23 | $97,747 | 98 | **$997** | $3,672 | 3.68 |
| 2026-12-24 | $58,736 | 63 | **$932** | $3,260 | 3.50 |
| 2026-12-25 | $27,537 | 31 | **$888** | $2,034 | 2.29 |
| 2026-12-26 **HOY** | $56,603 | 58 | **$976** | $3,166 | 3.24 |

🟠 Hoy va 10% más caro que ayer a la misma hora ($976 vs $888).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   976  =  $ 3,166  ÷  3.24
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,166 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.24 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $17,511 | — | 8 | $2,189 | 1.79 |
| Domiciliarios VIDEO INTER - API | $35,000 | $5,457 | 16% | 7 | $780 | 4.36 |
| Domiciliarios VIDEO Q58 - | $40,500 | $4,670 | 12% | 5 | $934 | 2.95 |
| Motorizados - Q58 | $34,500 | $4,465 | 13% | 8 | $558 | 3.52 |
| Domiciliarios VIDEO - API | $21,000 | $4,043 | 19% | 5 | $809 | 5.79 |
| Domiciliarios - Expancion - INTER | $28,000 | $3,916 | 14% | 4 | $979 | 2.05 |
| Motorizados - INTER | $35,000 | $3,266 | 9% | 3 | $1,089 | 2.64 |
| Domiciliarios - API | $10,000 | $2,403 | 24% | 4 | $601 | 10.90 |
| Domiciliarios INTER - API | $18,000 | $2,048 | 11% | 5 | $410 | 4.94 |
| TEST Creativos - API | $7,000 | $1,763 | 25% | 2 | $882 | 3.78 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $1,744 | 32% | 1 | $1,744 | 2.10 |
| Domiciliarios Q58 - | $10,500 | $1,210 | 12% | 0 | — | 0.00 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $1,032 | 19% | 3 | $344 | 8.29 |
| Domiciliarios - Expancion - Q58 | $6,500 | $988 | 15% | 1 | $988 | 2.62 |
| CAPI Nativo · Q58 MAX | $0 | $748 | — | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $724 | 14% | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $360 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $56,348 | 56 | **$1,006** | $2,402 | **42%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$18,497**/pedido |
| utilidad estimada de lo que va del día | **$33,546** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,378 | $2,727 | $1,789 | $1,620 | $1,442 | $2,223 | 🔴 |
| Domiciliarios VIDEO INTER - API | $802 | $938 | $1,097 | $768 | $685 | $780 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,091 | $1,173 | $1,173 | $1,322 | $1,173 | $934 | 🟢 |
| Motorizados - Q58 | $924 | $835 | $774 | $654 | $1,139 | $568 | 🟢 |
| Domiciliarios VIDEO - API | $888 | $891 | $1,017 | $1,013 | $666 | $829 | 🔴 |
| Domiciliarios - Expancion - INTER | $867 | $863 | $984 | $977 | $518 | $979 | 🔴 |
| Motorizados - INTER | $686 | $793 | $739 | $474 | $687 | $1,089 | 🔴 |
| Domiciliarios - API | $671 | $799 | $1,259 | $1,467 | $907 | $614 | 🟢 |
| Domiciliarios INTER - API | $559 | $427 | $661 | $614 | $344 | $410 | 🔴 |
| TEST Creativos - API | $1,559 | $1,371 | $1,110 | $1,536 | $1,644 | $884 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $968 | $1,376 | $829 | — | $869 | $1,744 | 🔴 |
| Domiciliarios Q58 - | $1,683 | $1,269 | $1,196 | $810 | $1,760 | — | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $1,171 | $815 | $3,160 | $707 | $1,339 | $344 | 🟢 |
| Domiciliarios - Expancion - Q58 | $363 | $368 | $852 | $324 | $351 | $988 | 🔴 |
| CAPI Nativo · Q58 MAX | $3,401 | $4,675 | $3,679 | $17,546 | $2,570 | — | 🟢 |
| Motorizados - API | $638 | $831 | $1,076 | — | $2,642 | — | 🔴 |
| CAPI Nativo · Impermeables | $2,534 | $1,972 | $2,670 | — | $860 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.61 | 1.50 | 2.37 | 2.87 | 2.83 | 1.77 | 🔴 |
| Domiciliarios VIDEO INTER - API | 5.40 | 4.01 | 3.06 | 5.33 | 5.61 | 4.36 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.65 | 2.88 | 2.50 | 2.00 | 2.56 | 2.95 | 🟢 |
| Motorizados - Q58 | 3.85 | 3.67 | 3.27 | 2.80 | 1.87 | 3.47 | 🟢 |
| Domiciliarios VIDEO - API | 5.84 | 5.38 | 4.15 | 3.37 | 5.25 | 5.65 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.87 | 2.84 | 2.29 | 1.71 | 3.42 | 2.05 | 🔴 |
| Motorizados - INTER | 6.02 | 4.88 | 4.49 | 6.72 | 4.56 | 2.64 | 🔴 |
| Domiciliarios - API | 8.36 | 7.11 | 3.66 | 2.80 | 4.93 | 10.78 | 🟢 |
| Domiciliarios INTER - API | 5.01 | 6.15 | 3.11 | 2.82 | 6.81 | 4.94 | 🔴 |
| TEST Creativos - API | 4.03 | 3.07 | 3.52 | 2.02 | 2.11 | 3.75 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.31 | 2.54 | 4.71 | — | 3.09 | 2.10 | 🔴 |
| Domiciliarios Q58 - | 3.24 | 3.00 | 2.75 | 4.50 | 2.50 | — | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.14 | 4.24 | 1.03 | 4.88 | 2.63 | 8.29 | 🟢 |
| Domiciliarios - Expancion - Q58 | 9.52 | 10.32 | 3.43 | 8.76 | 8.76 | 2.62 | 🔴 |
| CAPI Nativo · Q58 MAX | 2.62 | 1.79 | 2.01 | 0.38 | 2.85 | — | 🟢 |
| Motorizados - API | 10.84 | 7.61 | 4.55 | — | 1.95 | — | 🔴 |
| CAPI Nativo · Impermeables | 3.88 | 5.52 | 3.33 | — | 14.93 | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-20 | $625,815 | 596 | $1,050 | $3,483 | 3.32 | $330,916 |
| 2026-12-21 | $757,439 | 666 | $1,137 | $3,802 | 3.34 | $311,660 |
| 2026-12-22 | $758,467 | 639 | $1,187 | $3,719 | 3.13 | $267,290 |
| 2026-12-23 | $463,695 | 404 | $1,148 | $3,412 | 2.97 | $184,828 |
| 2026-12-24 | $193,022 | 194 | $995 | $3,098 | 3.11 | $118,397 |
| 2026-12-25 | $207,699 | 254 | $818 | $3,099 | 3.79 | $200,036 |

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
