# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-04 19:37 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$209,546** |
| gastado hoy (hasta las 19h) | $402,576 |
| presupuesto activo | $523,000/día |
| cierre proyectado del día | $506,942 |
| saldo proyectado a medianoche | $105,180 |
| objetivo (cubrir un día de 143% + colchón) | $767,890 |

### 🟠 Recargar $155,768 para cubrir un día malo

Hoy aguanta, pero no cubre un día de sobre-entrega alta.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–19:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-11-30 | $457,777 | 572 | **$800** | $3,847 | 4.81 |
| 2026-12-01 | $364,841 | 514 | **$710** | $3,257 | 4.59 |
| 2026-12-02 | $472,535 | 635 | **$744** | $3,926 | 5.28 |
| 2026-12-03 | $621,804 | 749 | **$830** | $3,329 | 4.01 |
| 2026-12-04 **HOY** | $402,576 | 475 | **$848** | $4,504 | 5.31 |

🟠 Hoy va 2% más caro que ayer a la misma hora ($848 vs $830).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   848  =  $ 4,504  ÷  5.31
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,504 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 5.31 | 5,33 | 🟢 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | $0 | $57,980 | — | 114 | $509 | 10.37 |
| RADIO - Seguridad / Negocios | $68,000 | $38,447 | 57% | 24 | $1,602 | 3.12 |
| Motorizados - INTER | $43,000 | $31,981 | 74% | 41 | $780 | 6.78 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $48,000 | $30,947 | 64% | 6 | $5,158 | 0.98 |
| Domiciliarios - Expancion - INTER | $42,000 | $25,534 | 61% | 27 | $946 | 3.63 |
| Domiciliarios VIDEO Q58 - | $37,000 | $23,263 | 63% | 22 | $1,057 | 4.00 |
| Domiciliarios - Expancion - Q58 | $36,000 | $23,064 | 64% | 49 | $471 | 5.72 |
| Motorizados - Q58 | $35,000 | $21,514 | 61% | 23 | $935 | 4.23 |
| Domiciliarios INTER - API | $31,000 | $17,228 | 56% | 26 | $663 | 4.24 |
| Domiciliarios - API | $26,000 | $16,991 | 65% | 21 | $809 | 6.40 |
| Domiciliarios VIDEO - API | $28,000 | $15,676 | 56% | 24 | $653 | 7.44 |
| RADIO - Fincas | $25,000 | $15,405 | 62% | 7 | $2,201 | 2.55 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $14,509 | 58% | 18 | $806 | 3.90 |
| Domiciliarios Q58 - | $18,000 | $12,429 | 69% | 9 | $1,381 | 4.52 |
| CAPI Nativo · V10 2X | $0 | $11,591 | — | 7 | $1,656 | 4.36 |
| TEST Creativos - API | $18,000 | $10,800 | 60% | 9 | $1,200 | 4.41 |
| Motorizados - API | $16,000 | $10,135 | 63% | 21 | $483 | 12.86 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $15,000 | $9,516 | 63% | 10 | $952 | 4.30 |
| CAPI Nativo · Impermeables | $0 | $7,732 | — | 8 | $966 | 9.46 |
| RADIO - Moteros | $12,000 | $6,804 | 57% | 9 | $756 | 8.96 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $1,030 | — | 0 | — | 0.00 |
| CAPI Purchase · Q58 MAX | $0 | $0 | — | 0 | — | 0.00 |
| CAPI Purchase · V10 2X | $0 | $0 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $402,576 | 475 | **$848** | $2,402 | **35%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$15,580**/pedido |
| utilidad estimada de lo que va del día | **$359,920** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 11-29 | 11-30 | 12-01 | 12-02 | 12-03 | 12-04 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | — | — | — | $720 | $631 | $509 | 🟢 |
| RADIO - Seguridad / Negocios | $1,494 | $1,279 | $1,042 | $1,566 | $1,473 | $1,602 | 🟡 |
| Motorizados - INTER | $815 | $662 | $535 | $568 | $633 | $780 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,482 | $1,856 | $1,484 | $2,046 | $1,885 | $5,158 | 🔴 |
| Domiciliarios - Expancion - INTER | $699 | $708 | $786 | $841 | $1,005 | $946 | 🟢 |
| Domiciliarios VIDEO Q58 - | $967 | $779 | $702 | $789 | $1,100 | $1,057 | 🟡 |
| Domiciliarios - Expancion - Q58 | $450 | $350 | $336 | $251 | $418 | $473 | 🟡 |
| Motorizados - Q58 | $1,158 | $943 | $570 | $737 | $906 | $935 | 🟡 |
| Domiciliarios INTER - API | $424 | $426 | $357 | $329 | $405 | $663 | 🔴 |
| Domiciliarios - API | $813 | $723 | $566 | $704 | $908 | $809 | 🟢 |
| Domiciliarios VIDEO - API | $836 | $779 | $608 | $558 | $499 | $653 | 🔴 |
| RADIO - Fincas | $1,023 | $1,247 | $1,813 | $1,075 | $2,115 | $2,201 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $500 | $544 | $475 | $408 | $471 | $806 | 🔴 |
| Domiciliarios Q58 - | $749 | $1,274 | $864 | $1,122 | $2,645 | $1,381 | 🟢 |
| CAPI Nativo · V10 2X | — | — | — | $1,098 | $1,706 | $1,656 | 🟡 |
| TEST Creativos - API | $597 | $1,197 | $796 | $749 | $1,548 | $1,200 | 🟢 |
| Motorizados - API | $794 | $818 | $796 | $752 | $876 | $483 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $673 | $768 | $652 | $832 | $1,221 | $952 | 🟢 |
| CAPI Nativo · Impermeables | — | — | — | $490 | $4,379 | $966 | 🟢 |
| RADIO - Moteros | $1,407 | $1,411 | $1,188 | $2,519 | $2,468 | $756 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | $960 | — |  |
| CAPI Purchase · Q58 MAX | — | — | $1,752 | $806 | — | — | 🟢 |
| CAPI Purchase · Impermeables | — | — | $2,420 | $4,703 | — | — | 🔴 |
| CAPI Purchase · Radios Baofeng BF-777S | — | — | — | $6,398 | — | — |  |
| CAPI Purchase · V10 2X | — | — | $3,411 | $1,228 | — | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 11-29 | 11-30 | 12-01 | 12-02 | 12-03 | 12-04 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | — | — | — | 9.25 | 6.49 | 10.37 | 🟢 |
| RADIO - Seguridad / Negocios | 2.36 | 3.08 | 2.32 | 2.41 | 2.34 | 3.12 | 🟢 |
| Motorizados - INTER | 7.01 | 8.39 | 9.89 | 11.20 | 6.88 | 6.78 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.33 | 2.05 | 1.97 | 1.76 | 1.81 | 0.98 | 🔴 |
| Domiciliarios - Expancion - INTER | 3.55 | 3.52 | 3.12 | 3.24 | 2.58 | 3.63 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.34 | 4.53 | 4.48 | 4.05 | 2.58 | 4.00 | 🟢 |
| Domiciliarios - Expancion - Q58 | 6.77 | 8.67 | 8.65 | 15.42 | 5.77 | 5.70 | 🟡 |
| Motorizados - Q58 | 2.27 | 3.27 | 5.05 | 3.80 | 3.22 | 4.23 | 🟢 |
| Domiciliarios INTER - API | 7.48 | 7.35 | 7.61 | 11.36 | 6.23 | 4.24 | 🔴 |
| Domiciliarios - API | 6.93 | 7.80 | 10.03 | 6.99 | 4.58 | 6.40 | 🟢 |
| Domiciliarios VIDEO - API | 5.56 | 6.60 | 7.98 | 7.94 | 6.93 | 7.44 | 🟢 |
| RADIO - Fincas | 4.43 | 3.99 | 2.12 | 4.38 | 1.94 | 2.55 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 6.19 | 6.23 | 4.39 | 9.02 | 6.03 | 3.90 | 🔴 |
| Domiciliarios Q58 - | 4.17 | 2.77 | 3.67 | 3.40 | 1.47 | 4.52 | 🟢 |
| CAPI Nativo · V10 2X | — | — | — | 8.77 | 4.56 | 4.36 | 🟡 |
| TEST Creativos - API | 8.07 | 4.93 | 6.28 | 5.74 | 2.67 | 4.41 | 🟢 |
| Motorizados - API | 7.24 | 6.86 | 6.33 | 6.87 | 4.91 | 12.86 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 6.47 | 6.56 | 6.56 | 4.99 | 2.41 | 4.30 | 🟢 |
| CAPI Nativo · Impermeables | — | — | — | 14.39 | 1.79 | 9.46 | 🟢 |
| RADIO - Moteros | 5.04 | 5.02 | 6.46 | 3.01 | 2.34 | 8.96 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | 10.31 | — |  |
| CAPI Purchase · Q58 MAX | — | — | 3.14 | 4.36 | — | — | 🟢 |
| CAPI Purchase · Impermeables | — | — | 1.33 | 0.63 | — | — | 🔴 |
| CAPI Purchase · Radios Baofeng BF-777S | — | — | — | 0.53 | — | — |  |
| CAPI Purchase · V10 2X | — | — | 1.35 | 2.72 | — | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-11-28 | $459,119 | 543 | $846 | $3,651 | 4.32 | $412,534 |
| 2026-11-29 | $592,173 | 727 | $815 | $3,579 | 4.39 | $574,847 |
| 2026-11-30 | $537,234 | 697 | $771 | $3,834 | 4.97 | $581,628 |
| 2026-12-01 | $486,484 | 690 | $705 | $3,234 | 4.59 | $621,141 |
| 2026-12-02 | $572,916 | 792 | $723 | $3,792 | 5.24 | $698,445 |
| 2026-12-03 | $801,816 | 1009 | $795 | $3,418 | 4.30 | $817,885 |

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
