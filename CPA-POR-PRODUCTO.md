# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-02 01:52 Bogota.** Ventana **2026-11-25 a 2026-12-01** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $819,351 | 1461 | 99 | **$8,276** | $561 | 6.78% | $12,013,000 |
| **Q58** | $788,361 | 1203 | 70 | **$11,262** | $655 | 5.82% | $10,804,900 |
| **RADIO** | $1,005,909 | 687 | 61 | **$16,490** | $1,464 | 8.88% | $9,629,000 |
| **IMPERMEABLE** | $742,441 | 911 | 59 | **$12,584** | $815 | 6.48% | $5,466,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$3,356,062** (99.2%) |
| gasto de anuncios sin pedidos en la ventana | $26,739 |
| anuncios clasificados por la forma de sus pedidos | 34 |
| anuncios con pedidos de MAS de un producto | 12 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Purchase · Q58 MAX | $10,268 | 6 |
| CAPI Purchase · Impermeables | $7,104 | 3 |
| CAPI Purchase · Radios Baofeng BF-777S | $4,514 | 0 |
| CAPI Purchase · V10 2X | $4,052 | 0 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $801 | 0 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249894780920390` -> {'Q58': 107, 'V10': 2}
- `120250027970510390` -> {'Q58': 62, 'IMPERMEABLE': 1}
- `120250532378390390` -> {'RADIO': 27, 'Q58': 1}
- `120249619832930390` -> {'V10': 191, 'Q58': 6}
- `120249499375070390` -> {'IMPERMEABLE': 261, 'V10': 1}
- `120249894780890390` -> {'Q58': 122, 'V10': 3}
- `120249499411810390` -> {'IMPERMEABLE': 150, 'V10': 1}
- `120249619720720390` -> {'V10': 158, 'Q58': 1}
- `120250016232010390` -> {'RADIO': 114, 'Q58': 4}
- `120250016231990390` -> {'RADIO': 33, 'Q58': 1}
- `120249619616140390` -> {'V10': 228, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-25 | $68,097 | 10 | $6,810 | $73,945 | 3 | $24,648 | $101,897 | 8 | $12,737 | $89,977 | 5 | $17,995 |
| 2026-11-26 | $109,819 | 17 | $6,460 | $121,304 | 11 | $11,028 | $146,772 | 11 | $13,343 | $119,344 | 8 | $14,918 |
| 2026-11-27 | $102,200 | 13 | $7,862 | $114,180 | 5 | $22,836 | $140,513 | 4 | $35,128 | $124,160 | 6 | $20,693 |
| 2026-11-28 | $106,578 | 8 | $13,322 | $104,225 | 10 | $10,422 | $135,089 | 10 | $13,509 | $113,180 | 8 | $14,148 |
| 2026-11-29 | $163,400 | 18 | $9,078 | $136,750 | 6 | $22,792 | $180,997 | 6 | $30,166 | $110,944 | 4 | $27,736 |
| 2026-11-30 | $148,089 | 18 | $8,227 | $129,045 | 20 | $6,452 | $159,276 | 10 | $15,928 | $100,512 | 11 | $9,137 |
| 2026-12-01 | $121,168 | 15 | $8,078 | $108,912 | 15 | $7,261 | $141,365 | 12 | $11,780 | $84,324 | 17 | $4,960 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $36,868 | **$27,753** | $8,276 | 🟢 3.4x | $1,928,214 |
| **Q58** | $41,159 | **$31,066** | $11,262 | 🟡 2.8x | $1,386,237 |
| **RADIO** | $56,512 | **$42,918** | $16,490 | 🟡 2.6x | $1,612,117 |
| **IMPERMEABLE** | $25,636 | **$19,082** | $12,584 | 🟡 1.5x | $383,394 |

**Utilidad de la ventana: $5,309,962** ($758,566/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-11-25 a 2026-11-28 · mitad 2: 2026-11-29 a 2026-12-01. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $200,749 | 252 | 18 | **$11,153** | 7.1% | $18,048 | 🟡 62% | $25,320 → $5,704 | 3.4% → 12.1% | $873 → $693 |
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $166,686 | 223 | 12 | **$13,890** | 5.4% | $17,795 | 🔴 78% | $10,983 → $19,706 | 6.9% → 3.7% | $757 → $737 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $138,908 | 167 | 7 | **$19,844** | 4.2% | $20,356 | 🔴 97% | $24,150 → $16,614 | 3.6% → 4.8% | $863 → $801 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $130,266 | 147 | 12 | **$10,856** | 8.2% | $20,617 | 🟡 53% | $14,890 → $6,821 | 6.8% → 10.2% | $1,015 → $694 |
| IMPERMEABLE | TEST Creativos - API · _Prueba social +50 clientes - Copia_ | $105,832 | 122 | 2 | **$52,916** | 1.6% | $22,486 | 🔴 235% | $35,204 → sin pedidos | 2.6% → 0.0% | $914 → $787 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $240,467 | 260 | 16 | **$15,029** | 6.2% | $32,605 | 🟢 46% | $18,945 → $12,680 | 5.8% → 6.4% | $1,104 → $808 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $205,959 | 581 | 12 | **$17,163** | 2.1% | $30,529 | 🟡 56% | $15,076 → $20,085 | 2.2% → 1.9% | $336 → $376 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $203,571 | 247 | 23 | **$8,851** | 9.3% | $30,807 | 🟢 29% | $18,030 → $5,611 | 4.5% → 15.0% | $807 → $844 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $138,364 | 115 | 8 | **$17,296** | 7.0% | $30,827 | 🟡 56% | $14,379 → $26,046 | 10.3% → 3.5% | $1,487 → $914 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $381,694 | 294 | 28 | **$13,632** | 9.5% | $39,791 | 🟢 34% | $15,218 → $12,443 | 8.9% → 10.1% | $1,353 → $1,252 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $335,411 | 191 | 24 | **$13,975** | 12.6% | $43,453 | 🟢 32% | $13,580 → $14,443 | 12.1% → 13.1% | $1,650 → $1,891 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $158,944 | 131 | 5 | **$31,789** | 3.8% | $54,127 | 🟡 59% | $37,686 → $27,858 | 3.1% → 4.5% | $1,178 → $1,247 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $129,860 | 71 | 6 | **$21,643** | 8.5% | $29,587 | 🟡 73% | $22,439 → $20,052 | 9.8% → 6.7% | $2,189 → $1,337 |
| V10 | Motorizados - INTER · _LA RUTA_ | $233,281 | 363 | 23 | **$10,143** | 6.3% | $27,772 | 🟢 37% | $9,234 → $11,133 | 6.8% → 5.9% | $626 → $658 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $233,173 | 315 | 31 | **$7,522** | 9.8% | $27,711 | 🟢 27% | $11,192 → $5,774 | 6.8% → 12.5% | $761 → $722 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $193,081 | 455 | 19 | **$10,162** | 4.2% | $27,719 | 🟢 37% | $7,723 → $14,344 | 5.8% → 2.8% | $450 → $403 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $151,782 | 323 | 14 | **$10,842** | 4.3% | $27,790 | 🟢 39% | $10,068 → $11,615 | 4.4% → 4.3% | $443 → $496 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 CANSADO DE GRITAR_ | $5,844 | 3 | 1 | **$5,844** | 33.3% | $28,700 | 🟢 20% | — → $5,844 | — → 33.3% | — → $1,948 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,190 | 2 | 1 | **$2,190** | 50.0% | $27,317 | 🟢 8% | $806 → sin pedidos | 50.0% → — | $403 → — |
| SIN PEDIDOS | CAPI Purchase · Q58 MAX · _CAPI · Q58 ACOMPAÑANTE_ | $8,793 | 6 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $1,466 |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER VIDEO_ | $6,664 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $3,332 |
| SIN PEDIDOS | CAPI Purchase · V10 2X · _CAPI · V10 COMBO DOS_ | $4,052 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · COMBO X4 SEGURIDAD ($169k)_ | $2,391 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · MEGACOMBO X6 FINCAS ($229k)_ | $2,123 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Purchase · Q58 MAX · _CAPI · Q58 SON DOS_ | $1,475 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $484 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER FONDO AZUL_ | $440 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $440 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $317 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 11-25 | 11-26 | 11-27 | 11-28 | 11-29 | 11-30 | 12-01 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios - API | $747 · 0 · — | $1,031 · 2 · $15,974 | $749 · 1 · $35,219 | $1,050 · 2 · $16,273 | $813 · 1 · $27,632 | $723 · 5 · $4,916 | $563 · 7 · $3,134 |
| IMPERMEABLE · Domiciliarios VIDEO - API | $719 · 1 · $17,247 | $858 · 4 · $5,791 | $623 · 2 · $12,155 | $890 · 1 · $23,143 | $836 · 1 · $29,262 | $779 · 0 · — | $603 · 3 · $7,431 |
| IMPERMEABLE · Motorizados - API | $717 · 1 · $15,055 | $987 · 0 · — | $740 · 2 · $9,995 | $1,097 · 0 · — | $794 · 1 · $25,423 | $817 · 2 · $11,432 | $790 · 1 · $18,170 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $1,246 · 1 · $18,694 | $1,332 · 1 · $23,975 | $867 · 1 · $25,145 | $828 · 3 · $7,175 | $673 · 1 · $15,485 | $768 · 4 · $3,458 | $645 · 1 · $11,609 |
| IMPERMEABLE · TEST Creativos - API | $1,008 · 1 · $12,094 | $768 · 0 · — | $780 · 0 · — | $1,443 · 1 · $17,319 | $597 · 0 · — | $1,197 · 0 · — | $793 · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,004 · 0 · — | $968 · 3 · $10,329 | $1,195 · 2 · $15,534 | $1,262 · 1 · $31,545 | $967 · 0 · — | $779 · 7 · $6,236 | $698 · 3 · $12,566 |
| Q58 · Domiciliarios - Expancion - Q58 | $313 · 3 · $6,148 | $346 · 1 · $34,263 | $322 · 1 · $28,005 | $360 · 2 · $12,411 | $450 · 1 · $37,823 | $350 · 2 · $16,805 | $333 · 2 · $14,496 |
| Q58 · Motorizados - Q58 | $758 · 0 · — | $799 · 2 · $15,174 | $833 · 2 · $15,406 | $830 · 2 · $13,278 | $1,158 · 3 · $11,582 | $943 · 8 · $4,244 | $568 · 6 · $4,449 |
| Q58 · Domiciliarios Q58 - | $1,361 · 0 · — | $1,607 · 3 · $8,569 | $1,279 · 0 · — | $1,775 · 3 · $7,101 | $749 · 1 · $18,733 | $1,274 · 0 · — | $863 · 1 · $15,528 |
| RADIO · RADIO - Seguridad / Negocios | $1,037 · 3 · $12,093 | $1,484 · 4 · $12,242 | $1,550 · 0 · — | $1,370 · 5 · $9,861 | $1,494 · 4 · $18,302 | $1,278 · 6 · $10,651 | $1,033 · 6 · $10,328 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,390 · 2 · $17,380 | $1,948 · 4 · $12,172 | $1,698 · 3 · $16,417 | $1,566 · 4 · $10,959 | $2,482 · 2 · $29,782 | $1,856 · 2 · $26,912 | $1,467 · 7 · $6,498 |
| RADIO · RADIO - Fincas | $772 · 1 · $14,665 | $1,487 · 1 · $22,304 | $1,748 · 0 · — | $1,009 · 0 · — | $1,023 · 1 · $32,746 | $1,247 · 1 · $27,433 | $1,800 · 1 · $23,394 |
| RADIO · RADIO - Moteros | $3,239 · 0 · — | $1,787 · 2 · $13,405 | $2,398 · 1 · $23,978 | $2,070 · 1 · $22,773 | $1,407 · 0 · — | $1,411 · 1 · $14,113 | $1,168 · 1 · $10,514 |
| V10 · Motorizados - INTER | $542 · 6 · $3,251 | $768 · 2 · $16,517 | $660 · 1 · $26,401 | $550 · 3 · $10,624 | $815 · 1 · $44,800 | $662 · 5 · $8,342 | $529 · 5 · $7,192 |
| V10 · Domiciliarios - Expancion - INTER | $764 · 2 · $9,935 | $692 · 2 · $15,912 | $1,013 · 4 · $7,849 | $655 · 2 · $14,417 | $699 · 9 · $5,359 | $708 · 9 · $4,640 | $781 · 3 · $10,418 |
| V10 · Domiciliarios INTER - API | $467 · 2 · $8,174 | $372 · 6 · $4,212 | $465 · 3 · $8,521 | $531 · 1 · $25,489 | $424 · 3 · $13,152 | $425 · 2 · $17,656 | $351 · 2 · $12,820 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $536 · 0 · — | $461 · 4 · $4,843 | $403 · 3 · $6,185 | $421 · 0 · — | $493 · 4 · $7,642 | $531 · 2 · $14,328 | $460 · 1 · $22,081 |
| V10 · CAPI Purchase · V10 2X | — | — | — | — | — | — | $1,948 · 1 · $5,844 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $316 · 0 · — | sin conv · 0 · — | $155 · 1 · $155 | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Q58 MAX | — | — | — | — | — | — | $1,466 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | — | — | — | — | — | $3,332 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · V10 2X | — | — | — | — | — | — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | — | — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | — | — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Q58 MAX | — | — | — | — | — | — | sin conv · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | — | — | — | — | — | $440 · 0 · — |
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
