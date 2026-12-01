# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-01 02:53 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$267,521** |
| gastado hoy (hasta las 2h) | $9,360 |
| presupuesto activo | $470,000/día |
| cierre proyectado del día | $555,016 |
| saldo proyectado a medianoche | $-278,134 |
| objetivo (cubrir un día de 143% + colchón) | $692,100 |

### 🔴 RECARGAR $415,219 — entra en zona de freno a las 13:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–2:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-11-27 | $5,896 | 12 | **$491** | $3,725 | 7.58 |
| 2026-11-28 | $9,414 | 13 | **$724** | $2,959 | 4.09 |
| 2026-11-29 | $17,633 | 18 | **$980** | $2,589 | 2.64 |
| 2026-11-30 | $15,175 | 26 | **$584** | $3,487 | 5.97 |
| 2026-12-01 **HOY** | $9,360 | 13 | **$720** | $2,632 | 3.66 |

🟠 Hoy va 23% más caro que ayer a la misma hora ($720 vs $584).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   720  =  $ 2,632  ÷  3.66
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $2,632 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.66 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| Domiciliarios - Expancion - INTER | $36,000 | $1,112 | 3% | 3 | $371 | 3.91 |
| Domiciliarios VIDEO Q58 - | $37,000 | $1,060 | 3% | 1 | $1,060 | 1.90 |
| Motorizados - Q58 | $29,000 | $982 | 3% | 1 | $982 | 2.42 |
| Domiciliarios INTER - API | $31,000 | $801 | 3% | 1 | $801 | 3.09 |
| RADIO - Seguridad / Negocios | $58,000 | $662 | 1% | 0 | — | 0.00 |
| Domiciliarios VIDEO - API | $24,000 | $631 | 3% | 0 | — | 0.00 |
| Motorizados - API | $20,000 | $596 | 3% | 0 | — | 0.00 |
| Motorizados - INTER | $36,000 | $554 | 2% | 0 | — | 0.00 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $464 | 2% | 1 | $464 | 5.05 |
| Domiciliarios Q58 - | $15,000 | $416 | 3% | 1 | $416 | 7.87 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $12,000 | $405 | 3% | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $30,000 | $370 | 1% | 2 | $185 | 17.54 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $48,000 | $316 | 1% | 0 | — | 0.00 |
| Domiciliarios - API | $22,000 | $296 | 1% | 2 | $148 | 27.40 |
| RADIO - Fincas | $25,000 | $296 | 1% | 1 | $296 | 10.64 |
| TEST Creativos - API | $10,000 | $210 | 2% | 0 | — | 0.00 |
| RADIO - Moteros | $12,000 | $189 | 2% | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $9,360 | 13 | **$720** | $2,402 | **30%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$13,235**/pedido |
| utilidad estimada de lo que va del día | **$11,508** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 11-26 | 11-27 | 11-28 | 11-29 | 11-30 | 12-01 | |
|---|---|---|---|---|---|---|---|
| Domiciliarios - Expancion - INTER | $692 | $1,013 | $655 | $699 | $706 | $371 | 🟢 |
| Domiciliarios VIDEO Q58 - | $968 | $1,195 | $1,262 | $966 | $777 | $1,060 | 🔴 |
| Motorizados - Q58 | $799 | $833 | $830 | $1,158 | $938 | $982 | 🟡 |
| Domiciliarios INTER - API | $372 | $465 | $531 | $424 | $422 | $801 | 🔴 |
| RADIO - Seguridad / Negocios | $1,484 | $1,550 | $1,370 | $1,493 | $1,261 | — | 🟢 |
| Domiciliarios VIDEO - API | $858 | $623 | $890 | $836 | $773 | — | 🟢 |
| Motorizados - API | $987 | $740 | $1,097 | $792 | $812 | — | 🟡 |
| Motorizados - INTER | $768 | $660 | $550 | $814 | $656 | — | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $465 | $411 | $417 | $500 | $540 | $464 | 🟢 |
| Domiciliarios Q58 - | $1,607 | $1,279 | $1,775 | $749 | $1,271 | $416 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,332 | $867 | $828 | $673 | $761 | — | 🟡 |
| Domiciliarios - Expancion - Q58 | $346 | $322 | $360 | $450 | $347 | $185 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,948 | $1,698 | $1,566 | $2,481 | $1,822 | — | 🟢 |
| Domiciliarios - API | $1,031 | $749 | $1,050 | $812 | $718 | $148 | 🟢 |
| RADIO - Fincas | $1,487 | $1,748 | $1,009 | $1,023 | $1,233 | $296 | 🟢 |
| TEST Creativos - API | $768 | $780 | $1,443 | $597 | $1,187 | — | 🔴 |
| RADIO - Moteros | $1,787 | $2,398 | $2,070 | $1,407 | $1,386 | — | 🟡 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 11-26 | 11-27 | 11-28 | 11-29 | 11-30 | 12-01 | |
|---|---|---|---|---|---|---|---|
| Domiciliarios - Expancion - INTER | 4.11 | 2.55 | 3.64 | 3.55 | 3.53 | 3.91 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.72 | 2.53 | 2.38 | 3.35 | 4.54 | 1.90 | 🔴 |
| Motorizados - Q58 | 3.74 | 3.15 | 3.31 | 2.27 | 3.28 | 2.42 | 🔴 |
| Domiciliarios INTER - API | 9.15 | 7.33 | 6.32 | 7.48 | 7.40 | 3.09 | 🔴 |
| RADIO - Seguridad / Negocios | 2.73 | 2.59 | 2.44 | 2.36 | 3.12 | — | 🟢 |
| Domiciliarios VIDEO - API | 5.94 | 7.52 | 5.15 | 5.56 | 6.67 | — | 🟢 |
| Motorizados - API | 5.34 | 7.34 | 4.76 | 7.24 | 6.92 | — | 🟡 |
| Motorizados - INTER | 8.03 | 9.36 | 10.17 | 7.01 | 8.48 | — | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 6.93 | 8.32 | 7.73 | 6.19 | 6.26 | 5.05 | 🔴 |
| Domiciliarios Q58 - | 2.31 | 2.76 | 1.83 | 4.17 | 2.78 | 7.87 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.33 | 4.65 | 4.97 | 6.47 | 6.60 | — | 🟡 |
| Domiciliarios - Expancion - Q58 | 10.04 | 9.84 | 10.45 | 6.77 | 8.75 | 17.54 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.78 | 1.88 | 1.91 | 1.33 | 2.08 | — | 🟢 |
| Domiciliarios - API | 5.40 | 7.77 | 5.16 | 6.93 | 7.87 | 27.40 | 🟢 |
| RADIO - Fincas | 2.70 | 2.36 | 4.19 | 4.43 | 4.05 | 10.64 | 🟢 |
| TEST Creativos - API | 7.78 | 6.46 | 3.36 | 8.07 | 4.94 | — | 🔴 |
| RADIO - Moteros | 4.24 | 3.21 | 3.33 | 5.04 | 5.10 | — | 🟡 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-11-25 | $333,934 | 429 | $778 | $3,864 | 4.96 | $354,720 |
| 2026-11-26 | $497,533 | 596 | $835 | $4,019 | 4.81 | $459,198 |
| 2026-11-27 | $481,117 | 589 | $817 | $3,778 | 4.63 | $464,378 |
| 2026-11-28 | $459,119 | 543 | $846 | $3,651 | 4.32 | $412,534 |
| 2026-11-29 | $591,955 | 727 | $814 | $3,577 | 4.39 | $575,065 |
| 2026-11-30 | $532,164 | 697 | $764 | $3,826 | 5.01 | $586,698 |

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
