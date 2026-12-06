# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-06 12:50 Bogota.** Ventana **2026-11-29 a 2026-12-05** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,058,244 | 1701 | 124 | **$8,534** | $622 | 7.29% | $15,166,900 |
| **Q58** | $1,209,607 | 1876 | 125 | **$9,677** | $645 | 6.66% | $19,069,900 |
| **RADIO** | $1,084,262 | 672 | 64 | **$16,942** | $1,613 | 9.52% | $9,906,000 |
| **IMPERMEABLE** | $741,169 | 965 | 73 | **$10,153** | $768 | 7.56% | $7,303,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,093,282** (98.8%) |
| gasto de anuncios sin pedidos en la ventana | $47,664 |
| anuncios clasificados por la forma de sus pedidos | 44 |
| anuncios con pedidos de MAS de un producto | 14 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Purchase · Impermeables | $21,370 | 6 |
| CAPI Nativo · V10 2X | $6,831 | 2 |
| CAPI Nativo · Q58 MAX | $6,573 | 0 |
| CAPI Purchase · Radios Baofeng BF-777S | $6,129 | 2 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,644 | 2 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $2,129 | 4 |
| CAPI Purchase · Q58 MAX | $1,988 | 1 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249499411810390` -> {'IMPERMEABLE': 157, 'V10': 1}
- `120249499375070390` -> {'IMPERMEABLE': 274, 'V10': 1}
- `120249619720720390` -> {'V10': 170, 'Q58': 1}
- `120249894780890390` -> {'Q58': 148, 'V10': 3}
- `120249894780920390` -> {'Q58': 122, 'V10': 2}
- `120250027970510390` -> {'Q58': 75, 'IMPERMEABLE': 1}
- `120250016232010390` -> {'RADIO': 131, 'Q58': 4}
- `120249619832930390` -> {'V10': 208, 'Q58': 7}
- `120250532378390390` -> {'RADIO': 34, 'Q58': 1}
- `120250532588470390` -> {'V10': 29, 'Q58': 1}
- `120250722450280390` -> {'Q58': 1, 'RADIO': 1}
- `120250016231990390` -> {'RADIO': 39, 'Q58': 1}
- `120249619616140390` -> {'V10': 228, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-29 | $163,400 | 18 | $9,078 | $136,750 | 6 | $22,792 | $180,997 | 6 | $30,166 | $110,944 | 4 | $27,736 |
| 2026-11-30 | $148,168 | 18 | $8,232 | $129,076 | 20 | $6,454 | $159,342 | 10 | $15,934 | $100,575 | 11 | $9,143 |
| 2026-12-01 | $126,659 | 15 | $8,444 | $118,516 | 15 | $7,901 | $145,200 | 11 | $13,200 | $84,942 | 15 | $5,663 |
| 2026-12-02 | $151,605 | 16 | $9,475 | $140,144 | 13 | $10,780 | $164,113 | 13 | $12,624 | $97,872 | 8 | $12,234 |
| 2026-12-03 | $181,867 | 19 | $9,572 | $305,198 | 24 | $12,717 | $177,021 | 7 | $25,289 | $134,714 | 13 | $10,363 |
| 2026-12-04 | $127,044 | 16 | $7,940 | $182,005 | 25 | $7,280 | $122,297 | 6 | $20,383 | $93,865 | 11 | $8,533 |
| 2026-12-05 | $159,501 | 22 | $7,250 | $197,918 | 22 | $8,996 | $135,292 | 11 | $12,299 | $118,257 | 11 | $10,751 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,064 | **$27,904** | $8,534 | 🟢 3.3x | $2,401,901 |
| **Q58** | $39,859 | **$30,063** | $9,677 | 🟢 3.1x | $2,548,206 |
| **RADIO** | $55,312 | **$41,992** | $16,942 | 🟡 2.5x | $1,603,207 |
| **IMPERMEABLE** | $27,085 | **$20,201** | $10,153 | 🟡 2.0x | $733,477 |

**Utilidad de la ventana: $7,286,792** ($1,040,970/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-11-29 a 2026-12-02 · mitad 2: 2026-12-03 a 2026-12-05. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $190,072 | 297 | 16 | **$11,880** | 5.4% | $21,833 | 🟡 54% | $15,195 → $9,301 | 4.5% → 6.4% | $682 → $594 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $176,080 | 236 | 22 | **$8,004** | 9.3% | $18,499 | 🟢 43% | $6,548 → $11,122 | 10.6% → 7.4% | $697 → $820 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $135,552 | 179 | 10 | **$13,555** | 5.6% | $19,494 | 🟡 70% | $21,928 → $7,973 | 3.6% → 8.8% | $790 → $704 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $99,043 | 120 | 8 | **$12,380** | 6.7% | $21,522 | 🟡 58% | $7,764 → $44,693 | 9.3% → 2.2% | $725 → $993 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $57,326 | 50 | 3 | **$19,109** | 6.0% | $20,916 | 🔴 91% | sin pedidos → $18,275 | 0.0% → 6.5% | $626 → $1,192 |
| IMPERMEABLE | TEST Creativos - API · _Prueba social +50 clientes - Copia_ | $44,196 | 56 | 0 | **sin pedidos** | 0.0% | $20,201 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $789 → — |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $33,188 | 24 | 5 | **$6,638** | 20.8% | $23,748 | 🟢 28% | sin pedidos → $6,463 | 0.0% → 22.7% | $436 → $1,469 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $5,712 | 3 | 3 | **$1,904** | 100.0% | $17,717 | 🟢 11% | sin pedidos → $1,867 | — → 100.0% | — → $1,867 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $322,618 | 525 | 21 | **$15,363** | 4.0% | $30,332 | 🟡 51% | $6,144 → $15,824 | 11.1% → 3.9% | $683 → $613 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $258,652 | 281 | 34 | **$7,607** | 12.1% | $31,487 | 🟢 24% | $10,779 → $5,103 | 7.5% → 23.8% | $804 → $1,212 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $245,131 | 667 | 18 | **$13,618** | 2.7% | $30,543 | 🟢 45% | $16,954 → $10,950 | 2.0% → 3.8% | $334 → $420 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $232,198 | 277 | 32 | **$7,256** | 11.6% | $30,840 | 🟢 24% | $6,771 → $7,966 | 12.0% → 10.9% | $814 → $870 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $121,049 | 98 | 5 | **$24,210** | 5.1% | $30,567 | 🔴 79% | $22,235 → $27,172 | 4.3% → 7.1% | $953 → $1,941 |
| Q58 | CAPI Purchase · Q58 MAX · _CAPI · Q58 ACOMPAÑANTE_ | $25,449 | 27 | 1 | **$25,449** | 3.7% | $30,405 | 🔴 84% | $25,449 → — | 3.8% → 0.0% | $979 → $0 |
| Q58 | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $4,510 | 1 | 2 | **$2,255** | 200.0% | $7,885 | 🟢 29% | sin pedidos → $2,144 | — → 200.0% | — → $4,289 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $459,586 | 328 | 33 | **$13,927** | 10.1% | $38,387 | 🟢 36% | $12,724 → $15,777 | 10.3% → 9.7% | $1,312 → $1,531 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $335,496 | 157 | 18 | **$18,639** | 11.5% | $42,064 | 🟢 44% | $14,600 → $32,774 | 13.2% → 7.8% | $1,928 → $2,570 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $174,771 | 131 | 9 | **$19,419** | 6.9% | $53,433 | 🟢 36% | $15,342 → $33,688 | 7.9% → 4.8% | $1,207 → $1,604 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $83,924 | 53 | 4 | **$20,981** | 7.5% | $33,038 | 🟡 64% | $26,442 → $15,520 | 5.7% → 11.1% | $1,511 → $1,724 |
| RADIO | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · COMBO X4 SEGURIDAD ($169k)_ | $30,485 | 3 | 1 | **$30,485** | 33.3% | $47,706 | 🟡 64% | $30,485 → — | 33.3% → — | $10,162 → — |
| V10 | Motorizados - INTER · _LA RUTA_ | $290,517 | 435 | 34 | **$8,545** | 7.8% | $27,859 | 🟢 31% | $9,437 → $7,652 | 6.7% → 9.3% | $637 → $711 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $284,214 | 343 | 39 | **$7,288** | 11.4% | $28,215 | 🟢 26% | $6,338 → $8,983 | 11.8% → 10.7% | $747 → $960 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $216,813 | 524 | 18 | **$12,045** | 3.4% | $27,746 | 🟢 43% | $16,676 → $8,341 | 2.3% → 5.7% | $383 → $474 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $169,641 | 341 | 16 | **$10,603** | 4.7% | $27,811 | 🟢 38% | $13,146 → $8,060 | 3.6% → 6.8% | $472 → $546 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $64,345 | 39 | 6 | **$10,724** | 15.4% | $27,622 | 🟢 39% | sin pedidos → $10,568 | 0.0% → 15.8% | $937 → $1,669 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 COMBO DOS_ | $21,190 | 15 | 1 | **$21,190** | 6.7% | $27,317 | 🔴 78% | $21,190 → — | 6.7% → — | $1,413 → — |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 CANSADO DE GRITAR_ | $8,686 | 4 | 1 | **$8,686** | 25.0% | $28,700 | 🟢 30% | $8,686 → — | 25.0% → — | $2,172 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,838 | 0 | 0 | **sin pedidos** | — | $27,904 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER VIDEO_ | $20,222 | 4 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $5,056 → — |
| SIN PEDIDOS | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $6,831 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $3,335 |
| SIN PEDIDOS | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $6,573 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · MEGACOMBO X6 FINCAS ($229k)_ | $6,129 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $3,064 → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $2,644 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,318 |
| SIN PEDIDOS | CAPI Purchase · Q58 MAX · _CAPI · Q58 SON DOS_ | $1,988 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $1,988 → — |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $1,510 | 4 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $328 |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER FONDO AZUL_ | $1,148 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $574 → — |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $619 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 11-29 | 11-30 | 12-01 | 12-02 | 12-03 | 12-04 | 12-05 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $836 · 1 · $29,262 | $779 · 0 · — | $608 · 2 · $11,249 | $558 · 4 · $6,832 | $499 · 5 · $6,887 | $691 · 4 · $5,356 | $679 · 0 · — |
| IMPERMEABLE · Domiciliarios - API | $813 · 1 · $27,632 | $723 · 5 · $4,916 | $566 · 7 · $3,152 | $704 · 2 · $11,976 | $908 · 4 · $8,857 | $803 · 3 · $6,695 | $721 · 0 · — |
| IMPERMEABLE · Motorizados - API | $794 · 1 · $25,423 | $818 · 2 · $11,458 | $796 · 1 · $18,307 | $752 · 0 · — | $876 · 0 · — | $513 · 0 · — | $762 · 6 · $2,538 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $673 · 1 · $15,485 | $768 · 4 · $3,458 | $652 · 1 · $11,727 | $832 · 1 · $13,306 | $1,221 · 1 · $19,540 | $1,194 · 0 · — | $668 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | — | — | — | $626 · 0 · — | $1,548 · 2 · $10,834 | $845 · 0 · — | $1,282 · 1 · $17,951 |
| IMPERMEABLE · TEST Creativos - API | $597 · 0 · — | $1,197 · 0 · — | $796 · 0 · — | $794 · 0 · — | — | — | — |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | — | — | $436 · 0 · — | $3,668 · 1 · $3,668 | $1,264 · 2 · $4,425 | $1,414 · 2 · $9,900 |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | — | — | sin conv · 0 · — | sin conv · 0 · — | $912 · 2 · $912 | $3,066 · 1 · $3,066 |
| Q58 · CAPI Nativo · Q58 MAX | — | — | — | $683 · 1 · $6,144 | $625 · 9 · $16,454 | $552 · 4 · $19,874 | $658 · 7 · $12,699 |
| Q58 · Domiciliarios VIDEO Q58 - | $967 · 0 · — | $779 · 7 · $6,236 | $702 · 3 · $12,632 | $789 · 5 · $6,939 | $1,101 · 8 · $5,090 | $1,065 · 6 · $4,794 | $1,718 · 5 · $5,496 |
| Q58 · Domiciliarios - Expancion - Q58 | $450 · 1 · $37,823 | $350 · 2 · $16,814 | $336 · 2 · $14,630 | $251 · 3 · $11,639 | $418 · 4 · $12,132 | $395 · 5 · $6,083 | $449 · 1 · $30,558 |
| Q58 · Motorizados - Q58 | $1,158 · 3 · $11,582 | $943 · 8 · $4,244 | $570 · 6 · $4,464 | $737 · 2 · $16,581 | $906 · 2 · $21,289 | $922 · 5 · $5,533 | $793 · 6 · $5,552 |
| Q58 · Domiciliarios Q58 - | $749 · 1 · $18,733 | $1,274 · 0 · — | $864 · 1 · $15,547 | $1,122 · 1 · $14,583 | $2,645 · 0 · — | $1,502 · 2 · $7,508 | $1,725 · 0 · — |
| Q58 · CAPI Purchase · Q58 MAX | — | — | $1,505 · 0 · — | $821 · 1 · $16,419 | — | — | — |
| Q58 · CAPI Nativo · Radios Baofeng BF-777S | — | — | — | sin conv · 0 · — | $1,481 · 0 · — | sin conv · 0 · — | sin conv · 2 · $1,076 |
| RADIO · RADIO - Seguridad / Negocios | $1,494 · 4 · $18,302 | $1,279 · 6 · $10,662 | $1,042 · 6 · $10,417 | $1,566 · 4 · $13,700 | $1,473 · 4 · $20,625 | $1,801 · 1 · $54,032 | $1,428 · 8 · $8,571 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $2,482 · 2 · $29,782 | $1,856 · 2 · $26,912 | $1,484 · 6 · $7,668 | $2,046 · 4 · $11,252 | $1,885 · 0 · — | $4,173 · 3 · $12,520 | $2,989 · 1 · $38,856 |
| RADIO · RADIO - Fincas | $1,023 · 1 · $32,746 | $1,247 · 1 · $27,433 | $1,813 · 1 · $23,571 | $1,075 · 4 · $5,912 | $2,116 · 2 · $13,751 | $2,355 · 0 · — | $934 · 0 · — |
| RADIO · RADIO - Moteros | $1,407 · 0 · — | $1,411 · 1 · $14,113 | $1,188 · 1 · $10,695 | $2,519 · 0 · — | $2,468 · 0 · — | $950 · 1 · $9,505 | $3,065 · 1 · $9,195 |
| RADIO · CAPI Purchase · Radios Baofeng BF-777S | — | — | sin conv · 0 · — | $9,354 · 1 · $28,062 | — | — | — |
| V10 · Motorizados - INTER | $815 · 1 · $44,800 | $662 · 5 · $8,345 | $535 · 5 · $7,278 | $568 · 6 · $6,252 | $633 · 6 · $10,018 | $770 · 8 · $4,619 | $826 · 3 · $11,011 |
| V10 · Domiciliarios - Expancion - INTER | $699 · 9 · $5,359 | $708 · 9 · $4,640 | $786 · 3 · $10,483 | $841 · 4 · $9,250 | $1,005 · 5 · $10,451 | $1,003 · 5 · $6,620 | $879 · 4 · $10,104 |
| V10 · Domiciliarios INTER - API | $424 · 3 · $13,152 | $426 · 2 · $17,686 | $357 · 2 · $13,014 | $329 · 1 · $32,546 | $405 · 3 · $11,483 | $673 · 0 · — | $457 · 7 · $3,725 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $493 · 4 · $7,642 | $531 · 2 · $14,328 | $462 · 1 · $22,168 | $403 · 1 · $23,772 | $463 · 1 · $27,327 | $740 · 3 · $5,923 | $554 · 4 · $4,845 |
| V10 · CAPI Nativo · V10 2X | — | — | — | $937 · 0 · — | $2,502 · 2 · $3,753 | $1,583 · 1 · $15,834 | $1,603 · 3 · $13,356 |
| V10 · CAPI Purchase · V10 2X | — | — | sin conv · 0 · — | $1,136 · 1 · $17,040 | — | — | — |
| V10 · CAPI Purchase · V10 2X | — | — | $2,028 · 1 · $6,084 | $2,602 · 0 · — | — | — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | — | $3,405 · 0 · — | $6,706 · 0 · — | — | — | — |
| SIN PEDIDOS · CAPI Nativo · V10 2X | — | — | — | sin conv · 0 · — | $511 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Q58 MAX | — | — | — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Radios Baofeng BF-777S | — | — | sin conv · 0 · — | $1,964 · 0 · — | — | — | — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | — | — | — | sin conv · 0 · — | $439 · 0 · — | sin conv · 0 · — | $1,259 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Q58 MAX | — | — | sin conv · 0 · — | $505 · 0 · — | — | — | — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $269 · 0 · — | $319 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | — | $451 · 0 · — | $697 · 0 · — | — | — | — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — |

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
