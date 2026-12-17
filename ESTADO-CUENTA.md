# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-17 18:15 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$191,080** |
| gastado hoy (hasta las 18h) | $418,313 |
| presupuesto activo | $501,000/día |
| cierre proyectado del día | $601,562 |
| saldo proyectado a medianoche | $7,830 |
| objetivo (cubrir un día de 143% + colchón) | $736,430 |

### 🔴 RECARGAR $127,037 — entra en zona de freno a las 23:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–18:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-13 | $576,869 | 543 | **$1,062** | $3,645 | 3.43 |
| 2026-12-14 | $573,937 | 399 | **$1,438** | $4,327 | 3.01 |
| 2026-12-15 | $467,604 | 406 | **$1,152** | $4,459 | 3.87 |
| 2026-12-16 | $514,986 | 408 | **$1,262** | $3,927 | 3.11 |
| 2026-12-17 **HOY** | $418,313 | 374 | **$1,118** | $4,005 | 3.58 |

🟢 **Hoy va mejor que ayer a la misma hora** ($1,118 vs $1,262).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,118  =  $ 4,005  ÷  3.58
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $4,005 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.58 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $91,807 | — | 42 | $2,186 | 1.96 |
| RADIO - Seguridad / Negocios | $68,000 | $45,893 | 67% | 35 | $1,311 | 2.30 |
| Domiciliarios VIDEO Q58 - | $58,000 | $36,074 | 62% | 31 | $1,164 | 3.63 |
| Motorizados - INTER | $50,000 | $30,656 | 61% | 33 | $929 | 4.99 |
| Domiciliarios VIDEO INTER - API | $50,000 | $27,741 | 55% | 37 | $750 | 6.37 |
| Motorizados - Q58 | $49,000 | $27,126 | 55% | 29 | $935 | 3.69 |
| Domiciliarios - Expancion - INTER | $40,000 | $22,863 | 57% | 31 | $738 | 3.37 |
| CAPI Nativo · Q58 MAX | $0 | $22,258 | — | 14 | $1,590 | 5.07 |
| Domiciliarios INTER - API | $37,000 | $20,715 | 56% | 44 | $471 | 5.82 |
| Domiciliarios VIDEO - API | $34,000 | $17,141 | 50% | 11 | $1,558 | 2.77 |
| RADIO - Moteros | $18,000 | $10,794 | 60% | 11 | $981 | 4.70 |
| Domiciliarios - API | $18,000 | $10,636 | 59% | 3 | $3,545 | 1.59 |
| Domiciliarios - Expancion - Q58 | $12,000 | $7,231 | 60% | 14 | $516 | 5.63 |
| TEST Creativos - API | $12,000 | $7,208 | 60% | 6 | $1,201 | 5.62 |
| Domiciliarios Q58 - | $12,000 | $6,820 | 57% | 4 | $1,705 | 3.45 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $5,870 | — | 1 | $5,870 | 1.47 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $5,806 | 58% | 2 | $2,903 | 1.19 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $10,000 | $5,515 | 55% | 6 | $919 | 3.67 |
| RADIO - Fincas | $10,000 | $5,415 | 54% | 3 | $1,805 | 3.07 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $4,043 | 51% | 7 | $578 | 9.83 |
| CAPI Nativo · Impermeables | $0 | $3,659 | — | 3 | $1,220 | 8.96 |
| Motorizados - API | $5,000 | $3,042 | 61% | 6 | $507 | 11.49 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $418,313 | 373 | **$1,121** | $2,402 | **47%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$20,615**/pedido |
| utilidad estimada de lo que va del día | **$180,447** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $1,845 | $1,567 | $3,163 | $2,333 | $2,123 | $2,186 | 🟡 |
| RADIO - Seguridad / Negocios | $2,318 | $2,267 | $1,602 | $1,609 | $1,480 | $1,311 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,247 | $1,066 | $1,730 | $1,314 | $1,144 | $1,164 | 🟡 |
| Motorizados - INTER | $776 | $740 | $941 | $914 | $791 | $929 | 🔴 |
| Domiciliarios VIDEO INTER - API | $917 | $932 | $1,155 | $925 | $1,057 | $750 | 🟢 |
| Motorizados - Q58 | $862 | $1,087 | $997 | $1,142 | $1,115 | $935 | 🟢 |
| Domiciliarios - Expancion - INTER | $949 | $816 | $1,114 | $843 | $891 | $738 | 🟢 |
| CAPI Nativo · Q58 MAX | $1,032 | $787 | $1,588 | $1,327 | $1,276 | $1,590 | 🔴 |
| Domiciliarios INTER - API | $637 | $741 | $998 | $699 | $676 | $471 | 🟢 |
| Domiciliarios VIDEO - API | $634 | $694 | $837 | $936 | $943 | $1,558 | 🔴 |
| RADIO - Moteros | $708 | $1,537 | $1,812 | $2,461 | $1,339 | $981 | 🟢 |
| Domiciliarios - API | $1,005 | $1,021 | $1,507 | $448 | $1,103 | $3,545 | 🔴 |
| Domiciliarios - Expancion - Q58 | $628 | $569 | $613 | $475 | $383 | $516 | 🔴 |
| TEST Creativos - API | $1,116 | $3,738 | $1,253 | $794 | $2,277 | $1,201 | 🟢 |
| Domiciliarios Q58 - | $1,027 | $1,942 | $1,972 | $1,062 | $1,356 | $1,705 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,255 | $2,310 | $4,017 | $3,498 | $3,073 | $5,870 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,063 | $3,428 | $1,847 | $3,698 | $3,212 | $2,903 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,294 | $1,025 | $1,201 | $940 | $1,065 | $919 | 🟢 |
| RADIO - Fincas | $2,116 | $2,132 | $1,073 | $1,103 | $1,934 | $1,805 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $837 | $709 | $635 | $787 | $996 | $578 | 🟢 |
| CAPI Nativo · Impermeables | $1,887 | $3,554 | — | $3,272 | $1,140 | $1,220 | 🟡 |
| Motorizados - API | $504 | $678 | $834 | $587 | $586 | $507 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 3.00 | 3.32 | 1.60 | 3.34 | 1.97 | 1.96 | 🟡 |
| RADIO - Seguridad / Negocios | 1.58 | 1.56 | 2.70 | 2.14 | 1.94 | 2.30 | 🟢 |
| Domiciliarios VIDEO Q58 - | 2.67 | 3.19 | 2.12 | 3.02 | 3.44 | 3.63 | 🟢 |
| Motorizados - INTER | 6.23 | 5.42 | 4.91 | 4.93 | 5.71 | 4.99 | 🟡 |
| Domiciliarios VIDEO INTER - API | 5.35 | 4.27 | 3.68 | 4.91 | 4.05 | 6.37 | 🟢 |
| Motorizados - Q58 | 2.62 | 2.34 | 3.51 | 2.58 | 2.74 | 3.69 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.41 | 2.86 | 2.75 | 3.05 | 2.53 | 3.37 | 🟢 |
| CAPI Nativo · Q58 MAX | 7.98 | 7.81 | 3.40 | 6.67 | 4.88 | 5.07 | 🟡 |
| Domiciliarios INTER - API | 5.07 | 3.63 | 3.08 | 4.93 | 4.36 | 5.82 | 🟢 |
| Domiciliarios VIDEO - API | 6.70 | 5.65 | 5.56 | 5.09 | 4.05 | 2.77 | 🔴 |
| RADIO - Moteros | 7.10 | 2.88 | 2.92 | 2.06 | 3.03 | 4.70 | 🟢 |
| Domiciliarios - API | 5.50 | 5.20 | 3.70 | 13.18 | 4.86 | 1.59 | 🔴 |
| Domiciliarios - Expancion - Q58 | 5.61 | 4.83 | 4.70 | 8.23 | 8.71 | 5.63 | 🔴 |
| TEST Creativos - API | 3.08 | 0.92 | 3.95 | 8.08 | 2.46 | 5.62 | 🟢 |
| Domiciliarios Q58 - | 4.63 | 2.47 | 3.26 | 4.58 | 3.76 | 3.45 | 🟡 |
| CAPI Nativo · Radios Baofeng BF-777S | 4.40 | 3.77 | 1.66 | 2.92 | 1.96 | 1.47 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.88 | 1.05 | 2.19 | 1.00 | 1.27 | 1.19 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.89 | 3.28 | 3.27 | 3.42 | 2.75 | 3.67 | 🟢 |
| RADIO - Fincas | 2.11 | 2.24 | 4.99 | 4.95 | 2.60 | 3.07 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.26 | 3.66 | 7.66 | 4.22 | 4.75 | 9.83 | 🟢 |
| CAPI Nativo · Impermeables | 3.41 | 1.48 | — | 3.32 | 7.25 | 8.96 | 🟢 |
| Motorizados - API | 11.96 | 8.85 | 7.11 | 11.76 | 10.90 | 11.49 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-11 | $688,452 | 664 | $1,037 | $3,418 | 3.30 | $377,437 |
| 2026-12-12 | $639,342 | 610 | $1,048 | $4,020 | 3.84 | $339,863 |
| 2026-12-13 | $741,909 | 717 | $1,035 | $3,554 | 3.43 | $409,058 |
| 2026-12-14 | $739,873 | 554 | $1,336 | $4,385 | 3.28 | $149,438 |
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,577 | 4.01 | $298,748 |
| 2026-12-16 | $733,930 | 599 | $1,225 | $3,854 | 3.15 | $227,617 |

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
