# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-31 15:21 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$396,743** |
| gastado hoy (hasta las 15h) | $184,128 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $354,500 |
| saldo proyectado a medianoche | $226,371 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–15:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-27 | $336,868 | 284 | **$1,186** | $3,247 | 2.74 |
| 2026-12-28 | $216,139 | 208 | **$1,039** | $2,792 | 2.69 |
| 2026-12-29 | $220,669 | 243 | **$908** | $3,367 | 3.71 |
| 2026-12-30 | $201,395 | 249 | **$809** | $3,125 | 3.86 |
| 2026-12-31 **HOY** | $184,128 | 193 | **$954** | $2,353 | 2.47 |

🟠 Hoy va 18% más caro que ayer a la misma hora ($954 vs $809).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   954  =  $ 2,353  ÷  2.47
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $2,353 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 2.47 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $46,797 | — | 23 | $2,035 | 1.04 |
| Domiciliarios VIDEO Q58 - | $40,500 | $18,273 | 45% | 18 | $1,015 | 1.89 |
| Motorizados - INTER | $35,000 | $17,021 | 49% | 23 | $740 | 3.78 |
| Domiciliarios VIDEO INTER - API | $35,000 | $16,595 | 47% | 18 | $922 | 3.29 |
| CAPI Nativo · Q58 MAX | $0 | $14,913 | — | 5 | $2,983 | 1.47 |
| Domiciliarios - Expancion - INTER | $28,000 | $14,657 | 52% | 22 | $666 | 2.29 |
| Motorizados - Q58 | $34,500 | $14,558 | 42% | 19 | $766 | 2.54 |
| Domiciliarios VIDEO - API | $21,000 | $11,312 | 54% | 18 | $628 | 5.53 |
| Domiciliarios INTER - API | $18,000 | $6,779 | 38% | 13 | $521 | 3.40 |
| Domiciliarios - API | $10,000 | $4,375 | 44% | 9 | $486 | 6.07 |
| Domiciliarios Q58 - | $10,500 | $4,014 | 38% | 1 | $4,014 | 0.68 |
| CAPI Nativo · Impermeables | $0 | $2,904 | — | 1 | $2,904 | 3.33 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $2,779 | 51% | 1 | $2,779 | 0.95 |
| Domiciliarios - Expancion - Q58 | $6,500 | $2,653 | 41% | 8 | $332 | 7.61 |
| TEST Creativos - API | $7,000 | $2,586 | 37% | 5 | $517 | 6.27 |
| Motorizados - API | $5,000 | $2,090 | 42% | 5 | $418 | 8.67 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $1,822 | 33% | 4 | $456 | 5.99 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $184,128 | 193 | **$954** | $2,402 | **40%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$17,537**/pedido |
| utilidad estimada de lo que va del día | **$125,686** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,808 | $2,652 | $2,039 | $1,473 | $1,731 | $2,035 | 🔴 |
| Domiciliarios VIDEO Q58 - | $815 | $853 | $697 | $735 | $637 | $1,015 | 🔴 |
| Motorizados - INTER | $752 | $897 | $723 | $654 | $589 | $740 | 🔴 |
| Domiciliarios VIDEO INTER - API | $827 | $874 | $765 | $951 | $699 | $922 | 🔴 |
| CAPI Nativo · Q58 MAX | $2,222 | $4,372 | $12,877 | $3,951 | $3,864 | $2,983 | 🟢 |
| Domiciliarios - Expancion - INTER | $951 | $878 | $503 | $663 | $718 | $666 | 🟢 |
| Motorizados - Q58 | $924 | $972 | $985 | $1,009 | $633 | $766 | 🔴 |
| Domiciliarios VIDEO - API | $673 | $548 | $571 | $811 | $648 | $628 | 🟡 |
| Domiciliarios INTER - API | $405 | $740 | $578 | $408 | $478 | $521 | 🟡 |
| Domiciliarios - API | $923 | $616 | $560 | $572 | $392 | $486 | 🔴 |
| Domiciliarios Q58 - | $1,071 | $1,863 | $1,020 | $1,596 | $771 | $4,014 | 🔴 |
| CAPI Nativo · Impermeables | — | $1,471 | $4,811 | $1,839 | — | $2,904 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,407 | $1,488 | $2,262 | $3,128 | $1,639 | $2,779 | 🔴 |
| Domiciliarios - Expancion - Q58 | $418 | $612 | $371 | $374 | $223 | $332 | 🔴 |
| TEST Creativos - API | $802 | $3,139 | $1,423 | $1,253 | $1,565 | $517 | 🟢 |
| Motorizados - API | $987 | $471 | $649 | $890 | $696 | $418 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $708 | $1,794 | $622 | $672 | $962 | $456 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | 12-31 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.20 | 1.40 | 1.51 | 2.76 | 2.05 | 1.04 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.62 | 2.85 | 3.37 | 2.98 | 3.43 | 1.89 | 🔴 |
| Motorizados - INTER | 3.96 | 3.38 | 3.93 | 4.22 | 4.64 | 3.78 | 🔴 |
| Domiciliarios VIDEO INTER - API | 3.94 | 3.64 | 4.32 | 3.43 | 4.75 | 3.29 | 🔴 |
| CAPI Nativo · Q58 MAX | 5.01 | 1.77 | 0.55 | 2.18 | 1.81 | 1.47 | 🔴 |
| Domiciliarios - Expancion - INTER | 2.11 | 1.91 | 3.21 | 2.65 | 2.52 | 2.29 | 🟡 |
| Motorizados - Q58 | 2.38 | 2.27 | 2.05 | 2.11 | 3.28 | 2.54 | 🔴 |
| Domiciliarios VIDEO - API | 7.57 | 8.13 | 8.55 | 4.81 | 5.17 | 5.53 | 🟢 |
| Domiciliarios INTER - API | 5.14 | 2.73 | 2.98 | 4.00 | 3.45 | 3.40 | 🟡 |
| Domiciliarios - API | 6.61 | 8.00 | 8.09 | 7.22 | 10.19 | 6.07 | 🔴 |
| Domiciliarios Q58 - | 2.93 | 1.54 | 3.11 | 1.66 | 3.63 | 0.68 | 🔴 |
| CAPI Nativo · Impermeables | — | 7.13 | 1.63 | 4.41 | — | 3.33 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.63 | 1.93 | 1.39 | 1.10 | 1.67 | 0.95 | 🔴 |
| Domiciliarios - Expancion - Q58 | 6.25 | 4.03 | 6.27 | 5.21 | 9.30 | 7.61 | 🔴 |
| TEST Creativos - API | 5.48 | 1.67 | 2.79 | 2.83 | 2.15 | 6.27 | 🟢 |
| Motorizados - API | 6.05 | 11.87 | 8.89 | 4.85 | 6.52 | 8.67 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.82 | 1.96 | 5.36 | 5.04 | 3.04 | 5.99 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-25 | $208,522 | 254 | $821 | $3,102 | 3.78 | $199,213 |
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,984 | 432 | $1,079 | $3,002 | 2.78 | $227,486 |
| 2026-12-28 | $416,125 | 429 | $970 | $2,850 | 2.94 | $272,529 |
| 2026-12-29 | $427,383 | 477 | $896 | $2,888 | 3.22 | $338,323 |
| 2026-12-30 | $335,425 | 441 | $761 | $2,756 | 3.62 | $372,492 |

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
