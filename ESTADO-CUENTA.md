# 📊 Estado de la cuenta — BikerPro

> **Última lectura: 2026-12-22 08:30 Bogotá.** Se actualiza **cada hora**. Para un dato urgente usá el botón manual del Action.
> Generado por `analisis/estado-cuenta.py`. **Solo lectura** — regla 4-B.

---

## 💰 Caja

| | |
|---|---|
| **saldo ahora** | **$539,231** |
| gastado hoy (hasta las 8h) | $134,849 |
| presupuesto activo | $475,000/día |
| cierre proyectado del día | $715,474 |
| saldo proyectado a medianoche | $-41,394 |
| objetivo (cubrir un día de 143% + colchón) | $699,250 |

### 🔴 RECARGAR $25,170 — entra en zona de freno a las 21:00

Las 18h a 23h son el bloque donde las conversaciones se abaratan. Quedarse sin saldo ahí es la fuga más cara que tiene la operación.

⛔ **Recargar en la MAÑANA, no de noche.** Recargar después de quedarse seco dispara el rebote de 0-AI: Meta suelta el gasto de golpe sobre el inventario más frío.

---

## 📈 Hoy contra los días anteriores — mismo tramo 00:00–8:59

*(Comparar medio día contra un día completo es el error #10. Acá va el mismo tramo.)*

| día | gasto | conv | $/conv | CPM | conv/mil |
|---|---|---|---|---|---|
| 2026-12-18 | $117,445 | 95 | **$1,236** | $4,216 | 3.41 |
| 2026-12-19 | $111,443 | 104 | **$1,072** | $4,023 | 3.75 |
| 2026-12-20 | $116,564 | 100 | **$1,166** | $3,280 | 2.81 |
| 2026-12-21 | $97,618 | 114 | **$856** | $3,485 | 4.07 |
| 2026-12-22 **HOY** | $134,849 | 102 | **$1,322** | $3,759 | 2.84 |

🟠 Hoy va 54% más caro que ayer a la misma hora ($1,322 vs $856).

### La descomposición — dónde está el problema

```
$/conv  =  CPM  ÷  conv-por-mil
$ 1,322  =  $ 3,759  ÷  2.84
```

| | valor | referencia sana | |
|---|---|---|---|
| **CPM** (el precio de la subasta) | $3,759 | ~$3.615 | 🟢 normal |
| **conv/mil** (la calidad de la audiencia) | 2.84 | 5,33 | 🔴 bajo |

🔑 **El CPM está normal y el conv/mil bajo: todo el problema es AUDIENCIA, no precio.** Esperar no lo arregla — hace falta público nuevo (el lookalike de compradores es la jugada pendiente).

---

## 🎯 Por conjunto, hoy

| conjunto | presup | gastado | uso | conv | $/conv | conv/mil |
|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $0 | $54,963 | — | 18 | $3,054 | 1.25 |
| RADIO - Seguridad / Negocios | $68,000 | $9,778 | 14% | 3 | $3,259 | 0.87 |
| Domiciliarios VIDEO INTER - API | $50,000 | $8,868 | 18% | 8 | $1,108 | 3.80 |
| Motorizados - Q58 | $49,000 | $8,286 | 17% | 15 | $552 | 5.20 |
| CAPI Nativo · Q58 MAX | $0 | $8,158 | — | 0 | — | 0.00 |
| Domiciliarios VIDEO Q58 - | $58,000 | $6,533 | 11% | 3 | $2,178 | 1.64 |
| Motorizados - INTER | $50,000 | $6,401 | 13% | 9 | $711 | 5.30 |
| Domiciliarios - Expancion - INTER | $40,000 | $4,303 | 11% | 7 | $615 | 3.49 |
| CAPI Nativo · Radios Baofeng BF-777S | $0 | $3,844 | — | 1 | $3,844 | 2.25 |
| Domiciliarios VIDEO - API | $30,000 | $3,775 | 13% | 6 | $629 | 7.03 |
| Domiciliarios INTER - API | $26,000 | $3,092 | 12% | 8 | $386 | 5.75 |
| Domiciliarios - API | $14,000 | $2,920 | 21% | 4 | $730 | 9.07 |
| CAPI Nativo · Impermeables | $0 | $1,805 | — | 2 | $902 | 12.90 |
| RADIO - Moteros | $18,000 | $1,731 | 10% | 2 | $866 | 3.34 |
| Domiciliarios - Expancion - Q58 | $9,000 | $1,700 | 19% | 4 | $425 | 10.23 |
| TEST Creativos - API | $10,000 | $1,588 | 16% | 1 | $1,588 | 2.88 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $10,000 | $1,564 | 16% | 2 | $782 | 4.46 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $8,000 | $1,297 | 16% | 2 | $648 | 5.87 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $8,000 | $1,193 | 15% | 3 | $398 | 8.13 |
| Domiciliarios Q58 - | $15,000 | $1,108 | 7% | 1 | $1,108 | 2.87 |
| RADIO - Fincas | $7,000 | $1,018 | 15% | 1 | $1,018 | 4.08 |
| Motorizados - API | $5,000 | $924 | 18% | 2 | $462 | 22.22 |

### Cada producto contra SU propio equilibrio

*(Nunca usar el promedio de la cuenta como umbral — error #12 y regla dura #1.)*

| producto | gasto | conv | $/conv | su equilibrio | |
|---|---|---|---|---|---|
| **TRADICIONAL** | $134,849 | 102 | **$1,322** | $2,402 | **55%** 🟢 |

| | |
|---|---|
| CPA implícito (cierre 5.4%) | **$24,302**/pedido |
| utilidad estimada de lo que va del día | **$28,887** |

---

## 🔍 Cada conjunto por separado — la tendencia real

*(El promedio de la cuenta puede tapar un conjunto que se rompe y otro que mejora al mismo tiempo. Acá va cada uno solo.)*

### $/conv por día

| conjunto | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | $2,234 | $2,017 | $1,584 | $2,649 | $2,351 | $3,054 | 🔴 |
| RADIO - Seguridad / Negocios | $1,486 | $1,690 | $1,534 | $1,231 | $1,240 | $3,259 | 🔴 |
| Domiciliarios VIDEO INTER - API | $802 | $1,267 | $1,131 | $926 | $800 | $1,108 | 🔴 |
| Motorizados - Q58 | $984 | $988 | $1,075 | $1,020 | $923 | $552 | 🟢 |
| CAPI Nativo · Q58 MAX | $1,710 | $2,414 | $5,741 | $4,716 | $3,318 | — | 🟢 |
| Domiciliarios VIDEO Q58 - | $1,093 | $1,022 | $1,341 | $1,506 | $1,089 | $2,178 | 🔴 |
| Motorizados - INTER | $915 | $984 | $928 | $790 | $685 | $711 | 🟡 |
| Domiciliarios - Expancion - INTER | $819 | $972 | $1,260 | $871 | $867 | $615 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | $3,712 | $4,931 | — | $6,315 | $5,311 | $3,844 | 🟢 |
| Domiciliarios VIDEO - API | $1,308 | $1,348 | $871 | $840 | $886 | $629 | 🟢 |
| Domiciliarios INTER - API | $573 | $624 | $662 | $444 | $558 | $386 | 🟢 |
| Domiciliarios - API | $1,836 | $1,028 | $727 | $852 | $669 | $730 | 🟡 |
| CAPI Nativo · Impermeables | $1,614 | $2,736 | — | $1,424 | $2,520 | $902 | 🟢 |
| RADIO - Moteros | $1,145 | $1,645 | $1,568 | $1,765 | $1,872 | $866 | 🟢 |
| Domiciliarios - Expancion - Q58 | $542 | $652 | $461 | $492 | $360 | $425 | 🔴 |
| TEST Creativos - API | $936 | $1,408 | $1,399 | $1,266 | $1,559 | $1,588 | 🟡 |
| [EXP] Llanos y Boyacá · Radios Baofeng | $2,581 | $1,498 | $2,282 | $1,939 | $2,228 | $782 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | $1,178 | $1,226 | $2,092 | $931 | $963 | $648 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $743 | $2,474 | $724 | $697 | $1,170 | $398 | 🟢 |
| Domiciliarios Q58 - | $1,808 | $1,036 | $1,642 | $1,343 | $1,674 | $1,108 | 🟢 |
| RADIO - Fincas | $1,459 | $4,514 | $860 | $2,098 | $1,080 | $1,018 | 🟢 |
| Motorizados - API | $669 | $506 | $756 | $460 | $634 | $462 | 🟢 |

### conv/mil por día *(la calidad de la audiencia de cada uno)*

| conjunto | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | |
|---|---|---|---|---|---|---|---|
| CAPI Nativo · V10 2X | 1.94 | 2.90 | 2.80 | 1.64 | 1.62 | 1.25 | 🔴 |
| RADIO - Seguridad / Negocios | 2.08 | 2.21 | 2.03 | 2.02 | 2.25 | 0.87 | 🔴 |
| Domiciliarios VIDEO INTER - API | 5.61 | 3.40 | 3.71 | 4.46 | 5.42 | 3.80 | 🔴 |
| Motorizados - Q58 | 3.19 | 3.98 | 3.18 | 2.99 | 3.85 | 5.20 | 🟢 |
| CAPI Nativo · Q58 MAX | 4.93 | 4.49 | 1.54 | 1.95 | 2.65 | — | 🟢 |
| Domiciliarios VIDEO Q58 - | 3.60 | 4.50 | 2.94 | 2.36 | 3.66 | 1.64 | 🔴 |
| Motorizados - INTER | 4.76 | 4.94 | 4.55 | 4.56 | 6.03 | 5.30 | 🟡 |
| Domiciliarios - Expancion - INTER | 3.07 | 2.91 | 1.98 | 2.62 | 2.87 | 3.49 | 🟢 |
| CAPI Nativo · Radios Baofeng BF-777S | 2.29 | 2.02 | — | 1.18 | 1.20 | 2.25 | 🟢 |
| Domiciliarios VIDEO - API | 3.03 | 3.55 | 5.48 | 5.51 | 5.86 | 7.03 | 🟢 |
| Domiciliarios INTER - API | 4.75 | 5.29 | 4.41 | 6.11 | 5.02 | 5.75 | 🟢 |
| Domiciliarios - API | 2.72 | 5.18 | 7.76 | 7.11 | 8.38 | 9.07 | 🟢 |
| CAPI Nativo · Impermeables | 6.05 | 3.22 | — | 6.64 | 3.92 | 12.90 | 🟢 |
| RADIO - Moteros | 3.80 | 2.88 | 2.62 | 1.88 | 1.95 | 3.34 | 🟢 |
| Domiciliarios - Expancion - Q58 | 5.54 | 6.73 | 7.39 | 6.61 | 9.59 | 10.23 | 🟢 |
| TEST Creativos - API | 6.87 | 4.16 | 3.75 | 3.93 | 4.03 | 2.88 | 🔴 |
| [EXP] Llanos y Boyacá · Radios Baofeng | 1.44 | 2.75 | 1.54 | 1.80 | 1.62 | 4.46 | 🟢 |
| [EXP] Sur Lluvioso · Impermeable Tradicional | 2.79 | 3.14 | 1.78 | 4.46 | 4.32 | 5.87 | 🟢 |
| [EXP] Costa Caribe · V10 Intercomunicadores | 6.22 | 1.83 | 3.66 | 5.12 | 3.14 | 8.13 | 🟢 |
| Domiciliarios Q58 - | 2.89 | 6.09 | 3.03 | 3.47 | 3.24 | 2.87 | 🟡 |
| RADIO - Fincas | 3.58 | 1.21 | 5.22 | 2.46 | 3.67 | 4.08 | 🟢 |
| Motorizados - API | 8.33 | 12.38 | 8.08 | 13.89 | 10.91 | 22.22 | 🟢 |

🔑 **Un conjunto con conv/mil alto y uso de presupuesto bajo está perdiendo la subasta contra sus propios hermanos** (0-AB: *Meta no reparte entre anuncios, elige*). Eso es canibalización, y se arregla diferenciando la segmentación.

---

## 📅 Los últimos días cerrados

| día | gasto | conv | $/conv | CPM | conv/mil | utilidad |
|---|---|---|---|---|---|---|
| 2026-12-16 | $734,505 | 599 | $1,226 | $3,855 | 3.14 | $227,042 |
| 2026-12-17 | $689,481 | 605 | $1,140 | $3,855 | 3.38 | $281,698 |
| 2026-12-18 | $596,216 | 493 | $1,209 | $4,469 | 3.70 | $195,174 |
| 2026-12-19 | $521,903 | 449 | $1,162 | $3,849 | 3.31 | $198,856 |
| 2026-12-20 | $625,773 | 596 | $1,050 | $3,483 | 3.32 | $330,958 |
| 2026-12-21 | $752,568 | 666 | $1,130 | $3,794 | 3.36 | $316,531 |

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
