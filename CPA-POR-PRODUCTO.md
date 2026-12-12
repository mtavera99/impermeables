# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-11 21:26 Bogota.** Ventana **2026-12-04 a 2026-12-10** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,330,563 | 1569 | 133 | **$10,004** | $848 | 8.48% | $16,154,900 |
| **Q58** | $1,291,787 | 1588 | 137 | **$9,429** | $813 | 8.63% | $20,755,000 |
| **RADIO** | $1,016,100 | 516 | 55 | **$18,475** | $1,969 | 10.66% | $9,111,000 |
| **IMPERMEABLE** | $926,159 | 995 | 94 | **$9,853** | $931 | 9.45% | $9,375,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,564,609** (98.0%) |
| gasto de anuncios sin pedidos en la ventana | $93,197 |
| anuncios clasificados por la forma de sus pedidos | 46 |
| anuncios con pedidos de MAS de un producto | 17 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · Radios Baofeng BF-777S | $50,541 | 10 |
| CAPI Nativo · V10 2X | $36,661 | 13 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,995 | 10 |
| CAPI Purchase · Impermeables | $0 | 1 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249894780920390` -> {'Q58': 148, 'IMPERMEABLE': 1, 'V10': 2}
- `120249619947220390` -> {'V10': 201, 'Q58': 3}
- `120249894780890390` -> {'Q58': 176, 'V10': 4}
- `120249499375070390` -> {'IMPERMEABLE': 287, 'V10': 1}
- `120250722450280390` -> {'RADIO': 5, 'Q58': 1}
- `120250016232010390` -> {'RADIO': 153, 'Q58': 7}
- `120249619720720390` -> {'V10': 181, 'Q58': 1}
- `122134287489394742` -> {'Q58': 1, 'V10': 1}
- `120249619616140390` -> {'V10': 234, 'Q58': 3, 'IMPERMEABLE': 1}
- `120250027970510390` -> {'Q58': 87, 'IMPERMEABLE': 1}
- `120249894780900390` -> {'V10': 2, 'Q58': 98}
- `120250016231990390` -> {'RADIO': 42, 'Q58': 2}
- `120250532378390390` -> {'RADIO': 40, 'Q58': 3}
- `120249619832930390` -> {'V10': 229, 'Q58': 7}
- `120250532588470390` -> {'V10': 34, 'Q58': 1}
- `120249499411810390` -> {'IMPERMEABLE': 161, 'V10': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-04 | $127,187 | 16 | $7,949 | $183,158 | 25 | $7,326 | $122,953 | 6 | $20,492 | $93,865 | 11 | $8,533 |
| 2026-12-05 | $159,510 | 22 | $7,250 | $198,765 | 22 | $9,035 | $137,464 | 11 | $12,497 | $118,266 | 11 | $10,751 |
| 2026-12-06 | $196,292 | 19 | $10,331 | $204,646 | 18 | $11,369 | $158,990 | 1 | $158,990 | $159,509 | 25 | $6,380 |
| 2026-12-07 | $181,490 | 21 | $8,642 | $177,357 | 17 | $10,433 | $161,220 | 9 | $17,913 | $138,295 | 14 | $9,878 |
| 2026-12-08 | $182,722 | 13 | $14,056 | $178,457 | 18 | $9,914 | $138,288 | 10 | $13,829 | $138,947 | 17 | $8,173 |
| 2026-12-09 | $219,461 | 22 | $9,976 | $200,060 | 17 | $11,768 | $184,189 | 8 | $23,024 | $151,096 | 3 | $50,365 |
| 2026-12-10 | $263,901 | 20 | $13,195 | $149,344 | 20 | $7,467 | $112,996 | 10 | $11,300 | $126,181 | 13 | $9,706 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,137 | **$27,961** | $10,004 | 🟡 2.8x | $2,388,285 |
| **Q58** | $40,548 | **$30,594** | $9,429 | 🟢 3.2x | $2,899,599 |
| **RADIO** | $59,134 | **$44,942** | $18,475 | 🟡 2.4x | $1,455,734 |
| **IMPERMEABLE** | $26,537 | **$19,778** | $9,853 | 🟡 2.0x | $932,950 |

**Utilidad de la ventana: $7,676,568** ($1,096,653/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-04 a 2026-12-07 · mitad 2: 2026-12-08 a 2026-12-10. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $205,345 | 87 | 20 | **$10,267** | 23.0% | $21,541 | 🟢 48% | $8,769 → $11,765 | 23.3% → 22.7% | $2,039 → $2,674 |
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $189,514 | 318 | 22 | **$8,614** | 6.9% | $20,066 | 🟢 43% | $8,049 → $9,603 | 8.0% → 5.6% | $648 → $534 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $170,914 | 230 | 14 | **$12,208** | 6.1% | $17,532 | 🟡 70% | $11,071 → $14,256 | 6.8% → 5.1% | $755 → $727 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $109,089 | 161 | 11 | **$9,917** | 6.8% | $20,016 | 🟢 50% | $6,529 → $43,797 | 9.7% → 1.7% | $634 → $755 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $98,232 | 86 | 6 | **$16,372** | 7.0% | $17,677 | 🔴 93% | $13,484 → $30,811 | 8.5% → 3.7% | $1,143 → $1,141 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $82,079 | 100 | 7 | **$11,726** | 7.0% | $17,564 | 🟡 67% | $10,913 → $13,756 | 7.7% → 5.7% | $839 → $786 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $70,986 | 13 | 4 | **$17,746** | 30.8% | $21,561 | 🔴 82% | $7,545 → $48,350 | 42.9% → 16.7% | $3,234 → $8,058 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $376,179 | 456 | 22 | **$17,099** | 4.8% | $30,342 | 🟡 56% | $14,067 → $36,302 | 5.0% → 3.8% | $709 → $1,379 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $282,844 | 252 | 38 | **$7,443** | 15.1% | $30,593 | 🟢 24% | $7,432 → $7,456 | 17.4% → 13.1% | $1,293 → $980 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $270,147 | 289 | 33 | **$8,186** | 11.4% | $31,124 | 🟢 26% | $8,428 → $7,930 | 12.7% → 10.3% | $1,069 → $819 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $234,238 | 526 | 17 | **$13,779** | 3.2% | $30,551 | 🟢 45% | $12,051 → $16,946 | 3.9% → 2.5% | $465 → $422 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $94,874 | 63 | 8 | **$11,859** | 12.7% | $30,333 | 🟢 39% | $15,180 → $8,538 | 10.0% → 17.4% | $1,518 → $1,485 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $33,505 | 2 | 1 | **$33,505** | 50.0% | $30,405 | 🔴 110% | sin pedidos → $22,050 | 0.0% → 100.0% | $11,455 → $22,050 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $461,563 | 269 | 32 | **$14,424** | 11.9% | $45,691 | 🟢 32% | $14,095 → $14,904 | 12.4% → 11.2% | $1,750 → $1,670 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $253,937 | 103 | 12 | **$21,161** | 11.7% | $43,095 | 🟢 49% | $26,766 → $15,557 | 10.9% → 12.5% | $2,920 → $1,945 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $141,554 | 98 | 2 | **$70,777** | 2.0% | $52,655 | 🔴 134% | $89,442 → $52,112 | 1.7% → 2.6% | $1,491 → $1,371 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $81,101 | 35 | 5 | **$16,220** | 14.3% | $27,317 | 🟡 59% | $22,972 → $11,719 | 9.5% → 21.4% | $2,188 → $2,511 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $77,945 | 11 | 5 | **$15,589** | 45.5% | $33,132 | 🟢 47% | $8,416 → $20,371 | 100.0% → 33.3% | $8,416 → $6,790 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $331,632 | 172 | 27 | **$12,283** | 15.7% | $27,788 | 🟢 44% | $11,451 → $12,772 | 15.9% → 15.6% | $1,818 → $1,992 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $318,552 | 347 | 30 | **$10,618** | 8.6% | $28,478 | 🟢 37% | $9,394 → $12,733 | 11.6% → 6.0% | $1,088 → $765 |
| V10 | Motorizados - INTER · _LA RUTA_ | $310,081 | 389 | 35 | **$8,859** | 9.0% | $28,106 | 🟢 32% | $6,526 → $15,601 | 12.3% → 5.1% | $804 → $789 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $207,102 | 392 | 18 | **$11,506** | 4.6% | $27,921 | 🟢 41% | $11,072 → $12,048 | 4.9% → 4.3% | $537 → $518 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $152,073 | 256 | 12 | **$12,673** | 4.7% | $27,980 | 🟢 45% | $8,829 → $31,890 | 7.0% → 1.8% | $622 → $559 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $5,550 | 8 | 1 | **$5,550** | 12.5% | $27,813 | 🟢 20% | — → $5,550 | — → 12.5% | — → $694 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $4,372 | 4 | 0 | **sin pedidos** | 0.0% | $27,961 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $1,649 → $908 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $1,201 | 1 | 0 | **sin pedidos** | 0.0% | $27,961 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $1,146 → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $50,541 | 10 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $10,966 → $4,397 |
| SIN PEDIDOS | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $36,661 | 13 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $4,345 → $2,363 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $5,995 | 10 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $558 → $641 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-04 | 12-05 | 12-06 | 12-07 | 12-08 | 12-09 | 12-10 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · CAPI Nativo · Impermeables | $1,264 · 2 · $4,425 | $1,415 · 2 · $9,902 | $3,509 · 3 · $10,527 | $2,112 · 3 · $9,153 | $2,523 · 5 · $8,074 | $3,479 · 1 · $31,309 | $2,420 · 4 · $11,493 |
| IMPERMEABLE · Domiciliarios VIDEO - API | $691 · 4 · $5,356 | $679 · 0 · — | $643 · 8 · $4,258 | $599 · 2 · $14,678 | $439 · 4 · $5,820 | $708 · 0 · — | $461 · 4 · $5,067 |
| IMPERMEABLE · Domiciliarios - API | $803 · 3 · $6,695 | $721 · 0 · — | $677 · 4 · $7,950 | $876 · 2 · $12,704 | $517 · 3 · $7,576 | $949 · 0 · — | $820 · 2 · $8,612 |
| IMPERMEABLE · Motorizados - API | $513 · 0 · — | $762 · 6 · $2,538 | $582 · 2 · $9,604 | $730 · 2 · $8,754 | $712 · 1 · $12,810 | $716 · 0 · — | $897 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $845 · 0 · — | $1,282 · 1 · $17,951 | $1,626 · 3 · $6,505 | $983 · 1 · $14,750 | $814 · 0 · — | $1,142 · 0 · — | $2,340 · 1 · $7,020 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $1,194 · 0 · — | $668 · 0 · — | $715 · 3 · $5,719 | $1,022 · 2 · $6,129 | $727 · 1 · $7,996 | $742 · 0 · — | $956 · 1 · $7,651 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $912 · 2 · $912 | $3,066 · 1 · $3,066 | $2,063 · 0 · — | $11,557 · 0 · — | $11,406 · 0 · — | $4,574 · 0 · — | $8,194 · 1 · $16,389 |
| Q58 · CAPI Nativo · Q58 MAX | $552 · 4 · $19,874 | $659 · 7 · $12,700 | $921 · 4 · $14,503 | $1,168 · 4 · $10,216 | $1,278 · 1 · $53,674 | $2,232 · 1 · $31,242 | $1,043 · 1 · $23,991 |
| Q58 · Domiciliarios VIDEO Q58 - | $1,065 · 6 · $4,794 | $1,718 · 5 · $5,496 | $1,214 · 5 · $9,229 | $1,360 · 4 · $11,564 | $839 · 9 · $4,384 | $922 · 7 · $7,640 | $1,290 · 2 · $20,634 |
| Q58 · Motorizados - Q58 | $922 · 5 · $5,533 | $793 · 6 · $5,552 | $1,121 · 5 · $8,069 | $1,614 · 1 · $41,953 | $683 · 5 · $7,508 | $993 · 4 · $12,167 | $797 · 7 · $5,810 |
| Q58 · Domiciliarios - Expancion - Q58 | $395 · 5 · $6,083 | $449 · 1 · $30,561 | $470 · 3 · $13,329 | $575 · 2 · $15,802 | $405 · 0 · — | $414 · 3 · $15,466 | $467 · 3 · $7,621 |
| Q58 · Domiciliarios Q58 - | $1,502 · 2 · $7,508 | $1,725 · 0 · — | $1,514 · 0 · — | $1,353 · 2 · $6,765 | $1,155 · 3 · $3,465 | $2,903 · 0 · — | $1,027 · 1 · $9,242 |
| Q58 · CAPI Nativo · Q58 MAX | sin conv · 0 · — | sin conv · 0 · — | $3,505 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 1 · $5,757 | $11,313 · 0 · — |
| RADIO · RADIO - Seguridad / Negocios | $1,801 · 1 · $54,032 | $1,429 · 8 · $8,573 | $2,047 · 2 · $34,795 | $1,844 · 8 · $9,451 | $1,937 · 6 · $10,008 | $1,799 · 5 · $16,551 | $1,306 · 2 · $25,474 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $4,173 · 3 · $12,520 | $2,989 · 1 · $38,856 | $2,451 · 0 · — | $2,686 · 2 · $18,802 | $1,333 · 1 · $27,992 | $2,833 · 4 · $10,622 | $1,905 · 1 · $22,861 |
| RADIO · RADIO - Fincas | $2,355 · 0 · — | $934 · 0 · — | $1,690 · 0 · — | $1,502 · 1 · $22,530 | $1,162 · 0 · — | $2,037 · 0 · — | $950 · 1 · $11,403 |
| RADIO · RADIO - Moteros | $950 · 1 · $9,505 | $3,065 · 1 · $9,195 | $2,306 · 0 · — | $6,704 · 0 · — | $1,796 · 1 · $10,776 | $3,574 · 0 · — | $2,522 · 2 · $5,044 |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | sin conv · 2 · $1,076 | $1,951 · 0 · — | $12,073 · 0 · — | $23,211 · 0 · — | $6,735 · 0 · — | $3,540 · 3 · $5,899 |
| V10 · CAPI Nativo · V10 2X | $1,583 · 1 · $15,834 | $1,603 · 3 · $13,357 | $1,954 · 4 · $9,283 | $2,386 · 2 · $10,736 | $2,850 · 2 · $21,373 | $1,490 · 6 · $5,713 | $1,973 · 9 · $15,566 |
| V10 · Domiciliarios - Expancion - INTER | $1,003 · 5 · $6,620 | $879 · 4 · $10,105 | $1,091 · 4 · $11,458 | $1,375 · 6 · $9,857 | $698 · 3 · $13,254 | $825 · 4 · $15,056 | $756 · 4 · $10,019 |
| V10 · Motorizados - INTER | $770 · 8 · $4,619 | $826 · 3 · $11,012 | $918 · 7 · $7,215 | $723 · 8 · $6,148 | $761 · 3 · $16,999 | $838 · 6 · $9,778 | $750 · 0 · — |
| V10 · Domiciliarios INTER - API | $673 · 0 · — | $457 · 7 · $3,725 | $508 · 1 · $34,560 | $579 · 2 · $13,600 | $386 · 3 · $9,393 | $564 · 3 · $13,151 | $669 · 2 · $14,375 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $740 · 3 · $5,923 | $554 · 4 · $4,845 | $633 · 2 · $13,620 | $598 · 1 · $23,905 | $571 · 1 · $19,977 | $624 · 1 · $25,583 | $479 · 0 · — |
| V10 · Domiciliarios VIDEO INTER - API | — | — | — | — | — | — | $694 · 1 · $5,550 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | $347 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $625 · 0 · — | $457 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | — | sin conv · 0 · — | $326 · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | $1,259 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $7,903 · 0 · — | $3,136 · 0 · — |
| SIN PEDIDOS · CAPI Nativo · V10 2X | sin conv · 0 · — | sin conv · 0 · — | $1,316 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $1,145 · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | $269 · 0 · — | $319 · 0 · — | $1,511 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $747 · 0 · — | $240 · 0 · — |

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
