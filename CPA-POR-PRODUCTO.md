# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-24 11:27 Bogota.** Ventana **2026-12-17 a 2026-12-23** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $2,069,191 | 1905 | 274 | **$7,552** | $1,086 | 14.38% | $33,470,400 |
| **Q58** | $1,113,894 | 993 | 120 | **$9,282** | $1,122 | 12.08% | $18,343,500 |
| **RADIO** | $694,585 | 434 | 64 | **$10,853** | $1,600 | 14.75% | $10,424,000 |
| **IMPERMEABLE** | $516,372 | 505 | 45 | **$11,475** | $1,023 | 8.91% | $4,799,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,394,042** (99.6%) |
| gasto de anuncios sin pedidos en la ventana | $17,873 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| TEST Creativos - API | $13,136 | 13 |
| CAPI Nativo · Radios Baofeng BF-777S | $4,737 | 2 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249619616140390` -> {'V10': 322, 'Q58': 5, 'IMPERMEABLE': 1}
- `tiktok:descarte` -> {'IMPERMEABLE': 3, 'V10': 19, 'RADIO': 5, 'Q58': 6}
- `120249499667390390` -> {'IMPERMEABLE': 270, 'V10': 1}
- `120250722484010390` -> {'V10': 175, 'Q58': 6}
- `120249499375070390` -> {'IMPERMEABLE': 300, 'V10': 2}
- `120249894780920390` -> {'Q58': 220, 'IMPERMEABLE': 1, 'V10': 2}
- `120249619832930390` -> {'V10': 280, 'Q58': 7}
- `120249894780900390` -> {'Q58': 114, 'V10': 2}
- `120249619947220390` -> {'V10': 277, 'Q58': 4}
- `120249619720720390` -> {'V10': 207, 'Q58': 1}
- `120249894780890390` -> {'Q58': 244, 'V10': 5}
- `120250016232010390` -> {'RADIO': 215, 'Q58': 7}
- `120249499411810390` -> {'IMPERMEABLE': 167, 'V10': 1}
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
| 2026-12-17 | $320,813 | 50 | $6,416 | $162,802 | 15 | $10,853 | $123,765 | 11 | $11,251 | $69,363 | 4 | $17,341 |
| 2026-12-18 | $259,520 | 35 | $7,415 | $147,397 | 18 | $8,189 | $106,869 | 10 | $10,687 | $81,398 | 6 | $13,566 |
| 2026-12-19 | $227,259 | 29 | $7,837 | $131,261 | 13 | $10,097 | $91,035 | 6 | $15,172 | $72,047 | 7 | $10,292 |
| 2026-12-20 | $264,689 | 34 | $7,785 | $156,219 | 16 | $9,764 | $123,197 | 10 | $12,320 | $81,029 | 8 | $10,129 |
| 2026-12-21 | $371,171 | 47 | $7,897 | $182,057 | 23 | $7,916 | $129,522 | 16 | $8,095 | $72,963 | 4 | $18,241 |
| 2026-12-22 | $375,907 | 40 | $9,398 | $182,956 | 17 | $10,762 | $120,197 | 9 | $13,355 | $77,866 | 12 | $6,489 |
| 2026-12-23 | $249,832 | 39 | $6,406 | $151,202 | 18 | $8,400 | $0 | 2 | $0 | $61,706 | 4 | $15,426 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,717 | **$28,409** | $7,552 | 🟢 3.8x | $5,714,819 |
| **Q58** | $42,569 | **$32,154** | $9,282 | 🟢 3.5x | $2,744,597 |
| **RADIO** | $53,853 | **$40,866** | $10,853 | 🟢 3.8x | $1,920,829 |
| **IMPERMEABLE** | $28,289 | **$21,130** | $11,475 | 🟡 1.8x | $434,500 |

**Utilidad de la ventana: $10,814,744** ($1,544,963/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-17 a 2026-12-20 · mitad 2: 2026-12-21 a 2026-12-23. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $218,492 | 220 | 14 | **$15,607** | 6.4% | $21,046 | 🟡 74% | $13,186 → $21,657 | 7.9% → 4.3% | $1,047 → $922 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $108,001 | 116 | 8 | **$13,500** | 6.9% | $26,228 | 🟡 51% | $17,474 → $9,526 | 5.7% → 8.7% | $998 → $828 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $61,979 | 47 | 8 | **$7,747** | 17.0% | $25,168 | 🟢 31% | $7,869 → $7,626 | 16.7% → 17.4% | $1,311 → $1,326 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $60,478 | 53 | 5 | **$12,096** | 9.4% | $21,389 | 🟡 57% | $12,303 → $11,785 | 10.0% → 8.7% | $1,230 → $1,025 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $35,604 | 55 | 4 | **$8,901** | 7.3% | $17,875 | 🟢 50% | $6,724 → $15,433 | 8.3% → 5.3% | $560 → $812 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $22,920 | 10 | 1 | **$22,920** | 10.0% | $17,777 | 🔴 129% | sin pedidos → $10,393 | 0.0% → 25.0% | $2,088 → $2,598 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $8,898 | 4 | 1 | **$8,898** | 25.0% | $17,777 | 🟡 50% | $997 → sin pedidos | — → 0.0% | — → $1,975 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $405,914 | 344 | 33 | **$12,300** | 9.6% | $30,814 | 🟢 40% | $16,195 → $9,430 | 7.5% → 12.1% | $1,212 → $1,141 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $346,830 | 372 | 47 | **$7,379** | 12.6% | $32,260 | 🟢 23% | $7,740 → $6,969 | 13.1% → 12.2% | $1,013 → $847 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $179,214 | 45 | 16 | **$11,201** | 35.6% | $30,979 | 🟢 36% | $7,506 → $15,952 | 56.2% → 24.1% | $4,222 → $3,850 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $97,794 | 71 | 7 | **$13,971** | 9.9% | $31,210 | 🟢 45% | $10,599 → $22,399 | 13.2% → 6.1% | $1,395 → $1,358 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $70,222 | 145 | 4 | **$17,556** | 2.8% | $29,302 | 🟡 60% | $14,321 → $27,258 | 3.7% → 1.6% | $530 → $426 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $13,920 | 16 | 0 | **sin pedidos** | 0.0% | $32,154 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $870 → — |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $422,793 | 288 | 35 | **$12,080** | 12.2% | $41,856 | 🟢 29% | $12,490 → $11,386 | 11.6% → 13.1% | $1,454 → $1,495 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $113,855 | 73 | 10 | **$11,386** | 13.7% | $33,895 | 🟢 34% | $18,896 → $6,378 | 7.8% → 27.3% | $1,482 → $1,740 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $59,888 | 31 | 4 | **$14,972** | 12.9% | $26,545 | 🟡 56% | $9,447 → sin pedidos | 21.1% → 0.0% | $1,989 → $1,842 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $51,074 | 33 | 3 | **$17,025** | 9.1% | $75,861 | 🟢 22% | $17,685 → $15,704 | 9.1% → 9.1% | $1,608 → $1,428 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $46,975 | 9 | 3 | **$15,658** | 33.3% | $48,418 | 🟢 32% | $10,674 → $25,628 | 50.0% → 20.0% | $5,337 → $5,126 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $715,800 | 333 | 81 | **$8,837** | 24.3% | $28,231 | 🟢 31% | $7,876 → $9,775 | 26.3% → 22.7% | $2,073 → $2,214 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $349,004 | 365 | 53 | **$6,585** | 14.5% | $28,146 | 🟢 23% | $6,742 → $6,396 | 14.6% → 14.4% | $987 → $919 |
| V10 | Motorizados - INTER · _LA RUTA_ | $347,707 | 426 | 43 | **$8,086** | 10.1% | $30,749 | 🟢 26% | $7,508 → $8,971 | 11.9% → 8.2% | $891 → $737 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $275,166 | 299 | 30 | **$9,172** | 10.0% | $28,561 | 🟢 32% | $7,022 → $15,084 | 13.4% → 5.9% | $942 → $894 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $208,863 | 380 | 16 | **$13,054** | 4.2% | $27,603 | 🟢 47% | $18,683 → $8,676 | 3.0% → 6.0% | $566 → $524 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $117,616 | 46 | 7 | **$16,802** | 15.2% | $27,830 | 🟡 60% | $16,955 → $16,688 | 12.0% → 19.0% | $2,035 → $3,179 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $33,327 | 39 | 7 | **$4,761** | 17.9% | $27,727 | 🟢 17% | $3,114 → $6,958 | 22.2% → 14.3% | $692 → $994 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $12,118 | 14 | 0 | **sin pedidos** | 0.0% | $28,409 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $803 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $6,032 | 2 | 0 | **sin pedidos** | 0.0% | $28,409 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $2,462 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $3,558 | 1 | 0 | **sin pedidos** | 0.0% | $28,409 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $1,777 → — |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · VIDEO · Desde $82.000 envío incluido_ | $13,136 | 13 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $1,010 → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $4,737 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,560 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-17 | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | 12-23 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $1,308 · 3 · $10,462 | $1,348 · 1 · $36,405 | $871 · 4 · $7,406 | $840 · 2 · $17,224 | $888 · 0 · — | $891 · 3 · $10,396 | $1,015 · 1 · $24,351 |
| IMPERMEABLE · Domiciliarios - API | $1,836 · 0 · — | $1,028 · 2 · $9,248 | $727 · 0 · — | $852 · 2 · $8,520 | $671 · 2 · $6,042 | $798 · 1 · $15,963 | $1,258 · 1 · $10,060 |
| IMPERMEABLE · TEST Creativos - API | sin conv · 0 · — | $1,272 · 0 · — | $1,397 · 1 · $11,174 | $1,266 · 3 · $3,798 | $1,559 · 2 · $5,458 | $1,371 · 1 · $9,597 | $1,110 · 1 · $9,992 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $1,178 · 0 · — | $1,226 · 2 · $4,903 | $2,092 · 0 · — | $931 · 1 · $9,314 | $968 · 0 · — | $1,374 · 2 · $4,123 | $827 · 0 · — |
| IMPERMEABLE · Motorizados - API | $669 · 0 · — | $506 · 1 · $5,055 | $756 · 1 · $3,780 | $460 · 1 · $5,986 | $638 · 0 · — | $831 · 1 · $4,986 | $1,069 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | $1,614 · 0 · — | $2,447 · 0 · — | sin conv · 0 · — | $1,424 · 0 · — | $2,534 · 0 · — | $1,618 · 1 · $3,235 | sin conv · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | sin conv · 0 · — | sin conv · 0 · — | — | — | $2,326 · 0 · — | $1,625 · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,093 · 1 · $56,828 | $1,022 · 5 · $11,444 | $1,341 · 4 · $12,736 | $1,506 · 4 · $15,436 | $1,091 · 6 · $10,909 | $1,173 · 7 · $9,220 | $1,171 · 6 · $8,198 |
| Q58 · Motorizados - Q58 | $984 · 6 · $8,527 | $988 · 5 · $9,678 | $1,075 · 5 · $8,386 | $1,020 · 9 · $5,781 | $924 · 11 · $5,208 | $835 · 5 · $10,860 | $773 · 6 · $6,956 |
| Q58 · CAPI Nativo · Q58 MAX | $3,308 · 5 · $3,969 | $2,988 · 2 · $8,963 | $15,626 · 2 · $7,813 | $4,718 · 0 · — | $3,401 · 1 · $34,007 | $4,665 · 3 · $12,441 | $3,667 · 3 · $13,444 |
| Q58 · Domiciliarios Q58 - | $1,808 · 0 · — | $1,036 · 4 · $2,848 | $1,642 · 1 · $11,493 | $1,343 · 0 · — | $1,683 · 0 · — | $1,269 · 1 · $16,497 | $1,196 · 1 · $13,153 |
| Q58 · Domiciliarios - Expancion - Q58 | $542 · 0 · — | $652 · 1 · $11,083 | $461 · 0 · — | $492 · 2 · $5,418 | $363 · 1 · $10,163 | $368 · 0 · — | $850 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | $911 · 0 · — | $694 · 0 · — | $798 · 0 · — | — | — | — | — |
| RADIO · RADIO - Seguridad / Negocios | $1,486 · 8 · $9,471 | $1,690 · 6 · $10,984 | $1,534 · 1 · $56,756 | $1,231 · 7 · $10,907 | $1,246 · 9 · $8,587 | $1,912 · 4 · $17,684 | — |
| RADIO · RADIO - Moteros | $1,145 · 1 · $20,614 | $1,645 · 0 · — | $1,568 · 2 · $7,842 | $1,766 · 1 · $21,186 | $1,892 · 3 · $6,308 | $1,612 · 3 · $6,449 | — |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $2,581 · 0 · — | $1,498 · 2 · $4,492 | $2,282 · 2 · $3,422 | $1,939 · 0 · — | $2,241 · 0 · — | $1,557 · 0 · — | — |
| RADIO · RADIO - Fincas | $1,459 · 0 · — | $4,514 · 1 · $9,029 | $860 · 1 · $7,737 | $2,098 · 0 · — | $1,086 · 1 · $7,600 | $2,026 · 0 · — | — |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $3,424 · 1 · $6,849 | $4,852 · 0 · — | sin conv · 0 · — | $5,634 · 1 · $5,634 | $14,515 · 0 · — | $2,778 · 1 · $11,113 | — |
| V10 · CAPI Nativo · V10 2X | $2,194 · 20 · $6,033 | $2,028 · 10 · $7,098 | $1,587 · 6 · $10,318 | $2,673 · 4 · $15,372 | $2,296 · 10 · $16,760 | $2,453 · 14 · $10,863 | $1,762 · 17 · $4,769 |
| V10 · Domiciliarios VIDEO INTER - API | $802 · 11 · $4,736 | $1,267 · 4 · $12,350 | $1,131 · 5 · $7,691 | $926 · 9 · $6,173 | $802 · 10 · $5,132 | $937 · 9 · $6,979 | $1,093 · 5 · $7,872 |
| V10 · Motorizados - INTER | $915 · 4 · $13,270 | $984 · 5 · $8,856 | $928 · 9 · $4,639 | $790 · 8 · $7,012 | $686 · 6 · $8,920 | $793 · 3 · $18,508 | $737 · 8 · $5,432 |
| V10 · Domiciliarios - Expancion - INTER | $819 · 7 · $5,848 | $972 · 4 · $8,987 | $1,260 · 5 · $6,806 | $871 · 6 · $7,262 | $867 · 4 · $11,058 | $863 · 2 · $22,014 | $982 · 2 · $16,206 |
| V10 · Domiciliarios INTER - API | $573 · 2 · $19,210 | $624 · 1 · $33,714 | $662 · 1 · $29,771 | $444 · 3 · $9,624 | $559 · 3 · $9,884 | $427 · 3 · $9,105 | $660 · 3 · $7,040 |
| V10 · CAPI Nativo · V10 2X | $2,977 · 1 · $8,930 | $1,975 · 2 · $8,886 | $1,568 · 0 · — | $2,513 · 0 · — | $3,868 · 3 · $5,158 | $8,391 · 0 · — | $1,865 · 1 · $26,104 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $607 · 2 · $2,427 | sin conv · 0 · — | sin conv · 0 · — | $758 · 2 · $3,792 | $949 · 0 · — | $815 · 2 · $4,482 | $2,160 · 1 · $4,319 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $2,295 · 0 · — | $663 · 0 · — | $489 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | $2,172 · 0 · — | sin conv · 0 · — | — | — | — | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $984 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — |
| SIN PEDIDOS · TEST Creativos - API | $936 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | — | — | — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $863 · 0 · — | sin conv · 0 · — | — |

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
