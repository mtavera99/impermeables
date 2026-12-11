# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-11 07:57 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$260,527** |
| gastado hoy (hasta las 7h) | $62,153 |
| presupuesto activo | $527,000/día |
| cierre proyectado del día | $686,732 |
| saldo proyectado a medianoche | $-364,052 |
| objetivo (cubrir un día de 143% + colchón) | $773,610 |

### 🔴 RECARGAR $450,930 — entra en zona de freno a las 15:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–7:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-07 | $151,556 | 147 | **$1,031** | $3,499 | 3.39 |
| 2026-12-08 | $36,645 | 45 | **$814** | $3,238 | 3.98 |
| 2026-12-09 | $91,328 | 89 | **$1,026** | $3,756 | 3.66 |
| 2026-12-10 | $116,175 | 91 | **$1,277** | $4,458 | 3.49 |
| 2026-12-11 **HOY** | $62,153 | 65 | **$956** | $4,479 | 4.68 |

🟢 **Hoy va mejor que ayer a la misma hora** ($956 vs $1,277).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   956  =  $ 4,479  ÷  4.68
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,479 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 4.68 | 5,33 | 🟢 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $13,686 | — | 5 | $2,737 | 1.86 |
| Domiciliarios VIDEO INTER - API | $30,000 | $7,588 | 25% | 11 | $690 | 7.91 |
| CAPI Nativo · Impermeables | $0 | $4,843 | — | 1 | $4,843 | 1.40 |
| RADIO - Seguridad / Negocios | $68,000 | $4,457 | 7% | 1 | $4,457 | 0.80 |
| Domiciliarios VIDEO - API | $28,000 | $3,670 | 13% | 9 | $408 | 13.37 |
| CAPI Nativo · Q58 MAX | $0 | $3,339 | — | 3 | $1,113 | 5.60 |
| Motorizados - Q58 | $49,000 | $3,041 | 6% | 5 | $608 | 3.93 |
| Domiciliarios VIDEO Q58 - | $53,000 | $2,876 | 5% | 5 | $575 | 6.73 |
| Domiciliarios - API | $26,000 | $2,631 | 10% | 5 | $526 | 10.53 |
| Domiciliarios - Expancion - INTER | $50,000 | $2,419 | 5% | 6 | $403 | 5.43 |
| Domiciliarios INTER - API | $37,000 | $2,418 | 7% | 6 | $403 | 8.23 |
| Motorizados - INTER | $50,000 | $2,210 | 4% | 2 | $1,105 | 5.15 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $1,884 | — | 1 | $1,884 | 4.90 |
| Motorizados - API | $16,000 | $1,641 | 10% | 0 | — | 0.00 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $1,025 | 4% | 2 | $512 | 6.35 |
| Domiciliarios - Expancion - Q58 | $25,000 | $952 | 4% | 1 | $952 | 3.13 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $20,000 | $952 | 5% | 0 | — | 0.00 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $812 | 8% | 0 | — | 0.00 |
| TEST Creativos - API | $6,000 | $551 | 9% | 0 | — | 0.00 |
| RADIO - Moteros | $12,000 | $436 | 4% | 0 | — | 0.00 |
| Domiciliarios Q58 - | $12,000 | $420 | 4% | 2 | $210 | 17.70 |
| RADIO - Fincas | $10,000 | $302 | 3% | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $62,153 | 65 | **$956** | $2,402 | **40%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$17,577**/pedido |
| utilidad estimada de lo que va del día | **$42,189** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-06 | 12-07 | 12-08 | 12-09 | 12-10 | 12-11 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,867 | $2,768 | $3,334 | $1,704 | $1,867 | $2,737 | 🔴 |
| Domiciliarios VIDEO INTER - API | — | — | — | — | $687 | $690 | 🟡 |
| CAPI Nativo · Impermeables | $3,147 | $2,787 | $3,510 | $3,678 | $2,955 | $4,843 | 🔴 |
| RADIO - Seguridad / Negocios | $2,047 | $1,844 | $1,937 | $1,799 | $1,297 | $4,457 | 🔴 |
| Domiciliarios VIDEO - API | $643 | $599 | $439 | $708 | $459 | $408 | 🟢 |
| CAPI Nativo · Q58 MAX | $961 | $1,258 | $1,397 | $2,643 | $1,463 | $1,113 | 🟢 |
| Motorizados - Q58 | $1,121 | $1,614 | $683 | $993 | $796 | $608 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,214 | $1,360 | $839 | $922 | $1,287 | $575 | 🟢 |
| Domiciliarios - API | $677 | $876 | $517 | $949 | $816 | $526 | 🟢 |
| Domiciliarios - Expancion - INTER | $1,091 | $1,375 | $698 | $825 | $755 | $403 | 🟢 |
| Domiciliarios INTER - API | $508 | $579 | $386 | $564 | $664 | $403 | 🟢 |
| Motorizados - INTER | $918 | $723 | $761 | $838 | $745 | $1,105 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $4,912 | $17,881 | $29,798 | $7,027 | $3,285 | $1,884 | 🟢 |
| Motorizados - API | $582 | $730 | $712 | $716 | $892 | — | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $662 | $599 | $615 | $632 | $465 | $512 | 🟡 |
| Domiciliarios - Expancion - Q58 | $470 | $575 | $405 | $414 | $464 | $952 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,451 | $2,686 | $1,333 | $2,833 | $1,893 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $715 | $1,022 | $727 | $742 | $954 | — | 🔴 |
| TEST Creativos - API | $1,626 | $983 | $814 | $1,142 | $2,334 | — | 🔴 |
| RADIO - Moteros | $2,306 | $6,704 | $1,796 | $3,574 | $2,496 | — | 🟢 |
| Domiciliarios Q58 - | $1,514 | $1,353 | $1,155 | $2,903 | $1,026 | $210 | 🟢 |
| RADIO - Fincas | $1,690 | $1,502 | $1,162 | $2,037 | $949 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-06 | 12-07 | 12-08 | 12-09 | 12-10 | 12-11 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 3.09 | 2.38 | 1.63 | 3.19 | 1.91 | 1.86 | 🟡 |
| Domiciliarios VIDEO INTER - API | — | — | — | — | 6.12 | 7.91 | 🟢 |
| CAPI Nativo · Impermeables | 1.93 | 2.48 | 1.84 | 1.69 | 1.41 | 1.40 | 🟡 |
| RADIO - Seguridad / Negocios | 1.91 | 1.94 | 1.61 | 2.36 | 2.78 | 0.80 | 🔴 |
| Domiciliarios VIDEO - API | 6.73 | 6.68 | 8.17 | 5.33 | 9.38 | 13.37 | 🟢 |
| CAPI Nativo · Q58 MAX | 6.09 | 6.73 | 4.97 | 3.28 | 4.06 | 5.60 | 🟢 |
| Motorizados - Q58 | 3.09 | 1.71 | 3.02 | 3.46 | 3.46 | 3.93 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.96 | 2.61 | 3.29 | 3.89 | 2.78 | 6.73 | 🟢 |
| Domiciliarios - API | 8.74 | 5.60 | 8.99 | 4.81 | 5.90 | 10.53 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.61 | 1.77 | 2.44 | 3.69 | 3.47 | 5.43 | 🟢 |
| Domiciliarios INTER - API | 5.26 | 4.80 | 6.04 | 5.25 | 5.03 | 8.23 | 🟢 |
| Motorizados - INTER | 4.52 | 6.40 | 4.61 | 4.68 | 6.94 | 5.15 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 1.90 | 0.49 | 0.30 | 1.34 | 2.41 | 4.90 | 🟢 |
| Motorizados - API | 9.69 | 6.39 | 6.64 | 6.88 | 5.86 | — | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.41 | 4.94 | 3.76 | 4.86 | 6.87 | 6.35 | 🟡 |
| Domiciliarios - Expancion - Q58 | 5.74 | 5.72 | 6.95 | 7.13 | 7.54 | 3.13 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.50 | 1.03 | 2.00 | 1.34 | 2.13 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.51 | 3.22 | 3.97 | 4.09 | 3.10 | — | 🔴 |
| TEST Creativos - API | 3.89 | 4.78 | 4.31 | 4.26 | 2.23 | — | 🔴 |
| RADIO - Moteros | 2.29 | 0.64 | 2.20 | 1.56 | 2.33 | — | 🟢 |
| Domiciliarios Q58 - | 3.78 | 3.45 | 2.82 | 2.44 | 5.21 | 17.70 | 🟢 |
| RADIO - Fincas | 2.87 | 2.82 | 2.66 | 2.10 | 4.65 | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-05 | $620,008 | 700 | $886 | $4,096 | 4.62 | $503,670 |
| 2026-12-06 | $727,857 | 724 | $1,005 | $4,007 | 3.99 | $434,347 |
| 2026-12-07 | $667,660 | 584 | $1,143 | $3,779 | 3.31 | $269,808 |
| 2026-12-08 | $652,757 | 708 | $922 | $3,357 | 3.64 | $483,763 |
| 2026-12-09 | $769,858 | 748 | $1,029 | $4,032 | 3.92 | $430,872 |
| 2026-12-10 | $686,804 | 622 | $1,104 | $3,849 | 3.49 | $311,664 |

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
