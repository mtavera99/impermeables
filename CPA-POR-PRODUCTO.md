# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-09 19:02 Bogota.** Ventana **2026-12-02 a 2026-12-08** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,179,407 | 1613 | 126 | **$9,360** | $731 | 7.81% | $15,380,900 |
| **Q58** | $1,429,397 | 1906 | 137 | **$10,434** | $750 | 7.19% | $20,814,000 |
| **RADIO** | $1,019,941 | 551 | 57 | **$17,894** | $1,851 | 10.34% | $9,473,000 |
| **IMPERMEABLE** | $881,403 | 1043 | 99 | **$8,903** | $845 | 9.49% | $9,848,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,510,148** (98.6%) |
| gasto de anuncios sin pedidos en la ventana | $62,880 |
| anuncios clasificados por la forma de sus pedidos | 45 |
| anuncios con pedidos de MAS de un producto | 16 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · V10 2X | $21,486 | 5 |
| CAPI Nativo · Radios Baofeng BF-777S | $18,000 | 2 |
| CAPI Purchase · Impermeables | $14,109 | 4 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $4,851 | 6 |
| CAPI Purchase · Radios Baofeng BF-777S | $3,929 | 2 |
| CAPI Purchase · Q58 MAX | $505 | 1 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250532378390390` -> {'RADIO': 38, 'Q58': 3}
- `120249894780890390` -> {'Q58': 170, 'V10': 4}
- `120249619947220390` -> {'V10': 190, 'Q58': 1}
- `120249619720720390` -> {'V10': 177, 'Q58': 1}
- `120250016232010390` -> {'RADIO': 150, 'Q58': 6}
- `120249894780920390` -> {'Q58': 136, 'V10': 2}
- `120249619832930390` -> {'V10': 225, 'Q58': 7}
- `120250532588470390` -> {'V10': 34, 'Q58': 1}
- `120249499411810390` -> {'IMPERMEABLE': 161, 'V10': 1}
- `120249499375070390` -> {'IMPERMEABLE': 279, 'V10': 1}
- `120249894780900390` -> {'Q58': 97, 'V10': 1}
- `120250016231990390` -> {'Q58': 2, 'RADIO': 39}
- `120250027970510390` -> {'Q58': 80, 'IMPERMEABLE': 1}
- `120250722450280390` -> {'Q58': 1, 'RADIO': 1}
- `120249619616140390` -> {'V10': 228, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-02 | $151,605 | 16 | $9,475 | $140,483 | 13 | $10,806 | $164,113 | 13 | $12,624 | $97,872 | 8 | $12,234 |
| 2026-12-03 | $181,867 | 19 | $9,572 | $306,632 | 24 | $12,776 | $177,021 | 7 | $25,289 | $134,714 | 13 | $10,363 |
| 2026-12-04 | $127,044 | 16 | $7,940 | $183,814 | 25 | $7,353 | $122,297 | 6 | $20,383 | $93,865 | 11 | $8,533 |
| 2026-12-05 | $159,510 | 22 | $7,250 | $200,917 | 22 | $9,133 | $135,312 | 11 | $12,301 | $118,266 | 11 | $10,751 |
| 2026-12-06 | $195,615 | 19 | $10,296 | $206,597 | 18 | $11,478 | $157,039 | 1 | $157,039 | $159,509 | 25 | $6,380 |
| 2026-12-07 | $181,164 | 21 | $8,627 | $189,430 | 17 | $11,143 | $149,147 | 9 | $16,572 | $138,295 | 14 | $9,878 |
| 2026-12-08 | $182,602 | 13 | $14,046 | $201,524 | 18 | $11,196 | $115,012 | 10 | $11,501 | $138,882 | 17 | $8,170 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,100 | **$27,933** | $9,360 | 🟡 3.0x | $2,340,099 |
| **Q58** | $40,318 | **$30,417** | $10,434 | 🟡 2.9x | $2,737,729 |
| **RADIO** | $59,355 | **$45,113** | $17,894 | 🟡 2.5x | $1,551,512 |
| **IMPERMEABLE** | $26,735 | **$19,931** | $8,903 | 🟡 2.2x | $1,091,717 |

**Utilidad de la ventana: $7,721,057** ($1,103,008/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-02 a 2026-12-05 · mitad 2: 2026-12-06 a 2026-12-08. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $197,733 | 345 | 27 | **$7,323** | 7.8% | $20,710 | 🟢 35% | $8,541 → $6,193 | 6.8% → 9.0% | $584 → $559 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $181,741 | 249 | 18 | **$10,097** | 7.2% | $18,017 | 🟡 56% | $11,312 → $8,881 | 7.0% → 7.5% | $789 → $666 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $132,574 | 62 | 16 | **$8,286** | 25.8% | $22,053 | 🟢 38% | $6,639 → $9,035 | 20.8% → 28.9% | $1,383 → $2,615 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $118,431 | 171 | 11 | **$10,766** | 6.4% | $20,016 | 🟡 54% | $11,484 → $9,905 | 6.2% → 6.7% | $718 → $660 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $100,539 | 88 | 7 | **$14,363** | 8.0% | $19,107 | 🔴 75% | $19,109 → $10,803 | 6.0% → 10.5% | $1,147 → $1,137 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $95,400 | 108 | 8 | **$11,925** | 7.4% | $17,630 | 🟡 68% | $29,000 → $6,234 | 3.3% → 12.8% | $951 → $796 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $46,249 | 9 | 3 | **$15,416** | 33.3% | $17,717 | 🔴 87% | $1,904 → sin pedidos | 100.0% → 0.0% | $1,904 → $6,756 |
| IMPERMEABLE | TEST Creativos - API · _Prueba social +50 clientes - Copia_ | $8,736 | 11 | 0 | **sin pedidos** | 0.0% | $19,931 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $794 → — |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $475,092 | 665 | 30 | **$15,836** | 4.5% | $30,427 | 🟡 52% | $15,363 → $16,941 | 4.0% → 6.4% | $615 → $1,089 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $263,514 | 243 | 42 | **$6,274** | 17.3% | $30,819 | 🟢 20% | $5,486 → $7,325 | 19.4% → 15.1% | $1,062 → $1,108 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $256,529 | 281 | 26 | **$9,866** | 9.3% | $30,895 | 🟢 32% | $9,114 → $10,892 | 9.1% → 9.4% | $834 → $1,024 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $248,415 | 620 | 18 | **$13,801** | 2.9% | $30,598 | 🟢 45% | $11,109 → $20,799 | 3.2% → 2.3% | $361 → $473 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $109,501 | 71 | 8 | **$13,688** | 11.3% | $30,333 | 🟢 45% | $22,976 → $8,115 | 7.3% → 16.7% | $1,681 → $1,352 |
| Q58 | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $41,739 | 4 | 2 | **$20,870** | 50.0% | $7,885 | 🔴 265% | $2,255 → sin pedidos | 200.0% → 0.0% | $4,510 → $12,410 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $18,188 | 1 | 0 | **sin pedidos** | 0.0% | $30,417 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $11,615 |
| Q58 | CAPI Purchase · Q58 MAX · _CAPI · Q58 ACOMPAÑANTE_ | $16,419 | 21 | 1 | **$16,419** | 4.8% | $30,405 | 🟡 54% | $16,419 → — | 4.8% → — | $782 → — |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $465,143 | 275 | 33 | **$14,095** | 12.0% | $44,784 | 🟢 31% | $15,289 → $12,826 | 10.1% → 15.1% | $1,538 → $1,936 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $288,236 | 127 | 11 | **$26,203** | 8.7% | $41,698 | 🟡 63% | $22,013 → $37,378 | 11.0% → 5.6% | $2,412 → $2,077 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $156,848 | 109 | 7 | **$22,407** | 6.4% | $53,435 | 🟢 42% | $15,170 → $65,827 | 9.4% → 2.2% | $1,422 → $1,463 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $81,652 | 37 | 3 | **$27,217** | 8.1% | $30,405 | 🔴 90% | $21,819 → $38,014 | 8.7% → 7.1% | $1,897 → $2,715 |
| RADIO | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · COMBO X4 SEGURIDAD ($169k)_ | $28,062 | 3 | 1 | **$28,062** | 33.3% | $47,706 | 🟡 59% | $28,062 → — | 33.3% → — | $9,354 → — |
| V10 | Motorizados - INTER · _LA RUTA_ | $318,268 | 439 | 41 | **$7,763** | 9.3% | $28,001 | 🟢 28% | $7,287 → $8,370 | 9.2% → 9.5% | $673 → $793 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $307,504 | 317 | 31 | **$9,919** | 9.8% | $28,450 | 🟢 35% | $9,043 → $11,133 | 10.3% → 9.2% | $930 → $1,019 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $205,869 | 463 | 17 | **$12,110** | 3.7% | $27,823 | 🟢 44% | $10,541 → $14,986 | 4.0% → 3.2% | $422 → $478 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $165,674 | 82 | 14 | **$11,834** | 17.1% | $27,555 | 🟢 43% | $10,724 → $12,666 | 15.4% → 18.6% | $1,650 → $2,356 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $159,370 | 295 | 13 | **$12,259** | 4.4% | $27,704 | 🟢 44% | $9,805 → $17,780 | 5.1% → 3.4% | $499 → $603 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 COMBO DOS_ | $17,040 | 15 | 1 | **$17,040** | 6.7% | $27,317 | 🟡 62% | $17,040 → — | 6.7% → — | $1,136 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $3,080 | 1 | 0 | **sin pedidos** | 0.0% | $27,933 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,626 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 CANSADO DE GRITAR_ | $2,602 | 1 | 0 | **sin pedidos** | 0.0% | $27,933 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $2,602 → — |
| SIN PEDIDOS | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $21,486 | 5 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $3,416 → $4,885 |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $18,000 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $1,322 → — |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER VIDEO_ | $13,412 | 3 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → 0.0% | $6,706 → $0 |
| SIN PEDIDOS | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · MEGACOMBO X6 FINCAS ($229k)_ | $3,929 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $1,964 → — |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $3,425 | 5 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $344 → $2,050 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $1,426 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,050 |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER FONDO AZUL_ | $697 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $697 → — |
| SIN PEDIDOS | CAPI Purchase · Q58 MAX · _CAPI · Q58 SON DOS_ | $505 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $505 → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-02 | 12-03 | 12-04 | 12-05 | 12-06 | 12-07 | 12-08 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $558 · 4 · $6,832 | $499 · 5 · $6,887 | $691 · 4 · $5,356 | $679 · 0 · — | $643 · 8 · $4,258 | $599 · 2 · $14,678 | $439 · 4 · $5,820 |
| IMPERMEABLE · Domiciliarios - API | $704 · 2 · $11,976 | $908 · 4 · $8,857 | $803 · 3 · $6,695 | $721 · 0 · — | $677 · 4 · $7,950 | $876 · 2 · $12,704 | $516 · 3 · $7,575 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $436 · 0 · — | $3,668 · 1 · $3,668 | $1,264 · 2 · $4,425 | $1,415 · 2 · $9,902 | $3,509 · 3 · $10,527 | $2,112 · 3 · $9,153 | $2,521 · 5 · $8,068 |
| IMPERMEABLE · Motorizados - API | $752 · 0 · — | $876 · 0 · — | $513 · 0 · — | $762 · 6 · $2,538 | $582 · 2 · $9,604 | $730 · 2 · $8,754 | $712 · 1 · $12,808 |
| IMPERMEABLE · TEST Creativos - API | $626 · 0 · — | $1,548 · 2 · $10,834 | $845 · 0 · — | $1,282 · 1 · $17,951 | $1,626 · 3 · $6,505 | $983 · 1 · $14,750 | $814 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $832 · 1 · $13,306 | $1,221 · 1 · $19,540 | $1,194 · 0 · — | $668 · 0 · — | $715 · 3 · $5,719 | $1,022 · 2 · $6,129 | $726 · 1 · $7,987 |
| IMPERMEABLE · CAPI Nativo · Impermeables | sin conv · 0 · — | sin conv · 0 · — | $912 · 2 · $912 | $3,066 · 1 · $3,066 | $2,063 · 0 · — | $11,557 · 0 · — | $11,396 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $794 · 0 · — | — | — | — | — | — | — |
| Q58 · CAPI Nativo · Q58 MAX | $683 · 1 · $6,144 | $625 · 9 · $16,454 | $552 · 4 · $19,874 | $659 · 7 · $12,700 | $921 · 4 · $14,503 | $1,168 · 4 · $10,216 | $1,276 · 1 · $53,592 |
| Q58 · Domiciliarios VIDEO Q58 - | $789 · 5 · $6,939 | $1,101 · 8 · $5,090 | $1,065 · 6 · $4,794 | $1,718 · 5 · $5,496 | $1,214 · 5 · $9,229 | $1,360 · 4 · $11,564 | $839 · 9 · $4,384 |
| Q58 · Motorizados - Q58 | $737 · 2 · $16,581 | $906 · 2 · $21,289 | $922 · 5 · $5,533 | $793 · 6 · $5,552 | $1,121 · 5 · $8,069 | $1,614 · 1 · $41,953 | $682 · 5 · $7,504 |
| Q58 · Domiciliarios - Expancion - Q58 | $251 · 3 · $11,639 | $418 · 4 · $12,132 | $395 · 5 · $6,083 | $449 · 1 · $30,561 | $470 · 3 · $13,329 | $575 · 2 · $15,802 | $405 · 0 · — |
| Q58 · Domiciliarios Q58 - | $1,122 · 1 · $14,583 | $2,645 · 0 · — | $1,502 · 2 · $7,508 | $1,725 · 0 · — | $1,514 · 0 · — | $1,353 · 2 · $6,765 | $1,155 · 3 · $3,464 |
| Q58 · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | $1,481 · 0 · — | sin conv · 0 · — | sin conv · 2 · $1,076 | $1,951 · 0 · — | $12,073 · 0 · — | $23,205 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $3,505 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| Q58 · CAPI Purchase · Q58 MAX | $821 · 1 · $16,419 | — | — | — | — | — | — |
| RADIO · RADIO - Seguridad / Negocios | $1,566 · 4 · $13,700 | $1,473 · 4 · $20,625 | $1,801 · 1 · $54,032 | $1,429 · 8 · $8,573 | $2,047 · 2 · $34,795 | $1,844 · 8 · $9,451 | $1,936 · 6 · $10,004 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $2,046 · 4 · $11,252 | $1,885 · 0 · — | $4,173 · 3 · $12,520 | $2,989 · 1 · $38,856 | $2,451 · 0 · — | $2,686 · 2 · $18,802 | $1,331 · 1 · $27,956 |
| RADIO · RADIO - Fincas | $1,075 · 4 · $5,912 | $2,116 · 2 · $13,751 | $2,355 · 0 · — | $934 · 0 · — | $1,690 · 0 · — | $1,502 · 1 · $22,530 | $1,161 · 0 · — |
| RADIO · RADIO - Moteros | $2,519 · 0 · — | $2,468 · 0 · — | $950 · 1 · $9,505 | $3,065 · 1 · $9,195 | $2,306 · 0 · — | $6,704 · 0 · — | $1,795 · 1 · $10,771 |
| RADIO · CAPI Purchase · Radios Baofeng BF-777S | $9,354 · 1 · $28,062 | — | — | — | — | — | — |
| V10 · Motorizados - INTER | $568 · 6 · $6,252 | $633 · 6 · $10,018 | $770 · 8 · $4,619 | $826 · 3 · $11,012 | $918 · 7 · $7,215 | $723 · 8 · $6,148 | $761 · 3 · $16,992 |
| V10 · Domiciliarios - Expancion - INTER | $841 · 4 · $9,250 | $1,005 · 5 · $10,451 | $1,003 · 5 · $6,620 | $879 · 4 · $10,105 | $1,091 · 4 · $11,458 | $1,375 · 6 · $9,857 | $698 · 3 · $13,253 |
| V10 · Domiciliarios INTER - API | $329 · 1 · $32,546 | $405 · 3 · $11,483 | $673 · 0 · — | $457 · 7 · $3,725 | $508 · 1 · $34,560 | $579 · 2 · $13,600 | $386 · 3 · $9,384 |
| V10 · CAPI Nativo · V10 2X | $937 · 0 · — | $2,502 · 2 · $3,753 | $1,583 · 1 · $15,834 | $1,603 · 3 · $13,357 | $1,954 · 4 · $9,283 | $2,386 · 2 · $10,736 | $2,848 · 2 · $21,360 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $403 · 1 · $23,772 | $463 · 1 · $27,327 | $740 · 3 · $5,923 | $554 · 4 · $4,845 | $633 · 2 · $13,620 | $598 · 1 · $23,905 | $571 · 1 · $19,977 |
| V10 · CAPI Purchase · V10 2X | $1,136 · 1 · $17,040 | — | — | — | — | — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $347 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| V10 · CAPI Purchase · V10 2X | $2,602 · 0 · — | — | — | — | — | — | — |
| SIN PEDIDOS · CAPI Nativo · V10 2X | sin conv · 0 · — | $511 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $1,316 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | $439 · 0 · — | sin conv · 0 · — | $1,259 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | $6,706 · 0 · — | — | — | — | — | — | — |
| SIN PEDIDOS · CAPI Purchase · Radios Baofeng BF-777S | $1,964 · 0 · — | — | — | — | — | — | — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | $269 · 0 · — | $319 · 0 · — | $1,511 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | $326 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | $697 · 0 · — | — | — | — | — | — | — |
| SIN PEDIDOS · CAPI Purchase · Q58 MAX | $505 · 0 · — | — | — | — | — | — | — |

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
