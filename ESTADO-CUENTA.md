# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-16 21:49 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$189,094** |
| gastado hoy (hasta las 21h) | $655,036 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $698,642 |
| saldo proyectado a medianoche | $145,488 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–21:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-12 | $622,517 | 582 | **$1,070** | $3,982 | 3.72 |
| 2026-12-13 | $695,521 | 675 | **$1,030** | $3,525 | 3.42 |
| 2026-12-14 | $679,275 | 477 | **$1,424** | $4,348 | 3.05 |
| 2026-12-15 | $594,394 | 525 | **$1,132** | $4,304 | 3.80 |
| 2026-12-16 **HOY** | $655,036 | 537 | **$1,220** | $3,981 | 3.26 |

🟠 Hoy va 8% más caro que ayer a la misma hora ($1,220 vs $1,132).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,220  =  $ 3,981  ÷  3.26
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,981 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.26 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $186,490 | — | 90 | $2,072 | 2.01 |
| RADIO - Seguridad / Negocios | $68,000 | $54,806 | 81% | 37 | $1,481 | 2.10 |
| CAPI Nativo · Q58 MAX | $0 | $54,291 | — | 43 | $1,263 | 4.91 |
| Domiciliarios VIDEO Q58 - | $58,000 | $50,665 | 87% | 47 | $1,078 | 3.73 |
| Domiciliarios VIDEO INTER - API | $50,000 | $38,190 | 76% | 37 | $1,032 | 4.18 |
| Motorizados - Q58 | $49,000 | $36,759 | 75% | 36 | $1,021 | 3.10 |
| Motorizados - INTER | $50,000 | $33,010 | 66% | 39 | $846 | 5.47 |
| Domiciliarios - Expancion - INTER | $40,000 | $31,101 | 78% | 37 | $841 | 2.83 |
| Domiciliarios INTER - API | $37,000 | $29,376 | 79% | 44 | $668 | 4.49 |
| Domiciliarios VIDEO - API | $34,000 | $24,450 | 72% | 27 | $906 | 4.46 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $20,890 | — | 7 | $2,984 | 2.02 |
| RADIO - Moteros | $18,000 | $15,071 | 84% | 11 | $1,370 | 3.10 |
| Domiciliarios - API | $18,000 | $12,940 | 72% | 13 | $995 | 5.46 |
| Domiciliarios - Expancion - Q58 | $12,000 | $11,040 | 92% | 25 | $442 | 7.56 |
| Domiciliarios Q58 - | $12,000 | $9,664 | 81% | 6 | $1,611 | 3.28 |
| RADIO - Fincas | $10,000 | $8,440 | 84% | 5 | $1,688 | 2.99 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $8,350 | 84% | 3 | $2,783 | 1.46 |
| TEST Creativos - API | $12,000 | $7,088 | 59% | 4 | $1,772 | 3.28 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $7,047 | 88% | 8 | $881 | 5.43 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $6,924 | 69% | 6 | $1,154 | 2.68 |
| Motorizados - API | $5,000 | $4,258 | 85% | 8 | $532 | 12.66 |
| CAPI Nativo · Impermeables | $0 | $4,186 | — | 4 | $1,046 | 7.91 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $655,036 | 537 | **$1,220** | $2,402 | **51%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$22,423**/pedido |
| utilidad estimada de lo que va del día | **$206,985** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,314 | $1,845 | $1,567 | $3,163 | $2,333 | $2,072 | 🟢 |
| RADIO - Seguridad / Negocios | $2,125 | $2,318 | $2,267 | $1,602 | $1,609 | $1,481 | 🟢 |
| CAPI Nativo · Q58 MAX | $1,150 | $1,032 | $787 | $1,588 | $1,327 | $1,263 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,162 | $1,247 | $1,066 | $1,730 | $1,314 | $1,078 | 🟢 |
| Domiciliarios VIDEO INTER - API | $823 | $917 | $932 | $1,155 | $925 | $1,032 | 🟡 |
| Motorizados - Q58 | $900 | $862 | $1,087 | $997 | $1,142 | $1,021 | 🟢 |
| Motorizados - INTER | $844 | $776 | $740 | $941 | $914 | $846 | 🟢 |
| Domiciliarios - Expancion - INTER | $1,094 | $949 | $816 | $1,114 | $843 | $841 | 🟡 |
| Domiciliarios INTER - API | $682 | $637 | $741 | $998 | $699 | $668 | 🟡 |
| Domiciliarios VIDEO - API | $564 | $634 | $694 | $837 | $936 | $906 | 🟡 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,212 | $2,255 | $2,310 | $4,017 | $3,498 | $2,984 | 🟢 |
| RADIO - Moteros | $1,373 | $708 | $1,537 | $1,812 | $2,461 | $1,370 | 🟢 |
| Domiciliarios - API | $709 | $1,005 | $1,021 | $1,507 | $448 | $995 | 🔴 |
| Domiciliarios - Expancion - Q58 | $562 | $628 | $569 | $613 | $475 | $442 | 🟢 |
| Domiciliarios Q58 - | $819 | $1,027 | $1,942 | $1,972 | $1,062 | $1,611 | 🔴 |
| RADIO - Fincas | $1,304 | $2,116 | $2,132 | $1,073 | $1,103 | $1,688 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,567 | $2,063 | $3,428 | $1,847 | $3,698 | $2,783 | 🟢 |
| TEST Creativos - API | $1,409 | $1,116 | $3,738 | $1,253 | $794 | $1,772 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $796 | $837 | $709 | $635 | $787 | $881 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $995 | $1,294 | $1,025 | $1,201 | $940 | $1,154 | 🔴 |
| Motorizados - API | $856 | $504 | $678 | $834 | $587 | $532 | 🟢 |
| CAPI Nativo · Impermeables | $2,268 | $1,887 | $3,554 | — | $3,272 | $1,046 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.75 | 3.00 | 3.32 | 1.60 | 3.34 | 2.01 | 🔴 |
| RADIO - Seguridad / Negocios | 1.55 | 1.58 | 1.56 | 2.70 | 2.14 | 2.10 | 🟡 |
| CAPI Nativo · Q58 MAX | 5.53 | 7.98 | 7.81 | 3.40 | 6.67 | 4.91 | 🔴 |
| Domiciliarios VIDEO Q58 - | 2.78 | 2.67 | 3.19 | 2.12 | 3.03 | 3.73 | 🟢 |
| Domiciliarios VIDEO INTER - API | 6.07 | 5.35 | 4.27 | 3.68 | 4.91 | 4.18 | 🟡 |
| Motorizados - Q58 | 2.77 | 2.62 | 2.34 | 3.51 | 2.58 | 3.10 | 🟢 |
| Motorizados - INTER | 4.75 | 6.23 | 5.42 | 4.91 | 4.93 | 5.47 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.07 | 2.41 | 2.86 | 2.75 | 3.05 | 2.83 | 🟡 |
| Domiciliarios INTER - API | 3.40 | 5.07 | 3.63 | 3.08 | 4.93 | 4.49 | 🟡 |
| Domiciliarios VIDEO - API | 7.78 | 6.70 | 5.65 | 5.56 | 5.09 | 4.46 | 🟡 |
| CAPI Nativo · Radios Baofeng BF-777S | 3.87 | 4.40 | 3.77 | 1.66 | 2.92 | 2.02 | 🔴 |
| RADIO - Moteros | 3.42 | 7.10 | 2.88 | 2.92 | 2.06 | 3.10 | 🟢 |
| Domiciliarios - API | 6.72 | 5.50 | 5.20 | 3.70 | 13.19 | 5.46 | 🔴 |
| Domiciliarios - Expancion - Q58 | 4.23 | 5.61 | 4.83 | 4.70 | 8.24 | 7.56 | 🟡 |
| Domiciliarios Q58 - | 5.59 | 4.63 | 2.47 | 3.26 | 4.58 | 3.28 | 🔴 |
| RADIO - Fincas | 3.05 | 2.11 | 2.24 | 4.99 | 4.95 | 2.99 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.42 | 1.88 | 1.05 | 2.19 | 1.00 | 1.46 | 🟢 |
| TEST Creativos - API | 4.24 | 3.08 | 0.92 | 3.95 | 8.08 | 3.28 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.00 | 4.26 | 3.66 | 7.66 | 4.22 | 5.43 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.31 | 2.89 | 3.28 | 3.27 | 3.42 | 2.68 | 🔴 |
| Motorizados - API | 6.16 | 11.96 | 8.85 | 7.11 | 11.78 | 12.66 | 🟢 |
| CAPI Nativo · Impermeables | 3.14 | 3.41 | 1.48 | — | 3.33 | 7.91 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-10 | $689,561 | 622 | $1,109 | $3,848 | 3.47 | $308,907 |
| 2026-12-11 | $688,452 | 664 | $1,037 | $3,418 | 3.30 | $377,437 |
| 2026-12-12 | $639,342 | 610 | $1,048 | $4,020 | 3.84 | $339,863 |
| 2026-12-13 | $741,909 | 717 | $1,035 | $3,554 | 3.43 | $409,058 |
| 2026-12-14 | $739,873 | 554 | $1,336 | $4,385 | 3.28 | $149,438 |
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,578 | 4.01 | $298,748 |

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
