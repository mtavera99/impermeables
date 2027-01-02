# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2027-01-02 03:45 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$931,431** |
| gastado hoy (hasta las 3h) | $9,745 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $309,172 |
| saldo proyectado a medianoche | $632,004 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–3:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-29 | $9,960 | 13 | **$766** | $3,218 | 4.20 |
| 2026-12-30 | $13,704 | 30 | **$457** | $2,561 | 5.61 |
| 2026-12-31 | $15,775 | 25 | **$631** | $1,998 | 3.17 |
| 2027-01-01 | $24,927 | 46 | **$542** | $610 | 1.13 |
| 2027-01-02 **HOY** | $9,745 | 23 | **$424** | $1,648 | 3.89 |

🟢 **Hoy va mejor que ayer a la misma hora** ($424 vs $542).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   424  =  $ 1,648  ÷  3.89
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $1,648 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.89 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| Domiciliarios VIDEO - API | $21,000 | $1,485 | 7% | 3 | $495 | 7.16 |
| Domiciliarios VIDEO INTER - API | $35,000 | $1,373 | 4% | 3 | $458 | 5.14 |
| Domiciliarios VIDEO Q58 - | $40,500 | $1,144 | 3% | 1 | $1,144 | 0.98 |
| Motorizados - INTER | $35,000 | $1,046 | 3% | 4 | $262 | 6.40 |
| Domiciliarios - Expancion - INTER | $28,000 | $953 | 3% | 4 | $238 | 3.26 |
| Motorizados - Q58 | $34,500 | $939 | 3% | 1 | $939 | 1.45 |
| Domiciliarios INTER - API | $18,000 | $658 | 4% | 1 | $658 | 1.72 |
| Domiciliarios - API | $10,000 | $428 | 4% | 1 | $428 | 8.47 |
| TEST Creativos - API | $7,000 | $358 | 5% | 1 | $358 | 14.49 |
| CAPI Nativo · V10 2X | $0 | $331 | — | 2 | $166 | 12.05 |
| Domiciliarios Q58 - | $10,500 | $233 | 2% | 1 | $233 | 7.19 |
| Motorizados - API | $5,000 | $173 | 3% | 1 | $173 | 23.26 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $155 | 3% | 0 | — | 0.00 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $147 | 3% | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $6,500 | $143 | 2% | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $143 | — | 0 | — | 0.00 |
| CAPI Nativo · Q58 MAX | $0 | $36 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $9,745 | 23 | **$424** | $2,402 | **18%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$7,789**/pedido |
| utilidad estimada de lo que va del día | **$27,176** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | 01-02 | |
|---|---|---|---|---|---|---|---|
| Domiciliarios VIDEO - API | $571 | $811 | $648 | $631 | $516 | $495 | 🟡 |
| Domiciliarios VIDEO INTER - API | $765 | $951 | $700 | $1,009 | $729 | $458 | 🟢 |
| Domiciliarios VIDEO Q58 - | $697 | $735 | $638 | $944 | $1,171 | $1,144 | 🟡 |
| Motorizados - INTER | $723 | $654 | $589 | $699 | $435 | $262 | 🟢 |
| Domiciliarios - Expancion - INTER | $503 | $663 | $722 | $634 | $659 | $238 | 🟢 |
| Motorizados - Q58 | $985 | $1,009 | $633 | $787 | $745 | $939 | 🔴 |
| Domiciliarios INTER - API | $578 | $408 | $479 | $623 | $290 | $658 | 🔴 |
| Domiciliarios - API | $560 | $572 | $392 | $485 | $550 | $428 | 🟢 |
| TEST Creativos - API | $1,423 | $1,253 | $1,565 | $804 | $921 | $358 | 🟢 |
| CAPI Nativo · V10 2X | $2,039 | $1,473 | $1,733 | $2,073 | $1,444 | $166 | 🟢 |
| Domiciliarios Q58 - | $1,020 | $1,596 | $773 | $1,085 | $722 | $233 | 🟢 |
| Motorizados - API | $649 | $890 | $697 | $555 | $474 | $173 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $2,262 | $3,128 | $1,641 | $4,448 | $805 | — | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $622 | $672 | $962 | $880 | $2,652 | — | 🔴 |
| Domiciliarios - Expancion - Q58 | $371 | $374 | $223 | $295 | $385 | — | 🔴 |
| CAPI Nativo · Impermeables | $4,811 | $1,839 | — | $4,240 | $753 | — | 🟢 |
| CAPI Nativo · Q58 MAX | $12,877 | $3,951 | $3,866 | $4,469 | $1,916 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | 01-02 | |
|---|---|---|---|---|---|---|---|
| Domiciliarios VIDEO - API | 8.55 | 4.81 | 5.17 | 5.58 | 5.12 | 7.16 | 🟢 |
| Domiciliarios VIDEO INTER - API | 4.32 | 3.43 | 4.74 | 2.72 | 3.07 | 5.14 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.37 | 2.98 | 3.42 | 1.61 | 1.01 | 0.98 | 🟡 |
| Motorizados - INTER | 3.93 | 4.22 | 4.64 | 3.25 | 4.28 | 6.40 | 🟢 |
| Domiciliarios - Expancion - INTER | 3.21 | 2.65 | 2.52 | 1.82 | 1.32 | 3.26 | 🟢 |
| Motorizados - Q58 | 2.05 | 2.11 | 3.28 | 1.58 | 1.44 | 1.45 | 🟡 |
| Domiciliarios INTER - API | 2.98 | 4.00 | 3.45 | 2.02 | 3.41 | 1.72 | 🔴 |
| Domiciliarios - API | 8.09 | 7.22 | 10.18 | 6.51 | 5.10 | 8.47 | 🟢 |
| TEST Creativos - API | 2.79 | 2.83 | 2.15 | 2.95 | 2.61 | 14.49 | 🟢 |
| CAPI Nativo · V10 2X | 1.51 | 2.76 | 2.04 | 0.93 | 1.06 | 12.05 | 🟢 |
| Domiciliarios Q58 - | 3.11 | 1.66 | 3.63 | 1.48 | 2.02 | 7.19 | 🟢 |
| Motorizados - API | 8.89 | 4.85 | 6.52 | 6.53 | 7.40 | 23.26 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 1.39 | 1.10 | 1.67 | 0.59 | 2.88 | — | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 5.36 | 5.04 | 3.04 | 2.89 | 0.91 | — | 🔴 |
| Domiciliarios - Expancion - Q58 | 6.27 | 5.21 | 9.29 | 6.89 | 3.83 | — | 🔴 |
| CAPI Nativo · Impermeables | 1.63 | 4.41 | — | 2.02 | 6.63 | — | 🟢 |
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
| 2027-01-01 | $305,929 | 450 | $680 | $1,549 | 2.28 | $416,435 |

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
