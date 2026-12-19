# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-19 16:28 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$341,379** |
| gastado hoy (hasta las 16h) | $334,844 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $606,792 |
| saldo proyectado a medianoche | $69,432 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🟠 Recargar $23,027 para cubrir un día malo

Hoy aguanta, pero no cubre un día de sobre-entrega alta.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–16:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-15 | $372,492 | 327 | **$1,139** | $4,722 | 4.14 |
| 2026-12-16 | $426,209 | 344 | **$1,239** | $4,052 | 3.27 |
| 2026-12-17 | $352,531 | 316 | **$1,116** | $3,910 | 3.51 |
| 2026-12-18 | $353,722 | 307 | **$1,152** | $4,525 | 3.93 |
| 2026-12-19 **HOY** | $334,844 | 292 | **$1,147** | $4,205 | 3.67 |

🟢 **Hoy va mejor que ayer a la misma hora** ($1,147 vs $1,152).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,147  =  $ 4,205  ÷  3.67
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,205 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 3.67 | 5,33 | 🟠 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $54,400 | — | 33 | $1,648 | 2.64 |
| RADIO - Seguridad / Negocios | $68,000 | $35,041 | 52% | 20 | $1,752 | 2.12 |
| Domiciliarios VIDEO Q58 - | $58,000 | $33,507 | 58% | 28 | $1,197 | 3.62 |
| Motorizados - INTER | $50,000 | $27,229 | 54% | 32 | $851 | 5.33 |
| Motorizados - Q58 | $49,000 | $24,790 | 51% | 19 | $1,305 | 3.27 |
| Domiciliarios VIDEO INTER - API | $50,000 | $23,576 | 47% | 20 | $1,179 | 3.41 |
| Domiciliarios - Expancion - INTER | $40,000 | $20,653 | 52% | 20 | $1,033 | 2.79 |
| Domiciliarios INTER - API | $26,000 | $18,647 | 72% | 31 | $602 | 5.01 |
| Domiciliarios VIDEO - API | $30,000 | $17,783 | 59% | 23 | $773 | 6.44 |
| CAPI Nativo · Q58 MAX | $0 | $12,857 | — | 3 | $4,286 | 2.19 |
| Domiciliarios - API | $14,000 | $10,617 | 76% | 18 | $590 | 9.95 |
| RADIO - Moteros | $18,000 | $10,528 | 58% | 5 | $2,106 | 2.12 |
| TEST Creativos - API | $10,000 | $7,065 | 71% | 5 | $1,413 | 4.07 |
| Domiciliarios - Expancion - Q58 | $9,000 | $6,097 | 68% | 14 | $436 | 7.95 |
| Domiciliarios Q58 - | $15,000 | $5,789 | 39% | 3 | $1,930 | 3.07 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $5,103 | 64% | 2 | $2,552 | 1.51 |
| RADIO - Fincas | $7,000 | $4,908 | 70% | 6 | $818 | 6.16 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $4,700 | 47% | 1 | $4,700 | 0.82 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $4,335 | 54% | 6 | $722 | 4.01 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $2,903 | — | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $2,185 | 44% | 3 | $728 | 8.13 |
| CAPI Nativo · Impermeables | $0 | $2,131 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $334,844 | 292 | **$1,147** | $2,402 | **48%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$21,080**/pedido |
| utilidad estimada de lo que va del día | **$133,890** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $3,163 | $2,333 | $2,124 | $2,234 | $2,013 | $1,648 | 🟢 |
| RADIO - Seguridad / Negocios | $1,602 | $1,609 | $1,481 | $1,486 | $1,689 | $1,752 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,730 | $1,314 | $1,147 | $1,093 | $1,021 | $1,197 | 🔴 |
| Motorizados - INTER | $941 | $914 | $791 | $915 | $984 | $851 | 🟢 |
| Motorizados - Q58 | $997 | $1,142 | $1,116 | $984 | $987 | $1,305 | 🔴 |
| Domiciliarios VIDEO INTER - API | $1,155 | $925 | $1,057 | $802 | $1,264 | $1,179 | 🟢 |
| Domiciliarios - Expancion - INTER | $1,114 | $843 | $891 | $819 | $971 | $1,033 | 🟡 |
| Domiciliarios INTER - API | $998 | $699 | $676 | $573 | $624 | $602 | 🟡 |
| Domiciliarios VIDEO - API | $837 | $936 | $943 | $1,308 | $1,340 | $773 | 🟢 |
| CAPI Nativo · Q58 MAX | $1,588 | $1,327 | $1,277 | $1,710 | $2,414 | $4,286 | 🔴 |
| Domiciliarios - API | $1,507 | $448 | $1,104 | $1,836 | $1,027 | $590 | 🟢 |
| RADIO - Moteros | $1,812 | $2,461 | $1,344 | $1,145 | $1,643 | $2,106 | 🔴 |
| TEST Creativos - API | $1,253 | $794 | $2,282 | $936 | $1,408 | $1,413 | 🟡 |
| Domiciliarios - Expancion - Q58 | $613 | $475 | $383 | $542 | $652 | $436 | 🟢 |
| Domiciliarios Q58 - | $1,972 | $1,062 | $1,357 | $1,808 | $1,030 | $1,930 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,201 | $940 | $1,065 | $1,178 | $1,223 | $2,552 | 🔴 |
| RADIO - Fincas | $1,073 | $1,103 | $1,935 | $1,459 | $4,488 | $818 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,847 | $3,698 | $3,217 | $2,581 | $1,497 | $4,700 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $635 | $787 | $996 | $743 | $2,469 | $722 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $4,017 | $3,498 | $3,073 | $3,712 | $4,913 | — | 🔴 |
| Motorizados - API | $834 | $587 | $586 | $669 | $506 | $728 | 🔴 |
| CAPI Nativo · Impermeables | — | $3,272 | $1,140 | $1,614 | $2,736 | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.60 | 3.34 | 1.97 | 1.94 | 2.90 | 2.64 | 🟡 |
| RADIO - Seguridad / Negocios | 2.70 | 2.14 | 1.94 | 2.08 | 2.21 | 2.12 | 🟡 |
| Domiciliarios VIDEO Q58 - | 2.12 | 3.02 | 3.44 | 3.60 | 4.50 | 3.62 | 🔴 |
| Motorizados - INTER | 4.91 | 4.93 | 5.71 | 4.76 | 4.94 | 5.33 | 🟢 |
| Motorizados - Q58 | 3.51 | 2.58 | 2.74 | 3.19 | 3.98 | 3.27 | 🔴 |
| Domiciliarios VIDEO INTER - API | 3.68 | 4.91 | 4.05 | 5.61 | 3.40 | 3.41 | 🟡 |
| Domiciliarios - Expancion - INTER | 2.75 | 3.05 | 2.53 | 3.07 | 2.91 | 2.79 | 🟡 |
| Domiciliarios INTER - API | 3.08 | 4.93 | 4.36 | 4.75 | 5.30 | 5.01 | 🟡 |
| Domiciliarios VIDEO - API | 5.56 | 5.09 | 4.05 | 3.03 | 3.56 | 6.44 | 🟢 |
| CAPI Nativo · Q58 MAX | 3.40 | 6.67 | 4.87 | 4.93 | 4.49 | 2.19 | 🔴 |
| Domiciliarios - API | 3.70 | 13.18 | 4.86 | 2.72 | 5.18 | 9.95 | 🟢 |
| RADIO - Moteros | 2.92 | 2.06 | 3.02 | 3.80 | 2.88 | 2.12 | 🔴 |
| TEST Creativos - API | 3.95 | 8.08 | 2.46 | 6.87 | 4.16 | 4.07 | 🟡 |
| Domiciliarios - Expancion - Q58 | 4.70 | 8.23 | 8.71 | 5.54 | 6.74 | 7.95 | 🟢 |
| Domiciliarios Q58 - | 3.26 | 4.58 | 3.76 | 2.89 | 6.09 | 3.07 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.27 | 3.42 | 2.75 | 2.79 | 3.14 | 1.51 | 🔴 |
| RADIO - Fincas | 4.99 | 4.95 | 2.60 | 3.58 | 1.22 | 6.16 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.19 | 1.00 | 1.27 | 1.44 | 2.76 | 0.82 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 7.66 | 4.22 | 4.74 | 6.22 | 1.83 | 4.01 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | 1.66 | 2.92 | 1.96 | 2.29 | 2.02 | — | 🟡 |
| Motorizados - API | 7.11 | 11.76 | 10.90 | 8.33 | 12.38 | 8.13 | 🔴 |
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
| 2026-12-18 | $595,344 | 493 | $1,208 | $4,466 | 3.70 | $196,046 |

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
