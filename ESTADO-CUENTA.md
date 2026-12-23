# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-22 21:28 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$300,889** |
| gastado hoy (hasta las 21h) | $668,534 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $729,029 |
| saldo proyectado a medianoche | $240,394 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–21:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-18 | $524,310 | 435 | **$1,205** | $4,412 | 3.66 |
| 2026-12-19 | $490,870 | 429 | **$1,144** | $3,806 | 3.33 |
| 2026-12-20 | $566,751 | 534 | **$1,061** | $3,467 | 3.27 |
| 2026-12-21 | $651,474 | 586 | **$1,112** | $3,763 | 3.38 |
| 2026-12-22 **HOY** | $668,534 | 550 | **$1,216** | $3,790 | 3.12 |

🟠 Hoy va 9% más caro que ayer a la misma hora ($1,216 vs $1,112).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,216  =  $ 3,790  ÷  3.12
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,790 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.12 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $154,510 | — | 51 | $3,030 | 1.35 |
| RADIO - Seguridad / Negocios | $68,000 | $61,616 | 91% | 33 | $1,867 | 1.71 |
| Domiciliarios VIDEO INTER - API | $50,000 | $57,162 | 114% | 59 | $969 | 3.95 |
| Domiciliarios VIDEO Q58 - | $58,000 | $57,108 | 98% | 47 | $1,215 | 2.86 |
| Motorizados - INTER | $50,000 | $49,578 | 99% | 60 | $826 | 4.73 |
| Motorizados - Q58 | $49,000 | $47,563 | 97% | 55 | $865 | 3.63 |
| Domiciliarios - Expancion - INTER | $40,000 | $39,560 | 99% | 43 | $920 | 2.70 |
| CAPI Nativo · Q58 MAX | $0 | $33,001 | — | 7 | $4,714 | 1.84 |
| Domiciliarios VIDEO - API | $30,000 | $27,706 | 92% | 34 | $815 | 6.14 |
| Domiciliarios INTER - API | $26,000 | $23,631 | 91% | 53 | $446 | 6.01 |
| RADIO - Moteros | $18,000 | $16,895 | 94% | 10 | $1,690 | 2.28 |
| Domiciliarios - API | $14,000 | $14,541 | 104% | 18 | $808 | 7.17 |
| Domiciliarios Q58 - | $15,000 | $14,507 | 97% | 12 | $1,209 | 3.21 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $10,827 | — | 2 | $5,414 | 1.71 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $9,912 | 99% | 7 | $1,416 | 2.48 |
| Domiciliarios - Expancion - Q58 | $9,000 | $9,690 | 108% | 27 | $359 | 10.78 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $7,895 | 99% | 10 | $790 | 4.38 |
| TEST Creativos - API | $10,000 | $7,813 | 78% | 5 | $1,563 | 2.75 |
| RADIO - Fincas | $7,000 | $7,120 | 102% | 3 | $2,373 | 1.93 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $6,807 | 85% | 6 | $1,134 | 3.10 |
| CAPI Nativo · Impermeables | $0 | $6,689 | — | 4 | $1,672 | 7.25 |
| Motorizados - API | $5,000 | $4,403 | 88% | 4 | $1,101 | 5.96 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $668,534 | 550 | **$1,216** | $2,402 | **51%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$22,344**/pedido |
| utilidad estimada de lo que va del día | **$214,356** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,234 | $2,017 | $1,584 | $2,650 | $2,377 | $3,030 | 🔴 |
| RADIO - Seguridad / Negocios | $1,486 | $1,690 | $1,534 | $1,231 | $1,246 | $1,867 | 🔴 |
| Domiciliarios VIDEO INTER - API | $802 | $1,267 | $1,131 | $926 | $802 | $969 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,093 | $1,022 | $1,341 | $1,506 | $1,091 | $1,215 | 🟡 |
| Motorizados - INTER | $915 | $984 | $928 | $790 | $686 | $826 | 🔴 |
| Motorizados - Q58 | $984 | $988 | $1,075 | $1,020 | $924 | $865 | 🟢 |
| Domiciliarios - Expancion - INTER | $819 | $972 | $1,260 | $871 | $867 | $920 | 🟡 |
| CAPI Nativo · Q58 MAX | $1,710 | $2,414 | $5,741 | $4,718 | $3,398 | $4,714 | 🔴 |
| Domiciliarios VIDEO - API | $1,308 | $1,348 | $871 | $840 | $888 | $815 | 🟢 |
| Domiciliarios INTER - API | $573 | $624 | $662 | $444 | $559 | $446 | 🟢 |
| RADIO - Moteros | $1,145 | $1,645 | $1,568 | $1,766 | $1,891 | $1,690 | 🟢 |
| Domiciliarios - API | $1,836 | $1,028 | $727 | $852 | $671 | $808 | 🔴 |
| Domiciliarios Q58 - | $1,808 | $1,036 | $1,642 | $1,343 | $1,683 | $1,209 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,712 | $4,931 | — | $6,315 | $5,414 | $5,414 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,581 | $1,498 | $2,282 | $1,939 | $2,241 | $1,416 | 🟢 |
| Domiciliarios - Expancion - Q58 | $542 | $652 | $461 | $492 | $362 | $359 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $743 | $2,474 | $724 | $697 | $1,171 | $790 | 🟢 |
| TEST Creativos - API | $936 | $1,408 | $1,399 | $1,266 | $1,559 | $1,563 | 🟡 |
| RADIO - Fincas | $1,459 | $4,514 | $860 | $2,098 | $1,086 | $2,373 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,178 | $1,226 | $2,092 | $931 | $968 | $1,134 | 🔴 |
| CAPI Nativo · Impermeables | $1,614 | $2,736 | — | $1,424 | $2,534 | $1,672 | 🟢 |
| Motorizados - API | $669 | $506 | $756 | $460 | $638 | $1,101 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.94 | 2.90 | 2.80 | 1.64 | 1.61 | 1.35 | 🔴 |
| RADIO - Seguridad / Negocios | 2.08 | 2.21 | 2.03 | 2.02 | 2.24 | 1.71 | 🔴 |
| Domiciliarios VIDEO INTER - API | 5.61 | 3.40 | 3.71 | 4.46 | 5.40 | 3.95 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.60 | 4.50 | 2.94 | 2.36 | 3.65 | 2.86 | 🔴 |
| Motorizados - INTER | 4.76 | 4.94 | 4.55 | 4.56 | 6.02 | 4.73 | 🔴 |
| Motorizados - Q58 | 3.19 | 3.98 | 3.18 | 2.99 | 3.85 | 3.63 | 🟡 |
| Domiciliarios - Expancion - INTER | 3.07 | 2.91 | 1.98 | 2.62 | 2.87 | 2.70 | 🟡 |
| CAPI Nativo · Q58 MAX | 4.93 | 4.49 | 1.54 | 1.95 | 2.62 | 1.84 | 🔴 |
| Domiciliarios VIDEO - API | 3.03 | 3.55 | 5.48 | 5.51 | 5.84 | 6.14 | 🟢 |
| Domiciliarios INTER - API | 4.75 | 5.29 | 4.41 | 6.11 | 5.01 | 6.01 | 🟢 |
| RADIO - Moteros | 3.80 | 2.88 | 2.62 | 1.88 | 1.94 | 2.28 | 🟢 |
| Domiciliarios - API | 2.72 | 5.18 | 7.76 | 7.11 | 8.36 | 7.17 | 🟡 |
| Domiciliarios Q58 - | 2.89 | 6.09 | 3.03 | 3.47 | 3.24 | 3.21 | 🟡 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.29 | 2.02 | — | 1.18 | 1.19 | 1.71 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.44 | 2.75 | 1.54 | 1.80 | 1.61 | 2.48 | 🟢 |
| Domiciliarios - Expancion - Q58 | 5.54 | 6.73 | 7.39 | 6.61 | 9.53 | 10.78 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 6.22 | 1.83 | 3.66 | 5.12 | 3.14 | 4.38 | 🟢 |
| TEST Creativos - API | 6.87 | 4.16 | 3.75 | 3.93 | 4.03 | 2.75 | 🔴 |
| RADIO - Fincas | 3.58 | 1.21 | 5.22 | 2.46 | 3.66 | 1.93 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.79 | 3.14 | 1.78 | 4.46 | 4.31 | 3.10 | 🔴 |
| CAPI Nativo · Impermeables | 6.05 | 3.22 | — | 6.64 | 3.88 | 7.25 | 🟢 |
| Motorizados - API | 8.33 | 12.38 | 8.08 | 13.89 | 10.84 | 5.96 | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-16 | $734,505 | 599 | $1,226 | $3,855 | 3.14 | $227,042 |
| 2026-12-17 | $689,481 | 605 | $1,140 | $3,855 | 3.38 | $281,698 |
| 2026-12-18 | $596,216 | 493 | $1,209 | $4,469 | 3.70 | $195,174 |
| 2026-12-19 | $521,903 | 449 | $1,162 | $3,849 | 3.31 | $198,856 |
| 2026-12-20 | $625,815 | 596 | $1,050 | $3,483 | 3.32 | $330,916 |
| 2026-12-21 | $757,221 | 666 | $1,137 | $3,801 | 3.34 | $311,878 |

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
