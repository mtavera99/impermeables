# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-26 12:44 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$437,045** |
| gastado hoy (hasta las 12h) | $178,306 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $285,416 |
| saldo proyectado a medianoche | $329,936 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–12:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-22 | $347,579 | 265 | **$1,312** | $3,747 | 2.86 |
| 2026-12-23 | $205,741 | 172 | **$1,196** | $3,689 | 3.08 |
| 2026-12-24 | $100,248 | 111 | **$903** | $3,646 | 4.04 |
| 2026-12-25 | $86,768 | 92 | **$943** | $2,739 | 2.90 |
| 2026-12-26 **HOY** | $178,306 | 179 | **$996** | $3,463 | 3.48 |

🟠 Hoy va 6% más caro que ayer a la misma hora ($996 vs $943).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   996  =  $ 3,463  ÷  3.48
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,463 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.48 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $51,893 | — | 24 | $2,162 | 1.94 |
| Domiciliarios VIDEO Q58 - | $40,500 | $18,955 | 47% | 20 | $948 | 3.53 |
| Domiciliarios VIDEO INTER - API | $35,000 | $15,487 | 44% | 21 | $737 | 4.61 |
| Motorizados - INTER | $35,000 | $15,383 | 44% | 18 | $855 | 3.74 |
| Motorizados - Q58 | $34,500 | $14,579 | 42% | 16 | $911 | 2.69 |
| Domiciliarios - Expancion - INTER | $28,000 | $12,590 | 45% | 12 | $1,049 | 2.10 |
| Domiciliarios VIDEO - API | $21,000 | $11,013 | 52% | 22 | $501 | 10.15 |
| Domiciliarios INTER - API | $18,000 | $7,756 | 43% | 18 | $431 | 5.46 |
| Domiciliarios - API | $10,000 | $5,973 | 60% | 6 | $996 | 6.96 |
| Domiciliarios Q58 - | $10,500 | $5,182 | 49% | 6 | $864 | 3.66 |
| TEST Creativos - API | $7,000 | $3,759 | 54% | 3 | $1,253 | 3.13 |
| CAPI Nativo · Q58 MAX | $0 | $3,504 | — | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $6,500 | $3,044 | 47% | 3 | $1,015 | 2.47 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $3,003 | 55% | 1 | $3,003 | 1.24 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $2,795 | 51% | 4 | $699 | 4.81 |
| Motorizados - API | $5,000 | $2,420 | 48% | 4 | $605 | 12.38 |
| CAPI Nativo · Impermeables | $0 | $970 | — | 0 | — | 0.00 |
| RADIO - Moteros | $0 | $0 | — | 1 | $0 | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $178,306 | 179 | **$996** | $2,402 | **41%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$18,311**/pedido |
| utilidad estimada de lo que va del día | **$109,034** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,378 | $2,727 | $1,789 | $1,620 | $1,443 | $2,162 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,091 | $1,173 | $1,173 | $1,322 | $1,177 | $948 | 🟢 |
| Domiciliarios VIDEO INTER - API | $802 | $938 | $1,097 | $768 | $690 | $737 | 🟡 |
| Motorizados - INTER | $686 | $793 | $739 | $474 | $687 | $855 | 🔴 |
| Motorizados - Q58 | $924 | $835 | $774 | $654 | $1,144 | $911 | 🟢 |
| Domiciliarios - Expancion - INTER | $867 | $863 | $984 | $977 | $518 | $1,049 | 🔴 |
| Domiciliarios VIDEO - API | $888 | $891 | $1,017 | $1,013 | $667 | $501 | 🟢 |
| Domiciliarios INTER - API | $559 | $427 | $661 | $615 | $345 | $431 | 🔴 |
| Domiciliarios - API | $671 | $799 | $1,259 | $1,467 | $907 | $996 | 🟡 |
| Domiciliarios Q58 - | $1,683 | $1,269 | $1,196 | $810 | $1,760 | $864 | 🟢 |
| TEST Creativos - API | $1,559 | $1,371 | $1,110 | $1,536 | $1,644 | $1,253 | 🟢 |
| CAPI Nativo · Q58 MAX | $3,401 | $4,675 | $3,679 | $17,546 | $2,574 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | $363 | $368 | $852 | $324 | $352 | $1,015 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $968 | $1,376 | $829 | — | $871 | $3,003 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $1,171 | $815 | $3,160 | $707 | $1,342 | $699 | 🟢 |
| Motorizados - API | $638 | $831 | $1,076 | — | $2,644 | $605 | 🟢 |
| CAPI Nativo · Impermeables | $2,534 | $1,972 | $2,670 | — | $860 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.61 | 1.50 | 2.37 | 2.87 | 2.83 | 1.94 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.65 | 2.88 | 2.50 | 2.00 | 2.55 | 3.53 | 🟢 |
| Domiciliarios VIDEO INTER - API | 5.40 | 4.01 | 3.06 | 5.33 | 5.59 | 4.61 | 🔴 |
| Motorizados - INTER | 6.02 | 4.88 | 4.49 | 6.72 | 4.55 | 3.74 | 🔴 |
| Motorizados - Q58 | 3.85 | 3.67 | 3.27 | 2.80 | 1.87 | 2.69 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.87 | 2.84 | 2.29 | 1.71 | 3.42 | 2.10 | 🔴 |
| Domiciliarios VIDEO - API | 5.84 | 5.38 | 4.15 | 3.37 | 5.25 | 10.15 | 🟢 |
| Domiciliarios INTER - API | 5.01 | 6.15 | 3.11 | 2.82 | 6.80 | 5.46 | 🔴 |
| Domiciliarios - API | 8.36 | 7.11 | 3.66 | 2.80 | 4.91 | 6.96 | 🟢 |
| Domiciliarios Q58 - | 3.24 | 3.00 | 2.75 | 4.50 | 2.49 | 3.66 | 🟢 |
| TEST Creativos - API | 4.03 | 3.07 | 3.52 | 2.02 | 2.11 | 3.13 | 🟢 |
| CAPI Nativo · Q58 MAX | 2.62 | 1.79 | 2.01 | 0.38 | 2.85 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | 9.52 | 10.32 | 3.43 | 8.76 | 8.73 | 2.47 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.31 | 2.54 | 4.71 | — | 3.08 | 1.24 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.14 | 4.24 | 1.03 | 4.88 | 2.62 | 4.81 | 🟢 |
| Motorizados - API | 10.84 | 7.61 | 4.55 | — | 1.94 | 12.38 | 🟢 |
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
| 2026-12-24 | $193,027 | 194 | $995 | $3,098 | 3.11 | $118,392 |
| 2026-12-25 | $208,208 | 254 | $820 | $3,100 | 3.78 | $199,527 |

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
