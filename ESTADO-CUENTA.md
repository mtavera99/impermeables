# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-20 22:31 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$469,274** |
| gastado hoy (hasta las 22h) | $583,906 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $596,053 |
| saldo proyectado a medianoche | $457,127 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–22:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-16 | $646,170 | 523 | **$1,236** | $3,749 | 3.03 |
| 2026-12-17 | $619,247 | 556 | **$1,114** | $3,747 | 3.36 |
| 2026-12-18 | $545,459 | 461 | **$1,183** | $4,373 | 3.70 |
| 2026-12-19 | $500,837 | 443 | **$1,131** | $3,781 | 3.34 |
| 2026-12-20 **HOY** | $582,538 | 549 | **$1,061** | $3,522 | 3.32 |

🟢 **Hoy va mejor que ayer a la misma hora** ($1,061 vs $1,131).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,061  =  $ 3,522  ÷  3.32
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,522 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.32 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $68,000 | $70,920 | 104% | 61 | $1,163 | 2.23 |
| CAPI Nativo · V10 2X | $0 | $68,717 | — | 27 | $2,545 | 1.68 |
| Domiciliarios VIDEO Q58 - | $58,000 | $57,096 | 98% | 35 | $1,631 | 2.19 |
| Motorizados - INTER | $50,000 | $52,584 | 105% | 63 | $835 | 4.35 |
| Domiciliarios VIDEO INTER - API | $50,000 | $50,465 | 101% | 54 | $935 | 4.41 |
| Motorizados - Q58 | $49,000 | $47,697 | 97% | 48 | $994 | 3.15 |
| Domiciliarios - Expancion - INTER | $40,000 | $40,547 | 101% | 46 | $881 | 2.64 |
| Domiciliarios VIDEO - API | $30,000 | $32,060 | 107% | 37 | $866 | 5.32 |
| Domiciliarios INTER - API | $26,000 | $27,290 | 105% | 57 | $479 | 5.75 |
| RADIO - Moteros | $18,000 | $19,409 | 108% | 10 | $1,941 | 1.70 |
| Domiciliarios Q58 - | $15,000 | $16,035 | 107% | 11 | $1,458 | 3.14 |
| Domiciliarios - API | $14,000 | $15,985 | 114% | 19 | $841 | 7.12 |
| CAPI Nativo · Q58 MAX | $0 | $13,441 | — | 3 | $4,480 | 2.02 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $11,081 | 111% | 6 | $1,847 | 1.94 |
| TEST Creativos - API | $10,000 | $10,514 | 105% | 9 | $1,168 | 4.29 |
| Domiciliarios - Expancion - Q58 | $9,000 | $10,463 | 116% | 21 | $498 | 6.57 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $8,758 | 109% | 10 | $876 | 4.75 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $8,458 | 106% | 13 | $651 | 5.46 |
| RADIO - Fincas | $7,000 | $8,028 | 115% | 4 | $2,007 | 2.65 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $6,145 | — | 1 | $6,145 | 1.22 |
| Motorizados - API | $5,000 | $5,738 | 115% | 13 | $441 | 14.59 |
| CAPI Nativo · Impermeables | $0 | $2,694 | — | 2 | $1,347 | 6.85 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $584,125 | 550 | **$1,062** | $2,402 | **44%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$19,523**/pedido |
| utilidad estimada de lo que va del día | **$298,765** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | $1,609 | $1,481 | $1,486 | $1,690 | $1,534 | $1,163 | 🟢 |
| CAPI Nativo · V10 2X | $2,333 | $2,124 | $2,234 | $2,017 | $1,583 | $2,545 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,314 | $1,147 | $1,093 | $1,022 | $1,341 | $1,631 | 🔴 |
| Motorizados - INTER | $914 | $791 | $915 | $984 | $928 | $835 | 🟢 |
| Domiciliarios VIDEO INTER - API | $925 | $1,057 | $802 | $1,267 | $1,130 | $935 | 🟢 |
| Motorizados - Q58 | $1,142 | $1,116 | $984 | $988 | $1,075 | $994 | 🟢 |
| Domiciliarios - Expancion - INTER | $843 | $891 | $819 | $972 | $1,260 | $881 | 🟢 |
| Domiciliarios VIDEO - API | $936 | $943 | $1,308 | $1,348 | $871 | $866 | 🟡 |
| Domiciliarios INTER - API | $699 | $676 | $573 | $624 | $661 | $479 | 🟢 |
| RADIO - Moteros | $2,461 | $1,344 | $1,145 | $1,645 | $1,568 | $1,941 | 🔴 |
| Domiciliarios Q58 - | $1,062 | $1,357 | $1,808 | $1,036 | $1,642 | $1,458 | 🟢 |
| Domiciliarios - API | $448 | $1,104 | $1,836 | $1,028 | $727 | $841 | 🔴 |
| CAPI Nativo · Q58 MAX | $1,327 | $1,277 | $1,710 | $2,414 | $5,741 | $4,480 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $3,698 | $3,217 | $2,581 | $1,498 | $2,282 | $1,847 | 🟢 |
| TEST Creativos - API | $794 | $2,282 | $936 | $1,408 | $1,399 | $1,169 | 🟢 |
| Domiciliarios - Expancion - Q58 | $475 | $383 | $542 | $652 | $460 | $498 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $940 | $1,065 | $1,178 | $1,226 | $2,092 | $876 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $787 | $996 | $743 | $2,474 | $724 | $651 | 🟢 |
| RADIO - Fincas | $1,103 | $1,935 | $1,459 | $4,514 | $860 | $2,007 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,498 | $3,073 | $3,712 | $4,931 | — | $6,145 | 🔴 |
| Motorizados - API | $587 | $586 | $669 | $506 | $756 | $441 | 🟢 |
| CAPI Nativo · Impermeables | $3,272 | $1,140 | $1,614 | $2,736 | — | $1,347 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | |
|---|---|---|---|---|---|---|---|
| RADIO - Seguridad / Negocios | 2.14 | 1.94 | 2.08 | 2.21 | 2.03 | 2.23 | 🟢 |
| CAPI Nativo · V10 2X | 3.34 | 1.97 | 1.94 | 2.90 | 2.80 | 1.68 | 🔴 |
| Domiciliarios VIDEO Q58 - | 3.02 | 3.44 | 3.60 | 4.50 | 2.94 | 2.19 | 🔴 |
| Motorizados - INTER | 4.93 | 5.71 | 4.76 | 4.94 | 4.55 | 4.35 | 🟡 |
| Domiciliarios VIDEO INTER - API | 4.91 | 4.05 | 5.61 | 3.40 | 3.71 | 4.41 | 🟢 |
| Motorizados - Q58 | 2.58 | 2.74 | 3.19 | 3.98 | 3.18 | 3.15 | 🟡 |
| Domiciliarios - Expancion - INTER | 3.05 | 2.53 | 3.07 | 2.91 | 1.98 | 2.64 | 🟢 |
| Domiciliarios VIDEO - API | 5.09 | 4.05 | 3.03 | 3.55 | 5.49 | 5.32 | 🟡 |
| Domiciliarios INTER - API | 4.93 | 4.36 | 4.75 | 5.29 | 4.41 | 5.75 | 🟢 |
| RADIO - Moteros | 2.06 | 3.02 | 3.80 | 2.88 | 2.62 | 1.70 | 🔴 |
| Domiciliarios Q58 - | 4.58 | 3.76 | 2.89 | 6.09 | 3.03 | 3.14 | 🟡 |
| Domiciliarios - API | 13.18 | 4.86 | 2.72 | 5.18 | 7.76 | 7.12 | 🟡 |
| CAPI Nativo · Q58 MAX | 6.67 | 4.87 | 4.93 | 4.49 | 1.54 | 2.02 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.00 | 1.27 | 1.44 | 2.75 | 1.54 | 1.94 | 🟢 |
| TEST Creativos - API | 8.08 | 2.46 | 6.87 | 4.16 | 3.75 | 4.28 | 🟢 |
| Domiciliarios - Expancion - Q58 | 8.23 | 8.71 | 5.54 | 6.73 | 7.39 | 6.57 | 🟡 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 3.42 | 2.75 | 2.79 | 3.14 | 1.78 | 4.75 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.22 | 4.74 | 6.22 | 1.83 | 3.66 | 5.46 | 🟢 |
| RADIO - Fincas | 4.95 | 2.60 | 3.58 | 1.21 | 5.22 | 2.65 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.92 | 1.96 | 2.29 | 2.02 | — | 1.22 | 🔴 |
| Motorizados - API | 11.76 | 10.90 | 8.33 | 12.38 | 8.08 | 14.59 | 🟢 |
| CAPI Nativo · Impermeables | 3.32 | 7.25 | 6.05 | 3.22 | — | 6.85 | 🟢 |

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
| 2026-12-19 | $521,814 | 449 | $1,162 | $3,849 | 3.31 | $198,945 |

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
