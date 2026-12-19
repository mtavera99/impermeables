# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-19 18:29 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$286,599** |
| gastado hoy (hasta las 18h) | $390,245 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $571,433 |
| saldo proyectado a medianoche | $105,411 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🟠 Recargar $22,406 para cubrir un día malo

Hoy aguanta, pero no cubre un día de sobre-entrega alta.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–18:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-15 | $467,604 | 406 | **$1,152** | $4,459 | 3.87 |
| 2026-12-16 | $515,266 | 408 | **$1,263** | $3,928 | 3.11 |
| 2026-12-17 | $466,578 | 402 | **$1,161** | $3,794 | 3.27 |
| 2026-12-18 | $416,365 | 355 | **$1,173** | $4,486 | 3.83 |
| 2026-12-19 **HOY** | $390,245 | 331 | **$1,179** | $4,166 | 3.53 |

🟠 Hoy va 1% más caro que ayer a la misma hora ($1,179 vs $1,173).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,179  =  $ 4,166  ÷  3.53
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,166 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.53 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $59,573 | — | 35 | $1,702 | 2.59 |
| RADIO - Seguridad / Negocios | $68,000 | $41,138 | 60% | 26 | $1,582 | 2.25 |
| Domiciliarios VIDEO Q58 - | $58,000 | $36,959 | 64% | 31 | $1,192 | 3.63 |
| Motorizados - INTER | $50,000 | $32,528 | 65% | 35 | $929 | 4.83 |
| Motorizados - Q58 | $49,000 | $28,244 | 58% | 24 | $1,177 | 3.60 |
| Domiciliarios VIDEO INTER - API | $50,000 | $27,216 | 54% | 24 | $1,134 | 3.60 |
| Domiciliarios - Expancion - INTER | $40,000 | $24,557 | 61% | 21 | $1,169 | 2.45 |
| Domiciliarios INTER - API | $26,000 | $23,154 | 89% | 32 | $724 | 4.21 |
| Domiciliarios VIDEO - API | $30,000 | $22,314 | 74% | 26 | $858 | 5.85 |
| CAPI Nativo · Q58 MAX | $0 | $14,365 | — | 3 | $4,788 | 1.96 |
| Domiciliarios - API | $14,000 | $12,509 | 89% | 19 | $658 | 8.89 |
| RADIO - Moteros | $18,000 | $12,147 | 67% | 7 | $1,735 | 2.51 |
| TEST Creativos - API | $10,000 | $8,756 | 88% | 6 | $1,459 | 3.86 |
| Domiciliarios Q58 - | $15,000 | $7,931 | 53% | 5 | $1,586 | 3.41 |
| Domiciliarios - Expancion - Q58 | $9,000 | $7,725 | 86% | 16 | $483 | 7.11 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $6,261 | 78% | 3 | $2,087 | 1.81 |
| RADIO - Fincas | $7,000 | $5,953 | 85% | 7 | $850 | 5.87 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $5,495 | 55% | 1 | $5,495 | 0.70 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $5,084 | 64% | 7 | $726 | 3.77 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $3,147 | — | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $2,606 | 52% | 3 | $869 | 6.98 |
| CAPI Nativo · Impermeables | $0 | $2,583 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $390,245 | 331 | **$1,179** | $2,402 | **49%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$21,673**/pedido |
| utilidad estimada de lo que va del día | **$141,094** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $3,163 | $2,333 | $2,124 | $2,234 | $2,016 | $1,702 | 🟢 |
| RADIO - Seguridad / Negocios | $1,602 | $1,609 | $1,481 | $1,486 | $1,690 | $1,582 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,730 | $1,314 | $1,147 | $1,093 | $1,021 | $1,192 | 🔴 |
| Motorizados - INTER | $941 | $914 | $791 | $915 | $984 | $929 | 🟢 |
| Motorizados - Q58 | $997 | $1,142 | $1,116 | $984 | $987 | $1,177 | 🔴 |
| Domiciliarios VIDEO INTER - API | $1,155 | $925 | $1,057 | $802 | $1,265 | $1,134 | 🟢 |
| Domiciliarios - Expancion - INTER | $1,114 | $843 | $891 | $819 | $971 | $1,169 | 🔴 |
| Domiciliarios INTER - API | $998 | $699 | $676 | $573 | $624 | $724 | 🔴 |
| Domiciliarios VIDEO - API | $837 | $936 | $943 | $1,308 | $1,340 | $858 | 🟢 |
| CAPI Nativo · Q58 MAX | $1,588 | $1,327 | $1,277 | $1,710 | $2,414 | $4,788 | 🔴 |
| Domiciliarios - API | $1,507 | $448 | $1,104 | $1,836 | $1,027 | $658 | 🟢 |
| RADIO - Moteros | $1,812 | $2,461 | $1,344 | $1,145 | $1,643 | $1,735 | 🟡 |
| TEST Creativos - API | $1,253 | $794 | $2,282 | $936 | $1,408 | $1,459 | 🟡 |
| Domiciliarios Q58 - | $1,972 | $1,062 | $1,357 | $1,808 | $1,030 | $1,586 | 🔴 |
| Domiciliarios - Expancion - Q58 | $613 | $475 | $383 | $542 | $652 | $483 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,201 | $940 | $1,065 | $1,178 | $1,223 | $2,087 | 🔴 |
| RADIO - Fincas | $1,073 | $1,103 | $1,935 | $1,459 | $4,498 | $850 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,847 | $3,698 | $3,217 | $2,581 | $1,498 | $5,495 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $635 | $787 | $996 | $743 | $2,469 | $726 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $4,017 | $3,498 | $3,073 | $3,712 | $4,913 | — | 🔴 |
| Motorizados - API | $834 | $587 | $586 | $669 | $506 | $869 | 🔴 |
| CAPI Nativo · Impermeables | — | $3,272 | $1,140 | $1,614 | $2,736 | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.60 | 3.34 | 1.97 | 1.94 | 2.90 | 2.59 | 🟡 |
| RADIO - Seguridad / Negocios | 2.70 | 2.14 | 1.94 | 2.08 | 2.21 | 2.25 | 🟡 |
| Domiciliarios VIDEO Q58 - | 2.12 | 3.02 | 3.44 | 3.60 | 4.50 | 3.63 | 🔴 |
| Motorizados - INTER | 4.91 | 4.93 | 5.71 | 4.76 | 4.94 | 4.83 | 🟡 |
| Motorizados - Q58 | 3.51 | 2.58 | 2.74 | 3.19 | 3.98 | 3.60 | 🟡 |
| Domiciliarios VIDEO INTER - API | 3.68 | 4.91 | 4.05 | 5.61 | 3.40 | 3.60 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.75 | 3.05 | 2.53 | 3.07 | 2.91 | 2.45 | 🔴 |
| Domiciliarios INTER - API | 3.08 | 4.93 | 4.36 | 4.75 | 5.30 | 4.21 | 🔴 |
| Domiciliarios VIDEO - API | 5.56 | 5.09 | 4.05 | 3.03 | 3.56 | 5.85 | 🟢 |
| CAPI Nativo · Q58 MAX | 3.40 | 6.67 | 4.87 | 4.93 | 4.49 | 1.96 | 🔴 |
| Domiciliarios - API | 3.70 | 13.18 | 4.86 | 2.72 | 5.18 | 8.89 | 🟢 |
| RADIO - Moteros | 2.92 | 2.06 | 3.02 | 3.80 | 2.88 | 2.51 | 🟡 |
| TEST Creativos - API | 3.95 | 8.08 | 2.46 | 6.87 | 4.16 | 3.86 | 🟡 |
| Domiciliarios Q58 - | 3.26 | 4.58 | 3.76 | 2.89 | 6.09 | 3.41 | 🔴 |
| Domiciliarios - Expancion - Q58 | 4.70 | 8.23 | 8.71 | 5.54 | 6.74 | 7.11 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.27 | 3.42 | 2.75 | 2.79 | 3.14 | 1.81 | 🔴 |
| RADIO - Fincas | 4.99 | 4.95 | 2.60 | 3.58 | 1.21 | 5.87 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.19 | 1.00 | 1.27 | 1.44 | 2.76 | 0.70 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 7.66 | 4.22 | 4.74 | 6.22 | 1.83 | 3.77 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | 1.66 | 2.92 | 1.96 | 2.29 | 2.02 | — | 🟡 |
| Motorizados - API | 7.11 | 11.76 | 10.90 | 8.33 | 12.38 | 6.98 | 🔴 |
| CAPI Nativo · Impermeables | — | 3.32 | 7.25 | 6.05 | 3.22 | — | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-13 | $741,909 | 717 | $1,035 | $3,554 | 3.43 | $409,058 |
| 2026-12-14 | $739,873 | 554 | $1,336 | $4,385 | 3.28 | $149,438 |
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,577 | 4.01 | $298,748 |
| 2026-12-16 | $734,505 | 599 | $1,226 | $3,855 | 3.14 | $227,042 |
| 2026-12-17 | $689,481 | 605 | $1,140 | $3,855 | 3.38 | $281,698 |
| 2026-12-18 | $595,617 | 493 | $1,208 | $4,467 | 3.70 | $195,773 |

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
