# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-17 10:47 Bogota.** Ventana **2026-12-10 a 2026-12-16** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $2,017,501 | 1900 | 231 | **$8,734** | $1,062 | 12.16% | $27,889,900 |
| **Q58** | $1,308,532 | 1268 | 134 | **$9,765** | $1,032 | 10.57% | $20,479,600 |
| **RADIO** | $871,746 | 474 | 70 | **$12,454** | $1,839 | 14.77% | $11,385,000 |
| **IMPERMEABLE** | $704,710 | 734 | 67 | **$10,518** | $960 | 9.13% | $6,384,900 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,902,489** (98.7%) |
| gasto de anuncios sin pedidos en la ventana | $62,673 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 19 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · Radios Baofeng BF-777S | $38,511 | 10 |
| TEST Creativos - API | $24,162 | 23 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249619832930390` -> {'V10': 250, 'Q58': 7}
- `120249619616140390` -> {'V10': 272, 'Q58': 4, 'IMPERMEABLE': 1}
- `120250722484010390` -> {'V10': 105, 'Q58': 3}
- `120250016232010390` -> {'RADIO': 184, 'Q58': 7}
- `120249894780890390` -> {'Q58': 214, 'V10': 4}
- `tiktok:descarte` -> {'Q58': 3, 'V10': 3, 'RADIO': 2, 'IMPERMEABLE': 1}
- `120249894780920390` -> {'Q58': 173, 'IMPERMEABLE': 1, 'V10': 2}
- `120249619947220390` -> {'V10': 238, 'Q58': 4}
- `120249894780900390` -> {'Q58': 108, 'V10': 2}
- `120250027970510390` -> {'Q58': 90, 'IMPERMEABLE': 2}
- `120250722450280390` -> {'RADIO': 12, 'Q58': 1}
- `120249499411810390` -> {'IMPERMEABLE': 163, 'V10': 1}
- `120250016231990390` -> {'RADIO': 43, 'Q58': 2}
- `120249619720720390` -> {'V10': 192, 'Q58': 1}
- `120249499375070390` -> {'IMPERMEABLE': 292, 'V10': 1}
- `120250532378390390` -> {'RADIO': 44, 'Q58': 3}
- `122134287489394742` -> {'Q58': 2, 'V10': 1}
- `120250532588470390` -> {'V10': 37, 'Q58': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-10 | $275,848 | 20 | $13,792 | $149,375 | 20 | $7,469 | $113,042 | 10 | $11,304 | $126,211 | 12 | $10,518 |
| 2026-12-11 | $294,850 | 27 | $10,920 | $157,660 | 18 | $8,759 | $125,540 | 8 | $15,692 | $108,932 | 20 | $5,447 |
| 2026-12-12 | $260,096 | 44 | $5,911 | $161,800 | 11 | $14,709 | $106,867 | 8 | $13,358 | $108,833 | 12 | $9,069 |
| 2026-12-13 | $280,072 | 28 | $10,003 | $194,706 | 26 | $7,489 | $134,798 | 16 | $8,425 | $131,331 | 6 | $21,888 |
| 2026-12-14 | $273,114 | 25 | $10,925 | $240,348 | 18 | $13,353 | $126,030 | 9 | $14,003 | $95,568 | 5 | $19,114 |
| 2026-12-15 | $274,626 | 38 | $7,227 | $223,859 | 21 | $10,660 | $145,851 | 11 | $13,259 | $71,507 | 6 | $11,918 |
| 2026-12-16 | $358,895 | 49 | $7,324 | $180,784 | 20 | $9,039 | $119,618 | 8 | $14,952 | $62,328 | 6 | $10,388 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $36,956 | **$27,821** | $8,734 | 🟢 3.2x | $4,409,113 |
| **Q58** | $42,314 | **$31,958** | $9,765 | 🟢 3.3x | $2,973,827 |
| **RADIO** | $58,387 | **$44,366** | $12,454 | 🟢 3.6x | $2,233,856 |
| **IMPERMEABLE** | $27,043 | **$20,168** | $10,518 | 🟡 1.9x | $646,551 |

**Utilidad de la ventana: $10,263,347** ($1,466,192/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-10 a 2026-12-13 · mitad 2: 2026-12-14 a 2026-12-16. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $222,762 | 318 | 22 | **$10,126** | 6.9% | $19,244 | 🟡 53% | $7,261 → $19,863 | 8.2% → 4.5% | $596 → $895 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $154,842 | 182 | 13 | **$11,911** | 7.1% | $17,526 | 🟡 68% | $9,211 → $26,762 | 9.5% → 3.0% | $873 → $811 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $116,117 | 45 | 15 | **$7,741** | 33.3% | $18,993 | 🟢 41% | $8,938 → $2,952 | 26.7% → — | $2,384 → — |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $69,897 | 66 | 4 | **$17,474** | 6.1% | $17,294 | 🔴 101% | $13,323 → $29,928 | 7.9% → 3.6% | $1,052 → $1,069 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $63,116 | 90 | 3 | **$21,039** | 3.3% | $17,873 | 🔴 118% | $47,312 → $7,902 | 1.5% → 8.3% | $717 → $658 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $45,688 | 14 | 4 | **$11,422** | 28.6% | $20,961 | 🟡 54% | $29,997 → $5,230 | 14.3% → 42.9% | $4,285 → $2,242 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $32,288 | 19 | 2 | **$16,144** | 10.5% | $17,777 | 🔴 91% | $13,004 → sin pedidos | 14.3% → 0.0% | $1,858 → $1,256 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $386,832 | 310 | 43 | **$8,996** | 13.9% | $33,657 | 🟢 27% | $9,564 → $8,401 | 12.2% → 16.2% | $1,169 → $1,357 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $335,126 | 343 | 37 | **$9,057** | 10.8% | $33,739 | 🟢 27% | $7,712 → $11,861 | 11.8% → 9.1% | $914 → $1,078 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $284,579 | 264 | 11 | **$25,871** | 4.2% | $30,130 | 🔴 86% | $15,711 → $34,338 | 5.4% → 3.5% | $845 → $1,205 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $140,177 | 266 | 8 | **$17,522** | 3.0% | $28,324 | 🟡 62% | $16,793 → $19,709 | 3.3% → 2.4% | $551 → $475 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $84,606 | 70 | 13 | **$6,508** | 18.6% | $30,455 | 🟢 21% | $8,198 → $5,060 | 13.6% → 26.9% | $1,118 → $1,362 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $77,212 | 15 | 6 | **$12,869** | 40.0% | $31,031 | 🟢 41% | $10,612 → $15,125 | 37.5% → 42.9% | $3,980 → $6,482 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $464,720 | 262 | 32 | **$14,522** | 12.2% | $47,220 | 🟢 31% | $14,185 → $15,015 | 13.9% → 10.4% | $1,967 → $1,562 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $135,257 | 46 | 11 | **$12,296** | 23.9% | $50,635 | 🟢 24% | $8,638 → $16,686 | 27.3% → 20.8% | $2,356 → $3,476 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $102,783 | 68 | 10 | **$10,278** | 14.7% | $26,731 | 🟢 38% | $7,160 → $17,554 | 18.4% → 10.0% | $1,319 → $1,755 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $95,581 | 44 | 6 | **$15,930** | 13.6% | $45,845 | 🟢 35% | $16,422 → $14,947 | 12.1% → 18.2% | $1,991 → $2,718 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $73,405 | 54 | 4 | **$18,351** | 7.4% | $49,181 | 🟢 37% | $14,364 → $30,313 | 10.0% → 4.2% | $1,436 → $1,263 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $680,421 | 329 | 82 | **$8,298** | 24.9% | $27,778 | 🟢 30% | $8,408 → $8,188 | 22.5% → 27.9% | $1,894 → $2,284 |
| V10 | Motorizados - INTER · _LA RUTA_ | $349,738 | 426 | 46 | **$7,603** | 10.8% | $28,086 | 🟢 27% | $7,756 → $7,405 | 10.0% → 12.0% | $779 → $887 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $299,141 | 329 | 24 | **$12,464** | 7.3% | $27,696 | 🟢 45% | $16,319 → $9,202 | 5.5% → 10.2% | $893 → $935 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $288,710 | 300 | 44 | **$6,562** | 14.7% | $28,084 | 🟢 23% | $6,723 → $6,427 | 13.2% → 16.2% | $885 → $1,042 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $253,261 | 352 | 15 | **$16,884** | 4.3% | $28,087 | 🟡 60% | $14,600 → $21,452 | 4.7% → 3.6% | $685 → $772 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $77,828 | 117 | 4 | **$19,457** | 3.4% | $27,441 | 🟡 71% | $22,533 → $10,230 | 2.9% → 7.1% | $656 → $731 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $47,700 | 21 | 2 | **$23,850** | 9.5% | $27,819 | 🔴 86% | $32,440 → $15,260 | 5.9% → 25.0% | $1,908 → $3,815 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $17,416 | 22 | 2 | **$8,708** | 9.1% | $27,565 | 🟢 32% | sin pedidos → $7,598 | 0.0% → 11.1% | $555 → $844 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $1,897 | 3 | 1 | **$1,897** | 33.3% | $27,634 | 🟢 7% | $878 → sin pedidos | 100.0% → 0.0% | $878 → $510 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $1,389 | 1 | 0 | **sin pedidos** | 0.0% | $27,821 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $1,381 → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $38,511 | 10 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $3,663 → $4,604 |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · VIDEO · Desde $82.000 envío incluido_ | $24,162 | 23 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $1,051 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-10 | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $461 · 3 · $6,756 | $564 · 8 · $3,737 | $634 · 6 · $5,387 | $694 · 0 · — | $837 · 2 · $20,085 | $936 · 1 · $29,947 | $942 · 2 · $14,600 |
| IMPERMEABLE · Domiciliarios - API | $820 · 2 · $8,612 | $709 · 7 · $4,049 | $1,005 · 1 · $25,119 | $1,021 · 1 · $30,632 | $1,507 · 0 · — | $448 · 2 · $8,522 | $1,099 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | $2,420 · 4 · $11,496 | $2,425 · 2 · $7,276 | $1,614 · 3 · $6,995 | $3,677 · 3 · $8,580 | sin conv · 1 · $4,486 | sin conv · 1 · $4,328 | sin conv · 1 · $43 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $958 · 1 · $7,668 | $995 · 1 · $10,949 | $1,294 · 0 · — | $1,025 · 1 · $12,297 | $1,201 · 1 · $12,012 | $940 · 0 · — | $1,064 · 0 · — |
| IMPERMEABLE · Motorizados - API | $897 · 0 · — | $856 · 0 · — | $504 · 1 · $9,570 | $678 · 0 · — | $834 · 0 · — | $587 · 0 · — | $586 · 2 · $2,342 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $8,194 · 1 · $16,389 | $1,797 · 0 · — | $3,659 · 0 · — | $2,696 · 0 · — | sin conv · 1 · $5,705 | $1,829 · 1 · $5,488 | $1,124 · 1 · $4,498 |
| IMPERMEABLE · TEST Creativos - API | $2,340 · 1 · $7,020 | $1,409 · 0 · — | $1,116 · 0 · — | $3,738 · 1 · $7,477 | $1,253 · 0 · — | sin conv · 0 · — | — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,290 · 2 · $20,634 | $1,162 · 6 · $8,331 | $1,247 · 2 · $24,936 | $1,066 · 12 · $5,774 | $1,730 · 7 · $8,403 | $1,314 · 9 · $6,717 | $1,143 · 5 · $11,429 |
| Q58 · Motorizados - Q58 | $797 · 7 · $5,810 | $900 · 6 · $8,103 | $862 · 4 · $11,205 | $1,087 · 8 · $7,335 | $997 · 5 · $9,971 | $1,142 · 5 · $9,593 | $1,113 · 2 · $22,256 |
| Q58 · CAPI Nativo · Q58 MAX | $1,043 · 1 · $23,997 | $796 · 2 · $6,763 | $897 · 0 · — | $637 · 2 · $7,964 | $1,446 · 1 · $96,906 | $1,168 · 3 · $25,315 | $851 · 2 · $16,588 |
| Q58 · Domiciliarios - Expancion - Q58 | $467 · 3 · $7,622 | $562 · 2 · $13,206 | $628 · 1 · $20,735 | $569 · 0 · — | $613 · 0 · — | $475 · 1 · $13,771 | $380 · 1 · $12,170 |
| Q58 · Domiciliarios Q58 - | $1,029 · 1 · $9,259 | $819 · 1 · $13,097 | $1,027 · 1 · $11,293 | $1,942 · 3 · $5,180 | $1,972 · 1 · $11,831 | $1,062 · 3 · $4,250 | $1,355 · 3 · $3,612 |
| Q58 · CAPI Nativo · Q58 MAX | $11,313 · 0 · — | sin conv · 0 · — | $1,663 · 3 · $3,326 | $4,524 · 0 · — | sin conv · 0 · — | $6,486 · 1 · $12,973 | $4,589 · 2 · $11,472 |
| RADIO · RADIO - Seguridad / Negocios | $1,307 · 2 · $25,478 | $2,125 · 2 · $37,180 | $2,318 · 4 · $15,649 | $2,267 · 11 · $7,419 | $1,602 · 3 · $19,228 | $1,609 · 7 · $10,574 | $1,477 · 3 · $21,166 |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $3,541 · 3 · $5,902 | $1,918 · 1 · $9,592 | $2,036 · 1 · $16,291 | $2,060 · 1 · $8,239 | $3,918 · 2 · $15,672 | $3,608 · 2 · $16,238 | $2,801 · 1 · $19,610 |
| RADIO · RADIO - Moteros | $2,529 · 2 · $5,058 | $1,373 · 2 · $6,180 | $708 · 1 · $9,202 | $1,537 · 2 · $9,222 | $1,812 · 2 · $9,058 | $2,461 · 0 · — | $1,332 · 1 · $17,319 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,905 · 1 · $22,861 | $1,567 · 1 · $18,802 | $2,063 · 0 · — | $3,428 · 2 · $6,856 | $1,847 · 1 · $9,234 | $3,698 · 1 · $11,094 | $3,189 · 0 · — |
| RADIO · RADIO - Fincas | $950 · 1 · $11,403 | $1,304 · 2 · $5,214 | $2,116 · 0 · — | $2,132 · 0 · — | $1,073 · 0 · — | $1,103 · 0 · — | $1,925 · 1 · $9,625 |
| V10 · CAPI Nativo · V10 2X | $1,973 · 9 · $15,567 | $2,307 · 9 · $8,973 | $1,710 · 14 · $5,374 | $1,520 · 9 · $5,404 | $3,009 · 3 · $22,067 | $2,189 · 14 · $5,784 | $2,142 · 24 · $7,854 |
| V10 · Motorizados - INTER | $750 · 0 · — | $844 · 10 · $5,906 | $776 · 10 · $4,968 | $740 · 6 · $10,360 | $941 · 8 · $7,290 | $914 · 4 · $12,571 | $790 · 8 · $4,936 |
| V10 · Domiciliarios - Expancion - INTER | $756 · 4 · $10,019 | $1,094 · 0 · — | $949 · 5 · $7,591 | $816 · 2 · $24,486 | $1,114 · 2 · $20,044 | $843 · 5 · $8,431 | $890 · 6 · $6,231 |
| V10 · Domiciliarios VIDEO INTER - API | $694 · 1 · $5,550 | $823 · 5 · $7,077 | $917 · 9 · $4,383 | $932 · 5 · $10,817 | $1,155 · 8 · $7,365 | $925 · 9 · $5,551 | $1,055 · 7 · $6,482 |
| V10 · Domiciliarios INTER - API | $669 · 2 · $14,380 | $682 · 1 · $36,808 | $637 · 4 · $8,434 | $741 · 3 · $15,565 | $998 · 3 · $12,647 | $699 · 2 · $17,830 | $673 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $479 · 0 · — | $789 · 1 · $24,449 | $801 · 1 · $10,416 | $691 · 1 · $14,514 | $380 · 1 · $1,140 | $826 · 0 · — | — |
| V10 · CAPI Nativo · V10 2X | $1,145 · 0 · — | $2,434 · 0 · — | $3,829 · 0 · — | $2,316 · 1 · $4,633 | sin conv · 0 · — | sin conv · 0 · — | $1,630 · 1 · $6,522 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $240 · 0 · — | — | $864 · 0 · — | sin conv · 0 · — | $712 · 2 · $3,560 | sin conv · 0 · — | $994 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $858 · 1 · $858 | sin conv · 0 · — | sin conv · 0 · — | — | $510 · 0 · — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $457 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | $3,136 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $4,813 · 0 · — | $2,509 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · TEST Creativos - API | — | — | — | — | — | $794 · 0 · — | $2,271 · 0 · — |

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
