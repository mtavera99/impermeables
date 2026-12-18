# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-18 08:59 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$211,173** |
| gastado hoy (hasta las 8h) | $110,859 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $664,570 |
| saldo proyectado a medianoche | $-342,538 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🔴 RECARGAR $414,398 — entra en zona de freno a las 14:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–8:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-14 | $174,880 | 120 | **$1,457** | $3,973 | 2.73 |
| 2026-12-15 | $135,687 | 88 | **$1,542** | $5,401 | 3.50 |
| 2026-12-16 | $167,305 | 124 | **$1,349** | $4,425 | 3.28 |
| 2026-12-17 | $113,243 | 99 | **$1,144** | $3,754 | 3.28 |
| 2026-12-18 **HOY** | $110,859 | 94 | **$1,179** | $4,278 | 3.63 |

🟠 Hoy va 3% más caro que ayer a la misma hora ($1,179 vs $1,144).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,179  =  $ 4,278  ÷  3.63
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,278 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 3.63 | 5,33 | 🟠 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $18,691 | — | 6 | $3,115 | 1.92 |
| RADIO - Seguridad / Negocios | $68,000 | $13,290 | 20% | 8 | $1,661 | 2.03 |
| Domiciliarios VIDEO INTER - API | $50,000 | $10,965 | 22% | 9 | $1,218 | 3.87 |
| Motorizados - INTER | $50,000 | $9,982 | 20% | 14 | $713 | 6.79 |
| Motorizados - Q58 | $49,000 | $8,586 | 18% | 7 | $1,227 | 2.38 |
| Domiciliarios VIDEO Q58 - | $58,000 | $8,483 | 15% | 10 | $848 | 4.92 |
| Domiciliarios - Expancion - INTER | $40,000 | $5,984 | 15% | 7 | $855 | 3.14 |
| Domiciliarios VIDEO - API | $34,000 | $5,919 | 17% | 7 | $846 | 6.28 |
| Domiciliarios INTER - API | $37,000 | $4,289 | 12% | 8 | $536 | 5.28 |
| CAPI Nativo · Q58 MAX | $0 | $4,185 | — | 3 | $1,395 | 8.20 |
| Domiciliarios - API | $18,000 | $3,341 | 19% | 3 | $1,114 | 6.30 |
| RADIO - Moteros | $18,000 | $2,975 | 17% | 2 | $1,488 | 2.28 |
| Domiciliarios Q58 - | $12,000 | $2,198 | 18% | 3 | $733 | 6.19 |
| RADIO - Fincas | $10,000 | $1,611 | 16% | 1 | $1,611 | 2.90 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $1,602 | 16% | 1 | $1,602 | 2.08 |
| Domiciliarios - Expancion - Q58 | $12,000 | $1,589 | 13% | 1 | $1,589 | 2.24 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $1,538 | — | 1 | $1,538 | 9.01 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $1,481 | 19% | 0 | — | 0.00 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $1,428 | 14% | 0 | — | 0.00 |
| TEST Creativos - API | $12,000 | $1,046 | 9% | 0 | — | 0.00 |
| Motorizados - API | $5,000 | $879 | 18% | 2 | $440 | 12.20 |
| CAPI Nativo · Impermeables | $0 | $797 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $110,859 | 93 | **$1,192** | $2,402 | **50%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$21,912**/pedido |
| utilidad estimada de lo que va del día | **$38,430** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,567 | $3,163 | $2,333 | $2,124 | $2,228 | $3,115 | 🔴 |
| RADIO - Seguridad / Negocios | $2,267 | $1,602 | $1,609 | $1,481 | $1,483 | $1,661 | 🟡 |
| Domiciliarios VIDEO INTER - API | $932 | $1,155 | $925 | $1,057 | $800 | $1,218 | 🔴 |
| Motorizados - INTER | $740 | $941 | $914 | $791 | $913 | $713 | 🟢 |
| Motorizados - Q58 | $1,087 | $997 | $1,142 | $1,116 | $982 | $1,227 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,066 | $1,730 | $1,314 | $1,146 | $1,092 | $848 | 🟢 |
| Domiciliarios - Expancion - INTER | $816 | $1,114 | $843 | $891 | $819 | $855 | 🟡 |
| Domiciliarios VIDEO - API | $694 | $837 | $936 | $943 | $1,302 | $846 | 🟢 |
| Domiciliarios INTER - API | $741 | $998 | $699 | $676 | $571 | $536 | 🟢 |
| CAPI Nativo · Q58 MAX | $787 | $1,588 | $1,327 | $1,277 | $1,708 | $1,395 | 🟢 |
| Domiciliarios - API | $1,021 | $1,507 | $448 | $1,104 | $1,832 | $1,114 | 🟢 |
| RADIO - Moteros | $1,537 | $1,812 | $2,461 | $1,342 | $1,141 | $1,488 | 🔴 |
| Domiciliarios Q58 - | $1,942 | $1,972 | $1,062 | $1,356 | $1,807 | $733 | 🟢 |
| RADIO - Fincas | $2,132 | $1,073 | $1,103 | $1,935 | $1,455 | $1,611 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $3,428 | $1,847 | $3,698 | $3,214 | $2,571 | $1,602 | 🟢 |
| Domiciliarios - Expancion - Q58 | $569 | $613 | $475 | $383 | $536 | $1,589 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,310 | $4,017 | $3,498 | $3,073 | $3,704 | $1,538 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $709 | $635 | $787 | $996 | $743 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,025 | $1,201 | $940 | $1,065 | $1,176 | — | 🟡 |
| TEST Creativos - API | $3,738 | $1,253 | $794 | $2,278 | $936 | — | 🟢 |
| Motorizados - API | $678 | $834 | $587 | $586 | $668 | $440 | 🟢 |
| CAPI Nativo · Impermeables | $3,554 | — | $3,272 | $1,140 | $1,611 | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 3.32 | 1.60 | 3.34 | 1.97 | 1.95 | 1.92 | 🟡 |
| RADIO - Seguridad / Negocios | 1.56 | 2.70 | 2.14 | 1.94 | 2.08 | 2.03 | 🟡 |
| Domiciliarios VIDEO INTER - API | 4.27 | 3.68 | 4.91 | 4.05 | 5.63 | 3.87 | 🔴 |
| Motorizados - INTER | 5.42 | 4.91 | 4.93 | 5.71 | 4.78 | 6.79 | 🟢 |
| Motorizados - Q58 | 2.34 | 3.51 | 2.58 | 2.74 | 3.19 | 2.38 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.19 | 2.12 | 3.02 | 3.44 | 3.61 | 4.92 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.86 | 2.75 | 3.05 | 2.53 | 3.07 | 3.14 | 🟡 |
| Domiciliarios VIDEO - API | 5.65 | 5.56 | 5.09 | 4.05 | 3.04 | 6.28 | 🟢 |
| Domiciliarios INTER - API | 3.63 | 3.08 | 4.93 | 4.36 | 4.77 | 5.28 | 🟢 |
| CAPI Nativo · Q58 MAX | 7.81 | 3.40 | 6.67 | 4.87 | 4.94 | 8.20 | 🟢 |
| Domiciliarios - API | 5.20 | 3.70 | 13.18 | 4.86 | 2.73 | 6.30 | 🟢 |
| RADIO - Moteros | 2.88 | 2.92 | 2.06 | 3.02 | 3.81 | 2.28 | 🔴 |
| Domiciliarios Q58 - | 2.47 | 3.26 | 4.58 | 3.76 | 2.89 | 6.19 | 🟢 |
| RADIO - Fincas | 2.24 | 4.99 | 4.95 | 2.60 | 3.59 | 2.90 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.05 | 2.19 | 1.00 | 1.27 | 1.44 | 2.08 | 🟢 |
| Domiciliarios - Expancion - Q58 | 4.83 | 4.70 | 8.23 | 8.71 | 5.56 | 2.24 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 3.77 | 1.66 | 2.92 | 1.96 | 2.30 | 9.01 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.66 | 7.66 | 4.22 | 4.74 | 6.24 | — | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.28 | 3.27 | 3.42 | 2.75 | 2.80 | — | 🟡 |
| TEST Creativos - API | 0.92 | 3.95 | 8.08 | 2.46 | 6.88 | — | 🟢 |
| Motorizados - API | 8.85 | 7.11 | 11.76 | 10.90 | 8.35 | 12.20 | 🟢 |
| CAPI Nativo · Impermeables | 1.48 | — | 3.32 | 7.25 | 6.07 | — | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-12 | $639,342 | 610 | $1,048 | $4,020 | 3.84 | $339,863 |
| 2026-12-13 | $741,909 | 717 | $1,035 | $3,554 | 3.43 | $409,058 |
| 2026-12-14 | $739,873 | 554 | $1,336 | $4,385 | 3.28 | $149,438 |
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,577 | 4.01 | $298,748 |
| 2026-12-16 | $734,308 | 599 | $1,226 | $3,854 | 3.14 | $227,239 |
| 2026-12-17 | $687,866 | 605 | $1,137 | $3,856 | 3.39 | $283,313 |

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
