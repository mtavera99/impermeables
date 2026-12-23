# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-23 11:35 Bogota.** Ventana **2026-12-16 a 2026-12-22** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $2,178,189 | 1968 | 282 | **$7,724** | $1,107 | 14.33% | $34,382,400 |
| **Q58** | $1,143,582 | 1041 | 123 | **$9,297** | $1,099 | 11.82% | $18,874,400 |
| **RADIO** | $814,291 | 505 | 71 | **$11,469** | $1,612 | 14.06% | $11,457,000 |
| **IMPERMEABLE** | $516,952 | 514 | 47 | **$10,999** | $1,006 | 9.14% | $5,041,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,653,014** (99.4%) |
| gasto de anuncios sin pedidos en la ventana | $28,876 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| TEST Creativos - API | $22,265 | 17 |
| CAPI Nativo · Radios Baofeng BF-777S | $6,611 | 2 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249619947220390` -> {'V10': 273, 'Q58': 4}
- `120249894780920390` -> {'Q58': 216, 'IMPERMEABLE': 1, 'V10': 2}
- `120249894780890390` -> {'Q58': 240, 'V10': 5}
- `tiktok:descarte` -> {'RADIO': 5, 'V10': 17, 'IMPERMEABLE': 2, 'Q58': 6}
- `120250722484010390` -> {'V10': 162, 'Q58': 5}
- `120249619616140390` -> {'V10': 317, 'Q58': 5, 'IMPERMEABLE': 1}
- `120249619720720390` -> {'V10': 205, 'Q58': 1}
- `120249499375070390` -> {'IMPERMEABLE': 299, 'V10': 2}
- `120249619832930390` -> {'V10': 278, 'Q58': 7}
- `120249499667390390` -> {'IMPERMEABLE': 268, 'V10': 1}
- `120250016232010390` -> {'RADIO': 216, 'Q58': 7}
- `120249499411810390` -> {'IMPERMEABLE': 168, 'V10': 1}
- `120249894780900390` -> {'Q58': 113, 'V10': 2}
- `120250722450280390` -> {'RADIO': 15, 'Q58': 1}
- `120250016231990390` -> {'RADIO': 46, 'Q58': 2}
- `120250027970510390` -> {'Q58': 94, 'IMPERMEABLE': 2}
- `120250532378390390` -> {'RADIO': 48, 'Q58': 3}
- `122134287489394742` -> {'Q58': 2, 'V10': 1}
- `120250532588470390` -> {'V10': 37, 'Q58': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 | $359,639 | 46 | $7,818 | $181,275 | 20 | $9,064 | $120,115 | 8 | $15,014 | $62,461 | 5 | $12,492 |
| 2026-12-17 | $320,813 | 50 | $6,416 | $162,802 | 15 | $10,853 | $123,765 | 11 | $11,251 | $69,363 | 4 | $17,341 |
| 2026-12-18 | $259,520 | 35 | $7,415 | $147,397 | 18 | $8,189 | $106,869 | 10 | $10,687 | $81,398 | 6 | $13,566 |
| 2026-12-19 | $227,259 | 29 | $7,837 | $131,261 | 13 | $10,097 | $91,035 | 6 | $15,172 | $72,047 | 7 | $10,292 |
| 2026-12-20 | $264,689 | 34 | $7,785 | $156,219 | 16 | $9,764 | $123,197 | 10 | $12,320 | $81,029 | 8 | $10,129 |
| 2026-12-21 | $371,137 | 47 | $7,897 | $182,057 | 23 | $7,916 | $129,522 | 16 | $8,095 | $72,963 | 5 | $14,593 |
| 2026-12-22 | $375,132 | 41 | $9,150 | $182,571 | 18 | $10,143 | $119,788 | 10 | $11,979 | $77,691 | 12 | $6,474 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,627 | **$28,339** | $7,724 | 🟢 3.7x | $5,813,429 |
| **Q58** | $43,013 | **$32,497** | $9,297 | 🟢 3.5x | $2,853,608 |
| **RADIO** | $53,714 | **$40,758** | $11,469 | 🟢 3.6x | $2,079,535 |
| **IMPERMEABLE** | $28,089 | **$20,976** | $10,999 | 🟡 1.9x | $468,905 |

**Utilidad de la ventana: $11,215,476** ($1,602,211/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-16 a 2026-12-19 · mitad 2: 2026-12-20 a 2026-12-22. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $223,311 | 227 | 15 | **$14,887** | 6.6% | $20,639 | 🟡 72% | $12,666 → $19,330 | 8.6% → 4.5% | $1,092 → $871 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $113,374 | 122 | 7 | **$16,196** | 5.7% | $27,507 | 🟡 59% | $34,152 → $9,014 | 3.1% → 8.6% | $1,067 → $777 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $62,362 | 53 | 5 | **$12,472** | 9.4% | $21,389 | 🟡 58% | $18,057 → $8,749 | 7.1% → 12.0% | $1,290 → $1,050 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $51,960 | 38 | 7 | **$7,423** | 18.4% | $26,223 | 🟢 28% | $20,081 → $5,313 | 6.7% → 26.1% | $1,339 → $1,386 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $34,934 | 58 | 7 | **$4,991** | 12.1% | $17,889 | 🟢 28% | $4,718 → $5,354 | 12.9% → 11.1% | $609 → $595 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $25,344 | 14 | 2 | **$12,672** | 14.3% | $18,220 | 🟡 70% | $14,195 → $11,149 | 12.5% → 16.7% | $1,774 → $1,858 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $5,667 | 2 | 1 | **$5,667** | 50.0% | $17,777 | 🟢 32% | $1,040 → sin pedidos | — → 0.0% | — → $2,314 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $413,867 | 352 | 32 | **$12,933** | 9.1% | $32,209 | 🟢 40% | $14,823 → $11,266 | 7.7% → 10.9% | $1,134 → $1,228 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $349,686 | 358 | 43 | **$8,132** | 12.0% | $32,378 | 🟢 25% | $10,339 → $6,543 | 10.0% → 14.0% | $1,034 → $919 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $161,784 | 39 | 16 | **$10,112** | 41.0% | $30,969 | 🟢 33% | $6,943 → $17,082 | 61.1% → 23.8% | $4,243 → $4,067 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $95,484 | 68 | 9 | **$10,609** | 13.2% | $31,031 | 🟢 34% | $5,799 → $49,090 | 24.2% → 2.9% | $1,406 → $1,403 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $75,641 | 169 | 5 | **$15,128** | 3.0% | $29,523 | 🟡 51% | $22,196 → $10,417 | 2.2% → 3.8% | $488 → $401 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $47,120 | 55 | 2 | **$23,560** | 3.6% | $30,653 | 🔴 77% | $23,560 → — | 3.6% → — | $857 → — |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $486,245 | 331 | 39 | **$12,468** | 11.8% | $42,140 | 🟢 30% | $14,562 → $10,673 | 10.6% → 13.0% | $1,542 → $1,392 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $131,272 | 86 | 11 | **$11,934** | 12.8% | $32,876 | 🟢 36% | $17,966 → $8,487 | 7.7% → 20.6% | $1,382 → $1,747 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $69,475 | 34 | 4 | **$17,369** | 11.8% | $26,545 | 🟡 65% | $8,952 → sin pedidos | 25.0% → 0.0% | $2,238 → $1,870 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $66,572 | 16 | 4 | **$16,643** | 25.0% | $51,635 | 🟢 32% | $17,668 → $15,618 | 20.0% → 33.3% | $3,534 → $5,206 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $60,727 | 38 | 4 | **$15,182** | 10.5% | $69,060 | 🟢 22% | $12,218 → $24,074 | 13.0% → 6.7% | $1,594 → $1,605 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $823,334 | 375 | 87 | **$9,464** | 23.2% | $28,138 | 🟢 34% | $7,628 → $13,134 | 26.7% → 18.4% | $2,039 → $2,411 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $354,902 | 372 | 55 | **$6,453** | 14.8% | $27,937 | 🟢 23% | $6,867 → $6,053 | 14.9% → 14.7% | $1,024 → $887 |
| V10 | Motorizados - INTER · _LA RUTA_ | $343,680 | 417 | 43 | **$7,993** | 10.3% | $30,728 | 🟢 26% | $6,871 → $9,707 | 13.1% → 7.8% | $902 → $754 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $280,132 | 308 | 34 | **$8,239** | 11.0% | $28,466 | 🟢 29% | $6,742 → $10,984 | 14.1% → 7.9% | $951 → $867 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $221,498 | 398 | 13 | **$17,038** | 3.3% | $27,525 | 🟡 62% | $33,932 → $9,530 | 1.9% → 4.9% | $628 → $471 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $97,955 | 36 | 7 | **$13,994** | 19.4% | $27,903 | 🟡 50% | $11,840 → $16,864 | 16.0% → 27.3% | $1,894 → $4,599 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $36,962 | 45 | 6 | **$6,160** | 13.3% | $27,713 | 🟢 22% | $6,419 → $6,031 | 12.5% → 13.8% | $802 → $832 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $11,248 | 14 | 0 | **sin pedidos** | 0.0% | $28,339 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $889 → $491 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $4,923 | 2 | 0 | **sin pedidos** | 0.0% | $28,339 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $2,462 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $3,555 | 1 | 0 | **sin pedidos** | 0.0% | $28,339 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $1,777 → — |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · VIDEO · Desde $82.000 envío incluido_ | $22,265 | 17 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $1,310 → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $6,611 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,895 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $943 · 2 · $14,624 | $1,308 · 3 · $10,462 | $1,348 · 1 · $36,405 | $871 · 4 · $7,406 | $840 · 2 · $17,224 | $888 · 0 · — | $889 · 3 · $10,370 |
| IMPERMEABLE · Domiciliarios - API | $1,104 · 0 · — | $1,836 · 0 · — | $1,028 · 2 · $9,248 | $727 · 0 · — | $852 · 2 · $8,520 | $671 · 2 · $6,042 | $797 · 1 · $15,946 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $1,065 · 0 · — | $1,178 · 0 · — | $1,226 · 2 · $4,903 | $2,092 · 0 · — | $931 · 1 · $9,314 | $968 · 0 · — | $1,371 · 2 · $4,112 |
| IMPERMEABLE · TEST Creativos - API | — | sin conv · 0 · — | $1,272 · 0 · — | $1,397 · 1 · $11,174 | $1,266 · 3 · $3,798 | $1,559 · 2 · $5,458 | $1,367 · 1 · $9,570 |
| IMPERMEABLE · Motorizados - API | $586 · 2 · $2,343 | $669 · 0 · — | $506 · 1 · $5,055 | $756 · 1 · $3,780 | $460 · 1 · $5,986 | $638 · 1 · $5,100 | $830 · 1 · $4,977 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $1,129 · 1 · $4,515 | $1,614 · 0 · — | $2,447 · 0 · — | sin conv · 0 · — | $1,424 · 0 · — | $2,534 · 0 · — | $1,618 · 1 · $3,235 |
| IMPERMEABLE · CAPI Nativo · Impermeables | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — | — | — | $2,314 · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,147 · 5 · $11,472 | $1,093 · 1 · $56,828 | $1,022 · 5 · $11,444 | $1,341 · 4 · $12,736 | $1,506 · 4 · $15,436 | $1,091 · 6 · $10,909 | $1,169 · 7 · $9,188 |
| Q58 · Motorizados - Q58 | $1,116 · 2 · $22,312 | $984 · 6 · $8,527 | $988 · 5 · $9,678 | $1,075 · 5 · $8,386 | $1,020 · 9 · $5,781 | $924 · 11 · $5,208 | $835 · 5 · $10,853 |
| Q58 · CAPI Nativo · Q58 MAX | $4,595 · 2 · $11,488 | $3,308 · 5 · $3,969 | $2,988 · 2 · $8,963 | $15,626 · 2 · $7,813 | $4,718 · 0 · — | $3,401 · 1 · $34,007 | $4,656 · 4 · $9,312 |
| Q58 · Domiciliarios Q58 - | $1,357 · 3 · $3,618 | $1,808 · 0 · — | $1,036 · 4 · $2,848 | $1,642 · 1 · $11,493 | $1,343 · 0 · — | $1,683 · 0 · — | $1,268 · 1 · $16,485 |
| Q58 · Domiciliarios - Expancion - Q58 | $383 · 1 · $12,262 | $542 · 0 · — | $652 · 1 · $11,083 | $461 · 0 · — | $492 · 2 · $5,418 | $363 · 1 · $10,163 | $366 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | $851 · 2 · $16,600 | $911 · 0 · — | $694 · 0 · — | $798 · 0 · — | — | — | — |
| RADIO · RADIO - Seguridad / Negocios | $1,481 · 3 · $21,232 | $1,486 · 8 · $9,471 | $1,690 · 6 · $10,984 | $1,534 · 1 · $56,756 | $1,231 · 7 · $10,907 | $1,246 · 9 · $8,587 | $1,905 · 5 · $14,098 |
| RADIO · RADIO - Moteros | $1,344 · 1 · $17,468 | $1,145 · 1 · $20,614 | $1,645 · 0 · — | $1,568 · 2 · $7,842 | $1,766 · 1 · $21,186 | $1,892 · 3 · $6,308 | $1,608 · 3 · $6,432 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $3,217 · 0 · — | $2,581 · 0 · — | $1,498 · 2 · $4,492 | $2,282 · 2 · $3,422 | $1,939 · 0 · — | $2,241 · 0 · — | $1,547 · 0 · — |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $2,803 · 1 · $19,623 | $3,424 · 1 · $6,849 | $4,852 · 0 · — | sin conv · 0 · — | $5,634 · 1 · $5,634 | $14,515 · 0 · — | $2,772 · 1 · $11,087 |
| RADIO · RADIO - Fincas | $1,935 · 1 · $9,675 | $1,459 · 0 · — | $4,514 · 1 · $9,029 | $860 · 1 · $7,737 | $2,098 · 0 · — | $1,086 · 1 · $7,600 | $2,020 · 0 · — |
| V10 · CAPI Nativo · V10 2X | $2,146 · 22 · $8,586 | $2,194 · 20 · $6,033 | $2,028 · 10 · $7,098 | $1,587 · 6 · $10,318 | $2,673 · 4 · $15,372 | $2,296 · 10 · $16,759 | $2,449 · 15 · $10,121 |
| V10 · Domiciliarios VIDEO INTER - API | $1,057 · 7 · $6,494 | $802 · 11 · $4,736 | $1,267 · 4 · $12,350 | $1,131 · 5 · $7,691 | $926 · 9 · $6,173 | $802 · 10 · $5,131 | $935 · 9 · $6,958 |
| V10 · Motorizados - INTER | $791 · 8 · $4,943 | $915 · 4 · $13,270 | $984 · 5 · $8,856 | $928 · 9 · $4,639 | $790 · 8 · $7,012 | $686 · 6 · $8,920 | $792 · 3 · $18,470 |
| V10 · Domiciliarios - Expancion - INTER | $891 · 6 · $6,234 | $819 · 7 · $5,848 | $972 · 4 · $8,987 | $1,260 · 5 · $6,806 | $871 · 6 · $7,262 | $867 · 4 · $11,058 | $863 · 2 · $22,002 |
| V10 · Domiciliarios INTER - API | $676 · 0 · — | $573 · 2 · $19,210 | $624 · 1 · $33,714 | $662 · 1 · $29,771 | $444 · 3 · $9,624 | $559 · 3 · $9,884 | $426 · 3 · $9,082 |
| V10 · CAPI Nativo · V10 2X | $1,638 · 1 · $6,550 | $2,977 · 1 · $8,930 | $1,975 · 2 · $8,886 | $1,568 · 0 · — | $2,513 · 0 · — | $3,866 · 3 · $5,155 | $8,358 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $996 · 0 · — | $607 · 2 · $2,427 | sin conv · 0 · — | sin conv · 0 · — | $758 · 2 · $3,792 | $949 · 0 · — | $814 · 2 · $4,476 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | sin conv · 0 · — | $2,295 · 0 · — | $663 · 0 · — | $489 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | — | $2,172 · 0 · — | sin conv · 0 · — | — | — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $984 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — |
| SIN PEDIDOS · TEST Creativos - API | $2,282 · 0 · — | $936 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | — | — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $863 · 0 · — | sin conv · 0 · — |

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
