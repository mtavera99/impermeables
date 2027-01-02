# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2027-01-02 02:45 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$933,501** |
| gastado hoy (hasta las 2h) | $7,814 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $309,610 |
| saldo proyectado a medianoche | $631,704 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–2:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-29 | $8,418 | 11 | **$765** | $3,181 | 4.16 |
| 2026-12-30 | $11,548 | 22 | **$525** | $2,519 | 4.80 |
| 2026-12-31 | $13,818 | 22 | **$628** | $1,984 | 3.16 |
| 2027-01-01 | $22,066 | 44 | **$502** | $611 | 1.22 |
| 2027-01-02 **HOY** | $7,814 | 19 | **$411** | $1,612 | 3.92 |

🟢 **Hoy va mejor que ayer a la misma hora** ($411 vs $502).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   411  =  $ 1,612  ÷  3.92
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $1,612 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.92 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| Domiciliarios VIDEO - API | $21,000 | $1,169 | 6% | 2 | $584 | 5.83 |
| Domiciliarios VIDEO INTER - API | $35,000 | $1,122 | 3% | 3 | $374 | 6.49 |
| Domiciliarios VIDEO Q58 - | $40,500 | $841 | 2% | 1 | $841 | 1.18 |
| Domiciliarios - Expancion - INTER | $28,000 | $816 | 3% | 4 | $204 | 3.78 |
| Motorizados - Q58 | $34,500 | $809 | 2% | 0 | — | 0.00 |
| Motorizados - INTER | $35,000 | $795 | 2% | 3 | $265 | 6.10 |
| Domiciliarios INTER - API | $18,000 | $521 | 3% | 1 | $521 | 2.29 |
| Domiciliarios - API | $10,000 | $352 | 4% | 0 | — | 0.00 |
| CAPI Nativo · V10 2X | $0 | $308 | — | 2 | $154 | 13.25 |
| TEST Creativos - API | $7,000 | $230 | 3% | 1 | $230 | 18.18 |
| Domiciliarios Q58 - | $10,500 | $182 | 2% | 1 | $182 | 8.26 |
| Motorizados - API | $5,000 | $145 | 3% | 1 | $145 | 30.30 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $141 | 3% | 0 | — | 0.00 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $138 | 3% | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $127 | — | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $6,500 | $100 | 2% | 0 | — | 0.00 |
| CAPI Nativo · Q58 MAX | $0 | $18 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $7,814 | 19 | **$411** | $2,402 | **17%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$7,560**/pedido |
| utilidad estimada de lo que va del día | **$22,686** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | 01-02 | |
|---|---|---|---|---|---|---|---|
| Domiciliarios VIDEO - API | $571 | $811 | $648 | $631 | $516 | $584 | 🟡 |
| Domiciliarios VIDEO INTER - API | $765 | $951 | $700 | $1,009 | $729 | $374 | 🟢 |
| Domiciliarios VIDEO Q58 - | $697 | $735 | $638 | $944 | $1,171 | $841 | 🟢 |
| Domiciliarios - Expancion - INTER | $503 | $663 | $722 | $634 | $659 | $204 | 🟢 |
| Motorizados - Q58 | $985 | $1,009 | $633 | $787 | $745 | — | 🟢 |
| Motorizados - INTER | $723 | $654 | $589 | $699 | $435 | $265 | 🟢 |
| Domiciliarios INTER - API | $578 | $408 | $479 | $623 | $290 | $521 | 🔴 |
| Domiciliarios - API | $560 | $572 | $392 | $485 | $550 | — | 🟡 |
| CAPI Nativo · V10 2X | $2,039 | $1,473 | $1,733 | $2,073 | $1,444 | $154 | 🟢 |
| TEST Creativos - API | $1,423 | $1,253 | $1,565 | $804 | $921 | $230 | 🟢 |
| Domiciliarios Q58 - | $1,020 | $1,596 | $773 | $1,085 | $722 | $182 | 🟢 |
| Motorizados - API | $649 | $890 | $697 | $555 | $473 | $145 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $622 | $672 | $962 | $880 | $2,650 | — | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $2,262 | $3,128 | $1,641 | $4,448 | $805 | — | 🟢 |
| CAPI Nativo · Impermeables | $4,811 | $1,839 | — | $4,240 | $752 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | $371 | $374 | $223 | $295 | $385 | — | 🔴 |
| CAPI Nativo · Q58 MAX | $12,877 | $3,951 | $3,866 | $4,469 | $1,916 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | 01-02 | |
|---|---|---|---|---|---|---|---|
| Domiciliarios VIDEO - API | 8.55 | 4.81 | 5.17 | 5.58 | 5.12 | 5.83 | 🟢 |
| Domiciliarios VIDEO INTER - API | 4.32 | 3.43 | 4.74 | 2.72 | 3.07 | 6.49 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.37 | 2.98 | 3.42 | 1.61 | 1.01 | 1.18 | 🟢 |
| Domiciliarios - Expancion - INTER | 3.21 | 2.65 | 2.52 | 1.82 | 1.32 | 3.78 | 🟢 |
| Motorizados - Q58 | 2.05 | 2.11 | 3.28 | 1.58 | 1.44 | — | 🟡 |
| Motorizados - INTER | 3.93 | 4.22 | 4.64 | 3.25 | 4.29 | 6.10 | 🟢 |
| Domiciliarios INTER - API | 2.98 | 4.00 | 3.45 | 2.02 | 3.41 | 2.29 | 🔴 |
| Domiciliarios - API | 8.09 | 7.22 | 10.18 | 6.51 | 5.11 | — | 🔴 |
| CAPI Nativo · V10 2X | 1.51 | 2.76 | 2.04 | 0.93 | 1.06 | 13.25 | 🟢 |
| TEST Creativos - API | 2.79 | 2.83 | 2.15 | 2.95 | 2.61 | 18.18 | 🟢 |
| Domiciliarios Q58 - | 3.11 | 1.66 | 3.63 | 1.48 | 2.02 | 8.26 | 🟢 |
| Motorizados - API | 8.89 | 4.85 | 6.52 | 6.53 | 7.41 | 30.30 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 5.36 | 5.04 | 3.04 | 2.89 | 0.91 | — | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 1.39 | 1.10 | 1.67 | 0.59 | 2.88 | — | 🟢 |
| CAPI Nativo · Impermeables | 1.63 | 4.41 | — | 2.02 | 6.64 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | 6.27 | 5.21 | 9.29 | 6.89 | 3.83 | — | 🔴 |
| CAPI Nativo · Q58 MAX | 0.55 | 2.18 | 1.81 | 0.95 | 3.27 | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-27 | $465,984 | 432 | $1,079 | $3,002 | 2.78 | $227,486 |
| 2026-12-28 | $416,125 | 429 | $970 | $2,850 | 2.94 | $272,529 |
| 2026-12-29 | $427,390 | 477 | $896 | $2,888 | 3.22 | $338,316 |
| 2026-12-30 | $335,784 | 441 | $761 | $2,758 | 3.62 | $372,133 |
| 2026-12-31 | $333,629 | 351 | $951 | $1,877 | 1.97 | $229,815 |
| 2027-01-01 | $305,848 | 450 | $680 | $1,549 | 2.28 | $416,516 |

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
