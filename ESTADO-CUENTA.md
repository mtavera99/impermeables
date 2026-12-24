# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-24 15:56 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$343,736** |
| gastado hoy (hasta las 15h) | $123,592 |
| presupuesto activo | $157,500/día |
| cierre proyectado del día | $366,292 |
| saldo proyectado a medianoche | $101,036 |
| objetivo (cubrir un día de 143% + colchón) | $245,225 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–15:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-20 | $362,540 | 318 | **$1,140** | $3,541 | 3.11 |
| 2026-12-21 | $346,994 | 352 | **$986** | $3,965 | 4.02 |
| 2026-12-22 | $448,159 | 346 | **$1,295** | $3,780 | 2.92 |
| 2026-12-23 | $263,678 | 235 | **$1,122** | $3,740 | 3.33 |
| 2026-12-24 **HOY** | $123,592 | 137 | **$902** | $3,593 | 3.98 |

🟢 **Hoy va mejor que ayer a la misma hora** ($902 vs $1,122).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   902  =  $ 3,593  ÷  3.98
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,593 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.98 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $29,496 | — | 17 | $1,735 | 2.79 |
| CAPI Nativo · Q58 MAX | $0 | $12,631 | — | 1 | $12,631 | 0.54 |
| Domiciliarios VIDEO Q58 - | $23,000 | $12,041 | 52% | 12 | $1,003 | 2.78 |
| Motorizados - INTER | $20,000 | $10,924 | 55% | 26 | $420 | 8.63 |
| Motorizados - Q58 | $19,500 | $9,973 | 51% | 14 | $712 | 3.36 |
| Domiciliarios VIDEO INTER - API | $20,000 | $9,400 | 47% | 16 | $588 | 7.22 |
| Domiciliarios - Expancion - INTER | $16,000 | $7,995 | 50% | 12 | $666 | 3.31 |
| Domiciliarios VIDEO - API | $12,000 | $6,304 | 53% | 8 | $788 | 5.23 |
| Domiciliarios INTER - API | $10,500 | $4,935 | 47% | 7 | $705 | 2.64 |
| Domiciliarios Q58 - | $6,000 | $3,221 | 54% | 4 | $805 | 5.68 |
| Domiciliarios - API | $5,500 | $2,954 | 54% | 3 | $985 | 4.43 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,000 | $2,614 | 52% | 0 | — | 0.00 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,000 | $2,593 | 52% | 6 | $432 | 9.16 |
| TEST Creativos - API | $5,000 | $2,569 | 51% | 2 | $1,284 | 3.02 |
| Domiciliarios - Expancion - Q58 | $5,000 | $2,390 | 48% | 8 | $299 | 9.79 |
| Motorizados - API | $5,000 | $2,089 | 42% | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $1,463 | — | 0 | — | 0.00 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $0 | — | 1 | $0 | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $123,592 | 137 | **$902** | $2,402 | **38%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$16,583**/pedido |
| utilidad estimada de lo que va del día | **$96,328** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-19 | 12-20 | 12-21 | 12-22 | 12-23 | 12-24 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,584 | $2,650 | $2,378 | $2,727 | $1,788 | $1,735 | 🟡 |
| CAPI Nativo · Q58 MAX | $5,741 | $4,718 | $3,401 | $4,675 | $3,671 | $12,631 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,341 | $1,506 | $1,091 | $1,173 | $1,172 | $1,003 | 🟢 |
| Motorizados - INTER | $928 | $790 | $686 | $793 | $738 | $420 | 🟢 |
| Motorizados - Q58 | $1,075 | $1,020 | $924 | $835 | $774 | $712 | 🟢 |
| Domiciliarios VIDEO INTER - API | $1,131 | $926 | $802 | $937 | $1,095 | $588 | 🟢 |
| Domiciliarios - Expancion - INTER | $1,260 | $871 | $867 | $863 | $983 | $666 | 🟢 |
| Domiciliarios VIDEO - API | $871 | $840 | $888 | $891 | $1,016 | $788 | 🟢 |
| Domiciliarios INTER - API | $662 | $444 | $559 | $427 | $661 | $705 | 🟡 |
| Domiciliarios Q58 - | $1,642 | $1,343 | $1,683 | $1,269 | $1,196 | $805 | 🟢 |
| Domiciliarios - API | $727 | $852 | $671 | $798 | $1,259 | $985 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $2,092 | $931 | $968 | $1,374 | $828 | — | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $724 | $697 | $1,171 | $815 | $3,160 | $432 | 🟢 |
| TEST Creativos - API | $1,399 | $1,266 | $1,559 | $1,371 | $1,110 | $1,284 | 🔴 |
| Domiciliarios - Expancion - Q58 | $461 | $492 | $363 | $368 | $852 | $299 | 🟢 |
| Motorizados - API | $756 | $460 | $638 | $831 | $1,072 | — | 🔴 |
| CAPI Nativo · Impermeables | — | $1,424 | $2,534 | $1,972 | $2,670 | — | 🔴 |
| RADIO - Fincas | $860 | $2,098 | $1,086 | $2,026 | — | — | 🔴 |
| RADIO - Seguridad / Negocios | $1,534 | $1,231 | $1,246 | $1,912 | — | — | 🔴 |
| RADIO - Moteros | $1,568 | $1,766 | $1,892 | $1,613 | — | — | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,282 | $1,939 | $2,241 | $1,557 | — | — | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | — | $6,315 | $5,414 | $3,127 | — | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-19 | 12-20 | 12-21 | 12-22 | 12-23 | 12-24 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.80 | 1.64 | 1.61 | 1.50 | 2.38 | 2.79 | 🟢 |
| CAPI Nativo · Q58 MAX | 1.54 | 1.95 | 2.62 | 1.79 | 2.01 | 0.54 | 🔴 |
| Domiciliarios VIDEO Q58 - | 2.94 | 2.36 | 3.65 | 2.88 | 2.50 | 2.78 | 🟢 |
| Motorizados - INTER | 4.55 | 4.56 | 6.02 | 4.88 | 4.49 | 8.63 | 🟢 |
| Motorizados - Q58 | 3.18 | 2.99 | 3.85 | 3.67 | 3.27 | 3.36 | 🟡 |
| Domiciliarios VIDEO INTER - API | 3.71 | 4.46 | 5.40 | 4.01 | 3.06 | 7.22 | 🟢 |
| Domiciliarios - Expancion - INTER | 1.98 | 2.62 | 2.87 | 2.84 | 2.29 | 3.31 | 🟢 |
| Domiciliarios VIDEO - API | 5.48 | 5.51 | 5.84 | 5.38 | 4.15 | 5.23 | 🟢 |
| Domiciliarios INTER - API | 4.41 | 6.11 | 5.01 | 6.15 | 3.11 | 2.64 | 🔴 |
| Domiciliarios Q58 - | 3.03 | 3.47 | 3.24 | 3.00 | 2.75 | 5.68 | 🟢 |
| Domiciliarios - API | 7.76 | 7.11 | 8.36 | 7.11 | 3.67 | 4.43 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 1.78 | 4.46 | 4.31 | 2.54 | 4.71 | — | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.66 | 5.12 | 3.14 | 4.24 | 1.03 | 9.16 | 🟢 |
| TEST Creativos - API | 3.75 | 3.93 | 4.03 | 3.07 | 3.52 | 3.02 | 🟡 |
| Domiciliarios - Expancion - Q58 | 7.39 | 6.61 | 9.52 | 10.32 | 3.43 | 9.79 | 🟢 |
| Motorizados - API | 8.08 | 13.89 | 10.84 | 7.61 | 4.55 | — | 🔴 |
| CAPI Nativo · Impermeables | — | 6.64 | 3.88 | 5.52 | 3.33 | — | 🔴 |
| RADIO - Fincas | 5.22 | 2.46 | 3.66 | 2.29 | — | — | 🔴 |
| RADIO - Seguridad / Negocios | 2.03 | 2.02 | 2.24 | 1.59 | — | — | 🔴 |
| RADIO - Moteros | 2.62 | 1.88 | 1.94 | 2.35 | — | — | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.54 | 1.80 | 1.61 | 2.23 | — | — | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | — | 1.18 | 1.19 | 2.91 | — | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-18 | $596,216 | 493 | $1,209 | $4,469 | 3.70 | $195,174 |
| 2026-12-19 | $521,903 | 449 | $1,162 | $3,849 | 3.31 | $198,856 |
| 2026-12-20 | $625,815 | 596 | $1,050 | $3,483 | 3.32 | $330,916 |
| 2026-12-21 | $757,439 | 666 | $1,137 | $3,802 | 3.34 | $311,660 |
| 2026-12-22 | $758,427 | 639 | $1,187 | $3,719 | 3.13 | $267,330 |
| 2026-12-23 | $463,280 | 404 | $1,147 | $3,411 | 2.97 | $185,243 |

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
