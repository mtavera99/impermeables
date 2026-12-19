# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-18 21:41 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$547,359** |
| gastado hoy (hasta las 21h) | $522,766 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $573,662 |
| saldo proyectado a medianoche | $496,464 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–21:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-14 | $679,275 | 477 | **$1,424** | $4,348 | 3.05 |
| 2026-12-15 | $594,394 | 525 | **$1,132** | $4,303 | 3.80 |
| 2026-12-16 | $615,476 | 501 | **$1,228** | $3,800 | 3.09 |
| 2026-12-17 | $596,897 | 527 | **$1,133** | $3,767 | 3.33 |
| 2026-12-18 **HOY** | $522,766 | 429 | **$1,219** | $4,530 | 3.72 |

🟠 Hoy va 8% más caro que ayer a la misma hora ($1,219 vs $1,133).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,219  =  $ 4,530  ÷  3.72
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,530 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 3.72 | 5,33 | 🟠 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $78,059 | — | 39 | $2,002 | 2.87 |
| RADIO - Seguridad / Negocios | $68,000 | $58,468 | 86% | 37 | $1,580 | 2.44 |
| Domiciliarios VIDEO Q58 - | $58,000 | $51,180 | 88% | 53 | $966 | 4.82 |
| Domiciliarios VIDEO INTER - API | $50,000 | $42,729 | 85% | 37 | $1,155 | 3.74 |
| Motorizados - Q58 | $49,000 | $40,764 | 83% | 41 | $994 | 4.02 |
| Motorizados - INTER | $50,000 | $40,318 | 81% | 36 | $1,120 | 4.34 |
| Domiciliarios - Expancion - INTER | $40,000 | $30,630 | 77% | 30 | $1,021 | 2.85 |
| Domiciliarios VIDEO - API | $34,000 | $30,607 | 90% | 24 | $1,275 | 3.84 |
| Domiciliarios INTER - API | $37,000 | $29,647 | 80% | 46 | $644 | 5.29 |
| CAPI Nativo · Q58 MAX | $0 | $17,114 | — | 8 | $2,139 | 5.18 |
| Domiciliarios - API | $18,000 | $16,543 | 92% | 17 | $973 | 5.50 |
| RADIO - Moteros | $18,000 | $16,220 | 90% | 9 | $1,802 | 2.69 |
| Domiciliarios Q58 - | $12,000 | $10,310 | 86% | 10 | $1,031 | 6.04 |
| Domiciliarios - Expancion - Q58 | $12,000 | $9,901 | 83% | 15 | $660 | 6.46 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $8,371 | 84% | 5 | $1,674 | 2.35 |
| TEST Creativos - API | $12,000 | $8,251 | 69% | 5 | $1,650 | 3.62 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $8,103 | 81% | 6 | $1,350 | 3.06 |
| RADIO - Fincas | $10,000 | $7,869 | 79% | 2 | $3,934 | 1.40 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $6,860 | 86% | 3 | $2,287 | 1.95 |
| Motorizados - API | $5,000 | $4,318 | 86% | 4 | $1,080 | 5.59 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $4,098 | — | 1 | $4,098 | 2.28 |
| CAPI Nativo · Impermeables | $0 | $2,406 | — | 1 | $2,406 | 3.64 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $522,766 | 429 | **$1,219** | $2,402 | **51%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$22,400**/pedido |
| utilidad estimada de lo que va del día | **$165,888** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,567 | $3,163 | $2,333 | $2,124 | $2,234 | $2,002 | 🟢 |
| RADIO - Seguridad / Negocios | $2,267 | $1,602 | $1,609 | $1,481 | $1,485 | $1,580 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,066 | $1,730 | $1,314 | $1,147 | $1,093 | $966 | 🟢 |
| Domiciliarios VIDEO INTER - API | $932 | $1,155 | $925 | $1,057 | $802 | $1,155 | 🔴 |
| Motorizados - Q58 | $1,087 | $997 | $1,142 | $1,116 | $984 | $994 | 🟡 |
| Motorizados - INTER | $740 | $941 | $914 | $791 | $915 | $1,120 | 🔴 |
| Domiciliarios - Expancion - INTER | $816 | $1,114 | $843 | $891 | $819 | $1,021 | 🔴 |
| Domiciliarios VIDEO - API | $694 | $837 | $936 | $943 | $1,307 | $1,275 | 🟡 |
| Domiciliarios INTER - API | $741 | $998 | $699 | $676 | $573 | $644 | 🟡 |
| CAPI Nativo · Q58 MAX | $787 | $1,588 | $1,327 | $1,277 | $1,710 | $2,139 | 🔴 |
| Domiciliarios - API | $1,021 | $1,507 | $448 | $1,104 | $1,836 | $973 | 🟢 |
| RADIO - Moteros | $1,537 | $1,812 | $2,461 | $1,344 | $1,145 | $1,802 | 🔴 |
| Domiciliarios Q58 - | $1,942 | $1,972 | $1,062 | $1,357 | $1,808 | $1,031 | 🟢 |
| Domiciliarios - Expancion - Q58 | $569 | $613 | $475 | $383 | $542 | $660 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,025 | $1,201 | $940 | $1,065 | $1,178 | $1,674 | 🔴 |
| TEST Creativos - API | $3,738 | $1,253 | $794 | $2,282 | $936 | $1,650 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $3,428 | $1,847 | $3,698 | $3,217 | $2,579 | $1,350 | 🟢 |
| RADIO - Fincas | $2,132 | $1,073 | $1,103 | $1,935 | $1,459 | $3,934 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $709 | $635 | $787 | $996 | $743 | $2,287 | 🔴 |
| Motorizados - API | $678 | $834 | $587 | $586 | $669 | $1,080 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,310 | $4,017 | $3,498 | $3,073 | $3,712 | $4,098 | 🟡 |
| CAPI Nativo · Impermeables | $3,554 | — | $3,272 | $1,140 | $1,614 | $2,406 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 3.32 | 1.60 | 3.34 | 1.97 | 1.94 | 2.87 | 🟢 |
| RADIO - Seguridad / Negocios | 1.56 | 2.70 | 2.14 | 1.94 | 2.08 | 2.44 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.19 | 2.12 | 3.02 | 3.44 | 3.60 | 4.82 | 🟢 |
| Domiciliarios VIDEO INTER - API | 4.27 | 3.68 | 4.91 | 4.05 | 5.61 | 3.74 | 🔴 |
| Motorizados - Q58 | 2.34 | 3.51 | 2.58 | 2.74 | 3.19 | 4.02 | 🟢 |
| Motorizados - INTER | 5.42 | 4.91 | 4.93 | 5.71 | 4.76 | 4.34 | 🟡 |
| Domiciliarios - Expancion - INTER | 2.86 | 2.75 | 3.05 | 2.53 | 3.07 | 2.85 | 🟡 |
| Domiciliarios VIDEO - API | 5.65 | 5.56 | 5.09 | 4.05 | 3.03 | 3.84 | 🟢 |
| Domiciliarios INTER - API | 3.63 | 3.08 | 4.93 | 4.36 | 4.75 | 5.29 | 🟢 |
| CAPI Nativo · Q58 MAX | 7.81 | 3.40 | 6.67 | 4.87 | 4.93 | 5.18 | 🟢 |
| Domiciliarios - API | 5.20 | 3.70 | 13.18 | 4.86 | 2.72 | 5.50 | 🟢 |
| RADIO - Moteros | 2.88 | 2.92 | 2.06 | 3.02 | 3.80 | 2.69 | 🔴 |
| Domiciliarios Q58 - | 2.47 | 3.26 | 4.58 | 3.76 | 2.89 | 6.04 | 🟢 |
| Domiciliarios - Expancion - Q58 | 4.83 | 4.70 | 8.23 | 8.71 | 5.54 | 6.46 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.28 | 3.27 | 3.42 | 2.75 | 2.79 | 2.35 | 🔴 |
| TEST Creativos - API | 0.92 | 3.95 | 8.08 | 2.46 | 6.87 | 3.62 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.05 | 2.19 | 1.00 | 1.27 | 1.44 | 3.06 | 🟢 |
| RADIO - Fincas | 2.24 | 4.99 | 4.95 | 2.60 | 3.58 | 1.40 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.66 | 7.66 | 4.22 | 4.74 | 6.22 | 1.95 | 🔴 |
| Motorizados - API | 8.85 | 7.11 | 11.76 | 10.90 | 8.33 | 5.59 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 3.77 | 1.66 | 2.92 | 1.96 | 2.29 | 2.28 | 🟡 |
| CAPI Nativo · Impermeables | 1.48 | — | 3.32 | 7.25 | 6.05 | 3.64 | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-12 | $639,342 | 610 | $1,048 | $4,020 | 3.84 | $339,863 |
| 2026-12-13 | $741,909 | 717 | $1,035 | $3,554 | 3.43 | $409,058 |
| 2026-12-14 | $739,873 | 554 | $1,336 | $4,385 | 3.28 | $149,438 |
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,577 | 4.01 | $298,748 |
| 2026-12-16 | $734,505 | 599 | $1,226 | $3,855 | 3.14 | $227,042 |
| 2026-12-17 | $689,390 | 605 | $1,139 | $3,854 | 3.38 | $281,789 |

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
