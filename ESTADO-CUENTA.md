# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-30 21:46 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$621,321** |
| gastado hoy (hasta las 21h) | $295,056 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $324,480 |
| saldo proyectado a medianoche | $591,898 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–21:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-26 | $388,783 | 411 | **$946** | $3,197 | 3.38 |
| 2026-12-27 | $448,177 | 406 | **$1,104** | $3,025 | 2.74 |
| 2026-12-28 | $388,489 | 382 | **$1,017** | $2,851 | 2.80 |
| 2026-12-29 | $396,079 | 432 | **$917** | $2,931 | 3.20 |
| 2026-12-30 **HOY** | $295,056 | 366 | **$806** | $2,844 | 3.53 |

🟢 **Hoy va mejor que ayer a la misma hora** ($806 vs $917).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   806  =  $ 2,844  ÷  3.53
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $2,844 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.53 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $53,503 | — | 27 | $1,982 | 1.80 |
| Domiciliarios VIDEO Q58 - | $40,500 | $33,425 | 83% | 53 | $631 | 3.60 |
| Domiciliarios VIDEO INTER - API | $35,000 | $30,386 | 87% | 39 | $779 | 4.30 |
| Motorizados - INTER | $35,000 | $28,931 | 83% | 48 | $603 | 4.65 |
| Motorizados - Q58 | $34,500 | $27,388 | 79% | 44 | $622 | 3.54 |
| CAPI Nativo · Q58 MAX | $0 | $24,863 | — | 6 | $4,144 | 1.75 |
| Domiciliarios - Expancion - INTER | $28,000 | $20,518 | 73% | 24 | $855 | 2.24 |
| Domiciliarios INTER - API | $18,000 | $16,181 | 90% | 34 | $476 | 3.55 |
| Domiciliarios VIDEO - API | $21,000 | $15,177 | 72% | 19 | $799 | 4.21 |
| Domiciliarios Q58 - | $10,500 | $9,159 | 87% | 12 | $763 | 3.81 |
| Domiciliarios - API | $10,000 | $8,050 | 80% | 20 | $402 | 10.02 |
| Domiciliarios - Expancion - Q58 | $6,500 | $5,747 | 88% | 23 | $250 | 8.41 |
| TEST Creativos - API | $7,000 | $5,484 | 78% | 3 | $1,828 | 1.90 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $5,060 | 92% | 5 | $1,012 | 2.91 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $4,295 | 78% | 3 | $1,432 | 1.93 |
| Motorizados - API | $5,000 | $4,101 | 82% | 6 | $684 | 6.41 |
| CAPI Nativo · Impermeables | $0 | $2,788 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $295,056 | 366 | **$806** | $2,402 | **34%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$14,819**/pedido |
| utilidad estimada de lo que va del día | **$292,467** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,444 | $1,808 | $2,652 | $2,039 | $1,473 | $1,982 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,178 | $815 | $853 | $697 | $735 | $631 | 🟢 |
| Domiciliarios VIDEO INTER - API | $692 | $827 | $874 | $765 | $950 | $779 | 🟢 |
| Motorizados - INTER | $688 | $752 | $897 | $723 | $654 | $603 | 🟢 |
| Motorizados - Q58 | $1,146 | $924 | $972 | $985 | $1,009 | $622 | 🟢 |
| CAPI Nativo · Q58 MAX | $2,574 | $2,222 | $4,372 | $12,877 | $3,950 | $4,144 | 🟡 |
| Domiciliarios - Expancion - INTER | $520 | $951 | $878 | $503 | $663 | $855 | 🔴 |
| Domiciliarios INTER - API | $345 | $405 | $740 | $578 | $408 | $476 | 🔴 |
| Domiciliarios VIDEO - API | $668 | $673 | $548 | $571 | $810 | $799 | 🟡 |
| Domiciliarios Q58 - | $1,765 | $1,071 | $1,863 | $1,020 | $1,596 | $763 | 🟢 |
| Domiciliarios - API | $913 | $923 | $616 | $560 | $572 | $402 | 🟢 |
| Domiciliarios - Expancion - Q58 | $352 | $418 | $612 | $371 | $374 | $250 | 🟢 |
| TEST Creativos - API | $1,644 | $802 | $3,139 | $1,423 | $1,253 | $1,828 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $1,343 | $708 | $1,794 | $622 | $671 | $1,012 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $871 | $1,407 | $1,488 | $2,262 | $3,128 | $1,432 | 🟢 |
| Motorizados - API | $2,646 | $987 | $471 | $649 | $890 | $684 | 🟢 |
| CAPI Nativo · Impermeables | $860 | — | $1,471 | $4,811 | $1,839 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | 12-30 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.82 | 2.20 | 1.40 | 1.51 | 2.76 | 1.80 | 🔴 |
| Domiciliarios VIDEO Q58 - | 2.55 | 3.62 | 2.85 | 3.37 | 2.98 | 3.60 | 🟢 |
| Domiciliarios VIDEO INTER - API | 5.58 | 3.94 | 3.64 | 4.32 | 3.43 | 4.30 | 🟢 |
| Motorizados - INTER | 4.55 | 3.96 | 3.38 | 3.93 | 4.22 | 4.65 | 🟢 |
| Motorizados - Q58 | 1.87 | 2.38 | 2.27 | 2.05 | 2.11 | 3.54 | 🟢 |
| CAPI Nativo · Q58 MAX | 2.85 | 5.01 | 1.77 | 0.55 | 2.18 | 1.75 | 🔴 |
| Domiciliarios - Expancion - INTER | 3.42 | 2.11 | 1.91 | 3.21 | 2.65 | 2.24 | 🔴 |
| Domiciliarios INTER - API | 6.79 | 5.14 | 2.73 | 2.98 | 4.00 | 3.55 | 🟡 |
| Domiciliarios VIDEO - API | 5.24 | 7.57 | 8.13 | 8.55 | 4.81 | 4.21 | 🟡 |
| Domiciliarios Q58 - | 2.49 | 2.93 | 1.54 | 3.11 | 1.66 | 3.81 | 🟢 |
| Domiciliarios - API | 4.90 | 6.61 | 8.00 | 8.09 | 7.22 | 10.02 | 🟢 |
| Domiciliarios - Expancion - Q58 | 8.72 | 6.25 | 4.03 | 6.27 | 5.21 | 8.41 | 🟢 |
| TEST Creativos - API | 2.11 | 5.48 | 1.67 | 2.79 | 2.83 | 1.90 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 2.62 | 4.82 | 1.96 | 5.36 | 5.04 | 2.91 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.08 | 2.63 | 1.93 | 1.39 | 1.10 | 1.93 | 🟢 |
| Motorizados - API | 1.94 | 6.05 | 11.87 | 8.89 | 4.85 | 6.41 | 🟢 |
| CAPI Nativo · Impermeables | 14.93 | — | 7.13 | 1.63 | 4.41 | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-24 | $193,046 | 194 | $995 | $3,098 | 3.11 | $118,373 |
| 2026-12-25 | $208,522 | 254 | $821 | $3,102 | 3.78 | $199,213 |
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,984 | 432 | $1,079 | $3,002 | 2.78 | $227,486 |
| 2026-12-28 | $416,125 | 429 | $970 | $2,850 | 2.94 | $272,529 |
| 2026-12-29 | $427,290 | 477 | $896 | $2,887 | 3.22 | $338,416 |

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
