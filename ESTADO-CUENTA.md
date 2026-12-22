# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-22 15:27 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$235,379** |
| gastado hoy (hasta las 15h) | $435,650 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $761,047 |
| saldo proyectado a medianoche | $-90,018 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🔴 RECARGAR $28,221 — entra en zona de freno a las 20:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–15:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-18 | $328,304 | 281 | **$1,168** | $4,523 | 3.87 |
| 2026-12-19 | $326,400 | 283 | **$1,153** | $4,117 | 3.57 |
| 2026-12-20 | $362,540 | 318 | **$1,140** | $3,541 | 3.11 |
| 2026-12-21 | $346,781 | 352 | **$985** | $3,964 | 4.02 |
| 2026-12-22 **HOY** | $435,650 | 334 | **$1,304** | $3,875 | 2.97 |

🟠 Hoy va 32% más caro que ayer a la misma hora ($1,304 vs $985).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,304  =  $ 3,875  ÷  2.97
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,875 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 2.97 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $117,352 | — | 38 | $3,088 | 1.29 |
| Domiciliarios VIDEO INTER - API | $50,000 | $38,508 | 77% | 37 | $1,041 | 3.84 |
| RADIO - Seguridad / Negocios | $68,000 | $38,119 | 56% | 17 | $2,242 | 1.45 |
| Domiciliarios VIDEO Q58 - | $58,000 | $34,539 | 60% | 28 | $1,234 | 3.02 |
| Motorizados - INTER | $50,000 | $30,240 | 60% | 30 | $1,008 | 4.00 |
| Motorizados - Q58 | $49,000 | $29,459 | 60% | 34 | $866 | 3.66 |
| Domiciliarios - Expancion - INTER | $40,000 | $25,210 | 63% | 26 | $970 | 2.59 |
| CAPI Nativo · Q58 MAX | $0 | $22,645 | — | 6 | $3,774 | 2.26 |
| Domiciliarios VIDEO - API | $30,000 | $17,643 | 59% | 22 | $802 | 6.29 |
| Domiciliarios INTER - API | $26,000 | $13,502 | 52% | 29 | $466 | 5.73 |
| Domiciliarios - API | $14,000 | $10,117 | 72% | 13 | $778 | 8.06 |
| RADIO - Moteros | $18,000 | $8,219 | 46% | 6 | $1,370 | 2.82 |
| Domiciliarios Q58 - | $15,000 | $7,474 | 50% | 6 | $1,246 | 3.69 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $6,447 | — | 2 | $3,224 | 2.52 |
| Domiciliarios - Expancion - Q58 | $9,000 | $6,382 | 71% | 18 | $355 | 11.41 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $5,647 | 56% | 4 | $1,412 | 2.40 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $4,875 | 61% | 7 | $696 | 4.77 |
| CAPI Nativo · Impermeables | $0 | $4,463 | — | 2 | $2,232 | 6.21 |
| RADIO - Fincas | $7,000 | $4,269 | 61% | 1 | $4,269 | 1.10 |
| TEST Creativos - API | $10,000 | $4,112 | 41% | 2 | $2,056 | 2.31 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $3,748 | 47% | 4 | $937 | 4.24 |
| Motorizados - API | $5,000 | $2,680 | 54% | 2 | $1,340 | 5.41 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $435,650 | 334 | **$1,304** | $2,402 | **54%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$23,977**/pedido |
| utilidad estimada de lo que va del día | **$100,505** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,234 | $2,017 | $1,584 | $2,650 | $2,373 | $3,088 | 🔴 |
| Domiciliarios VIDEO INTER - API | $802 | $1,267 | $1,131 | $926 | $801 | $1,041 | 🔴 |
| RADIO - Seguridad / Negocios | $1,486 | $1,690 | $1,534 | $1,231 | $1,244 | $2,242 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,093 | $1,022 | $1,341 | $1,506 | $1,091 | $1,234 | 🟡 |
| Motorizados - INTER | $915 | $984 | $928 | $790 | $686 | $1,008 | 🔴 |
| Motorizados - Q58 | $984 | $988 | $1,075 | $1,020 | $924 | $866 | 🟢 |
| Domiciliarios - Expancion - INTER | $819 | $972 | $1,260 | $871 | $867 | $970 | 🟡 |
| CAPI Nativo · Q58 MAX | $1,710 | $2,414 | $5,741 | $4,718 | $3,344 | $3,774 | 🟡 |
| Domiciliarios VIDEO - API | $1,308 | $1,348 | $871 | $840 | $887 | $802 | 🟢 |
| Domiciliarios INTER - API | $573 | $624 | $662 | $444 | $559 | $466 | 🟢 |
| Domiciliarios - API | $1,836 | $1,028 | $727 | $852 | $671 | $778 | 🔴 |
| RADIO - Moteros | $1,145 | $1,645 | $1,568 | $1,766 | $1,890 | $1,370 | 🟢 |
| Domiciliarios Q58 - | $1,808 | $1,036 | $1,642 | $1,343 | $1,683 | $1,246 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,712 | $4,931 | — | $6,315 | $5,352 | $3,224 | 🟢 |
| Domiciliarios - Expancion - Q58 | $542 | $652 | $461 | $492 | $361 | $355 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,581 | $1,498 | $2,282 | $1,939 | $2,239 | $1,412 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $743 | $2,474 | $724 | $697 | $1,171 | $696 | 🟢 |
| CAPI Nativo · Impermeables | $1,614 | $2,736 | — | $1,424 | $2,525 | $2,232 | 🟢 |
| RADIO - Fincas | $1,459 | $4,514 | $860 | $2,098 | $1,084 | $4,269 | 🔴 |
| TEST Creativos - API | $936 | $1,408 | $1,399 | $1,266 | $1,559 | $2,056 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,178 | $1,226 | $2,092 | $931 | $963 | $937 | 🟡 |
| Motorizados - API | $669 | $506 | $756 | $460 | $637 | $1,340 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.94 | 2.90 | 2.80 | 1.64 | 1.61 | 1.29 | 🔴 |
| Domiciliarios VIDEO INTER - API | 5.61 | 3.40 | 3.71 | 4.46 | 5.41 | 3.84 | 🔴 |
| RADIO - Seguridad / Negocios | 2.08 | 2.21 | 2.03 | 2.02 | 2.25 | 1.45 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.60 | 4.50 | 2.94 | 2.36 | 3.66 | 3.02 | 🔴 |
| Motorizados - INTER | 4.76 | 4.94 | 4.55 | 4.56 | 6.02 | 4.00 | 🔴 |
| Motorizados - Q58 | 3.19 | 3.98 | 3.18 | 2.99 | 3.85 | 3.66 | 🟡 |
| Domiciliarios - Expancion - INTER | 3.07 | 2.91 | 1.98 | 2.62 | 2.87 | 2.59 | 🟡 |
| CAPI Nativo · Q58 MAX | 4.93 | 4.49 | 1.54 | 1.95 | 2.63 | 2.26 | 🟡 |
| Domiciliarios VIDEO - API | 3.03 | 3.55 | 5.48 | 5.51 | 5.85 | 6.29 | 🟢 |
| Domiciliarios INTER - API | 4.75 | 5.29 | 4.41 | 6.11 | 5.01 | 5.73 | 🟢 |
| Domiciliarios - API | 2.72 | 5.18 | 7.76 | 7.11 | 8.36 | 8.06 | 🟡 |
| RADIO - Moteros | 3.80 | 2.88 | 2.62 | 1.88 | 1.95 | 2.82 | 🟢 |
| Domiciliarios Q58 - | 2.89 | 6.09 | 3.03 | 3.47 | 3.24 | 3.69 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.29 | 2.02 | — | 1.18 | 1.19 | 2.52 | 🟢 |
| Domiciliarios - Expancion - Q58 | 5.54 | 6.73 | 7.39 | 6.61 | 9.54 | 11.41 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.44 | 2.75 | 1.54 | 1.80 | 1.61 | 2.40 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 6.22 | 1.83 | 3.66 | 5.12 | 3.14 | 4.77 | 🟢 |
| CAPI Nativo · Impermeables | 6.05 | 3.22 | — | 6.64 | 3.90 | 6.21 | 🟢 |
| RADIO - Fincas | 3.58 | 1.21 | 5.22 | 2.46 | 3.66 | 1.10 | 🔴 |
| TEST Creativos - API | 6.87 | 4.16 | 3.75 | 3.93 | 4.03 | 2.31 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.79 | 3.14 | 1.78 | 4.46 | 4.31 | 4.24 | 🟡 |
| Motorizados - API | 8.33 | 12.38 | 8.08 | 13.89 | 10.85 | 5.41 | 🔴 |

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
| 2026-12-21 | $755,792 | 666 | $1,135 | $3,797 | 3.35 | $313,307 |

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
