# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-11-30 17:29 Bogota.** Ventana **2026-11-23 a 2026-11-29** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $777,018 | 1393 | 86 | **$9,035** | $558 | 6.17% | $10,314,000 |
| **Q58** | $802,610 | 1164 | 54 | **$14,863** | $690 | 4.64% | $8,173,000 |
| **RADIO** | $1,000,946 | 635 | 52 | **$19,249** | $1,576 | 8.19% | $8,008,000 |
| **IMPERMEABLE** | $810,880 | 984 | 49 | **$16,549** | $824 | 4.98% | $4,304,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$3,391,454** (100.0%) |
| gasto de anuncios sin pedidos en la ventana | $712 |
| anuncios clasificados por la forma de sus pedidos | 33 |
| anuncios con pedidos de MAS de un producto | 11 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| [EXP] Costa Caribe · V10 Intercomunicadores | $712 | 0 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249499375070390` -> {'IMPERMEABLE': 254, 'V10': 1}
- `120249894780920390` -> {'Q58': 98, 'V10': 2}
- `120249619720720390` -> {'V10': 156, 'Q58': 1}
- `120250027970510390` -> {'Q58': 60, 'IMPERMEABLE': 1}
- `120249619832930390` -> {'V10': 187, 'Q58': 6}
- `120249894780890390` -> {'Q58': 117, 'V10': 3}
- `120249499411810390` -> {'IMPERMEABLE': 149, 'V10': 1}
- `120250016232010390` -> {'RADIO': 107, 'Q58': 2}
- `120250016231990390` -> {'RADIO': 31, 'Q58': 1}
- `120249619616140390` -> {'V10': 228, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 | $122,332 | 11 | $11,121 | $136,682 | 9 | $15,187 | $168,046 | 10 | $16,805 | $142,701 | 12 | $11,892 |
| 2026-11-24 | $104,681 | 8 | $13,085 | $115,618 | 10 | $11,562 | $128,152 | 3 | $42,717 | $110,746 | 6 | $18,458 |
| 2026-11-25 | $68,097 | 10 | $6,810 | $73,945 | 3 | $24,648 | $101,897 | 8 | $12,737 | $89,977 | 5 | $17,995 |
| 2026-11-26 | $109,819 | 17 | $6,460 | $121,304 | 11 | $11,028 | $146,772 | 11 | $13,343 | $119,344 | 8 | $14,918 |
| 2026-11-27 | $102,200 | 14 | $7,300 | $114,180 | 5 | $22,836 | $140,513 | 4 | $35,128 | $124,160 | 6 | $20,693 |
| 2026-11-28 | $106,578 | 8 | $13,322 | $104,225 | 10 | $10,422 | $135,089 | 10 | $13,509 | $113,180 | 8 | $14,148 |
| 2026-11-29 | $163,311 | 18 | $9,073 | $136,656 | 6 | $22,776 | $180,477 | 6 | $30,080 | $110,772 | 4 | $27,693 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,188 | **$28,000** | $9,035 | 🟢 3.1x | $1,630,981 |
| **Q58** | $39,598 | **$29,861** | $14,863 | 🟡 2.0x | $809,886 |
| **RADIO** | $54,233 | **$41,159** | $19,249 | 🟡 2.1x | $1,139,315 |
| **IMPERMEABLE** | $25,113 | **$18,678** | $16,549 | 🔴 1.1x | $104,365 |

**Utilidad de la ventana: $3,684,546** ($526,364/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-11-23 a 2026-11-26 · mitad 2: 2026-11-27 a 2026-11-29. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $226,151 | 284 | 12 | **$18,846** | 4.2% | $17,582 | 🔴 107% | $16,349 → $23,840 | 4.7% → 3.6% | $760 → $851 |
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $166,481 | 217 | 12 | **$13,873** | 5.5% | $17,899 | 🔴 78% | $11,224 → $19,172 | 6.8% → 4.0% | $767 → $767 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $153,061 | 156 | 7 | **$21,866** | 4.5% | $18,341 | 🔴 119% | $45,456 → $12,430 | 2.6% → 6.4% | $1,166 → $797 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $139,085 | 177 | 10 | **$13,908** | 5.6% | $20,819 | 🟡 67% | $10,732 → $21,320 | 6.9% → 3.9% | $744 → $842 |
| IMPERMEABLE | TEST Creativos - API · _Prueba social +50 clientes - Copia_ | $126,102 | 150 | 3 | **$42,034** | 2.0% | $20,916 | 🔴 201% | $38,072 → $49,957 | 2.2% → 1.7% | $837 → $847 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $225,493 | 230 | 15 | **$15,033** | 6.5% | $32,231 | 🟢 47% | $9,790 → $36,006 | 9.1% → 3.1% | $890 → $1,102 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $207,971 | 567 | 10 | **$20,797** | 1.8% | $30,585 | 🟡 68% | $19,556 → $22,659 | 1.8% → 1.7% | $359 → $378 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $206,680 | 231 | 13 | **$15,898** | 5.6% | $30,713 | 🟡 52% | $19,100 → $13,154 | 4.5% → 7.1% | $868 → $930 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $162,466 | 136 | 10 | **$16,247** | 7.4% | $31,002 | 🟡 52% | $16,356 → $16,082 | 7.5% → 7.1% | $1,227 → $1,149 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $354,868 | 254 | 23 | **$15,429** | 9.1% | $39,308 | 🟢 39% | $13,173 → $18,938 | 10.1% → 7.8% | $1,336 → $1,469 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $332,956 | 182 | 17 | **$19,586** | 9.3% | $40,733 | 🟢 48% | $22,575 → $16,928 | 7.9% → 11.1% | $1,788 → $1,881 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $161,868 | 73 | 6 | **$26,978** | 8.2% | $22,685 | 🔴 119% | $24,933 → $31,068 | 9.8% → 6.2% | $2,433 → $1,942 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $151,254 | 126 | 4 | **$37,814** | 3.2% | $53,041 | 🟡 71% | $26,703 → $71,146 | 4.7% → 1.6% | $1,252 → $1,148 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $224,462 | 290 | 24 | **$9,353** | 8.3% | $27,843 | 🟢 34% | $12,890 → $7,230 | 6.2% → 10.4% | $795 → $753 |
| V10 | Motorizados - INTER · _LA RUTA_ | $220,515 | 343 | 16 | **$13,782** | 4.7% | $27,336 | 🟡 50% | $11,747 → $17,174 | 5.3% → 3.9% | $618 → $673 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $185,765 | 432 | 18 | **$10,320** | 4.2% | $27,926 | 🟢 37% | $8,661 → $12,927 | 4.7% → 3.6% | $404 → $462 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $144,752 | 326 | 15 | **$9,650** | 4.6% | $27,792 | 🟢 35% | $9,429 → $9,903 | 4.7% → 4.5% | $444 → $444 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $1,524 | 2 | 1 | **$1,524** | 50.0% | $27,317 | 🟢 6% | sin pedidos → $780 | 0.0% → 100.0% | $744 → $780 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $396 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $316 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 11-23 | 11-24 | 11-25 | 11-26 | 11-27 | 11-28 | 11-29 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios - API | $604 · 5 · $8,094 | $829 · 1 · $31,487 | $747 · 0 · — | $1,031 · 2 · $15,974 | $749 · 1 · $35,219 | $1,050 · 2 · $16,273 | $812 · 1 · $27,595 |
| IMPERMEABLE · Domiciliarios VIDEO - API | $730 · 3 · $9,251 | $773 · 0 · — | $719 · 1 · $17,247 | $858 · 4 · $5,791 | $623 · 2 · $12,155 | $890 · 1 · $23,143 | $835 · 1 · $29,233 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $830 · 0 · — | $1,667 · 0 · — | $1,246 · 1 · $18,694 | $1,332 · 1 · $23,975 | $867 · 1 · $25,145 | $828 · 3 · $7,175 | $673 · 1 · $15,479 |
| IMPERMEABLE · Motorizados - API | $556 · 2 · $11,666 | $946 · 4 · $4,495 | $717 · 1 · $15,055 | $987 · 0 · — | $740 · 2 · $9,995 | $1,097 · 0 · — | $791 · 1 · $25,323 |
| IMPERMEABLE · TEST Creativos - API | $647 · 1 · $24,575 | $1,383 · 0 · — | $1,008 · 1 · $12,094 | $768 · 0 · — | $780 · 0 · — | $1,443 · 1 · $17,319 | $597 · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $759 · 5 · $7,286 | $937 · 4 · $7,496 | $1,004 · 0 · — | $968 · 3 · $10,329 | $1,195 · 2 · $15,534 | $1,262 · 1 · $31,545 | $966 · 0 · — |
| Q58 · Domiciliarios - Expancion - Q58 | $319 · 1 · $32,257 | $476 · 1 · $32,373 | $313 · 3 · $6,148 | $346 · 1 · $34,263 | $322 · 1 · $28,005 | $360 · 2 · $12,411 | $450 · 1 · $37,808 |
| Q58 · Motorizados - Q58 | $938 · 1 · $36,576 | $972 · 3 · $9,073 | $758 · 0 · — | $799 · 2 · $15,174 | $833 · 2 · $15,406 | $830 · 2 · $13,278 | $1,157 · 3 · $11,570 |
| Q58 · Domiciliarios Q58 - | $982 · 1 · $31,420 | $1,240 · 2 · $13,020 | $1,361 · 0 · — | $1,607 · 3 · $8,569 | $1,279 · 0 · — | $1,775 · 3 · $7,101 | $749 · 1 · $18,732 |
| RADIO · RADIO - Seguridad / Negocios | $1,159 · 5 · $11,355 | $2,019 · 2 · $21,202 | $1,037 · 3 · $12,093 | $1,484 · 4 · $12,242 | $1,550 · 0 · — | $1,370 · 5 · $9,861 | $1,491 · 4 · $18,270 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,586 · 2 · $27,759 | $2,602 · 0 · — | $1,390 · 2 · $17,380 | $1,948 · 4 · $12,172 | $1,698 · 3 · $16,417 | $1,566 · 4 · $10,959 | $2,469 · 2 · $29,634 |
| RADIO · RADIO - Moteros | $4,331 · 1 · $30,320 | $1,886 · 1 · $26,409 | $3,239 · 0 · — | $1,787 · 2 · $13,405 | $2,398 · 1 · $23,978 | $2,070 · 1 · $22,773 | $1,399 · 0 · — |
| RADIO · RADIO - Fincas | $1,413 · 1 · $25,435 | $1,475 · 0 · — | $772 · 1 · $14,665 | $1,487 · 1 · $22,304 | $1,748 · 0 · — | $1,009 · 0 · — | $1,023 · 1 · $32,744 |
| V10 · Domiciliarios - Expancion - INTER | $668 · 5 · $7,212 | $1,413 · 0 · — | $764 · 2 · $9,935 | $692 · 2 · $15,912 | $1,013 · 4 · $7,849 | $655 · 2 · $14,417 | $699 · 9 · $5,358 |
| V10 · Motorizados - INTER | $627 · 1 · $34,479 | $544 · 1 · $30,451 | $542 · 6 · $3,251 | $768 · 2 · $16,517 | $660 · 2 · $13,200 | $550 · 3 · $10,624 | $814 · 1 · $44,772 |
| V10 · Domiciliarios INTER - API | $414 · 1 · $28,956 | $392 · 2 · $12,348 | $467 · 2 · $8,174 | $372 · 6 · $4,212 | $465 · 3 · $8,521 | $531 · 1 · $25,489 | $424 · 3 · $13,146 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $410 · 2 · $11,266 | $424 · 2 · $10,603 | $536 · 0 · — | $461 · 4 · $4,843 | $403 · 3 · $6,185 | $421 · 0 · — | $493 · 4 · $7,635 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $316 · 0 · — | sin conv · 0 · — | $155 · 1 · $155 | sin conv · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |

## Con que numeros se calculo

*(Van impresos a proposito: una constante que se queda vieja tiene que verse en el informe, no esconderse en el calculo. Eso fue lo que costo $437.724 cuando el costo del V10 siguio en $35.000 despues de bajar a $32.000.)*

| | valor | de donde sale |
|---|---|---|
| costo impermeable | $33,000/ud | `bot/src/fletes.js` COSTO_PRODUCTO |
| costo V10 | $30,000/ud desde el 2026-10-15 (antes $32,000) | `bot/src/catalogo.js` costoUnitario |
| costo Q58 Max | $43,000/ud desde el 2026-10-15 (antes $45,000) | `bot/src/catalogo.js` costoUnitario |
| costo radios BF-777S | $40,000/caja de 2 · envio gratis, se resta el flete real de 1 paquete | `bot/src/catalogo.js` costoUnitario |
| tasa de devolucion | 22.8% | 386 guias, corte 30-sep (IC 16,8-30,2%) |
| costo de una devolucion | $3,109 | solo la prima — regla 0-AY |

⚠️ La tasa de devolucion es la de la cohorte del **impermeable**. El V10 empezo a vender a fin de septiembre (su tasa propia madura ~22-oct) y el Q58 el 16-oct (~7-nov). Mientras tanto, sus colchones son los numeros menos firmes de este informe.

*Cuenta `act_4330882710457791` · COP · America/Bogota*
