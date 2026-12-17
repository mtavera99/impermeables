# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-16 23:49 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$624,556** |
| gastado hoy (hasta las 23h) | $720,195 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $720,195 |
| saldo proyectado a medianoche | $624,556 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–23:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-12 | $626,589 | 597 | **$1,050** | $3,979 | 3.79 |
| 2026-12-13 | $721,402 | 691 | **$1,044** | $3,511 | 3.36 |
| 2026-12-14 | $717,253 | 533 | **$1,346** | $4,337 | 3.22 |
| 2026-12-15 | $631,127 | 569 | **$1,109** | $4,252 | 3.83 |
| 2026-12-16 **HOY** | $650,894 | 537 | **$1,212** | $3,739 | 3.08 |

🟠 Hoy va 9% más caro que ayer a la misma hora ($1,212 vs $1,109).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,212  =  $ 3,739  ÷  3.08
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,739 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.08 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $193,507 | — | 92 | $2,103 | 1.99 |
| RADIO - Seguridad / Negocios | $68,000 | $62,268 | 92% | 40 | $1,557 | 1.87 |
| Domiciliarios VIDEO Q58 - | $58,000 | $56,396 | 97% | 50 | $1,128 | 3.50 |
| CAPI Nativo · Q58 MAX | $0 | $55,620 | — | 44 | $1,264 | 4.93 |
| Domiciliarios VIDEO INTER - API | $50,000 | $44,388 | 89% | 41 | $1,083 | 3.96 |
| Motorizados - Q58 | $49,000 | $43,720 | 89% | 38 | $1,151 | 2.67 |
| Motorizados - INTER | $50,000 | $38,115 | 76% | 48 | $794 | 5.69 |
| Domiciliarios - Expancion - INTER | $40,000 | $36,487 | 91% | 42 | $869 | 2.62 |
| Domiciliarios INTER - API | $37,000 | $32,921 | 89% | 50 | $658 | 4.48 |
| Domiciliarios VIDEO - API | $34,000 | $28,557 | 84% | 30 | $952 | 4.04 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $21,285 | — | 7 | $3,041 | 1.98 |
| RADIO - Moteros | $18,000 | $16,647 | 92% | 13 | $1,281 | 3.14 |
| Domiciliarios - API | $18,000 | $15,070 | 84% | 14 | $1,076 | 4.97 |
| Domiciliarios - Expancion - Q58 | $12,000 | $11,945 | 100% | 29 | $412 | 8.14 |
| Domiciliarios Q58 - | $12,000 | $10,630 | 89% | 8 | $1,329 | 3.82 |
| RADIO - Fincas | $10,000 | $9,358 | 94% | 5 | $1,872 | 2.67 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $9,280 | 93% | 3 | $3,093 | 1.30 |
| TEST Creativos - API | $12,000 | $8,867 | 74% | 4 | $2,217 | 2.54 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $8,361 | 84% | 8 | $1,045 | 2.84 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $7,697 | 96% | 8 | $962 | 4.87 |
| Motorizados - API | $5,000 | $4,616 | 92% | 8 | $577 | 11.17 |
| CAPI Nativo · Impermeables | $0 | $4,460 | — | 4 | $1,115 | 7.33 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $720,195 | 586 | **$1,229** | $2,402 | **51%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$22,592**/pedido |
| utilidad estimada de lo que va del día | **$220,484** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,314 | $1,845 | $1,567 | $3,163 | $2,333 | $2,103 | 🟢 |
| RADIO - Seguridad / Negocios | $2,125 | $2,318 | $2,267 | $1,602 | $1,609 | $1,557 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,162 | $1,247 | $1,066 | $1,730 | $1,314 | $1,128 | 🟢 |
| CAPI Nativo · Q58 MAX | $1,150 | $1,032 | $787 | $1,588 | $1,327 | $1,264 | 🟡 |
| Domiciliarios VIDEO INTER - API | $823 | $917 | $932 | $1,155 | $925 | $1,083 | 🔴 |
| Motorizados - Q58 | $900 | $862 | $1,087 | $997 | $1,142 | $1,151 | 🟡 |
| Motorizados - INTER | $844 | $776 | $740 | $941 | $914 | $794 | 🟢 |
| Domiciliarios - Expancion - INTER | $1,094 | $949 | $816 | $1,114 | $843 | $869 | 🟡 |
| Domiciliarios INTER - API | $682 | $637 | $741 | $998 | $699 | $658 | 🟢 |
| Domiciliarios VIDEO - API | $564 | $634 | $694 | $837 | $936 | $952 | 🟡 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,212 | $2,255 | $2,310 | $4,017 | $3,498 | $3,041 | 🟢 |
| RADIO - Moteros | $1,373 | $708 | $1,537 | $1,812 | $2,461 | $1,281 | 🟢 |
| Domiciliarios - API | $709 | $1,005 | $1,021 | $1,507 | $448 | $1,076 | 🔴 |
| Domiciliarios - Expancion - Q58 | $562 | $628 | $569 | $613 | $475 | $412 | 🟢 |
| Domiciliarios Q58 - | $819 | $1,027 | $1,942 | $1,972 | $1,062 | $1,329 | 🔴 |
| RADIO - Fincas | $1,304 | $2,116 | $2,132 | $1,073 | $1,103 | $1,872 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,567 | $2,063 | $3,428 | $1,847 | $3,698 | $3,093 | 🟢 |
| TEST Creativos - API | $1,409 | $1,116 | $3,738 | $1,253 | $794 | $2,217 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $995 | $1,294 | $1,025 | $1,201 | $940 | $1,045 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $796 | $837 | $709 | $635 | $787 | $962 | 🔴 |
| Motorizados - API | $856 | $504 | $678 | $834 | $587 | $577 | 🟡 |
| CAPI Nativo · Impermeables | $2,268 | $1,887 | $3,554 | — | $3,272 | $1,115 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.75 | 3.00 | 3.32 | 1.60 | 3.34 | 1.99 | 🔴 |
| RADIO - Seguridad / Negocios | 1.55 | 1.58 | 1.56 | 2.70 | 2.14 | 1.87 | 🟡 |
| Domiciliarios VIDEO Q58 - | 2.78 | 2.67 | 3.19 | 2.12 | 3.03 | 3.50 | 🟢 |
| CAPI Nativo · Q58 MAX | 5.53 | 7.98 | 7.81 | 3.40 | 6.67 | 4.93 | 🔴 |
| Domiciliarios VIDEO INTER - API | 6.07 | 5.35 | 4.27 | 3.68 | 4.91 | 3.96 | 🔴 |
| Motorizados - Q58 | 2.77 | 2.62 | 2.34 | 3.51 | 2.58 | 2.67 | 🟡 |
| Motorizados - INTER | 4.75 | 6.23 | 5.42 | 4.91 | 4.93 | 5.69 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.07 | 2.41 | 2.86 | 2.75 | 3.05 | 2.62 | 🟡 |
| Domiciliarios INTER - API | 3.40 | 5.07 | 3.63 | 3.08 | 4.93 | 4.48 | 🟡 |
| Domiciliarios VIDEO - API | 7.78 | 6.70 | 5.65 | 5.56 | 5.09 | 4.04 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 3.87 | 4.40 | 3.77 | 1.66 | 2.92 | 1.98 | 🔴 |
| RADIO - Moteros | 3.42 | 7.10 | 2.88 | 2.92 | 2.06 | 3.14 | 🟢 |
| Domiciliarios - API | 6.72 | 5.50 | 5.20 | 3.70 | 13.18 | 4.97 | 🔴 |
| Domiciliarios - Expancion - Q58 | 4.23 | 5.61 | 4.83 | 4.70 | 8.23 | 8.14 | 🟡 |
| Domiciliarios Q58 - | 5.59 | 4.63 | 2.47 | 3.26 | 4.58 | 3.82 | 🔴 |
| RADIO - Fincas | 3.05 | 2.11 | 2.24 | 4.99 | 4.95 | 2.67 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.42 | 1.88 | 1.05 | 2.19 | 1.00 | 1.30 | 🟢 |
| TEST Creativos - API | 4.24 | 3.08 | 0.92 | 3.95 | 8.08 | 2.54 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.31 | 2.89 | 3.28 | 3.27 | 3.42 | 2.84 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.00 | 4.26 | 3.66 | 7.66 | 4.22 | 4.87 | 🟢 |
| Motorizados - API | 6.16 | 11.96 | 8.85 | 7.11 | 11.76 | 11.17 | 🟡 |
| CAPI Nativo · Impermeables | 3.14 | 3.41 | 1.48 | — | 3.33 | 7.33 | 🟢 |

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
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,577 | 4.01 | $298,748 |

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
