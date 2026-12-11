# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-10 21:35 Bogota.** Ventana **2026-12-03 a 2026-12-09** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,247,336 | 1607 | 132 | **$9,450** | $776 | 8.21% | $16,046,900 |
| **Q58** | $1,447,594 | 1870 | 141 | **$10,267** | $774 | 7.54% | $21,388,000 |
| **RADIO** | $1,081,606 | 548 | 52 | **$20,800** | $1,974 | 9.49% | $8,588,000 |
| **IMPERMEABLE** | $934,692 | 1046 | 94 | **$9,944** | $894 | 8.99% | $9,298,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,711,228** (98.8%) |
| gasto de anuncios sin pedidos en la ventana | $59,089 |
| anuncios clasificados por la forma de sus pedidos | 45 |
| anuncios con pedidos de MAS de un producto | 16 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · V10 2X | $26,233 | 5 |
| CAPI Nativo · Radios Baofeng BF-777S | $25,895 | 3 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $6,961 | 9 |
| CAPI Purchase · Impermeables | $0 | 1 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250532378390390` -> {'RADIO': 40, 'Q58': 3}
- `120250027970510390` -> {'Q58': 86, 'IMPERMEABLE': 1}
- `120249619832930390` -> {'V10': 229, 'Q58': 7}
- `120249894780890390` -> {'Q58': 172, 'V10': 4}
- `120249619720720390` -> {'V10': 182, 'Q58': 1}
- `120250016232010390` -> {'RADIO': 152, 'Q58': 7}
- `120249894780920390` -> {'Q58': 143, 'V10': 2}
- `120250722450280390` -> {'RADIO': 4, 'Q58': 1}
- `120249499375070390` -> {'IMPERMEABLE': 281, 'V10': 1}
- `120250016231990390` -> {'RADIO': 40, 'Q58': 2}
- `120249894780900390` -> {'Q58': 98, 'V10': 1}
- `120249619947220390` -> {'V10': 192, 'Q58': 2}
- `120250532588470390` -> {'V10': 34, 'Q58': 1}
- `120249499411810390` -> {'IMPERMEABLE': 161, 'V10': 1}
- `120249619616140390` -> {'V10': 228, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-03 | $181,867 | 19 | $9,572 | $305,151 | 24 | $12,715 | $178,502 | 7 | $25,500 | $134,714 | 13 | $10,363 |
| 2026-12-04 | $127,044 | 16 | $7,940 | $183,158 | 25 | $7,326 | $122,953 | 6 | $20,492 | $93,865 | 11 | $8,533 |
| 2026-12-05 | $159,510 | 22 | $7,250 | $198,765 | 22 | $9,035 | $137,464 | 11 | $12,497 | $118,266 | 11 | $10,751 |
| 2026-12-06 | $195,615 | 19 | $10,296 | $204,646 | 18 | $11,369 | $158,990 | 1 | $158,990 | $159,509 | 25 | $6,380 |
| 2026-12-07 | $181,164 | 21 | $8,627 | $177,357 | 17 | $10,433 | $161,220 | 9 | $17,913 | $138,295 | 14 | $9,878 |
| 2026-12-08 | $182,675 | 13 | $14,052 | $178,457 | 18 | $9,914 | $138,288 | 10 | $13,829 | $138,947 | 17 | $8,173 |
| 2026-12-09 | $219,461 | 22 | $9,976 | $200,060 | 17 | $11,768 | $184,189 | 8 | $23,024 | $151,096 | 3 | $50,365 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,128 | **$27,954** | $9,450 | 🟡 3.0x | $2,442,600 |
| **Q58** | $40,395 | **$30,476** | $10,267 | 🟡 3.0x | $2,849,483 |
| **RADIO** | $58,689 | **$44,599** | $20,800 | 🟡 2.1x | $1,237,529 |
| **IMPERMEABLE** | $26,538 | **$19,779** | $9,944 | 🟡 2.0x | $924,493 |

**Utilidad de la ventana: $7,454,106** ($1,064,872/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-03 a 2026-12-06 · mitad 2: 2026-12-07 a 2026-12-09. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $203,682 | 343 | 23 | **$8,856** | 6.7% | $20,124 | 🟢 44% | $6,928 → $14,318 | 8.8% → 4.0% | $607 → $577 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $189,117 | 248 | 16 | **$11,820** | 6.5% | $18,078 | 🟡 65% | $9,969 → $15,892 | 7.7% → 4.7% | $772 → $750 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $163,041 | 69 | 17 | **$9,591** | 24.6% | $21,801 | 🟢 44% | $7,988 → $11,015 | 25.8% → 23.7% | $2,061 → $2,609 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $116,697 | 170 | 11 | **$10,609** | 6.5% | $20,016 | 🟡 53% | $8,381 → $16,550 | 7.9% → 4.3% | $664 → $720 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $112,879 | 97 | 7 | **$16,126** | 7.2% | $19,107 | 🔴 84% | $12,390 → $38,541 | 10.3% → 2.6% | $1,282 → $988 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $93,968 | 108 | 7 | **$13,424** | 6.5% | $17,635 | 🔴 76% | $15,462 → $10,706 | 5.8% → 7.7% | $896 → $824 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $55,308 | 11 | 3 | **$18,436** | 27.3% | $17,717 | 🔴 104% | $3,930 → sin pedidos | 50.0% → 0.0% | $1,965 → $8,704 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $500,272 | 670 | 30 | **$16,676** | 4.5% | $30,421 | 🟡 55% | $15,604 → $20,964 | 4.1% → 6.6% | $647 → $1,382 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $282,294 | 257 | 44 | **$6,416** | 17.1% | $30,621 | 🟢 21% | $5,963 → $6,959 | 20.3% → 14.4% | $1,213 → $1,001 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $272,058 | 285 | 28 | **$9,716** | 9.8% | $31,020 | 🟢 31% | $7,994 → $12,816 | 11.6% → 7.7% | $928 → $986 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $259,905 | 593 | 18 | **$14,439** | 3.0% | $30,515 | 🟢 47% | $11,499 → $22,083 | 3.8% → 2.0% | $432 → $447 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $109,439 | 63 | 7 | **$15,634** | 11.1% | $30,323 | 🟡 52% | $35,498 → $7,688 | 5.1% → 20.8% | $1,820 → $1,602 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $23,626 | 1 | 1 | **$23,626** | 100.0% | $30,405 | 🔴 78% | sin pedidos → $13,887 | 0.0% → — | $9,739 → — |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $493,116 | 286 | 34 | **$14,503** | 11.9% | $44,474 | 🟢 33% | $18,314 → $11,495 | 8.9% → 16.1% | $1,635 → $1,851 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $285,754 | 120 | 11 | **$25,978** | 9.2% | $42,845 | 🟡 61% | $44,418 → $15,440 | 5.7% → 14.0% | $2,538 → $2,162 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $157,653 | 99 | 3 | **$52,551** | 3.0% | $54,594 | 🔴 96% | $47,207 → $63,239 | 3.4% → 2.4% | $1,628 → $1,542 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $83,355 | 36 | 3 | **$27,785** | 8.3% | $30,405 | 🔴 91% | $22,438 → $38,480 | 8.3% → 8.3% | $1,870 → $3,207 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $61,728 | 7 | 2 | **$30,864** | 28.6% | $7,885 | 🔴 391% | $3,120 → sin pedidos | 100.0% → 0.0% | $3,120 → $11,098 |
| V10 | Motorizados - INTER · _LA RUTA_ | $339,445 | 443 | 41 | **$8,279** | 9.3% | $28,035 | 🟢 30% | $7,525 → $9,344 | 10.1% → 8.3% | $759 → $775 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $330,731 | 346 | 31 | **$10,669** | 9.0% | $28,434 | 🟢 38% | $9,533 → $12,241 | 10.4% → 7.5% | $992 → $920 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $212,802 | 434 | 19 | **$11,200** | 4.4% | $27,817 | 🟢 40% | $10,724 → $11,854 | 4.5% → 4.2% | $483 → $499 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $199,041 | 104 | 20 | **$9,952** | 19.2% | $27,843 | 🟢 36% | $10,054 → $9,850 | 17.5% → 21.3% | $1,764 → $2,096 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $161,181 | 277 | 13 | **$12,399** | 4.7% | $27,929 | 🟢 44% | $9,172 → $23,155 | 6.2% → 2.6% | $570 → $599 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $4,136 | 3 | 0 | **sin pedidos** | 0.0% | $27,954 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $1,607 → $1,264 |
| SIN PEDIDOS | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $26,233 | 5 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $2,124 → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $25,895 | 3 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $2,798 → $20,298 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $5,605 | 8 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $565 → $927 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $1,356 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $373 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-03 | 12-04 | 12-05 | 12-06 | 12-07 | 12-08 | 12-09 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $499 · 5 · $6,887 | $691 · 4 · $5,356 | $679 · 0 · — | $643 · 8 · $4,258 | $599 · 2 · $14,678 | $439 · 4 · $5,820 | $708 · 0 · — |
| IMPERMEABLE · Domiciliarios - API | $908 · 4 · $8,857 | $803 · 3 · $6,695 | $721 · 0 · — | $677 · 4 · $7,950 | $876 · 2 · $12,704 | $517 · 3 · $7,576 | $949 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | $3,668 · 1 · $3,668 | $1,264 · 2 · $4,425 | $1,415 · 2 · $9,902 | $3,509 · 3 · $10,527 | $2,112 · 3 · $9,153 | $2,523 · 5 · $8,074 | $3,479 · 1 · $31,309 |
| IMPERMEABLE · Motorizados - API | $876 · 0 · — | $513 · 0 · — | $762 · 6 · $2,538 | $582 · 2 · $9,604 | $730 · 2 · $8,754 | $712 · 1 · $12,810 | $716 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $1,548 · 2 · $10,834 | $845 · 0 · — | $1,282 · 1 · $17,951 | $1,626 · 3 · $6,505 | $983 · 1 · $14,750 | $814 · 0 · — | $1,142 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $1,221 · 1 · $19,540 | $1,194 · 0 · — | $668 · 0 · — | $715 · 3 · $5,719 | $1,022 · 2 · $6,129 | $727 · 1 · $7,996 | $742 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | sin conv · 0 · — | $912 · 2 · $912 | $3,066 · 1 · $3,066 | $2,063 · 0 · — | $11,557 · 0 · — | $11,406 · 0 · — | $4,574 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | $625 · 9 · $16,454 | $552 · 4 · $19,874 | $659 · 7 · $12,700 | $921 · 4 · $14,503 | $1,168 · 4 · $10,216 | $1,278 · 1 · $53,674 | $2,232 · 1 · $31,242 |
| Q58 · Domiciliarios VIDEO Q58 - | $1,101 · 8 · $5,090 | $1,065 · 6 · $4,794 | $1,718 · 5 · $5,496 | $1,214 · 5 · $9,229 | $1,360 · 4 · $11,564 | $839 · 9 · $4,384 | $922 · 7 · $7,640 |
| Q58 · Motorizados - Q58 | $906 · 2 · $21,289 | $922 · 5 · $5,533 | $793 · 6 · $5,552 | $1,121 · 5 · $8,069 | $1,614 · 1 · $41,953 | $683 · 5 · $7,508 | $993 · 4 · $12,167 |
| Q58 · Domiciliarios - Expancion - Q58 | $418 · 4 · $12,132 | $395 · 5 · $6,083 | $449 · 1 · $30,561 | $470 · 3 · $13,329 | $575 · 2 · $15,802 | $405 · 0 · — | $414 · 3 · $15,466 |
| Q58 · Domiciliarios Q58 - | $2,645 · 0 · — | $1,502 · 2 · $7,508 | $1,725 · 0 · — | $1,514 · 0 · — | $1,353 · 2 · $6,765 | $1,155 · 3 · $3,465 | $2,903 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $3,505 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 1 · $5,757 |
| RADIO · RADIO - Seguridad / Negocios | $1,473 · 4 · $20,625 | $1,801 · 1 · $54,032 | $1,429 · 8 · $8,573 | $2,047 · 2 · $34,795 | $1,844 · 8 · $9,451 | $1,937 · 6 · $10,008 | $1,799 · 5 · $16,551 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,885 · 0 · — | $4,173 · 3 · $12,520 | $2,989 · 1 · $38,856 | $2,451 · 0 · — | $2,686 · 2 · $18,802 | $1,333 · 1 · $27,992 | $2,833 · 4 · $10,622 |
| RADIO · RADIO - Fincas | $2,116 · 2 · $13,751 | $2,355 · 0 · — | $934 · 0 · — | $1,690 · 0 · — | $1,502 · 1 · $22,530 | $1,162 · 0 · — | $2,037 · 0 · — |
| RADIO · RADIO - Moteros | $2,468 · 0 · — | $950 · 1 · $9,505 | $3,065 · 1 · $9,195 | $2,306 · 0 · — | $6,704 · 0 · — | $1,796 · 1 · $10,776 | $3,574 · 0 · — |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $1,481 · 0 · — | sin conv · 0 · — | sin conv · 2 · $1,076 | $1,951 · 0 · — | $12,073 · 0 · — | $23,211 · 0 · — | $6,735 · 0 · — |
| V10 · Motorizados - INTER | $633 · 6 · $10,018 | $770 · 8 · $4,619 | $826 · 3 · $11,012 | $918 · 7 · $7,215 | $723 · 8 · $6,148 | $761 · 3 · $16,999 | $838 · 6 · $9,778 |
| V10 · Domiciliarios - Expancion - INTER | $1,005 · 5 · $10,451 | $1,003 · 5 · $6,620 | $879 · 4 · $10,105 | $1,091 · 4 · $11,458 | $1,375 · 6 · $9,857 | $698 · 3 · $13,254 | $825 · 4 · $15,056 |
| V10 · Domiciliarios INTER - API | $405 · 3 · $11,483 | $673 · 0 · — | $457 · 7 · $3,725 | $508 · 1 · $34,560 | $579 · 2 · $13,600 | $386 · 3 · $9,393 | $564 · 3 · $13,151 |
| V10 · CAPI Nativo · V10 2X | $2,502 · 2 · $3,753 | $1,583 · 1 · $15,834 | $1,603 · 3 · $13,357 | $1,954 · 4 · $9,283 | $2,386 · 2 · $10,736 | $2,850 · 2 · $21,373 | $1,490 · 6 · $5,713 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $463 · 1 · $27,327 | $740 · 3 · $5,923 | $554 · 4 · $4,845 | $633 · 2 · $13,620 | $598 · 1 · $23,905 | $571 · 1 · $19,977 | $624 · 1 · $25,583 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $347 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $625 · 0 · — |
| SIN PEDIDOS · CAPI Nativo · V10 2X | $511 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $1,316 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | $439 · 0 · — | sin conv · 0 · — | $1,259 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $7,903 · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $269 · 0 · — | $319 · 0 · — | $1,511 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $747 · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | $326 · 0 · — | sin conv · 0 · — | — |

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
