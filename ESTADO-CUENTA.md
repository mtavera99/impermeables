# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-02 21:38 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$274,504** |
| gastado hoy (hasta las 21h) | $511,212 |
| presupuesto activo | $523,000/día |
| cierre proyectado del día | $543,630 |
| saldo proyectado a medianoche | $242,086 |
| objetivo (cubrir un día de 143% + colchón) | $767,890 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–21:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-11-28 | $448,441 | 518 | **$866** | $3,690 | 4.26 |
| 2026-11-29 | $560,476 | 681 | **$823** | $3,599 | 4.37 |
| 2026-11-30 | $511,399 | 652 | **$784** | $3,863 | 4.92 |
| 2026-12-01 | $447,307 | 623 | **$718** | $3,267 | 4.55 |
| 2026-12-02 **HOY** | $511,212 | 712 | **$718** | $3,870 | 5.39 |

🟠 Hoy va 0% más caro que ayer a la misma hora ($718 vs $718).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   718  =  $ 3,870  ÷  5.39
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,870 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 5.39 | 5,33 | 🟢 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $68,000 | $47,318 | 70% | 29 | $1,632 | 2.45 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $48,000 | $39,945 | 83% | 21 | $1,902 | 1.97 |
| Motorizados - INTER | $43,000 | $33,883 | 79% | 61 | $555 | 11.87 |
| Domiciliarios - Expancion - Q58 | $36,000 | $32,521 | 90% | 133 | $245 | 16.27 |
| Domiciliarios - Expancion - INTER | $42,000 | $32,171 | 77% | 39 | $825 | 3.45 |
| Domiciliarios VIDEO Q58 - | $37,000 | $31,794 | 86% | 40 | $795 | 4.11 |
| CAPI Purchase · Radios Baofeng BF-777S | $0 | $31,788 | — | 5 | $6,358 | 0.53 |
| Domiciliarios INTER - API | $31,000 | $29,666 | 96% | 91 | $326 | 11.52 |
| Motorizados - Q58 | $35,000 | $28,064 | 80% | 36 | $780 | 3.76 |
| Domiciliarios VIDEO - API | $28,000 | $24,010 | 86% | 43 | $558 | 8.16 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $22,124 | 88% | 56 | $395 | 9.45 |
| Domiciliarios - API | $26,000 | $21,328 | 82% | 32 | $666 | 7.62 |
| RADIO - Fincas | $25,000 | $21,063 | 84% | 21 | $1,003 | 4.88 |
| CAPI Purchase · V10 2X | $0 | $19,395 | — | 16 | $1,212 | 2.73 |
| Motorizados - API | $16,000 | $19,320 | 121% | 24 | $805 | 6.47 |
| CAPI Purchase · Q58 MAX | $0 | $16,715 | — | 21 | $796 | 4.42 |
| CAPI Purchase · Impermeables | $0 | $14,063 | — | 3 | $4,688 | 0.63 |
| Domiciliarios Q58 - | $18,000 | $13,301 | 74% | 12 | $1,108 | 3.56 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $15,000 | $11,816 | 79% | 13 | $909 | 4.67 |
| RADIO - Moteros | $12,000 | $11,408 | 95% | 3 | $3,803 | 2.00 |
| TEST Creativos - API | $18,000 | $9,196 | 51% | 10 | $920 | 5.56 |
| CAPI Nativo · Q58 MAX | $0 | $236 | — | 0 | — | 0.00 |
| CAPI Nativo · V10 2X | $0 | $59 | — | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $28 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $511,212 | 709 | **$721** | $2,402 | **30%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$13,254**/pedido |
| utilidad estimada de lo que va del día | **$626,913** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 11-27 | 11-28 | 11-29 | 11-30 | 12-01 | 12-02 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $1,550 | $1,370 | $1,494 | $1,279 | $1,041 | $1,632 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,698 | $1,566 | $2,482 | $1,856 | $1,484 | $1,902 | 🔴 |
| Motorizados - INTER | $660 | $550 | $815 | $662 | $535 | $555 | 🟡 |
| Domiciliarios - Expancion - Q58 | $322 | $360 | $450 | $350 | $336 | $245 | 🟢 |
| Domiciliarios - Expancion - INTER | $1,013 | $655 | $699 | $708 | $786 | $825 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,195 | $1,262 | $967 | $779 | $702 | $795 | 🟡 |
| CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | — | $6,358 |  |
| Domiciliarios INTER - API | $465 | $531 | $424 | $426 | $356 | $326 | 🟢 |
| Motorizados - Q58 | $833 | $830 | $1,158 | $943 | $570 | $780 | 🔴 |
| Domiciliarios VIDEO - API | $623 | $890 | $836 | $779 | $608 | $558 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $411 | $417 | $500 | $544 | $474 | $395 | 🟢 |
| Domiciliarios - API | $749 | $1,050 | $813 | $723 | $565 | $666 | 🔴 |
| RADIO - Fincas | $1,748 | $1,009 | $1,023 | $1,247 | $1,813 | $1,003 | 🟢 |
| CAPI Purchase · V10 2X | — | — | — | — | $3,411 | $1,212 | 🟢 |
| Motorizados - API | $740 | $1,097 | $794 | $818 | $796 | $805 | 🟡 |
| CAPI Purchase · Q58 MAX | — | — | — | — | $1,752 | $796 | 🟢 |
| CAPI Purchase · Impermeables | — | — | — | — | $2,408 | $4,688 | 🔴 |
| Domiciliarios Q58 - | $1,279 | $1,775 | $749 | $1,274 | $864 | $1,108 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $867 | $828 | $673 | $768 | $652 | $909 | 🔴 |
| RADIO - Moteros | $2,398 | $2,070 | $1,407 | $1,411 | $1,185 | $3,803 | 🔴 |
| TEST Creativos - API | $780 | $1,443 | $597 | $1,197 | $796 | $920 | 🔴 |
| CAPI Nativo · Q58 MAX | — | — | — | — | — | — |  |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 11-27 | 11-28 | 11-29 | 11-30 | 12-01 | 12-02 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | 2.59 | 2.44 | 2.36 | 3.08 | 2.32 | 2.45 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.88 | 1.91 | 1.33 | 2.05 | 1.97 | 1.97 | 🟡 |
| Motorizados - INTER | 9.36 | 10.17 | 7.01 | 8.39 | 9.89 | 11.87 | 🟢 |
| Domiciliarios - Expancion - Q58 | 9.84 | 10.45 | 6.77 | 8.67 | 8.65 | 16.27 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.55 | 3.64 | 3.55 | 3.52 | 3.12 | 3.45 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.53 | 2.38 | 3.34 | 4.53 | 4.48 | 4.11 | 🟡 |
| CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | — | 0.53 |  |
| Domiciliarios INTER - API | 7.33 | 6.32 | 7.48 | 7.35 | 7.61 | 11.52 | 🟢 |
| Motorizados - Q58 | 3.15 | 3.31 | 2.27 | 3.27 | 5.05 | 3.76 | 🔴 |
| Domiciliarios VIDEO - API | 7.52 | 5.15 | 5.56 | 6.60 | 7.99 | 8.16 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 8.32 | 7.73 | 6.19 | 6.23 | 4.40 | 9.45 | 🟢 |
| Domiciliarios - API | 7.77 | 5.16 | 6.93 | 7.80 | 10.04 | 7.62 | 🔴 |
| RADIO - Fincas | 2.36 | 4.19 | 4.43 | 3.99 | 2.12 | 4.88 | 🟢 |
| CAPI Purchase · V10 2X | — | — | — | — | 1.35 | 2.73 | 🟢 |
| Motorizados - API | 7.34 | 4.76 | 7.24 | 6.86 | 6.34 | 6.47 | 🟡 |
| CAPI Purchase · Q58 MAX | — | — | — | — | 3.14 | 4.42 | 🟢 |
| CAPI Purchase · Impermeables | — | — | — | — | 1.34 | 0.63 | 🔴 |
| Domiciliarios Q58 - | 2.76 | 1.83 | 4.17 | 2.77 | 3.67 | 3.56 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.65 | 4.97 | 6.47 | 6.56 | 6.56 | 4.67 | 🔴 |
| RADIO - Moteros | 3.21 | 3.33 | 5.04 | 5.02 | 6.47 | 2.00 | 🔴 |
| TEST Creativos - API | 6.46 | 3.36 | 8.07 | 4.93 | 6.28 | 5.56 | 🟡 |
| CAPI Nativo · Q58 MAX | — | — | — | — | — | — |  |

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
| 2026-12-01 | $486,309 | 690 | $705 | $3,233 | 4.59 | $621,316 |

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
