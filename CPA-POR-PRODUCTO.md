# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-13 19:51 Bogota.** Ventana **2026-12-06 a 2026-12-12** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,627,836 | 1774 | 170 | **$9,576** | $918 | 9.58% | $20,515,000 |
| **Q58** | $1,229,206 | 1377 | 120 | **$10,243** | $893 | 8.71% | $18,142,000 |
| **RADIO** | $988,101 | 500 | 54 | **$18,298** | $1,976 | 10.80% | $9,412,000 |
| **IMPERMEABLE** | $931,808 | 991 | 103 | **$9,047** | $940 | 10.39% | $9,988,900 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,776,951** (98.8%) |
| gasto de anuncios sin pedidos en la ventana | $58,051 |
| anuncios clasificados por la forma de sus pedidos | 48 |
| anuncios con pedidos de MAS de un producto | 18 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · Radios Baofeng BF-777S | $51,560 | 9 |
| [EXP] Costa Caribe · V10 Intercomunicadores | $6,491 | 8 |
| CAPI Purchase · Impermeables | $0 | 1 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249619616140390` -> {'V10': 246, 'Q58': 3, 'IMPERMEABLE': 1}
- `120250016232010390` -> {'RADIO': 166, 'Q58': 7}
- `120249894780920390` -> {'Q58': 158, 'IMPERMEABLE': 1, 'V10': 2}
- `120249894780900390` -> {'Q58': 101, 'V10': 2}
- `120249894780890390` -> {'Q58': 189, 'V10': 4}
- `120250722450280390` -> {'RADIO': 7, 'Q58': 1}
- `120249619947220390` -> {'V10': 213, 'Q58': 4}
- `120249619720720390` -> {'V10': 188, 'Q58': 1}
- `120249619832930390` -> {'V10': 237, 'Q58': 7}
- `120250532378390390` -> {'RADIO': 43, 'Q58': 3}
- `tiktok:descarte` -> {'V10': 2, 'RADIO': 2, 'IMPERMEABLE': 1}
- `120249499375070390` -> {'IMPERMEABLE': 290, 'V10': 1}
- `120249499411810390` -> {'IMPERMEABLE': 162, 'V10': 1}
- `120250532588470390` -> {'V10': 36, 'Q58': 1}
- `120250027970510390` -> {'Q58': 89, 'IMPERMEABLE': 1}
- `122134287489394742` -> {'Q58': 1, 'V10': 1}
- `120250016231990390` -> {'RADIO': 42, 'Q58': 2}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 | $200,240 | 19 | $10,539 | $204,646 | 18 | $11,369 | $158,990 | 1 | $158,990 | $159,509 | 25 | $6,380 |
| 2026-12-07 | $184,928 | 21 | $8,806 | $177,357 | 17 | $10,433 | $161,220 | 9 | $17,913 | $138,295 | 14 | $9,878 |
| 2026-12-08 | $189,991 | 13 | $14,615 | $178,457 | 18 | $9,914 | $138,288 | 10 | $13,829 | $138,947 | 17 | $8,173 |
| 2026-12-09 | $224,369 | 22 | $10,199 | $200,060 | 17 | $11,768 | $184,189 | 8 | $23,024 | $151,096 | 3 | $50,365 |
| 2026-12-10 | $275,369 | 20 | $13,768 | $149,375 | 20 | $7,469 | $113,042 | 10 | $11,304 | $126,211 | 12 | $10,518 |
| 2026-12-11 | $294,850 | 30 | $9,828 | $157,660 | 18 | $8,759 | $125,540 | 8 | $15,692 | $108,932 | 20 | $5,447 |
| 2026-12-12 | $258,089 | 45 | $5,735 | $161,651 | 12 | $13,471 | $106,832 | 8 | $13,354 | $108,818 | 12 | $9,068 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $36,844 | **$27,735** | $9,576 | 🟡 2.9x | $3,087,096 |
| **Q58** | $41,601 | **$31,407** | $10,243 | 🟢 3.1x | $2,539,668 |
| **RADIO** | $62,519 | **$47,556** | $18,298 | 🟡 2.6x | $1,579,896 |
| **IMPERMEABLE** | $27,019 | **$20,150** | $9,047 | 🟡 2.2x | $1,143,628 |

**Utilidad de la ventana: $8,350,287** ($1,192,898/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-06 a 2026-12-09 · mitad 2: 2026-12-10 a 2026-12-12. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $212,232 | 85 | 21 | **$10,106** | 24.7% | $20,383 | 🟢 50% | $10,893 → $9,057 | 25.5% → 23.7% | $2,781 → $2,145 |
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $202,450 | 350 | 31 | **$6,531** | 8.9% | $19,062 | 🟢 34% | $8,569 → $4,852 | 6.9% → 11.5% | $594 → $557 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $181,947 | 239 | 19 | **$9,576** | 7.9% | $17,260 | 🟡 55% | $12,362 → $7,068 | 5.9% → 11.6% | $727 → $822 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $104,640 | 151 | 6 | **$17,440** | 4.0% | $20,443 | 🔴 85% | $13,772 → $35,782 | 4.9% → 2.0% | $675 → $730 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $77,007 | 14 | 1 | **$77,007** | 7.1% | $33,094 | 🔴 233% | sin pedidos → $27,301 | 0.0% → 16.7% | $6,213 → $4,550 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $76,947 | 89 | 8 | **$9,618** | 9.0% | $17,496 | 🟡 55% | $8,212 → $13,836 | 9.5% → 7.7% | $782 → $1,064 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $76,585 | 63 | 5 | **$15,317** | 7.9% | $17,756 | 🔴 86% | $14,514 → $18,530 | 7.8% → 8.3% | $1,138 → $1,544 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $326,401 | 292 | 36 | **$9,067** | 12.3% | $30,869 | 🟢 29% | $7,413 → $12,824 | 14.1% → 9.6% | $1,047 → $1,227 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $302,611 | 323 | 32 | **$9,457** | 9.9% | $33,368 | 🟢 28% | $11,234 → $7,889 | 9.0% → 10.8% | $1,015 → $854 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $246,366 | 222 | 13 | **$18,951** | 5.9% | $30,599 | 🟡 62% | $18,379 → $20,858 | 6.5% → 4.4% | $1,193 → $920 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $220,396 | 461 | 14 | **$15,743** | 3.0% | $30,259 | 🟡 52% | $18,800 → $11,666 | 2.4% → 4.7% | $453 → $543 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $88,728 | 71 | 8 | **$11,091** | 11.3% | $29,969 | 🟢 37% | $11,019 → $11,211 | 14.3% → 8.3% | $1,574 → $934 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $44,704 | 8 | 4 | **$11,176** | 50.0% | $30,875 | 🟢 36% | $17,392 → $9,104 | 100.0% → 42.9% | $17,392 → $3,902 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $475,907 | 253 | 29 | **$16,411** | 11.5% | $48,979 | 🟢 34% | $13,714 → $23,489 | 13.8% → 7.9% | $1,895 → $1,860 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $206,607 | 98 | 9 | **$22,956** | 9.2% | $41,646 | 🟡 55% | $22,094 → $25,974 | 10.1% → 6.9% | $2,241 → $1,791 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $120,575 | 81 | 4 | **$30,144** | 4.9% | $47,320 | 🟡 64% | $90,278 → $10,099 | 1.8% → 12.5% | $1,584 → $1,262 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $101,021 | 24 | 5 | **$20,204** | 20.8% | $48,315 | 🟢 42% | sin pedidos → $8,716 | 0.0% → 27.8% | $9,573 → $2,421 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $83,991 | 44 | 6 | **$13,998** | 13.6% | $33,288 | 🟢 42% | $52,314 → $6,335 | 5.6% → 19.2% | $2,906 → $1,218 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $431,559 | 216 | 47 | **$9,182** | 21.8% | $27,519 | 🟢 33% | $9,688 → $8,968 | 21.2% → 22.0% | $2,055 → $1,973 |
| V10 | Motorizados - INTER · _LA RUTA_ | $348,839 | 435 | 44 | **$7,928** | 10.1% | $28,138 | 🟢 28% | $8,723 → $6,974 | 9.2% → 11.4% | $805 → $797 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $335,485 | 356 | 27 | **$12,425** | 7.6% | $27,742 | 🟢 45% | $12,056 → $13,053 | 7.9% → 7.1% | $953 → $926 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $228,679 | 408 | 16 | **$14,292** | 3.9% | $27,967 | 🟡 51% | $14,377 → $14,184 | 3.5% → 4.7% | $502 → $662 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $149,789 | 241 | 7 | **$21,398** | 2.9% | $27,806 | 🔴 77% | $19,341 → $26,542 | 3.1% → 2.4% | $608 → $647 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $80,305 | 94 | 15 | **$5,354** | 16.0% | $27,508 | 🟢 19% | — → $5,354 | — → 16.0% | — → $854 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $47,367 | 18 | 0 | **sin pedidos** | 0.0% | $27,735 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $6,521 → $1,854 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $3,887 | 4 | 1 | **$3,887** | 25.0% | $27,317 | 🟢 14% | sin pedidos → $1,011 | 0.0% → 100.0% | $959 → $1,011 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $1,926 | 2 | 1 | **$1,926** | 50.0% | $27,634 | 🟢 7% | sin pedidos → $876 | 0.0% → 100.0% | $1,050 → $876 |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $51,560 | 9 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $23,259 → $3,538 |
| SIN PEDIDOS | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $6,491 | 8 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $1,073 → $550 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-06 | 12-07 | 12-08 | 12-09 | 12-10 | 12-11 | 12-12 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · CAPI Nativo · Impermeables | $3,509 · 3 · $10,527 | $2,112 · 3 · $9,153 | $2,523 · 5 · $8,074 | $3,479 · 1 · $31,309 | $2,420 · 4 · $11,496 | $2,425 · 2 · $7,276 | $1,614 · 3 · $6,992 |
| IMPERMEABLE · Domiciliarios VIDEO - API | $643 · 8 · $4,258 | $599 · 2 · $14,678 | $439 · 4 · $5,820 | $708 · 0 · — | $461 · 3 · $6,756 | $564 · 8 · $3,737 | $634 · 6 · $5,386 |
| IMPERMEABLE · Domiciliarios - API | $677 · 4 · $7,950 | $876 · 2 · $12,704 | $517 · 3 · $7,576 | $949 · 0 · — | $820 · 2 · $8,612 | $709 · 7 · $4,049 | $1,005 · 1 · $25,119 |
| IMPERMEABLE · Motorizados - API | $582 · 2 · $9,604 | $730 · 2 · $8,754 | $712 · 1 · $12,810 | $716 · 0 · — | $897 · 0 · — | $856 · 0 · — | $504 · 1 · $9,570 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $2,063 · 0 · — | $11,557 · 0 · — | $11,406 · 0 · — | $4,574 · 0 · — | $8,194 · 1 · $16,389 | $1,797 · 0 · — | $3,659 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $715 · 3 · $5,719 | $1,022 · 2 · $6,129 | $727 · 1 · $7,996 | $742 · 0 · — | $958 · 1 · $7,668 | $995 · 1 · $10,949 | $1,294 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $1,626 · 3 · $6,505 | $983 · 1 · $14,750 | $814 · 0 · — | $1,142 · 0 · — | $2,340 · 1 · $7,020 | $1,409 · 0 · — | $1,116 · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,214 · 5 · $9,229 | $1,360 · 4 · $11,564 | $839 · 9 · $4,384 | $922 · 7 · $7,640 | $1,290 · 2 · $20,634 | $1,162 · 6 · $8,331 | $1,245 · 3 · $16,605 |
| Q58 · Motorizados - Q58 | $1,121 · 5 · $8,069 | $1,614 · 1 · $41,953 | $683 · 5 · $7,508 | $993 · 4 · $12,167 | $797 · 7 · $5,810 | $900 · 6 · $8,103 | $862 · 4 · $11,203 |
| Q58 · CAPI Nativo · Q58 MAX | $921 · 4 · $14,503 | $1,168 · 4 · $10,216 | $1,278 · 1 · $53,674 | $2,232 · 1 · $31,242 | $1,043 · 1 · $23,997 | $796 · 2 · $6,763 | $895 · 0 · — |
| Q58 · Domiciliarios - Expancion - Q58 | $470 · 3 · $13,329 | $575 · 2 · $15,802 | $405 · 0 · — | $414 · 3 · $15,466 | $467 · 3 · $7,622 | $562 · 2 · $13,206 | $628 · 1 · $20,718 |
| Q58 · Domiciliarios Q58 - | $1,514 · 0 · — | $1,353 · 2 · $6,765 | $1,155 · 3 · $3,465 | $2,903 · 0 · — | $1,029 · 1 · $9,259 | $819 · 1 · $13,097 | $1,025 · 1 · $11,277 |
| Q58 · CAPI Nativo · Q58 MAX | $3,505 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 1 · $5,757 | $11,313 · 0 · — | sin conv · 0 · — | $1,663 · 3 · $3,326 |
| RADIO · RADIO - Seguridad / Negocios | $2,047 · 2 · $34,795 | $1,844 · 8 · $9,451 | $1,937 · 6 · $10,008 | $1,799 · 5 · $16,551 | $1,307 · 2 · $25,478 | $2,125 · 2 · $37,180 | $2,318 · 4 · $15,649 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $2,451 · 0 · — | $2,686 · 2 · $18,802 | $1,333 · 1 · $27,992 | $2,833 · 4 · $10,622 | $1,905 · 1 · $22,861 | $1,567 · 1 · $18,802 | $2,057 · 0 · — |
| RADIO · RADIO - Fincas | $1,690 · 0 · — | $1,502 · 1 · $22,530 | $1,162 · 0 · — | $2,037 · 0 · — | $950 · 1 · $11,403 | $1,304 · 2 · $5,214 | $2,116 · 0 · — |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $1,951 · 0 · — | $12,073 · 0 · — | $23,211 · 0 · — | $6,735 · 0 · — | $3,541 · 3 · $5,902 | $1,918 · 1 · $9,592 | $2,036 · 1 · $16,284 |
| RADIO · RADIO - Moteros | $2,306 · 0 · — | $6,704 · 0 · — | $1,796 · 1 · $10,776 | $3,574 · 0 · — | $2,529 · 2 · $5,058 | $1,373 · 2 · $6,180 | $708 · 1 · $9,202 |
| V10 · CAPI Nativo · V10 2X | $1,954 · 4 · $9,283 | $2,386 · 2 · $10,736 | $2,850 · 2 · $21,373 | $1,490 · 6 · $5,713 | $1,973 · 9 · $15,567 | $2,307 · 10 · $8,076 | $1,706 · 14 · $5,362 |
| V10 · Motorizados - INTER | $918 · 7 · $7,215 | $723 · 8 · $6,148 | $761 · 3 · $16,999 | $838 · 6 · $9,778 | $750 · 0 · — | $844 · 10 · $5,906 | $776 · 10 · $4,968 |
| V10 · Domiciliarios - Expancion - INTER | $1,091 · 4 · $11,458 | $1,375 · 6 · $9,857 | $698 · 3 · $13,254 | $825 · 4 · $15,056 | $756 · 4 · $10,019 | $1,094 · 0 · — | $949 · 6 · $6,324 |
| V10 · Domiciliarios INTER - API | $508 · 1 · $34,560 | $579 · 2 · $13,600 | $386 · 3 · $9,393 | $564 · 3 · $13,151 | $669 · 2 · $14,380 | $682 · 1 · $36,808 | $636 · 4 · $8,429 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $633 · 2 · $13,620 | $598 · 1 · $23,905 | $571 · 1 · $19,977 | $624 · 1 · $25,583 | $479 · 0 · — | $789 · 1 · $24,449 | $801 · 1 · $10,416 |
| V10 · Domiciliarios VIDEO INTER - API | — | — | — | — | $694 · 1 · $5,550 | $823 · 5 · $7,077 | $916 · 9 · $4,374 |
| V10 · CAPI Nativo · V10 2X | $1,316 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $1,145 · 0 · — | $2,434 · 0 · — | $3,828 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $347 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $625 · 0 · — | $457 · 0 · — | sin conv · 1 · $156 | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $326 · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | $858 · 1 · $858 | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $7,903 · 0 · — | $3,136 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · [EXP] Costa Caribe · V10 Intercomunicadores | $1,511 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $747 · 0 · — | $240 · 0 · — | — | $860 · 0 · — |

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
