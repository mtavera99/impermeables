# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-22 11:43 Bogota.** Ventana **2026-12-15 a 2026-12-21** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $2,076,351 | 1900 | 277 | **$7,496** | $1,093 | 14.58% | $33,607,600 |
| **Q58** | $1,183,943 | 1068 | 125 | **$9,472** | $1,109 | 11.70% | $19,281,300 |
| **RADIO** | $839,601 | 516 | 73 | **$11,501** | $1,627 | 14.15% | $11,915,000 |
| **IMPERMEABLE** | $510,639 | 528 | 42 | **$12,158** | $967 | 7.95% | $4,677,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,610,534** (99.0%) |
| gasto de anuncios sin pedidos en la ventana | $45,080 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| TEST Creativos - API | $37,343 | 36 |
| CAPI Nativo · Radios Baofeng BF-777S | $7,737 | 3 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250722484010390` -> {'V10': 151, 'Q58': 4}
- `120249619720720390` -> {'V10': 204, 'Q58': 1}
- `120249894780890390` -> {'Q58': 235, 'V10': 5}
- `120249619616140390` -> {'V10': 311, 'Q58': 5, 'IMPERMEABLE': 1}
- `tiktok:descarte` -> {'IMPERMEABLE': 2, 'V10': 14, 'RADIO': 4, 'Q58': 6}
- `120249619947220390` -> {'V10': 268, 'Q58': 5}
- `120249894780920390` -> {'Q58': 210, 'IMPERMEABLE': 1, 'V10': 2}
- `120249499375070390` -> {'IMPERMEABLE': 299, 'V10': 2}
- `120250722450280390` -> {'RADIO': 15, 'Q58': 1}
- `120249619832930390` -> {'V10': 275, 'Q58': 7}
- `120250016232010390` -> {'RADIO': 212, 'Q58': 7}
- `120250016231990390` -> {'RADIO': 46, 'Q58': 2}
- `120249499411810390` -> {'IMPERMEABLE': 167, 'V10': 1}
- `120250027970510390` -> {'Q58': 94, 'IMPERMEABLE': 2}
- `120249499667390390` -> {'IMPERMEABLE': 264, 'V10': 1}
- `120250532378390390` -> {'RADIO': 48, 'Q58': 3}
- `120249894780900390` -> {'Q58': 112, 'V10': 2}
- `122134287489394742` -> {'Q58': 2, 'V10': 1}
- `120250532588470390` -> {'V10': 37, 'Q58': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 | $274,626 | 36 | $7,628 | $223,859 | 19 | $11,782 | $145,851 | 11 | $13,259 | $71,507 | 6 | $11,918 |
| 2026-12-16 | $359,639 | 46 | $7,818 | $181,275 | 20 | $9,064 | $120,115 | 8 | $15,014 | $62,461 | 5 | $12,492 |
| 2026-12-17 | $320,813 | 50 | $6,416 | $162,802 | 15 | $10,853 | $123,765 | 11 | $11,251 | $69,363 | 4 | $17,341 |
| 2026-12-18 | $259,520 | 35 | $7,415 | $147,397 | 18 | $8,189 | $106,869 | 10 | $10,687 | $81,398 | 6 | $13,566 |
| 2026-12-19 | $227,259 | 29 | $7,837 | $131,261 | 14 | $9,376 | $91,035 | 7 | $13,005 | $72,047 | 8 | $9,006 |
| 2026-12-20 | $264,667 | 34 | $7,784 | $156,213 | 16 | $9,763 | $123,191 | 10 | $12,319 | $81,029 | 8 | $10,129 |
| 2026-12-21 | $369,827 | 47 | $7,869 | $181,136 | 23 | $7,875 | $128,775 | 16 | $8,048 | $72,834 | 5 | $14,567 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,403 | **$28,166** | $7,496 | 🟢 3.8x | $5,725,694 |
| **Q58** | $43,248 | **$32,679** | $9,472 | 🟢 3.5x | $2,900,907 |
| **RADIO** | $54,975 | **$41,732** | $11,501 | 🟢 3.6x | $2,206,812 |
| **IMPERMEABLE** | $29,223 | **$21,852** | $12,158 | 🟡 1.8x | $407,127 |

**Utilidad de la ventana: $11,240,541** ($1,605,792/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-15 a 2026-12-18 · mitad 2: 2026-12-19 a 2026-12-21. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $222,099 | 224 | 13 | **$17,085** | 5.8% | $21,207 | 🔴 81% | $18,141 → $15,852 | 6.1% → 5.5% | $1,114 → $865 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $114,469 | 140 | 9 | **$12,719** | 6.4% | $27,046 | 🟢 47% | $17,336 → $9,025 | 5.0% → 8.3% | $867 → $752 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $63,499 | 57 | 3 | **$21,166** | 5.3% | $23,963 | 🔴 88% | $18,575 → $26,349 | 5.9% → 4.3% | $1,093 → $1,146 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $42,401 | 31 | 6 | **$7,067** | 19.4% | $27,661 | 🟢 26% | sin pedidos → $5,580 | 0.0% → 25.0% | $1,274 → $1,395 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $35,224 | 61 | 6 | **$5,871** | 9.8% | $17,759 | 🟢 33% | $6,791 → $4,950 | 8.6% → 11.5% | $582 → $571 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $27,579 | 15 | 2 | **$13,790** | 13.3% | $17,972 | 🔴 77% | $8,646 → sin pedidos | 18.2% → 0.0% | $1,572 → $2,572 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $5,368 | 0 | 2 | **$2,684** | — | $19,645 | 🟢 14% | $2,330 → sin pedidos | — → — | — → — |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $409,911 | 343 | 35 | **$11,712** | 10.2% | $32,122 | 🟢 36% | $11,593 → $11,870 | 9.8% → 10.8% | $1,137 → $1,281 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $343,335 | 335 | 43 | **$7,985** | 12.8% | $33,036 | 🟢 24% | $10,674 → $6,048 | 9.8% → 16.4% | $1,050 → $995 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $136,846 | 33 | 13 | **$10,527** | 39.4% | $30,886 | 🟢 34% | $7,372 → $21,041 | 52.6% → 21.4% | $3,880 → $4,509 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $123,064 | 120 | 4 | **$30,766** | 3.3% | $30,875 | 🔴 100% | $30,367 → sin pedidos | 3.4% → 0.0% | $1,029 → $798 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $91,695 | 67 | 10 | **$9,170** | 14.9% | $31,019 | 🟢 30% | $5,294 → $44,045 | 23.7% → 3.4% | $1,254 → $1,519 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $79,092 | 170 | 6 | **$13,182** | 3.5% | $27,482 | 🟢 48% | $16,164 → $10,200 | 3.0% → 4.2% | $490 → $431 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $489,508 | 340 | 42 | **$11,655** | 12.4% | $43,125 | 🟢 27% | $11,641 → $11,673 | 13.4% → 11.2% | $1,561 → $1,305 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $129,033 | 81 | 8 | **$16,129** | 9.9% | $33,802 | 🟢 48% | $36,704 → $9,271 | 4.1% → 18.8% | $1,498 → $1,738 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $87,673 | 21 | 5 | **$17,535** | 23.8% | $51,411 | 🟢 34% | $15,950 → $23,874 | 21.1% → 50.0% | $3,358 → $11,937 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $69,728 | 30 | 5 | **$13,946** | 16.7% | $30,405 | 🟢 46% | $13,352 → $14,836 | 18.8% → 14.3% | $2,504 → $2,119 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $63,659 | 44 | 4 | **$15,915** | 9.1% | $69,060 | 🟢 23% | $19,975 → $11,854 | 8.3% → 10.0% | $1,665 → $1,185 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $751,585 | 350 | 85 | **$8,842** | 24.3% | $27,828 | 🟢 32% | $7,100 → $14,504 | 30.2% → 14.8% | $2,147 → $2,149 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $342,097 | 359 | 54 | **$6,335** | 15.0% | $27,999 | 🟢 23% | $6,564 → $6,049 | 14.9% → 15.2% | $980 → $919 |
| V10 | Motorizados - INTER · _LA RUTA_ | $338,518 | 402 | 44 | **$7,694** | 10.9% | $30,664 | 🟢 25% | $8,914 → $6,579 | 10.1% → 11.9% | $900 → $780 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $278,272 | 307 | 37 | **$7,521** | 12.1% | $28,387 | 🟢 26% | $7,111 → $8,122 | 12.3% → 11.7% | $874 → $952 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $229,870 | 385 | 12 | **$19,156** | 3.1% | $27,510 | 🟡 70% | $28,324 → $12,607 | 2.3% → 4.3% | $638 → $541 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $78,041 | 33 | 7 | **$11,149** | 21.2% | $27,903 | 🟢 40% | $9,652 → $13,145 | 25.0% → 17.6% | $2,413 → $2,320 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $28,133 | 34 | 4 | **$7,033** | 11.8% | $27,441 | 🟢 26% | $6,480 → $7,587 | 12.5% → 11.1% | $810 → $843 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $20,335 | 25 | 0 | **sin pedidos** | 0.0% | $28,166 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $1,019 → $623 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $5,942 | 4 | 0 | **sin pedidos** | 0.0% | $28,166 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $1,340 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $3,558 | 1 | 0 | **sin pedidos** | 0.0% | $28,166 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $1,760 → — |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · VIDEO · Desde $82.000 envío incluido_ | $37,343 | 36 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $1,037 → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $7,737 | 3 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $5,048 → $1,344 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $936 · 1 · $29,947 | $943 · 2 · $14,624 | $1,308 · 3 · $10,462 | $1,348 · 1 · $36,405 | $871 · 4 · $7,406 | $840 · 2 · $17,224 | $887 · 0 · — |
| IMPERMEABLE · Domiciliarios - API | $448 · 2 · $8,522 | $1,104 · 0 · — | $1,836 · 0 · — | $1,028 · 2 · $9,248 | $727 · 1 · $16,002 | $852 · 2 · $8,520 | $671 · 2 · $6,040 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $940 · 0 · — | $1,065 · 0 · — | $1,178 · 0 · — | $1,226 · 2 · $4,903 | $2,092 · 0 · — | $931 · 1 · $9,314 | $963 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | sin conv · 0 · — | — | sin conv · 0 · — | $1,272 · 0 · — | $1,397 · 1 · $11,174 | $1,266 · 3 · $3,798 | $1,559 · 2 · $5,456 |
| IMPERMEABLE · Motorizados - API | $587 · 0 · — | $586 · 2 · $2,343 | $669 · 0 · — | $506 · 1 · $5,055 | $756 · 1 · $3,780 | $460 · 1 · $5,986 | $636 · 1 · $5,084 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $1,829 · 1 · $5,488 | $1,129 · 1 · $4,515 | $1,614 · 0 · — | $2,447 · 0 · — | sin conv · 0 · — | $1,424 · 0 · — | $2,524 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | sin conv · 1 · $4,328 | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — | — | — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,314 · 9 · $6,717 | $1,147 · 5 · $11,472 | $1,093 · 1 · $56,828 | $1,022 · 5 · $11,444 | $1,341 · 5 · $10,189 | $1,506 · 4 · $15,436 | $1,089 · 6 · $10,894 |
| Q58 · Motorizados - Q58 | $1,142 · 5 · $9,593 | $1,116 · 2 · $22,312 | $984 · 6 · $8,527 | $988 · 5 · $9,678 | $1,075 · 5 · $8,386 | $1,020 · 9 · $5,781 | $923 · 11 · $5,203 |
| Q58 · CAPI Nativo · Q58 MAX | $6,486 · 1 · $12,973 | $4,595 · 2 · $11,488 | $3,308 · 5 · $3,969 | $2,988 · 2 · $8,963 | $15,626 · 2 · $7,813 | $4,716 · 0 · — | $3,335 · 1 · $33,350 |
| Q58 · CAPI Nativo · Q58 MAX | $1,168 · 2 · $37,972 | $851 · 2 · $16,600 | $911 · 0 · — | $694 · 0 · — | $798 · 0 · — | — | — |
| Q58 · Domiciliarios Q58 - | $1,062 · 2 · $6,374 | $1,357 · 3 · $3,618 | $1,808 · 0 · — | $1,036 · 4 · $2,848 | $1,642 · 1 · $11,493 | $1,343 · 0 · — | $1,677 · 0 · — |
| Q58 · Domiciliarios - Expancion - Q58 | $475 · 1 · $13,771 | $383 · 1 · $12,262 | $542 · 0 · — | $652 · 1 · $11,083 | $461 · 0 · — | $492 · 2 · $5,418 | $361 · 1 · $10,095 |
| RADIO · RADIO - Seguridad / Negocios | $1,609 · 7 · $10,574 | $1,481 · 3 · $21,232 | $1,486 · 8 · $9,471 | $1,690 · 6 · $10,984 | $1,534 · 2 · $28,378 | $1,231 · 7 · $10,907 | $1,242 · 9 · $8,557 |
| RADIO · RADIO - Moteros | $2,461 · 0 · — | $1,344 · 1 · $17,468 | $1,145 · 1 · $20,614 | $1,645 · 0 · — | $1,568 · 2 · $7,842 | $1,765 · 1 · $21,180 | $1,876 · 3 · $6,253 |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $3,608 · 2 · $16,238 | $2,803 · 1 · $19,623 | $3,424 · 1 · $6,849 | $4,852 · 0 · — | sin conv · 0 · — | $5,634 · 1 · $5,634 | $14,228 · 0 · — |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $3,698 · 1 · $11,094 | $3,217 · 0 · — | $2,581 · 0 · — | $1,498 · 2 · $4,492 | $2,282 · 2 · $3,422 | $1,939 · 0 · — | $2,239 · 0 · — |
| RADIO · RADIO - Fincas | $1,103 · 0 · — | $1,935 · 1 · $9,675 | $1,459 · 0 · — | $4,514 · 1 · $9,029 | $860 · 1 · $7,737 | $2,098 · 0 · — | $1,083 · 1 · $7,580 |
| V10 · CAPI Nativo · V10 2X | $2,189 · 13 · $6,229 | $2,146 · 22 · $8,586 | $2,194 · 20 · $6,033 | $2,028 · 10 · $7,098 | $1,587 · 6 · $10,318 | $2,673 · 4 · $15,372 | $2,283 · 10 · $16,668 |
| V10 · Domiciliarios VIDEO INTER - API | $925 · 8 · $6,244 | $1,057 · 7 · $6,494 | $802 · 11 · $4,736 | $1,267 · 4 · $12,350 | $1,131 · 5 · $7,691 | $926 · 9 · $6,170 | $800 · 10 · $5,120 |
| V10 · Motorizados - INTER | $914 · 4 · $12,571 | $791 · 8 · $4,943 | $915 · 4 · $13,270 | $984 · 5 · $8,856 | $928 · 9 · $4,639 | $790 · 8 · $7,012 | $686 · 6 · $8,914 |
| V10 · Domiciliarios - Expancion - INTER | $843 · 5 · $8,431 | $891 · 6 · $6,234 | $819 · 7 · $5,848 | $972 · 4 · $8,987 | $1,260 · 5 · $6,806 | $871 · 6 · $7,262 | $867 · 4 · $11,056 |
| V10 · Domiciliarios INTER - API | $699 · 2 · $17,830 | $676 · 0 · — | $573 · 2 · $19,210 | $624 · 1 · $33,714 | $662 · 1 · $29,771 | $444 · 3 · $9,624 | $559 · 3 · $9,870 |
| V10 · CAPI Nativo · V10 2X | sin conv · 0 · — | $1,638 · 1 · $6,550 | $2,977 · 1 · $8,930 | $1,975 · 2 · $8,886 | $1,568 · 0 · — | $2,513 · 0 · — | $3,818 · 3 · $5,090 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $996 · 0 · — | $607 · 2 · $2,427 | sin conv · 0 · — | sin conv · 0 · — | $758 · 2 · $3,792 | $949 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $826 · 0 · — | — | sin conv · 0 · — | $2,295 · 0 · — | $663 · 0 · — | $489 · 0 · — | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $510 · 0 · — | — | — | $2,172 · 0 · — | sin conv · 0 · — | — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | $984 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · TEST Creativos - API | $794 · 0 · — | $2,282 · 0 · — | $936 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | $2,509 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $863 · 0 · — |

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
