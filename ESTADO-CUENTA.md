# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2027-01-01 13:35 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$1,132,452** |
| gastado hoy (hasta las 13h) | $114,120 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $276,865 |
| saldo proyectado a medianoche | $969,707 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–13:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-28 | $173,755 | 163 | **$1,066** | $2,784 | 2.61 |
| 2026-12-29 | $174,770 | 187 | **$935** | $3,536 | 3.78 |
| 2026-12-30 | $169,164 | 216 | **$783** | $3,149 | 4.02 |
| 2026-12-31 | $174,401 | 177 | **$985** | $2,356 | 2.39 |
| 2027-01-01 **HOY** | $114,120 | 153 | **$746** | $1,324 | 1.77 |

🟢 **Hoy va mejor que ayer a la misma hora** ($746 vs $985).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   746  =  $ 1,324  ÷  1.77
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $1,324 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 1.77 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $16,757 | — | 11 | $1,523 | 1.02 |
| Domiciliarios VIDEO INTER - API | $35,000 | $16,479 | 47% | 24 | $687 | 3.25 |
| Domiciliarios VIDEO Q58 - | $40,500 | $12,293 | 30% | 9 | $1,366 | 0.75 |
| Motorizados - INTER | $35,000 | $11,064 | 32% | 24 | $461 | 3.17 |
| Domiciliarios VIDEO - API | $21,000 | $9,758 | 46% | 12 | $813 | 2.97 |
| Motorizados - Q58 | $34,500 | $9,724 | 28% | 12 | $810 | 0.87 |
| Domiciliarios - Expancion - INTER | $28,000 | $6,846 | 24% | 12 | $570 | 1.10 |
| Domiciliarios INTER - API | $18,000 | $5,729 | 32% | 17 | $337 | 2.14 |
| CAPI Nativo · Q58 MAX | $0 | $4,913 | — | 2 | $2,456 | 2.83 |
| Domiciliarios - API | $10,000 | $4,351 | 44% | 7 | $622 | 4.12 |
| Domiciliarios Q58 - | $10,500 | $3,238 | 31% | 3 | $1,079 | 1.01 |
| TEST Creativos - API | $7,000 | $2,952 | 42% | 1 | $2,952 | 0.49 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $2,793 | 51% | 5 | $559 | 4.16 |
| Domiciliarios - Expancion - Q58 | $6,500 | $2,414 | 37% | 7 | $345 | 4.22 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $2,083 | 38% | 1 | $2,083 | 1.15 |
| Motorizados - API | $5,000 | $1,987 | 40% | 4 | $497 | 7.59 |
| CAPI Nativo · Impermeables | $0 | $739 | — | 1 | $739 | 9.71 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $114,120 | 152 | **$751** | $2,402 | **31%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$13,801**/pedido |
| utilidad estimada de lo que va del día | **$129,879** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,652 | $2,039 | $1,473 | $1,733 | $2,070 | $1,523 | 🟢 |
| Domiciliarios VIDEO INTER - API | $874 | $765 | $951 | $700 | $1,007 | $687 | 🟢 |
| Domiciliarios VIDEO Q58 - | $853 | $697 | $735 | $638 | $943 | $1,366 | 🔴 |
| Motorizados - INTER | $897 | $723 | $654 | $589 | $699 | $461 | 🟢 |
| Domiciliarios VIDEO - API | $548 | $571 | $811 | $648 | $631 | $813 | 🔴 |
| Motorizados - Q58 | $972 | $985 | $1,009 | $633 | $786 | $810 | 🟡 |
| Domiciliarios - Expancion - INTER | $878 | $503 | $663 | $722 | $634 | $570 | 🟢 |
| Domiciliarios INTER - API | $740 | $578 | $408 | $479 | $623 | $337 | 🟢 |
| CAPI Nativo · Q58 MAX | $4,372 | $12,877 | $3,951 | $3,866 | $4,463 | $2,456 | 🟢 |
| Domiciliarios - API | $616 | $560 | $572 | $392 | $484 | $622 | 🔴 |
| Domiciliarios Q58 - | $1,863 | $1,020 | $1,596 | $773 | $1,084 | $1,079 | 🟡 |
| TEST Creativos - API | $3,139 | $1,423 | $1,253 | $1,565 | $803 | $2,952 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,488 | $2,262 | $3,128 | $1,641 | $4,425 | $559 | 🟢 |
| Domiciliarios - Expancion - Q58 | $612 | $371 | $374 | $223 | $295 | $345 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $1,794 | $622 | $672 | $962 | $879 | $2,083 | 🔴 |
| Motorizados - API | $471 | $649 | $890 | $697 | $555 | $497 | 🟢 |
| CAPI Nativo · Impermeables | $1,471 | $4,811 | $1,839 | — | $4,240 | $739 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | 01-01 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.40 | 1.51 | 2.76 | 2.04 | 0.94 | 1.02 | 🟢 |
| Domiciliarios VIDEO INTER - API | 3.64 | 4.32 | 3.43 | 4.74 | 2.72 | 3.25 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.85 | 3.37 | 2.98 | 3.42 | 1.61 | 0.75 | 🔴 |
| Motorizados - INTER | 3.38 | 3.93 | 4.22 | 4.64 | 3.25 | 3.17 | 🟡 |
| Domiciliarios VIDEO - API | 8.13 | 8.55 | 4.81 | 5.17 | 5.59 | 2.97 | 🔴 |
| Motorizados - Q58 | 2.27 | 2.05 | 2.11 | 3.28 | 1.58 | 0.87 | 🔴 |
| Domiciliarios - Expancion - INTER | 1.91 | 3.21 | 2.65 | 2.52 | 1.82 | 1.10 | 🔴 |
| Domiciliarios INTER - API | 2.73 | 2.98 | 4.00 | 3.45 | 2.02 | 2.14 | 🟢 |
| CAPI Nativo · Q58 MAX | 1.77 | 0.55 | 2.18 | 1.81 | 0.95 | 2.83 | 🟢 |
| Domiciliarios - API | 8.00 | 8.09 | 7.22 | 10.18 | 6.51 | 4.12 | 🔴 |
| Domiciliarios Q58 - | 1.54 | 3.11 | 1.66 | 3.63 | 1.48 | 1.01 | 🔴 |
| TEST Creativos - API | 1.67 | 2.79 | 2.83 | 2.15 | 2.96 | 0.49 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 1.93 | 1.39 | 1.10 | 1.67 | 0.59 | 4.16 | 🟢 |
| Domiciliarios - Expancion - Q58 | 4.03 | 6.27 | 5.21 | 9.29 | 6.90 | 4.22 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 1.96 | 5.36 | 5.04 | 3.04 | 2.90 | 1.15 | 🔴 |
| Motorizados - API | 11.87 | 8.89 | 4.85 | 6.52 | 6.54 | 7.59 | 🟢 |
| CAPI Nativo · Impermeables | 7.13 | 1.63 | 4.41 | — | 2.02 | 9.71 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,984 | 432 | $1,079 | $3,002 | 2.78 | $227,486 |
| 2026-12-28 | $416,125 | 429 | $970 | $2,850 | 2.94 | $272,529 |
| 2026-12-29 | $427,390 | 477 | $896 | $2,888 | 3.22 | $338,316 |
| 2026-12-30 | $335,784 | 441 | $761 | $2,758 | 3.62 | $372,133 |
| 2026-12-31 | $333,271 | 351 | $949 | $1,877 | 1.98 | $230,173 |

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
