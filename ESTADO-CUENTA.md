# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-10 16:34 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$429,954** |
| gastado hoy (hasta las 16h) | $377,651 |
| presupuesto activo | $497,000/día |
| cierre proyectado del día | $694,537 |
| saldo proyectado a medianoche | $113,068 |
| objetivo (cubrir un día de 143% + colchón) | $730,710 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–16:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-06 | $497,335 | 479 | **$1,038** | $4,159 | 4.01 |
| 2026-12-07 | $482,174 | 416 | **$1,159** | $3,927 | 3.39 |
| 2026-12-08 | $343,494 | 346 | **$993** | $3,715 | 3.74 |
| 2026-12-09 | $445,349 | 441 | **$1,010** | $4,037 | 4.00 |
| 2026-12-10 **HOY** | $377,651 | 279 | **$1,354** | $4,237 | 3.13 |

🟠 Hoy va 34% más caro que ayer a la misma hora ($1,354 vs $1,010).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,354  =  $ 4,237  ÷  3.13
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,237 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 3.13 | 5,33 | 🔴 bajo |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $107,095 | — | 46 | $2,328 | 1.50 |
| CAPI Nativo · Impermeables | $0 | $45,193 | — | 13 | $3,476 | 1.14 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $36,698 | — | 11 | $3,336 | 2.40 |
| CAPI Nativo · Q58 MAX | $0 | $21,841 | — | 15 | $1,456 | 3.83 |
| RADIO - Seguridad / Negocios | $68,000 | $20,702 | 30% | 19 | $1,090 | 4.37 |
| Domiciliarios - Expancion - INTER | $50,000 | $16,640 | 33% | 21 | $792 | 4.25 |
| Domiciliarios VIDEO Q58 - | $53,000 | $15,104 | 28% | 8 | $1,888 | 2.61 |
| Motorizados - Q58 | $49,000 | $14,232 | 29% | 15 | $949 | 4.06 |
| Motorizados - INTER | $50,000 | $13,801 | 28% | 20 | $690 | 8.18 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $20,000 | $12,574 | 63% | 7 | $1,796 | 2.61 |
| Domiciliarios - Expancion - Q58 | $25,000 | $11,597 | 46% | 19 | $610 | 6.08 |
| Domiciliarios INTER - API | $37,000 | $10,013 | 27% | 16 | $626 | 5.42 |
| Domiciliarios VIDEO - API | $28,000 | $9,171 | 33% | 16 | $573 | 7.47 |
| Domiciliarios - API | $26,000 | $8,337 | 32% | 12 | $695 | 7.32 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $7,824 | 31% | 11 | $711 | 5.09 |
| RADIO - Fincas | $10,000 | $6,050 | 60% | 8 | $756 | 5.75 |
| Motorizados - API | $16,000 | $4,885 | 31% | 7 | $698 | 7.39 |
| RADIO - Moteros | $12,000 | $4,841 | 40% | 4 | $1,210 | 5.41 |
| TEST Creativos - API | $6,000 | $4,287 | 71% | 1 | $4,287 | 1.22 |
| Domiciliarios Q58 - | $12,000 | $3,894 | 32% | 7 | $556 | 12.07 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $2,872 | 29% | 3 | $957 | 3.17 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $377,651 | 279 | **$1,354** | $2,402 | **56%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$24,882**/pedido |
| utilidad estimada de lo que va del día | **$70,215** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-05 | 12-06 | 12-07 | 12-08 | 12-09 | 12-10 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,754 | $1,867 | $2,768 | $3,334 | $1,704 | $2,328 | 🔴 |
| CAPI Nativo · Impermeables | $1,525 | $3,147 | $2,787 | $3,510 | $3,678 | $3,476 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,411 | $4,912 | $17,881 | $29,798 | $7,027 | $3,336 | 🟢 |
| CAPI Nativo · Q58 MAX | $681 | $961 | $1,258 | $1,397 | $2,643 | $1,456 | 🟢 |
| RADIO - Seguridad / Negocios | $1,429 | $2,047 | $1,844 | $1,937 | $1,799 | $1,090 | 🟢 |
| Domiciliarios - Expancion - INTER | $879 | $1,091 | $1,375 | $698 | $825 | $792 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,718 | $1,214 | $1,360 | $839 | $922 | $1,888 | 🔴 |
| Motorizados - Q58 | $793 | $1,121 | $1,614 | $683 | $993 | $949 | 🟡 |
| Motorizados - INTER | $826 | $918 | $723 | $761 | $838 | $690 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,989 | $2,451 | $2,686 | $1,333 | $2,833 | $1,796 | 🟢 |
| Domiciliarios - Expancion - Q58 | $449 | $470 | $575 | $405 | $414 | $610 | 🔴 |
| Domiciliarios INTER - API | $457 | $508 | $579 | $386 | $564 | $626 | 🟡 |
| Domiciliarios VIDEO - API | $679 | $643 | $599 | $439 | $708 | $573 | 🟢 |
| Domiciliarios - API | $721 | $677 | $876 | $517 | $949 | $695 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $549 | $662 | $599 | $615 | $632 | $711 | 🟡 |
| RADIO - Fincas | $934 | $1,690 | $1,502 | $1,162 | $2,037 | $756 | 🟢 |
| Motorizados - API | $762 | $582 | $730 | $712 | $716 | $698 | 🟡 |
| RADIO - Moteros | $3,065 | $2,306 | $6,704 | $1,796 | $3,574 | $1,210 | 🟢 |
| TEST Creativos - API | $1,282 | $1,626 | $983 | $814 | $1,142 | $4,287 | 🔴 |
| Domiciliarios Q58 - | $1,725 | $1,514 | $1,353 | $1,155 | $2,903 | $556 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $668 | $715 | $1,022 | $727 | $742 | $957 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-05 | 12-06 | 12-07 | 12-08 | 12-09 | 12-10 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 3.28 | 3.09 | 2.38 | 1.63 | 3.20 | 1.50 | 🔴 |
| CAPI Nativo · Impermeables | 4.65 | 1.93 | 2.48 | 1.84 | 1.69 | 1.14 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.62 | 1.90 | 0.49 | 0.30 | 1.34 | 2.40 | 🟢 |
| CAPI Nativo · Q58 MAX | 7.93 | 6.09 | 6.73 | 4.97 | 3.29 | 3.83 | 🟢 |
| RADIO - Seguridad / Negocios | 2.69 | 1.91 | 1.94 | 1.61 | 2.36 | 4.37 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.82 | 2.61 | 1.77 | 2.44 | 3.69 | 4.25 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.31 | 2.96 | 2.61 | 3.29 | 3.89 | 2.61 | 🔴 |
| Motorizados - Q58 | 4.02 | 3.09 | 1.71 | 3.02 | 3.46 | 4.06 | 🟢 |
| Motorizados - INTER | 5.78 | 4.52 | 6.40 | 4.61 | 4.68 | 8.18 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.27 | 1.50 | 1.03 | 2.00 | 1.34 | 2.61 | 🟢 |
| Domiciliarios - Expancion - Q58 | 6.61 | 5.74 | 5.72 | 6.95 | 7.14 | 6.08 | 🟡 |
| Domiciliarios INTER - API | 6.02 | 5.26 | 4.80 | 6.04 | 5.26 | 5.42 | 🟡 |
| Domiciliarios VIDEO - API | 6.72 | 6.73 | 6.68 | 8.17 | 5.33 | 7.47 | 🟢 |
| Domiciliarios - API | 8.50 | 8.74 | 5.60 | 8.99 | 4.81 | 7.32 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 5.32 | 4.41 | 4.94 | 3.76 | 4.86 | 5.09 | 🟡 |
| RADIO - Fincas | 4.55 | 2.87 | 2.82 | 2.66 | 2.10 | 5.75 | 🟢 |
| Motorizados - API | 8.19 | 9.69 | 6.39 | 6.64 | 6.89 | 7.39 | 🟢 |
| RADIO - Moteros | 1.91 | 2.29 | 0.64 | 2.20 | 1.56 | 5.41 | 🟢 |
| TEST Creativos - API | 4.38 | 3.89 | 4.78 | 4.31 | 4.26 | 1.22 | 🔴 |
| Domiciliarios Q58 - | 3.25 | 3.78 | 3.45 | 2.82 | 2.44 | 12.07 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 5.36 | 4.51 | 3.22 | 3.97 | 4.10 | 3.17 | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-04 | $530,230 | 616 | $861 | $4,547 | 5.28 | $458,607 |
| 2026-12-05 | $620,008 | 700 | $886 | $4,096 | 4.62 | $503,670 |
| 2026-12-06 | $727,857 | 724 | $1,005 | $4,007 | 3.99 | $434,347 |
| 2026-12-07 | $667,660 | 584 | $1,143 | $3,779 | 3.31 | $269,808 |
| 2026-12-08 | $652,757 | 708 | $922 | $3,357 | 3.64 | $483,763 |
| 2026-12-09 | $769,858 | 748 | $1,029 | $4,037 | 3.92 | $430,872 |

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
