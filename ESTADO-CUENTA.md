# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-20 16:24 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$385,806** |
| gastado hoy (hasta las 16h) | $368,665 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $563,011 |
| saldo proyectado a medianoche | $191,460 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–16:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-16 | $426,209 | 344 | **$1,239** | $4,052 | 3.27 |
| 2026-12-17 | $352,531 | 316 | **$1,116** | $3,910 | 3.51 |
| 2026-12-18 | $353,946 | 307 | **$1,153** | $4,527 | 3.93 |
| 2026-12-19 | $347,987 | 300 | **$1,160** | $4,094 | 3.53 |
| 2026-12-20 **HOY** | $368,665 | 325 | **$1,134** | $3,604 | 3.18 |

🟢 **Hoy va mejor que ayer a la misma hora** ($1,134 vs $1,160).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,134  =  $ 3,604  ÷  3.18
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,604 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.18 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $56,100 | — | 19 | $2,953 | 1.40 |
| RADIO - Seguridad / Negocios | $68,000 | $42,745 | 63% | 33 | $1,295 | 2.16 |
| Domiciliarios VIDEO Q58 - | $58,000 | $34,767 | 60% | 21 | $1,656 | 2.23 |
| Motorizados - INTER | $50,000 | $32,782 | 66% | 46 | $713 | 5.09 |
| Domiciliarios VIDEO INTER - API | $50,000 | $27,700 | 55% | 21 | $1,319 | 3.06 |
| Motorizados - Q58 | $49,000 | $27,368 | 56% | 25 | $1,095 | 2.94 |
| Domiciliarios - Expancion - INTER | $40,000 | $24,098 | 60% | 26 | $927 | 2.46 |
| Domiciliarios VIDEO - API | $30,000 | $19,166 | 64% | 27 | $710 | 6.50 |
| Domiciliarios INTER - API | $26,000 | $16,378 | 63% | 35 | $468 | 5.85 |
| RADIO - Moteros | $18,000 | $11,654 | 65% | 4 | $2,914 | 1.18 |
| CAPI Nativo · Q58 MAX | $0 | $10,426 | — | 2 | $5,213 | 1.69 |
| Domiciliarios Q58 - | $15,000 | $10,279 | 69% | 7 | $1,468 | 3.06 |
| Domiciliarios - API | $14,000 | $9,760 | 70% | 11 | $887 | 6.67 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $7,081 | 71% | 4 | $1,770 | 2.12 |
| TEST Creativos - API | $10,000 | $6,606 | 66% | 7 | $944 | 5.46 |
| Domiciliarios - Expancion - Q58 | $9,000 | $6,234 | 69% | 11 | $567 | 5.72 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $5,188 | 65% | 5 | $1,038 | 3.81 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $5,125 | 64% | 9 | $569 | 5.67 |
| RADIO - Fincas | $7,000 | $4,865 | 70% | 1 | $4,865 | 1.07 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $4,662 | — | 1 | $4,662 | 1.55 |
| Motorizados - API | $5,000 | $3,494 | 70% | 8 | $437 | 14.34 |
| CAPI Nativo · Impermeables | $0 | $2,187 | — | 2 | $1,094 | 8.26 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $368,665 | 325 | **$1,134** | $2,402 | **47%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$20,852**/pedido |
| utilidad estimada de lo que va del día | **$153,043** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,333 | $2,124 | $2,234 | $2,017 | $1,580 | $2,953 | 🔴 |
| RADIO - Seguridad / Negocios | $1,609 | $1,481 | $1,486 | $1,690 | $1,534 | $1,295 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,314 | $1,147 | $1,093 | $1,022 | $1,340 | $1,656 | 🔴 |
| Motorizados - INTER | $914 | $791 | $915 | $984 | $928 | $713 | 🟢 |
| Domiciliarios VIDEO INTER - API | $925 | $1,057 | $802 | $1,267 | $1,128 | $1,319 | 🔴 |
| Motorizados - Q58 | $1,142 | $1,116 | $984 | $988 | $1,075 | $1,095 | 🟡 |
| Domiciliarios - Expancion - INTER | $843 | $891 | $819 | $972 | $1,260 | $927 | 🟢 |
| Domiciliarios VIDEO - API | $936 | $943 | $1,308 | $1,348 | $871 | $710 | 🟢 |
| Domiciliarios INTER - API | $699 | $676 | $573 | $624 | $659 | $468 | 🟢 |
| RADIO - Moteros | $2,461 | $1,344 | $1,145 | $1,645 | $1,567 | $2,914 | 🔴 |
| CAPI Nativo · Q58 MAX | $1,327 | $1,277 | $1,710 | $2,414 | $5,741 | $5,213 | 🟢 |
| Domiciliarios Q58 - | $1,062 | $1,357 | $1,808 | $1,036 | $1,642 | $1,468 | 🟢 |
| Domiciliarios - API | $448 | $1,104 | $1,836 | $1,028 | $725 | $887 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $3,698 | $3,217 | $2,581 | $1,498 | $2,282 | $1,770 | 🟢 |
| TEST Creativos - API | $794 | $2,282 | $936 | $1,408 | $1,399 | $944 | 🟢 |
| Domiciliarios - Expancion - Q58 | $475 | $383 | $542 | $652 | $460 | $567 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $940 | $1,065 | $1,178 | $1,226 | $2,092 | $1,038 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $787 | $996 | $743 | $2,469 | $724 | $569 | 🟢 |
| RADIO - Fincas | $1,103 | $1,935 | $1,459 | $4,514 | $859 | $4,865 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,498 | $3,073 | $3,712 | $4,931 | — | $4,662 | 🟢 |
| Motorizados - API | $587 | $586 | $669 | $506 | $755 | $437 | 🟢 |
| CAPI Nativo · Impermeables | $3,272 | $1,140 | $1,614 | $2,736 | — | $1,094 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 3.34 | 1.97 | 1.94 | 2.90 | 2.80 | 1.40 | 🔴 |
| RADIO - Seguridad / Negocios | 2.14 | 1.94 | 2.08 | 2.21 | 2.04 | 2.16 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.02 | 3.44 | 3.60 | 4.50 | 2.94 | 2.23 | 🔴 |
| Motorizados - INTER | 4.93 | 5.71 | 4.76 | 4.94 | 4.55 | 5.09 | 🟢 |
| Domiciliarios VIDEO INTER - API | 4.91 | 4.05 | 5.61 | 3.40 | 3.71 | 3.06 | 🔴 |
| Motorizados - Q58 | 2.58 | 2.74 | 3.19 | 3.98 | 3.18 | 2.94 | 🟡 |
| Domiciliarios - Expancion - INTER | 3.05 | 2.53 | 3.07 | 2.91 | 1.98 | 2.46 | 🟢 |
| Domiciliarios VIDEO - API | 5.09 | 4.05 | 3.03 | 3.55 | 5.49 | 6.50 | 🟢 |
| Domiciliarios INTER - API | 4.93 | 4.36 | 4.75 | 5.29 | 4.42 | 5.85 | 🟢 |
| RADIO - Moteros | 2.06 | 3.02 | 3.80 | 2.88 | 2.62 | 1.18 | 🔴 |
| CAPI Nativo · Q58 MAX | 6.67 | 4.87 | 4.93 | 4.49 | 1.54 | 1.69 | 🟢 |
| Domiciliarios Q58 - | 4.58 | 3.76 | 2.89 | 6.09 | 3.03 | 3.06 | 🟡 |
| Domiciliarios - API | 13.18 | 4.86 | 2.72 | 5.18 | 7.77 | 6.67 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.00 | 1.27 | 1.44 | 2.75 | 1.54 | 2.12 | 🟢 |
| TEST Creativos - API | 8.08 | 2.46 | 6.87 | 4.16 | 3.75 | 5.46 | 🟢 |
| Domiciliarios - Expancion - Q58 | 8.23 | 8.71 | 5.54 | 6.73 | 7.39 | 5.72 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.42 | 2.75 | 2.79 | 3.14 | 1.78 | 3.81 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.22 | 4.74 | 6.22 | 1.83 | 3.66 | 5.67 | 🟢 |
| RADIO - Fincas | 4.95 | 2.60 | 3.58 | 1.21 | 5.23 | 1.07 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.92 | 1.96 | 2.29 | 2.02 | — | 1.55 | 🔴 |
| Motorizados - API | 11.76 | 10.90 | 8.33 | 12.38 | 8.09 | 14.34 | 🟢 |
| CAPI Nativo · Impermeables | 3.32 | 7.25 | 6.05 | 3.22 | — | 8.26 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-14 | $739,873 | 554 | $1,336 | $4,385 | 3.28 | $149,438 |
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,577 | 4.01 | $298,748 |
| 2026-12-16 | $734,505 | 599 | $1,226 | $3,855 | 3.14 | $227,042 |
| 2026-12-17 | $689,481 | 605 | $1,140 | $3,855 | 3.38 | $281,698 |
| 2026-12-18 | $596,193 | 493 | $1,209 | $4,469 | 3.70 | $195,197 |
| 2026-12-19 | $521,431 | 449 | $1,161 | $3,848 | 3.31 | $199,328 |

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
