# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2027-01-02 04:45 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$929,039** |
| gastado hoy (hasta las 4h) | $12,247 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $309,095 |
| saldo proyectado a medianoche | $632,191 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–4:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-29 | $11,895 | 15 | **$793** | $3,207 | 4.04 |
| 2026-12-30 | $16,907 | 35 | **$483** | $2,601 | 5.39 |
| 2026-12-31 | $18,771 | 30 | **$626** | $2,029 | 3.24 |
| 2027-01-01 | $27,230 | 52 | **$524** | $614 | 1.17 |
| 2027-01-02 **HOY** | $12,247 | 26 | **$471** | $1,735 | 3.68 |

🟢 **Hoy va mejor que ayer a la misma hora** ($471 vs $524).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   471  =  $ 1,735  ÷  3.68
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $1,735 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.68 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| Domiciliarios VIDEO - API | $21,000 | $1,789 | 9% | 3 | $596 | 5.64 |
| Domiciliarios VIDEO INTER - API | $35,000 | $1,779 | 5% | 4 | $445 | 5.56 |
| Domiciliarios VIDEO Q58 - | $40,500 | $1,387 | 3% | 1 | $1,387 | 0.80 |
| Motorizados - INTER | $35,000 | $1,271 | 4% | 4 | $318 | 5.43 |
| Motorizados - Q58 | $34,500 | $1,217 | 4% | 2 | $608 | 2.39 |
| Domiciliarios - Expancion - INTER | $28,000 | $1,070 | 4% | 4 | $268 | 2.91 |
| Domiciliarios INTER - API | $18,000 | $800 | 4% | 1 | $800 | 1.45 |
| Domiciliarios - API | $10,000 | $556 | 6% | 1 | $556 | 6.90 |
| TEST Creativos - API | $7,000 | $430 | 6% | 1 | $430 | 11.49 |
| CAPI Nativo · Impermeables | $0 | $362 | — | 0 | — | 0.00 |
| CAPI Nativo · V10 2X | $0 | $340 | — | 2 | $170 | 11.17 |
| Motorizados - API | $5,000 | $297 | 6% | 1 | $297 | 16.67 |
| Domiciliarios Q58 - | $10,500 | $272 | 3% | 1 | $272 | 6.02 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $261 | 5% | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $6,500 | $190 | 3% | 1 | $190 | 9.71 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $168 | 3% | 0 | — | 0.00 |
| CAPI Nativo · Q58 MAX | $0 | $58 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $12,247 | 26 | **$471** | $2,402 | **20%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$8,659**/pedido |
| utilidad estimada de lo que va del día | **$29,490** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | 01-02 | |
|---|---|---|---|---|---|---|---|
| Domiciliarios VIDEO - API | $571 | $811 | $648 | $631 | $517 | $596 | 🔴 |
| Domiciliarios VIDEO INTER - API | $765 | $951 | $700 | $1,009 | $729 | $445 | 🟢 |
| Domiciliarios VIDEO Q58 - | $697 | $735 | $638 | $944 | $1,172 | $1,387 | 🔴 |
| Motorizados - INTER | $723 | $654 | $589 | $699 | $435 | $318 | 🟢 |
| Motorizados - Q58 | $985 | $1,009 | $633 | $787 | $745 | $608 | 🟢 |
| Domiciliarios - Expancion - INTER | $503 | $663 | $722 | $634 | $660 | $268 | 🟢 |
| Domiciliarios INTER - API | $578 | $408 | $479 | $623 | $291 | $800 | 🔴 |
| Domiciliarios - API | $560 | $572 | $392 | $485 | $550 | $556 | 🟡 |
| TEST Creativos - API | $1,423 | $1,253 | $1,565 | $804 | $921 | $430 | 🟢 |
| CAPI Nativo · Impermeables | $4,811 | $1,839 | — | $4,240 | $753 | — | 🟢 |
| CAPI Nativo · V10 2X | $2,039 | $1,473 | $1,733 | $2,073 | $1,445 | $170 | 🟢 |
| Motorizados - API | $649 | $890 | $697 | $555 | $474 | $297 | 🟢 |
| Domiciliarios Q58 - | $1,020 | $1,596 | $773 | $1,085 | $723 | $272 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $2,262 | $3,128 | $1,641 | $4,448 | $805 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | $371 | $374 | $223 | $295 | $385 | $190 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $622 | $672 | $962 | $880 | $2,654 | — | 🔴 |
| CAPI Nativo · Q58 MAX | $12,877 | $3,951 | $3,866 | $4,469 | $1,924 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | 01-02 | |
|---|---|---|---|---|---|---|---|
| Domiciliarios VIDEO - API | 8.55 | 4.81 | 5.17 | 5.58 | 5.12 | 5.64 | 🟢 |
| Domiciliarios VIDEO INTER - API | 4.32 | 3.43 | 4.74 | 2.72 | 3.07 | 5.56 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.37 | 2.98 | 3.42 | 1.61 | 1.00 | 0.80 | 🔴 |
| Motorizados - INTER | 3.93 | 4.22 | 4.64 | 3.25 | 4.28 | 5.43 | 🟢 |
| Motorizados - Q58 | 2.05 | 2.11 | 3.28 | 1.58 | 1.44 | 2.39 | 🟢 |
| Domiciliarios - Expancion - INTER | 3.21 | 2.65 | 2.52 | 1.82 | 1.32 | 2.91 | 🟢 |
| Domiciliarios INTER - API | 2.98 | 4.00 | 3.45 | 2.02 | 3.41 | 1.45 | 🔴 |
| Domiciliarios - API | 8.09 | 7.22 | 10.18 | 6.51 | 5.10 | 6.90 | 🟢 |
| TEST Creativos - API | 2.79 | 2.83 | 2.15 | 2.95 | 2.61 | 11.49 | 🟢 |
| CAPI Nativo · Impermeables | 1.63 | 4.41 | — | 2.02 | 6.63 | — | 🟢 |
| CAPI Nativo · V10 2X | 1.51 | 2.76 | 2.04 | 0.93 | 1.06 | 11.17 | 🟢 |
| Motorizados - API | 8.89 | 4.85 | 6.52 | 6.53 | 7.39 | 16.67 | 🟢 |
| Domiciliarios Q58 - | 3.11 | 1.66 | 3.63 | 1.48 | 2.02 | 6.02 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 1.39 | 1.10 | 1.67 | 0.59 | 2.88 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | 6.27 | 5.21 | 9.29 | 6.89 | 3.82 | 9.71 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 5.36 | 5.04 | 3.04 | 2.89 | 0.91 | — | 🔴 |
| CAPI Nativo · Q58 MAX | 0.55 | 2.18 | 1.81 | 0.95 | 3.26 | — | 🟢 |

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
| 2027-01-01 | $306,068 | 450 | $680 | $1,550 | 2.28 | $416,296 |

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
