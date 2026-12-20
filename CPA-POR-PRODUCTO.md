# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-20 10:14 Bogota.** Ventana **2026-12-13 a 2026-12-19** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,994,392 | 1825 | 253 | **$7,883** | $1,093 | 13.86% | $30,724,600 |
| **Q58** | $1,281,453 | 1155 | 132 | **$9,708** | $1,109 | 11.43% | $20,437,200 |
| **RADIO** | $848,369 | 476 | 76 | **$11,163** | $1,782 | 15.97% | $12,012,000 |
| **IMPERMEABLE** | $583,460 | 566 | 42 | **$13,892** | $1,031 | 7.42% | $4,176,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,707,674** (99.0%) |
| gasto de anuncios sin pedidos en la ventana | $48,488 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| TEST Creativos - API | $37,343 | 36 |
| CAPI Nativo · Radios Baofeng BF-777S | $11,145 | 2 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249619947220390` -> {'V10': 254, 'Q58': 5}
- `120249894780920390` -> {'Q58': 191, 'IMPERMEABLE': 1, 'V10': 2}
- `120249499667390390` -> {'IMPERMEABLE': 263, 'V10': 1}
- `120249619616140390` -> {'V10': 290, 'Q58': 4, 'IMPERMEABLE': 1}
- `120249894780890390` -> {'Q58': 223, 'V10': 5}
- `120250722484010390` -> {'V10': 134, 'Q58': 4}
- `120250532378390390` -> {'RADIO': 48, 'Q58': 3}
- `120250016232010390` -> {'RADIO': 199, 'Q58': 7}
- `120249619832930390` -> {'V10': 265, 'Q58': 7}
- `tiktok:descarte` -> {'V10': 10, 'RADIO': 3, 'Q58': 3, 'IMPERMEABLE': 1}
- `120250016231990390` -> {'RADIO': 45, 'Q58': 2}
- `120249894780900390` -> {'Q58': 112, 'V10': 2}
- `120249499411810390` -> {'IMPERMEABLE': 165, 'V10': 1}
- `120249499375070390` -> {'IMPERMEABLE': 295, 'V10': 1}
- `120249619720720390` -> {'V10': 196, 'Q58': 1}
- `120250027970510390` -> {'Q58': 91, 'IMPERMEABLE': 2}
- `120250722450280390` -> {'RADIO': 13, 'Q58': 1}
- `122134287489394742` -> {'Q58': 2, 'V10': 1}
- `120250532588470390` -> {'V10': 37, 'Q58': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 | $280,072 | 28 | $10,003 | $194,706 | 26 | $7,489 | $134,798 | 16 | $8,425 | $131,331 | 6 | $21,888 |
| 2026-12-14 | $273,114 | 24 | $11,380 | $240,348 | 18 | $13,353 | $126,030 | 9 | $14,003 | $95,568 | 5 | $19,114 |
| 2026-12-15 | $274,626 | 36 | $7,628 | $223,859 | 19 | $11,782 | $145,851 | 11 | $13,259 | $71,507 | 6 | $11,918 |
| 2026-12-16 | $359,639 | 49 | $7,340 | $181,275 | 20 | $9,064 | $120,115 | 8 | $15,014 | $62,461 | 6 | $10,410 |
| 2026-12-17 | $320,813 | 51 | $6,290 | $162,802 | 15 | $10,853 | $123,765 | 11 | $11,251 | $69,363 | 4 | $17,341 |
| 2026-12-18 | $259,489 | 35 | $7,414 | $147,336 | 18 | $8,185 | $106,857 | 13 | $8,220 | $81,390 | 6 | $13,565 |
| 2026-12-19 | $226,639 | 30 | $7,555 | $131,127 | 16 | $8,195 | $90,953 | 8 | $11,369 | $71,840 | 9 | $7,982 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,357 | **$28,131** | $7,883 | 🟢 3.6x | $5,122,641 |
| **Q58** | $43,475 | **$32,854** | $9,708 | 🟢 3.4x | $3,055,240 |
| **RADIO** | $52,883 | **$40,117** | $11,163 | 🟢 3.6x | $2,200,515 |
| **IMPERMEABLE** | $26,534 | **$19,775** | $13,892 | 🔴 1.4x | $247,107 |

**Utilidad de la ventana: $10,625,503** ($1,517,929/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-13 a 2026-12-16 · mitad 2: 2026-12-17 a 2026-12-19. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $237,721 | 255 | 13 | **$18,286** | 5.1% | $20,135 | 🔴 91% | $28,065 → $12,175 | 2.9% → 9.4% | $825 → $1,146 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $136,999 | 146 | 6 | **$22,833** | 4.1% | $20,448 | 🔴 112% | $28,072 → $17,594 | 3.1% → 6.0% | $877 → $1,056 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $69,777 | 60 | 4 | **$17,444** | 6.7% | $21,313 | 🔴 82% | $21,116 → $13,772 | 5.0% → 10.0% | $1,056 → $1,377 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $41,448 | 64 | 4 | **$10,362** | 6.2% | $17,529 | 🟡 59% | $13,668 → $7,056 | 4.9% → 8.7% | $667 → $614 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $35,594 | 7 | 7 | **$5,085** | 100.0% | $18,073 | 🟢 28% | $5,766 → $997 | 85.7% → — | $4,942 → — |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $33,839 | 22 | 3 | **$11,280** | 13.6% | $21,081 | 🟡 54% | $13,758 → $10,040 | 14.3% → 13.3% | $1,965 → $1,339 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $28,082 | 12 | 3 | **$9,361** | 25.0% | $16,916 | 🟡 55% | $6,135 → sin pedidos | 37.5% → 0.0% | $2,300 → $2,420 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $410,832 | 341 | 44 | **$9,337** | 12.9% | $33,489 | 🟢 28% | $7,452 → $14,992 | 16.9% → 7.5% | $1,261 → $1,130 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $342,608 | 326 | 38 | **$9,016** | 11.7% | $32,575 | 🟢 28% | $10,056 → $7,860 | 10.8% → 12.9% | $1,081 → $1,011 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $235,897 | 212 | 7 | **$33,700** | 3.3% | $29,972 | 🔴 112% | $31,711 → sin pedidos | 3.6% → 0.0% | $1,133 → $870 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $103,320 | 21 | 12 | **$8,610** | 57.1% | $30,926 | 🟢 28% | $16,644 → $5,932 | 37.5% → 69.2% | $6,242 → $4,107 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $102,347 | 196 | 3 | **$34,116** | 1.5% | $24,394 | 🔴 140% | $35,129 → $32,089 | 1.5% → 1.7% | $513 → $544 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $86,449 | 59 | 14 | **$6,175** | 23.7% | $30,806 | 🟢 20% | $5,664 → $7,095 | 26.5% → 20.0% | $1,499 → $1,419 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $475,434 | 288 | 43 | **$11,057** | 14.9% | $40,621 | 🟢 27% | $11,542 → $10,443 | 14.9% → 15.0% | $1,721 → $1,562 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $125,610 | 81 | 9 | **$13,957** | 11.1% | $29,017 | 🟢 48% | $14,251 → $13,589 | 11.9% → 10.3% | $1,697 → $1,394 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $107,387 | 31 | 7 | **$15,341** | 22.6% | $53,814 | 🟢 29% | $15,280 → $15,706 | 21.4% → 33.3% | $3,274 → $5,235 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $70,092 | 48 | 3 | **$23,364** | 6.2% | $52,866 | 🟢 44% | $43,158 → $13,467 | 3.3% → 11.1% | $1,439 → $1,496 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $69,846 | 28 | 8 | **$8,731** | 28.6% | $36,195 | 🟢 24% | $10,923 → $6,539 | 26.7% → 30.8% | $2,913 → $2,012 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $638,001 | 308 | 86 | **$7,419** | 27.9% | $27,932 | 🟢 27% | $7,851 → $6,846 | 27.4% → 28.7% | $2,149 → $1,964 |
| V10 | Motorizados - INTER · _LA RUTA_ | $349,417 | 399 | 43 | **$8,126** | 10.8% | $30,776 | 🟢 26% | $8,412 → $7,728 | 10.0% → 12.2% | $838 → $940 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $348,232 | 344 | 48 | **$7,255** | 14.0% | $28,465 | 🟢 25% | $7,443 → $6,991 | 13.6% → 14.5% | $1,012 → $1,013 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $279,540 | 302 | 31 | **$9,017** | 10.3% | $28,579 | 🟢 32% | $11,241 → $6,932 | 8.0% → 14.0% | $897 → $973 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $255,853 | 368 | 12 | **$21,321** | 3.3% | $27,759 | 🔴 77% | $19,265 → $25,434 | 4.0% → 2.4% | $763 → $613 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $60,691 | 27 | 5 | **$12,138** | 18.5% | $27,581 | 🟢 44% | $9,960 → $13,590 | 33.3% → 14.3% | $3,320 → $1,941 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $34,483 | 46 | 2 | **$17,242** | 4.3% | $27,565 | 🟡 63% | $12,372 → sin pedidos | 5.7% → 0.0% | $707 → $885 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $20,094 | 26 | 4 | **$5,024** | 15.4% | $27,441 | 🟢 18% | $7,612 → $2,436 | 11.1% → 25.0% | $846 → $609 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $5,931 | 4 | 0 | **sin pedidos** | 0.0% | $28,131 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $510 → $2,455 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,150 | 1 | 0 | **sin pedidos** | 0.0% | $28,131 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,772 |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · VIDEO · Desde $82.000 envío incluido_ | $37,343 | 36 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $1,052 → $1,010 |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $11,145 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $5,105 → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $694 · 0 · — | $837 · 2 · $20,085 | $936 · 1 · $29,947 | $943 · 2 · $14,624 | $1,308 · 3 · $10,462 | $1,348 · 1 · $36,405 | $871 · 4 · $7,402 |
| IMPERMEABLE · Domiciliarios - API | $1,021 · 1 · $30,632 | $1,507 · 0 · — | $448 · 2 · $8,522 | $1,104 · 0 · — | $1,836 · 0 · — | $1,028 · 2 · $9,248 | $724 · 1 · $15,929 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $1,025 · 1 · $12,297 | $1,201 · 1 · $12,012 | $940 · 0 · — | $1,065 · 0 · — | $1,178 · 0 · — | $1,225 · 2 · $4,899 | $2,082 · 0 · — |
| IMPERMEABLE · Motorizados - API | $678 · 0 · — | $834 · 0 · — | $587 · 0 · — | $586 · 2 · $2,343 | $669 · 0 · — | $506 · 1 · $5,055 | $742 · 1 · $3,708 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $3,677 · 3 · $8,580 | sin conv · 1 · $4,486 | sin conv · 1 · $4,328 | sin conv · 1 · $43 | — | sin conv · 0 · — | sin conv · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $3,738 · 1 · $7,477 | $1,253 · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | $1,272 · 0 · — | $1,397 · 2 · $5,587 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $2,696 · 0 · — | sin conv · 1 · $5,705 | $1,829 · 1 · $5,488 | $1,129 · 1 · $4,515 | $1,614 · 0 · — | $2,447 · 0 · — | sin conv · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,066 · 12 · $5,774 | $1,730 · 7 · $8,403 | $1,314 · 9 · $6,717 | $1,147 · 5 · $11,472 | $1,093 · 1 · $56,828 | $1,022 · 5 · $11,444 | $1,339 · 5 · $10,173 |
| Q58 · Motorizados - Q58 | $1,087 · 8 · $7,335 | $997 · 5 · $9,971 | $1,142 · 5 · $9,593 | $1,116 · 2 · $22,312 | $984 · 6 · $8,527 | $988 · 5 · $9,678 | $1,075 · 7 · $5,990 |
| Q58 · CAPI Nativo · Q58 MAX | $637 · 2 · $7,964 | $1,446 · 1 · $96,906 | $1,168 · 2 · $37,972 | $851 · 2 · $16,600 | $911 · 0 · — | $694 · 0 · — | $798 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | $4,524 · 0 · — | sin conv · 0 · — | $6,486 · 1 · $12,973 | $4,595 · 2 · $11,488 | $3,308 · 5 · $3,969 | $2,988 · 2 · $8,963 | $15,614 · 2 · $7,807 |
| Q58 · Domiciliarios - Expancion - Q58 | $569 · 0 · — | $613 · 0 · — | $475 · 1 · $13,771 | $383 · 1 · $12,262 | $542 · 0 · — | $652 · 1 · $11,083 | $459 · 0 · — |
| Q58 · Domiciliarios Q58 - | $1,942 · 3 · $5,180 | $1,972 · 1 · $11,831 | $1,062 · 2 · $6,374 | $1,357 · 3 · $3,618 | $1,808 · 0 · — | $1,030 · 4 · $2,833 | $1,641 · 1 · $11,489 |
| RADIO · RADIO - Seguridad / Negocios | $2,267 · 11 · $7,419 | $1,602 · 3 · $19,228 | $1,609 · 7 · $10,574 | $1,481 · 3 · $21,232 | $1,486 · 8 · $9,471 | $1,690 · 8 · $8,238 | $1,534 · 3 · $18,919 |
| RADIO · RADIO - Moteros | $1,537 · 2 · $9,222 | $1,812 · 2 · $9,058 | $2,461 · 0 · — | $1,344 · 1 · $17,468 | $1,145 · 1 · $20,614 | $1,645 · 1 · $18,099 | $1,564 · 2 · $7,821 |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $2,060 · 1 · $8,239 | $3,918 · 2 · $15,672 | $3,608 · 2 · $16,238 | $2,803 · 1 · $19,623 | $3,424 · 1 · $6,849 | $4,852 · 0 · — | sin conv · 0 · — |
| RADIO · RADIO - Fincas | $2,132 · 0 · — | $1,073 · 0 · — | $1,103 · 0 · — | $1,935 · 1 · $9,675 | $1,459 · 0 · — | $4,508 · 1 · $9,017 | $856 · 1 · $7,705 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $3,428 · 2 · $6,856 | $1,847 · 1 · $9,234 | $3,698 · 1 · $11,094 | $3,217 · 0 · — | $2,581 · 0 · — | $1,498 · 2 · $4,492 | $2,282 · 2 · $3,422 |
| V10 · CAPI Nativo · V10 2X | $1,520 · 9 · $5,404 | $3,009 · 3 · $22,067 | $2,189 · 13 · $6,229 | $2,146 · 24 · $7,870 | $2,194 · 20 · $6,033 | $2,028 · 10 · $7,098 | $1,581 · 7 · $8,808 |
| V10 · Motorizados - INTER | $740 · 6 · $10,360 | $941 · 7 · $8,331 | $914 · 4 · $12,571 | $791 · 8 · $4,943 | $915 · 4 · $13,270 | $984 · 5 · $8,856 | $928 · 9 · $4,639 |
| V10 · Domiciliarios VIDEO INTER - API | $932 · 5 · $10,817 | $1,155 · 8 · $7,365 | $925 · 8 · $6,244 | $1,057 · 7 · $6,494 | $802 · 11 · $4,736 | $1,267 · 4 · $12,350 | $1,127 · 5 · $7,663 |
| V10 · Domiciliarios - Expancion - INTER | $816 · 2 · $24,486 | $1,114 · 2 · $20,044 | $843 · 5 · $8,431 | $891 · 6 · $6,234 | $819 · 7 · $5,848 | $972 · 4 · $8,987 | $1,260 · 5 · $6,806 |
| V10 · Domiciliarios INTER - API | $741 · 3 · $15,565 | $998 · 3 · $12,647 | $699 · 2 · $17,830 | $676 · 0 · — | $573 · 2 · $19,210 | $624 · 1 · $33,696 | $658 · 1 · $29,619 |
| V10 · CAPI Nativo · V10 2X | $2,316 · 1 · $4,633 | sin conv · 0 · — | sin conv · 0 · — | $1,638 · 1 · $6,550 | $2,977 · 1 · $8,930 | $1,975 · 2 · $8,886 | $1,563 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $691 · 1 · $14,514 | $380 · 1 · $1,140 | $826 · 0 · — | — | sin conv · 0 · — | $2,295 · 0 · — | $660 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $712 · 2 · $3,560 | sin conv · 0 · — | $996 · 0 · — | $607 · 2 · $2,427 | sin conv · 0 · — | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | — | $510 · 0 · — | — | — | $2,165 · 0 · — | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — | $984 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · TEST Creativos - API | — | — | $794 · 0 · — | $2,282 · 0 · — | $936 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | $4,813 · 0 · — | $2,509 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |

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
