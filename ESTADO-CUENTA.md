# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-18 20:40 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$586,601** |
| gastado hoy (hasta las 20h) | $484,009 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $568,830 |
| saldo proyectado a medianoche | $501,780 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–20:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-14 | $646,568 | 450 | **$1,437** | $4,353 | 3.03 |
| 2026-12-15 | $564,692 | 487 | **$1,160** | $4,341 | 3.74 |
| 2026-12-16 | $590,051 | 474 | **$1,245** | $3,847 | 3.09 |
| 2026-12-17 | $568,329 | 492 | **$1,155** | $3,771 | 3.26 |
| 2026-12-18 **HOY** | $484,009 | 404 | **$1,198** | $4,565 | 3.81 |

🟠 Hoy va 4% más caro que ayer a la misma hora ($1,198 vs $1,155).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,198  =  $ 4,565  ÷  3.81
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,565 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 3.81 | 5,33 | 🟠 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $74,282 | — | 38 | $1,955 | 2.94 |
| RADIO - Seguridad / Negocios | $68,000 | $54,710 | 80% | 34 | $1,609 | 2.43 |
| Domiciliarios VIDEO Q58 - | $58,000 | $48,136 | 83% | 52 | $926 | 5.01 |
| Domiciliarios VIDEO INTER - API | $50,000 | $38,770 | 78% | 36 | $1,077 | 4.02 |
| Motorizados - INTER | $50,000 | $38,496 | 77% | 34 | $1,132 | 4.29 |
| Motorizados - Q58 | $49,000 | $37,044 | 76% | 36 | $1,029 | 3.87 |
| Domiciliarios - Expancion - INTER | $40,000 | $27,714 | 69% | 29 | $956 | 3.06 |
| Domiciliarios VIDEO - API | $34,000 | $26,930 | 79% | 22 | $1,224 | 4.07 |
| Domiciliarios INTER - API | $37,000 | $25,808 | 70% | 43 | $600 | 5.69 |
| CAPI Nativo · Q58 MAX | $0 | $16,449 | — | 8 | $2,056 | 5.47 |
| RADIO - Moteros | $18,000 | $15,435 | 86% | 9 | $1,715 | 2.86 |
| Domiciliarios - API | $18,000 | $15,132 | 84% | 17 | $890 | 6.01 |
| Domiciliarios Q58 - | $12,000 | $9,552 | 80% | 10 | $955 | 6.33 |
| Domiciliarios - Expancion - Q58 | $12,000 | $9,176 | 76% | 11 | $834 | 5.10 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $7,673 | 77% | 6 | $1,279 | 3.25 |
| RADIO - Fincas | $10,000 | $7,441 | 74% | 2 | $3,720 | 1.52 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $7,322 | 73% | 4 | $1,830 | 2.23 |
| TEST Creativos - API | $12,000 | $7,208 | 60% | 4 | $1,802 | 3.38 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $6,377 | 80% | 3 | $2,126 | 2.06 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $4,023 | — | 1 | $4,023 | 2.36 |
| Motorizados - API | $5,000 | $3,953 | 79% | 4 | $988 | 6.12 |
| CAPI Nativo · Impermeables | $0 | $2,378 | — | 1 | $2,378 | 3.68 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $484,009 | 404 | **$1,198** | $2,402 | **50%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$22,023**/pedido |
| utilidad estimada de lo que va del día | **$164,514** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,567 | $3,163 | $2,333 | $2,124 | $2,234 | $1,955 | 🟢 |
| RADIO - Seguridad / Negocios | $2,267 | $1,602 | $1,609 | $1,481 | $1,485 | $1,609 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,066 | $1,730 | $1,314 | $1,147 | $1,093 | $926 | 🟢 |
| Domiciliarios VIDEO INTER - API | $932 | $1,155 | $925 | $1,057 | $802 | $1,077 | 🔴 |
| Motorizados - INTER | $740 | $941 | $914 | $791 | $915 | $1,132 | 🔴 |
| Motorizados - Q58 | $1,087 | $997 | $1,142 | $1,116 | $984 | $1,029 | 🟡 |
| Domiciliarios - Expancion - INTER | $816 | $1,114 | $843 | $891 | $819 | $956 | 🔴 |
| Domiciliarios VIDEO - API | $694 | $837 | $936 | $943 | $1,307 | $1,224 | 🟢 |
| Domiciliarios INTER - API | $741 | $998 | $699 | $676 | $573 | $600 | 🟡 |
| CAPI Nativo · Q58 MAX | $787 | $1,588 | $1,327 | $1,277 | $1,710 | $2,056 | 🔴 |
| RADIO - Moteros | $1,537 | $1,812 | $2,461 | $1,344 | $1,145 | $1,715 | 🔴 |
| Domiciliarios - API | $1,021 | $1,507 | $448 | $1,104 | $1,836 | $890 | 🟢 |
| Domiciliarios Q58 - | $1,942 | $1,972 | $1,062 | $1,357 | $1,808 | $955 | 🟢 |
| Domiciliarios - Expancion - Q58 | $569 | $613 | $475 | $383 | $542 | $834 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $3,428 | $1,847 | $3,698 | $3,217 | $2,578 | $1,279 | 🟢 |
| RADIO - Fincas | $2,132 | $1,073 | $1,103 | $1,935 | $1,459 | $3,720 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,025 | $1,201 | $940 | $1,065 | $1,178 | $1,830 | 🔴 |
| TEST Creativos - API | $3,738 | $1,253 | $794 | $2,282 | $936 | $1,802 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $709 | $635 | $787 | $996 | $743 | $2,126 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,310 | $4,017 | $3,498 | $3,073 | $3,712 | $4,023 | 🟡 |
| Motorizados - API | $678 | $834 | $587 | $586 | $669 | $988 | 🔴 |
| CAPI Nativo · Impermeables | $3,554 | — | $3,272 | $1,140 | $1,614 | $2,378 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 3.32 | 1.60 | 3.34 | 1.97 | 1.94 | 2.94 | 🟢 |
| RADIO - Seguridad / Negocios | 1.56 | 2.70 | 2.14 | 1.94 | 2.08 | 2.43 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.19 | 2.12 | 3.02 | 3.44 | 3.60 | 5.01 | 🟢 |
| Domiciliarios VIDEO INTER - API | 4.27 | 3.68 | 4.91 | 4.05 | 5.61 | 4.02 | 🔴 |
| Motorizados - INTER | 5.42 | 4.91 | 4.93 | 5.71 | 4.76 | 4.29 | 🟡 |
| Motorizados - Q58 | 2.34 | 3.51 | 2.58 | 2.74 | 3.19 | 3.87 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.86 | 2.75 | 3.05 | 2.53 | 3.07 | 3.06 | 🟡 |
| Domiciliarios VIDEO - API | 5.65 | 5.56 | 5.09 | 4.05 | 3.03 | 4.07 | 🟢 |
| Domiciliarios INTER - API | 3.63 | 3.08 | 4.93 | 4.36 | 4.75 | 5.69 | 🟢 |
| CAPI Nativo · Q58 MAX | 7.81 | 3.40 | 6.67 | 4.87 | 4.93 | 5.47 | 🟢 |
| RADIO - Moteros | 2.88 | 2.92 | 2.06 | 3.02 | 3.80 | 2.86 | 🔴 |
| Domiciliarios - API | 5.20 | 3.70 | 13.18 | 4.86 | 2.72 | 6.01 | 🟢 |
| Domiciliarios Q58 - | 2.47 | 3.26 | 4.58 | 3.76 | 2.89 | 6.33 | 🟢 |
| Domiciliarios - Expancion - Q58 | 4.83 | 4.70 | 8.23 | 8.71 | 5.54 | 5.10 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.05 | 2.19 | 1.00 | 1.27 | 1.44 | 3.25 | 🟢 |
| RADIO - Fincas | 2.24 | 4.99 | 4.95 | 2.60 | 3.58 | 1.52 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.28 | 3.27 | 3.42 | 2.75 | 2.79 | 2.23 | 🔴 |
| TEST Creativos - API | 0.92 | 3.95 | 8.08 | 2.46 | 6.87 | 3.38 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.66 | 7.66 | 4.22 | 4.74 | 6.22 | 2.06 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 3.77 | 1.66 | 2.92 | 1.96 | 2.29 | 2.36 | 🟡 |
| Motorizados - API | 8.85 | 7.11 | 11.76 | 10.90 | 8.33 | 6.12 | 🔴 |
| CAPI Nativo · Impermeables | 1.48 | — | 3.32 | 7.25 | 6.05 | 3.68 | 🔴 |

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
| 2026-12-17 | $689,371 | 605 | $1,139 | $3,854 | 3.38 | $281,808 |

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
