# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-16 14:26 Bogota.** Ventana **2026-12-09 a 2026-12-15** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,885,216 | 1897 | 204 | **$9,241** | $994 | 10.75% | $24,645,900 |
| **Q58** | $1,327,808 | 1332 | 131 | **$10,136** | $997 | 9.83% | $19,931,700 |
| **RADIO** | $936,317 | 483 | 69 | **$13,570** | $1,939 | 14.29% | $11,286,000 |
| **IMPERMEABLE** | $793,478 | 816 | 64 | **$12,398** | $972 | 7.84% | $6,042,900 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,942,819** (98.8%) |
| gasto de anuncios sin pedidos en la ventana | $59,606 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 19 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · Radios Baofeng BF-777S | $44,528 | 11 |
| TEST Creativos - API | $15,078 | 19 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250722450280390` -> {'RADIO': 12, 'Q58': 1}
- `120249894780900390` -> {'Q58': 106, 'V10': 2}
- `120249894780890390` -> {'Q58': 211, 'V10': 4}
- `120249619616140390` -> {'V10': 266, 'Q58': 4, 'IMPERMEABLE': 1}
- `120250016232010390` -> {'RADIO': 178, 'Q58': 7}
- `120250722484010390` -> {'V10': 93, 'Q58': 3}
- `120249619947220390` -> {'V10': 233, 'Q58': 4}
- `tiktok:descarte` -> {'Q58': 1, 'RADIO': 2, 'V10': 2, 'IMPERMEABLE': 1}
- `120249619832930390` -> {'V10': 246, 'Q58': 7}
- `120249894780920390` -> {'Q58': 171, 'IMPERMEABLE': 1, 'V10': 2}
- `120249499411810390` -> {'IMPERMEABLE': 163, 'V10': 1}
- `120250016231990390` -> {'RADIO': 43, 'Q58': 2}
- `120249619720720390` -> {'V10': 192, 'Q58': 1}
- `120250027970510390` -> {'IMPERMEABLE': 2, 'Q58': 89}
- `120249499375070390` -> {'IMPERMEABLE': 292, 'V10': 1}
- `120250532378390390` -> {'RADIO': 44, 'Q58': 3}
- `122134287489394742` -> {'Q58': 2, 'V10': 1}
- `120250532588470390` -> {'V10': 37, 'Q58': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-09 | $226,610 | 22 | $10,300 | $200,060 | 17 | $11,768 | $184,189 | 7 | $26,313 | $151,096 | 3 | $50,365 |
| 2026-12-10 | $275,848 | 20 | $13,792 | $149,375 | 20 | $7,469 | $113,042 | 10 | $11,304 | $126,211 | 12 | $10,518 |
| 2026-12-11 | $294,850 | 27 | $10,920 | $157,660 | 18 | $8,759 | $125,540 | 8 | $15,692 | $108,932 | 20 | $5,447 |
| 2026-12-12 | $260,096 | 44 | $5,911 | $161,800 | 11 | $14,709 | $106,867 | 8 | $13,358 | $108,833 | 12 | $9,069 |
| 2026-12-13 | $280,072 | 28 | $10,003 | $194,706 | 26 | $7,489 | $134,798 | 16 | $8,425 | $131,331 | 6 | $21,888 |
| 2026-12-14 | $273,114 | 25 | $10,925 | $240,348 | 18 | $13,353 | $126,030 | 9 | $14,003 | $95,568 | 5 | $19,114 |
| 2026-12-15 | $274,626 | 38 | $7,227 | $223,859 | 21 | $10,660 | $145,851 | 11 | $13,259 | $71,507 | 6 | $11,918 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,081 | **$27,918** | $9,241 | 🟢 3.0x | $3,809,975 |
| **Q58** | $41,935 | **$31,665** | $10,136 | 🟢 3.1x | $2,820,335 |
| **RADIO** | $58,612 | **$44,540** | $13,570 | 🟢 3.3x | $2,136,925 |
| **IMPERMEABLE** | $27,247 | **$20,326** | $12,398 | 🟡 1.6x | $507,395 |

**Utilidad de la ventana: $9,274,631** ($1,324,947/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-09 a 2026-12-12 · mitad 2: 2026-12-13 a 2026-12-15. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $226,838 | 334 | 20 | **$11,342** | 6.0% | $19,557 | 🟡 58% | $6,810 → $37,025 | 8.7% → 2.2% | $594 → $799 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $170,777 | 201 | 13 | **$13,137** | 6.5% | $17,526 | 🟡 75% | $10,201 → $22,922 | 8.4% → 3.7% | $857 → $839 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $147,383 | 54 | 15 | **$9,826** | 27.8% | $19,026 | 🟡 52% | $11,283 → $6,911 | 21.3% → 71.4% | $2,401 → $4,936 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $77,762 | 109 | 1 | **$77,762** | 0.9% | $18,562 | 🔴 419% | $55,113 → sin pedidos | 1.3% → 0.0% | $725 → $686 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $73,250 | 74 | 4 | **$18,312** | 5.4% | $17,294 | 🔴 106% | $19,768 → $16,856 | 4.8% → 6.2% | $941 → $1,054 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $50,338 | 12 | 3 | **$16,779** | 25.0% | $21,726 | 🔴 77% | $36,449 → $6,944 | 12.5% → 50.0% | $4,556 → $3,472 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $47,130 | 32 | 2 | **$23,565** | 6.2% | $17,777 | 🔴 133% | $33,372 → $13,758 | 4.0% → 14.3% | $1,335 → $1,965 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $383,164 | 318 | 45 | **$8,515** | 14.2% | $32,327 | 🟢 26% | $11,447 → $6,734 | 9.8% → 19.3% | $1,125 → $1,300 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $339,282 | 352 | 39 | **$8,700** | 11.1% | $33,714 | 🟢 26% | $8,704 → $8,695 | 10.2% → 12.3% | $887 → $1,072 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $282,645 | 239 | 10 | **$28,264** | 4.2% | $30,084 | 🔴 94% | $23,467 → $31,463 | 4.9% → 3.8% | $1,145 → $1,202 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $174,406 | 346 | 10 | **$17,441** | 2.9% | $28,740 | 🟡 61% | $12,934 → $57,996 | 3.7% → 1.0% | $483 → $552 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $88,286 | 67 | 10 | **$8,829** | 14.9% | $30,332 | 🟢 29% | $16,055 → $5,731 | 7.3% → 26.9% | $1,175 → $1,543 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $60,025 | 10 | 5 | **$12,005** | 50.0% | $30,880 | 🟢 39% | $8,267 → $26,956 | 57.1% → 33.3% | $4,724 → $8,985 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $483,977 | 265 | 34 | **$14,235** | 12.8% | $46,884 | 🟢 30% | $20,820 → $10,158 | 8.8% → 17.8% | $1,841 → $1,808 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $135,851 | 42 | 10 | **$13,585** | 23.8% | $49,570 | 🟢 27% | $12,759 → $14,412 | 23.8% → 23.8% | $3,038 → $3,431 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $128,503 | 56 | 9 | **$14,278** | 16.1% | $45,330 | 🟢 31% | $18,893 → $8,510 | 11.4% → 33.3% | $2,147 → $2,837 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $99,759 | 59 | 9 | **$11,084** | 15.3% | $27,181 | 🟢 41% | $9,194 → $13,447 | 16.7% → 13.8% | $1,532 → $1,855 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $88,227 | 61 | 3 | **$29,409** | 4.9% | $49,356 | 🟡 60% | $18,248 → sin pedidos | 8.3% → 0.0% | $1,521 → $1,339 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $526,193 | 264 | 64 | **$8,222** | 24.2% | $27,837 | 🟢 30% | $8,694 → $7,531 | 22.0% → 28.6% | $1,910 → $2,152 |
| V10 | Motorizados - INTER · _LA RUTA_ | $368,918 | 446 | 44 | **$8,384** | 9.9% | $28,110 | 🟢 30% | $7,621 → $9,487 | 10.6% → 9.0% | $809 → $850 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $321,981 | 360 | 22 | **$14,636** | 6.1% | $27,685 | 🟡 53% | $14,674 → $14,580 | 6.1% → 6.2% | $891 → $899 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $259,054 | 372 | 18 | **$14,392** | 4.8% | $28,035 | 🟡 51% | $13,876 → $15,037 | 4.5% → 5.3% | $631 → $791 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $243,338 | 257 | 37 | **$6,577** | 14.4% | $28,416 | 🟢 23% | $5,359 → $7,407 | 16.0% → 13.5% | $855 → $1,000 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $103,411 | 158 | 5 | **$20,682** | 3.2% | $28,002 | 🟡 74% | $26,222 → $12,372 | 2.4% → 5.7% | $640 → $707 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $46,086 | 17 | 1 | **$46,086** | 5.9% | $27,813 | 🔴 166% | sin pedidos → $13,371 | 0.0% → 50.0% | $2,181 → $6,686 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $11,704 | 17 | 2 | **$5,852** | 11.8% | $27,565 | 🟢 21% | sin pedidos → $3,628 | 0.0% → 20.0% | $635 → $726 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,634 | 3 | 0 | **sin pedidos** | 0.0% | $27,918 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $754 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $1,897 | 3 | 1 | **$1,897** | 33.3% | $27,634 | 🟢 7% | $876 → sin pedidos | 100.0% → 0.0% | $876 → $510 |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $44,528 | 11 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $4,023 → $4,162 |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · VIDEO · Desde $82.000 envío incluido_ | $15,078 | 19 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $794 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-09 | 12-10 | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $708 · 0 · — | $461 · 3 · $6,756 | $564 · 8 · $3,737 | $634 · 6 · $5,387 | $694 · 0 · — | $837 · 2 · $20,085 | $936 · 1 · $29,947 |
| IMPERMEABLE · Domiciliarios - API | $949 · 0 · — | $820 · 2 · $8,612 | $709 · 7 · $4,049 | $1,005 · 1 · $25,119 | $1,021 · 1 · $30,632 | $1,507 · 0 · — | $448 · 2 · $8,522 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $3,479 · 1 · $31,309 | $2,420 · 4 · $11,496 | $2,425 · 2 · $7,276 | $1,614 · 3 · $6,995 | $3,677 · 3 · $8,580 | sin conv · 1 · $4,486 | sin conv · 1 · $4,328 |
| IMPERMEABLE · Motorizados - API | $716 · 0 · — | $897 · 0 · — | $856 · 0 · — | $504 · 1 · $9,570 | $678 · 0 · — | $834 · 0 · — | $587 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $742 · 0 · — | $958 · 1 · $7,668 | $995 · 1 · $10,949 | $1,294 · 0 · — | $1,025 · 1 · $12,297 | $1,201 · 1 · $12,012 | $940 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | $4,574 · 0 · — | $8,194 · 1 · $16,389 | $1,797 · 0 · — | $3,659 · 0 · — | $2,696 · 0 · — | sin conv · 1 · $5,705 | $1,829 · 1 · $5,488 |
| IMPERMEABLE · TEST Creativos - API | $1,142 · 0 · — | $2,340 · 1 · $7,020 | $1,409 · 0 · — | $1,116 · 0 · — | $3,738 · 1 · $7,477 | $1,253 · 0 · — | sin conv · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $922 · 7 · $7,640 | $1,290 · 2 · $20,634 | $1,162 · 6 · $8,331 | $1,247 · 2 · $24,936 | $1,066 · 12 · $5,774 | $1,730 · 7 · $8,403 | $1,314 · 9 · $6,717 |
| Q58 · Motorizados - Q58 | $993 · 4 · $12,167 | $797 · 7 · $5,810 | $900 · 6 · $8,103 | $862 · 4 · $11,205 | $1,087 · 8 · $7,335 | $997 · 5 · $9,971 | $1,142 · 5 · $9,593 |
| Q58 · CAPI Nativo · Q58 MAX | $2,232 · 1 · $31,242 | $1,043 · 1 · $23,997 | $796 · 2 · $6,763 | $897 · 0 · — | $637 · 2 · $7,964 | $1,446 · 1 · $96,906 | $1,168 · 3 · $25,315 |
| Q58 · Domiciliarios - Expancion - Q58 | $414 · 3 · $15,466 | $467 · 3 · $7,622 | $562 · 2 · $13,206 | $628 · 1 · $20,735 | $569 · 0 · — | $613 · 0 · — | $475 · 1 · $13,771 |
| Q58 · Domiciliarios Q58 - | $2,903 · 0 · — | $1,029 · 1 · $9,259 | $819 · 1 · $13,097 | $1,027 · 1 · $11,293 | $1,942 · 3 · $5,180 | $1,972 · 1 · $11,831 | $1,062 · 3 · $4,250 |
| Q58 · CAPI Nativo · Q58 MAX | sin conv · 1 · $5,757 | $11,313 · 0 · — | sin conv · 0 · — | $1,663 · 3 · $3,326 | $4,524 · 0 · — | sin conv · 0 · — | $6,486 · 1 · $12,973 |
| RADIO · RADIO - Seguridad / Negocios | $1,799 · 5 · $16,551 | $1,307 · 2 · $25,478 | $2,125 · 2 · $37,180 | $2,318 · 4 · $15,649 | $2,267 · 11 · $7,419 | $1,602 · 3 · $19,228 | $1,609 · 7 · $10,574 |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $6,735 · 0 · — | $3,541 · 3 · $5,902 | $1,918 · 1 · $9,592 | $2,036 · 1 · $16,291 | $2,060 · 1 · $8,239 | $3,918 · 2 · $15,672 | $3,608 · 2 · $16,238 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $2,833 · 3 · $14,163 | $1,905 · 1 · $22,861 | $1,567 · 1 · $18,802 | $2,063 · 0 · — | $3,428 · 2 · $6,856 | $1,847 · 1 · $9,234 | $3,698 · 1 · $11,094 |
| RADIO · RADIO - Moteros | $3,574 · 0 · — | $2,529 · 2 · $5,058 | $1,373 · 2 · $6,180 | $708 · 1 · $9,202 | $1,537 · 2 · $9,222 | $1,812 · 2 · $9,058 | $2,461 · 0 · — |
| RADIO · RADIO - Fincas | $2,037 · 0 · — | $950 · 1 · $11,403 | $1,304 · 2 · $5,214 | $2,116 · 0 · — | $2,132 · 0 · — | $1,073 · 0 · — | $1,103 · 0 · — |
| V10 · CAPI Nativo · V10 2X | $1,490 · 6 · $5,713 | $1,973 · 9 · $15,567 | $2,307 · 9 · $8,973 | $1,710 · 14 · $5,374 | $1,520 · 9 · $5,404 | $3,009 · 3 · $22,067 | $2,189 · 14 · $5,784 |
| V10 · Motorizados - INTER | $838 · 6 · $9,778 | $750 · 0 · — | $844 · 10 · $5,906 | $776 · 10 · $4,968 | $740 · 6 · $10,360 | $941 · 8 · $7,290 | $914 · 4 · $12,571 |
| V10 · Domiciliarios - Expancion - INTER | $825 · 4 · $15,056 | $756 · 4 · $10,019 | $1,094 · 0 · — | $949 · 5 · $7,591 | $816 · 2 · $24,486 | $1,114 · 2 · $20,044 | $843 · 5 · $8,431 |
| V10 · Domiciliarios INTER - API | $564 · 3 · $13,151 | $669 · 2 · $14,380 | $682 · 1 · $36,808 | $637 · 4 · $8,434 | $741 · 3 · $15,565 | $998 · 3 · $12,647 | $699 · 2 · $17,830 |
| V10 · Domiciliarios VIDEO INTER - API | — | $694 · 1 · $5,550 | $823 · 5 · $7,077 | $917 · 9 · $4,383 | $932 · 5 · $10,817 | $1,155 · 8 · $7,365 | $925 · 9 · $5,551 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $624 · 1 · $25,583 | $479 · 0 · — | $789 · 1 · $24,449 | $801 · 1 · $10,416 | $691 · 1 · $14,514 | $380 · 1 · $1,140 | $826 · 0 · — |
| V10 · CAPI Nativo · V10 2X | sin conv · 0 · — | $1,145 · 0 · — | $2,434 · 0 · — | $3,829 · 0 · — | $2,316 · 1 · $4,633 | sin conv · 0 · — | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $747 · 0 · — | $240 · 0 · — | — | $864 · 0 · — | sin conv · 0 · — | $712 · 2 · $3,560 | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $625 · 0 · — | $457 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | sin conv · 0 · — | $858 · 1 · $858 | sin conv · 0 · — | sin conv · 0 · — | — | $510 · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | $7,903 · 0 · — | $3,136 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $4,813 · 0 · — | $2,509 · 0 · — |
| SIN PEDIDOS · TEST Creativos - API | — | — | — | — | — | — | $794 · 0 · — |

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
