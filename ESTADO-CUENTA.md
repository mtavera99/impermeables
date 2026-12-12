# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-12 18:27 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$383,141** |
| gastado hoy (hasta las 18h) | $450,589 |
| presupuesto activo | $504,000/día |
| cierre proyectado del día | $619,784 |
| saldo proyectado a medianoche | $213,946 |
| objetivo (cubrir un día de 143% + colchón) | $740,720 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–18:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-08 | $440,665 | 465 | **$948** | $3,512 | 3.71 |
| 2026-12-09 | $567,934 | 557 | **$1,020** | $3,913 | 3.84 |
| 2026-12-10 | $504,273 | 383 | **$1,317** | $4,025 | 3.06 |
| 2026-12-11 | $518,798 | 481 | **$1,079** | $3,503 | 3.25 |
| 2026-12-12 **HOY** | $450,589 | 422 | **$1,068** | $4,430 | 4.15 |

🟢 **Hoy va mejor que ayer a la misma hora** ($1,068 vs $1,079).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,068  =  $ 4,430  ÷  4.15
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,430 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 4.15 | 5,33 | 🟠 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $72,565 | — | 39 | $1,861 | 2.89 |
| RADIO - Seguridad / Negocios | $68,000 | $39,953 | 59% | 14 | $2,854 | 1.38 |
| Motorizados - INTER | $50,000 | $36,396 | 73% | 50 | $728 | 7.05 |
| Domiciliarios VIDEO Q58 - | $53,000 | $32,205 | 61% | 26 | $1,239 | 2.84 |
| CAPI Nativo · Q58 MAX | $0 | $27,964 | — | 29 | $964 | 8.57 |
| Domiciliarios VIDEO INTER - API | $40,000 | $27,504 | 69% | 31 | $887 | 5.80 |
| Motorizados - Q58 | $49,000 | $25,754 | 53% | 32 | $805 | 3.24 |
| Domiciliarios - Expancion - INTER | $40,000 | $25,718 | 64% | 30 | $857 | 3.11 |
| CAPI Nativo · Impermeables | $0 | $21,273 | — | 8 | $2,659 | 2.52 |
| Domiciliarios VIDEO - API | $34,000 | $20,383 | 60% | 32 | $637 | 7.70 |
| Domiciliarios INTER - API | $37,000 | $19,762 | 53% | 30 | $659 | 5.26 |
| Domiciliarios - API | $26,000 | $17,388 | 67% | 20 | $869 | 6.98 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $16,020 | — | 5 | $3,204 | 3.17 |
| Domiciliarios - Expancion - Q58 | $25,000 | $14,451 | 58% | 23 | $628 | 5.63 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $12,000 | $8,747 | 73% | 9 | $972 | 3.51 |
| Domiciliarios Q58 - | $12,000 | $8,200 | 68% | 8 | $1,025 | 4.98 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $7,546 | 75% | 3 | $2,515 | 1.53 |
| Motorizados - API | $10,000 | $6,798 | 68% | 15 | $453 | 13.88 |
| RADIO - Moteros | $12,000 | $6,777 | 56% | 9 | $753 | 7.65 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $6,449 | 64% | 2 | $3,224 | 1.24 |
| RADIO - Fincas | $10,000 | $5,404 | 54% | 4 | $1,351 | 3.54 |
| TEST Creativos - API | $6,000 | $3,332 | 56% | 4 | $833 | 4.60 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $450,589 | 423 | **$1,065** | $2,402 | **44%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$19,581**/pedido |
| utilidad estimada de lo que va del día | **$228,433** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-07 | 12-08 | 12-09 | 12-10 | 12-11 | 12-12 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,768 | $3,334 | $1,704 | $1,871 | $2,312 | $1,861 | 🟢 |
| RADIO - Seguridad / Negocios | $1,844 | $1,937 | $1,799 | $1,307 | $2,123 | $2,854 | 🔴 |
| Motorizados - INTER | $723 | $761 | $838 | $750 | $844 | $728 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,360 | $839 | $922 | $1,290 | $1,162 | $1,239 | 🟡 |
| CAPI Nativo · Q58 MAX | $1,258 | $1,397 | $2,643 | $1,471 | $1,149 | $964 | 🟢 |
| Domiciliarios VIDEO INTER - API | — | — | — | $694 | $821 | $887 | 🟡 |
| Motorizados - Q58 | $1,614 | $683 | $993 | $797 | $900 | $805 | 🟢 |
| Domiciliarios - Expancion - INTER | $1,375 | $698 | $825 | $756 | $1,093 | $857 | 🟢 |
| CAPI Nativo · Impermeables | $2,787 | $3,510 | $3,678 | $2,970 | $2,267 | $2,659 | 🔴 |
| Domiciliarios VIDEO - API | $599 | $439 | $708 | $461 | $564 | $637 | 🟡 |
| Domiciliarios INTER - API | $579 | $386 | $564 | $669 | $681 | $659 | 🟡 |
| Domiciliarios - API | $876 | $517 | $949 | $820 | $708 | $869 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $17,881 | $29,798 | $7,027 | $3,292 | $2,212 | $3,204 | 🔴 |
| Domiciliarios - Expancion - Q58 | $575 | $405 | $414 | $467 | $561 | $628 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $599 | $615 | $632 | $467 | $796 | $972 | 🔴 |
| Domiciliarios Q58 - | $1,353 | $1,155 | $2,903 | $1,029 | $818 | $1,025 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,686 | $1,333 | $2,833 | $1,905 | $1,566 | $2,515 | 🔴 |
| Motorizados - API | $730 | $712 | $716 | $897 | $855 | $453 | 🟢 |
| RADIO - Moteros | $6,704 | $1,796 | $3,574 | $2,529 | $1,373 | $753 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,022 | $727 | $742 | $958 | $995 | $3,224 | 🔴 |
| RADIO - Fincas | $1,502 | $1,162 | $2,037 | $950 | $1,302 | $1,351 | 🟡 |
| TEST Creativos - API | $983 | $814 | $1,142 | $2,340 | $1,409 | $833 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-07 | 12-08 | 12-09 | 12-10 | 12-11 | 12-12 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.38 | 1.63 | 3.19 | 1.90 | 1.75 | 2.89 | 🟢 |
| RADIO - Seguridad / Negocios | 1.94 | 1.61 | 2.35 | 2.77 | 1.55 | 1.38 | 🟡 |
| Motorizados - INTER | 6.40 | 4.61 | 4.68 | 6.89 | 4.75 | 7.05 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.61 | 3.29 | 3.89 | 2.78 | 2.78 | 2.84 | 🟡 |
| CAPI Nativo · Q58 MAX | 6.73 | 4.97 | 3.28 | 4.04 | 5.54 | 8.57 | 🟢 |
| Domiciliarios VIDEO INTER - API | — | — | — | 6.06 | 6.08 | 5.80 | 🟡 |
| Motorizados - Q58 | 1.71 | 3.02 | 3.46 | 3.46 | 2.77 | 3.24 | 🟢 |
| Domiciliarios - Expancion - INTER | 1.77 | 2.44 | 3.69 | 3.47 | 2.07 | 3.11 | 🟢 |
| CAPI Nativo · Impermeables | 2.48 | 1.84 | 1.69 | 1.40 | 3.15 | 2.52 | 🔴 |
| Domiciliarios VIDEO - API | 6.68 | 8.17 | 5.33 | 9.32 | 7.79 | 7.70 | 🟡 |
| Domiciliarios INTER - API | 4.80 | 6.04 | 5.25 | 5.00 | 3.40 | 5.26 | 🟢 |
| Domiciliarios - API | 5.60 | 8.99 | 4.80 | 5.86 | 6.73 | 6.98 | 🟡 |
| CAPI Nativo · Radios Baofeng BF-777S | 0.49 | 0.30 | 1.34 | 2.40 | 3.87 | 3.17 | 🔴 |
| Domiciliarios - Expancion - Q58 | 5.72 | 6.95 | 7.13 | 7.48 | 4.23 | 5.63 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.94 | 3.76 | 4.86 | 6.83 | 3.00 | 3.51 | 🟢 |
| Domiciliarios Q58 - | 3.45 | 2.82 | 2.44 | 5.20 | 5.60 | 4.98 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.03 | 2.00 | 1.34 | 2.12 | 2.42 | 1.53 | 🔴 |
| Motorizados - API | 6.39 | 6.64 | 6.88 | 5.82 | 6.16 | 13.88 | 🟢 |
| RADIO - Moteros | 0.64 | 2.20 | 1.56 | 2.31 | 3.42 | 7.65 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.22 | 3.97 | 4.09 | 3.09 | 3.31 | 1.24 | 🔴 |
| RADIO - Fincas | 2.82 | 2.66 | 2.10 | 4.63 | 3.05 | 3.54 | 🟢 |
| TEST Creativos - API | 4.78 | 4.31 | 4.26 | 2.23 | 4.24 | 4.60 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-06 | $727,857 | 724 | $1,005 | $4,007 | 3.99 | $434,347 |
| 2026-12-07 | $667,660 | 584 | $1,143 | $3,779 | 3.31 | $269,808 |
| 2026-12-08 | $652,757 | 708 | $922 | $3,357 | 3.64 | $483,763 |
| 2026-12-09 | $769,858 | 748 | $1,029 | $4,032 | 3.92 | $430,872 |
| 2026-12-10 | $689,561 | 622 | $1,109 | $3,848 | 3.47 | $308,907 |
| 2026-12-11 | $688,044 | 664 | $1,036 | $3,417 | 3.30 | $377,845 |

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
