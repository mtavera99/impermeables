# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-24 13:55 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$361,294** |
| gastado hoy (hasta las 13h) | $105,398 |
| presupuesto activo | $157,500/día |
| cierre proyectado del día | $397,541 |
| saldo proyectado a medianoche | $69,151 |
| objetivo (cubrir un día de 143% + colchón) | $245,225 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–13:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-20 | $303,349 | 258 | **$1,176** | $3,512 | 2.99 |
| 2026-12-21 | $262,477 | 285 | **$921** | $3,914 | 4.25 |
| 2026-12-22 | $386,899 | 298 | **$1,298** | $3,748 | 2.89 |
| 2026-12-23 | $228,530 | 194 | **$1,178** | $3,709 | 3.15 |
| 2026-12-24 **HOY** | $105,398 | 115 | **$917** | $3,636 | 3.97 |

🟢 **Hoy va mejor que ayer a la misma hora** ($917 vs $1,178).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   917  =  $ 3,636  ÷  3.97
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,636 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.97 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $24,975 | — | 13 | $1,921 | 2.67 |
| CAPI Nativo · Q58 MAX | $0 | $10,478 | — | 1 | $10,478 | 0.69 |
| Domiciliarios VIDEO Q58 - | $23,000 | $10,378 | 45% | 9 | $1,153 | 2.41 |
| Motorizados - INTER | $20,000 | $9,042 | 45% | 24 | $377 | 9.56 |
| Motorizados - Q58 | $19,500 | $8,796 | 45% | 10 | $880 | 2.71 |
| Domiciliarios VIDEO INTER - API | $20,000 | $8,131 | 41% | 13 | $625 | 6.78 |
| Domiciliarios - Expancion - INTER | $16,000 | $7,053 | 44% | 12 | $588 | 3.78 |
| Domiciliarios VIDEO - API | $12,000 | $5,543 | 46% | 8 | $693 | 6.31 |
| Domiciliarios INTER - API | $10,500 | $4,146 | 39% | 7 | $592 | 3.09 |
| Domiciliarios Q58 - | $6,000 | $2,731 | 46% | 2 | $1,366 | 3.28 |
| Domiciliarios - API | $5,500 | $2,540 | 46% | 3 | $847 | 5.40 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,000 | $2,339 | 47% | 6 | $390 | 10.17 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,000 | $2,138 | 43% | 0 | — | 0.00 |
| TEST Creativos - API | $5,000 | $2,125 | 42% | 2 | $1,062 | 3.88 |
| Motorizados - API | $5,000 | $1,858 | 37% | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $5,000 | $1,851 | 37% | 5 | $370 | 7.81 |
| CAPI Nativo · Impermeables | $0 | $1,274 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $105,398 | 115 | **$917** | $2,402 | **38%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$16,848**/pedido |
| utilidad estimada de lo que va del día | **$79,206** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-19 | 12-20 | 12-21 | 12-22 | 12-23 | 12-24 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,584 | $2,650 | $2,378 | $2,727 | $1,788 | $1,921 | 🟡 |
| CAPI Nativo · Q58 MAX | $5,741 | $4,718 | $3,401 | $4,675 | $3,671 | $10,478 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,341 | $1,506 | $1,091 | $1,173 | $1,171 | $1,153 | 🟡 |
| Motorizados - INTER | $928 | $790 | $686 | $793 | $738 | $377 | 🟢 |
| Motorizados - Q58 | $1,075 | $1,020 | $924 | $835 | $774 | $880 | 🟡 |
| Domiciliarios VIDEO INTER - API | $1,131 | $926 | $802 | $937 | $1,094 | $625 | 🟢 |
| Domiciliarios - Expancion - INTER | $1,260 | $871 | $867 | $863 | $982 | $588 | 🟢 |
| Domiciliarios VIDEO - API | $871 | $840 | $888 | $891 | $1,016 | $693 | 🟢 |
| Domiciliarios INTER - API | $662 | $444 | $559 | $427 | $661 | $592 | 🟢 |
| Domiciliarios Q58 - | $1,642 | $1,343 | $1,683 | $1,269 | $1,196 | $1,366 | 🟡 |
| Domiciliarios - API | $727 | $852 | $671 | $798 | $1,259 | $847 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $724 | $697 | $1,171 | $815 | $3,156 | $390 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $2,092 | $931 | $968 | $1,374 | $828 | — | 🟢 |
| TEST Creativos - API | $1,399 | $1,266 | $1,559 | $1,371 | $1,110 | $1,062 | 🟡 |
| Motorizados - API | $756 | $460 | $638 | $831 | $1,071 | — | 🔴 |
| Domiciliarios - Expancion - Q58 | $461 | $492 | $363 | $368 | $851 | $370 | 🟢 |
| CAPI Nativo · Impermeables | — | $1,424 | $2,534 | $1,972 | $2,670 | — | 🔴 |
| RADIO - Fincas | $860 | $2,098 | $1,086 | $2,026 | — | — | 🔴 |
| RADIO - Seguridad / Negocios | $1,534 | $1,231 | $1,246 | $1,912 | — | — | 🔴 |
| RADIO - Moteros | $1,568 | $1,766 | $1,892 | $1,612 | — | — | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,282 | $1,939 | $2,241 | $1,557 | — | — | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | — | $6,315 | $5,414 | $3,127 | — | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-19 | 12-20 | 12-21 | 12-22 | 12-23 | 12-24 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.80 | 1.64 | 1.61 | 1.50 | 2.38 | 2.67 | 🟢 |
| CAPI Nativo · Q58 MAX | 1.54 | 1.95 | 2.62 | 1.79 | 2.01 | 0.69 | 🔴 |
| Domiciliarios VIDEO Q58 - | 2.94 | 2.36 | 3.65 | 2.88 | 2.50 | 2.41 | 🟡 |
| Motorizados - INTER | 4.55 | 4.56 | 6.02 | 4.88 | 4.49 | 9.56 | 🟢 |
| Motorizados - Q58 | 3.18 | 2.99 | 3.85 | 3.67 | 3.27 | 2.71 | 🔴 |
| Domiciliarios VIDEO INTER - API | 3.71 | 4.46 | 5.40 | 4.01 | 3.06 | 6.78 | 🟢 |
| Domiciliarios - Expancion - INTER | 1.98 | 2.62 | 2.87 | 2.84 | 2.29 | 3.78 | 🟢 |
| Domiciliarios VIDEO - API | 5.48 | 5.51 | 5.84 | 5.38 | 4.16 | 6.31 | 🟢 |
| Domiciliarios INTER - API | 4.41 | 6.11 | 5.01 | 6.15 | 3.11 | 3.09 | 🟡 |
| Domiciliarios Q58 - | 3.03 | 3.47 | 3.24 | 3.00 | 2.75 | 3.28 | 🟢 |
| Domiciliarios - API | 7.76 | 7.11 | 8.36 | 7.11 | 3.67 | 5.40 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.66 | 5.12 | 3.14 | 4.24 | 1.03 | 10.17 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 1.78 | 4.46 | 4.31 | 2.54 | 4.71 | — | 🟢 |
| TEST Creativos - API | 3.75 | 3.93 | 4.03 | 3.07 | 3.52 | 3.88 | 🟢 |
| Motorizados - API | 8.08 | 13.89 | 10.84 | 7.61 | 4.56 | — | 🔴 |
| Domiciliarios - Expancion - Q58 | 7.39 | 6.61 | 9.52 | 10.32 | 3.43 | 7.81 | 🟢 |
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
| 2026-12-22 | $758,402 | 639 | $1,187 | $3,719 | 3.13 | $267,355 |
| 2026-12-23 | $463,122 | 404 | $1,146 | $3,411 | 2.98 | $185,401 |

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
