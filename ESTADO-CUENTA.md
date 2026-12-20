# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-20 03:17 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$333,818** |
| gastado hoy (hasta las 3h) | $23,021 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $555,269 |
| saldo proyectado a medianoche | $-198,430 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🔴 RECARGAR $342,411 — entra en zona de freno a las 15:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–3:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-16 | $19,673 | 32 | **$615** | $4,355 | 7.08 |
| 2026-12-17 | $31,213 | 34 | **$918** | $3,316 | 3.61 |
| 2026-12-18 | $25,335 | 25 | **$1,013** | $3,383 | 3.34 |
| 2026-12-19 | $24,015 | 35 | **$686** | $3,611 | 5.26 |
| 2026-12-20 **HOY** | $23,055 | 27 | **$854** | $2,297 | 2.69 |

🟠 Hoy va 24% más caro que ayer a la misma hora ($854 vs $686).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   854  =  $ 2,297  ÷  2.69
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $2,297 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 2.69 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $68,000 | $3,938 | 6% | 2 | $1,969 | 0.87 |
| Motorizados - INTER | $50,000 | $2,180 | 4% | 4 | $545 | 5.15 |
| Domiciliarios VIDEO Q58 - | $58,000 | $1,978 | 3% | 2 | $989 | 2.38 |
| Domiciliarios - Expancion - INTER | $40,000 | $1,909 | 5% | 0 | — | 0.00 |
| Domiciliarios VIDEO INTER - API | $50,000 | $1,460 | 3% | 2 | $730 | 5.65 |
| Domiciliarios VIDEO - API | $30,000 | $1,373 | 5% | 1 | $1,373 | 2.66 |
| Domiciliarios INTER - API | $26,000 | $1,298 | 5% | 4 | $324 | 5.99 |
| Motorizados - Q58 | $49,000 | $1,219 | 2% | 1 | $1,219 | 1.34 |
| CAPI Nativo · V10 2X | $0 | $1,150 | — | 1 | $1,150 | 3.94 |
| RADIO - Moteros | $18,000 | $972 | 5% | 0 | — | 0.00 |
| Domiciliarios - API | $14,000 | $769 | 5% | 1 | $769 | 8.20 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $767 | 10% | 2 | $384 | 4.48 |
| RADIO - Fincas | $7,000 | $688 | 10% | 0 | — | 0.00 |
| Domiciliarios - Expancion - Q58 | $9,000 | $682 | 8% | 2 | $341 | 8.89 |
| TEST Creativos - API | $10,000 | $578 | 6% | 1 | $578 | 4.98 |
| Domiciliarios Q58 - | $15,000 | $520 | 3% | 0 | — | 0.00 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $401 | 5% | 1 | $401 | 6.45 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $376 | 4% | 1 | $376 | 5.15 |
| Motorizados - API | $5,000 | $370 | 7% | 2 | $185 | 31.25 |
| CAPI Nativo · Q58 MAX | $0 | $280 | — | 0 | — | 0.00 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $70 | — | 0 | — | 0.00 |
| CAPI Nativo · Impermeables | $0 | $67 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $23,045 | 27 | **$854** | $2,402 | **36%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$15,690**/pedido |
| utilidad estimada de lo que va del día | **$20,297** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $1,609 | $1,481 | $1,486 | $1,690 | $1,534 | $1,969 | 🔴 |
| Motorizados - INTER | $914 | $791 | $915 | $984 | $928 | $552 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,314 | $1,147 | $1,093 | $1,022 | $1,336 | $989 | 🟢 |
| Domiciliarios - Expancion - INTER | $843 | $891 | $819 | $972 | $1,260 | — | 🔴 |
| Domiciliarios VIDEO INTER - API | $925 | $1,057 | $802 | $1,267 | $1,119 | $736 | 🟢 |
| Domiciliarios VIDEO - API | $936 | $943 | $1,308 | $1,344 | $870 | $1,373 | 🔴 |
| Domiciliarios INTER - API | $699 | $676 | $573 | $624 | $657 | $324 | 🟢 |
| Motorizados - Q58 | $1,142 | $1,116 | $984 | $988 | $1,075 | $1,219 | 🟡 |
| CAPI Nativo · V10 2X | $2,333 | $2,124 | $2,234 | $2,017 | $1,572 | $1,150 | 🟢 |
| RADIO - Moteros | $2,461 | $1,344 | $1,145 | $1,643 | $1,561 | — | 🟡 |
| Domiciliarios - API | $448 | $1,104 | $1,836 | $1,028 | $722 | $769 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $787 | $996 | $743 | $2,469 | $718 | $384 | 🟢 |
| RADIO - Fincas | $1,103 | $1,935 | $1,459 | $4,503 | $851 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | $475 | $383 | $542 | $652 | $456 | $341 | 🟢 |
| TEST Creativos - API | $794 | $2,282 | $936 | $1,408 | $1,397 | $578 | 🟢 |
| Domiciliarios Q58 - | $1,062 | $1,357 | $1,808 | $1,030 | $1,639 | — | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $940 | $1,065 | $1,178 | $1,225 | $2,076 | $401 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $3,698 | $3,217 | $2,581 | $1,498 | $2,281 | $376 | 🟢 |
| Motorizados - API | $587 | $586 | $669 | $506 | $740 | $185 | 🟢 |
| CAPI Nativo · Q58 MAX | $1,327 | $1,277 | $1,710 | $2,414 | $5,627 | — | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,498 | $3,073 | $3,712 | $4,931 | — | — | 🔴 |
| CAPI Nativo · Impermeables | $3,272 | $1,140 | $1,614 | $2,736 | — | — | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | 2.14 | 1.94 | 2.08 | 2.21 | 2.05 | 0.87 | 🔴 |
| Motorizados - INTER | 4.93 | 5.71 | 4.76 | 4.94 | 4.58 | 5.09 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.02 | 3.44 | 3.60 | 4.50 | 2.95 | 2.38 | 🔴 |
| Domiciliarios - Expancion - INTER | 3.05 | 2.53 | 3.07 | 2.91 | 1.99 | — | 🔴 |
| Domiciliarios VIDEO INTER - API | 4.91 | 4.05 | 5.61 | 3.40 | 3.74 | 5.59 | 🟢 |
| Domiciliarios VIDEO - API | 5.09 | 4.05 | 3.03 | 3.55 | 5.52 | 2.66 | 🔴 |
| Domiciliarios INTER - API | 4.93 | 4.36 | 4.75 | 5.29 | 4.44 | 5.99 | 🟢 |
| Motorizados - Q58 | 2.58 | 2.74 | 3.19 | 3.98 | 3.19 | 1.34 | 🔴 |
| CAPI Nativo · V10 2X | 3.34 | 1.97 | 1.94 | 2.90 | 2.81 | 3.94 | 🟢 |
| RADIO - Moteros | 2.06 | 3.02 | 3.80 | 2.88 | 2.63 | — | 🟡 |
| Domiciliarios - API | 13.18 | 4.86 | 2.72 | 5.18 | 7.81 | 8.20 | 🟡 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.22 | 4.74 | 6.22 | 1.83 | 3.67 | 4.48 | 🟢 |
| RADIO - Fincas | 4.95 | 2.60 | 3.58 | 1.21 | 5.28 | — | 🟢 |
| Domiciliarios - Expancion - Q58 | 8.23 | 8.71 | 5.54 | 6.73 | 7.45 | 8.89 | 🟢 |
| TEST Creativos - API | 8.08 | 2.46 | 6.87 | 4.16 | 3.75 | 4.98 | 🟢 |
| Domiciliarios Q58 - | 4.58 | 3.76 | 2.89 | 6.09 | 3.03 | — | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.42 | 2.75 | 2.79 | 3.14 | 1.79 | 6.45 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.00 | 1.27 | 1.44 | 2.75 | 1.56 | 5.15 | 🟢 |
| Motorizados - API | 11.76 | 10.90 | 8.33 | 12.38 | 8.17 | 31.25 | 🟢 |
| CAPI Nativo · Q58 MAX | 6.67 | 4.87 | 4.93 | 4.49 | 1.55 | — | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.92 | 1.96 | 2.29 | 2.02 | — | — | 🟡 |
| CAPI Nativo · Impermeables | 3.32 | 7.25 | 6.05 | 3.22 | — | — | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-14 | $739,873 | 554 | $1,336 | $4,385 | 3.28 | $149,438 |
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,577 | 4.01 | $298,748 |
| 2026-12-16 | $734,505 | 599 | $1,226 | $3,855 | 3.14 | $227,042 |
| 2026-12-17 | $689,481 | 605 | $1,140 | $3,855 | 3.38 | $281,698 |
| 2026-12-18 | $595,954 | 493 | $1,209 | $4,468 | 3.70 | $195,436 |
| 2026-12-19 | $519,568 | 449 | $1,157 | $3,853 | 3.33 | $201,191 |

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
