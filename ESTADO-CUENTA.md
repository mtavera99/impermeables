# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-07 21:01 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$251,161** |
| gastado hoy (hasta las 20h) | $579,726 |
| presupuesto activo | $515,000/día |
| cierre proyectado del día | $658,058 |
| saldo proyectado a medianoche | $172,830 |
| objetivo (cubrir un día de 143% + colchón) | $756,450 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–20:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-03 | $658,367 | 803 | **$820** | $3,348 | 4.08 |
| 2026-12-04 | $454,971 | 512 | **$889** | $4,520 | 5.09 |
| 2026-12-05 | $565,496 | 632 | **$895** | $4,224 | 4.72 |
| 2026-12-06 | $625,635 | 595 | **$1,051** | $4,032 | 3.83 |
| 2026-12-07 **HOY** | $579,726 | 501 | **$1,157** | $4,042 | 3.49 |

🟠 Hoy va 10% más caro que ayer a la misma hora ($1,157 vs $1,051).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,157  =  $ 4,042  ÷  3.49
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,042 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.49 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $68,000 | $65,779 | 97% | 34 | $1,935 | 2.03 |
| Domiciliarios - Expancion - INTER | $50,000 | $49,173 | 98% | 35 | $1,405 | 2.09 |
| Motorizados - INTER | $50,000 | $47,209 | 94% | 63 | $749 | 6.26 |
| Domiciliarios VIDEO Q58 - | $44,000 | $41,900 | 95% | 31 | $1,352 | 2.90 |
| Motorizados - Q58 | $41,000 | $35,572 | 87% | 18 | $1,976 | 1.76 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $34,000 | $33,939 | 100% | 12 | $2,828 | 1.02 |
| CAPI Nativo · Q58 MAX | $0 | $33,491 | — | 29 | $1,155 | 7.72 |
| CAPI Nativo · Impermeables | $0 | $30,996 | — | 13 | $2,384 | 2.91 |
| Domiciliarios - Expancion - Q58 | $36,000 | $28,681 | 80% | 48 | $598 | 5.54 |
| Domiciliarios VIDEO - API | $28,000 | $26,580 | 95% | 42 | $633 | 6.25 |
| Domiciliarios INTER - API | $31,000 | $24,776 | 80% | 38 | $652 | 4.50 |
| Domiciliarios - API | $26,000 | $23,902 | 92% | 26 | $919 | 5.25 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $22,648 | 91% | 36 | $629 | 4.93 |
| RADIO - Fincas | $20,000 | $20,112 | 101% | 10 | $2,011 | 2.22 |
| CAPI Nativo · V10 2X | $0 | $18,330 | — | 8 | $2,291 | 3.14 |
| Motorizados - API | $16,000 | $16,196 | 101% | 23 | $704 | 6.49 |
| TEST Creativos - API | $12,000 | $13,376 | 111% | 13 | $1,029 | 5.04 |
| Domiciliarios Q58 - | $12,000 | $12,312 | 103% | 9 | $1,368 | 3.90 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $12,042 | — | 1 | $12,042 | 0.71 |
| RADIO - Moteros | $12,000 | $11,677 | 97% | 2 | $5,838 | 0.78 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $11,035 | 110% | 10 | $1,104 | 2.94 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $579,726 | 501 | **$1,157** | $2,402 | **48%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$21,271**/pedido |
| utilidad estimada de lo que va del día | **$224,506** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-02 | 12-03 | 12-04 | 12-05 | 12-06 | 12-07 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $1,566 | $1,473 | $1,801 | $1,429 | $2,047 | $1,935 | 🟢 |
| Domiciliarios - Expancion - INTER | $841 | $1,005 | $1,003 | $879 | $1,091 | $1,405 | 🔴 |
| Motorizados - INTER | $568 | $633 | $770 | $826 | $918 | $749 | 🟢 |
| Domiciliarios VIDEO Q58 - | $789 | $1,101 | $1,065 | $1,718 | $1,214 | $1,352 | 🟡 |
| Motorizados - Q58 | $737 | $906 | $922 | $793 | $1,120 | $1,976 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,046 | $1,885 | $4,173 | $2,989 | $2,451 | $2,828 | 🔴 |
| CAPI Nativo · Q58 MAX | $720 | $631 | $565 | $681 | $961 | $1,155 | 🔴 |
| CAPI Nativo · Impermeables | $490 | $4,379 | $1,186 | $1,525 | $3,146 | $2,384 | 🟢 |
| Domiciliarios - Expancion - Q58 | $251 | $418 | $395 | $449 | $470 | $598 | 🔴 |
| Domiciliarios VIDEO - API | $558 | $499 | $691 | $679 | $643 | $633 | 🟡 |
| Domiciliarios INTER - API | $329 | $405 | $673 | $457 | $508 | $652 | 🔴 |
| Domiciliarios - API | $704 | $908 | $803 | $721 | $677 | $919 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $408 | $471 | $748 | $549 | $662 | $629 | 🟡 |
| RADIO - Fincas | $1,075 | $2,116 | $2,355 | $934 | $1,690 | $2,011 | 🔴 |
| CAPI Nativo · V10 2X | $1,098 | $1,706 | $1,769 | $1,754 | $1,867 | $2,291 | 🔴 |
| Motorizados - API | $752 | $876 | $513 | $762 | $582 | $704 | 🔴 |
| TEST Creativos - API | $749 | $1,548 | $845 | $1,282 | $1,626 | $1,029 | 🟢 |
| Domiciliarios Q58 - | $1,122 | $2,645 | $1,502 | $1,725 | $1,513 | $1,368 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | — | $960 | — | $3,411 | $4,912 | $12,042 | 🔴 |
| RADIO - Moteros | $2,519 | $2,468 | $950 | $3,065 | $2,306 | $5,838 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $832 | $1,221 | $1,194 | $668 | $715 | $1,104 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-02 | 12-03 | 12-04 | 12-05 | 12-06 | 12-07 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | 2.41 | 2.34 | 2.82 | 2.69 | 1.91 | 2.03 | 🟢 |
| Domiciliarios - Expancion - INTER | 3.24 | 2.58 | 3.44 | 2.82 | 2.61 | 2.09 | 🔴 |
| Motorizados - INTER | 11.20 | 6.88 | 7.00 | 5.78 | 4.52 | 6.26 | 🟢 |
| Domiciliarios VIDEO Q58 - | 4.05 | 2.58 | 3.99 | 2.31 | 2.96 | 2.90 | 🟡 |
| Motorizados - Q58 | 3.80 | 3.22 | 4.30 | 4.02 | 3.09 | 1.76 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.76 | 1.81 | 1.19 | 1.27 | 1.50 | 1.02 | 🔴 |
| CAPI Nativo · Q58 MAX | 9.25 | 6.49 | 9.20 | 7.93 | 6.09 | 7.72 | 🟢 |
| CAPI Nativo · Impermeables | 14.39 | 1.79 | 7.14 | 4.65 | 1.93 | 2.91 | 🟢 |
| Domiciliarios - Expancion - Q58 | 15.42 | 5.77 | 7.05 | 6.61 | 5.74 | 5.54 | 🟡 |
| Domiciliarios VIDEO - API | 7.94 | 6.93 | 7.05 | 6.72 | 6.73 | 6.25 | 🟡 |
| Domiciliarios INTER - API | 11.36 | 6.22 | 4.29 | 6.02 | 5.26 | 4.50 | 🟡 |
| Domiciliarios - API | 6.99 | 4.58 | 6.61 | 8.50 | 8.74 | 5.25 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 9.02 | 6.02 | 4.25 | 5.32 | 4.41 | 4.93 | 🟢 |
| RADIO - Fincas | 4.38 | 1.94 | 2.46 | 4.55 | 2.87 | 2.22 | 🔴 |
| CAPI Nativo · V10 2X | 8.77 | 4.56 | 4.15 | 3.28 | 3.09 | 3.14 | 🟡 |
| Motorizados - API | 6.87 | 4.91 | 12.08 | 8.19 | 9.70 | 6.49 | 🔴 |
| TEST Creativos - API | 5.74 | 2.67 | 5.95 | 4.38 | 3.89 | 5.04 | 🟢 |
| Domiciliarios Q58 - | 3.40 | 1.47 | 4.18 | 3.25 | 3.79 | 3.90 | 🟡 |
| CAPI Nativo · Radios Baofeng BF-777S | — | 10.31 | — | 2.62 | 1.91 | 0.71 | 🔴 |
| RADIO - Moteros | 3.01 | 2.34 | 6.94 | 1.91 | 2.29 | 0.78 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.99 | 2.40 | 3.57 | 5.36 | 4.51 | 2.94 | 🔴 |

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
| 2026-12-06 | $727,786 | 724 | $1,005 | $4,007 | 3.99 | $434,418 |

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
