# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-08 16:20 Bogota.** Ventana **2026-12-01 a 2026-12-07** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,123,391 | 1598 | 129 | **$8,708** | $703 | 8.07% | $15,769,900 |
| **Q58** | $1,332,959 | 1883 | 134 | **$9,947** | $708 | 7.12% | $20,550,900 |
| **RADIO** | $1,050,040 | 592 | 58 | **$18,104** | $1,774 | 9.80% | $9,442,000 |
| **IMPERMEABLE** | $827,422 | 1018 | 97 | **$8,530** | $813 | 9.53% | $9,575,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,333,812** (98.3%) |
| gasto de anuncios sin pedidos en la ventana | $72,819 |
| anuncios clasificados por la forma de sus pedidos | 44 |
| anuncios con pedidos de MAS de un producto | 16 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Purchase · Impermeables | $21,370 | 7 |
| CAPI Nativo · V10 2X | $14,217 | 5 |
| CAPI Nativo · Q58 MAX | $13,228 | 1 |
| CAPI Nativo · Radios Baofeng BF-777S | $11,347 | 2 |
| CAPI Purchase · Radios Baofeng BF-777S | $6,129 | 2 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $4,540 | 6 |
| CAPI Purchase · Q58 MAX | $1,988 | 1 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249894780920390` -> {'Q58': 131, 'V10': 2}
- `120249619720720390` -> {'V10': 174, 'Q58': 1}
- `120249894780890390` -> {'Q58': 161, 'V10': 3}
- `120249619947220390` -> {'V10': 185, 'Q58': 1}
- `120249894780900390` -> {'Q58': 95, 'V10': 1}
- `120249619832930390` -> {'V10': 219, 'Q58': 7}
- `120250016232010390` -> {'RADIO': 142, 'Q58': 6}
- `120249499375070390` -> {'IMPERMEABLE': 278, 'V10': 1}
- `120250532588470390` -> {'V10': 34, 'Q58': 1}
- `120250532378390390` -> {'RADIO': 35, 'Q58': 2}
- `120250016231990390` -> {'Q58': 2, 'RADIO': 39}
- `120249499411810390` -> {'IMPERMEABLE': 160, 'V10': 1}
- `120250027970510390` -> {'Q58': 80, 'IMPERMEABLE': 1}
- `120250722450280390` -> {'Q58': 1, 'RADIO': 1}
- `120249619616140390` -> {'V10': 228, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-01 | $126,659 | 15 | $8,444 | $118,516 | 15 | $7,901 | $145,200 | 11 | $13,200 | $84,942 | 15 | $5,663 |
| 2026-12-02 | $151,605 | 16 | $9,475 | $140,144 | 13 | $10,780 | $164,113 | 13 | $12,624 | $97,872 | 8 | $12,234 |
| 2026-12-03 | $181,867 | 19 | $9,572 | $305,198 | 24 | $12,717 | $177,021 | 7 | $25,289 | $134,714 | 13 | $10,363 |
| 2026-12-04 | $127,044 | 16 | $7,940 | $182,005 | 25 | $7,280 | $122,297 | 6 | $20,383 | $93,865 | 11 | $8,533 |
| 2026-12-05 | $159,510 | 22 | $7,250 | $197,926 | 22 | $8,997 | $135,312 | 11 | $12,301 | $118,266 | 11 | $10,751 |
| 2026-12-06 | $195,615 | 19 | $10,296 | $203,075 | 18 | $11,282 | $157,039 | 1 | $157,039 | $159,499 | 25 | $6,380 |
| 2026-12-07 | $181,091 | 22 | $8,231 | $186,095 | 17 | $10,947 | $149,058 | 9 | $16,562 | $138,264 | 14 | $9,876 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,064 | **$27,905** | $8,708 | 🟢 3.2x | $2,476,325 |
| **Q58** | $40,981 | **$30,929** | $9,947 | 🟢 3.1x | $2,811,484 |
| **RADIO** | $58,495 | **$44,450** | $18,104 | 🟡 2.5x | $1,528,032 |
| **IMPERMEABLE** | $26,753 | **$19,944** | $8,530 | 🟡 2.3x | $1,107,185 |

**Utilidad de la ventana: $7,923,026** ($1,131,861/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-01 a 2026-12-04 · mitad 2: 2026-12-05 a 2026-12-07. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $196,947 | 329 | 25 | **$7,878** | 7.6% | $20,607 | 🟢 38% | $7,046 → $9,126 | 8.1% → 7.0% | $568 → $638 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $181,078 | 244 | 22 | **$8,231** | 9.0% | $18,155 | 🟢 45% | $6,346 → $13,258 | 11.7% → 5.6% | $741 → $743 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $123,927 | 176 | 11 | **$11,266** | 6.2% | $19,890 | 🟡 57% | $71,983 → $5,194 | 1.0% → 13.0% | $727 → $675 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $99,138 | 115 | 8 | **$12,392** | 7.0% | $19,545 | 🟡 63% | $19,234 → $8,287 | 4.9% → 9.3% | $946 → $767 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $92,212 | 46 | 11 | **$8,383** | 23.9% | $21,793 | 🟢 38% | $4,463 → $9,853 | 30.0% → 22.2% | $1,339 → $2,190 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $91,590 | 77 | 7 | **$13,084** | 9.1% | $19,107 | 🟡 68% | $19,688 → $10,443 | 5.6% → 12.2% | $1,094 → $1,274 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $23,445 | 7 | 3 | **$7,815** | 42.9% | $17,717 | 🟢 44% | $1,323 → $20,799 | 100.0% → 20.0% | $1,323 → $4,160 |
| IMPERMEABLE | TEST Creativos - API · _Prueba social +50 clientes - Copia_ | $19,085 | 24 | 0 | **sin pedidos** | 0.0% | $19,944 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $795 → — |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $421,465 | 623 | 29 | **$14,533** | 4.7% | $30,428 | 🟢 48% | $16,694 → $12,516 | 3.6% → 6.4% | $599 → $806 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $261,912 | 250 | 36 | **$7,275** | 14.4% | $31,560 | 🟢 23% | $6,458 → $8,560 | 13.6% → 15.9% | $877 → $1,362 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $245,783 | 273 | 27 | **$9,103** | 9.9% | $30,865 | 🟢 29% | $8,679 → $9,633 | 8.9% → 11.5% | $770 → $1,112 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $245,254 | 627 | 20 | **$12,263** | 3.2% | $30,579 | 🟢 40% | $10,223 → $17,022 | 3.3% → 2.9% | $342 → $491 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $114,651 | 80 | 6 | **$19,108** | 7.5% | $30,161 | 🟡 63% | $17,238 → $22,849 | 8.0% → 6.7% | $1,379 → $1,523 |
| Q58 | CAPI Purchase · Q58 MAX · _CAPI · Q58 ACOMPAÑANTE_ | $25,449 | 27 | 1 | **$25,449** | 3.7% | $30,405 | 🔴 84% | $25,449 → — | 3.7% → — | $943 → — |
| Q58 | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $18,445 | 3 | 2 | **$9,222** | 66.7% | $7,885 | 🔴 117% | sin pedidos → $8,044 | 0.0% → 100.0% | $2,358 → $8,044 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $467,584 | 304 | 33 | **$14,169** | 10.9% | $43,501 | 🟢 33% | $16,922 → $11,875 | 8.3% → 14.6% | $1,402 → $1,738 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $306,269 | 137 | 16 | **$19,142** | 11.7% | $43,257 | 🟢 44% | $14,096 → $41,005 | 14.3% → 6.5% | $2,014 → $2,674 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $164,152 | 108 | 8 | **$20,519** | 7.4% | $54,416 | 🟢 38% | $13,703 → $68,234 | 12.3% → 2.0% | $1,683 → $1,338 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $81,550 | 40 | 3 | **$27,183** | 7.5% | $36,489 | 🟡 74% | $22,569 → $36,412 | 6.9% → 9.1% | $1,556 → $3,310 |
| RADIO | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · COMBO X4 SEGURIDAD ($169k)_ | $30,485 | 3 | 1 | **$30,485** | 33.3% | $47,706 | 🟡 64% | $30,485 → — | 33.3% → — | $10,162 → — |
| V10 | Motorizados - INTER · _LA RUTA_ | $303,681 | 440 | 43 | **$7,062** | 9.8% | $27,920 | 🟢 25% | $6,838 → $7,373 | 9.0% → 11.0% | $617 → $814 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $299,170 | 300 | 31 | **$9,651** | 10.3% | $28,434 | 🟢 34% | $9,047 → $10,383 | 10.1% → 10.7% | $910 → $1,110 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $203,738 | 463 | 16 | **$12,734** | 3.5% | $27,768 | 🟢 46% | $19,319 → $8,783 | 2.1% → 5.8% | $398 → $511 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $161,561 | 308 | 14 | **$11,540** | 4.5% | $27,740 | 🟢 42% | $15,173 → $8,816 | 3.2% → 6.8% | $479 → $598 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $122,911 | 67 | 12 | **$10,243** | 17.9% | $27,553 | 🟢 37% | $8,092 → $10,959 | 21.4% → 17.0% | $1,734 → $1,861 |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 COMBO DOS_ | $21,190 | 15 | 1 | **$21,190** | 6.7% | $27,317 | 🔴 78% | $21,190 → — | 6.7% → — | $1,413 → — |
| V10 | CAPI Purchase · V10 2X · _CAPI · V10 CANSADO DE GRITAR_ | $8,686 | 4 | 1 | **$8,686** | 25.0% | $28,700 | 🟢 30% | $8,686 → — | 25.0% → — | $2,172 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,454 | 1 | 0 | **sin pedidos** | 0.0% | $27,905 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,143 |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER VIDEO_ | $20,222 | 5 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → 0.0% | $5,056 → $0 |
| SIN PEDIDOS | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $14,217 | 5 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $1,522 → $3,725 |
| SIN PEDIDOS | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $13,228 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $9,646 |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $11,347 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $1,385 → $9,962 |
| SIN PEDIDOS | CAPI Purchase · Radios Baofeng BF-777S · _CAPI · MEGACOMBO X6 FINCAS ($229k)_ | $6,129 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $3,064 → — |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $2,978 | 5 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $459 → $630 |
| SIN PEDIDOS | CAPI Purchase · Q58 MAX · _CAPI · Q58 SON DOS_ | $1,988 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $1,988 → — |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $1,562 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,003 |
| SIN PEDIDOS | CAPI Purchase · Impermeables · _CAPI · IMPER FONDO AZUL_ | $1,148 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $574 → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-01 | 12-02 | 12-03 | 12-04 | 12-05 | 12-06 | 12-07 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $608 · 2 · $11,249 | $558 · 4 · $6,832 | $499 · 5 · $6,887 | $691 · 4 · $5,356 | $679 · 0 · — | $643 · 8 · $4,258 | $599 · 2 · $14,676 |
| IMPERMEABLE · Domiciliarios - API | $566 · 7 · $3,152 | $704 · 2 · $11,976 | $908 · 4 · $8,857 | $803 · 3 · $6,695 | $721 · 0 · — | $677 · 4 · $7,950 | $876 · 2 · $12,704 |
| IMPERMEABLE · Motorizados - API | $796 · 1 · $18,307 | $752 · 0 · — | $876 · 0 · — | $513 · 0 · — | $762 · 6 · $2,538 | $582 · 2 · $9,604 | $729 · 2 · $8,753 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $652 · 1 · $11,727 | $832 · 1 · $13,306 | $1,221 · 1 · $19,540 | $1,194 · 0 · — | $668 · 0 · — | $715 · 3 · $5,719 | $1,021 · 2 · $6,128 |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | $436 · 0 · — | $3,668 · 1 · $3,668 | $1,264 · 2 · $4,425 | $1,415 · 2 · $9,902 | $3,508 · 3 · $10,523 | $2,111 · 3 · $9,150 |
| IMPERMEABLE · TEST Creativos - API | — | $626 · 0 · — | $1,548 · 2 · $10,834 | $845 · 0 · — | $1,282 · 1 · $17,951 | $1,626 · 3 · $6,505 | $983 · 1 · $14,750 |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | sin conv · 0 · — | sin conv · 0 · — | $912 · 2 · $912 | $3,066 · 1 · $3,066 | $2,063 · 0 · — | $11,545 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $796 · 0 · — | $794 · 0 · — | — | — | — | — | — |
| Q58 · CAPI Nativo · Q58 MAX | — | $683 · 1 · $6,144 | $625 · 9 · $16,454 | $552 · 4 · $19,874 | $659 · 7 · $12,700 | $921 · 4 · $14,503 | $1,167 · 4 · $10,208 |
| Q58 · Domiciliarios VIDEO Q58 - | $702 · 3 · $12,632 | $789 · 5 · $6,939 | $1,101 · 8 · $5,090 | $1,065 · 6 · $4,794 | $1,718 · 5 · $5,496 | $1,214 · 5 · $9,229 | $1,359 · 4 · $11,553 |
| Q58 · Motorizados - Q58 | $570 · 6 · $4,464 | $737 · 2 · $16,581 | $906 · 2 · $21,289 | $922 · 5 · $5,533 | $793 · 6 · $5,552 | $1,120 · 5 · $8,067 | $1,614 · 1 · $41,953 |
| Q58 · Domiciliarios - Expancion - Q58 | $336 · 2 · $14,630 | $251 · 3 · $11,639 | $418 · 4 · $12,132 | $395 · 5 · $6,083 | $449 · 1 · $30,561 | $470 · 3 · $13,329 | $574 · 2 · $15,793 |
| Q58 · Domiciliarios Q58 - | $864 · 1 · $15,547 | $1,122 · 1 · $14,583 | $2,645 · 0 · — | $1,502 · 2 · $7,508 | $1,725 · 0 · — | $1,513 · 0 · — | $1,353 · 2 · $6,765 |
| Q58 · CAPI Purchase · Q58 MAX | $1,505 · 0 · — | $821 · 1 · $16,419 | — | — | — | — | — |
| Q58 · CAPI Nativo · Radios Baofeng BF-777S | — | sin conv · 0 · — | $1,481 · 0 · — | sin conv · 0 · — | sin conv · 2 · $1,076 | $1,951 · 0 · — | $11,984 · 0 · — |
| RADIO · RADIO - Seguridad / Negocios | $1,042 · 6 · $10,417 | $1,566 · 4 · $13,700 | $1,473 · 4 · $20,625 | $1,801 · 1 · $54,032 | $1,429 · 8 · $8,573 | $2,047 · 2 · $34,795 | $1,843 · 8 · $9,446 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,484 · 6 · $7,668 | $2,046 · 4 · $11,252 | $1,885 · 0 · — | $4,173 · 3 · $12,520 | $2,989 · 1 · $38,856 | $2,451 · 0 · — | $2,685 · 2 · $18,792 |
| RADIO · RADIO - Fincas | $1,813 · 1 · $23,571 | $1,075 · 4 · $5,912 | $2,116 · 2 · $13,751 | $2,355 · 0 · — | $934 · 0 · — | $1,690 · 0 · — | $1,501 · 1 · $22,521 |
| RADIO · RADIO - Moteros | $1,188 · 1 · $10,695 | $2,519 · 0 · — | $2,468 · 0 · — | $950 · 1 · $9,505 | $3,065 · 1 · $9,195 | $2,306 · 0 · — | $6,692 · 0 · — |
| RADIO · CAPI Purchase · Radios Baofeng BF-777S | sin conv · 0 · — | $9,354 · 1 · $28,062 | — | — | — | — | — |
| V10 · Motorizados - INTER | $535 · 5 · $7,278 | $568 · 6 · $6,252 | $633 · 6 · $10,018 | $770 · 8 · $4,619 | $826 · 3 · $11,012 | $918 · 7 · $7,215 | $723 · 8 · $6,148 |
| V10 · Domiciliarios - Expancion - INTER | $786 · 3 · $10,483 | $841 · 4 · $9,250 | $1,005 · 5 · $10,451 | $1,003 · 5 · $6,620 | $879 · 4 · $10,105 | $1,091 · 4 · $11,458 | $1,375 · 6 · $9,853 |
| V10 · Domiciliarios INTER - API | $357 · 2 · $13,014 | $329 · 1 · $32,546 | $405 · 3 · $11,483 | $673 · 0 · — | $457 · 7 · $3,725 | $508 · 1 · $34,560 | $579 · 2 · $13,597 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $462 · 1 · $22,168 | $403 · 1 · $23,772 | $463 · 1 · $27,327 | $740 · 3 · $5,923 | $554 · 4 · $4,845 | $633 · 2 · $13,620 | $598 · 2 · $11,952 |
| V10 · CAPI Nativo · V10 2X | — | $937 · 0 · — | $2,502 · 2 · $3,753 | $1,583 · 1 · $15,834 | $1,603 · 3 · $13,357 | $1,954 · 4 · $9,283 | $2,381 · 2 · $10,716 |
| V10 · CAPI Purchase · V10 2X | sin conv · 0 · — | $1,136 · 1 · $17,040 | — | — | — | — | — |
| V10 · CAPI Purchase · V10 2X | $2,028 · 1 · $6,084 | $2,602 · 0 · — | — | — | — | — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $347 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | $3,405 · 0 · — | $6,706 · 0 · — | — | — | — | — | — |
| SIN PEDIDOS · CAPI Nativo · V10 2X | — | sin conv · 0 · — | $511 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $1,316 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Q58 MAX | — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $3,505 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | — | sin conv · 0 · — | $439 · 0 · — | sin conv · 0 · — | $1,259 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Radios Baofeng BF-777S | sin conv · 0 · — | $1,964 · 0 · — | — | — | — | — | — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $269 · 0 · — | $319 · 0 · — | $1,511 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Q58 MAX | sin conv · 0 · — | $505 · 0 · — | — | — | — | — | — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | $326 · 0 · — |
| SIN PEDIDOS · CAPI Purchase · Impermeables | $451 · 0 · — | $697 · 0 · — | — | — | — | — | — |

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
