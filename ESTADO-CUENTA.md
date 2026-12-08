# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-07 19:00 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$318,201** |
| gastado hoy (hasta las 18h) | $512,282 |
| presupuesto activo | $515,000/día |
| cierre proyectado del día | $672,762 |
| saldo proyectado a medianoche | $157,721 |
| objetivo (cubrir un día de 143% + colchón) | $756,450 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–18:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-03 | $566,547 | 699 | **$811** | $3,361 | 4.15 |
| 2026-12-04 | $400,097 | 464 | **$862** | $4,488 | 5.20 |
| 2026-12-05 | $467,187 | 516 | **$905** | $4,457 | 4.92 |
| 2026-12-06 | $559,568 | 541 | **$1,034** | $4,070 | 3.93 |
| 2026-12-07 **HOY** | $512,282 | 455 | **$1,126** | $4,043 | 3.59 |

🟠 Hoy va 9% más caro que ayer a la misma hora ($1,126 vs $1,034).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,126  =  $ 4,043  ÷  3.59
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,043 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.59 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $68,000 | $57,371 | 84% | 33 | $1,739 | 2.29 |
| Motorizados - INTER | $50,000 | $45,882 | 92% | 62 | $740 | 6.36 |
| Domiciliarios - Expancion - INTER | $50,000 | $43,463 | 87% | 31 | $1,402 | 2.26 |
| Domiciliarios VIDEO Q58 - | $44,000 | $39,103 | 89% | 27 | $1,448 | 2.73 |
| Motorizados - Q58 | $41,000 | $32,806 | 80% | 16 | $2,050 | 1.78 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $34,000 | $30,589 | 90% | 11 | $2,781 | 1.04 |
| Domiciliarios - Expancion - Q58 | $36,000 | $27,288 | 76% | 42 | $650 | 5.09 |
| Domiciliarios VIDEO - API | $28,000 | $25,031 | 89% | 39 | $642 | 6.05 |
| CAPI Nativo · Impermeables | $0 | $23,811 | — | 12 | $1,984 | 3.76 |
| Domiciliarios INTER - API | $31,000 | $23,373 | 75% | 37 | $632 | 4.64 |
| Domiciliarios - API | $26,000 | $22,944 | 88% | 25 | $918 | 5.22 |
| CAPI Nativo · Q58 MAX | $0 | $22,913 | — | 19 | $1,206 | 7.72 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $21,227 | 85% | 32 | $663 | 4.66 |
| RADIO - Fincas | $20,000 | $17,989 | 90% | 8 | $2,249 | 2.01 |
| Motorizados - API | $16,000 | $14,979 | 94% | 23 | $651 | 6.87 |
| TEST Creativos - API | $12,000 | $12,155 | 101% | 11 | $1,105 | 4.82 |
| CAPI Nativo · V10 2X | $0 | $12,027 | — | 6 | $2,004 | 3.63 |
| Domiciliarios Q58 - | $12,000 | $11,135 | 93% | 9 | $1,237 | 4.64 |
| RADIO - Moteros | $12,000 | $10,419 | 87% | 2 | $5,210 | 0.91 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $10,206 | 102% | 10 | $1,021 | 3.12 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $7,571 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $512,282 | 455 | **$1,126** | $2,402 | **47%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$20,697**/pedido |
| utilidad estimada de lo que va del día | **$218,109** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-02 | 12-03 | 12-04 | 12-05 | 12-06 | 12-07 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $1,566 | $1,473 | $1,801 | $1,429 | $2,046 | $1,739 | 🟢 |
| Motorizados - INTER | $568 | $633 | $770 | $826 | $918 | $740 | 🟢 |
| Domiciliarios - Expancion - INTER | $841 | $1,005 | $1,003 | $879 | $1,091 | $1,402 | 🔴 |
| Domiciliarios VIDEO Q58 - | $789 | $1,101 | $1,065 | $1,718 | $1,214 | $1,448 | 🔴 |
| Motorizados - Q58 | $737 | $906 | $922 | $793 | $1,120 | $2,050 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,046 | $1,885 | $4,173 | $2,989 | $2,451 | $2,781 | 🟡 |
| Domiciliarios - Expancion - Q58 | $251 | $418 | $395 | $449 | $470 | $650 | 🔴 |
| Domiciliarios VIDEO - API | $558 | $499 | $691 | $679 | $643 | $642 | 🟡 |
| CAPI Nativo · Impermeables | $490 | $4,379 | $1,186 | $1,525 | $3,146 | $1,984 | 🟢 |
| Domiciliarios INTER - API | $329 | $405 | $673 | $457 | $508 | $632 | 🔴 |
| Domiciliarios - API | $704 | $908 | $803 | $721 | $677 | $918 | 🔴 |
| CAPI Nativo · Q58 MAX | $720 | $631 | $565 | $681 | $961 | $1,206 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $408 | $471 | $748 | $549 | $662 | $663 | 🟡 |
| RADIO - Fincas | $1,075 | $2,116 | $2,355 | $934 | $1,690 | $2,249 | 🔴 |
| Motorizados - API | $752 | $876 | $513 | $762 | $582 | $651 | 🟡 |
| TEST Creativos - API | $749 | $1,548 | $845 | $1,282 | $1,626 | $1,105 | 🟢 |
| CAPI Nativo · V10 2X | $1,098 | $1,706 | $1,769 | $1,754 | $1,867 | $2,004 | 🟡 |
| Domiciliarios Q58 - | $1,122 | $2,645 | $1,502 | $1,725 | $1,513 | $1,237 | 🟢 |
| RADIO - Moteros | $2,519 | $2,468 | $950 | $3,065 | $2,306 | $5,210 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $832 | $1,221 | $1,194 | $668 | $715 | $1,021 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | — | $960 | — | $3,411 | $4,912 | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-02 | 12-03 | 12-04 | 12-05 | 12-06 | 12-07 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | 2.41 | 2.34 | 2.82 | 2.69 | 1.91 | 2.29 | 🟢 |
| Motorizados - INTER | 11.20 | 6.88 | 7.00 | 5.78 | 4.53 | 6.36 | 🟢 |
| Domiciliarios - Expancion - INTER | 3.24 | 2.58 | 3.44 | 2.82 | 2.61 | 2.26 | 🟡 |
| Domiciliarios VIDEO Q58 - | 4.05 | 2.58 | 3.99 | 2.31 | 2.96 | 2.73 | 🟡 |
| Motorizados - Q58 | 3.80 | 3.22 | 4.30 | 4.02 | 3.09 | 1.78 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.76 | 1.81 | 1.19 | 1.27 | 1.50 | 1.04 | 🔴 |
| Domiciliarios - Expancion - Q58 | 15.42 | 5.77 | 7.05 | 6.61 | 5.74 | 5.09 | 🟡 |
| Domiciliarios VIDEO - API | 7.94 | 6.93 | 7.05 | 6.72 | 6.73 | 6.05 | 🟡 |
| CAPI Nativo · Impermeables | 14.39 | 1.79 | 7.14 | 4.65 | 1.93 | 3.76 | 🟢 |
| Domiciliarios INTER - API | 11.36 | 6.22 | 4.29 | 6.02 | 5.26 | 4.64 | 🟡 |
| Domiciliarios - API | 6.99 | 4.58 | 6.61 | 8.50 | 8.74 | 5.22 | 🔴 |
| CAPI Nativo · Q58 MAX | 9.25 | 6.49 | 9.20 | 7.93 | 6.09 | 7.72 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 9.02 | 6.02 | 4.25 | 5.32 | 4.41 | 4.66 | 🟢 |
| RADIO - Fincas | 4.38 | 1.94 | 2.46 | 4.55 | 2.87 | 2.01 | 🔴 |
| Motorizados - API | 6.87 | 4.91 | 12.08 | 8.19 | 9.70 | 6.87 | 🔴 |
| TEST Creativos - API | 5.74 | 2.67 | 5.95 | 4.38 | 3.89 | 4.82 | 🟢 |
| CAPI Nativo · V10 2X | 8.77 | 4.56 | 4.15 | 3.28 | 3.09 | 3.63 | 🟢 |
| Domiciliarios Q58 - | 3.40 | 1.47 | 4.18 | 3.25 | 3.79 | 4.64 | 🟢 |
| RADIO - Moteros | 3.01 | 2.34 | 6.94 | 1.91 | 2.30 | 0.91 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.99 | 2.40 | 3.57 | 5.36 | 4.51 | 3.12 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | — | 10.31 | — | 2.62 | 1.91 | — | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-01 | $486,484 | 690 | $705 | $3,234 | 4.59 | $621,141 |
| 2026-12-02 | $572,916 | 792 | $723 | $3,792 | 5.24 | $698,445 |
| 2026-12-03 | $801,947 | 1009 | $795 | $3,418 | 4.30 | $817,754 |
| 2026-12-04 | $530,230 | 616 | $861 | $4,547 | 5.28 | $458,607 |
| 2026-12-05 | $620,008 | 700 | $886 | $4,096 | 4.62 | $503,670 |
| 2026-12-06 | $727,707 | 724 | $1,005 | $4,007 | 3.99 | $434,497 |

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
