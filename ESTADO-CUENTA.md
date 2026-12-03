# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-02 22:39 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$243,862** |
| gastado hoy (hasta las 22h) | $541,790 |
| presupuesto activo | $523,000/día |
| cierre proyectado del día | $552,018 |
| saldo proyectado a medianoche | $233,634 |
| objetivo (cubrir un día de 143% + colchón) | $767,890 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–22:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-11-28 | $457,336 | 537 | **$852** | $3,660 | 4.30 |
| 2026-11-29 | $581,220 | 711 | **$817** | $3,582 | 4.38 |
| 2026-11-30 | $527,871 | 683 | **$773** | $3,855 | 4.99 |
| 2026-12-01 | $475,254 | 667 | **$713** | $3,234 | 4.54 |
| 2026-12-02 **HOY** | $541,790 | 753 | **$720** | $3,817 | 5.30 |

🟠 Hoy va 1% más caro que ayer a la misma hora ($720 vs $713).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   720  =  $ 3,817  ÷  5.30
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,817 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 5.30 | 5,33 | 🟢 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $68,000 | $50,910 | 75% | 31 | $1,642 | 2.33 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $48,000 | $42,323 | 88% | 21 | $2,015 | 1.82 |
| Motorizados - INTER | $43,000 | $35,737 | 83% | 64 | $558 | 11.59 |
| Domiciliarios - Expancion - INTER | $42,000 | $34,823 | 83% | 43 | $810 | 3.42 |
| Domiciliarios - Expancion - Q58 | $36,000 | $33,838 | 94% | 138 | $245 | 15.95 |
| Domiciliarios VIDEO Q58 - | $37,000 | $33,417 | 90% | 42 | $796 | 4.07 |
| CAPI Purchase · Radios Baofeng BF-777S | $0 | $31,799 | — | 5 | $6,360 | 0.53 |
| Domiciliarios INTER - API | $31,000 | $31,017 | 100% | 94 | $330 | 11.31 |
| Motorizados - Q58 | $35,000 | $30,783 | 88% | 42 | $733 | 3.88 |
| Domiciliarios VIDEO - API | $28,000 | $25,663 | 92% | 47 | $546 | 8.20 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $23,227 | 93% | 59 | $394 | 9.42 |
| Domiciliarios - API | $26,000 | $22,753 | 88% | 33 | $689 | 7.26 |
| RADIO - Fincas | $25,000 | $22,389 | 90% | 22 | $1,018 | 4.74 |
| Motorizados - API | $16,000 | $20,194 | 126% | 26 | $777 | 6.70 |
| CAPI Purchase · V10 2X | $0 | $19,416 | — | 16 | $1,214 | 2.73 |
| CAPI Purchase · Q58 MAX | $0 | $16,754 | — | 21 | $798 | 4.40 |
| Domiciliarios Q58 - | $18,000 | $14,131 | 79% | 12 | $1,178 | 3.28 |
| CAPI Purchase · Impermeables | $0 | $14,071 | — | 3 | $4,690 | 0.63 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $15,000 | $12,725 | 85% | 14 | $909 | 4.62 |
| RADIO - Moteros | $12,000 | $12,191 | 102% | 5 | $2,438 | 3.13 |
| TEST Creativos - API | $18,000 | $10,346 | 57% | 13 | $796 | 5.84 |
| CAPI Nativo · Q58 MAX | $0 | $2,425 | — | 2 | $1,212 | 5.73 |
| CAPI Nativo · V10 2X | $0 | $427 | — | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $263 | — | 0 | — | 0.00 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $168 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $541,790 | 753 | **$720** | $2,402 | **30%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$13,226**/pedido |
| utilidad estimada de lo que va del día | **$666,966** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 11-27 | 11-28 | 11-29 | 11-30 | 12-01 | 12-02 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $1,550 | $1,370 | $1,494 | $1,279 | $1,041 | $1,642 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,698 | $1,566 | $2,482 | $1,856 | $1,484 | $2,015 | 🔴 |
| Motorizados - INTER | $660 | $550 | $815 | $662 | $535 | $558 | 🟡 |
| Domiciliarios - Expancion - INTER | $1,013 | $655 | $699 | $708 | $786 | $810 | 🟡 |
| Domiciliarios - Expancion - Q58 | $322 | $360 | $450 | $350 | $336 | $245 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,195 | $1,262 | $967 | $779 | $702 | $796 | 🟡 |
| CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | — | $6,360 |  |
| Domiciliarios INTER - API | $465 | $531 | $424 | $426 | $356 | $330 | 🟢 |
| Motorizados - Q58 | $833 | $830 | $1,158 | $943 | $570 | $733 | 🔴 |
| Domiciliarios VIDEO - API | $623 | $890 | $836 | $779 | $608 | $546 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $411 | $417 | $500 | $544 | $475 | $394 | 🟢 |
| Domiciliarios - API | $749 | $1,050 | $813 | $723 | $565 | $689 | 🔴 |
| RADIO - Fincas | $1,748 | $1,009 | $1,023 | $1,247 | $1,813 | $1,018 | 🟢 |
| Motorizados - API | $740 | $1,097 | $794 | $818 | $796 | $777 | 🟡 |
| CAPI Purchase · V10 2X | — | — | — | — | $3,411 | $1,214 | 🟢 |
| CAPI Purchase · Q58 MAX | — | — | — | — | $1,752 | $798 | 🟢 |
| Domiciliarios Q58 - | $1,279 | $1,775 | $749 | $1,274 | $864 | $1,178 | 🔴 |
| CAPI Purchase · Impermeables | — | — | — | — | $2,408 | $4,690 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $867 | $828 | $673 | $768 | $652 | $909 | 🔴 |
| RADIO - Moteros | $2,398 | $2,070 | $1,407 | $1,411 | $1,185 | $2,438 | 🔴 |
| TEST Creativos - API | $780 | $1,443 | $597 | $1,197 | $796 | $796 | 🟡 |
| CAPI Nativo · Q58 MAX | — | — | — | — | — | $1,212 |  |
| CAPI Nativo · V10 2X | — | — | — | — | — | — |  |
| CAPI Nativo · Impermeables | — | — | — | — | — | — |  |
| CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | — | — |  |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 11-27 | 11-28 | 11-29 | 11-30 | 12-01 | 12-02 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | 2.59 | 2.44 | 2.36 | 3.08 | 2.32 | 2.33 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.88 | 1.91 | 1.33 | 2.05 | 1.97 | 1.82 | 🟡 |
| Motorizados - INTER | 9.36 | 10.17 | 7.01 | 8.39 | 9.89 | 11.59 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.55 | 3.64 | 3.55 | 3.52 | 3.12 | 3.42 | 🟢 |
| Domiciliarios - Expancion - Q58 | 9.84 | 10.45 | 6.77 | 8.67 | 8.65 | 15.95 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.53 | 2.38 | 3.34 | 4.53 | 4.48 | 4.07 | 🟡 |
| CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | — | 0.53 |  |
| Domiciliarios INTER - API | 7.33 | 6.32 | 7.48 | 7.35 | 7.61 | 11.31 | 🟢 |
| Motorizados - Q58 | 3.15 | 3.31 | 2.27 | 3.27 | 5.05 | 3.88 | 🔴 |
| Domiciliarios VIDEO - API | 7.52 | 5.15 | 5.56 | 6.60 | 7.99 | 8.20 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 8.32 | 7.73 | 6.19 | 6.23 | 4.39 | 9.42 | 🟢 |
| Domiciliarios - API | 7.77 | 5.16 | 6.93 | 7.80 | 10.04 | 7.26 | 🔴 |
| RADIO - Fincas | 2.36 | 4.19 | 4.43 | 3.99 | 2.12 | 4.74 | 🟢 |
| Motorizados - API | 7.34 | 4.76 | 7.24 | 6.86 | 6.34 | 6.70 | 🟢 |
| CAPI Purchase · V10 2X | — | — | — | — | 1.35 | 2.73 | 🟢 |
| CAPI Purchase · Q58 MAX | — | — | — | — | 3.14 | 4.40 | 🟢 |
| Domiciliarios Q58 - | 2.76 | 1.83 | 4.17 | 2.77 | 3.67 | 3.28 | 🟡 |
| CAPI Purchase · Impermeables | — | — | — | — | 1.34 | 0.63 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.65 | 4.97 | 6.47 | 6.56 | 6.56 | 4.62 | 🔴 |
| RADIO - Moteros | 3.21 | 3.33 | 5.04 | 5.02 | 6.47 | 3.13 | 🔴 |
| TEST Creativos - API | 6.46 | 3.36 | 8.07 | 4.93 | 6.28 | 5.84 | 🟡 |
| CAPI Nativo · Q58 MAX | — | — | — | — | — | 5.73 |  |
| CAPI Nativo · V10 2X | — | — | — | — | — | — |  |
| CAPI Nativo · Impermeables | — | — | — | — | — | — |  |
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
| 2026-12-01 | $486,346 | 690 | $705 | $3,233 | 4.59 | $621,279 |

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
