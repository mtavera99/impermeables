# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-12 20:08 Bogota.** Ventana **2026-12-05 a 2026-12-11** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,493,265 | 1702 | 147 | **$10,158** | $877 | 8.64% | $17,733,000 |
| **Q58** | $1,266,273 | 1477 | 130 | **$9,741** | $857 | 8.80% | $19,658,000 |
| **RADIO** | $1,018,710 | 527 | 57 | **$17,872** | $1,933 | 10.82% | $9,509,000 |
| **IMPERMEABLE** | $941,209 | 1009 | 102 | **$9,228** | $933 | 10.11% | $9,915,900 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,719,457** (98.0%) |
| gasto de anuncios sin pedidos en la ventana | $96,469 |
| anuncios clasificados por la forma de sus pedidos | 47 |
| anuncios con pedidos de MAS de un producto | 17 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · Radios Baofeng BF-777S | $51,073 | 10 |
| CAPI Nativo · V10 2X | $39,670 | 15 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $5,726 | 9 |
| CAPI Purchase · Impermeables | $0 | 1 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249619616140390` -> {'V10': 240, 'Q58': 3, 'IMPERMEABLE': 1}
- `120250016232010390` -> {'RADIO': 157, 'Q58': 7}
- `120249894780920390` -> {'Q58': 152, 'IMPERMEABLE': 1, 'V10': 2}
- `120249619832930390` -> {'V10': 234, 'Q58': 7}
- `120249619720720390` -> {'V10': 184, 'Q58': 1}
- `120250722450280390` -> {'RADIO': 6, 'Q58': 1}
- `120249619947220390` -> {'V10': 211, 'Q58': 3}
- `120250532588470390` -> {'V10': 36, 'Q58': 1}
- `120249894780890390` -> {'Q58': 181, 'V10': 4}
- `120249894780900390` -> {'Q58': 99, 'V10': 2}
- `120250027970510390` -> {'Q58': 89, 'IMPERMEABLE': 1}
- `120249499375070390` -> {'IMPERMEABLE': 289, 'V10': 1}
- `120250532378390390` -> {'RADIO': 41, 'Q58': 3}
- `122134287489394742` -> {'Q58': 1, 'V10': 1}
- `120250016231990390` -> {'RADIO': 42, 'Q58': 2}
- `120249499411810390` -> {'IMPERMEABLE': 161, 'V10': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-05 | $159,510 | 22 | $7,250 | $198,765 | 22 | $9,035 | $137,464 | 11 | $12,497 | $118,266 | 11 | $10,751 |
| 2026-12-06 | $196,292 | 19 | $10,331 | $204,646 | 18 | $11,369 | $158,990 | 1 | $158,990 | $159,509 | 25 | $6,380 |
| 2026-12-07 | $181,490 | 21 | $8,642 | $177,357 | 17 | $10,433 | $161,220 | 9 | $17,913 | $138,295 | 14 | $9,878 |
| 2026-12-08 | $182,722 | 13 | $14,056 | $178,457 | 18 | $9,914 | $138,288 | 10 | $13,829 | $138,947 | 17 | $8,173 |
| 2026-12-09 | $219,461 | 22 | $9,976 | $200,060 | 17 | $11,768 | $184,189 | 8 | $23,024 | $151,096 | 3 | $50,365 |
| 2026-12-10 | $263,919 | 20 | $13,196 | $149,375 | 20 | $7,469 | $113,042 | 10 | $11,304 | $126,211 | 12 | $10,518 |
| 2026-12-11 | $289,871 | 30 | $9,662 | $157,613 | 18 | $8,756 | $125,517 | 8 | $15,690 | $108,885 | 20 | $5,444 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $36,889 | **$27,770** | $10,158 | 🟡 2.7x | $2,588,865 |
| **Q58** | $40,569 | **$30,610** | $9,741 | 🟢 3.1x | $2,713,040 |
| **RADIO** | $59,768 | **$45,432** | $17,872 | 🟡 2.5x | $1,570,901 |
| **IMPERMEABLE** | $26,935 | **$20,085** | $9,228 | 🟡 2.2x | $1,107,459 |

**Utilidad de la ventana: $7,980,265** ($1,140,038/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-05 a 2026-12-08 · mitad 2: 2026-12-09 a 2026-12-11. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $211,059 | 86 | 20 | **$10,553** | 23.3% | $20,725 | 🟡 51% | $9,170 → $13,121 | 25.0% → 20.6% | $2,293 → $2,701 |
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $197,957 | 340 | 25 | **$7,918** | 7.4% | $18,807 | 🟢 42% | $8,182 → $7,583 | 7.1% → 7.6% | $584 → $579 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $179,162 | 245 | 18 | **$9,953** | 7.3% | $17,396 | 🟡 57% | $11,364 → $8,543 | 6.0% → 9.6% | $677 → $818 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $110,288 | 152 | 11 | **$10,026** | 7.2% | $20,016 | 🟡 50% | $5,887 → sin pedidos | 11.6% → 0.0% | $682 → $799 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $90,073 | 73 | 6 | **$15,012** | 8.2% | $17,677 | 🔴 85% | $12,233 → $28,909 | 9.6% → 4.8% | $1,176 → $1,377 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $79,915 | 100 | 8 | **$9,989** | 8.0% | $17,496 | 🟡 57% | $8,239 → $15,241 | 9.2% → 5.7% | $761 → $871 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $72,755 | 13 | 2 | **$36,378** | 15.4% | $25,346 | 🔴 144% | $43,624 → $29,131 | 14.3% → 16.7% | $6,232 → $4,855 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $310,200 | 329 | 20 | **$15,510** | 6.1% | $30,311 | 🟡 51% | $15,091 → $17,187 | 5.8% → 7.4% | $878 → $1,273 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $304,055 | 268 | 38 | **$8,001** | 14.2% | $30,666 | 🟢 26% | $6,928 → $9,648 | 17.0% → 11.3% | $1,180 → $1,088 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $291,103 | 313 | 34 | **$8,562** | 10.9% | $33,424 | 🟢 26% | $9,009 → $8,115 | 10.7% → 11.0% | $963 → $896 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $230,225 | 496 | 14 | **$16,445** | 2.8% | $30,547 | 🟡 54% | $22,427 → $11,958 | 2.1% → 3.8% | $467 → $460 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $92,972 | 69 | 7 | **$13,282** | 10.1% | $29,907 | 🟢 44% | $11,220 → $18,436 | 12.8% → 6.7% | $1,438 → $1,229 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $37,718 | 2 | 1 | **$37,718** | 50.0% | $30,405 | 🔴 124% | sin pedidos → $23,092 | 0.0% → 100.0% | $14,626 → $23,092 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $481,887 | 274 | 33 | **$14,603** | 12.0% | $46,018 | 🟢 32% | $11,410 → $23,118 | 15.6% → 7.5% | $1,778 → $1,734 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $235,174 | 106 | 10 | **$23,517** | 9.4% | $43,131 | 🟡 55% | $37,757 → $14,024 | 6.0% → 15.4% | $2,254 → $2,158 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $130,776 | 97 | 4 | **$32,694** | 4.1% | $47,320 | 🟡 69% | $84,505 → $15,424 | 1.5% → 9.4% | $1,300 → $1,446 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $86,889 | 16 | 6 | **$14,482** | 37.5% | $35,251 | 🟢 41% | $19,694 → $11,876 | 66.7% → 30.8% | $13,129 → $3,654 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $83,984 | 34 | 6 | **$13,997** | 17.6% | $33,288 | 🟢 42% | $23,607 → $9,192 | 11.8% → 23.5% | $2,777 → $2,163 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $396,530 | 197 | 36 | **$11,015** | 18.3% | $27,574 | 🟢 40% | $12,857 → $10,204 | 16.2% → 19.4% | $2,080 → $1,978 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $337,960 | 362 | 25 | **$13,518** | 6.9% | $27,723 | 🟢 49% | $10,891 → $19,101 | 9.0% → 4.6% | $985 → $878 |
| V10 | Motorizados - INTER · _LA RUTA_ | $332,184 | 411 | 37 | **$8,978** | 9.0% | $28,205 | 🟢 32% | $8,748 → $9,279 | 9.1% → 8.8% | $799 → $820 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $221,034 | 412 | 19 | **$11,633** | 4.6% | $27,915 | 🟢 42% | $8,924 → $17,504 | 5.3% → 3.6% | $474 → $629 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $158,752 | 263 | 10 | **$15,875** | 3.8% | $27,741 | 🟡 57% | $11,313 → $34,126 | 5.2% → 1.8% | $592 → $620 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $40,867 | 51 | 6 | **$6,811** | 11.8% | $27,630 | 🟢 25% | — → $6,811 | — → 11.8% | — → $801 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $4,022 | 4 | 1 | **$4,022** | 25.0% | $27,317 | 🟢 15% | sin pedidos → $1,863 | 0.0% → 33.3% | $2,159 → $621 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $1,916 | 2 | 1 | **$1,916** | 50.0% | $27,634 | 🟢 7% | sin pedidos → $866 | 0.0% → 100.0% | $1,050 → $866 |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $51,073 | 10 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $16,615 → $3,829 |
| SIN PEDIDOS | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $39,670 | 15 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $6,148 → $1,769 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $5,726 | 9 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $752 → $544 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-05 | 12-06 | 12-07 | 12-08 | 12-09 | 12-10 | 12-11 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · CAPI Nativo · Impermeables | $1,415 · 2 · $9,902 | $3,509 · 3 · $10,527 | $2,112 · 3 · $9,153 | $2,523 · 5 · $8,074 | $3,479 · 1 · $31,309 | $2,420 · 4 · $11,496 | $2,425 · 2 · $7,276 |
| IMPERMEABLE · Domiciliarios VIDEO - API | $679 · 0 · — | $643 · 8 · $4,258 | $599 · 2 · $14,678 | $439 · 4 · $5,820 | $708 · 0 · — | $461 · 3 · $6,756 | $564 · 8 · $3,733 |
| IMPERMEABLE · Domiciliarios - API | $721 · 0 · — | $677 · 4 · $7,950 | $876 · 2 · $12,704 | $517 · 3 · $7,576 | $949 · 0 · — | $820 · 2 · $8,612 | $708 · 7 · $4,048 |
| IMPERMEABLE · Motorizados - API | $762 · 6 · $2,538 | $582 · 2 · $9,604 | $730 · 2 · $8,754 | $712 · 1 · $12,810 | $716 · 0 · — | $897 · 0 · — | $856 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $1,282 · 1 · $17,951 | $1,626 · 3 · $6,505 | $983 · 1 · $14,750 | $814 · 0 · — | $1,142 · 0 · — | $2,340 · 1 · $7,020 | $1,409 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $668 · 0 · — | $715 · 3 · $5,719 | $1,022 · 2 · $6,129 | $727 · 1 · $7,996 | $742 · 0 · — | $958 · 1 · $7,668 | $995 · 1 · $10,949 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $3,066 · 1 · $3,066 | $2,063 · 0 · — | $11,557 · 0 · — | $11,406 · 0 · — | $4,574 · 0 · — | $8,194 · 1 · $16,389 | $1,797 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | $659 · 7 · $12,700 | $921 · 4 · $14,503 | $1,168 · 4 · $10,216 | $1,278 · 1 · $53,674 | $2,232 · 1 · $31,242 | $1,043 · 1 · $23,997 | $795 · 2 · $6,754 |
| Q58 · Domiciliarios VIDEO Q58 - | $1,718 · 5 · $5,496 | $1,214 · 5 · $9,229 | $1,360 · 4 · $11,564 | $839 · 9 · $4,384 | $922 · 7 · $7,640 | $1,290 · 2 · $20,634 | $1,162 · 6 · $8,329 |
| Q58 · Motorizados - Q58 | $793 · 6 · $5,552 | $1,121 · 5 · $8,069 | $1,614 · 1 · $41,953 | $683 · 5 · $7,508 | $993 · 4 · $12,167 | $797 · 7 · $5,810 | $900 · 6 · $8,102 |
| Q58 · Domiciliarios - Expancion - Q58 | $449 · 1 · $30,561 | $470 · 3 · $13,329 | $575 · 2 · $15,802 | $405 · 0 · — | $414 · 3 · $15,466 | $467 · 3 · $7,622 | $562 · 2 · $13,198 |
| Q58 · Domiciliarios Q58 - | $1,725 · 0 · — | $1,514 · 0 · — | $1,353 · 2 · $6,765 | $1,155 · 3 · $3,465 | $2,903 · 0 · — | $1,029 · 1 · $9,259 | $819 · 1 · $13,097 |
| Q58 · CAPI Nativo · Q58 MAX | sin conv · 0 · — | $3,505 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 1 · $5,757 | $11,313 · 0 · — | sin conv · 0 · — |
| RADIO · RADIO - Seguridad / Negocios | $1,429 · 8 · $8,573 | $2,047 · 2 · $34,795 | $1,844 · 8 · $9,451 | $1,937 · 6 · $10,008 | $1,799 · 5 · $16,551 | $1,307 · 2 · $25,478 | $2,124 · 2 · $37,174 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $2,989 · 1 · $38,856 | $2,451 · 0 · — | $2,686 · 2 · $18,802 | $1,333 · 1 · $27,992 | $2,833 · 4 · $10,622 | $1,905 · 1 · $22,861 | $1,566 · 1 · $18,798 |
| RADIO · RADIO - Fincas | $934 · 0 · — | $1,690 · 0 · — | $1,502 · 1 · $22,530 | $1,162 · 0 · — | $2,037 · 0 · — | $950 · 1 · $11,403 | $1,303 · 2 · $5,210 |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 2 · $1,076 | $1,951 · 0 · — | $12,073 · 0 · — | $23,211 · 0 · — | $6,735 · 0 · — | $3,541 · 3 · $5,902 | $1,918 · 1 · $9,592 |
| RADIO · RADIO - Moteros | $3,065 · 1 · $9,195 | $2,306 · 0 · — | $6,704 · 0 · — | $1,796 · 1 · $10,776 | $3,574 · 0 · — | $2,529 · 2 · $5,058 | $1,373 · 2 · $6,180 |
| V10 · CAPI Nativo · V10 2X | $1,603 · 3 · $13,357 | $1,954 · 4 · $9,283 | $2,386 · 2 · $10,736 | $2,850 · 2 · $21,373 | $1,490 · 6 · $5,713 | $1,973 · 9 · $15,567 | $2,306 · 10 · $8,072 |
| V10 · Domiciliarios - Expancion - INTER | $879 · 4 · $10,105 | $1,091 · 4 · $11,458 | $1,375 · 6 · $9,857 | $698 · 3 · $13,254 | $825 · 4 · $15,056 | $756 · 4 · $10,019 | $1,094 · 0 · — |
| V10 · Motorizados - INTER | $826 · 3 · $11,012 | $918 · 7 · $7,215 | $723 · 8 · $6,148 | $761 · 3 · $16,999 | $838 · 6 · $9,778 | $750 · 0 · — | $844 · 10 · $5,905 |
| V10 · Domiciliarios INTER - API | $457 · 7 · $3,725 | $508 · 1 · $34,560 | $579 · 2 · $13,600 | $386 · 3 · $9,393 | $564 · 3 · $13,151 | $669 · 2 · $14,380 | $682 · 1 · $36,808 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $554 · 4 · $4,845 | $633 · 2 · $13,620 | $598 · 1 · $23,905 | $571 · 1 · $19,977 | $624 · 1 · $25,583 | $479 · 0 · — | $789 · 1 · $24,449 |
| V10 · Domiciliarios VIDEO INTER - API | — | — | — | — | — | $694 · 1 · $5,550 | $821 · 5 · $7,063 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $347 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $625 · 0 · — | $457 · 0 · — | sin conv · 1 · $156 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | sin conv · 0 · — | $326 · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | $858 · 1 · $858 |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | $1,259 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $7,903 · 0 · — | $3,136 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · V10 2X | sin conv · 0 · — | $1,316 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $1,145 · 0 · — | $2,434 · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | $319 · 0 · — | $1,511 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $747 · 0 · — | $240 · 0 · — | — |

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
