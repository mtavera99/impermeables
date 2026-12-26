# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-26 14:44 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$370,420** |
| gastado hoy (hasta las 14h) | $243,748 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $326,688 |
| saldo proyectado a medianoche | $287,480 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–14:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-22 | $416,773 | 323 | **$1,290** | $3,758 | 2.91 |
| 2026-12-23 | $247,527 | 218 | **$1,135** | $3,746 | 3.30 |
| 2026-12-24 | $121,103 | 130 | **$932** | $3,628 | 3.89 |
| 2026-12-25 | $114,339 | 131 | **$873** | $2,927 | 3.35 |
| 2026-12-26 **HOY** | $243,748 | 227 | **$1,074** | $3,419 | 3.18 |

🟠 Hoy va 23% más caro que ayer a la misma hora ($1,074 vs $873).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,074  =  $ 3,419  ÷  3.18
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,419 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.18 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $83,876 | — | 41 | $2,046 | 1.87 |
| Domiciliarios VIDEO Q58 - | $40,500 | $22,968 | 57% | 26 | $883 | 3.75 |
| Motorizados - INTER | $35,000 | $20,300 | 58% | 24 | $846 | 3.71 |
| Domiciliarios VIDEO INTER - API | $35,000 | $18,775 | 54% | 23 | $816 | 4.09 |
| Motorizados - Q58 | $34,500 | $18,316 | 53% | 19 | $964 | 2.63 |
| Domiciliarios - Expancion - INTER | $28,000 | $15,753 | 56% | 13 | $1,212 | 1.80 |
| Domiciliarios VIDEO - API | $21,000 | $12,815 | 61% | 23 | $557 | 9.20 |
| Domiciliarios INTER - API | $18,000 | $9,869 | 55% | 22 | $449 | 5.02 |
| Domiciliarios - API | $10,000 | $6,914 | 69% | 7 | $988 | 6.71 |
| Domiciliarios Q58 - | $10,500 | $6,808 | 65% | 7 | $973 | 3.37 |
| CAPI Nativo · Q58 MAX | $0 | $6,626 | — | 3 | $2,209 | 5.05 |
| TEST Creativos - API | $7,000 | $4,979 | 71% | 4 | $1,245 | 3.53 |
| Domiciliarios - Expancion - Q58 | $6,500 | $4,215 | 65% | 3 | $1,405 | 1.78 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $3,507 | 64% | 3 | $1,169 | 3.21 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $3,496 | 64% | 4 | $874 | 3.84 |
| Motorizados - API | $5,000 | $2,860 | 57% | 4 | $715 | 10.08 |
| CAPI Nativo · Impermeables | $0 | $1,671 | — | 0 | — | 0.00 |
| RADIO - Moteros | $0 | $0 | — | 1 | $0 | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $243,748 | 227 | **$1,074** | $2,402 | **45%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$19,739**/pedido |
| utilidad estimada de lo que va del día | **$120,645** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,378 | $2,727 | $1,789 | $1,620 | $1,443 | $2,046 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,091 | $1,173 | $1,173 | $1,322 | $1,177 | $883 | 🟢 |
| Motorizados - INTER | $686 | $793 | $739 | $474 | $688 | $846 | 🔴 |
| Domiciliarios VIDEO INTER - API | $802 | $938 | $1,097 | $768 | $691 | $816 | 🔴 |
| Motorizados - Q58 | $924 | $835 | $774 | $654 | $1,144 | $964 | 🟢 |
| Domiciliarios - Expancion - INTER | $867 | $863 | $984 | $977 | $518 | $1,212 | 🔴 |
| Domiciliarios VIDEO - API | $888 | $891 | $1,017 | $1,013 | $668 | $557 | 🟢 |
| Domiciliarios INTER - API | $559 | $427 | $661 | $615 | $345 | $449 | 🔴 |
| Domiciliarios - API | $671 | $799 | $1,259 | $1,467 | $907 | $988 | 🟡 |
| Domiciliarios Q58 - | $1,683 | $1,269 | $1,196 | $810 | $1,760 | $973 | 🟢 |
| CAPI Nativo · Q58 MAX | $3,401 | $4,675 | $3,679 | $17,546 | $2,574 | $2,209 | 🟢 |
| TEST Creativos - API | $1,559 | $1,371 | $1,110 | $1,536 | $1,644 | $1,245 | 🟢 |
| Domiciliarios - Expancion - Q58 | $363 | $368 | $852 | $324 | $352 | $1,405 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $968 | $1,376 | $829 | — | $871 | $1,169 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $1,171 | $815 | $3,160 | $707 | $1,342 | $874 | 🟢 |
| Motorizados - API | $638 | $831 | $1,076 | — | $2,646 | $715 | 🟢 |
| CAPI Nativo · Impermeables | $2,534 | $1,972 | $2,670 | — | $860 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.61 | 1.50 | 2.37 | 2.87 | 2.82 | 1.87 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.65 | 2.88 | 2.50 | 2.00 | 2.55 | 3.75 | 🟢 |
| Motorizados - INTER | 6.02 | 4.88 | 4.49 | 6.72 | 4.55 | 3.71 | 🔴 |
| Domiciliarios VIDEO INTER - API | 5.40 | 4.01 | 3.06 | 5.33 | 5.58 | 4.09 | 🔴 |
| Motorizados - Q58 | 3.85 | 3.67 | 3.27 | 2.80 | 1.87 | 2.63 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.87 | 2.84 | 2.29 | 1.71 | 3.42 | 1.80 | 🔴 |
| Domiciliarios VIDEO - API | 5.84 | 5.38 | 4.15 | 3.37 | 5.24 | 9.20 | 🟢 |
| Domiciliarios INTER - API | 5.01 | 6.15 | 3.11 | 2.82 | 6.79 | 5.02 | 🔴 |
| Domiciliarios - API | 8.36 | 7.11 | 3.66 | 2.80 | 4.91 | 6.71 | 🟢 |
| Domiciliarios Q58 - | 3.24 | 3.00 | 2.75 | 4.50 | 2.49 | 3.37 | 🟢 |
| CAPI Nativo · Q58 MAX | 2.62 | 1.79 | 2.01 | 0.38 | 2.85 | 5.05 | 🟢 |
| TEST Creativos - API | 4.03 | 3.07 | 3.52 | 2.02 | 2.11 | 3.53 | 🟢 |
| Domiciliarios - Expancion - Q58 | 9.52 | 10.32 | 3.43 | 8.76 | 8.72 | 1.78 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.31 | 2.54 | 4.71 | — | 3.08 | 3.21 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.14 | 4.24 | 1.03 | 4.88 | 2.62 | 3.84 | 🟢 |
| Motorizados - API | 10.84 | 7.61 | 4.55 | — | 1.94 | 10.08 | 🟢 |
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
| 2026-12-24 | $193,036 | 194 | $995 | $3,098 | 3.11 | $118,383 |
| 2026-12-25 | $208,285 | 254 | $820 | $3,100 | 3.78 | $199,450 |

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
