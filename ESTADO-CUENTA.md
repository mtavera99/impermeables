# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-25 08:48 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$401,208** |
| gastado hoy (hasta las 8h) | $22,742 |
| presupuesto activo | $157,500/día |
| cierre proyectado del día | $272,540 |
| saldo proyectado a medianoche | $151,410 |
| objetivo (cubrir un día de 143% + colchón) | $245,225 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–8:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-21 | $97,681 | 114 | **$857** | $3,486 | 4.07 |
| 2026-12-22 | $162,799 | 119 | **$1,368** | $3,702 | 2.71 |
| 2026-12-23 | $97,747 | 98 | **$997** | $3,672 | 3.68 |
| 2026-12-24 | $58,572 | 63 | **$930** | $3,252 | 3.50 |
| 2026-12-25 **HOY** | $22,742 | 27 | **$842** | $1,859 | 2.21 |

🟢 **Hoy va mejor que ayer a la misma hora** ($842 vs $930).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   842  =  $ 1,859  ÷  2.21
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $1,859 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 2.21 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $4,547 | — | 3 | $1,516 | 2.59 |
| Domiciliarios VIDEO Q58 - | $23,000 | $2,522 | 11% | 3 | $841 | 2.30 |
| Domiciliarios VIDEO INTER - API | $20,000 | $2,372 | 12% | 2 | $1,186 | 3.24 |
| Motorizados - Q58 | $19,500 | $2,154 | 11% | 3 | $718 | 1.37 |
| Motorizados - INTER | $20,000 | $1,945 | 10% | 4 | $486 | 2.74 |
| Domiciliarios - Expancion - INTER | $16,000 | $1,506 | 9% | 1 | $1,506 | 0.48 |
| Domiciliarios VIDEO - API | $12,000 | $1,378 | 11% | 0 | — | 0.00 |
| CAPI Nativo · Q58 MAX | $0 | $1,120 | — | 0 | — | 0.00 |
| Domiciliarios INTER - API | $10,500 | $957 | 9% | 7 | $137 | 7.99 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,000 | $851 | 17% | 0 | — | 0.00 |
| Domiciliarios - API | $5,500 | $698 | 13% | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $624 | 12% | 0 | — | 0.00 |
| TEST Creativos - API | $5,000 | $549 | 11% | 0 | — | 0.00 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,000 | $476 | 10% | 0 | — | 0.00 |
| Domiciliarios Q58 - | $6,000 | $474 | 8% | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $5,000 | $438 | 9% | 3 | $146 | 15.08 |
| CAPI Nativo · Impermeables | $0 | $131 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $22,742 | 26 | **$875** | $2,402 | **36%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$16,079**/pedido |
| utilidad estimada de lo que va del día | **$18,995** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-20 | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,650 | $2,378 | $2,727 | $1,789 | $1,614 | $1,516 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,506 | $1,091 | $1,173 | $1,173 | $1,319 | $841 | 🟢 |
| Domiciliarios VIDEO INTER - API | $926 | $802 | $938 | $1,096 | $765 | $1,186 | 🔴 |
| Motorizados - Q58 | $1,020 | $924 | $835 | $774 | $652 | $718 | 🟡 |
| Motorizados - INTER | $790 | $686 | $793 | $738 | $474 | $486 | 🟡 |
| Domiciliarios - Expancion - INTER | $871 | $867 | $863 | $984 | $976 | $1,506 | 🔴 |
| Domiciliarios VIDEO - API | $840 | $888 | $891 | $1,017 | $1,012 | — | 🟡 |
| CAPI Nativo · Q58 MAX | $4,718 | $3,401 | $4,675 | $3,674 | $17,411 | — | 🔴 |
| Domiciliarios INTER - API | $444 | $559 | $427 | $661 | $612 | $137 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $931 | $968 | $1,376 | $829 | — | — | 🟢 |
| Domiciliarios - API | $852 | $671 | $799 | $1,259 | $1,466 | — | 🔴 |
| Motorizados - API | $460 | $638 | $831 | $1,076 | — | — | 🔴 |
| TEST Creativos - API | $1,266 | $1,559 | $1,371 | $1,110 | $1,536 | — | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $697 | $1,171 | $815 | $3,160 | $707 | — | 🟢 |
| Domiciliarios Q58 - | $1,343 | $1,683 | $1,269 | $1,196 | $810 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | $492 | $363 | $368 | $852 | $318 | $146 | 🟢 |
| CAPI Nativo · Impermeables | $1,424 | $2,534 | $1,972 | $2,670 | — | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-20 | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.64 | 1.61 | 1.50 | 2.37 | 2.88 | 2.59 | 🟡 |
| Domiciliarios VIDEO Q58 - | 2.36 | 3.65 | 2.88 | 2.50 | 2.00 | 2.30 | 🟢 |
| Domiciliarios VIDEO INTER - API | 4.46 | 5.40 | 4.01 | 3.06 | 5.35 | 3.24 | 🔴 |
| Motorizados - Q58 | 2.99 | 3.85 | 3.67 | 3.27 | 2.81 | 1.37 | 🔴 |
| Motorizados - INTER | 4.56 | 6.02 | 4.88 | 4.49 | 6.73 | 2.74 | 🔴 |
| Domiciliarios - Expancion - INTER | 2.62 | 2.87 | 2.84 | 2.29 | 1.71 | 0.48 | 🔴 |
| Domiciliarios VIDEO - API | 5.51 | 5.84 | 5.38 | 4.15 | 3.38 | — | 🔴 |
| CAPI Nativo · Q58 MAX | 1.95 | 2.62 | 1.79 | 2.01 | 0.39 | — | 🔴 |
| Domiciliarios INTER - API | 6.11 | 5.01 | 6.15 | 3.11 | 2.82 | 7.99 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.46 | 4.31 | 2.54 | 4.71 | — | — | 🟢 |
| Domiciliarios - API | 7.11 | 8.36 | 7.11 | 3.66 | 2.81 | — | 🔴 |
| Motorizados - API | 13.89 | 10.84 | 7.61 | 4.55 | — | — | 🔴 |
| TEST Creativos - API | 3.93 | 4.03 | 3.07 | 3.52 | 2.02 | — | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 5.12 | 3.14 | 4.24 | 1.03 | 4.88 | — | 🟢 |
| Domiciliarios Q58 - | 3.47 | 3.24 | 3.00 | 2.75 | 4.50 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | 6.61 | 9.52 | 10.32 | 3.43 | 8.81 | 15.08 | 🟢 |
| CAPI Nativo · Impermeables | 6.64 | 3.88 | 5.52 | 3.33 | — | — | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-19 | $521,903 | 449 | $1,162 | $3,849 | 3.31 | $198,856 |
| 2026-12-20 | $625,815 | 596 | $1,050 | $3,483 | 3.32 | $330,916 |
| 2026-12-21 | $757,439 | 666 | $1,137 | $3,802 | 3.34 | $311,660 |
| 2026-12-22 | $758,467 | 639 | $1,187 | $3,719 | 3.13 | $267,290 |
| 2026-12-23 | $463,589 | 404 | $1,147 | $3,412 | 2.97 | $184,934 |
| 2026-12-24 | $192,325 | 194 | $991 | $3,094 | 3.12 | $119,094 |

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
