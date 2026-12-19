# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-18 19:40 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$626,907** |
| gastado hoy (hasta las 19h) | $441,106 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $569,547 |
| saldo proyectado a medianoche | $498,466 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–19:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-14 | $611,362 | 425 | **$1,438** | $4,344 | 3.02 |
| 2026-12-15 | $519,127 | 450 | **$1,154** | $4,374 | 3.79 |
| 2026-12-16 | $560,260 | 448 | **$1,251** | $3,866 | 3.09 |
| 2026-12-17 | $526,952 | 455 | **$1,158** | $3,765 | 3.25 |
| 2026-12-18 **HOY** | $442,530 | 370 | **$1,196** | $4,588 | 3.84 |

🟠 Hoy va 3% más caro que ayer a la misma hora ($1,196 vs $1,158).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,196  =  $ 4,588  ÷  3.84
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,588 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 3.84 | 5,33 | 🟠 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $67,705 | — | 37 | $1,830 | 3.07 |
| RADIO - Seguridad / Negocios | $68,000 | $50,095 | 74% | 33 | $1,518 | 2.60 |
| Domiciliarios VIDEO Q58 - | $58,000 | $44,508 | 77% | 45 | $989 | 4.77 |
| Motorizados - INTER | $50,000 | $36,746 | 73% | 32 | $1,148 | 4.24 |
| Domiciliarios VIDEO INTER - API | $50,000 | $35,954 | 72% | 34 | $1,057 | 4.14 |
| Motorizados - Q58 | $49,000 | $33,485 | 68% | 34 | $985 | 4.03 |
| Domiciliarios - Expancion - INTER | $40,000 | $25,449 | 64% | 25 | $1,018 | 2.88 |
| Domiciliarios VIDEO - API | $34,000 | $23,911 | 70% | 21 | $1,139 | 4.48 |
| Domiciliarios INTER - API | $37,000 | $22,430 | 61% | 36 | $623 | 5.52 |
| CAPI Nativo · Q58 MAX | $0 | $15,612 | — | 7 | $2,230 | 5.10 |
| RADIO - Moteros | $18,000 | $14,016 | 78% | 9 | $1,557 | 3.12 |
| Domiciliarios - API | $18,000 | $13,689 | 76% | 17 | $805 | 6.66 |
| Domiciliarios Q58 - | $12,000 | $8,928 | 74% | 10 | $893 | 6.82 |
| Domiciliarios - Expancion - Q58 | $12,000 | $8,392 | 70% | 9 | $932 | 4.57 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $7,038 | 70% | 5 | $1,408 | 2.98 |
| RADIO - Fincas | $10,000 | $6,771 | 68% | 2 | $3,386 | 1.66 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $6,373 | 64% | 4 | $1,593 | 2.67 |
| TEST Creativos - API | $12,000 | $5,957 | 50% | 4 | $1,489 | 4.15 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $5,748 | 72% | 2 | $2,874 | 1.48 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $3,771 | — | 1 | $3,771 | 2.65 |
| Motorizados - API | $5,000 | $3,557 | 71% | 4 | $889 | 6.81 |
| CAPI Nativo · Impermeables | $0 | $2,214 | — | 1 | $2,214 | 3.92 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $442,349 | 372 | **$1,189** | $2,402 | **50%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$21,859**/pedido |
| utilidad estimada de lo que va del día | **$154,806** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,567 | $3,163 | $2,333 | $2,124 | $2,234 | $1,852 | 🟢 |
| RADIO - Seguridad / Negocios | $2,267 | $1,602 | $1,609 | $1,481 | $1,485 | $1,518 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,066 | $1,730 | $1,314 | $1,147 | $1,093 | $989 | 🟢 |
| Motorizados - INTER | $740 | $941 | $914 | $791 | $915 | $1,148 | 🔴 |
| Domiciliarios VIDEO INTER - API | $932 | $1,155 | $925 | $1,057 | $801 | $1,057 | 🔴 |
| Motorizados - Q58 | $1,087 | $997 | $1,142 | $1,116 | $984 | $989 | 🟡 |
| Domiciliarios - Expancion - INTER | $816 | $1,114 | $843 | $891 | $819 | $1,018 | 🔴 |
| Domiciliarios VIDEO - API | $694 | $837 | $936 | $943 | $1,307 | $1,139 | 🟢 |
| Domiciliarios INTER - API | $741 | $998 | $699 | $676 | $573 | $623 | 🟡 |
| CAPI Nativo · Q58 MAX | $787 | $1,588 | $1,327 | $1,277 | $1,710 | $2,230 | 🔴 |
| RADIO - Moteros | $1,537 | $1,812 | $2,461 | $1,344 | $1,145 | $1,557 | 🔴 |
| Domiciliarios - API | $1,021 | $1,507 | $448 | $1,104 | $1,836 | $807 | 🟢 |
| Domiciliarios Q58 - | $1,942 | $1,972 | $1,062 | $1,356 | $1,808 | $893 | 🟢 |
| Domiciliarios - Expancion - Q58 | $569 | $613 | $475 | $383 | $542 | $932 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $3,428 | $1,847 | $3,698 | $3,217 | $2,578 | $1,408 | 🟢 |
| RADIO - Fincas | $2,132 | $1,073 | $1,103 | $1,935 | $1,459 | $3,386 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,025 | $1,201 | $940 | $1,065 | $1,178 | $1,593 | 🔴 |
| TEST Creativos - API | $3,738 | $1,253 | $794 | $2,282 | $936 | $1,506 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $709 | $635 | $787 | $996 | $743 | $2,874 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,310 | $4,017 | $3,498 | $3,073 | $3,708 | $3,771 | 🟡 |
| Motorizados - API | $678 | $834 | $587 | $586 | $669 | $889 | 🔴 |
| CAPI Nativo · Impermeables | $3,554 | — | $3,272 | $1,140 | $1,614 | $2,214 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 3.32 | 1.60 | 3.34 | 1.97 | 1.94 | 3.06 | 🟢 |
| RADIO - Seguridad / Negocios | 1.56 | 2.70 | 2.14 | 1.94 | 2.08 | 2.60 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.19 | 2.12 | 3.02 | 3.44 | 3.60 | 4.77 | 🟢 |
| Motorizados - INTER | 5.42 | 4.91 | 4.93 | 5.71 | 4.77 | 4.24 | 🟡 |
| Domiciliarios VIDEO INTER - API | 4.27 | 3.68 | 4.91 | 4.05 | 5.61 | 4.14 | 🔴 |
| Motorizados - Q58 | 2.34 | 3.51 | 2.58 | 2.74 | 3.19 | 4.01 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.86 | 2.75 | 3.05 | 2.53 | 3.07 | 2.88 | 🟡 |
| Domiciliarios VIDEO - API | 5.65 | 5.56 | 5.09 | 4.05 | 3.03 | 4.48 | 🟢 |
| Domiciliarios INTER - API | 3.63 | 3.08 | 4.93 | 4.36 | 4.75 | 5.52 | 🟢 |
| CAPI Nativo · Q58 MAX | 7.81 | 3.40 | 6.67 | 4.87 | 4.93 | 5.10 | 🟡 |
| RADIO - Moteros | 2.88 | 2.92 | 2.06 | 3.02 | 3.80 | 3.12 | 🔴 |
| Domiciliarios - API | 5.20 | 3.70 | 13.18 | 4.86 | 2.72 | 6.64 | 🟢 |
| Domiciliarios Q58 - | 2.47 | 3.26 | 4.58 | 3.76 | 2.89 | 6.82 | 🟢 |
| Domiciliarios - Expancion - Q58 | 4.83 | 4.70 | 8.23 | 8.71 | 5.54 | 4.57 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.05 | 2.19 | 1.00 | 1.27 | 1.44 | 2.98 | 🟢 |
| RADIO - Fincas | 2.24 | 4.99 | 4.95 | 2.60 | 3.58 | 1.66 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.28 | 3.27 | 3.42 | 2.75 | 2.79 | 2.67 | 🟡 |
| TEST Creativos - API | 0.92 | 3.95 | 8.08 | 2.46 | 6.87 | 4.10 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.66 | 7.66 | 4.22 | 4.74 | 6.22 | 1.48 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 3.77 | 1.66 | 2.92 | 1.96 | 2.29 | 2.65 | 🟢 |
| Motorizados - API | 8.85 | 7.11 | 11.76 | 10.90 | 8.33 | 6.81 | 🔴 |
| CAPI Nativo · Impermeables | 1.48 | — | 3.32 | 7.25 | 6.05 | 3.92 | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-12 | $639,342 | 610 | $1,048 | $4,020 | 3.84 | $339,863 |
| 2026-12-13 | $741,909 | 717 | $1,035 | $3,554 | 3.43 | $409,058 |
| 2026-12-14 | $739,873 | 554 | $1,336 | $4,385 | 3.28 | $149,438 |
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,577 | 4.01 | $298,748 |
| 2026-12-16 | $734,495 | 599 | $1,226 | $3,855 | 3.14 | $227,052 |
| 2026-12-17 | $689,331 | 605 | $1,139 | $3,854 | 3.38 | $281,848 |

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
