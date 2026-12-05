# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-05 03:01 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$380,786** |
| gastado hoy (hasta las 2h) | $7,331 |
| presupuesto activo | $523,000/día |
| cierre proyectado del día | $656,102 |
| saldo proyectado a medianoche | $-267,984 |
| objetivo (cubrir un día de 143% + colchón) | $767,890 |

### 🔴 RECARGAR $379,773 — entra en zona de freno a las 17:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–2:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-01 | $9,919 | 15 | **$661** | $2,643 | 4.00 |
| 2026-12-02 | $8,615 | 16 | **$538** | $4,162 | 7.73 |
| 2026-12-03 | $8,050 | 24 | **$335** | $3,694 | 11.01 |
| 2026-12-04 | $21,678 | 28 | **$774** | $3,224 | 4.16 |
| 2026-12-05 **HOY** | $7,331 | 9 | **$815** | $4,511 | 5.54 |

🟠 Hoy va 5% más caro que ayer a la misma hora ($815 vs $774).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   815  =  $ 4,511  ÷  5.54
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,511 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 5.54 | 5,33 | 🟢 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | $0 | $955 | — | 3 | $318 | 15.71 |
| RADIO - Seguridad / Negocios | $68,000 | $844 | 1% | 1 | $844 | 4.72 |
| Domiciliarios - Expancion - INTER | $42,000 | $705 | 2% | 1 | $705 | 4.98 |
| Motorizados - Q58 | $35,000 | $663 | 2% | 1 | $663 | 5.68 |
| Domiciliarios VIDEO Q58 - | $37,000 | $513 | 1% | 1 | $513 | 8.00 |
| Motorizados - INTER | $43,000 | $369 | 1% | 0 | — | 0.00 |
| Domiciliarios - API | $26,000 | $364 | 1% | 1 | $364 | 18.87 |
| Domiciliarios VIDEO - API | $28,000 | $352 | 1% | 0 | — | 0.00 |
| Domiciliarios INTER - API | $31,000 | $328 | 1% | 0 | — | 0.00 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $48,000 | $297 | 1% | 0 | — | 0.00 |
| Domiciliarios Q58 - | $18,000 | $291 | 2% | 0 | — | 0.00 |
| CAPI Nativo · V10 2X | $0 | $254 | — | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $213 | — | 0 | — | 0.00 |
| TEST Creativos - API | $18,000 | $210 | 1% | 0 | — | 0.00 |
| Motorizados - API | $16,000 | $203 | 1% | 0 | — | 0.00 |
| RADIO - Fincas | $25,000 | $183 | 1% | 1 | $183 | 26.32 |
| Domiciliarios - Expancion - Q58 | $36,000 | $182 | 1% | 0 | — | 0.00 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $175 | 1% | 0 | — | 0.00 |
| RADIO - Moteros | $12,000 | $157 | 1% | 0 | — | 0.00 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $15,000 | $73 | 0% | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $7,331 | 9 | **$815** | $2,402 | **34%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$14,973**/pedido |
| utilidad estimada de lo que va del día | **$7,116** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 11-30 | 12-01 | 12-02 | 12-03 | 12-04 | 12-05 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | — | — | $720 | $631 | $560 | $318 | 🟢 |
| RADIO - Seguridad / Negocios | $1,279 | $1,042 | $1,566 | $1,473 | $1,778 | $844 | 🟢 |
| Domiciliarios - Expancion - INTER | $708 | $786 | $841 | $1,005 | $999 | $705 | 🟢 |
| Motorizados - Q58 | $943 | $570 | $737 | $906 | $919 | $663 | 🟢 |
| Domiciliarios VIDEO Q58 - | $779 | $702 | $789 | $1,101 | $1,059 | $513 | 🟢 |
| Motorizados - INTER | $662 | $535 | $568 | $633 | $763 | — | 🔴 |
| Domiciliarios - API | $723 | $566 | $704 | $908 | $798 | $364 | 🟢 |
| Domiciliarios VIDEO - API | $779 | $608 | $558 | $499 | $686 | — | 🔴 |
| Domiciliarios INTER - API | $426 | $357 | $329 | $405 | $666 | — | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,856 | $1,484 | $2,046 | $1,885 | $4,132 | — | 🔴 |
| Domiciliarios Q58 - | $1,274 | $864 | $1,122 | $2,645 | $1,496 | — | 🟢 |
| CAPI Nativo · V10 2X | — | — | $1,098 | $1,706 | $1,761 | — | 🟡 |
| CAPI Nativo · Impermeables | — | — | $490 | $4,379 | $1,180 | — | 🟢 |
| TEST Creativos - API | $1,197 | $796 | $749 | $1,548 | $838 | — | 🟢 |
| Motorizados - API | $818 | $796 | $752 | $876 | $508 | — | 🟢 |
| RADIO - Fincas | $1,247 | $1,813 | $1,075 | $2,116 | $2,297 | $183 | 🟢 |
| Domiciliarios - Expancion - Q58 | $350 | $336 | $251 | $418 | $390 | — | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $544 | $475 | $408 | $471 | $739 | — | 🔴 |
| RADIO - Moteros | $1,411 | $1,188 | $2,519 | $2,468 | $935 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $768 | $652 | $832 | $1,221 | $1,183 | — | 🟡 |
| CAPI Nativo · Radios Baofeng BF-777S | — | — | — | $960 | — | — |  |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 11-30 | 12-01 | 12-02 | 12-03 | 12-04 | 12-05 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | — | — | 9.25 | 6.49 | 9.29 | 15.71 | 🟢 |
| RADIO - Seguridad / Negocios | 3.08 | 2.32 | 2.41 | 2.34 | 2.86 | 4.72 | 🟢 |
| Domiciliarios - Expancion - INTER | 3.52 | 3.12 | 3.24 | 2.58 | 3.46 | 4.98 | 🟢 |
| Motorizados - Q58 | 3.27 | 5.05 | 3.80 | 3.22 | 4.32 | 5.68 | 🟢 |
| Domiciliarios VIDEO Q58 - | 4.53 | 4.48 | 4.05 | 2.58 | 4.02 | 8.00 | 🟢 |
| Motorizados - INTER | 8.39 | 9.89 | 11.20 | 6.88 | 7.05 | — | 🟡 |
| Domiciliarios - API | 7.80 | 10.03 | 6.99 | 4.58 | 6.65 | 18.87 | 🟢 |
| Domiciliarios VIDEO - API | 6.60 | 7.98 | 7.94 | 6.93 | 7.12 | — | 🟡 |
| Domiciliarios INTER - API | 7.35 | 7.61 | 11.36 | 6.22 | 4.33 | — | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.05 | 1.97 | 1.76 | 1.81 | 1.21 | — | 🔴 |
| Domiciliarios Q58 - | 2.77 | 3.67 | 3.40 | 1.47 | 4.19 | — | 🟢 |
| CAPI Nativo · V10 2X | — | — | 8.77 | 4.56 | 4.18 | — | 🟡 |
| CAPI Nativo · Impermeables | — | — | 14.39 | 1.79 | 7.22 | — | 🟢 |
| TEST Creativos - API | 4.93 | 6.28 | 5.74 | 2.67 | 5.97 | — | 🟢 |
| Motorizados - API | 6.86 | 6.33 | 6.87 | 4.91 | 12.17 | — | 🟢 |
| RADIO - Fincas | 3.99 | 2.12 | 4.38 | 1.94 | 2.52 | 26.32 | 🟢 |
| Domiciliarios - Expancion - Q58 | 8.67 | 8.65 | 15.42 | 5.77 | 7.14 | — | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 6.23 | 4.39 | 9.02 | 6.02 | 4.29 | — | 🔴 |
| RADIO - Moteros | 5.02 | 6.46 | 3.01 | 2.34 | 7.04 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 6.56 | 6.56 | 4.99 | 2.40 | 3.60 | — | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | — | — | — | 10.31 | — | — |  |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-11-29 | $592,173 | 727 | $815 | $3,579 | 4.39 | $574,847 |
| 2026-11-30 | $537,234 | 697 | $771 | $3,834 | 4.97 | $581,628 |
| 2026-12-01 | $486,484 | 690 | $705 | $3,234 | 4.59 | $621,141 |
| 2026-12-02 | $572,916 | 792 | $723 | $3,792 | 5.24 | $698,445 |
| 2026-12-03 | $801,936 | 1009 | $795 | $3,418 | 4.30 | $817,765 |
| 2026-12-04 | $525,333 | 616 | $853 | $4,550 | 5.34 | $463,504 |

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
