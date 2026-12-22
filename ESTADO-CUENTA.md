# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-22 16:28 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$203,423** |
| gastado hoy (hasta las 16h) | $468,734 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $758,506 |
| saldo proyectado a medianoche | $-86,350 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🔴 RECARGAR $27,093 — entra en zona de freno a las 21:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–16:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-18 | $353,946 | 307 | **$1,153** | $4,527 | 3.93 |
| 2026-12-19 | $348,348 | 300 | **$1,161** | $4,096 | 3.53 |
| 2026-12-20 | $397,267 | 351 | **$1,132** | $3,531 | 3.12 |
| 2026-12-21 | $380,614 | 376 | **$1,012** | $4,000 | 3.95 |
| 2026-12-22 **HOY** | $468,734 | 359 | **$1,306** | $3,896 | 2.98 |

🟠 Hoy va 29% más caro que ayer a la misma hora ($1,306 vs $1,012).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,306  =  $ 3,896  ÷  2.98
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,896 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 2.98 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $123,303 | — | 41 | $3,007 | 1.33 |
| RADIO - Seguridad / Negocios | $68,000 | $42,371 | 62% | 21 | $2,018 | 1.66 |
| Domiciliarios VIDEO INTER - API | $50,000 | $40,730 | 81% | 39 | $1,044 | 3.84 |
| Domiciliarios VIDEO Q58 - | $58,000 | $37,840 | 65% | 28 | $1,351 | 2.74 |
| Motorizados - INTER | $50,000 | $32,749 | 65% | 32 | $1,023 | 3.96 |
| Motorizados - Q58 | $49,000 | $32,037 | 65% | 35 | $915 | 3.50 |
| Domiciliarios - Expancion - INTER | $40,000 | $27,030 | 68% | 27 | $1,001 | 2.53 |
| CAPI Nativo · Q58 MAX | $0 | $24,243 | — | 6 | $4,040 | 2.12 |
| Domiciliarios VIDEO - API | $30,000 | $19,028 | 63% | 22 | $865 | 5.93 |
| Domiciliarios INTER - API | $26,000 | $14,628 | 56% | 34 | $430 | 6.22 |
| Domiciliarios - API | $14,000 | $10,809 | 77% | 15 | $721 | 8.59 |
| RADIO - Moteros | $18,000 | $9,342 | 52% | 7 | $1,335 | 2.96 |
| Domiciliarios Q58 - | $15,000 | $8,443 | 56% | 6 | $1,407 | 3.19 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $6,969 | — | 2 | $3,484 | 2.35 |
| Domiciliarios - Expancion - Q58 | $9,000 | $6,780 | 75% | 18 | $377 | 10.71 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $6,392 | 64% | 5 | $1,278 | 2.72 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $5,217 | 65% | 8 | $652 | 5.14 |
| CAPI Nativo · Impermeables | $0 | $4,729 | — | 2 | $2,364 | 5.81 |
| RADIO - Fincas | $7,000 | $4,704 | 67% | 1 | $4,704 | 0.99 |
| TEST Creativos - API | $10,000 | $4,573 | 46% | 2 | $2,286 | 2.06 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $3,891 | 49% | 4 | $973 | 4.00 |
| Motorizados - API | $5,000 | $2,926 | 59% | 4 | $732 | 9.66 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $468,734 | 359 | **$1,306** | $2,402 | **54%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$24,001**/pedido |
| utilidad estimada de lo que va del día | **$107,552** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,234 | $2,017 | $1,584 | $2,650 | $2,373 | $3,007 | 🔴 |
| RADIO - Seguridad / Negocios | $1,486 | $1,690 | $1,534 | $1,231 | $1,244 | $2,018 | 🔴 |
| Domiciliarios VIDEO INTER - API | $802 | $1,267 | $1,131 | $926 | $801 | $1,044 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,093 | $1,022 | $1,341 | $1,506 | $1,091 | $1,351 | 🔴 |
| Motorizados - INTER | $915 | $984 | $928 | $790 | $686 | $1,023 | 🔴 |
| Motorizados - Q58 | $984 | $988 | $1,075 | $1,020 | $924 | $915 | 🟡 |
| Domiciliarios - Expancion - INTER | $819 | $972 | $1,260 | $871 | $867 | $1,001 | 🔴 |
| CAPI Nativo · Q58 MAX | $1,710 | $2,414 | $5,741 | $4,718 | $3,348 | $4,040 | 🔴 |
| Domiciliarios VIDEO - API | $1,308 | $1,348 | $871 | $840 | $887 | $865 | 🟡 |
| Domiciliarios INTER - API | $573 | $624 | $662 | $444 | $559 | $430 | 🟢 |
| Domiciliarios - API | $1,836 | $1,028 | $727 | $852 | $671 | $721 | 🟡 |
| RADIO - Moteros | $1,145 | $1,645 | $1,568 | $1,766 | $1,890 | $1,335 | 🟢 |
| Domiciliarios Q58 - | $1,808 | $1,036 | $1,642 | $1,343 | $1,683 | $1,407 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,712 | $4,931 | — | $6,315 | $5,352 | $3,484 | 🟢 |
| Domiciliarios - Expancion - Q58 | $542 | $652 | $461 | $492 | $361 | $377 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,581 | $1,498 | $2,282 | $1,939 | $2,239 | $1,278 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $743 | $2,474 | $724 | $697 | $1,171 | $652 | 🟢 |
| CAPI Nativo · Impermeables | $1,614 | $2,736 | — | $1,424 | $2,528 | $2,364 | 🟢 |
| RADIO - Fincas | $1,459 | $4,514 | $860 | $2,098 | $1,084 | $4,704 | 🔴 |
| TEST Creativos - API | $936 | $1,408 | $1,399 | $1,266 | $1,559 | $2,286 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,178 | $1,226 | $2,092 | $931 | $968 | $973 | 🟡 |
| Motorizados - API | $669 | $506 | $756 | $460 | $637 | $732 | 🟡 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.94 | 2.90 | 2.80 | 1.64 | 1.61 | 1.33 | 🔴 |
| RADIO - Seguridad / Negocios | 2.08 | 2.21 | 2.03 | 2.02 | 2.25 | 1.66 | 🔴 |
| Domiciliarios VIDEO INTER - API | 5.61 | 3.40 | 3.71 | 4.46 | 5.41 | 3.84 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.60 | 4.50 | 2.94 | 2.36 | 3.66 | 2.74 | 🔴 |
| Motorizados - INTER | 4.76 | 4.94 | 4.55 | 4.56 | 6.02 | 3.96 | 🔴 |
| Motorizados - Q58 | 3.19 | 3.98 | 3.18 | 2.99 | 3.85 | 3.50 | 🟡 |
| Domiciliarios - Expancion - INTER | 3.07 | 2.91 | 1.98 | 2.62 | 2.87 | 2.53 | 🟡 |
| CAPI Nativo · Q58 MAX | 4.93 | 4.49 | 1.54 | 1.95 | 2.62 | 2.12 | 🔴 |
| Domiciliarios VIDEO - API | 3.03 | 3.55 | 5.48 | 5.51 | 5.84 | 5.93 | 🟡 |
| Domiciliarios INTER - API | 4.75 | 5.29 | 4.41 | 6.11 | 5.01 | 6.22 | 🟢 |
| Domiciliarios - API | 2.72 | 5.18 | 7.76 | 7.11 | 8.36 | 8.59 | 🟡 |
| RADIO - Moteros | 3.80 | 2.88 | 2.62 | 1.88 | 1.95 | 2.96 | 🟢 |
| Domiciliarios Q58 - | 2.89 | 6.09 | 3.03 | 3.47 | 3.24 | 3.19 | 🟡 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.29 | 2.02 | — | 1.18 | 1.19 | 2.35 | 🟢 |
| Domiciliarios - Expancion - Q58 | 5.54 | 6.73 | 7.39 | 6.61 | 9.54 | 10.71 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.44 | 2.75 | 1.54 | 1.80 | 1.61 | 2.72 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 6.22 | 1.83 | 3.66 | 5.12 | 3.14 | 5.14 | 🟢 |
| CAPI Nativo · Impermeables | 6.05 | 3.22 | — | 6.64 | 3.89 | 5.81 | 🟢 |
| RADIO - Fincas | 3.58 | 1.21 | 5.22 | 2.46 | 3.66 | 0.99 | 🔴 |
| TEST Creativos - API | 6.87 | 4.16 | 3.75 | 3.93 | 4.03 | 2.06 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.79 | 3.14 | 1.78 | 4.46 | 4.31 | 4.00 | 🟡 |
| Motorizados - API | 8.33 | 12.38 | 8.08 | 13.89 | 10.85 | 9.66 | 🟡 |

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
| 2026-12-21 | $755,983 | 666 | $1,135 | $3,798 | 3.35 | $313,116 |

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
