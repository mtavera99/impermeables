# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-05 21:14 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$115,779** |
| gastado hoy (hasta las 21h) | $563,328 |
| presupuesto activo | $523,000/día |
| cierre proyectado del día | $591,850 |
| saldo proyectado a medianoche | $87,256 |
| objetivo (cubrir un día de 143% + colchón) | $767,890 |

### 🟠 Recargar $88,783 para cubrir un día malo

Hoy aguanta, pero no cubre un día de sobre-entrega alta.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–21:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-01 | $447,477 | 623 | **$718** | $3,267 | 4.55 |
| 2026-12-02 | $539,147 | 744 | **$725** | $3,825 | 5.28 |
| 2026-12-03 | $682,805 | 838 | **$815** | $3,366 | 4.13 |
| 2026-12-04 | $482,482 | 549 | **$879** | $4,531 | 5.16 |
| 2026-12-05 **HOY** | $563,328 | 630 | **$894** | $4,301 | 4.81 |

🟠 Hoy va 2% más caro que ayer a la misma hora ($894 vs $879).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   894  =  $ 4,301  ÷  4.81
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,301 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 4.81 | 5,33 | 🟢 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | $0 | $86,140 | — | 125 | $689 | 7.92 |
| RADIO - Seguridad / Negocios | $68,000 | $62,440 | 92% | 45 | $1,388 | 2.93 |
| CAPI Nativo · V10 2X | $0 | $39,489 | — | 22 | $1,795 | 3.24 |
| Domiciliarios - Expancion - INTER | $42,000 | $37,302 | 89% | 43 | $867 | 3.00 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $48,000 | $36,383 | 76% | 10 | $3,638 | 1.12 |
| Motorizados - INTER | $43,000 | $30,291 | 70% | 36 | $841 | 5.90 |
| Domiciliarios - Expancion - Q58 | $36,000 | $28,082 | 78% | 61 | $460 | 6.57 |
| Motorizados - Q58 | $35,000 | $27,278 | 78% | 38 | $718 | 5.02 |
| Domiciliarios VIDEO - API | $28,000 | $24,547 | 88% | 34 | $722 | 6.47 |
| Domiciliarios INTER - API | $31,000 | $24,359 | 79% | 54 | $451 | 6.43 |
| Domiciliarios VIDEO Q58 - | $37,000 | $23,865 | 64% | 13 | $1,836 | 2.35 |
| CAPI Nativo · Impermeables | $0 | $20,215 | — | 15 | $1,348 | 5.40 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $19,865 | 79% | 31 | $641 | 4.84 |
| Domiciliarios - API | $26,000 | $19,843 | 76% | 29 | $684 | 9.22 |
| TEST Creativos - API | $18,000 | $16,906 | 94% | 12 | $1,409 | 4.08 |
| RADIO - Fincas | $25,000 | $16,637 | 67% | 17 | $979 | 4.87 |
| Motorizados - API | $16,000 | $14,051 | 88% | 18 | $781 | 8.13 |
| Domiciliarios Q58 - | $18,000 | $13,960 | 78% | 8 | $1,745 | 3.64 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $15,000 | $10,596 | 71% | 15 | $706 | 5.25 |
| RADIO - Moteros | $12,000 | $8,302 | 69% | 3 | $2,767 | 2.28 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $2,777 | — | 1 | $2,777 | 3.17 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $563,328 | 630 | **$894** | $2,402 | **37%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$16,437**/pedido |
| utilidad estimada de lo que va del día | **$447,982** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 11-30 | 12-01 | 12-02 | 12-03 | 12-04 | 12-05 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | — | — | $720 | $631 | $565 | $689 | 🔴 |
| RADIO - Seguridad / Negocios | $1,279 | $1,042 | $1,566 | $1,473 | $1,801 | $1,388 | 🟢 |
| CAPI Nativo · V10 2X | — | — | $1,098 | $1,706 | $1,769 | $1,795 | 🟡 |
| Domiciliarios - Expancion - INTER | $708 | $786 | $841 | $1,005 | $1,003 | $867 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,856 | $1,484 | $2,046 | $1,885 | $4,173 | $3,638 | 🟢 |
| Motorizados - INTER | $662 | $535 | $568 | $633 | $770 | $841 | 🟡 |
| Domiciliarios - Expancion - Q58 | $350 | $336 | $251 | $418 | $395 | $460 | 🔴 |
| Motorizados - Q58 | $943 | $570 | $737 | $906 | $922 | $718 | 🟢 |
| Domiciliarios VIDEO - API | $779 | $608 | $558 | $499 | $691 | $722 | 🟡 |
| Domiciliarios INTER - API | $426 | $357 | $329 | $405 | $673 | $451 | 🟢 |
| Domiciliarios VIDEO Q58 - | $779 | $702 | $789 | $1,101 | $1,065 | $1,836 | 🔴 |
| CAPI Nativo · Impermeables | — | — | $490 | $4,379 | $1,186 | $1,348 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $544 | $475 | $408 | $471 | $748 | $641 | 🟢 |
| Domiciliarios - API | $723 | $566 | $704 | $908 | $803 | $684 | 🟢 |
| TEST Creativos - API | $1,197 | $796 | $749 | $1,548 | $845 | $1,409 | 🔴 |
| RADIO - Fincas | $1,247 | $1,813 | $1,075 | $2,116 | $2,355 | $979 | 🟢 |
| Motorizados - API | $818 | $796 | $752 | $876 | $513 | $781 | 🔴 |
| Domiciliarios Q58 - | $1,274 | $864 | $1,122 | $2,645 | $1,502 | $1,745 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $768 | $652 | $832 | $1,221 | $1,194 | $706 | 🟢 |
| RADIO - Moteros | $1,411 | $1,188 | $2,519 | $2,468 | $950 | $2,767 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | — | — | — | $960 | — | $2,777 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 11-30 | 12-01 | 12-02 | 12-03 | 12-04 | 12-05 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | — | — | 9.25 | 6.49 | 9.20 | 7.92 | 🟡 |
| RADIO - Seguridad / Negocios | 3.08 | 2.32 | 2.41 | 2.34 | 2.82 | 2.93 | 🟡 |
| CAPI Nativo · V10 2X | — | — | 8.77 | 4.56 | 4.15 | 3.24 | 🔴 |
| Domiciliarios - Expancion - INTER | 3.52 | 3.12 | 3.24 | 2.58 | 3.44 | 3.00 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 2.05 | 1.97 | 1.76 | 1.81 | 1.19 | 1.12 | 🟡 |
| Motorizados - INTER | 8.39 | 9.89 | 11.20 | 6.88 | 7.00 | 5.90 | 🔴 |
| Domiciliarios - Expancion - Q58 | 8.67 | 8.65 | 15.42 | 5.77 | 7.05 | 6.57 | 🟡 |
| Motorizados - Q58 | 3.27 | 5.05 | 3.80 | 3.22 | 4.30 | 5.02 | 🟢 |
| Domiciliarios VIDEO - API | 6.60 | 7.98 | 7.94 | 6.93 | 7.05 | 6.47 | 🟡 |
| Domiciliarios INTER - API | 7.35 | 7.61 | 11.36 | 6.22 | 4.29 | 6.43 | 🟢 |
| Domiciliarios VIDEO Q58 - | 4.53 | 4.48 | 4.05 | 2.58 | 3.99 | 2.35 | 🔴 |
| CAPI Nativo · Impermeables | — | — | 14.39 | 1.79 | 7.14 | 5.40 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 6.23 | 4.39 | 9.02 | 6.02 | 4.25 | 4.84 | 🟢 |
| Domiciliarios - API | 7.80 | 10.03 | 6.99 | 4.58 | 6.61 | 9.22 | 🟢 |
| TEST Creativos - API | 4.93 | 6.28 | 5.74 | 2.67 | 5.95 | 4.08 | 🔴 |
| RADIO - Fincas | 3.99 | 2.12 | 4.38 | 1.94 | 2.46 | 4.87 | 🟢 |
| Motorizados - API | 6.86 | 6.33 | 6.87 | 4.91 | 12.08 | 8.13 | 🔴 |
| Domiciliarios Q58 - | 2.77 | 3.67 | 3.40 | 1.47 | 4.18 | 3.64 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 6.56 | 6.56 | 4.99 | 2.40 | 3.57 | 5.25 | 🟢 |
| RADIO - Moteros | 5.02 | 6.46 | 3.01 | 2.34 | 6.94 | 2.28 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | — | — | — | 10.31 | — | 3.17 | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-11-29 | $592,173 | 727 | $815 | $3,579 | 4.39 | $574,847 |
| 2026-11-30 | $537,234 | 697 | $771 | $3,834 | 4.97 | $581,628 |
| 2026-12-01 | $486,484 | 690 | $705 | $3,234 | 4.59 | $621,141 |
| 2026-12-02 | $572,916 | 792 | $723 | $3,792 | 5.24 | $698,445 |
| 2026-12-03 | $801,947 | 1009 | $795 | $3,418 | 4.30 | $817,754 |
| 2026-12-04 | $530,230 | 616 | $861 | $4,547 | 5.28 | $458,607 |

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
