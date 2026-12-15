# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-15 00:10 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$119,145** |
| gastado hoy (hasta las 0h) | $0 |
| presupuesto activo | $495,000/día |
| cierre proyectado del día | $728,418 |
| saldo proyectado a medianoche | $-609,272 |
| objetivo (cubrir un día de 143% + colchón) | $727,850 |

### 🔴 RECARGAR $608,705 — entra en zona de freno a las 7:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–0:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-11 | $6,641 | 8 | **$830** | $4,496 | 5.42 |
| 2026-12-12 | $5,050 | 5 | **$1,010** | $2,676 | 2.65 |
| 2026-12-13 | $15,783 | 14 | **$1,127** | $3,140 | 2.79 |

🟠 Hoy va 12% más caro que ayer a la misma hora ($1,127 vs $1,010).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,127  =  $ 3,140  ÷  2.79
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,140 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 2.79 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $527 | — | 0 | — | 0.00 |
| CAPI Nativo · Q58 MAX | $0 | $347 | — | 0 | — | 0.00 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $80 | — | 0 | — | 0.00 |
| Domiciliarios VIDEO Q58 - | $58,000 | $29 | 0% | 0 | — | 0.00 |
| RADIO - Fincas | $10,000 | $3 | 0% | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-10 | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,871 | $2,314 | $1,845 | $1,567 | $3,112 | — | 🔴 |
| CAPI Nativo · Q58 MAX | $1,471 | $1,150 | $1,032 | $787 | $1,565 | — | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,292 | $2,212 | $2,255 | $2,310 | $3,954 | — | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,290 | $1,162 | $1,247 | $1,066 | $1,717 | — | 🔴 |
| RADIO - Fincas | $950 | $1,304 | $2,116 | $2,132 | $1,060 | — | 🟢 |
| TEST Creativos - API | $2,340 | $1,409 | $1,116 | $3,738 | $1,244 | — | 🟢 |
| Domiciliarios - API | $820 | $709 | $1,005 | $1,021 | $1,496 | — | 🔴 |
| Motorizados - API | $897 | $856 | $504 | $678 | $828 | — | 🔴 |
| Domiciliarios VIDEO - API | $461 | $564 | $634 | $694 | $828 | — | 🔴 |
| Domiciliarios VIDEO INTER - API | $694 | $823 | $917 | $932 | $1,144 | — | 🔴 |
| Domiciliarios - Expancion - INTER | $756 | $1,094 | $949 | $816 | $1,134 | — | 🔴 |
| Domiciliarios INTER - API | $669 | $682 | $637 | $741 | $991 | — | 🔴 |
| Motorizados - INTER | $750 | $844 | $776 | $740 | $935 | — | 🔴 |
| Domiciliarios - Expancion - Q58 | $467 | $562 | $628 | $569 | $610 | — | 🟡 |
| Domiciliarios Q58 - | $1,029 | $819 | $1,027 | $1,942 | $1,913 | — | 🟡 |
| Motorizados - Q58 | $797 | $900 | $862 | $1,086 | $986 | — | 🟢 |
| RADIO - Seguridad / Negocios | $1,307 | $2,125 | $2,318 | $2,267 | $1,573 | — | 🟢 |
| RADIO - Moteros | $2,529 | $1,373 | $708 | $1,537 | $1,778 | — | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $467 | $796 | $837 | $709 | $629 | — | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,905 | $1,567 | $2,063 | $3,428 | $1,824 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $958 | $995 | $1,294 | $1,024 | $1,195 | — | 🔴 |
| CAPI Nativo · Impermeables | $2,970 | $2,268 | $1,887 | $3,554 | — | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-10 | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.90 | 1.75 | 3.00 | 3.32 | 1.63 | — | 🔴 |
| CAPI Nativo · Q58 MAX | 4.04 | 5.53 | 7.98 | 7.81 | 3.47 | — | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.40 | 3.87 | 4.40 | 3.77 | 1.69 | — | 🔴 |
| Domiciliarios VIDEO Q58 - | 2.78 | 2.78 | 2.67 | 3.19 | 2.14 | — | 🔴 |
| RADIO - Fincas | 4.63 | 3.05 | 2.11 | 2.24 | 5.07 | — | 🟢 |
| TEST Creativos - API | 2.23 | 4.24 | 3.08 | 0.92 | 3.97 | — | 🟢 |
| Domiciliarios - API | 5.86 | 6.72 | 5.50 | 5.20 | 3.72 | — | 🔴 |
| Motorizados - API | 5.82 | 6.16 | 11.96 | 8.86 | 7.21 | — | 🔴 |
| Domiciliarios VIDEO - API | 9.32 | 7.78 | 6.70 | 5.65 | 5.61 | — | 🟡 |
| Domiciliarios VIDEO INTER - API | 6.06 | 6.07 | 5.35 | 4.27 | 3.72 | — | 🟡 |
| Domiciliarios - Expancion - INTER | 3.47 | 2.07 | 2.41 | 2.86 | 2.70 | — | 🟡 |
| Domiciliarios INTER - API | 5.00 | 3.40 | 5.07 | 3.63 | 3.10 | — | 🟡 |
| Motorizados - INTER | 6.89 | 4.75 | 6.23 | 5.42 | 4.95 | — | 🟡 |
| Domiciliarios - Expancion - Q58 | 7.48 | 4.23 | 5.61 | 4.83 | 4.73 | — | 🟡 |
| Domiciliarios Q58 - | 5.20 | 5.59 | 4.63 | 2.47 | 3.30 | — | 🟢 |
| Motorizados - Q58 | 3.46 | 2.77 | 2.62 | 2.34 | 3.55 | — | 🟢 |
| RADIO - Seguridad / Negocios | 2.77 | 1.55 | 1.58 | 1.56 | 2.75 | — | 🟢 |
| RADIO - Moteros | 2.31 | 3.42 | 7.10 | 2.88 | 2.97 | — | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 6.83 | 3.00 | 4.26 | 3.66 | 7.72 | — | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.12 | 2.42 | 1.88 | 1.05 | 2.23 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.09 | 3.31 | 2.89 | 3.28 | 3.29 | — | 🟡 |
| CAPI Nativo · Impermeables | 1.40 | 3.14 | 3.41 | 1.48 | — | — | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-09 | $769,858 | 748 | $1,029 | $4,032 | 3.92 | $430,872 |
| 2026-12-10 | $689,561 | 622 | $1,109 | $3,848 | 3.47 | $308,907 |
| 2026-12-11 | $688,452 | 664 | $1,037 | $3,418 | 3.30 | $377,437 |
| 2026-12-12 | $639,342 | 610 | $1,048 | $4,020 | 3.84 | $339,863 |
| 2026-12-13 | $741,874 | 717 | $1,035 | $3,553 | 3.43 | $409,093 |
| 2026-12-14 | $731,146 | 553 | $1,322 | $4,387 | 3.32 | $156,560 |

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
