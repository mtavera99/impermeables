# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-20 21:30 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$201,974** |
| gastado hoy (hasta las 21h) | $551,162 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $581,422 |
| saldo proyectado a medianoche | $171,714 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–21:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-16 | $615,476 | 501 | **$1,228** | $3,800 | 3.09 |
| 2026-12-17 | $596,974 | 527 | **$1,133** | $3,767 | 3.33 |
| 2026-12-18 | $524,310 | 435 | **$1,205** | $4,412 | 3.66 |
| 2026-12-19 | $490,753 | 429 | **$1,144** | $3,806 | 3.33 |
| 2026-12-20 **HOY** | $551,162 | 506 | **$1,089** | $3,557 | 3.27 |

🟢 **Hoy va mejor que ayer a la misma hora** ($1,089 vs $1,144).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,089  =  $ 3,557  ÷  3.27
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,557 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.27 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $67,330 | — | 27 | $2,494 | 1.71 |
| RADIO - Seguridad / Negocios | $68,000 | $66,070 | 97% | 57 | $1,159 | 2.28 |
| Domiciliarios VIDEO Q58 - | $58,000 | $53,435 | 92% | 33 | $1,619 | 2.21 |
| Motorizados - INTER | $50,000 | $50,028 | 100% | 61 | $820 | 4.43 |
| Domiciliarios VIDEO INTER - API | $50,000 | $45,962 | 92% | 52 | $884 | 4.63 |
| Motorizados - Q58 | $49,000 | $43,930 | 90% | 41 | $1,071 | 2.97 |
| Domiciliarios - Expancion - INTER | $40,000 | $37,871 | 95% | 38 | $997 | 2.36 |
| Domiciliarios VIDEO - API | $30,000 | $30,126 | 100% | 36 | $837 | 5.50 |
| Domiciliarios INTER - API | $26,000 | $25,594 | 98% | 51 | $502 | 5.49 |
| RADIO - Moteros | $18,000 | $18,324 | 102% | 7 | $2,618 | 1.26 |
| Domiciliarios Q58 - | $15,000 | $15,257 | 102% | 11 | $1,387 | 3.30 |
| Domiciliarios - API | $14,000 | $15,240 | 109% | 18 | $847 | 7.00 |
| CAPI Nativo · Q58 MAX | $0 | $13,252 | — | 3 | $4,417 | 2.06 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $10,514 | 105% | 5 | $2,103 | 1.74 |
| TEST Creativos - API | $10,000 | $10,038 | 100% | 8 | $1,255 | 4.04 |
| Domiciliarios - Expancion - Q58 | $9,000 | $9,896 | 110% | 21 | $471 | 6.90 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $8,371 | 105% | 9 | $930 | 4.48 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $8,097 | 101% | 10 | $810 | 4.40 |
| RADIO - Fincas | $7,000 | $7,788 | 111% | 2 | $3,894 | 1.39 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $5,894 | — | 1 | $5,894 | 1.24 |
| Motorizados - API | $5,000 | $5,548 | 111% | 13 | $427 | 15.10 |
| CAPI Nativo · Impermeables | $0 | $2,597 | — | 2 | $1,298 | 7.09 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $551,162 | 506 | **$1,089** | $2,402 | **45%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$20,023**/pedido |
| utilidad estimada de lo que va del día | **$261,097** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,333 | $2,124 | $2,234 | $2,017 | $1,583 | $2,494 | 🔴 |
| RADIO - Seguridad / Negocios | $1,609 | $1,481 | $1,486 | $1,690 | $1,534 | $1,159 | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,314 | $1,147 | $1,093 | $1,022 | $1,341 | $1,619 | 🔴 |
| Motorizados - INTER | $914 | $791 | $915 | $984 | $928 | $820 | 🟢 |
| Domiciliarios VIDEO INTER - API | $925 | $1,057 | $802 | $1,267 | $1,130 | $884 | 🟢 |
| Motorizados - Q58 | $1,142 | $1,116 | $984 | $988 | $1,075 | $1,071 | 🟡 |
| Domiciliarios - Expancion - INTER | $843 | $891 | $819 | $972 | $1,260 | $997 | 🟢 |
| Domiciliarios VIDEO - API | $936 | $943 | $1,308 | $1,348 | $871 | $837 | 🟡 |
| Domiciliarios INTER - API | $699 | $676 | $573 | $624 | $661 | $502 | 🟢 |
| RADIO - Moteros | $2,461 | $1,344 | $1,145 | $1,645 | $1,568 | $2,618 | 🔴 |
| Domiciliarios Q58 - | $1,062 | $1,357 | $1,808 | $1,036 | $1,642 | $1,387 | 🟢 |
| Domiciliarios - API | $448 | $1,104 | $1,836 | $1,028 | $726 | $847 | 🔴 |
| CAPI Nativo · Q58 MAX | $1,327 | $1,277 | $1,710 | $2,414 | $5,741 | $4,417 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $3,698 | $3,217 | $2,581 | $1,498 | $2,282 | $2,103 | 🟢 |
| TEST Creativos - API | $794 | $2,282 | $936 | $1,408 | $1,399 | $1,255 | 🟢 |
| Domiciliarios - Expancion - Q58 | $475 | $383 | $542 | $652 | $460 | $471 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $940 | $1,065 | $1,178 | $1,226 | $2,092 | $930 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $787 | $996 | $743 | $2,474 | $724 | $810 | 🟡 |
| RADIO - Fincas | $1,103 | $1,935 | $1,459 | $4,514 | $860 | $3,894 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,498 | $3,073 | $3,712 | $4,931 | — | $5,894 | 🔴 |
| Motorizados - API | $587 | $586 | $669 | $506 | $756 | $427 | 🟢 |
| CAPI Nativo · Impermeables | $3,272 | $1,140 | $1,614 | $2,736 | — | $1,298 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 3.34 | 1.97 | 1.94 | 2.90 | 2.80 | 1.71 | 🔴 |
| RADIO - Seguridad / Negocios | 2.14 | 1.94 | 2.08 | 2.21 | 2.03 | 2.28 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.02 | 3.44 | 3.60 | 4.50 | 2.94 | 2.21 | 🔴 |
| Motorizados - INTER | 4.93 | 5.71 | 4.76 | 4.94 | 4.55 | 4.43 | 🟡 |
| Domiciliarios VIDEO INTER - API | 4.91 | 4.05 | 5.61 | 3.40 | 3.71 | 4.63 | 🟢 |
| Motorizados - Q58 | 2.58 | 2.74 | 3.19 | 3.98 | 3.18 | 2.97 | 🟡 |
| Domiciliarios - Expancion - INTER | 3.05 | 2.53 | 3.07 | 2.91 | 1.98 | 2.36 | 🟢 |
| Domiciliarios VIDEO - API | 5.09 | 4.05 | 3.03 | 3.55 | 5.49 | 5.50 | 🟡 |
| Domiciliarios INTER - API | 4.93 | 4.36 | 4.75 | 5.29 | 4.41 | 5.49 | 🟢 |
| RADIO - Moteros | 2.06 | 3.02 | 3.80 | 2.88 | 2.62 | 1.26 | 🔴 |
| Domiciliarios Q58 - | 4.58 | 3.76 | 2.89 | 6.09 | 3.03 | 3.30 | 🟢 |
| Domiciliarios - API | 13.18 | 4.86 | 2.72 | 5.18 | 7.76 | 7.00 | 🟡 |
| CAPI Nativo · Q58 MAX | 6.67 | 4.87 | 4.93 | 4.49 | 1.54 | 2.06 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.00 | 1.27 | 1.44 | 2.75 | 1.54 | 1.74 | 🟢 |
| TEST Creativos - API | 8.08 | 2.46 | 6.87 | 4.16 | 3.75 | 4.04 | 🟢 |
| Domiciliarios - Expancion - Q58 | 8.23 | 8.71 | 5.54 | 6.73 | 7.39 | 6.90 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.42 | 2.75 | 2.79 | 3.14 | 1.78 | 4.48 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.22 | 4.74 | 6.22 | 1.83 | 3.66 | 4.40 | 🟢 |
| RADIO - Fincas | 4.95 | 2.60 | 3.58 | 1.21 | 5.22 | 1.39 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.92 | 1.96 | 2.29 | 2.02 | — | 1.24 | 🔴 |
| Motorizados - API | 11.76 | 10.90 | 8.33 | 12.38 | 8.08 | 15.10 | 🟢 |
| CAPI Nativo · Impermeables | 3.32 | 7.25 | 6.05 | 3.22 | — | 7.09 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-14 | $739,873 | 554 | $1,336 | $4,385 | 3.28 | $149,438 |
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,577 | 4.01 | $298,748 |
| 2026-12-16 | $734,505 | 599 | $1,226 | $3,855 | 3.14 | $227,042 |
| 2026-12-17 | $689,481 | 605 | $1,140 | $3,855 | 3.38 | $281,698 |
| 2026-12-18 | $596,216 | 493 | $1,209 | $4,469 | 3.70 | $195,174 |
| 2026-12-19 | $521,782 | 449 | $1,162 | $3,849 | 3.31 | $198,977 |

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
