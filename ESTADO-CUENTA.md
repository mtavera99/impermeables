# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-27 03:59 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$1,205,752** |
| gastado hoy (hasta las 3h) | $21,503 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $310,140 |
| saldo proyectado a medianoche | $917,115 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–3:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-23 | $21,772 | 26 | **$837** | $3,165 | 3.78 |
| 2026-12-24 | $16,752 | 21 | **$798** | $2,964 | 3.72 |
| 2026-12-25 | $9,116 | 16 | **$570** | $1,143 | 2.01 |
| 2026-12-26 | $9,935 | 17 | **$584** | $2,777 | 4.75 |
| 2026-12-27 **HOY** | $21,503 | 31 | **$694** | $2,621 | 3.78 |

🟠 Hoy va 19% más caro que ayer a la misma hora ($694 vs $584).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   694  =  $ 2,621  ÷  3.78
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $2,621 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.78 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $5,348 | — | 2 | $2,674 | 1.28 |
| Domiciliarios VIDEO Q58 - | $40,500 | $2,114 | 5% | 5 | $423 | 5.70 |
| Motorizados - INTER | $35,000 | $1,887 | 5% | 3 | $629 | 3.95 |
| Domiciliarios - Expancion - INTER | $28,000 | $1,857 | 7% | 4 | $464 | 2.82 |
| Domiciliarios VIDEO - API | $21,000 | $1,647 | 8% | 4 | $412 | 10.55 |
| Motorizados - Q58 | $34,500 | $1,646 | 5% | 3 | $549 | 2.65 |
| Domiciliarios VIDEO INTER - API | $35,000 | $1,321 | 4% | 2 | $660 | 5.09 |
| Domiciliarios - API | $10,000 | $1,031 | 10% | 3 | $344 | 16.85 |
| TEST Creativos - API | $7,000 | $811 | 12% | 1 | $811 | 8.13 |
| Domiciliarios INTER - API | $18,000 | $762 | 4% | 1 | $762 | 1.95 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $652 | 12% | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $6,500 | $613 | 9% | 0 | — | 0.00 |
| CAPI Nativo · Q58 MAX | $0 | $575 | — | 0 | — | 0.00 |
| Domiciliarios Q58 - | $10,500 | $562 | 5% | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $284 | 6% | 3 | $95 | 41.67 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $284 | 5% | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $109 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $21,503 | 31 | **$694** | $2,402 | **29%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$12,751**/pedido |
| utilidad estimada de lo que va del día | **$28,260** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | 12-27 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,727 | $1,789 | $1,620 | $1,444 | $1,803 | $2,674 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,173 | $1,173 | $1,322 | $1,178 | $813 | $423 | 🟢 |
| Motorizados - INTER | $793 | $739 | $474 | $688 | $749 | $629 | 🟢 |
| Domiciliarios - Expancion - INTER | $863 | $984 | $977 | $520 | $950 | $464 | 🟢 |
| Domiciliarios VIDEO - API | $891 | $1,017 | $1,014 | $668 | $668 | $412 | 🟢 |
| Motorizados - Q58 | $835 | $774 | $654 | $1,146 | $922 | $549 | 🟢 |
| Domiciliarios VIDEO INTER - API | $938 | $1,097 | $768 | $691 | $824 | $660 | 🟢 |
| Domiciliarios - API | $799 | $1,259 | $1,467 | $913 | $920 | $344 | 🟢 |
| TEST Creativos - API | $1,371 | $1,110 | $1,536 | $1,644 | $801 | $811 | 🟡 |
| Domiciliarios INTER - API | $427 | $661 | $615 | $345 | $403 | $762 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,376 | $829 | — | $871 | $1,402 | — | 🔴 |
| Domiciliarios - Expancion - Q58 | $368 | $852 | $324 | $352 | $417 | — | 🔴 |
| CAPI Nativo · Q58 MAX | $4,675 | $3,679 | $17,546 | $2,574 | $2,218 | — | 🟢 |
| Domiciliarios Q58 - | $1,269 | $1,196 | $810 | $1,765 | $1,069 | — | 🟢 |
| Motorizados - API | $831 | $1,076 | — | $2,646 | $986 | $95 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $815 | $3,160 | $707 | $1,343 | $706 | — | 🟢 |
| CAPI Nativo · Impermeables | $1,972 | $2,670 | — | $860 | — | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | 12-27 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.50 | 2.37 | 2.87 | 2.82 | 2.21 | 1.28 | 🔴 |
| Domiciliarios VIDEO Q58 - | 2.88 | 2.50 | 2.00 | 2.55 | 3.63 | 5.70 | 🟢 |
| Motorizados - INTER | 4.88 | 4.49 | 6.72 | 4.55 | 3.97 | 3.95 | 🟡 |
| Domiciliarios - Expancion - INTER | 2.84 | 2.29 | 1.71 | 3.42 | 2.11 | 2.82 | 🟢 |
| Domiciliarios VIDEO - API | 5.38 | 4.15 | 3.37 | 5.24 | 7.59 | 10.55 | 🟢 |
| Motorizados - Q58 | 3.67 | 3.27 | 2.80 | 1.87 | 2.38 | 2.65 | 🟢 |
| Domiciliarios VIDEO INTER - API | 4.01 | 3.06 | 5.33 | 5.58 | 3.97 | 5.09 | 🟢 |
| Domiciliarios - API | 7.11 | 3.66 | 2.80 | 4.90 | 6.65 | 16.85 | 🟢 |
| TEST Creativos - API | 3.07 | 3.52 | 2.02 | 2.11 | 5.49 | 8.13 | 🟢 |
| Domiciliarios INTER - API | 6.15 | 3.11 | 2.82 | 6.79 | 5.16 | 1.95 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.54 | 4.71 | — | 3.08 | 2.64 | — | 🟡 |
| Domiciliarios - Expancion - Q58 | 10.32 | 3.43 | 8.76 | 8.72 | 6.28 | — | 🔴 |
| CAPI Nativo · Q58 MAX | 1.79 | 2.01 | 0.38 | 2.85 | 5.03 | — | 🟢 |
| Domiciliarios Q58 - | 3.00 | 2.75 | 4.50 | 2.49 | 2.94 | — | 🟢 |
| Motorizados - API | 7.61 | 4.55 | — | 1.94 | 6.08 | 41.67 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.24 | 1.03 | 4.88 | 2.62 | 4.85 | — | 🟢 |
| CAPI Nativo · Impermeables | 5.52 | 3.33 | — | 14.93 | — | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-21 | $757,439 | 666 | $1,137 | $3,802 | 3.34 | $311,660 |
| 2026-12-22 | $758,467 | 639 | $1,187 | $3,719 | 3.13 | $267,290 |
| 2026-12-23 | $463,695 | 404 | $1,148 | $3,412 | 2.97 | $184,828 |
| 2026-12-24 | $193,046 | 194 | $995 | $3,098 | 3.11 | $118,373 |
| 2026-12-25 | $208,491 | 254 | $821 | $3,102 | 3.78 | $199,244 |
| 2026-12-26 | $387,834 | 415 | $935 | $3,195 | 3.42 | $278,346 |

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
