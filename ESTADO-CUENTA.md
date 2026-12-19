# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-19 17:28 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$314,305** |
| gastado hoy (hasta las 17h) | $361,384 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $590,784 |
| saldo proyectado a medianoche | $84,906 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🟠 Recargar $23,561 para cubrir un día malo

Hoy aguanta, pero no cubre un día de sobre-entrega alta.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–17:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-15 | $419,474 | 363 | **$1,156** | $4,569 | 3.95 |
| 2026-12-16 | $468,637 | 373 | **$1,256** | $4,005 | 3.19 |
| 2026-12-17 | $406,296 | 356 | **$1,141** | $3,879 | 3.40 |
| 2026-12-18 | $382,717 | 330 | **$1,160** | $4,518 | 3.90 |
| 2026-12-19 **HOY** | $361,384 | 311 | **$1,162** | $4,204 | 3.62 |

🟠 Hoy va 0% más caro que ayer a la misma hora ($1,162 vs $1,160).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,162  =  $ 4,204  ÷  3.62
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,204 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 3.62 | 5,33 | 🟠 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $57,476 | — | 34 | $1,690 | 2.60 |
| RADIO - Seguridad / Negocios | $68,000 | $37,485 | 55% | 22 | $1,704 | 2.14 |
| Domiciliarios VIDEO Q58 - | $58,000 | $34,796 | 60% | 28 | $1,243 | 3.48 |
| Motorizados - INTER | $50,000 | $29,475 | 59% | 34 | $867 | 5.19 |
| Motorizados - Q58 | $49,000 | $26,370 | 54% | 23 | $1,147 | 3.73 |
| Domiciliarios VIDEO INTER - API | $50,000 | $25,349 | 51% | 21 | $1,207 | 3.36 |
| Domiciliarios - Expancion - INTER | $40,000 | $22,189 | 55% | 20 | $1,109 | 2.61 |
| Domiciliarios INTER - API | $26,000 | $20,892 | 80% | 32 | $653 | 4.69 |
| Domiciliarios VIDEO - API | $30,000 | $19,839 | 66% | 23 | $863 | 5.79 |
| CAPI Nativo · Q58 MAX | $0 | $13,823 | — | 3 | $4,608 | 2.05 |
| Domiciliarios - API | $14,000 | $11,650 | 83% | 19 | $613 | 9.59 |
| RADIO - Moteros | $18,000 | $11,321 | 63% | 7 | $1,617 | 2.76 |
| TEST Creativos - API | $10,000 | $8,117 | 81% | 5 | $1,623 | 3.60 |
| Domiciliarios Q58 - | $15,000 | $6,940 | 46% | 4 | $1,735 | 3.25 |
| Domiciliarios - Expancion - Q58 | $9,000 | $6,939 | 77% | 16 | $434 | 8.00 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $5,682 | 71% | 2 | $2,841 | 1.34 |
| RADIO - Fincas | $7,000 | $5,425 | 78% | 7 | $775 | 6.43 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $5,123 | 51% | 1 | $5,123 | 0.76 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $4,763 | 60% | 7 | $680 | 4.16 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $2,965 | — | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $2,423 | 48% | 3 | $808 | 7.44 |
| CAPI Nativo · Impermeables | $0 | $2,342 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $361,384 | 311 | **$1,162** | $2,402 | **48%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$21,360**/pedido |
| utilidad estimada de lo que va del día | **$137,850** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $3,163 | $2,333 | $2,124 | $2,234 | $2,016 | $1,690 | 🟢 |
| RADIO - Seguridad / Negocios | $1,602 | $1,609 | $1,481 | $1,486 | $1,689 | $1,704 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,730 | $1,314 | $1,147 | $1,093 | $1,021 | $1,243 | 🔴 |
| Motorizados - INTER | $941 | $914 | $791 | $915 | $984 | $867 | 🟢 |
| Motorizados - Q58 | $997 | $1,142 | $1,116 | $984 | $987 | $1,147 | 🔴 |
| Domiciliarios VIDEO INTER - API | $1,155 | $925 | $1,057 | $802 | $1,265 | $1,207 | 🟡 |
| Domiciliarios - Expancion - INTER | $1,114 | $843 | $891 | $819 | $971 | $1,109 | 🟡 |
| Domiciliarios INTER - API | $998 | $699 | $676 | $573 | $624 | $653 | 🟡 |
| Domiciliarios VIDEO - API | $837 | $936 | $943 | $1,308 | $1,340 | $863 | 🟢 |
| CAPI Nativo · Q58 MAX | $1,588 | $1,327 | $1,277 | $1,710 | $2,414 | $4,608 | 🔴 |
| Domiciliarios - API | $1,507 | $448 | $1,104 | $1,836 | $1,027 | $613 | 🟢 |
| RADIO - Moteros | $1,812 | $2,461 | $1,344 | $1,145 | $1,643 | $1,617 | 🟡 |
| TEST Creativos - API | $1,253 | $794 | $2,282 | $936 | $1,408 | $1,623 | 🔴 |
| Domiciliarios Q58 - | $1,972 | $1,062 | $1,357 | $1,808 | $1,030 | $1,735 | 🔴 |
| Domiciliarios - Expancion - Q58 | $613 | $475 | $383 | $542 | $652 | $434 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,201 | $940 | $1,065 | $1,178 | $1,223 | $2,841 | 🔴 |
| RADIO - Fincas | $1,073 | $1,103 | $1,935 | $1,459 | $4,498 | $775 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,847 | $3,698 | $3,217 | $2,581 | $1,497 | $5,123 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $635 | $787 | $996 | $743 | $2,469 | $680 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $4,017 | $3,498 | $3,073 | $3,712 | $4,913 | — | 🔴 |
| Motorizados - API | $834 | $587 | $586 | $669 | $506 | $808 | 🔴 |
| CAPI Nativo · Impermeables | — | $3,272 | $1,140 | $1,614 | $2,736 | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.60 | 3.34 | 1.97 | 1.94 | 2.90 | 2.60 | 🟡 |
| RADIO - Seguridad / Negocios | 2.70 | 2.14 | 1.94 | 2.08 | 2.21 | 2.14 | 🟡 |
| Domiciliarios VIDEO Q58 - | 2.12 | 3.02 | 3.44 | 3.60 | 4.50 | 3.48 | 🔴 |
| Motorizados - INTER | 4.91 | 4.93 | 5.71 | 4.76 | 4.94 | 5.19 | 🟢 |
| Motorizados - Q58 | 3.51 | 2.58 | 2.74 | 3.19 | 3.98 | 3.73 | 🟡 |
| Domiciliarios VIDEO INTER - API | 3.68 | 4.91 | 4.05 | 5.61 | 3.40 | 3.36 | 🟡 |
| Domiciliarios - Expancion - INTER | 2.75 | 3.05 | 2.53 | 3.07 | 2.91 | 2.61 | 🟡 |
| Domiciliarios INTER - API | 3.08 | 4.93 | 4.36 | 4.75 | 5.30 | 4.69 | 🟡 |
| Domiciliarios VIDEO - API | 5.56 | 5.09 | 4.05 | 3.03 | 3.56 | 5.79 | 🟢 |
| CAPI Nativo · Q58 MAX | 3.40 | 6.67 | 4.87 | 4.93 | 4.49 | 2.05 | 🔴 |
| Domiciliarios - API | 3.70 | 13.18 | 4.86 | 2.72 | 5.18 | 9.59 | 🟢 |
| RADIO - Moteros | 2.92 | 2.06 | 3.02 | 3.80 | 2.88 | 2.76 | 🟡 |
| TEST Creativos - API | 3.95 | 8.08 | 2.46 | 6.87 | 4.16 | 3.60 | 🟡 |
| Domiciliarios Q58 - | 3.26 | 4.58 | 3.76 | 2.89 | 6.09 | 3.25 | 🔴 |
| Domiciliarios - Expancion - Q58 | 4.70 | 8.23 | 8.71 | 5.54 | 6.74 | 8.00 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.27 | 3.42 | 2.75 | 2.79 | 3.14 | 1.34 | 🔴 |
| RADIO - Fincas | 4.99 | 4.95 | 2.60 | 3.58 | 1.21 | 6.43 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.19 | 1.00 | 1.27 | 1.44 | 2.76 | 0.76 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 7.66 | 4.22 | 4.74 | 6.22 | 1.83 | 4.16 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | 1.66 | 2.92 | 1.96 | 2.29 | 2.02 | — | 🟡 |
| Motorizados - API | 7.11 | 11.76 | 10.90 | 8.33 | 12.38 | 7.44 | 🔴 |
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
| 2026-12-18 | $595,527 | 493 | $1,208 | $4,467 | 3.70 | $195,863 |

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
