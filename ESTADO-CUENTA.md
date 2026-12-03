# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-02 23:39 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$225,329** |
| gastado hoy (hasta las 23h) | $560,715 |
| presupuesto activo | $523,000/día |
| cierre proyectado del día | $560,715 |
| saldo proyectado a medianoche | $225,329 |
| objetivo (cubrir un día de 143% + colchón) | $767,890 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–23:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-11-28 | $459,119 | 543 | **$846** | $3,651 | 4.32 |
| 2026-11-29 | $592,173 | 727 | **$815** | $3,579 | 4.39 |
| 2026-11-30 | $537,234 | 697 | **$771** | $3,834 | 4.97 |
| 2026-12-01 | $486,352 | 690 | **$705** | $3,233 | 4.59 |
| 2026-12-02 **HOY** | $560,715 | 780 | **$719** | $3,797 | 5.28 |

🟠 Hoy va 2% más caro que ayer a la misma hora ($719 vs $705).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   719  =  $ 3,797  ÷  5.28
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,797 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 5.28 | 5,33 | 🟢 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $68,000 | $53,042 | 78% | 35 | $1,515 | 2.49 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $48,000 | $43,974 | 92% | 21 | $2,094 | 1.73 |
| Motorizados - INTER | $43,000 | $36,704 | 85% | 64 | $574 | 11.15 |
| Domiciliarios - Expancion - INTER | $42,000 | $36,204 | 86% | 43 | $842 | 3.25 |
| Domiciliarios - Expancion - Q58 | $36,000 | $34,367 | 95% | 139 | $247 | 15.73 |
| Domiciliarios VIDEO Q58 - | $37,000 | $34,179 | 92% | 43 | $795 | 4.03 |
| Motorizados - Q58 | $35,000 | $32,446 | 93% | 44 | $737 | 3.81 |
| Domiciliarios INTER - API | $31,000 | $31,962 | 103% | 96 | $333 | 11.24 |
| CAPI Purchase · Radios Baofeng BF-777S | $0 | $31,813 | — | 5 | $6,363 | 0.53 |
| Domiciliarios VIDEO - API | $28,000 | $26,634 | 95% | 49 | $544 | 8.15 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $23,856 | 95% | 59 | $404 | 9.16 |
| Domiciliarios - API | $26,000 | $23,447 | 90% | 34 | $690 | 7.18 |
| RADIO - Fincas | $25,000 | $22,997 | 92% | 22 | $1,045 | 4.56 |
| Motorizados - API | $16,000 | $20,691 | 129% | 27 | $766 | 6.76 |
| CAPI Purchase · V10 2X | $0 | $19,455 | — | 16 | $1,216 | 2.73 |
| CAPI Purchase · Q58 MAX | $0 | $16,805 | — | 21 | $800 | 4.39 |
| Domiciliarios Q58 - | $18,000 | $14,409 | 80% | 12 | $1,201 | 3.18 |
| CAPI Purchase · Impermeables | $0 | $14,075 | — | 3 | $4,692 | 0.63 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $15,000 | $13,047 | 87% | 16 | $815 | 5.10 |
| RADIO - Moteros | $12,000 | $12,263 | 102% | 5 | $2,453 | 3.09 |
| TEST Creativos - API | $18,000 | $10,934 | 61% | 15 | $729 | 6.03 |
| CAPI Nativo · Q58 MAX | $0 | $5,355 | — | 8 | $669 | 10.40 |
| CAPI Nativo · V10 2X | $0 | $998 | — | 1 | $998 | 10.64 |
| CAPI Nativo · Impermeables | $0 | $837 | — | 2 | $418 | 18.18 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $221 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $560,715 | 780 | **$719** | $2,402 | **30%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$13,214**/pedido |
| utilidad estimada de lo que va del día | **$691,383** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 11-27 | 11-28 | 11-29 | 11-30 | 12-01 | 12-02 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $1,550 | $1,370 | $1,494 | $1,279 | $1,041 | $1,515 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,698 | $1,566 | $2,482 | $1,856 | $1,484 | $2,094 | 🔴 |
| Motorizados - INTER | $660 | $550 | $815 | $662 | $535 | $574 | 🟡 |
| Domiciliarios - Expancion - INTER | $1,013 | $655 | $699 | $708 | $786 | $842 | 🟡 |
| Domiciliarios - Expancion - Q58 | $322 | $360 | $450 | $350 | $336 | $247 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,195 | $1,262 | $967 | $779 | $702 | $795 | 🟡 |
| Motorizados - Q58 | $833 | $830 | $1,158 | $943 | $570 | $737 | 🔴 |
| Domiciliarios INTER - API | $465 | $531 | $424 | $426 | $356 | $333 | 🟢 |
| CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | — | $6,363 |  |
| Domiciliarios VIDEO - API | $623 | $890 | $836 | $779 | $608 | $544 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $411 | $417 | $500 | $544 | $475 | $404 | 🟢 |
| Domiciliarios - API | $749 | $1,050 | $813 | $723 | $565 | $690 | 🔴 |
| RADIO - Fincas | $1,748 | $1,009 | $1,023 | $1,247 | $1,813 | $1,045 | 🟢 |
| Motorizados - API | $740 | $1,097 | $794 | $818 | $796 | $766 | 🟡 |
| CAPI Purchase · V10 2X | — | — | — | — | $3,411 | $1,216 | 🟢 |
| CAPI Purchase · Q58 MAX | — | — | — | — | $1,752 | $800 | 🟢 |
| Domiciliarios Q58 - | $1,279 | $1,775 | $749 | $1,274 | $864 | $1,201 | 🔴 |
| CAPI Purchase · Impermeables | — | — | — | — | $2,408 | $4,692 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $867 | $828 | $673 | $768 | $652 | $815 | 🔴 |
| RADIO - Moteros | $2,398 | $2,070 | $1,407 | $1,411 | $1,185 | $2,453 | 🔴 |
| TEST Creativos - API | $780 | $1,443 | $597 | $1,197 | $796 | $729 | 🟢 |
| CAPI Nativo · Q58 MAX | — | — | — | — | — | $669 |  |
| CAPI Nativo · V10 2X | — | — | — | — | — | $998 |  |
| CAPI Nativo · Impermeables | — | — | — | — | — | $418 |  |
| CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | — | — |  |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 11-27 | 11-28 | 11-29 | 11-30 | 12-01 | 12-02 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | 2.59 | 2.44 | 2.36 | 3.08 | 2.32 | 2.49 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.88 | 1.91 | 1.33 | 2.05 | 1.97 | 1.73 | 🟡 |
| Motorizados - INTER | 9.36 | 10.17 | 7.01 | 8.39 | 9.89 | 11.15 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.55 | 3.64 | 3.55 | 3.52 | 3.12 | 3.25 | 🟡 |
| Domiciliarios - Expancion - Q58 | 9.84 | 10.45 | 6.77 | 8.67 | 8.65 | 15.73 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.53 | 2.38 | 3.34 | 4.53 | 4.48 | 4.03 | 🟡 |
| Motorizados - Q58 | 3.15 | 3.31 | 2.27 | 3.27 | 5.05 | 3.81 | 🔴 |
| Domiciliarios INTER - API | 7.33 | 6.32 | 7.48 | 7.35 | 7.61 | 11.24 | 🟢 |
| CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | — | 0.53 |  |
| Domiciliarios VIDEO - API | 7.52 | 5.15 | 5.56 | 6.60 | 7.99 | 8.15 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 8.32 | 7.73 | 6.19 | 6.23 | 4.39 | 9.16 | 🟢 |
| Domiciliarios - API | 7.77 | 5.16 | 6.93 | 7.80 | 10.04 | 7.18 | 🔴 |
| RADIO - Fincas | 2.36 | 4.19 | 4.43 | 3.99 | 2.12 | 4.56 | 🟢 |
| Motorizados - API | 7.34 | 4.76 | 7.24 | 6.86 | 6.33 | 6.76 | 🟢 |
| CAPI Purchase · V10 2X | — | — | — | — | 1.35 | 2.73 | 🟢 |
| CAPI Purchase · Q58 MAX | — | — | — | — | 3.14 | 4.39 | 🟢 |
| Domiciliarios Q58 - | 2.76 | 1.83 | 4.17 | 2.77 | 3.67 | 3.18 | 🟡 |
| CAPI Purchase · Impermeables | — | — | — | — | 1.34 | 0.63 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.65 | 4.97 | 6.47 | 6.56 | 6.56 | 5.10 | 🔴 |
| RADIO - Moteros | 3.21 | 3.33 | 5.04 | 5.02 | 6.47 | 3.09 | 🔴 |
| TEST Creativos - API | 6.46 | 3.36 | 8.07 | 4.93 | 6.28 | 6.03 | 🟡 |
| CAPI Nativo · Q58 MAX | — | — | — | — | — | 10.40 |  |
| CAPI Nativo · V10 2X | — | — | — | — | — | 10.64 |  |
| CAPI Nativo · Impermeables | — | — | — | — | — | 18.18 |  |
| CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | — | — |  |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-11-26 | $497,533 | 596 | $835 | $4,019 | 4.81 | $459,198 |
| 2026-11-27 | $481,117 | 589 | $817 | $3,778 | 4.63 | $464,378 |
| 2026-11-28 | $459,119 | 543 | $846 | $3,651 | 4.32 | $412,534 |
| 2026-11-29 | $592,173 | 727 | $815 | $3,579 | 4.39 | $574,847 |
| 2026-11-30 | $537,234 | 697 | $771 | $3,834 | 4.97 | $581,628 |
| 2026-12-01 | $486,352 | 690 | $705 | $3,233 | 4.59 | $621,273 |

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
