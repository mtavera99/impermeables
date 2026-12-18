# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-18 15:50 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$247,138** |
| gastado hoy (hasta las 15h) | $324,058 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $649,448 |
| saldo proyectado a medianoche | $-78,252 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🔴 RECARGAR $165,234 — entra en zona de freno a las 20:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–15:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-14 | $395,734 | 293 | **$1,351** | $4,210 | 3.12 |
| 2026-12-15 | $338,583 | 289 | **$1,172** | $4,820 | 4.11 |
| 2026-12-16 | $390,076 | 307 | **$1,271** | $4,119 | 3.24 |
| 2026-12-17 | $322,223 | 291 | **$1,107** | $3,961 | 3.58 |
| 2026-12-18 **HOY** | $324,058 | 277 | **$1,170** | $4,650 | 3.97 |

🟠 Hoy va 6% más caro que ayer a la misma hora ($1,170 vs $1,107).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,170  =  $ 4,650  ÷  3.97
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,650 | ~$3.615 | 🔴 alto |
| **conv/mil** (la calidad de la audiencia) | 3.97 | 5,33 | 🟠 |

🔑 **El CPM está alto: hay algo en la subasta** (fecha comercial del país). Antes de culpar a la cuenta, mirar el calendario.

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $50,951 | — | 27 | $1,887 | 2.96 |
| RADIO - Seguridad / Negocios | $68,000 | $35,585 | 52% | 26 | $1,369 | 3.05 |
| Domiciliarios VIDEO Q58 - | $58,000 | $33,327 | 57% | 36 | $926 | 5.15 |
| Motorizados - INTER | $50,000 | $28,640 | 57% | 28 | $1,023 | 4.75 |
| Domiciliarios VIDEO INTER - API | $50,000 | $26,786 | 54% | 27 | $992 | 4.48 |
| Motorizados - Q58 | $49,000 | $24,000 | 49% | 23 | $1,043 | 3.76 |
| Domiciliarios - Expancion - INTER | $40,000 | $18,998 | 47% | 20 | $950 | 3.14 |
| Domiciliarios VIDEO - API | $34,000 | $17,473 | 51% | 16 | $1,092 | 4.79 |
| Domiciliarios INTER - API | $37,000 | $15,181 | 41% | 27 | $562 | 5.93 |
| CAPI Nativo · Q58 MAX | $0 | $11,750 | — | 4 | $2,938 | 4.17 |
| Domiciliarios - API | $18,000 | $9,871 | 55% | 12 | $823 | 6.70 |
| RADIO - Moteros | $18,000 | $9,575 | 53% | 6 | $1,596 | 2.98 |
| Domiciliarios Q58 - | $12,000 | $6,369 | 53% | 8 | $796 | 7.10 |
| Domiciliarios - Expancion - Q58 | $12,000 | $5,973 | 50% | 6 | $996 | 4.31 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $5,224 | 52% | 2 | $2,612 | 1.71 |
| RADIO - Fincas | $10,000 | $4,669 | 47% | 1 | $4,669 | 1.19 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $4,230 | 42% | 2 | $2,115 | 2.07 |
| TEST Creativos - API | $12,000 | $3,955 | 33% | 1 | $3,955 | 1.65 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $3,934 | 49% | 1 | $3,934 | 1.01 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $3,124 | — | 1 | $3,124 | 3.50 |
| Motorizados - API | $5,000 | $2,641 | 53% | 3 | $880 | 7.14 |
| CAPI Nativo · Impermeables | $0 | $1,802 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $324,058 | 277 | **$1,170** | $2,402 | **49%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$21,505**/pedido |
| utilidad estimada de lo que va del día | **$120,597** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,567 | $3,163 | $2,333 | $2,124 | $2,233 | $1,887 | 🟢 |
| RADIO - Seguridad / Negocios | $2,267 | $1,602 | $1,609 | $1,481 | $1,484 | $1,369 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,066 | $1,730 | $1,314 | $1,147 | $1,092 | $926 | 🟢 |
| Motorizados - INTER | $740 | $941 | $914 | $791 | $914 | $1,023 | 🟡 |
| Domiciliarios VIDEO INTER - API | $932 | $1,155 | $925 | $1,057 | $801 | $992 | 🔴 |
| Motorizados - Q58 | $1,087 | $997 | $1,142 | $1,116 | $984 | $1,043 | 🟡 |
| Domiciliarios - Expancion - INTER | $816 | $1,114 | $843 | $891 | $819 | $950 | 🔴 |
| Domiciliarios VIDEO - API | $694 | $837 | $936 | $943 | $1,305 | $1,092 | 🟢 |
| Domiciliarios INTER - API | $741 | $998 | $699 | $676 | $573 | $562 | 🟡 |
| CAPI Nativo · Q58 MAX | $787 | $1,588 | $1,327 | $1,277 | $1,710 | $2,938 | 🔴 |
| Domiciliarios - API | $1,021 | $1,507 | $448 | $1,104 | $1,836 | $823 | 🟢 |
| RADIO - Moteros | $1,537 | $1,812 | $2,461 | $1,344 | $1,143 | $1,596 | 🔴 |
| Domiciliarios Q58 - | $1,942 | $1,972 | $1,062 | $1,356 | $1,808 | $796 | 🟢 |
| Domiciliarios - Expancion - Q58 | $569 | $613 | $475 | $383 | $540 | $996 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $3,428 | $1,847 | $3,698 | $3,214 | $2,576 | $2,612 | 🟡 |
| RADIO - Fincas | $2,132 | $1,073 | $1,103 | $1,935 | $1,459 | $4,669 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,025 | $1,201 | $940 | $1,065 | $1,177 | $2,115 | 🔴 |
| TEST Creativos - API | $3,738 | $1,253 | $794 | $2,282 | $936 | $3,955 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $709 | $635 | $787 | $996 | $743 | $3,934 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,310 | $4,017 | $3,498 | $3,073 | $3,708 | $3,124 | 🟢 |
| Motorizados - API | $678 | $834 | $587 | $586 | $669 | $880 | 🔴 |
| CAPI Nativo · Impermeables | $3,554 | — | $3,272 | $1,140 | $1,613 | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 3.32 | 1.60 | 3.34 | 1.97 | 1.94 | 2.96 | 🟢 |
| RADIO - Seguridad / Negocios | 1.56 | 2.70 | 2.14 | 1.94 | 2.08 | 3.05 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.19 | 2.12 | 3.02 | 3.44 | 3.60 | 5.15 | 🟢 |
| Motorizados - INTER | 5.42 | 4.91 | 4.93 | 5.71 | 4.77 | 4.75 | 🟡 |
| Domiciliarios VIDEO INTER - API | 4.27 | 3.68 | 4.91 | 4.05 | 5.62 | 4.48 | 🔴 |
| Motorizados - Q58 | 2.34 | 3.51 | 2.58 | 2.74 | 3.19 | 3.76 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.86 | 2.75 | 3.05 | 2.53 | 3.07 | 3.14 | 🟡 |
| Domiciliarios VIDEO - API | 5.65 | 5.56 | 5.09 | 4.05 | 3.03 | 4.79 | 🟢 |
| Domiciliarios INTER - API | 3.63 | 3.08 | 4.93 | 4.36 | 4.75 | 5.93 | 🟢 |
| CAPI Nativo · Q58 MAX | 7.81 | 3.40 | 6.67 | 4.87 | 4.93 | 4.17 | 🔴 |
| Domiciliarios - API | 5.20 | 3.70 | 13.18 | 4.86 | 2.72 | 6.70 | 🟢 |
| RADIO - Moteros | 2.88 | 2.92 | 2.06 | 3.02 | 3.80 | 2.98 | 🔴 |
| Domiciliarios Q58 - | 2.47 | 3.26 | 4.58 | 3.76 | 2.89 | 7.10 | 🟢 |
| Domiciliarios - Expancion - Q58 | 4.83 | 4.70 | 8.23 | 8.71 | 5.54 | 4.31 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.05 | 2.19 | 1.00 | 1.27 | 1.44 | 1.71 | 🟢 |
| RADIO - Fincas | 2.24 | 4.99 | 4.95 | 2.60 | 3.58 | 1.19 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.28 | 3.27 | 3.42 | 2.75 | 2.79 | 2.07 | 🔴 |
| TEST Creativos - API | 0.92 | 3.95 | 8.08 | 2.46 | 6.87 | 1.65 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 3.66 | 7.66 | 4.22 | 4.74 | 6.23 | 1.01 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 3.77 | 1.66 | 2.92 | 1.96 | 2.29 | 3.50 | 🟢 |
| Motorizados - API | 8.85 | 7.11 | 11.76 | 10.90 | 8.33 | 7.14 | 🟡 |
| CAPI Nativo · Impermeables | 1.48 | — | 3.32 | 7.25 | 6.06 | — | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-12 | $639,342 | 610 | $1,048 | $4,020 | 3.84 | $339,863 |
| 2026-12-13 | $741,909 | 717 | $1,035 | $3,554 | 3.43 | $409,058 |
| 2026-12-14 | $739,873 | 554 | $1,336 | $4,385 | 3.28 | $149,438 |
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,577 | 4.01 | $298,748 |
| 2026-12-16 | $734,445 | 599 | $1,226 | $3,855 | 3.14 | $227,102 |
| 2026-12-17 | $689,027 | 605 | $1,139 | $3,854 | 3.38 | $282,152 |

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
