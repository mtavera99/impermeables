# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-03 23:32 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$224,890** |
| gastado hoy (hasta las 23h) | $789,105 |
| presupuesto activo | $523,000/día |
| cierre proyectado del día | $789,105 |
| saldo proyectado a medianoche | $224,890 |
| objetivo (cubrir un día de 143% + colchón) | $767,890 |

### 🟢 Saldo suficiente. No hace falta recargar.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–23:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-11-29 | $592,173 | 727 | **$815** | $3,579 | 4.39 |
| 2026-11-30 | $537,234 | 697 | **$771** | $3,834 | 4.97 |
| 2026-12-01 | $486,484 | 690 | **$705** | $3,234 | 4.59 |
| 2026-12-02 | $572,867 | 792 | **$723** | $3,792 | 5.24 |
| 2026-12-03 **HOY** | $696,010 | 863 | **$807** | $3,426 | 4.25 |

🟠 Hoy va 12% más caro que ayer a la misma hora ($807 vs $723).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$   807  =  $ 3,426  ÷  4.25
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,426 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 4.25 | 5,33 | 🟠 |


---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | $0 | $147,062 | — | 234 | $628 | 6.63 |
| RADIO - Seguridad / Negocios | $68,000 | $80,785 | 119% | 56 | $1,443 | 2.41 |
| Motorizados - INTER | $43,000 | $59,414 | 138% | 94 | $632 | 7.00 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $48,000 | $53,809 | 112% | 29 | $1,855 | 1.87 |
| Domiciliarios - Expancion - INTER | $42,000 | $51,405 | 122% | 52 | $989 | 2.64 |
| Domiciliarios - Expancion - Q58 | $36,000 | $48,041 | 133% | 116 | $414 | 5.93 |
| Motorizados - Q58 | $35,000 | $41,714 | 119% | 46 | $907 | 3.25 |
| Domiciliarios VIDEO Q58 - | $37,000 | $40,166 | 109% | 36 | $1,116 | 2.57 |
| Domiciliarios - API | $26,000 | $35,037 | 135% | 39 | $898 | 4.69 |
| Domiciliarios VIDEO - API | $28,000 | $33,995 | 121% | 69 | $493 | 7.12 |
| Domiciliarios INTER - API | $31,000 | $33,893 | 109% | 84 | $403 | 6.37 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $25,000 | $27,405 | 110% | 59 | $464 | 6.19 |
| RADIO - Fincas | $25,000 | $26,909 | 108% | 12 | $2,242 | 1.86 |
| Domiciliarios Q58 - | $18,000 | $23,655 | 131% | 9 | $2,628 | 1.48 |
| TEST Creativos - API | $18,000 | $21,502 | 119% | 14 | $1,536 | 2.70 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $15,000 | $19,443 | 130% | 16 | $1,215 | 2.45 |
| Motorizados - API | $16,000 | $19,049 | 119% | 22 | $866 | 5.02 |
| RADIO - Moteros | $12,000 | $12,142 | 101% | 5 | $2,428 | 2.42 |
| CAPI Nativo · V10 2X | $0 | $8,041 | — | 5 | $1,608 | 4.76 |
| CAPI Nativo · Impermeables | $0 | $4,050 | — | 1 | $4,050 | 1.89 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $1,766 | — | 2 | $883 | 10.53 |
| CAPI Purchase · Q58 MAX | $0 | $0 | — | 1 | $0 | 0.00 |
| CAPI Purchase · V10 2X | $0 | $0 | — | 0 | — | 0.00 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $789,283 | 1001 | **$788** | $2,402 | **33%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$14,494**/pedido |
| utilidad estimada de lo que va del día | **$817,576** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 11-28 | 11-29 | 11-30 | 12-01 | 12-02 | 12-03 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | — | — | — | — | $720 | $628 | 🟢 |
| RADIO - Seguridad / Negocios | $1,370 | $1,494 | $1,279 | $1,042 | $1,566 | $1,443 | 🟢 |
| Motorizados - INTER | $550 | $815 | $662 | $535 | $568 | $632 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $1,566 | $2,482 | $1,856 | $1,484 | $2,046 | $1,855 | 🟢 |
| Domiciliarios - Expancion - INTER | $655 | $699 | $708 | $786 | $841 | $989 | 🔴 |
| Domiciliarios - Expancion - Q58 | $360 | $450 | $350 | $336 | $251 | $414 | 🔴 |
| Motorizados - Q58 | $830 | $1,158 | $943 | $570 | $737 | $907 | 🔴 |
| Domiciliarios VIDEO Q58 - | $1,262 | $967 | $779 | $702 | $789 | $1,116 | 🔴 |
| Domiciliarios - API | $1,050 | $813 | $723 | $566 | $704 | $898 | 🔴 |
| Domiciliarios VIDEO - API | $890 | $836 | $779 | $608 | $557 | $493 | 🟢 |
| Domiciliarios INTER - API | $531 | $424 | $426 | $357 | $329 | $403 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $417 | $500 | $544 | $475 | $408 | $464 | 🟡 |
| RADIO - Fincas | $1,009 | $1,023 | $1,247 | $1,813 | $1,075 | $2,242 | 🔴 |
| Domiciliarios Q58 - | $1,775 | $749 | $1,274 | $864 | $1,122 | $2,628 | 🔴 |
| TEST Creativos - API | $1,443 | $597 | $1,197 | $796 | $749 | $1,536 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $828 | $673 | $768 | $652 | $832 | $1,215 | 🔴 |
| Motorizados - API | $1,097 | $794 | $818 | $796 | $752 | $866 | 🔴 |
| RADIO - Moteros | $2,070 | $1,407 | $1,411 | $1,188 | $2,519 | $2,428 | 🟡 |
| CAPI Nativo · V10 2X | — | — | — | — | $1,098 | $1,608 | 🔴 |
| CAPI Nativo · Impermeables | — | — | — | — | $490 | $4,050 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | — | $883 |  |
| CAPI Purchase · Q58 MAX | — | — | — | $1,752 | $806 | — | 🟢 |
| CAPI Purchase · Impermeables | — | — | — | $2,420 | $4,702 | — | 🔴 |
| CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | $6,398 | — |  |
| CAPI Purchase · V10 2X | — | — | — | $3,411 | $1,227 | — | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 11-28 | 11-29 | 11-30 | 12-01 | 12-02 | 12-03 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · Q58 MAX | — | — | — | — | 9.25 | 6.63 | 🔴 |
| RADIO - Seguridad / Negocios | 2.44 | 2.36 | 3.08 | 2.32 | 2.41 | 2.41 | 🟡 |
| Motorizados - INTER | 10.17 | 7.01 | 8.39 | 9.89 | 11.20 | 7.00 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.91 | 1.33 | 2.05 | 1.97 | 1.76 | 1.87 | 🟢 |
| Domiciliarios - Expancion - INTER | 3.64 | 3.55 | 3.52 | 3.12 | 3.24 | 2.64 | 🔴 |
| Domiciliarios - Expancion - Q58 | 10.45 | 6.77 | 8.67 | 8.65 | 15.42 | 5.93 | 🔴 |
| Motorizados - Q58 | 3.31 | 2.27 | 3.27 | 5.05 | 3.80 | 3.24 | 🟡 |
| Domiciliarios VIDEO Q58 - | 2.38 | 3.34 | 4.53 | 4.48 | 4.05 | 2.57 | 🔴 |
| Domiciliarios - API | 5.16 | 6.93 | 7.80 | 10.03 | 6.99 | 4.69 | 🔴 |
| Domiciliarios VIDEO - API | 5.15 | 5.56 | 6.60 | 7.98 | 7.94 | 7.12 | 🟡 |
| Domiciliarios INTER - API | 6.32 | 7.48 | 7.35 | 7.61 | 11.37 | 6.37 | 🔴 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 7.73 | 6.19 | 6.23 | 4.39 | 9.02 | 6.19 | 🔴 |
| RADIO - Fincas | 4.19 | 4.43 | 3.99 | 2.12 | 4.38 | 1.86 | 🔴 |
| Domiciliarios Q58 - | 1.83 | 4.17 | 2.77 | 3.67 | 3.40 | 1.48 | 🔴 |
| TEST Creativos - API | 3.36 | 8.07 | 4.93 | 6.28 | 5.74 | 2.70 | 🔴 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 4.97 | 6.47 | 6.56 | 6.56 | 4.99 | 2.45 | 🔴 |
| Motorizados - API | 4.76 | 7.24 | 6.86 | 6.33 | 6.87 | 5.02 | 🔴 |
| RADIO - Moteros | 3.33 | 5.04 | 5.02 | 6.46 | 3.02 | 2.42 | 🔴 |
| CAPI Nativo · V10 2X | — | — | — | — | 8.77 | 4.76 | 🔴 |
| CAPI Nativo · Impermeables | — | — | — | — | 14.39 | 1.89 | 🔴 |
| CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | — | 10.53 |  |
| CAPI Purchase · Q58 MAX | — | — | — | 3.14 | 4.36 | — | 🟢 |
| CAPI Purchase · Impermeables | — | — | — | 1.33 | 0.63 | — | 🔴 |
| CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | 0.53 | — |  |
| CAPI Purchase · V10 2X | — | — | — | 1.35 | 2.72 | — | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-11-27 | $481,117 | 589 | $817 | $3,778 | 4.63 | $464,378 |
| 2026-11-28 | $459,119 | 543 | $846 | $3,651 | 4.32 | $412,534 |
| 2026-11-29 | $592,173 | 727 | $815 | $3,579 | 4.39 | $574,847 |
| 2026-11-30 | $537,234 | 697 | $771 | $3,834 | 4.97 | $581,628 |
| 2026-12-01 | $486,484 | 690 | $705 | $3,234 | 4.59 | $621,141 |
| 2026-12-02 | $572,867 | 792 | $723 | $3,792 | 5.24 | $698,494 |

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
