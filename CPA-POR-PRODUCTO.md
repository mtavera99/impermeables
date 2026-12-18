# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-18 10:44 Bogota.** Ventana **2026-12-11 a 2026-12-17** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $2,062,663 | 1940 | 262 | **$7,873** | $1,063 | 13.51% | $31,834,700 |
| **Q58** | $1,322,145 | 1253 | 128 | **$10,329** | $1,055 | 10.22% | $19,582,600 |
| **RADIO** | $882,733 | 484 | 72 | **$12,260** | $1,824 | 14.88% | $11,627,000 |
| **IMPERMEABLE** | $647,822 | 677 | 59 | **$10,980** | $957 | 8.71% | $5,519,900 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,915,363** (99.0%) |
| gasto de anuncios sin pedidos en la ventana | $50,351 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| TEST Creativos - API | $36,351 | 36 |
| CAPI Nativo · Radios Baofeng BF-777S | $14,000 | 2 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250532378390390` -> {'RADIO': 45, 'Q58': 3}
- `120249619832930390` -> {'V10': 258, 'Q58': 7}
- `120250722484010390` -> {'V10': 119, 'Q58': 4}
- `120249894780890390` -> {'Q58': 217, 'V10': 5}
- `120250016232010390` -> {'RADIO': 192, 'Q58': 7}
- `120249499667390390` -> {'V10': 1, 'IMPERMEABLE': 258}
- `120249894780920390` -> {'Q58': 182, 'IMPERMEABLE': 1, 'V10': 2}
- `120249894780900390` -> {'Q58': 109, 'V10': 2}
- `120249619947220390` -> {'V10': 242, 'Q58': 4}
- `tiktok:descarte` -> {'V10': 6, 'Q58': 3, 'RADIO': 2, 'IMPERMEABLE': 1}
- `120249619616140390` -> {'V10': 281, 'Q58': 4, 'IMPERMEABLE': 1}
- `120249499375070390` -> {'IMPERMEABLE': 293, 'V10': 1}
- `120249619720720390` -> {'V10': 195, 'Q58': 1}
- `120250722450280390` -> {'RADIO': 13, 'Q58': 1}
- `120250027970510390` -> {'Q58': 90, 'IMPERMEABLE': 2}
- `120249499411810390` -> {'IMPERMEABLE': 163, 'V10': 1}
- `120250016231990390` -> {'RADIO': 43, 'Q58': 2}
- `122134287489394742` -> {'Q58': 2, 'V10': 1}
- `120250532588470390` -> {'V10': 37, 'Q58': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 | $294,850 | 27 | $10,920 | $157,660 | 18 | $8,759 | $125,540 | 8 | $15,692 | $108,932 | 20 | $5,447 |
| 2026-12-12 | $260,096 | 44 | $5,911 | $161,800 | 11 | $14,709 | $106,867 | 8 | $13,358 | $108,833 | 12 | $9,069 |
| 2026-12-13 | $280,072 | 28 | $10,003 | $194,706 | 26 | $7,489 | $134,798 | 16 | $8,425 | $131,331 | 6 | $21,888 |
| 2026-12-14 | $273,114 | 25 | $10,925 | $240,348 | 18 | $13,353 | $126,030 | 9 | $14,003 | $95,568 | 5 | $19,114 |
| 2026-12-15 | $274,626 | 36 | $7,628 | $223,859 | 19 | $11,782 | $145,851 | 11 | $13,259 | $71,507 | 6 | $11,918 |
| 2026-12-16 | $359,598 | 49 | $7,339 | $181,185 | 20 | $9,059 | $120,106 | 8 | $15,013 | $62,447 | 6 | $10,408 |
| 2026-12-17 | $320,307 | 53 | $6,044 | $162,587 | 16 | $10,162 | $123,541 | 12 | $10,295 | $69,204 | 4 | $17,301 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,164 | **$27,982** | $7,873 | 🟢 3.6x | $5,268,618 |
| **Q58** | $42,226 | **$31,890** | $10,329 | 🟢 3.1x | $2,759,722 |
| **RADIO** | $56,080 | **$42,585** | $12,260 | 🟢 3.5x | $2,183,360 |
| **IMPERMEABLE** | $27,042 | **$20,168** | $10,980 | 🟡 1.8x | $542,076 |

**Utilidad de la ventana: $10,753,775** ($1,536,254/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-11 a 2026-12-14 · mitad 2: 2026-12-15 a 2026-12-17. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $233,796 | 298 | 22 | **$10,627** | 7.4% | $19,377 | 🟡 55% | $8,959 → $15,075 | 7.6% → 6.9% | $679 → $1,040 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $156,011 | 171 | 11 | **$14,183** | 6.4% | $17,526 | 🔴 81% | $11,687 → $25,414 | 8.3% → 3.2% | $965 → $820 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $71,643 | 66 | 3 | **$23,881** | 4.5% | $17,299 | 🔴 138% | $14,771 → sin pedidos | 7.5% → 0.0% | $1,108 → $1,051 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $70,132 | 26 | 12 | **$5,844** | 46.2% | $18,651 | 🟢 31% | $7,307 → $1,457 | 34.6% → — | $2,529 → — |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $56,811 | 85 | 3 | **$18,937** | 3.5% | $17,873 | 🔴 106% | $41,492 → $7,660 | 1.7% → 8.0% | $692 → $613 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $34,155 | 15 | 3 | **$11,385** | 20.0% | $16,916 | 🟡 67% | $19,313 → $7,421 | 20.0% → 20.0% | $3,863 → $1,484 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $25,274 | 16 | 1 | **$25,274** | 6.2% | $17,777 | 🔴 142% | $25,254 → sin pedidos | 6.2% → — | $1,578 → — |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $402,470 | 330 | 43 | **$9,360** | 13.0% | $33,633 | 🟢 28% | $8,443 → $10,907 | 14.8% → 10.8% | $1,253 → $1,179 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $345,688 | 344 | 36 | **$9,602** | 10.5% | $33,728 | 🟢 28% | $8,782 → $11,055 | 11.0% → 9.7% | $962 → $1,072 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $271,512 | 253 | 9 | **$30,168** | 3.6% | $30,068 | 🔴 100% | $30,292 → $30,012 | 3.6% → 3.4% | $1,106 → $1,035 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $128,693 | 238 | 5 | **$25,739** | 2.1% | $26,976 | 🔴 95% | $30,457 → $18,661 | 1.9% → 2.4% | $586 → $455 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $88,007 | 68 | 11 | **$8,001** | 16.2% | $30,339 | 🟢 26% | $8,627 → $7,249 | 14.6% → 18.5% | $1,262 → $1,342 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $85,775 | 20 | 11 | **$7,798** | 55.0% | $30,882 | 🟢 25% | $9,994 → $6,974 | 42.9% → 61.5% | $4,283 → $4,292 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $489,615 | 274 | 39 | **$12,554** | 14.2% | $43,871 | 🟢 29% | $13,812 → $11,230 | 14.9% → 13.6% | $2,062 → $1,524 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $124,403 | 43 | 9 | **$13,823** | 20.9% | $52,043 | 🟢 27% | $13,093 → $14,734 | 20.0% → 22.2% | $2,619 → $3,274 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $113,377 | 82 | 9 | **$12,597** | 11.0% | $27,387 | 🟢 46% | $8,303 → $27,628 | 15.9% → 5.3% | $1,321 → $1,454 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $83,091 | 36 | 5 | **$16,618** | 13.9% | $45,845 | 🟢 36% | $13,015 → $31,031 | 15.4% → 10.0% | $2,002 → $3,103 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $72,247 | 49 | 3 | **$24,082** | 6.1% | $44,209 | 🟡 54% | $20,672 → $30,904 | 7.4% → 4.5% | $1,531 → $1,405 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $661,142 | 313 | 92 | **$7,186** | 29.4% | $27,811 | 🟢 26% | $7,738 → $6,848 | 26.3% → 31.7% | $2,036 → $2,168 |
| V10 | Motorizados - INTER · _LA RUTA_ | $372,030 | 443 | 51 | **$7,295** | 11.5% | $28,057 | 🟢 26% | $6,742 → $8,401 | 12.1% → 10.4% | $819 → $876 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $335,252 | 357 | 53 | **$6,326** | 14.8% | $28,358 | 🟢 22% | $6,957 → $5,670 | 13.8% → 16.0% | $963 → $910 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $300,015 | 326 | 27 | **$11,112** | 8.3% | $28,738 | 🟢 39% | $19,947 → $6,694 | 4.9% → 12.7% | $976 → $849 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $262,951 | 376 | 16 | **$16,434** | 4.3% | $27,952 | 🟡 59% | $14,107 → $21,554 | 5.3% → 3.0% | $746 → $641 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $60,456 | 79 | 4 | **$15,114** | 5.1% | $27,441 | 🟡 55% | $12,630 → sin pedidos | 5.9% → 0.0% | $743 → $903 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $45,207 | 14 | 3 | **$15,069** | 21.4% | $27,652 | 🟡 54% | $24,373 → $10,417 | 14.3% → 28.6% | $3,482 → $2,976 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $21,805 | 28 | 4 | **$5,451** | 14.3% | $27,441 | 🟢 20% | $4,430 → $6,472 | 16.7% → 12.5% | $738 → $809 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $1,916 | 1 | 0 | **sin pedidos** | 0.0% | $27,982 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $992 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $1,889 | 3 | 1 | **$1,889** | 33.3% | $27,634 | 🟢 7% | $870 → sin pedidos | 100.0% → 0.0% | $870 → $510 |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · VIDEO · Desde $82.000 envío incluido_ | $36,351 | 36 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | — → sin pedidos | — → 0.0% | — → $1,010 |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $14,000 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $9,031 → $4,969 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-11 | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $564 · 8 · $3,737 | $634 · 6 · $5,387 | $694 · 0 · — | $837 · 2 · $20,085 | $936 · 1 · $29,947 | $943 · 2 · $14,616 | $1,303 · 3 · $10,423 |
| IMPERMEABLE · Domiciliarios - API | $709 · 7 · $4,049 | $1,005 · 1 · $25,119 | $1,021 · 1 · $30,632 | $1,507 · 0 · — | $448 · 2 · $8,522 | $1,104 · 0 · — | $1,833 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $995 · 1 · $10,949 | $1,294 · 0 · — | $1,025 · 1 · $12,297 | $1,201 · 1 · $12,012 | $940 · 0 · — | $1,065 · 0 · — | $1,176 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | $2,425 · 2 · $7,276 | $1,614 · 3 · $6,995 | $3,677 · 3 · $8,580 | sin conv · 1 · $4,486 | sin conv · 1 · $4,328 | sin conv · 1 · $43 | — |
| IMPERMEABLE · Motorizados - API | $856 · 0 · — | $504 · 1 · $9,570 | $678 · 0 · — | $834 · 0 · — | $587 · 0 · — | $586 · 2 · $2,343 | $669 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | $1,797 · 0 · — | $3,659 · 0 · — | $2,696 · 0 · — | sin conv · 1 · $5,705 | $1,829 · 1 · $5,488 | $1,129 · 1 · $4,515 | $1,613 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $1,409 · 0 · — | $1,116 · 0 · — | $3,738 · 1 · $7,477 | $1,253 · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,162 · 6 · $8,331 | $1,247 · 2 · $24,936 | $1,066 · 12 · $5,774 | $1,730 · 7 · $8,403 | $1,314 · 9 · $6,717 | $1,146 · 5 · $11,456 | $1,092 · 2 · $28,386 |
| Q58 · Motorizados - Q58 | $900 · 6 · $8,103 | $862 · 4 · $11,205 | $1,087 · 8 · $7,335 | $997 · 5 · $9,971 | $1,142 · 5 · $9,593 | $1,116 · 2 · $22,312 | $983 · 6 · $8,520 |
| Q58 · CAPI Nativo · Q58 MAX | $796 · 2 · $6,763 | $897 · 0 · — | $637 · 2 · $7,964 | $1,446 · 1 · $96,906 | $1,168 · 2 · $37,972 | $851 · 2 · $16,598 | $909 · 0 · — |
| Q58 · Domiciliarios - Expancion - Q58 | $562 · 2 · $13,206 | $628 · 1 · $20,735 | $569 · 0 · — | $613 · 0 · — | $475 · 1 · $13,771 | $383 · 1 · $12,262 | $538 · 0 · — |
| Q58 · Domiciliarios Q58 - | $819 · 1 · $13,097 | $1,027 · 1 · $11,293 | $1,942 · 3 · $5,180 | $1,972 · 1 · $11,831 | $1,062 · 2 · $6,374 | $1,356 · 3 · $3,615 | $1,807 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | sin conv · 0 · — | $1,663 · 3 · $3,326 | $4,524 · 0 · — | sin conv · 0 · — | $6,486 · 1 · $12,973 | $4,595 · 2 · $11,488 | $3,307 · 5 · $3,969 |
| RADIO · RADIO - Seguridad / Negocios | $2,125 · 2 · $37,180 | $2,318 · 4 · $15,649 | $2,267 · 11 · $7,419 | $1,602 · 3 · $19,228 | $1,609 · 7 · $10,574 | $1,481 · 3 · $21,232 | $1,483 · 9 · $8,406 |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $1,918 · 1 · $9,592 | $2,036 · 1 · $16,291 | $2,060 · 1 · $8,239 | $3,918 · 2 · $15,672 | $3,608 · 2 · $16,238 | $2,803 · 1 · $19,623 | $3,420 · 1 · $6,839 |
| RADIO · RADIO - Moteros | $1,373 · 2 · $6,180 | $708 · 1 · $9,202 | $1,537 · 2 · $9,222 | $1,812 · 2 · $9,058 | $2,461 · 0 · — | $1,344 · 1 · $17,468 | $1,142 · 1 · $20,561 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,567 · 1 · $18,802 | $2,063 · 0 · — | $3,428 · 2 · $6,856 | $1,847 · 1 · $9,234 | $3,698 · 1 · $11,094 | $3,214 · 0 · — | $2,574 · 0 · — |
| RADIO · RADIO - Fincas | $1,304 · 2 · $5,214 | $2,116 · 0 · — | $2,132 · 0 · — | $1,073 · 0 · — | $1,103 · 0 · — | $1,935 · 1 · $9,675 | $1,456 · 0 · — |
| V10 · CAPI Nativo · V10 2X | $2,307 · 9 · $8,973 | $1,710 · 14 · $5,374 | $1,520 · 9 · $5,404 | $3,009 · 3 · $22,067 | $2,189 · 13 · $6,229 | $2,146 · 24 · $7,869 | $2,190 · 20 · $6,024 |
| V10 · Motorizados - INTER | $844 · 10 · $5,906 | $776 · 10 · $4,968 | $740 · 6 · $10,360 | $941 · 8 · $7,290 | $914 · 4 · $12,571 | $791 · 8 · $4,943 | $913 · 5 · $10,596 |
| V10 · Domiciliarios VIDEO INTER - API | $823 · 5 · $7,077 | $917 · 9 · $4,383 | $932 · 5 · $10,817 | $1,155 · 8 · $7,365 | $925 · 8 · $6,244 | $1,057 · 7 · $6,494 | $800 · 11 · $4,728 |
| V10 · Domiciliarios - Expancion - INTER | $1,094 · 0 · — | $949 · 5 · $7,591 | $816 · 2 · $24,486 | $1,114 · 2 · $20,044 | $843 · 5 · $8,431 | $891 · 6 · $6,234 | $819 · 7 · $5,848 |
| V10 · Domiciliarios INTER - API | $682 · 1 · $36,808 | $637 · 4 · $8,434 | $741 · 3 · $15,565 | $998 · 3 · $12,647 | $699 · 2 · $17,830 | $676 · 0 · — | $572 · 3 · $12,768 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $789 · 1 · $24,449 | $801 · 1 · $10,416 | $691 · 1 · $14,514 | $380 · 1 · $1,140 | $826 · 0 · — | — | sin conv · 0 · — |
| V10 · CAPI Nativo · V10 2X | $2,434 · 0 · — | $3,829 · 0 · — | $2,316 · 1 · $4,633 | sin conv · 0 · — | sin conv · 0 · — | $1,638 · 1 · $6,550 | $2,976 · 1 · $8,929 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | $864 · 0 · — | sin conv · 0 · — | $712 · 2 · $3,560 | sin conv · 0 · — | $996 · 0 · — | $607 · 2 · $2,427 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — | $984 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $858 · 1 · $858 | sin conv · 0 · — | sin conv · 0 · — | — | $510 · 0 · — | — | — |
| SIN PEDIDOS · TEST Creativos - API | — | — | — | — | $794 · 0 · — | $2,278 · 0 · — | $935 · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $4,813 · 0 · — | $2,509 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |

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
