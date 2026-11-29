# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-11-29 12:47 Bogota.** Ventana **2026-11-22 a 2026-11-28** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $746,414 | 1380 | 80 | **$9,330** | $541 | 5.80% | $9,595,000 |
| **Q58** | $800,460 | 1183 | 55 | **$14,554** | $677 | 4.65% | $8,314,000 |
| **RADIO** | $994,244 | 639 | 54 | **$18,412** | $1,556 | 8.45% | $8,466,000 |
| **IMPERMEABLE** | $855,820 | 1070 | 58 | **$14,756** | $800 | 5.42% | $5,118,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$3,396,938** (100.0%) |
| gasto de anuncios sin pedidos en la ventana | $769 |
| anuncios clasificados por la forma de sus pedidos | 33 |
| anuncios con pedidos de MAS de un producto | 11 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| [EXP] Costa Caribe · V10 Intercomunicadores | $769 | 0 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250027970510390` -> {'Q58': 58, 'IMPERMEABLE': 1}
- `120249619832930390` -> {'V10': 176, 'Q58': 6}
- `120249619720720390` -> {'V10': 154, 'Q58': 1}
- `120250016232010390` -> {'RADIO': 102, 'Q58': 1}
- `120249499375070390` -> {'IMPERMEABLE': 249, 'V10': 1}
- `120249894780920390` -> {'V10': 2, 'Q58': 91}
- `120249894780890390` -> {'Q58': 112, 'V10': 3}
- `120249499411810390` -> {'IMPERMEABLE': 146, 'V10': 1}
- `120250016231990390` -> {'RADIO': 30, 'Q58': 1}
- `120249619616140390` -> {'V10': 228, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-22 | $132,707 | 12 | $11,059 | $134,506 | 7 | $19,215 | $173,775 | 8 | $21,722 | $155,712 | 13 | $11,978 |
| 2026-11-23 | $122,332 | 11 | $11,121 | $136,682 | 9 | $15,187 | $168,046 | 10 | $16,805 | $142,701 | 12 | $11,892 |
| 2026-11-24 | $104,681 | 8 | $13,085 | $115,618 | 10 | $11,562 | $128,152 | 3 | $42,717 | $110,746 | 6 | $18,458 |
| 2026-11-25 | $68,097 | 10 | $6,810 | $73,945 | 3 | $24,648 | $101,897 | 8 | $12,737 | $89,977 | 5 | $17,995 |
| 2026-11-26 | $109,819 | 17 | $6,460 | $121,304 | 11 | $11,028 | $146,772 | 11 | $13,343 | $119,344 | 8 | $14,918 |
| 2026-11-27 | $102,200 | 14 | $7,300 | $114,180 | 5 | $22,836 | $140,513 | 4 | $35,128 | $124,160 | 6 | $20,693 |
| 2026-11-28 | $106,578 | 8 | $13,322 | $104,225 | 10 | $10,422 | $135,089 | 10 | $13,509 | $113,180 | 8 | $14,148 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,191 | **$28,003** | $9,330 | 🟢 3.0x | $1,493,809 |
| **Q58** | $40,934 | **$30,892** | $14,554 | 🟡 2.1x | $898,625 |
| **RADIO** | $55,317 | **$41,996** | $18,412 | 🟡 2.3x | $1,273,549 |
| **IMPERMEABLE** | $25,249 | **$18,784** | $14,756 | 🔴 1.3x | $233,637 |

**Utilidad de la ventana: $3,899,619** ($557,088/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-11-22 a 2026-11-25 · mitad 2: 2026-11-26 a 2026-11-28. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $243,585 | 299 | 14 | **$17,399** | 4.7% | $17,574 | 🔴 99% | $15,986 → $19,942 | 4.7% → 4.6% | $757 → $915 |
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $167,652 | 258 | 15 | **$11,177** | 5.8% | $19,431 | 🟡 58% | $12,130 → $10,088 | 4.8% → 7.6% | $585 → $768 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $166,248 | 167 | 7 | **$23,750** | 4.2% | $18,270 | 🔴 130% | $47,801 → $14,129 | 2.1% → 6.8% | $1,017 → $968 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $139,627 | 185 | 12 | **$11,636** | 6.5% | $19,633 | 🟡 59% | $8,223 → $28,698 | 8.2% → 3.2% | $674 → $911 |
| IMPERMEABLE | TEST Creativos - API · _Prueba social +50 clientes - Copia_ | $138,708 | 161 | 4 | **$34,677** | 2.5% | $20,131 | 🔴 172% | $26,798 → $58,314 | 3.1% → 1.5% | $837 → $897 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $213,655 | 216 | 16 | **$13,353** | 7.4% | $32,148 | 🟢 42% | $12,006 → $15,600 | 7.5% → 7.2% | $903 → $1,128 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $209,597 | 597 | 11 | **$19,054** | 1.8% | $30,569 | 🟡 62% | $17,501 → $21,772 | 2.0% → 1.6% | $358 → $342 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $202,323 | 228 | 13 | **$15,563** | 5.7% | $30,881 | 🟡 50% | $16,372 → $14,620 | 5.8% → 5.6% | $947 → $820 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $174,885 | 142 | 10 | **$17,488** | 7.0% | $31,051 | 🟡 56% | $25,895 → $11,884 | 4.2% → 12.8% | $1,090 → $1,517 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $342,240 | 251 | 24 | **$14,260** | 9.6% | $42,739 | 🟢 33% | $13,061 → $16,259 | 9.9% → 9.0% | $1,297 → $1,463 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $335,041 | 200 | 16 | **$20,940** | 8.0% | $41,389 | 🟡 51% | $38,653 → $12,889 | 4.2% → 13.4% | $1,638 → $1,729 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $174,396 | 75 | 6 | **$29,066** | 8.0% | $22,685 | 🔴 128% | $50,418 → $18,390 | 5.1% → 11.1% | $2,586 → $2,043 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $142,567 | 113 | 4 | **$35,642** | 3.5% | $62,691 | 🟡 57% | $27,287 → $60,706 | 4.4% → 2.2% | $1,204 → $1,349 |
| V10 | Motorizados - INTER · _LA RUTA_ | $214,176 | 354 | 19 | **$11,272** | 5.4% | $27,312 | 🟢 41% | $10,239 → $13,044 | 5.6% → 5.0% | $577 → $648 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $212,570 | 272 | 18 | **$11,809** | 6.6% | $27,974 | 🟢 42% | $12,052 → $11,507 | 6.6% → 6.6% | $798 → $761 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $177,701 | 425 | 16 | **$11,106** | 3.8% | $27,854 | 🟢 40% | $16,896 → $7,633 | 2.4% → 5.8% | $399 → $446 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $140,721 | 327 | 13 | **$10,825** | 4.0% | $27,775 | 🟢 39% | $13,761 → $8,308 | 3.1% → 5.1% | $432 → $428 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $1,246 | 2 | 1 | **$1,246** | 50.0% | $27,317 | 🟢 5% | sin pedidos → $756 | — → 50.0% | — → $378 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $425 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $344 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 11-22 | 11-23 | 11-24 | 11-25 | 11-26 | 11-27 | 11-28 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios - API | $919 · 3 · $15,010 | $604 · 5 · $8,094 | $829 · 1 · $31,487 | $747 · 0 · — | $1,031 · 2 · $15,974 | $749 · 1 · $35,219 | $1,050 · 2 · $16,273 |
| IMPERMEABLE · Domiciliarios VIDEO - API | $400 · 4 · $7,601 | $730 · 3 · $9,251 | $773 · 0 · — | $719 · 1 · $17,247 | $858 · 4 · $5,791 | $623 · 2 · $12,155 | $890 · 1 · $23,143 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $843 · 1 · $28,666 | $830 · 0 · — | $1,667 · 0 · — | $1,246 · 1 · $18,694 | $1,332 · 1 · $23,975 | $867 · 1 · $25,145 | $828 · 3 · $7,175 |
| IMPERMEABLE · Motorizados - API | $647 · 3 · $8,622 | $556 · 2 · $11,666 | $946 · 4 · $4,495 | $717 · 1 · $15,055 | $987 · 0 · — | $740 · 2 · $9,995 | $1,097 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $780 · 1 · $25,748 | $647 · 1 · $24,575 | $1,383 · 0 · — | $1,008 · 1 · $12,094 | $768 · 0 · — | $780 · 0 · — | $1,443 · 1 · $17,319 |
| Q58 · Domiciliarios VIDEO Q58 - | $1,017 · 1 · $33,569 | $759 · 5 · $7,286 | $937 · 4 · $7,496 | $1,004 · 0 · — | $968 · 3 · $10,329 | $1,195 · 2 · $15,534 | $1,262 · 1 · $31,545 |
| Q58 · Domiciliarios - Expancion - Q58 | $346 · 2 · $19,717 | $319 · 1 · $32,257 | $476 · 1 · $32,373 | $313 · 3 · $6,148 | $346 · 1 · $34,263 | $322 · 1 · $28,005 | $360 · 2 · $12,411 |
| Q58 · Motorizados - Q58 | $1,124 · 3 · $10,117 | $938 · 1 · $36,576 | $972 · 3 · $9,073 | $758 · 0 · — | $799 · 2 · $15,174 | $833 · 2 · $15,406 | $830 · 2 · $13,278 |
| Q58 · Domiciliarios Q58 - | $1,005 · 1 · $31,151 | $982 · 1 · $31,420 | $1,240 · 2 · $13,020 | $1,361 · 0 · — | $1,607 · 3 · $8,569 | $1,279 · 0 · — | $1,775 · 3 · $7,101 |
| RADIO · RADIO - Seguridad / Negocios | $1,314 · 5 · $12,091 | $1,159 · 5 · $11,355 | $2,019 · 2 · $21,202 | $1,037 · 3 · $12,093 | $1,484 · 4 · $12,242 | $1,550 · 0 · — | $1,370 · 5 · $9,861 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,461 · 1 · $61,352 | $1,586 · 2 · $27,759 | $2,602 · 0 · — | $1,390 · 2 · $17,380 | $1,948 · 4 · $12,172 | $1,698 · 3 · $16,417 | $1,566 · 4 · $10,959 |
| RADIO · RADIO - Moteros | $2,147 · 0 · — | $4,331 · 1 · $30,320 | $1,886 · 1 · $26,409 | $3,239 · 0 · — | $1,787 · 2 · $13,405 | $2,398 · 1 · $23,978 | $2,070 · 1 · $22,773 |
| RADIO · RADIO - Fincas | $1,266 · 1 · $24,057 | $1,413 · 1 · $25,435 | $1,475 · 0 · — | $772 · 1 · $14,665 | $1,487 · 1 · $22,304 | $1,748 · 0 · — | $1,009 · 0 · — |
| V10 · Motorizados - INTER | $582 · 4 · $9,608 | $627 · 1 · $34,479 | $544 · 1 · $30,451 | $542 · 6 · $3,251 | $768 · 2 · $16,517 | $660 · 2 · $13,200 | $550 · 3 · $10,624 |
| V10 · Domiciliarios - Expancion - INTER | $712 · 3 · $12,110 | $668 · 5 · $7,212 | $1,413 · 0 · — | $764 · 2 · $9,935 | $692 · 2 · $15,912 | $1,013 · 4 · $7,849 | $655 · 2 · $14,417 |
| V10 · Domiciliarios INTER - API | $365 · 1 · $31,374 | $414 · 1 · $28,956 | $392 · 2 · $12,348 | $467 · 2 · $8,174 | $372 · 6 · $4,212 | $465 · 3 · $8,521 | $531 · 1 · $25,489 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $421 · 2 · $13,254 | $410 · 2 · $11,266 | $424 · 2 · $10,603 | $536 · 0 · — | $461 · 4 · $4,843 | $403 · 3 · $6,185 | $421 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $316 · 0 · — | sin conv · 0 · — | $155 · 1 · $155 |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |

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
