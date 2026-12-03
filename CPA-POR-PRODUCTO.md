# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-03 06:30 Bogota.** Ventana **2026-11-26 a 2026-12-02** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $906,609 | 1625 | 106 | **$8,553** | $558 | 6.52% | $12,857,000 |
| **Q58** | $863,336 | 1362 | 79 | **$10,928** | $634 | 5.80% | $12,155,900 |
| **RADIO** | $1,070,163 | 690 | 67 | **$15,973** | $1,551 | 9.71% | $10,503,000 |
| **IMPERMEABLE** | $747,664 | 943 | 60 | **$12,461** | $793 | 6.36% | $5,625,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$3,587,772** (99.0%) |
| gasto de anuncios sin pedidos en la ventana | $34,476 |
| anuncios clasificados por la forma de sus pedidos | 39 |
| anuncios con pedidos de MAS de un producto | 12 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Purchase · Impermeables | $21,322 | 6 |
| CAPI Purchase · Radios Baofeng BF-777S | $6,059 | 2 |
| TEST Creativos - API | $2,469 | 4 |
| CAPI Purchase · Q58 MAX | $1,988 | 1 |
| CAPI Nativo · V10 2X | $1,084 | 1 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $914 | 0 |
| CAPI Nativo · Q58 MAX | $310 | 0 |
| CAPI Nativo · Radios Baofeng BF-777S | $229 | 0 |
| CAPI Nativo · Impermeables | $101 | 0 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250016232010390` -> {'RADIO': 118, 'Q58': 4}
- `120250027970510390` -> {'Q58': 65, 'IMPERMEABLE': 1}
- `120249619832930390` -> {'V10': 196, 'Q58': 6}
- `120249894780920390` -> {'Q58': 108, 'V10': 2}
- `120250532378390390` -> {'RADIO': 31, 'Q58': 1}
- `120249894780890390` -> {'Q58': 127, 'V10': 3}
- `120250016231990390` -> {'RADIO': 38, 'Q58': 1}
- `120249619720720390` -> {'V10': 159, 'Q58': 1}
- `120249499375070390` -> {'IMPERMEABLE': 263, 'V10': 1}
- `120249499411810390` -> {'IMPERMEABLE': 150, 'V10': 1}
- `120249619616140390` -> {'V10': 228, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-26 | $109,819 | 17 | $6,460 | $121,304 | 10 | $12,130 | $146,772 | 11 | $13,343 | $119,344 | 8 | $14,918 |
| 2026-11-27 | $102,200 | 13 | $7,862 | $114,180 | 5 | $22,836 | $140,513 | 4 | $35,128 | $124,160 | 6 | $20,693 |
| 2026-11-28 | $106,578 | 8 | $13,322 | $104,225 | 10 | $10,422 | $135,089 | 10 | $13,509 | $113,180 | 8 | $14,148 |
| 2026-11-29 | $163,400 | 18 | $9,078 | $136,750 | 6 | $22,792 | $180,997 | 6 | $30,166 | $110,944 | 4 | $27,736 |
| 2026-11-30 | $148,168 | 18 | $8,232 | $129,076 | 20 | $6,454 | $159,342 | 10 | $15,934 | $100,575 | 11 | $9,143 |
| 2026-12-01 | $126,634 | 15 | $8,442 | $118,516 | 15 | $7,901 | $145,153 | 12 | $12,096 | $84,927 | 15 | $5,662 |
| 2026-12-02 | $149,810 | 17 | $8,812 | $139,285 | 13 | $10,714 | $162,297 | 14 | $11,593 | $94,534 | 8 | $11,817 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $36,901 | **$27,778** | $8,553 | 🟢 3.2x | $2,037,904 |
| **Q58** | $41,151 | **$31,059** | $10,928 | 🟡 2.8x | $1,590,363 |
| **RADIO** | $56,517 | **$42,922** | $15,973 | 🟡 2.7x | $1,805,618 |
| **IMPERMEABLE** | $25,938 | **$19,315** | $12,461 | 🟡 1.6x | $411,231 |

**Utilidad de la ventana: $5,845,117** ($835,017/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-11-26 a 2026-11-29 · mitad 2: 2026-11-30 a 2026-12-02. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $197,737 | 250 | 20 | **$9,887** | 8.0% | $17,997 | 🟡 55% | $21,224 → $5,028 | 4.2% → 13.1% | $891 → $658 |
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $176,729 | 248 | 14 | **$12,624** | 5.6% | $19,643 | 🟡 64% | $12,485 → $12,808 | 6.3% → 5.0% | $786 → $635 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $145,012 | 174 | 6 | **$24,169** | 3.4% | $20,638 | 🔴 117% | $27,606 → $20,731 | 3.2% → 3.8% | $872 → $787 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $124,847 | 148 | 12 | **$10,404** | 8.1% | $20,617 | 🟡 50% | $14,355 → $6,453 | 6.2% → 11.5% | $897 → $745 |
| IMPERMEABLE | TEST Creativos - API · _Prueba social +50 clientes - Copia_ | $102,497 | 121 | 1 | **$102,497** | 0.8% | $17,281 | 🔴 593% | $71,456 → sin pedidos | 1.1% → 0.0% | $821 → $913 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $842 | 2 | 0 | **sin pedidos** | 0.0% | $19,315 | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $421 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $255,211 | 284 | 21 | **$12,153** | 7.4% | $32,213 | 🟢 38% | $23,174 → $7,744 | 4.6% → 9.7% | $1,070 → $754 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $222,491 | 661 | 12 | **$18,541** | 1.8% | $30,612 | 🟡 61% | $24,983 → $13,940 | 1.5% → 2.2% | $368 → $303 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $216,248 | 265 | 25 | **$8,650** | 9.4% | $30,843 | 🟢 28% | $13,607 → $5,862 | 6.6% → 12.5% | $894 → $733 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $137,956 | 117 | 9 | **$15,328** | 7.7% | $30,780 | 🟢 50% | $12,862 → $23,960 | 9.7% → 4.4% | $1,251 → $1,065 |
| Q58 | CAPI Purchase · Q58 MAX · _CAPI · Q58 ACOMPAÑANTE_ | $25,385 | 26 | 1 | **$25,385** | 3.8% | $30,405 | 🔴 83% | — → $25,385 | — → 3.8% | — → $976 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $6,045 | 9 | 1 | **$6,045** | 11.1% | $30,901 | 🟢 20% | — → $6,045 | — → 11.1% | — → $672 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $399,800 | 294 | 29 | **$13,786** | 9.9% | $40,464 | 🟢 34% | $16,888 → $11,266 | 8.7% → 11.0% | $1,473 → $1,243 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $345,775 | 188 | 26 | **$13,299** | 13.8% | $42,973 | 🟢 31% | $15,488 → $11,110 | 12.3% → 15.9% | $1,899 → $1,761 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $167,869 | 134 | 9 | **$18,652** | 6.7% | $52,375 | 🟢 36% | $46,726 → $10,631 | 2.6% → 12.3% | $1,214 → $1,306 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $126,257 | 71 | 6 | **$21,043** | 8.5% | $29,587 | 🟡 71% | $22,260 → $18,609 | 8.5% → 8.3% | $1,894 → $1,551 |
| RADIO | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · COMBO X4 SEGURIDAD ($169k)_ | $30,462 | 3 | 1 | **$30,462** | 33.3% | $47,706 | 🟡 64% | — → $30,462 | — → 33.3% | — → $10,154 |
| V10 | Motorizados - INTER · _LA RUTA_ | $251,494 | 393 | 23 | **$10,935** | 5.9% | $27,762 | 🟢 39% | $19,444 → $7,212 | 3.6% → 8.1% | $694 → $586 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $250,246 | 333 | 34 | **$7,360** | 10.2% | $27,714 | 🟢 27% | $8,252 → $6,468 | 8.9% → 11.9% | $738 → $769 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $209,443 | 519 | 18 | **$11,636** | 3.5% | $27,769 | 🟢 42% | $8,906 → $18,732 | 4.9% → 2.0% | $439 → $367 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $163,270 | 359 | 15 | **$10,885** | 4.2% | $27,759 | 🟢 39% | $8,066 → $18,637 | 5.6% → 2.5% | $448 → $463 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 COMBO DOS_ | $21,139 | 15 | 1 | **$21,139** | 6.7% | $27,317 | 🔴 77% | — → $21,139 | — → 6.7% | — → $1,409 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 CANSADO DE GRITAR_ | $8,683 | 4 | 1 | **$8,683** | 25.0% | $28,700 | 🟢 30% | — → $8,683 | — → 25.0% | — → $2,171 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,334 | 2 | 1 | **$2,334** | 50.0% | $27,317 | 🟢 9% | $1,096 → sin pedidos | 50.0% → — | $548 → — |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER VIDEO_ | $20,174 | 4 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $5,044 |
| SIN PEDIDOS | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · MEGACOMBO X6 FINCAS ($229k)_ | $6,059 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $3,030 |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $2,469 | 4 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $617 |
| SIN PEDIDOS | CAPI Purchase · Q58 MAX · _CAPI · Q58 SON DOS_ | $1,988 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $1,988 |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER FONDO AZUL_ | $1,148 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $574 |
| SIN PEDIDOS | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $923 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $923 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $554 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $360 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $310 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $221 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $161 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $101 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $8 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 11-26 | 11-27 | 11-28 | 11-29 | 11-30 | 12-01 | 12-02 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios - API | $1,031 · 2 · $15,974 | $749 · 1 · $35,219 | $1,050 · 2 · $16,273 | $813 · 1 · $27,632 | $723 · 5 · $4,916 | $565 · 7 · $3,149 | $699 · 2 · $11,884 |
| IMPERMEABLE · Domiciliarios VIDEO - API | $858 · 4 · $5,791 | $623 · 2 · $12,155 | $890 · 1 · $23,143 | $836 · 1 · $29,262 | $779 · 0 · — | $608 · 2 · $11,249 | $553 · 4 · $6,768 |
| IMPERMEABLE · Motorizados - API | $987 · 0 · — | $740 · 2 · $9,995 | $1,097 · 0 · — | $794 · 1 · $25,423 | $818 · 2 · $11,458 | $796 · 1 · $18,307 | $749 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $1,332 · 1 · $23,975 | $867 · 1 · $25,145 | $828 · 3 · $7,175 | $673 · 1 · $15,485 | $768 · 4 · $3,458 | $652 · 1 · $11,727 | $822 · 1 · $13,157 |
| IMPERMEABLE · TEST Creativos - API | $768 · 0 · — | $780 · 0 · — | $1,443 · 1 · $17,319 | $597 · 0 · — | $1,197 · 0 · — | $796 · 0 · — | $793 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | — | — | — | — | — | $421 · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $968 · 3 · $10,329 | $1,195 · 2 · $15,534 | $1,262 · 1 · $31,545 | $967 · 0 · — | $779 · 7 · $6,236 | $702 · 3 · $12,632 | $787 · 5 · $6,924 |
| Q58 · Domiciliarios - Expancion - Q58 | $346 · 1 · $34,263 | $322 · 1 · $28,005 | $360 · 2 · $12,411 | $450 · 1 · $37,823 | $350 · 2 · $16,814 | $336 · 2 · $14,630 | $250 · 3 · $11,563 |
| Q58 · Motorizados - Q58 | $799 · 2 · $15,174 | $833 · 2 · $15,406 | $830 · 2 · $13,278 | $1,158 · 3 · $11,582 | $943 · 8 · $4,244 | $570 · 6 · $4,464 | $734 · 2 · $16,524 |
| Q58 · Domiciliarios Q58 - | $1,607 · 3 · $8,569 | $1,279 · 0 · — | $1,775 · 3 · $7,101 | $749 · 1 · $18,733 | $1,274 · 0 · — | $864 · 1 · $15,547 | $1,118 · 1 · $14,530 |
| Q58 · CAPI Purchase · Q58 MAX | — | — | — | — | — | $1,505 · 0 · — | $818 · 1 · $16,355 |
| Q58 · CAPI Nativo · Q58 MAX | — | — | — | — | — | — | $672 · 1 · $6,045 |
| RADIO · RADIO - Seguridad / Negocios | $1,484 · 4 · $12,242 | $1,550 · 0 · — | $1,370 · 5 · $9,861 | $1,494 · 4 · $18,302 | $1,279 · 6 · $10,662 | $1,041 · 6 · $10,414 | $1,537 · 4 · $13,451 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,948 · 4 · $12,172 | $1,698 · 3 · $16,417 | $1,566 · 4 · $10,959 | $2,482 · 2 · $29,782 | $1,856 · 2 · $26,912 | $1,484 · 7 · $6,573 | $2,027 · 4 · $11,151 |
| RADIO · RADIO - Fincas | $1,487 · 1 · $22,304 | $1,748 · 0 · — | $1,009 · 0 · — | $1,023 · 1 · $32,746 | $1,247 · 1 · $27,433 | $1,813 · 1 · $23,571 | $1,064 · 5 · $4,683 |
| RADIO · RADIO - Moteros | $1,787 · 2 · $13,405 | $2,398 · 1 · $23,978 | $2,070 · 1 · $22,773 | $1,407 · 0 · — | $1,411 · 1 · $14,113 | $1,185 · 1 · $10,668 | $2,487 · 0 · — |
| RADIO · CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | — | sin conv · 0 · — | $9,346 · 1 · $28,039 |
| V10 · Motorizados - INTER | $768 · 2 · $16,517 | $660 · 1 · $26,401 | $550 · 3 · $10,624 | $815 · 1 · $44,800 | $662 · 5 · $8,345 | $535 · 5 · $7,278 | $565 · 6 · $6,212 |
| V10 · Domiciliarios - Expancion - INTER | $692 · 2 · $15,912 | $1,013 · 4 · $7,849 | $655 · 2 · $14,417 | $699 · 9 · $5,359 | $708 · 9 · $4,640 | $786 · 3 · $10,479 | $835 · 5 · $7,352 |
| V10 · Domiciliarios INTER - API | $372 · 6 · $4,212 | $465 · 3 · $8,521 | $531 · 1 · $25,489 | $424 · 3 · $13,152 | $426 · 2 · $17,686 | $356 · 2 · $13,008 | $326 · 1 · $32,272 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $461 · 4 · $4,843 | $403 · 3 · $6,185 | $421 · 0 · — | $493 · 4 · $7,642 | $531 · 2 · $14,328 | $462 · 1 · $22,168 | $402 · 1 · $23,724 |
| V10 · CAPI Purchase · V10 2X | — | — | — | — | — | sin conv · 0 · — | $1,133 · 1 · $16,989 |
| V10 · CAPI Purchase · V10 2X | — | — | — | — | — | $2,028 · 1 · $6,084 | $2,599 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $316 · 0 · — | sin conv · 0 · — | $155 · 1 · $155 | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | — | — | — | — | $3,392 · 0 · — | $6,696 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | — | sin conv · 0 · — | $1,930 · 0 · — |
| SIN PEDIDOS · TEST Creativos - API | — | — | — | — | — | — | $617 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Q58 MAX | — | — | — | — | — | sin conv · 0 · — | $505 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | — | — | — | — | $451 · 0 · — | $697 · 0 · — |
| SIN PEDIDOS · CAPI Nativo · V10 2X | — | — | — | — | — | — | $923 · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Q58 MAX | — | — | — | — | — | — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | — | — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · V10 2X | — | — | — | — | — | — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Impermeables | — | — | — | — | — | — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | — | — | sin conv · 0 · — |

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
