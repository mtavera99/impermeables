# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-27 15:52 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$907,226** |
| gastado hoy (hasta las 15h) | $318,039 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $409,980 |
| saldo proyectado a medianoche | $815,286 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–15:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-23 | $263,852 | 235 | **$1,123** | $3,742 | 3.33 |
| 2026-12-24 | $129,804 | 140 | **$927** | $3,619 | 3.90 |
| 2026-12-25 | $125,228 | 146 | **$858** | $2,983 | 3.48 |
| 2026-12-26 | $288,175 | 273 | **$1,056** | $3,399 | 3.22 |
| 2026-12-27 **HOY** | $318,039 | 273 | **$1,165** | $3,256 | 2.79 |

🟠 Hoy va 10% más caro que ayer a la misma hora ($1,165 vs $1,056).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,165  =  $ 3,256  ÷  2.79
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,256 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 2.79 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $84,790 | — | 27 | $3,140 | 1.15 |
| Domiciliarios VIDEO Q58 - | $40,500 | $31,535 | 78% | 38 | $830 | 3.18 |
| Motorizados - INTER | $35,000 | $28,175 | 80% | 27 | $1,044 | 3.21 |
| Domiciliarios VIDEO INTER - API | $35,000 | $26,515 | 76% | 32 | $829 | 3.83 |
| Motorizados - Q58 | $34,500 | $25,077 | 73% | 23 | $1,090 | 2.30 |
| Domiciliarios - Expancion - INTER | $28,000 | $20,489 | 73% | 20 | $1,024 | 1.93 |
| CAPI Nativo · Q58 MAX | $0 | $18,835 | — | 5 | $3,767 | 2.02 |
| Domiciliarios VIDEO - API | $21,000 | $18,668 | 89% | 29 | $644 | 7.23 |
| Domiciliarios INTER - API | $18,000 | $14,272 | 79% | 20 | $714 | 3.10 |
| Domiciliarios - API | $10,000 | $9,932 | 99% | 15 | $662 | 7.82 |
| Domiciliarios Q58 - | $10,500 | $8,383 | 80% | 5 | $1,677 | 1.99 |
| Domiciliarios - Expancion - Q58 | $6,500 | $6,316 | 97% | 11 | $574 | 4.45 |
| TEST Creativos - API | $7,000 | $6,288 | 90% | 2 | $3,144 | 2.03 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $5,516 | 100% | 3 | $1,839 | 1.57 |
| Motorizados - API | $5,000 | $4,842 | 97% | 13 | $372 | 15.12 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $4,826 | 88% | 1 | $4,826 | 0.76 |
| CAPI Nativo · Impermeables | $0 | $3,580 | — | 2 | $1,790 | 6.80 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $318,039 | 273 | **$1,165** | $2,402 | **49%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$21,415**/pedido |
| utilidad estimada de lo que va del día | **$120,195** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | 12-27 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,727 | $1,789 | $1,620 | $1,444 | $1,807 | $3,140 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,173 | $1,173 | $1,322 | $1,178 | $814 | $830 | 🟡 |
| Motorizados - INTER | $793 | $739 | $474 | $688 | $751 | $1,044 | 🔴 |
| Domiciliarios VIDEO INTER - API | $938 | $1,097 | $768 | $692 | $827 | $829 | 🟡 |
| Motorizados - Q58 | $835 | $774 | $654 | $1,146 | $924 | $1,090 | 🔴 |
| Domiciliarios - Expancion - INTER | $863 | $984 | $977 | $520 | $951 | $1,024 | 🟡 |
| CAPI Nativo · Q58 MAX | $4,675 | $3,679 | $17,546 | $2,574 | $2,221 | $3,767 | 🔴 |
| Domiciliarios VIDEO - API | $891 | $1,017 | $1,014 | $668 | $673 | $644 | 🟡 |
| Domiciliarios INTER - API | $427 | $661 | $615 | $345 | $404 | $714 | 🔴 |
| Domiciliarios - API | $799 | $1,259 | $1,467 | $913 | $922 | $662 | 🟢 |
| Domiciliarios Q58 - | $1,269 | $1,196 | $810 | $1,765 | $1,069 | $1,677 | 🔴 |
| Domiciliarios - Expancion - Q58 | $368 | $852 | $324 | $352 | $418 | $574 | 🔴 |
| TEST Creativos - API | $1,371 | $1,110 | $1,536 | $1,644 | $802 | $3,144 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,376 | $829 | — | $871 | $1,407 | $1,839 | 🔴 |
| Motorizados - API | $831 | $1,076 | — | $2,646 | $987 | $372 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $815 | $3,160 | $707 | $1,343 | $708 | $4,826 | 🔴 |
| CAPI Nativo · Impermeables | $1,972 | $2,670 | — | $860 | — | $1,790 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | 12-27 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.50 | 2.37 | 2.87 | 2.82 | 2.20 | 1.15 | 🔴 |
| Domiciliarios VIDEO Q58 - | 2.88 | 2.50 | 2.00 | 2.55 | 3.62 | 3.18 | 🟡 |
| Motorizados - INTER | 4.88 | 4.49 | 6.72 | 4.55 | 3.96 | 3.21 | 🔴 |
| Domiciliarios VIDEO INTER - API | 4.01 | 3.06 | 5.33 | 5.58 | 3.95 | 3.83 | 🟡 |
| Motorizados - Q58 | 3.67 | 3.27 | 2.80 | 1.87 | 2.38 | 2.30 | 🟡 |
| Domiciliarios - Expancion - INTER | 2.84 | 2.29 | 1.71 | 3.42 | 2.11 | 1.93 | 🟡 |
| CAPI Nativo · Q58 MAX | 1.79 | 2.01 | 0.38 | 2.85 | 5.02 | 2.02 | 🔴 |
| Domiciliarios VIDEO - API | 5.38 | 4.15 | 3.37 | 5.24 | 7.58 | 7.23 | 🟡 |
| Domiciliarios INTER - API | 6.15 | 3.11 | 2.82 | 6.79 | 5.14 | 3.10 | 🔴 |
| Domiciliarios - API | 7.11 | 3.66 | 2.80 | 4.90 | 6.62 | 7.82 | 🟢 |
| Domiciliarios Q58 - | 3.00 | 2.75 | 4.50 | 2.49 | 2.93 | 1.99 | 🔴 |
| Domiciliarios - Expancion - Q58 | 10.32 | 3.43 | 8.76 | 8.72 | 6.25 | 4.45 | 🔴 |
| TEST Creativos - API | 3.07 | 3.52 | 2.02 | 2.11 | 5.48 | 2.03 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.54 | 4.71 | — | 3.08 | 2.63 | 1.57 | 🔴 |
| Motorizados - API | 7.61 | 4.55 | — | 1.94 | 6.05 | 15.12 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.24 | 1.03 | 4.88 | 2.62 | 4.82 | 0.76 | 🔴 |
| CAPI Nativo · Impermeables | 5.52 | 3.33 | — | 14.93 | — | 6.80 | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-21 | $757,439 | 666 | $1,137 | $3,802 | 3.34 | $311,660 |
| 2026-12-22 | $758,467 | 639 | $1,187 | $3,719 | 3.13 | $267,290 |
| 2026-12-23 | $463,695 | 404 | $1,148 | $3,412 | 2.97 | $184,828 |
| 2026-12-24 | $193,046 | 194 | $995 | $3,098 | 3.11 | $118,373 |
| 2026-12-25 | $208,506 | 254 | $821 | $3,102 | 3.78 | $199,229 |
| 2026-12-26 | $388,778 | 415 | $937 | $3,194 | 3.41 | $277,402 |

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
