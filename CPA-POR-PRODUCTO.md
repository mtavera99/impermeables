# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-07 17:49 Bogota.** Ventana **2026-11-30 a 2026-12-06** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,090,394 | 1650 | 125 | **$8,723** | $661 | 7.58% | $15,287,900 |
| **Q58** | $1,275,880 | 1924 | 137 | **$9,313** | $663 | 7.12% | $20,942,900 |
| **RADIO** | $1,060,225 | 631 | 59 | **$17,970** | $1,680 | 9.35% | $9,201,000 |
| **IMPERMEABLE** | $789,695 | 1000 | 94 | **$8,401** | $790 | 9.40% | $9,224,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,216,194** (98.6%) |
| gasto de anuncios sin pedidos en la ventana | $60,184 |
| anuncios clasificados por la forma de sus pedidos | 44 |
| anuncios con pedidos de MAS de un producto | 15 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Purchase · Impermeables | $21,370 | 7 |
| CAPI Nativo · V10 2X | $10,779 | 5 |
| CAPI Nativo · Q58 MAX | $10,078 | 1 |
| CAPI Purchase · Radios Baofeng BF-777S | $6,129 | 2 |
| CAPI Nativo · Radios Baofeng BF-777S | $5,605 | 2 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $4,235 | 5 |
| CAPI Purchase · Q58 MAX | $1,988 | 1 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250016232010390` -> {'RADIO': 135, 'Q58': 6}
- `120249894780900390` -> {'V10': 1, 'Q58': 94}
- `120249619832930390` -> {'V10': 218, 'Q58': 7}
- `120249499411810390` -> {'IMPERMEABLE': 160, 'V10': 1}
- `120249619720720390` -> {'V10': 172, 'Q58': 1}
- `120249894780890390` -> {'Q58': 153, 'V10': 3}
- `120249499375070390` -> {'IMPERMEABLE': 276, 'V10': 1}
- `120250027970510390` -> {'Q58': 80, 'IMPERMEABLE': 1}
- `120250532378390390` -> {'Q58': 2, 'RADIO': 34}
- `120250532588470390` -> {'V10': 33, 'Q58': 1}
- `120249894780920390` -> {'Q58': 126, 'V10': 2}
- `120250722450280390` -> {'Q58': 1, 'RADIO': 1}
- `120250016231990390` -> {'RADIO': 39, 'Q58': 1}
- `120249619616140390` -> {'V10': 228, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-30 | $148,168 | 18 | $8,232 | $129,076 | 20 | $6,454 | $159,342 | 10 | $15,934 | $100,575 | 11 | $9,143 |
| 2026-12-01 | $126,659 | 15 | $8,444 | $118,516 | 15 | $7,901 | $145,200 | 11 | $13,200 | $84,942 | 15 | $5,663 |
| 2026-12-02 | $151,605 | 16 | $9,475 | $140,144 | 13 | $10,780 | $164,113 | 13 | $12,624 | $97,872 | 8 | $12,234 |
| 2026-12-03 | $181,867 | 19 | $9,572 | $305,198 | 24 | $12,717 | $177,021 | 7 | $25,289 | $134,714 | 13 | $10,363 |
| 2026-12-04 | $127,044 | 16 | $7,940 | $182,005 | 25 | $7,280 | $122,297 | 6 | $20,383 | $93,865 | 11 | $8,533 |
| 2026-12-05 | $159,510 | 22 | $7,250 | $197,926 | 22 | $8,997 | $135,312 | 11 | $12,301 | $118,266 | 11 | $10,751 |
| 2026-12-06 | $195,541 | 19 | $10,292 | $203,015 | 18 | $11,279 | $156,940 | 1 | $156,940 | $159,461 | 25 | $6,378 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,065 | **$27,905** | $8,723 | 🟢 3.2x | $2,397,763 |
| **Q58** | $40,712 | **$30,721** | $9,313 | 🟢 3.3x | $2,932,861 |
| **RADIO** | $55,548 | **$42,174** | $17,970 | 🟡 2.3x | $1,428,069 |
| **IMPERMEABLE** | $26,407 | **$19,678** | $8,401 | 🟡 2.3x | $1,059,995 |

**Utilidad de la ventana: $7,818,689** ($1,116,956/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-11-30 a 2026-12-03 · mitad 2: 2026-12-04 a 2026-12-06. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $194,866 | 315 | 23 | **$8,472** | 7.3% | $20,875 | 🟢 41% | $10,140 → $6,944 | 5.8% → 9.6% | $587 → $667 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $180,247 | 249 | 25 | **$7,210** | 10.0% | $18,239 | 🟢 40% | $5,890 → $10,604 | 12.3% → 6.8% | $726 → $721 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $129,329 | 180 | 11 | **$11,757** | 6.1% | $18,391 | 🟡 64% | $27,185 → $5,972 | 3.0% → 10.1% | $807 → $605 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $100,714 | 121 | 10 | **$10,071** | 8.3% | $20,723 | 🟢 49% | $8,344 → $14,103 | 10.3% → 5.7% | $859 → $798 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $76,840 | 62 | 6 | **$12,807** | 9.7% | $19,412 | 🟡 66% | $12,084 → $13,168 | 11.1% → 9.1% | $1,343 → $1,197 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $64,745 | 33 | 8 | **$8,093** | 24.2% | $21,447 | 🟢 38% | $4,539 → $8,601 | 33.3% → 23.3% | $1,513 → $2,007 |
| IMPERMEABLE | TEST Creativos - API · _Prueba social +50 clientes - Copia_ | $31,054 | 34 | 0 | **sin pedidos** | 0.0% | $19,678 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $913 → — |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $11,900 | 6 | 3 | **$3,967** | 50.0% | $17,717 | 🟢 22% | sin pedidos → $3,693 | — → 50.0% | — → $1,846 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $380,628 | 588 | 25 | **$15,225** | 4.3% | $30,411 | 🟡 50% | $15,423 → $15,093 | 4.1% → 4.4% | $627 → $662 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $259,348 | 272 | 39 | **$6,650** | 14.3% | $31,422 | 🟢 21% | $6,824 → $6,399 | 12.0% → 19.8% | $822 → $1,264 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $247,256 | 668 | 20 | **$12,363** | 3.0% | $30,579 | 🟢 40% | $13,303 → $11,213 | 2.5% → 3.9% | $334 → $439 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $237,786 | 283 | 34 | **$6,994** | 12.0% | $30,919 | 🟢 23% | $7,582 → $6,332 | 10.3% → 14.8% | $780 → $938 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $118,955 | 84 | 4 | **$29,739** | 4.8% | $30,608 | 🔴 97% | $35,890 → $23,588 | 3.7% → 6.7% | $1,329 → $1,573 |
| Q58 | CAPI Purchase · Q58 MAX · _CAPI · Q58 ACOMPAÑANTE_ | $25,449 | 27 | 1 | **$25,449** | 3.7% | $30,405 | 🔴 84% | $25,449 → — | 3.7% → — | $943 → — |
| Q58 | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $6,458 | 2 | 2 | **$3,229** | 100.0% | $7,885 | 🟢 41% | sin pedidos → $2,378 | 0.0% → 200.0% | $1,702 → $4,756 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $455,915 | 313 | 31 | **$14,707** | 9.9% | $40,471 | 🟢 36% | $13,189 → $17,467 | 10.0% → 9.8% | $1,312 → $1,716 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $322,494 | 152 | 16 | **$20,156** | 10.5% | $42,197 | 🟢 48% | $16,626 → $30,744 | 10.8% → 9.8% | $1,797 → $2,999 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $169,051 | 115 | 8 | **$21,131** | 7.0% | $56,925 | 🟢 37% | $12,769 → sin pedidos | 11.4% → 0.0% | $1,459 → $1,487 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $82,280 | 48 | 4 | **$20,570** | 8.3% | $33,038 | 🟡 62% | $24,873 → $16,267 | 6.9% → 10.5% | $1,715 → $1,712 |
| RADIO | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · COMBO X4 SEGURIDAD ($169k)_ | $30,485 | 3 | 1 | **$30,485** | 33.3% | $47,706 | 🟡 64% | $30,485 → — | 33.3% → — | $10,162 → — |
| V10 | Motorizados - INTER · _LA RUTA_ | $296,207 | 435 | 40 | **$7,405** | 9.2% | $27,880 | 🟢 27% | $7,988 → $6,693 | 7.5% → 12.6% | $602 → $842 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $281,784 | 316 | 34 | **$8,288** | 10.8% | $28,353 | 🟢 29% | $7,736 → $9,178 | 10.8% → 10.7% | $833 → $986 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $211,902 | 499 | 16 | **$13,244** | 3.2% | $27,671 | 🟢 48% | $16,050 → $10,438 | 2.4% → 5.0% | $378 → $525 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $166,303 | 322 | 14 | **$11,879** | 4.3% | $27,775 | 🟢 43% | $20,385 → $7,153 | 2.3% → 8.8% | $463 → $631 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $101,477 | 58 | 10 | **$10,148** | 17.2% | $27,550 | 🟢 37% | $4,222 → $11,629 | 50.0% → 14.8% | $2,111 → $1,723 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 COMBO DOS_ | $21,190 | 15 | 1 | **$21,190** | 6.7% | $27,317 | 🔴 78% | $21,190 → — | 6.7% → — | $1,413 → — |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 CANSADO DE GRITAR_ | $8,686 | 4 | 1 | **$8,686** | 25.0% | $28,700 | 🟢 30% | $8,686 → — | 25.0% → — | $2,172 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,845 | 1 | 0 | **sin pedidos** | 0.0% | $27,905 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,386 |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER VIDEO_ | $20,222 | 5 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → 0.0% | $5,056 → $0 |
| SIN PEDIDOS | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $10,779 | 5 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $592 → $3,199 |
| SIN PEDIDOS | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $10,078 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $8,305 |
| SIN PEDIDOS | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · MEGACOMBO X6 FINCAS ($229k)_ | $6,129 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $3,064 → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $5,605 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $447 → $5,158 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $2,966 | 5 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $547 |
| SIN PEDIDOS | CAPI Purchase · Q58 MAX · _CAPI · Q58 SON DOS_ | $1,988 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $1,988 → — |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $1,269 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER FONDO AZUL_ | $1,148 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $574 → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 11-30 | 12-01 | 12-02 | 12-03 | 12-04 | 12-05 | 12-06 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $779 · 0 · — | $608 · 2 · $11,249 | $558 · 4 · $6,832 | $499 · 5 · $6,887 | $691 · 4 · $5,356 | $679 · 0 · — | $642 · 8 · $4,256 |
| IMPERMEABLE · Domiciliarios - API | $723 · 5 · $4,916 | $566 · 7 · $3,152 | $704 · 2 · $11,976 | $908 · 4 · $8,857 | $803 · 3 · $6,695 | $721 · 0 · — | $677 · 4 · $7,950 |
| IMPERMEABLE · Motorizados - API | $818 · 2 · $11,458 | $796 · 1 · $18,307 | $752 · 0 · — | $876 · 0 · — | $513 · 0 · — | $762 · 6 · $2,538 | $582 · 2 · $9,600 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $768 · 4 · $3,458 | $652 · 1 · $11,727 | $832 · 1 · $13,306 | $1,221 · 1 · $19,540 | $1,194 · 0 · — | $668 · 0 · — | $715 · 3 · $5,719 |
| IMPERMEABLE · TEST Creativos - API | — | — | $626 · 0 · — | $1,548 · 2 · $10,834 | $845 · 0 · — | $1,282 · 1 · $17,951 | $1,626 · 3 · $6,505 |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | — | $436 · 0 · — | $3,668 · 1 · $3,668 | $1,264 · 2 · $4,425 | $1,415 · 2 · $9,902 | $3,506 · 3 · $10,517 |
| IMPERMEABLE · TEST Creativos - API | $1,197 · 0 · — | $796 · 0 · — | $794 · 0 · — | — | — | — | — |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | — | sin conv · 0 · — | sin conv · 0 · — | $912 · 2 · $912 | $3,066 · 1 · $3,066 | $2,063 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | — | — | $683 · 1 · $6,144 | $625 · 9 · $16,454 | $552 · 4 · $19,874 | $659 · 7 · $12,700 | $921 · 4 · $14,501 |
| Q58 · Domiciliarios VIDEO Q58 - | $779 · 7 · $6,236 | $702 · 3 · $12,632 | $789 · 5 · $6,939 | $1,101 · 8 · $5,090 | $1,065 · 6 · $4,794 | $1,718 · 5 · $5,496 | $1,214 · 5 · $9,229 |
| Q58 · Domiciliarios - Expancion - Q58 | $350 · 2 · $16,814 | $336 · 2 · $14,630 | $251 · 3 · $11,639 | $418 · 4 · $12,132 | $395 · 5 · $6,083 | $449 · 1 · $30,561 | $470 · 3 · $13,315 |
| Q58 · Motorizados - Q58 | $943 · 8 · $4,244 | $570 · 6 · $4,464 | $737 · 2 · $16,581 | $906 · 2 · $21,289 | $922 · 5 · $5,533 | $793 · 6 · $5,552 | $1,120 · 5 · $8,067 |
| Q58 · Domiciliarios Q58 - | $1,274 · 0 · — | $864 · 1 · $15,547 | $1,122 · 1 · $14,583 | $2,645 · 0 · — | $1,502 · 2 · $7,508 | $1,725 · 0 · — | $1,513 · 0 · — |
| Q58 · CAPI Purchase · Q58 MAX | — | $1,505 · 0 · — | $821 · 1 · $16,419 | — | — | — | — |
| Q58 · CAPI Nativo · Radios Baofeng BF-777S | — | — | sin conv · 0 · — | $1,481 · 0 · — | sin conv · 0 · — | sin conv · 2 · $1,076 | $1,948 · 0 · — |
| RADIO · RADIO - Seguridad / Negocios | $1,279 · 6 · $10,662 | $1,042 · 6 · $10,417 | $1,566 · 4 · $13,700 | $1,473 · 4 · $20,625 | $1,801 · 1 · $54,032 | $1,429 · 8 · $8,573 | $2,045 · 2 · $34,760 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,856 · 2 · $26,912 | $1,484 · 6 · $7,668 | $2,046 · 4 · $11,252 | $1,885 · 0 · — | $4,173 · 3 · $12,520 | $2,989 · 1 · $38,856 | $2,451 · 0 · — |
| RADIO · RADIO - Fincas | $1,247 · 1 · $27,433 | $1,813 · 1 · $23,571 | $1,075 · 4 · $5,912 | $2,116 · 2 · $13,751 | $2,355 · 0 · — | $934 · 0 · — | $1,689 · 0 · — |
| RADIO · RADIO - Moteros | $1,411 · 1 · $14,113 | $1,188 · 1 · $10,695 | $2,519 · 0 · — | $2,468 · 0 · — | $950 · 1 · $9,505 | $3,065 · 1 · $9,195 | $2,306 · 0 · — |
| RADIO · CAPI Purchase · Radios Baofeng BF-777S | — | sin conv · 0 · — | $9,354 · 1 · $28,062 | — | — | — | — |
| V10 · Motorizados - INTER | $662 · 5 · $8,345 | $535 · 5 · $7,278 | $568 · 6 · $6,252 | $633 · 6 · $10,018 | $770 · 8 · $4,619 | $826 · 3 · $11,012 | $918 · 7 · $7,212 |
| V10 · Domiciliarios - Expancion - INTER | $708 · 9 · $4,640 | $786 · 3 · $10,483 | $841 · 4 · $9,250 | $1,005 · 5 · $10,451 | $1,003 · 5 · $6,620 | $879 · 4 · $10,105 | $1,090 · 4 · $11,450 |
| V10 · Domiciliarios INTER - API | $426 · 2 · $17,686 | $357 · 2 · $13,014 | $329 · 1 · $32,546 | $405 · 3 · $11,483 | $673 · 0 · — | $457 · 7 · $3,725 | $508 · 1 · $34,545 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $531 · 2 · $14,328 | $462 · 1 · $22,168 | $403 · 1 · $23,772 | $463 · 1 · $27,327 | $740 · 3 · $5,923 | $554 · 4 · $4,845 | $633 · 2 · $13,616 |
| V10 · CAPI Nativo · V10 2X | — | — | $937 · 0 · — | $2,502 · 2 · $3,753 | $1,583 · 1 · $15,834 | $1,603 · 3 · $13,357 | $1,954 · 4 · $9,282 |
| V10 · CAPI Purchase · V10 2X | — | sin conv · 0 · — | $1,136 · 1 · $17,040 | — | — | — | — |
| V10 · CAPI Purchase · V10 2X | — | $2,028 · 1 · $6,084 | $2,602 · 0 · — | — | — | — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $347 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | $3,405 · 0 · — | $6,706 · 0 · — | — | — | — | — |
| SIN PEDIDOS · CAPI Nativo · V10 2X | — | — | sin conv · 0 · — | $511 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $1,316 · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Q58 MAX | — | — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $3,505 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Radios Baofeng BF-777S | — | sin conv · 0 · — | $1,964 · 0 · — | — | — | — | — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | — | — | sin conv · 0 · — | $439 · 0 · — | sin conv · 0 · — | $1,259 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $269 · 0 · — | $319 · 0 · — | $1,511 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Q58 MAX | — | sin conv · 0 · — | $505 · 0 · — | — | — | — | — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | $451 · 0 · — | $697 · 0 · — | — | — | — | — |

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
