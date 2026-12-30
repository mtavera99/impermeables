# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-29 21:47 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$967,345** |
| gastado hoy (hasta las 21h) | $374,956 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $397,664 |
| saldo proyectado a medianoche | $944,637 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–21:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-25 | $195,818 | 228 | **$859** | $3,100 | 3.61 |
| 2026-12-26 | $388,783 | 411 | **$946** | $3,197 | 3.38 |
| 2026-12-27 | $448,177 | 406 | **$1,104** | $3,025 | 2.74 |
| 2026-12-28 | $388,399 | 382 | **$1,017** | $2,851 | 2.80 |
| 2026-12-29 **HOY** | $374,956 | 415 | **$904** | $2,968 | 3.28 |

🟢 **Hoy va mejor que ayer a la misma hora** ($904 vs $1,017).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   904  =  $ 2,968  ÷  3.28
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $2,968 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.28 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $78,327 | — | 52 | $1,506 | 2.71 |
| Domiciliarios VIDEO Q58 - | $40,500 | $40,560 | 100% | 56 | $724 | 3.13 |
| Domiciliarios VIDEO INTER - API | $35,000 | $37,156 | 106% | 42 | $885 | 3.73 |
| Motorizados - INTER | $35,000 | $37,031 | 106% | 54 | $686 | 4.09 |
| Motorizados - Q58 | $34,500 | $33,995 | 99% | 33 | $1,030 | 2.17 |
| CAPI Nativo · Q58 MAX | $0 | $32,015 | — | 8 | $4,002 | 2.21 |
| Domiciliarios - Expancion - INTER | $28,000 | $26,440 | 94% | 41 | $645 | 2.78 |
| Domiciliarios INTER - API | $18,000 | $17,667 | 98% | 40 | $442 | 3.77 |
| Domiciliarios VIDEO - API | $21,000 | $17,024 | 81% | 23 | $740 | 5.42 |
| Domiciliarios - API | $10,000 | $9,807 | 98% | 14 | $700 | 5.90 |
| Domiciliarios Q58 - | $10,500 | $9,759 | 93% | 7 | $1,394 | 2.03 |
| Domiciliarios - Expancion - Q58 | $6,500 | $7,163 | 110% | 20 | $358 | 5.44 |
| TEST Creativos - API | $7,000 | $6,595 | 94% | 6 | $1,099 | 3.38 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $5,940 | 108% | 10 | $594 | 5.65 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $5,746 | 104% | 2 | $2,873 | 1.22 |
| CAPI Nativo · Impermeables | $0 | $5,006 | — | 3 | $1,669 | 4.87 |
| Motorizados - API | $5,000 | $4,725 | 94% | 5 | $945 | 4.71 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $374,956 | 416 | **$901** | $2,402 | **38%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$16,569**/pedido |
| utilidad estimada de lo que va del día | **$292,830** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-24 | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,620 | $1,444 | $1,808 | $2,652 | $2,038 | $1,506 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,322 | $1,178 | $815 | $853 | $697 | $724 | 🟡 |
| Domiciliarios VIDEO INTER - API | $768 | $692 | $827 | $874 | $765 | $885 | 🔴 |
| Motorizados - INTER | $474 | $688 | $752 | $897 | $723 | $686 | 🟢 |
| Motorizados - Q58 | $654 | $1,146 | $924 | $972 | $984 | $1,030 | 🟡 |
| CAPI Nativo · Q58 MAX | $17,546 | $2,574 | $2,222 | $4,372 | $12,870 | $4,002 | 🟢 |
| Domiciliarios - Expancion - INTER | $977 | $520 | $951 | $878 | $503 | $645 | 🔴 |
| Domiciliarios INTER - API | $615 | $345 | $405 | $740 | $578 | $442 | 🟢 |
| Domiciliarios VIDEO - API | $1,014 | $668 | $673 | $548 | $571 | $740 | 🔴 |
| Domiciliarios - API | $1,467 | $913 | $923 | $616 | $560 | $700 | 🔴 |
| Domiciliarios Q58 - | $810 | $1,765 | $1,071 | $1,863 | $1,020 | $1,394 | 🔴 |
| Domiciliarios - Expancion - Q58 | $324 | $352 | $418 | $612 | $371 | $358 | 🟡 |
| TEST Creativos - API | $1,536 | $1,644 | $802 | $3,139 | $1,423 | $1,099 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $707 | $1,343 | $708 | $1,794 | $622 | $594 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | — | $871 | $1,407 | $1,488 | $2,262 | $2,873 | 🔴 |
| CAPI Nativo · Impermeables | — | $860 | — | $1,471 | $4,811 | $1,669 | 🟢 |
| Motorizados - API | — | $2,646 | $987 | $471 | $647 | $945 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-24 | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.87 | 2.82 | 2.20 | 1.40 | 1.51 | 2.71 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.00 | 2.55 | 3.62 | 2.85 | 3.37 | 3.13 | 🟡 |
| Domiciliarios VIDEO INTER - API | 5.33 | 5.58 | 3.94 | 3.64 | 4.32 | 3.73 | 🟡 |
| Motorizados - INTER | 6.72 | 4.55 | 3.96 | 3.38 | 3.93 | 4.09 | 🟡 |
| Motorizados - Q58 | 2.80 | 1.87 | 2.38 | 2.27 | 2.05 | 2.17 | 🟢 |
| CAPI Nativo · Q58 MAX | 0.38 | 2.85 | 5.01 | 1.77 | 0.55 | 2.21 | 🟢 |
| Domiciliarios - Expancion - INTER | 1.71 | 3.42 | 2.11 | 1.91 | 3.21 | 2.78 | 🟡 |
| Domiciliarios INTER - API | 2.82 | 6.79 | 5.14 | 2.73 | 2.98 | 3.77 | 🟢 |
| Domiciliarios VIDEO - API | 3.37 | 5.24 | 7.57 | 8.13 | 8.55 | 5.42 | 🔴 |
| Domiciliarios - API | 2.80 | 4.90 | 6.61 | 8.00 | 8.09 | 5.90 | 🔴 |
| Domiciliarios Q58 - | 4.50 | 2.49 | 2.93 | 1.54 | 3.11 | 2.03 | 🔴 |
| Domiciliarios - Expancion - Q58 | 8.76 | 8.72 | 6.25 | 4.03 | 6.27 | 5.44 | 🟡 |
| TEST Creativos - API | 2.02 | 2.11 | 5.48 | 1.67 | 2.79 | 3.38 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.88 | 2.62 | 4.82 | 1.96 | 5.36 | 5.65 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | — | 3.08 | 2.63 | 1.93 | 1.39 | 1.22 | 🟡 |
| CAPI Nativo · Impermeables | — | 14.93 | — | 7.13 | 1.63 | 4.87 | 🟢 |
| Motorizados - API | — | 1.94 | 6.05 | 11.87 | 8.90 | 4.71 | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-23 | $463,695 | 404 | $1,148 | $3,412 | 2.97 | $184,828 |
| 2026-12-24 | $193,046 | 194 | $995 | $3,098 | 3.11 | $118,373 |
| 2026-12-25 | $208,522 | 254 | $821 | $3,102 | 3.78 | $199,213 |
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,984 | 432 | $1,079 | $3,002 | 2.78 | $227,486 |
| 2026-12-28 | $416,008 | 429 | $970 | $2,850 | 2.94 | $272,646 |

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
