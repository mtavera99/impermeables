# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-29 03:23 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$1,338,626** |
| gastado hoy (hasta las 3h) | $8,485 |
| presupuesto activo | $262,000/día |
| cierre proyectado del día | $433,229 |
| saldo proyectado a medianoche | $913,882 |
| objetivo (cubrir un día de 143% + colchón) | $394,660 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–3:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-25 | $9,116 | 16 | **$570** | $1,143 | 2.01 |
| 2026-12-26 | $9,950 | 17 | **$585** | $2,780 | 4.75 |
| 2026-12-27 | $22,770 | 32 | **$712** | $2,675 | 3.76 |
| 2026-12-28 | $6,721 | 16 | **$420** | $2,081 | 4.95 |
| 2026-12-29 **HOY** | $8,485 | 11 | **$771** | $3,139 | 4.07 |

🟠 Hoy va 84% más caro que ayer a la misma hora ($771 vs $420).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   771  =  $ 3,139  ÷  4.07
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,139 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 4.07 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $2,385 | — | 3 | $795 | 4.72 |
| Motorizados - Q58 | $34,500 | $982 | 3% | 2 | $491 | 4.02 |
| CAPI Nativo · Q58 MAX | $0 | $901 | — | 0 | — | 0.00 |
| Motorizados - INTER | $35,000 | $602 | 2% | 2 | $301 | 8.06 |
| Domiciliarios VIDEO INTER - API | $35,000 | $599 | 2% | 1 | $599 | 6.37 |
| Domiciliarios VIDEO Q58 - | $40,500 | $595 | 1% | 1 | $595 | 3.47 |
| Domiciliarios - Expancion - INTER | $28,000 | $472 | 2% | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $442 | — | 0 | — | 0.00 |
| Domiciliarios VIDEO - API | $21,000 | $360 | 2% | 0 | — | 0.00 |
| Domiciliarios INTER - API | $18,000 | $297 | 2% | 2 | $148 | 11.05 |
| TEST Creativos - API | $7,000 | $246 | 4% | 0 | — | 0.00 |
| Domiciliarios - API | $10,000 | $231 | 2% | 0 | — | 0.00 |
| Domiciliarios Q58 - | $10,500 | $131 | 1% | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $88 | 2% | 0 | — | 0.00 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,500 | $66 | 1% | 0 | — | 0.00 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $5,500 | $47 | 1% | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $6,500 | $41 | 1% | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $8,485 | 11 | **$771** | $2,402 | **32%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$14,179**/pedido |
| utilidad estimada de lo que va del día | **$9,173** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-24 | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,620 | $1,444 | $1,808 | $2,651 | $2,022 | $795 | 🟢 |
| Motorizados - Q58 | $654 | $1,146 | $924 | $972 | $981 | $491 | 🟢 |
| CAPI Nativo · Q58 MAX | $17,546 | $2,574 | $2,222 | $4,372 | $12,757 | — | 🔴 |
| Motorizados - INTER | $474 | $688 | $752 | $897 | $719 | $301 | 🟢 |
| Domiciliarios VIDEO INTER - API | $768 | $692 | $827 | $874 | $756 | $599 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,322 | $1,178 | $815 | $853 | $692 | $595 | 🟢 |
| Domiciliarios - Expancion - INTER | $977 | $520 | $951 | $878 | $501 | — | 🟢 |
| CAPI Nativo · Impermeables | — | $860 | — | $1,471 | $4,744 | — | 🔴 |
| Domiciliarios VIDEO - API | $1,014 | $668 | $673 | $548 | $568 | — | 🟡 |
| Domiciliarios INTER - API | $615 | $345 | $405 | $740 | $576 | $148 | 🟢 |
| TEST Creativos - API | $1,536 | $1,644 | $802 | $3,139 | $1,422 | — | 🟢 |
| Domiciliarios - API | $1,467 | $913 | $923 | $616 | $553 | — | 🟢 |
| Domiciliarios Q58 - | $810 | $1,765 | $1,071 | $1,863 | $1,009 | — | 🟢 |
| Motorizados - API | — | $2,646 | $987 | $471 | $641 | — | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $707 | $1,343 | $708 | $1,794 | $615 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | — | $871 | $1,407 | $1,488 | $2,254 | — | 🔴 |
| Domiciliarios - Expancion - Q58 | $324 | $352 | $418 | $612 | $368 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-24 | 12-25 | 12-26 | 12-27 | 12-28 | 12-29 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 2.87 | 2.82 | 2.20 | 1.40 | 1.52 | 4.72 | 🟢 |
| Motorizados - Q58 | 2.80 | 1.87 | 2.38 | 2.27 | 2.05 | 4.02 | 🟢 |
| CAPI Nativo · Q58 MAX | 0.38 | 2.85 | 5.01 | 1.77 | 0.55 | — | 🔴 |
| Motorizados - INTER | 6.72 | 4.55 | 3.96 | 3.38 | 3.95 | 8.06 | 🟢 |
| Domiciliarios VIDEO INTER - API | 5.33 | 5.58 | 3.94 | 3.64 | 4.37 | 6.37 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.00 | 2.55 | 3.62 | 2.85 | 3.39 | 3.47 | 🟡 |
| Domiciliarios - Expancion - INTER | 1.71 | 3.42 | 2.11 | 1.91 | 3.21 | — | 🟢 |
| CAPI Nativo · Impermeables | — | 14.93 | — | 7.13 | 1.65 | — | 🔴 |
| Domiciliarios VIDEO - API | 3.37 | 5.24 | 7.57 | 8.13 | 8.63 | — | 🟢 |
| Domiciliarios INTER - API | 2.82 | 6.79 | 5.14 | 2.73 | 2.99 | 11.05 | 🟢 |
| TEST Creativos - API | 2.02 | 2.11 | 5.48 | 1.67 | 2.79 | — | 🟢 |
| Domiciliarios - API | 2.80 | 4.90 | 6.61 | 8.00 | 8.19 | — | 🟡 |
| Domiciliarios Q58 - | 4.50 | 2.49 | 2.93 | 1.54 | 3.12 | — | 🟢 |
| Motorizados - API | — | 1.94 | 6.05 | 11.87 | 8.99 | — | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.88 | 2.62 | 4.82 | 1.96 | 5.44 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | — | 3.08 | 2.63 | 1.93 | 1.39 | — | 🔴 |
| Domiciliarios - Expancion - Q58 | 8.76 | 8.72 | 6.25 | 4.03 | 6.35 | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-23 | $463,695 | 404 | $1,148 | $3,412 | 2.97 | $184,828 |
| 2026-12-24 | $193,046 | 194 | $995 | $3,098 | 3.11 | $118,373 |
| 2026-12-25 | $208,522 | 254 | $821 | $3,102 | 3.78 | $199,213 |
| 2026-12-26 | $389,030 | 415 | $937 | $3,195 | 3.41 | $277,150 |
| 2026-12-27 | $465,944 | 432 | $1,079 | $3,002 | 2.78 | $227,526 |
| 2026-12-28 | $413,035 | 429 | $963 | $2,847 | 2.96 | $275,619 |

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
