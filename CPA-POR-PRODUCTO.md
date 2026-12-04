# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-04 12:55 Bogota.** Ventana **2026-11-27 a 2026-12-03** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $980,272 | 1720 | 108 | **$9,077** | $570 | 6.28% | $13,146,000 |
| **Q58** | $1,046,006 | 1624 | 94 | **$11,128** | $644 | 5.79% | $14,453,900 |
| **RADIO** | $1,102,016 | 705 | 64 | **$17,219** | $1,563 | 9.08% | $10,126,000 |
| **IMPERMEABLE** | $766,323 | 985 | 66 | **$11,611** | $778 | 6.70% | $6,427,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$3,894,617** (99.1%) |
| gasto de anuncios sin pedidos en la ventana | $35,464 |
| anuncios clasificados por la forma de sus pedidos | 43 |
| anuncios con pedidos de MAS de un producto | 12 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Purchase · Impermeables | $21,370 | 6 |
| CAPI Purchase · Radios Baofeng BF-777S | $6,129 | 2 |
| CAPI Nativo · Radios Baofeng BF-777S | $2,149 | 2 |
| CAPI Purchase · Q58 MAX | $1,988 | 1 |
| CAPI Nativo · Q58 MAX | $1,773 | 0 |
| CAPI Nativo · V10 2X | $1,183 | 2 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $872 | 0 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249619832930390` -> {'V10': 204, 'Q58': 7}
- `120249894780920390` -> {'Q58': 111, 'V10': 2}
- `120249894780890390` -> {'Q58': 138, 'V10': 3}
- `120250016232010390` -> {'RADIO': 124, 'Q58': 4}
- `120249499375070390` -> {'IMPERMEABLE': 268, 'V10': 1}
- `120250027970510390` -> {'Q58': 70, 'IMPERMEABLE': 1}
- `120250016231990390` -> {'RADIO': 40, 'Q58': 1}
- `120249619720720390` -> {'V10': 162, 'Q58': 1}
- `120250532378390390` -> {'RADIO': 31, 'Q58': 1}
- `120249499411810390` -> {'IMPERMEABLE': 150, 'V10': 1}
- `120249619616140390` -> {'V10': 228, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-27 | $102,200 | 13 | $7,862 | $114,180 | 5 | $22,836 | $140,513 | 4 | $35,128 | $124,160 | 6 | $20,693 |
| 2026-11-28 | $106,578 | 8 | $13,322 | $104,225 | 10 | $10,422 | $135,089 | 10 | $13,509 | $113,180 | 8 | $14,148 |
| 2026-11-29 | $163,400 | 18 | $9,078 | $136,750 | 6 | $22,792 | $180,997 | 6 | $30,166 | $110,944 | 4 | $27,736 |
| 2026-11-30 | $148,168 | 18 | $8,232 | $129,076 | 20 | $6,454 | $159,342 | 10 | $15,934 | $100,575 | 11 | $9,143 |
| 2026-12-01 | $126,659 | 15 | $8,444 | $118,516 | 15 | $7,901 | $145,200 | 12 | $12,100 | $84,942 | 15 | $5,663 |
| 2026-12-02 | $151,605 | 17 | $8,918 | $139,923 | 13 | $10,763 | $164,113 | 14 | $11,722 | $97,872 | 8 | $12,234 |
| 2026-12-03 | $181,662 | 19 | $9,561 | $303,336 | 25 | $12,133 | $176,762 | 8 | $22,095 | $134,650 | 14 | $9,618 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $36,871 | **$27,756** | $9,077 | 🟢 3.1x | $2,017,347 |
| **Q58** | $41,061 | **$30,990** | $11,128 | 🟡 2.8x | $1,867,092 |
| **RADIO** | $56,905 | **$43,222** | $17,219 | 🟡 2.5x | $1,664,184 |
| **IMPERMEABLE** | $26,618 | **$19,840** | $11,611 | 🟡 1.7x | $543,116 |

**Utilidad de la ventana: $6,091,739** ($870,248/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-11-27 a 2026-11-30 · mitad 2: 2026-12-01 a 2026-12-03. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $201,400 | 258 | 23 | **$8,757** | 8.9% | $18,779 | 🟢 47% | $13,331 → $5,816 | 6.2% → 12.5% | $822 → $727 |
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $188,225 | 290 | 15 | **$12,548** | 5.2% | $20,480 | 🟡 61% | $25,998 → $7,657 | 3.0% → 7.1% | $770 → $543 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $145,610 | 177 | 6 | **$24,268** | 3.4% | $20,638 | 🔴 118% | $17,395 → $58,635 | 4.8% → 1.4% | $836 → $803 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $120,557 | 146 | 12 | **$10,046** | 8.2% | $20,617 | 🟢 49% | $8,443 → $14,856 | 9.4% → 6.0% | $792 → $891 |
| IMPERMEABLE | TEST Creativos - API · _Prueba social +50 clientes - Copia_ | $81,011 | 93 | 1 | **$81,011** | 1.1% | $17,281 | 🔴 469% | $61,926 → sin pedidos | 1.4% → 0.0% | $897 → $795 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $24,169 | 18 | 2 | **$12,084** | 11.1% | $22,733 | 🟡 53% | — → $12,084 | — → 11.1% | — → $1,343 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $4,530 | 3 | 1 | **$4,530** | 33.3% | $18,664 | 🟢 24% | — → $4,530 | — → 33.3% | — → $1,510 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $821 | 0 | 0 | **sin pedidos** | — | $19,840 | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $264,996 | 289 | 26 | **$10,192** | 9.0% | $31,991 | 🟢 32% | $15,171 → $7,080 | 6.5% → 11.9% | $985 → $839 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $236,942 | 678 | 16 | **$14,809** | 2.4% | $30,549 | 🟢 48% | $20,713 → $11,266 | 1.8% → 2.9% | $370 → $329 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $228,547 | 274 | 25 | **$9,142** | 9.1% | $30,830 | 🟢 30% | $8,405 → $10,248 | 11.1% → 7.2% | $934 → $737 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $153,966 | 246 | 10 | **$15,397** | 4.1% | $30,642 | 🟡 50% | — → $15,397 | — → 4.1% | — → $626 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $136,106 | 110 | 6 | **$22,684** | 5.5% | $30,570 | 🟡 74% | $20,543 → $26,966 | 5.7% → 5.0% | $1,174 → $1,348 |
| Q58 | CAPI Purchase · Q58 MAX · _CAPI · Q58 ACOMPAÑANTE_ | $25,449 | 27 | 1 | **$25,449** | 3.7% | $30,405 | 🔴 84% | — → $25,449 | — → 3.7% | — → $943 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $434,187 | 317 | 30 | **$14,473** | 9.5% | $39,099 | 🟢 37% | $15,636 → $13,310 | 9.0% → 9.9% | $1,413 → $1,322 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $352,096 | 192 | 22 | **$16,004** | 11.5% | $43,020 | 🟢 37% | $18,770 → $13,238 | 10.0% → 13.4% | $1,877 → $1,776 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $173,276 | 132 | 10 | **$17,328** | 7.6% | $53,266 | 🟢 33% | $49,290 → $9,337 | 2.4% → 16.7% | $1,174 → $1,556 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $111,972 | 61 | 4 | **$27,993** | 6.6% | $33,038 | 🔴 85% | $25,447 → $35,630 | 7.1% → 5.3% | $1,818 → $1,875 |
| RADIO | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · COMBO X4 SEGURIDAD ($169k)_ | $30,485 | 3 | 1 | **$30,485** | 33.3% | $47,706 | 🟡 64% | — → $30,485 | — → 33.3% | — → $10,162 |
| V10 | Motorizados - INTER · _LA RUTA_ | $278,796 | 445 | 27 | **$10,326** | 6.1% | $27,751 | 🟢 37% | $14,480 → $7,882 | 4.6% → 7.4% | $670 → $585 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $270,865 | 339 | 37 | **$7,321** | 10.9% | $27,619 | 🟢 27% | $6,259 → $9,280 | 11.8% → 9.6% | $740 → $887 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $218,874 | 536 | 15 | **$14,592** | 2.8% | $27,767 | 🟡 53% | $13,987 → $15,499 | 3.2% → 2.3% | $451 → $362 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $171,186 | 376 | 12 | **$14,266** | 3.2% | $27,828 | 🟡 51% | $10,890 → $24,393 | 4.3% → 1.8% | $467 → $441 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 COMBO DOS_ | $21,190 | 15 | 1 | **$21,190** | 6.7% | $27,317 | 🔴 78% | — → $21,190 | — → 6.7% | — → $1,413 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 CANSADO DE GRITAR_ | $8,686 | 4 | 1 | **$8,686** | 25.0% | $28,700 | 🟢 30% | — → $8,686 | — → 25.0% | — → $2,172 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $8,436 | 4 | 2 | **$4,218** | 50.0% | $27,723 | 🟢 15% | — → $4,218 | — → 50.0% | — → $2,109 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,239 | 1 | 1 | **$2,239** | 100.0% | $27,317 | 🟢 8% | $1,434 → sin pedidos | 100.0% → — | $1,434 → — |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER VIDEO_ | $20,222 | 4 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $5,056 |
| SIN PEDIDOS | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · MEGACOMBO X6 FINCAS ($229k)_ | $6,129 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $3,064 |
| SIN PEDIDOS | CAPI Purchase · Q58 MAX · _CAPI · Q58 SON DOS_ | $1,988 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $1,988 |
| SIN PEDIDOS | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $1,773 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | — → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $1,702 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $1,702 |
| SIN PEDIDOS | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $1,183 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $592 |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER FONDO AZUL_ | $1,148 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $574 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $482 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $447 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $447 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $390 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 11-27 | 11-28 | 11-29 | 11-30 | 12-01 | 12-02 | 12-03 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios - API | $749 · 1 · $35,219 | $1,050 · 2 · $16,273 | $813 · 1 · $27,632 | $723 · 5 · $4,916 | $566 · 7 · $3,152 | $704 · 2 · $11,976 | $908 · 5 · $7,082 |
| IMPERMEABLE · Domiciliarios VIDEO - API | $623 · 2 · $12,155 | $890 · 1 · $23,143 | $836 · 1 · $29,262 | $779 · 0 · — | $608 · 2 · $11,249 | $558 · 4 · $6,832 | $499 · 5 · $6,881 |
| IMPERMEABLE · Motorizados - API | $740 · 2 · $9,995 | $1,097 · 0 · — | $794 · 1 · $25,423 | $818 · 2 · $11,458 | $796 · 1 · $18,307 | $752 · 0 · — | $876 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $867 · 1 · $25,145 | $828 · 3 · $7,175 | $673 · 1 · $15,485 | $768 · 4 · $3,458 | $652 · 1 · $11,727 | $832 · 1 · $13,306 | $1,221 · 1 · $19,536 |
| IMPERMEABLE · TEST Creativos - API | $780 · 0 · — | $1,443 · 1 · $17,319 | $597 · 0 · — | $1,197 · 0 · — | $796 · 0 · — | $794 · 0 · — | — |
| IMPERMEABLE · TEST Creativos - API | — | — | — | — | — | $626 · 0 · — | $1,548 · 2 · $10,834 |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | — | — | — | — | $436 · 0 · — | $3,659 · 1 · $3,659 |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | — | — | — | — | sin conv · 0 · — | sin conv · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,195 · 2 · $15,534 | $1,262 · 1 · $31,545 | $967 · 0 · — | $779 · 7 · $6,236 | $702 · 3 · $12,632 | $789 · 5 · $6,939 | $1,100 · 8 · $5,087 |
| Q58 · Domiciliarios - Expancion - Q58 | $322 · 1 · $28,005 | $360 · 2 · $12,411 | $450 · 1 · $37,823 | $350 · 2 · $16,814 | $336 · 2 · $14,630 | $251 · 3 · $11,639 | $418 · 5 · $9,697 |
| Q58 · Motorizados - Q58 | $833 · 2 · $15,406 | $830 · 2 · $13,278 | $1,158 · 3 · $11,582 | $943 · 8 · $4,244 | $570 · 6 · $4,464 | $737 · 2 · $16,581 | $905 · 2 · $21,266 |
| Q58 · CAPI Nativo · Q58 MAX | — | — | — | — | — | $683 · 1 · $6,144 | $624 · 9 · $16,425 |
| Q58 · Domiciliarios Q58 - | $1,279 · 0 · — | $1,775 · 3 · $7,101 | $749 · 1 · $18,733 | $1,274 · 0 · — | $864 · 1 · $15,547 | $1,122 · 1 · $14,583 | $2,645 · 0 · — |
| Q58 · CAPI Purchase · Q58 MAX | — | — | — | — | $1,505 · 0 · — | $821 · 1 · $16,419 | — |
| RADIO · RADIO - Seguridad / Negocios | $1,550 · 0 · — | $1,370 · 5 · $9,861 | $1,494 · 4 · $18,302 | $1,279 · 6 · $10,662 | $1,042 · 6 · $10,417 | $1,566 · 4 · $13,700 | $1,470 · 5 · $16,468 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,698 · 3 · $16,417 | $1,566 · 4 · $10,959 | $2,482 · 2 · $29,782 | $1,856 · 2 · $26,912 | $1,484 · 7 · $6,573 | $2,046 · 4 · $11,252 | $1,883 · 0 · — |
| RADIO · RADIO - Fincas | $1,748 · 0 · — | $1,009 · 0 · — | $1,023 · 1 · $32,746 | $1,247 · 1 · $27,433 | $1,813 · 1 · $23,571 | $1,075 · 5 · $4,729 | $2,114 · 2 · $13,739 |
| RADIO · RADIO - Moteros | $2,398 · 1 · $23,978 | $2,070 · 1 · $22,773 | $1,407 · 0 · — | $1,411 · 1 · $14,113 | $1,188 · 1 · $10,695 | $2,519 · 0 · — | $2,468 · 0 · — |
| RADIO · CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | sin conv · 0 · — | $9,354 · 1 · $28,062 | — |
| V10 · Motorizados - INTER | $660 · 1 · $26,401 | $550 · 3 · $10,624 | $815 · 1 · $44,800 | $662 · 5 · $8,345 | $535 · 5 · $7,278 | $568 · 6 · $6,252 | $633 · 6 · $10,016 |
| V10 · Domiciliarios - Expancion - INTER | $1,013 · 4 · $7,849 | $655 · 2 · $14,417 | $699 · 9 · $5,359 | $708 · 9 · $4,640 | $786 · 3 · $10,483 | $841 · 5 · $7,400 | $1,004 · 5 · $10,438 |
| V10 · Domiciliarios INTER - API | $465 · 3 · $8,521 | $531 · 1 · $25,489 | $424 · 3 · $13,152 | $426 · 2 · $17,686 | $357 · 2 · $13,014 | $329 · 1 · $32,546 | $405 · 3 · $11,472 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $403 · 3 · $6,185 | $421 · 0 · — | $493 · 4 · $7,642 | $531 · 2 · $14,328 | $462 · 1 · $22,168 | $403 · 1 · $23,772 | $462 · 1 · $27,239 |
| V10 · CAPI Purchase · V10 2X | — | — | — | — | sin conv · 0 · — | $1,136 · 1 · $17,040 | — |
| V10 · CAPI Purchase · V10 2X | — | — | — | — | $2,028 · 1 · $6,084 | $2,602 · 0 · — | — |
| V10 · CAPI Nativo · V10 2X | — | — | — | — | — | $937 · 0 · — | $2,500 · 2 · $3,750 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $155 · 1 · $155 | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | — | — | — | $3,405 · 0 · — | $6,706 · 0 · — | — |
| SIN PEDIDOS · CAPI Purchase · Radios Baofeng BF-777S | — | — | — | — | sin conv · 0 · — | $1,964 · 0 · — | — |
| SIN PEDIDOS · CAPI Purchase · Q58 MAX | — | — | — | — | sin conv · 0 · — | $505 · 0 · — | — |
| SIN PEDIDOS · CAPI Nativo · Q58 MAX | — | — | — | — | — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | — | sin conv · 0 · — | $1,481 · 0 · — |
| SIN PEDIDOS · CAPI Nativo · V10 2X | — | — | — | — | — | sin conv · 0 · — | $511 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | — | — | — | — | $451 · 0 · — | $697 · 0 · — | — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | — | — | — | — | — | sin conv · 0 · — | $439 · 0 · — |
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
