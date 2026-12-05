# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-05 12:56 Bogota.** Ventana **2026-11-28 a 2026-12-04** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,005,224 | 1697 | 110 | **$9,138** | $592 | 6.48% | $13,473,900 |
| **Q58** | $1,115,775 | 1744 | 113 | **$9,874** | $640 | 6.48% | $17,365,900 |
| **RADIO** | $1,083,782 | 682 | 63 | **$17,203** | $1,589 | 9.24% | $10,017,000 |
| **IMPERMEABLE** | $735,978 | 938 | 70 | **$10,514** | $785 | 7.46% | $6,905,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$3,940,759** (99.0%) |
| gasto de anuncios sin pedidos en la ventana | $38,705 |
| anuncios clasificados por la forma de sus pedidos | 44 |
| anuncios con pedidos de MAS de un producto | 14 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Purchase · Impermeables | $21,370 | 6 |
| CAPI Purchase · Radios Baofeng BF-777S | $6,129 | 2 |
| CAPI Nativo · Q58 MAX | $3,570 | 0 |
| CAPI Nativo · V10 2X | $3,043 | 2 |
| CAPI Purchase · Q58 MAX | $1,988 | 1 |
| CAPI Nativo · Radios Baofeng BF-777S | $1,385 | 1 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $1,220 | 1 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250016232010390` -> {'RADIO': 125, 'Q58': 4}
- `120249499411810390` -> {'IMPERMEABLE': 154, 'V10': 1}
- `120249894780890390` -> {'Q58': 144, 'V10': 3}
- `120249894780920390` -> {'Q58': 118, 'V10': 2}
- `120250722450280390` -> {'Q58': 1, 'RADIO': 1}
- `120249619720720390` -> {'V10': 164, 'Q58': 1}
- `120250532588470390` -> {'V10': 26, 'Q58': 1}
- `120250027970510390` -> {'Q58': 74, 'IMPERMEABLE': 1}
- `120250532378390390` -> {'RADIO': 33, 'Q58': 1}
- `120249619832930390` -> {'V10': 204, 'Q58': 7}
- `120249499375070390` -> {'IMPERMEABLE': 270, 'V10': 1}
- `120250016231990390` -> {'RADIO': 39, 'Q58': 1}
- `120249619616140390` -> {'V10': 228, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-28 | $106,578 | 8 | $13,322 | $104,225 | 10 | $10,422 | $135,089 | 10 | $13,509 | $113,180 | 8 | $14,148 |
| 2026-11-29 | $163,400 | 18 | $9,078 | $136,750 | 6 | $22,792 | $180,997 | 6 | $30,166 | $110,944 | 4 | $27,736 |
| 2026-11-30 | $148,168 | 18 | $8,232 | $129,076 | 20 | $6,454 | $159,342 | 10 | $15,934 | $100,575 | 11 | $9,143 |
| 2026-12-01 | $126,659 | 15 | $8,444 | $118,516 | 15 | $7,901 | $145,200 | 11 | $13,200 | $84,942 | 15 | $5,663 |
| 2026-12-02 | $151,605 | 16 | $9,475 | $140,144 | 13 | $10,780 | $164,113 | 13 | $12,624 | $97,872 | 8 | $12,234 |
| 2026-12-03 | $181,867 | 19 | $9,572 | $305,198 | 24 | $12,717 | $177,021 | 7 | $25,289 | $134,714 | 13 | $10,363 |
| 2026-12-04 | $126,947 | 16 | $7,934 | $181,866 | 25 | $7,275 | $122,020 | 6 | $20,337 | $93,751 | 11 | $8,523 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,072 | **$27,910** | $9,138 | 🟢 3.1x | $2,064,926 |
| **Q58** | $40,982 | **$30,929** | $9,874 | 🟢 3.1x | $2,379,210 |
| **RADIO** | $56,745 | **$43,098** | $17,203 | 🟡 2.5x | $1,631,401 |
| **IMPERMEABLE** | $26,892 | **$20,052** | $10,514 | 🟡 1.9x | $667,644 |

**Utilidad de la ventana: $6,743,181** ($963,312/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-11-28 a 2026-12-01 · mitad 2: 2026-12-02 a 2026-12-04. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $186,229 | 236 | 24 | **$7,760** | 10.2% | $18,439 | 🟢 42% | $7,121 → $8,823 | 10.9% → 9.2% | $774 → $810 |
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $185,351 | 282 | 17 | **$10,903** | 6.0% | $21,565 | 🟡 51% | $25,546 → $6,398 | 3.0% → 8.7% | $768 → $558 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $138,959 | 176 | 4 | **$34,740** | 2.3% | $19,714 | 🔴 176% | $21,323 → sin pedidos | 4.0% → 0.0% | $853 → $706 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $108,526 | 128 | 11 | **$9,866** | 8.6% | $20,921 | 🟢 47% | $6,952 → $22,978 | 10.6% → 4.7% | $736 → $1,069 |
| IMPERMEABLE | TEST Creativos - API · _Prueba social +50 clientes - Copia_ | $61,515 | 68 | 1 | **$61,515** | 1.5% | $17,281 | 🔴 356% | $52,779 → sin pedidos | 1.8% → 0.0% | $926 → $794 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $39,374 | 36 | 2 | **$19,687** | 5.6% | $22,733 | 🔴 87% | — → $19,687 | — → 5.6% | — → $1,094 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $13,378 | 10 | 3 | **$4,459** | 30.0% | $23,178 | 🟢 19% | — → $4,459 | — → 30.0% | — → $1,338 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $2,646 | 2 | 2 | **$1,323** | 100.0% | $17,777 | 🟢 7% | — → $1,323 | — → 100.0% | — → $1,323 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $262,692 | 290 | 30 | **$8,756** | 10.3% | $31,795 | 🟢 28% | $14,413 → $5,482 | 6.0% → 17.6% | $871 → $964 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $239,350 | 668 | 19 | **$12,597** | 2.8% | $30,535 | 🟢 41% | $17,934 → $9,485 | 2.1% → 3.6% | $374 → $343 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $233,681 | 390 | 14 | **$16,692** | 3.6% | $30,610 | 🟡 55% | — → $16,692 | — → 3.6% | — → $599 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $225,432 | 267 | 28 | **$8,051** | 10.5% | $30,835 | 🟢 26% | $6,423 → $11,488 | 13.1% → 7.4% | $842 → $847 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $126,813 | 101 | 8 | **$15,852** | 7.9% | $30,569 | 🟡 52% | $14,685 → $17,796 | 7.2% → 9.4% | $1,064 → $1,668 |
| Q58 | CAPI Purchase · Q58 MAX · _CAPI · Q58 ACOMPAÑANTE_ | $25,449 | 27 | 1 | **$25,449** | 3.7% | $30,405 | 🔴 84% | sin pedidos → $16,419 | 0.0% → 4.8% | $1,505 → $782 |
| Q58 | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $2,358 | 1 | 0 | **sin pedidos** | 0.0% | $30,929 | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $2,358 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $440,167 | 316 | 30 | **$14,672** | 9.5% | $39,099 | 🟢 38% | $11,857 → $21,242 | 10.8% → 7.4% | $1,277 → $1,580 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $340,413 | 172 | 21 | **$16,210** | 12.2% | $42,921 | 🟢 38% | $14,516 → $19,597 | 12.5% → 11.7% | $1,815 → $2,286 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $175,215 | 130 | 9 | **$19,468** | 6.9% | $53,433 | 🟢 36% | $34,308 → $12,049 | 3.5% → 13.6% | $1,197 → $1,643 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $97,502 | 61 | 4 | **$24,376** | 6.6% | $33,038 | 🟡 74% | $21,020 → $34,443 | 7.3% → 5.0% | $1,538 → $1,722 |
| RADIO | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · COMBO X4 SEGURIDAD ($169k)_ | $30,485 | 3 | 1 | **$30,485** | 33.3% | $47,706 | 🟡 64% | sin pedidos → $28,062 | — → 33.3% | — → $9,354 |
| V10 | Motorizados - INTER · _LA RUTA_ | $289,338 | 453 | 34 | **$8,510** | 7.5% | $27,798 | 🟢 31% | $11,056 → $6,728 | 5.7% → 9.6% | $634 → $644 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $272,627 | 341 | 37 | **$7,368** | 10.9% | $28,242 | 🟢 26% | $6,534 → $8,739 | 10.8% → 10.9% | $709 → $948 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $216,202 | 515 | 12 | **$18,017** | 2.3% | $27,722 | 🟡 65% | $15,793 → $22,464 | 2.7% → 1.8% | $425 → $412 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $170,449 | 354 | 12 | **$14,204** | 3.4% | $27,908 | 🟡 51% | $14,517 → $13,766 | 3.3% → 3.5% | $479 → $485 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $24,272 | 14 | 3 | **$8,091** | 21.4% | $27,588 | 🟢 29% | — → $8,091 | — → 21.4% | — → $1,734 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 COMBO DOS_ | $21,190 | 15 | 1 | **$21,190** | 6.7% | $27,317 | 🔴 78% | sin pedidos → $17,040 | — → 6.7% | — → $1,136 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 CANSADO DE GRITAR_ | $8,686 | 4 | 1 | **$8,686** | 25.0% | $28,700 | 🟢 30% | $6,084 → sin pedidos | 33.3% → 0.0% | $2,028 → $2,602 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,460 | 1 | 1 | **$2,460** | 100.0% | $27,317 | 🟢 9% | $1,539 → sin pedidos | 100.0% → — | $1,539 → — |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER VIDEO_ | $20,222 | 4 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $3,405 → $6,706 |
| SIN PEDIDOS | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · MEGACOMBO X6 FINCAS ($229k)_ | $6,129 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,964 |
| SIN PEDIDOS | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $3,570 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $3,043 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $1,522 |
| SIN PEDIDOS | CAPI Purchase · Q58 MAX · _CAPI · Q58 SON DOS_ | $1,988 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $505 |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $1,385 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $1,385 |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER FONDO AZUL_ | $1,148 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $451 → $697 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $624 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $596 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $419 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 11-28 | 11-29 | 11-30 | 12-01 | 12-02 | 12-03 | 12-04 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios - API | $1,050 · 2 · $16,273 | $813 · 1 · $27,632 | $723 · 5 · $4,916 | $566 · 7 · $3,152 | $704 · 2 · $11,976 | $908 · 4 · $8,857 | $801 · 3 · $6,677 |
| IMPERMEABLE · Domiciliarios VIDEO - API | $890 · 1 · $23,143 | $836 · 1 · $29,262 | $779 · 0 · — | $608 · 2 · $11,249 | $558 · 4 · $6,832 | $499 · 5 · $6,887 | $691 · 4 · $5,352 |
| IMPERMEABLE · Motorizados - API | $1,097 · 0 · — | $794 · 1 · $25,423 | $818 · 2 · $11,458 | $796 · 1 · $18,307 | $752 · 0 · — | $876 · 0 · — | $513 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $828 · 3 · $7,175 | $673 · 1 · $15,485 | $768 · 4 · $3,458 | $652 · 1 · $11,727 | $832 · 1 · $13,306 | $1,221 · 1 · $19,540 | $1,192 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $1,443 · 1 · $17,319 | $597 · 0 · — | $1,197 · 0 · — | $796 · 0 · — | $794 · 0 · — | — | — |
| IMPERMEABLE · TEST Creativos - API | — | — | — | — | $626 · 0 · — | $1,548 · 2 · $10,834 | $845 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | — | — | — | $436 · 0 · — | $3,668 · 1 · $3,668 | $1,263 · 2 · $4,420 |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | — | — | — | sin conv · 0 · — | sin conv · 0 · — | $912 · 2 · $912 |
| Q58 · Domiciliarios VIDEO Q58 - | $1,262 · 1 · $31,545 | $967 · 0 · — | $779 · 7 · $6,236 | $702 · 3 · $12,632 | $789 · 5 · $6,939 | $1,101 · 8 · $5,090 | $1,064 · 6 · $4,790 |
| Q58 · Domiciliarios - Expancion - Q58 | $360 · 2 · $12,411 | $450 · 1 · $37,823 | $350 · 2 · $16,814 | $336 · 2 · $14,630 | $251 · 3 · $11,639 | $418 · 4 · $12,132 | $394 · 5 · $6,074 |
| Q58 · CAPI Nativo · Q58 MAX | — | — | — | — | $683 · 1 · $6,144 | $625 · 9 · $16,454 | $552 · 4 · $19,863 |
| Q58 · Motorizados - Q58 | $830 · 2 · $13,278 | $1,158 · 3 · $11,582 | $943 · 8 · $4,244 | $570 · 6 · $4,464 | $737 · 2 · $16,581 | $906 · 2 · $21,289 | $922 · 5 · $5,530 |
| Q58 · Domiciliarios Q58 - | $1,775 · 3 · $7,101 | $749 · 1 · $18,733 | $1,274 · 0 · — | $864 · 1 · $15,547 | $1,122 · 1 · $14,583 | $2,645 · 0 · — | $1,500 · 2 · $7,500 |
| Q58 · CAPI Purchase · Q58 MAX | — | — | — | $1,505 · 0 · — | $821 · 1 · $16,419 | — | — |
| Q58 · CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | sin conv · 0 · — | $1,481 · 0 · — | sin conv · 0 · — |
| RADIO · RADIO - Seguridad / Negocios | $1,370 · 5 · $9,861 | $1,494 · 4 · $18,302 | $1,279 · 6 · $10,662 | $1,042 · 6 · $10,417 | $1,566 · 4 · $13,700 | $1,473 · 4 · $20,625 | $1,796 · 1 · $53,873 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,566 · 4 · $10,959 | $2,482 · 2 · $29,782 | $1,856 · 2 · $26,912 | $1,484 · 6 · $7,668 | $2,046 · 4 · $11,252 | $1,885 · 0 · — | $4,166 · 3 · $12,499 |
| RADIO · RADIO - Fincas | $1,009 · 0 · — | $1,023 · 1 · $32,746 | $1,247 · 1 · $27,433 | $1,813 · 1 · $23,571 | $1,075 · 4 · $5,912 | $2,116 · 2 · $13,751 | $2,349 · 0 · — |
| RADIO · RADIO - Moteros | $2,070 · 1 · $22,773 | $1,407 · 0 · — | $1,411 · 1 · $14,113 | $1,188 · 1 · $10,695 | $2,519 · 0 · — | $2,468 · 0 · — | $950 · 1 · $9,505 |
| RADIO · CAPI Purchase · Radios Baofeng BF-777S | — | — | — | sin conv · 0 · — | $9,354 · 1 · $28,062 | — | — |
| V10 · Motorizados - INTER | $550 · 3 · $10,624 | $815 · 1 · $44,800 | $662 · 5 · $8,345 | $535 · 5 · $7,278 | $568 · 6 · $6,252 | $633 · 6 · $10,018 | $769 · 8 · $4,616 |
| V10 · Domiciliarios - Expancion - INTER | $655 · 2 · $14,417 | $699 · 9 · $5,359 | $708 · 9 · $4,640 | $786 · 3 · $10,483 | $841 · 4 · $9,250 | $1,005 · 5 · $10,451 | $1,003 · 5 · $6,619 |
| V10 · Domiciliarios INTER - API | $531 · 1 · $25,489 | $424 · 3 · $13,152 | $426 · 2 · $17,686 | $357 · 2 · $13,014 | $329 · 1 · $32,546 | $405 · 3 · $11,483 | $672 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $421 · 0 · — | $493 · 4 · $7,642 | $531 · 2 · $14,328 | $462 · 1 · $22,168 | $403 · 1 · $23,772 | $463 · 1 · $27,327 | $739 · 3 · $5,910 |
| V10 · CAPI Nativo · V10 2X | — | — | — | — | $937 · 0 · — | $2,502 · 2 · $3,753 | $1,583 · 1 · $15,829 |
| V10 · CAPI Purchase · V10 2X | — | — | — | sin conv · 0 · — | $1,136 · 1 · $17,040 | — | — |
| V10 · CAPI Purchase · V10 2X | — | — | — | $2,028 · 1 · $6,084 | $2,602 · 0 · — | — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $155 · 1 · $155 | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | — | — | $3,405 · 0 · — | $6,706 · 0 · — | — | — |
| SIN PEDIDOS · CAPI Purchase · Radios Baofeng BF-777S | — | — | — | sin conv · 0 · — | $1,964 · 0 · — | — | — |
| SIN PEDIDOS · CAPI Nativo · Q58 MAX | — | — | — | — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · V10 2X | — | — | — | — | sin conv · 0 · — | $511 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Q58 MAX | — | — | — | sin conv · 0 · — | $505 · 0 · — | — | — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | sin conv · 0 · — | $439 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | — | — | $451 · 0 · — | $697 · 0 · — | — | — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $269 · 0 · — |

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
