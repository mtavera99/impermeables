# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-21 22:44 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$228,462** |
| gastado hoy (hasta las 22h) | $697,123 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $707,862 |
| saldo proyectado a medianoche | $217,722 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–22:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-17 | $619,247 | 556 | **$1,114** | $3,747 | 3.36 |
| 2026-12-18 | $545,459 | 461 | **$1,183** | $4,373 | 3.70 |
| 2026-12-19 | $500,925 | 443 | **$1,131** | $3,781 | 3.34 |
| 2026-12-20 | $590,778 | 570 | **$1,036** | $3,436 | 3.32 |
| 2026-12-21 **HOY** | $697,123 | 617 | **$1,130** | $3,837 | 3.40 |

🟠 Hoy va 9% más caro que ayer a la misma hora ($1,130 vs $1,036).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,130  =  $ 3,837  ÷  3.40
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,837 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 3.40 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $162,319 | — | 67 | $2,423 | 1.57 |
| RADIO - Seguridad / Negocios | $68,000 | $72,784 | 107% | 58 | $1,255 | 2.26 |
| Domiciliarios VIDEO Q58 - | $58,000 | $62,430 | 108% | 59 | $1,058 | 3.82 |
| Motorizados - Q58 | $49,000 | $54,416 | 111% | 59 | $922 | 3.91 |
| Motorizados - INTER | $50,000 | $50,022 | 100% | 73 | $685 | 6.19 |
| Domiciliarios VIDEO INTER - API | $50,000 | $47,732 | 95% | 60 | $796 | 5.49 |
| Domiciliarios - Expancion - INTER | $40,000 | $40,502 | 101% | 45 | $900 | 2.88 |
| Domiciliarios VIDEO - API | $30,000 | $29,101 | 97% | 34 | $856 | 6.13 |
| CAPI Nativo · Q58 MAX | $0 | $28,846 | — | 7 | $4,121 | 2.12 |
| Domiciliarios INTER - API | $26,000 | $27,464 | 106% | 49 | $560 | 5.13 |
| RADIO - Moteros | $18,000 | $17,206 | 96% | 8 | $2,151 | 1.69 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $14,602 | — | 3 | $4,867 | 1.32 |
| Domiciliarios Q58 - | $15,000 | $14,309 | 95% | 8 | $1,789 | 3.04 |
| Domiciliarios - API | $14,000 | $11,436 | 82% | 17 | $673 | 8.39 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $10,763 | 108% | 5 | $2,153 | 1.71 |
| TEST Creativos - API | $10,000 | $10,294 | 103% | 7 | $1,471 | 4.34 |
| Domiciliarios - Expancion - Q58 | $9,000 | $9,702 | 108% | 25 | $388 | 8.97 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $8,580 | 107% | 8 | $1,072 | 3.52 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $8,081 | 101% | 9 | $898 | 4.68 |
| RADIO - Fincas | $7,000 | $7,284 | 104% | 6 | $1,214 | 3.36 |
| Motorizados - API | $5,000 | $4,850 | 97% | 8 | $606 | 11.43 |
| CAPI Nativo · Impermeables | $0 | $4,400 | — | 2 | $2,200 | 4.34 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $697,123 | 617 | **$1,130** | $2,402 | **47%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$20,769**/pedido |
| utilidad estimada de lo que va del día | **$293,319** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,124 | $2,234 | $2,017 | $1,584 | $2,649 | $2,423 | 🟢 |
| RADIO - Seguridad / Negocios | $1,481 | $1,486 | $1,690 | $1,534 | $1,231 | $1,255 | 🟡 |
| Domiciliarios VIDEO Q58 - | $1,147 | $1,093 | $1,022 | $1,341 | $1,506 | $1,058 | 🟢 |
| Motorizados - Q58 | $1,116 | $984 | $988 | $1,075 | $1,020 | $922 | 🟢 |
| Motorizados - INTER | $791 | $915 | $984 | $928 | $790 | $685 | 🟢 |
| Domiciliarios VIDEO INTER - API | $1,057 | $802 | $1,267 | $1,131 | $926 | $796 | 🟢 |
| Domiciliarios - Expancion - INTER | $891 | $819 | $972 | $1,260 | $871 | $900 | 🟡 |
| Domiciliarios VIDEO - API | $943 | $1,308 | $1,348 | $871 | $840 | $856 | 🟡 |
| CAPI Nativo · Q58 MAX | $1,277 | $1,710 | $2,414 | $5,741 | $4,716 | $4,121 | 🟢 |
| Domiciliarios INTER - API | $676 | $573 | $624 | $662 | $444 | $560 | 🔴 |
| RADIO - Moteros | $1,344 | $1,145 | $1,645 | $1,568 | $1,763 | $2,151 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,073 | $3,712 | $4,931 | — | $6,315 | $4,867 | 🟢 |
| Domiciliarios Q58 - | $1,357 | $1,808 | $1,036 | $1,642 | $1,343 | $1,789 | 🔴 |
| Domiciliarios - API | $1,104 | $1,836 | $1,028 | $727 | $852 | $673 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $3,217 | $2,581 | $1,498 | $2,282 | $1,939 | $2,153 | 🟡 |
| TEST Creativos - API | $2,282 | $936 | $1,408 | $1,399 | $1,266 | $1,471 | 🔴 |
| Domiciliarios - Expancion - Q58 | $383 | $542 | $652 | $461 | $492 | $388 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $996 | $743 | $2,474 | $724 | $697 | $1,072 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,065 | $1,178 | $1,226 | $2,092 | $931 | $898 | 🟡 |
| RADIO - Fincas | $1,935 | $1,459 | $4,514 | $860 | $2,096 | $1,214 | 🟢 |
| Motorizados - API | $586 | $669 | $506 | $756 | $460 | $606 | 🔴 |
| CAPI Nativo · Impermeables | $1,140 | $1,614 | $2,736 | — | $1,424 | $2,200 | 🔴 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.97 | 1.94 | 2.90 | 2.80 | 1.64 | 1.57 | 🟡 |
| RADIO - Seguridad / Negocios | 1.94 | 2.08 | 2.21 | 2.03 | 2.02 | 2.26 | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.44 | 3.60 | 4.50 | 2.94 | 2.36 | 3.82 | 🟢 |
| Motorizados - Q58 | 2.74 | 3.19 | 3.98 | 3.18 | 2.99 | 3.91 | 🟢 |
| Motorizados - INTER | 5.71 | 4.76 | 4.94 | 4.55 | 4.56 | 6.19 | 🟢 |
| Domiciliarios VIDEO INTER - API | 4.05 | 5.61 | 3.40 | 3.71 | 4.46 | 5.49 | 🟢 |
| Domiciliarios - Expancion - INTER | 2.53 | 3.07 | 2.91 | 1.98 | 2.62 | 2.88 | 🟢 |
| Domiciliarios VIDEO - API | 4.05 | 3.03 | 3.55 | 5.48 | 5.51 | 6.13 | 🟢 |
| CAPI Nativo · Q58 MAX | 4.87 | 4.93 | 4.49 | 1.54 | 1.95 | 2.12 | 🟢 |
| Domiciliarios INTER - API | 4.36 | 4.75 | 5.29 | 4.41 | 6.11 | 5.13 | 🔴 |
| RADIO - Moteros | 3.02 | 3.80 | 2.88 | 2.62 | 1.88 | 1.69 | 🟡 |
| CAPI Nativo · Radios Baofeng BF-777S | 1.96 | 2.29 | 2.02 | — | 1.18 | 1.32 | 🟢 |
| Domiciliarios Q58 - | 3.76 | 2.89 | 6.09 | 3.03 | 3.47 | 3.04 | 🟡 |
| Domiciliarios - API | 4.86 | 2.72 | 5.18 | 7.76 | 7.11 | 8.39 | 🟢 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.27 | 1.44 | 2.75 | 1.54 | 1.80 | 1.71 | 🟡 |
| TEST Creativos - API | 2.46 | 6.87 | 4.16 | 3.75 | 3.93 | 4.34 | 🟢 |
| Domiciliarios - Expancion - Q58 | 8.71 | 5.54 | 6.73 | 7.39 | 6.61 | 8.97 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 4.74 | 6.22 | 1.83 | 3.66 | 5.12 | 3.52 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.75 | 2.79 | 3.14 | 1.78 | 4.46 | 4.68 | 🟢 |
| RADIO - Fincas | 2.60 | 3.58 | 1.21 | 5.22 | 2.46 | 3.36 | 🟢 |
| Motorizados - API | 10.90 | 8.33 | 12.38 | 8.08 | 13.89 | 11.43 | 🔴 |
| CAPI Nativo · Impermeables | 7.25 | 6.05 | 3.22 | — | 6.64 | 4.34 | 🔴 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-15 | $733,430 | 643 | $1,141 | $4,577 | 4.01 | $298,748 |
| 2026-12-16 | $734,505 | 599 | $1,226 | $3,855 | 3.14 | $227,042 |
| 2026-12-17 | $689,481 | 605 | $1,140 | $3,855 | 3.38 | $281,698 |
| 2026-12-18 | $596,216 | 493 | $1,209 | $4,469 | 3.70 | $195,174 |
| 2026-12-19 | $521,903 | 449 | $1,162 | $3,849 | 3.31 | $198,856 |
| 2026-12-20 | $625,714 | 596 | $1,050 | $3,483 | 3.32 | $331,017 |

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
