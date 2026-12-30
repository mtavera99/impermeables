# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-29 20:46 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$999,885** |
| gastado hoy (hasta las 20h) | $343,019 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $385,612 |
| saldo proyectado a medianoche | $957,292 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–20:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-25 | $185,281 | 217 | **$854** | $3,074 | 3.60 |
| 2026-12-26 | $385,450 | 397 | **$971** | $3,211 | 3.31 |
| 2026-12-27 | $436,868 | 388 | **$1,126** | $3,057 | 2.71 |
| 2026-12-28 | $359,927 | 346 | **$1,040** | $2,849 | 2.74 |
| 2026-12-29 **HOY** | $343,019 | 384 | **$893** | $3,028 | 3.39 |

🟢 **Hoy va mejor que ayer a la misma hora** ($893 vs $1,040).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   893  =  $ 3,028  ÷  3.39
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,028 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.39 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $72,943 | — | 46 | $1,586 | 2.60 |
| Domiciliarios VIDEO Q58 - | $40,500 | $37,359 | 92% | 54 | $692 | 3.32 |
| Domiciliarios VIDEO INTER - API | $35,000 | $34,363 | 98% | 39 | $881 | 3.76 |
| Motorizados - INTER | $35,000 | $34,079 | 97% | 54 | $631 | 4.48 |
| Motorizados - Q58 | $34,500 | $30,432 | 88% | 32 | $951 | 2.40 |
| CAPI Nativo · Q58 MAX | $0 | $29,890 | — | 8 | $3,736 | 2.38 |
| Domiciliarios - Expancion - INTER | $28,000 | $24,131 | 86% | 39 | $619 | 2.93 |
| Domiciliarios VIDEO - API | $21,000 | $14,880 | 71% | 22 | $676 | 6.24 |
| Domiciliarios INTER - API | $18,000 | $14,576 | 81% | 28 | $521 | 3.25 |
| Domiciliarios - API | $10,000 | $9,213 | 92% | 13 | $709 | 5.90 |
| Domiciliarios Q58 - | $10,500 | $8,696 | 83% | 6 | $1,449 | 2.00 |
| Domiciliarios - Expancion - Q58 | $6,500 | $6,534 | 101% | 19 | $344 | 5.68 |
| TEST Creativos - API | $7,000 | $5,886 | 84% | 5 | $1,177 | 3.22 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $5,554 | 101% | 10 | $555 | 6.07 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $5,396 | 98% | 2 | $2,698 | 1.33 |
| CAPI Nativo · Impermeables | $0 | $4,631 | — | 3 | $1,544 | 5.30 |
| Motorizados - API | $5,000 | $4,456 | 89% | 4 | $1,114 | 4.17 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $343,019 | 384 | **$893** | $2,402 | **37%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$16,421**/pedido |
| utilidad estimada de lo que va del día | **$273,399** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-24 | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,620 | $1,444 | $1,808 | $2,652 | $2,038 | $1,586 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,322 | $1,178 | $815 | $853 | $697 | $692 | 🟡 |
| Domiciliarios VIDEO INTER - API | $768 | $692 | $827 | $874 | $765 | $881 | 🔴 |
| Motorizados - INTER | $474 | $688 | $752 | $897 | $723 | $631 | 🟢 |
| Motorizados - Q58 | $654 | $1,146 | $924 | $972 | $984 | $951 | 🟡 |
| CAPI Nativo · Q58 MAX | $17,546 | $2,574 | $2,222 | $4,372 | $12,870 | $3,736 | 🟢 |
| Domiciliarios - Expancion - INTER | $977 | $520 | $951 | $878 | $503 | $619 | 🔴 |
| Domiciliarios VIDEO - API | $1,014 | $668 | $673 | $548 | $571 | $676 | 🔴 |
| Domiciliarios INTER - API | $615 | $345 | $405 | $740 | $578 | $521 | 🟢 |
| Domiciliarios - API | $1,467 | $913 | $923 | $616 | $560 | $709 | 🔴 |
| Domiciliarios Q58 - | $810 | $1,765 | $1,071 | $1,863 | $1,020 | $1,449 | 🔴 |
| Domiciliarios - Expancion - Q58 | $324 | $352 | $418 | $612 | $371 | $344 | 🟢 |
| TEST Creativos - API | $1,536 | $1,644 | $802 | $3,139 | $1,422 | $1,177 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $707 | $1,343 | $708 | $1,794 | $622 | $555 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | — | $871 | $1,407 | $1,488 | $2,262 | $2,698 | 🔴 |
| CAPI Nativo · Impermeables | — | $860 | — | $1,471 | $4,811 | $1,544 | 🟢 |
| Motorizados - API | — | $2,646 | $987 | $471 | $647 | $1,114 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-24 | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.87 | 2.82 | 2.20 | 1.40 | 1.51 | 2.60 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.00 | 2.55 | 3.62 | 2.85 | 3.37 | 3.32 | 🟡 |
| Domiciliarios VIDEO INTER - API | 5.33 | 5.58 | 3.94 | 3.64 | 4.32 | 3.76 | 🟡 |
| Motorizados - INTER | 6.72 | 4.55 | 3.96 | 3.38 | 3.93 | 4.48 | 🟢 |
| Motorizados - Q58 | 2.80 | 1.87 | 2.38 | 2.27 | 2.05 | 2.40 | 🟢 |
| CAPI Nativo · Q58 MAX | 0.38 | 2.85 | 5.01 | 1.77 | 0.55 | 2.38 | 🟢 |
| Domiciliarios - Expancion - INTER | 1.71 | 3.42 | 2.11 | 1.91 | 3.21 | 2.93 | 🟡 |
| Domiciliarios VIDEO - API | 3.37 | 5.24 | 7.57 | 8.13 | 8.55 | 6.24 | 🔴 |
| Domiciliarios INTER - API | 2.82 | 6.79 | 5.14 | 2.73 | 2.98 | 3.25 | 🟢 |
| Domiciliarios - API | 2.80 | 4.90 | 6.61 | 8.00 | 8.09 | 5.90 | 🔴 |
| Domiciliarios Q58 - | 4.50 | 2.49 | 2.93 | 1.54 | 3.11 | 2.00 | 🔴 |
| Domiciliarios - Expancion - Q58 | 8.76 | 8.72 | 6.25 | 4.03 | 6.27 | 5.68 | 🟡 |
| TEST Creativos - API | 2.02 | 2.11 | 5.48 | 1.67 | 2.79 | 3.22 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.88 | 2.62 | 4.82 | 1.96 | 5.36 | 6.07 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | — | 3.08 | 2.63 | 1.93 | 1.39 | 1.33 | 🟡 |
| CAPI Nativo · Impermeables | — | 14.93 | — | 7.13 | 1.63 | 5.30 | 🟢 |
| Motorizados - API | — | 1.94 | 6.05 | 11.87 | 8.90 | 4.17 | 🔴 |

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
| 2026-12-28 | $415,998 | 429 | $970 | $2,850 | 2.94 | $272,656 |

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
