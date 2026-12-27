# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-26 20:02 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$1,255,353** |
| gastado hoy (hasta las 19h) | $358,961 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $388,250 |
| saldo proyectado a medianoche | $1,226,064 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–19:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-22 | $588,349 | 489 | **$1,203** | $3,726 | 3.10 |
| 2026-12-23 | $372,398 | 335 | **$1,112** | $3,500 | 3.15 |
| 2026-12-24 | $166,813 | 168 | **$993** | $3,461 | 3.49 |
| 2026-12-25 | $176,083 | 208 | **$847** | $3,063 | 3.62 |
| 2026-12-26 **HOY** | $358,961 | 369 | **$973** | $3,287 | 3.38 |

🟠 Hoy va 15% más caro que ayer a la misma hora ($973 vs $847).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   973  =  $ 3,287  ÷  3.38
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,287 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.38 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $104,951 | — | 56 | $1,874 | 2.11 |
| Domiciliarios VIDEO Q58 - | $40,500 | $37,766 | 93% | 46 | $821 | 3.74 |
| Motorizados - INTER | $35,000 | $33,679 | 96% | 45 | $748 | 4.01 |
| Domiciliarios VIDEO INTER - API | $35,000 | $31,224 | 89% | 37 | $844 | 3.85 |
| Motorizados - Q58 | $34,500 | $30,153 | 87% | 32 | $942 | 2.50 |
| Domiciliarios - Expancion - INTER | $28,000 | $25,474 | 91% | 27 | $943 | 2.23 |
| Domiciliarios VIDEO - API | $21,000 | $19,438 | 93% | 27 | $720 | 7.15 |
| Domiciliarios INTER - API | $18,000 | $16,484 | 92% | 38 | $434 | 4.91 |
| CAPI Nativo · Q58 MAX | $0 | $10,192 | — | 5 | $2,038 | 5.29 |
| Domiciliarios Q58 - | $10,500 | $9,992 | 95% | 9 | $1,110 | 2.94 |
| Domiciliarios - API | $10,000 | $9,663 | 97% | 11 | $878 | 7.11 |
| TEST Creativos - API | $7,000 | $6,579 | 94% | 9 | $731 | 6.01 |
| Domiciliarios - Expancion - Q58 | $6,500 | $6,320 | 97% | 10 | $632 | 4.20 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $5,283 | 96% | 3 | $1,761 | 2.11 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $5,122 | 93% | 8 | $640 | 5.30 |
| Motorizados - API | $5,000 | $4,267 | 85% | 5 | $853 | 8.38 |
| CAPI Nativo · Impermeables | $0 | $2,374 | — | 0 | — | 0.00 |
| RADIO - Moteros | $0 | $0 | — | 1 | $0 | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $358,961 | 369 | **$973** | $2,402 | **40%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$17,882**/pedido |
| utilidad estimada de lo que va del día | **$233,378** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,378 | $2,727 | $1,789 | $1,620 | $1,444 | $1,874 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,091 | $1,173 | $1,173 | $1,322 | $1,178 | $821 | 🟢 |
| Motorizados - INTER | $686 | $793 | $739 | $474 | $688 | $748 | 🟡 |
| Domiciliarios VIDEO INTER - API | $802 | $938 | $1,097 | $768 | $691 | $844 | 🔴 |
| Motorizados - Q58 | $924 | $835 | $774 | $654 | $1,144 | $942 | 🟢 |
| Domiciliarios - Expancion - INTER | $867 | $863 | $984 | $977 | $520 | $943 | 🔴 |
| Domiciliarios VIDEO - API | $888 | $891 | $1,017 | $1,014 | $668 | $720 | 🟡 |
| Domiciliarios INTER - API | $559 | $427 | $661 | $615 | $345 | $434 | 🔴 |
| CAPI Nativo · Q58 MAX | $3,401 | $4,675 | $3,679 | $17,546 | $2,574 | $2,038 | 🟢 |
| Domiciliarios Q58 - | $1,683 | $1,269 | $1,196 | $810 | $1,765 | $1,110 | 🟢 |
| Domiciliarios - API | $671 | $799 | $1,259 | $1,467 | $909 | $878 | 🟡 |
| TEST Creativos - API | $1,559 | $1,371 | $1,110 | $1,536 | $1,644 | $731 | 🟢 |
| Domiciliarios - Expancion - Q58 | $363 | $368 | $852 | $324 | $352 | $632 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $968 | $1,376 | $829 | — | $871 | $1,761 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $1,171 | $815 | $3,160 | $707 | $1,343 | $640 | 🟢 |
| Motorizados - API | $638 | $831 | $1,076 | — | $2,646 | $853 | 🟢 |
| CAPI Nativo · Impermeables | $2,534 | $1,972 | $2,670 | — | $860 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.61 | 1.50 | 2.37 | 2.87 | 2.82 | 2.11 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.65 | 2.88 | 2.50 | 2.00 | 2.55 | 3.74 | 🟢 |
| Motorizados - INTER | 6.02 | 4.88 | 4.49 | 6.72 | 4.55 | 4.01 | 🟡 |
| Domiciliarios VIDEO INTER - API | 5.40 | 4.01 | 3.06 | 5.33 | 5.58 | 3.85 | 🔴 |
| Motorizados - Q58 | 3.85 | 3.67 | 3.27 | 2.80 | 1.87 | 2.50 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.87 | 2.84 | 2.29 | 1.71 | 3.42 | 2.23 | 🔴 |
| Domiciliarios VIDEO - API | 5.84 | 5.38 | 4.15 | 3.37 | 5.24 | 7.15 | 🟢 |
| Domiciliarios INTER - API | 5.01 | 6.15 | 3.11 | 2.82 | 6.79 | 4.91 | 🔴 |
| CAPI Nativo · Q58 MAX | 2.62 | 1.79 | 2.01 | 0.38 | 2.85 | 5.29 | 🟢 |
| Domiciliarios Q58 - | 3.24 | 3.00 | 2.75 | 4.50 | 2.49 | 2.94 | 🟢 |
| Domiciliarios - API | 8.36 | 7.11 | 3.66 | 2.80 | 4.90 | 7.11 | 🟢 |
| TEST Creativos - API | 4.03 | 3.07 | 3.52 | 2.02 | 2.11 | 6.01 | 🟢 |
| Domiciliarios - Expancion - Q58 | 9.52 | 10.32 | 3.43 | 8.76 | 8.72 | 4.20 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.31 | 2.54 | 4.71 | — | 3.08 | 2.11 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.14 | 4.24 | 1.03 | 4.88 | 2.62 | 5.30 | 🟢 |
| Motorizados - API | 10.84 | 7.61 | 4.55 | — | 1.94 | 8.38 | 🟢 |
| CAPI Nativo · Impermeables | 3.88 | 5.52 | 3.33 | — | 14.93 | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-20 | $625,815 | 596 | $1,050 | $3,483 | 3.32 | $330,916 |
| 2026-12-21 | $757,439 | 666 | $1,137 | $3,802 | 3.34 | $311,660 |
| 2026-12-22 | $758,467 | 639 | $1,187 | $3,719 | 3.13 | $267,290 |
| 2026-12-23 | $463,695 | 404 | $1,148 | $3,412 | 2.97 | $184,828 |
| 2026-12-24 | $193,046 | 194 | $995 | $3,098 | 3.11 | $118,373 |
| 2026-12-25 | $208,429 | 254 | $821 | $3,101 | 3.78 | $199,306 |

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
