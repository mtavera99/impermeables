# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-21 13:54 Bogota.** Ventana **2026-12-14 a 2026-12-20** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,979,447 | 1791 | 258 | **$7,672** | $1,105 | 14.41% | $31,395,500 |
| **Q58** | $1,243,070 | 1078 | 120 | **$10,359** | $1,153 | 11.13% | $18,635,200 |
| **RADIO** | $836,654 | 499 | 69 | **$12,125** | $1,677 | 13.83% | $10,966,000 |
| **IMPERMEABLE** | $533,273 | 533 | 44 | **$12,120** | $1,001 | 8.26% | $4,668,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,592,444** (99.0%) |
| gasto de anuncios sin pedidos en la ventana | $48,167 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| TEST Creativos - API | $37,343 | 36 |
| CAPI Nativo · Radios Baofeng BF-777S | $10,824 | 2 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250016232010390` -> {'RADIO': 210, 'Q58': 7}
- `tiktok:descarte` -> {'Q58': 5, 'V10': 13, 'RADIO': 3, 'IMPERMEABLE': 1}
- `120249894780920390` -> {'Q58': 203, 'IMPERMEABLE': 1, 'V10': 2}
- `120249619832930390` -> {'V10': 273, 'Q58': 7}
- `120249619947220390` -> {'V10': 262, 'Q58': 5}
- `120250722484010390` -> {'V10': 139, 'Q58': 4}
- `120249894780890390` -> {'Q58': 229, 'V10': 5}
- `120249619616140390` -> {'V10': 304, 'Q58': 5, 'IMPERMEABLE': 1}
- `120250027970510390` -> {'Q58': 94, 'IMPERMEABLE': 2}
- `120249619720720390` -> {'V10': 200, 'Q58': 1}
- `120249499375070390` -> {'IMPERMEABLE': 297, 'V10': 2}
- `120249499411810390` -> {'IMPERMEABLE': 166, 'V10': 1}
- `120249499667390390` -> {'IMPERMEABLE': 264, 'V10': 1}
- `120250722450280390` -> {'RADIO': 14, 'Q58': 1}
- `120250532378390390` -> {'RADIO': 48, 'Q58': 3}
- `120250016231990390` -> {'RADIO': 45, 'Q58': 2}
- `120249894780900390` -> {'Q58': 112, 'V10': 2}
- `122134287489394742` -> {'Q58': 2, 'V10': 1}
- `120250532588470390` -> {'V10': 37, 'Q58': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 | $273,114 | 24 | $11,380 | $240,348 | 18 | $13,353 | $126,030 | 9 | $14,003 | $95,568 | 5 | $19,114 |
| 2026-12-15 | $274,626 | 36 | $7,628 | $223,859 | 19 | $11,782 | $145,851 | 11 | $13,259 | $71,507 | 6 | $11,918 |
| 2026-12-16 | $359,639 | 49 | $7,340 | $181,275 | 20 | $9,064 | $120,115 | 8 | $15,014 | $62,461 | 6 | $10,410 |
| 2026-12-17 | $320,813 | 51 | $6,290 | $162,802 | 15 | $10,853 | $123,765 | 11 | $11,251 | $69,363 | 4 | $17,341 |
| 2026-12-18 | $259,520 | 35 | $7,415 | $147,397 | 18 | $8,189 | $106,869 | 13 | $8,221 | $81,398 | 6 | $13,566 |
| 2026-12-19 | $227,259 | 29 | $7,837 | $131,261 | 14 | $9,376 | $91,035 | 7 | $13,005 | $72,047 | 9 | $8,005 |
| 2026-12-20 | $264,476 | 34 | $7,779 | $156,128 | 16 | $9,758 | $122,989 | 10 | $12,299 | $80,929 | 8 | $10,116 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,533 | **$28,267** | $7,672 | 🟢 3.7x | $5,313,411 |
| **Q58** | $43,665 | **$33,001** | $10,359 | 🟢 3.2x | $2,717,017 |
| **RADIO** | $53,245 | **$40,396** | $12,125 | 🟢 3.3x | $1,950,699 |
| **IMPERMEABLE** | $27,941 | **$20,861** | $12,120 | 🟡 1.7x | $384,632 |

**Utilidad de la ventana: $10,365,760** ($1,480,823/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-14 a 2026-12-17 · mitad 2: 2026-12-18 a 2026-12-20. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $231,184 | 237 | 15 | **$15,412** | 6.3% | $20,809 | 🟡 74% | $16,344 → $14,348 | 5.9% → 6.9% | $969 → $985 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $123,472 | 136 | 7 | **$17,639** | 5.1% | $29,766 | 🟡 59% | $35,972 → $10,306 | 2.6% → 8.3% | $947 → $859 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $66,837 | 58 | 4 | **$16,709** | 6.9% | $22,372 | 🟡 75% | $39,356 → $9,160 | 2.8% → 13.6% | $1,093 → $1,249 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $37,740 | 29 | 5 | **$7,548** | 17.2% | $23,284 | 🟢 32% | sin pedidos → $6,291 | 0.0% → 20.8% | $1,257 → $1,311 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $35,960 | 60 | 5 | **$7,192** | 8.3% | $17,578 | 🟢 41% | $10,578 → $4,935 | 6.2% → 10.7% | $661 → $529 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $28,226 | 13 | 3 | **$9,409** | 23.1% | $16,916 | 🟡 56% | $6,850 → sin pedidos | 30.0% → 0.0% | $2,055 → $2,558 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $9,854 | 0 | 4 | **$2,464** | — | $18,463 | 🟢 13% | $2,214 → sin pedidos | — → — | — → — |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $403,339 | 317 | 36 | **$11,204** | 11.4% | $33,919 | 🟢 33% | $10,612 → $12,134 | 12.1% → 10.4% | $1,283 → $1,258 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $335,920 | 323 | 37 | **$9,079** | 11.5% | $32,578 | 🟢 28% | $10,756 → $7,490 | 9.8% → 13.7% | $1,052 → $1,024 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $219,970 | 187 | 5 | **$43,994** | 2.7% | $29,700 | 🔴 148% | $43,397 → sin pedidos | 2.7% → 0.0% | $1,186 → $746 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $112,951 | 23 | 12 | **$9,413** | 52.2% | $30,926 | 🟢 30% | $8,157 → $11,924 | 61.5% → 40.0% | $5,020 → $4,770 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $88,431 | 64 | 11 | **$8,039** | 17.2% | $30,964 | 🟢 26% | $8,015 → $8,068 | 18.2% → 16.1% | $1,457 → $1,301 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $82,459 | 164 | 5 | **$16,492** | 3.0% | $26,799 | 🟡 62% | $25,442 → $10,525 | 1.9% → 5.0% | $489 → $526 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $470,053 | 314 | 38 | **$12,370** | 12.1% | $41,545 | 🟢 30% | $12,913 → $11,699 | 11.9% → 12.3% | $1,541 → $1,441 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $128,328 | 81 | 8 | **$16,041** | 9.9% | $31,140 | 🟡 52% | $18,356 → $13,726 | 8.3% → 12.1% | $1,530 → $1,664 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $104,788 | 28 | 7 | **$14,970** | 25.0% | $50,505 | 🟢 30% | $15,048 → $14,497 | 23.1% → 50.0% | $3,473 → $7,248 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $67,760 | 30 | 6 | **$11,293** | 20.0% | $32,978 | 🟢 34% | $20,152 → $6,864 | 13.3% → 26.7% | $2,687 → $1,830 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $65,725 | 46 | 3 | **$21,908** | 6.5% | $52,866 | 🟢 41% | $40,575 → $12,575 | 3.2% → 13.3% | $1,309 → $1,677 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $651,077 | 299 | 80 | **$8,138** | 26.8% | $27,928 | 🟢 29% | $7,612 → $9,718 | 29.7% → 20.6% | $2,261 → $2,004 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $349,763 | 346 | 52 | **$6,726** | 15.0% | $28,484 | 🟢 24% | $6,072 → $7,963 | 16.0% → 13.5% | $969 → $1,078 |
| V10 | Motorizados - INTER · _LA RUTA_ | $343,317 | 386 | 45 | **$7,629** | 11.7% | $30,583 | 🟢 25% | $8,749 → $6,459 | 10.2% → 13.7% | $894 → $883 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $274,120 | 292 | 35 | **$7,832** | 12.0% | $28,434 | 🟢 28% | $8,029 → $7,569 | 11.2% → 13.2% | $902 → $996 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $238,180 | 370 | 12 | **$19,848** | 3.2% | $27,436 | 🟡 72% | $20,835 → $18,467 | 3.4% → 3.0% | $708 → $563 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $66,131 | 29 | 4 | **$16,533** | 13.8% | $27,523 | 🟡 60% | $12,109 → $20,956 | 28.6% → 9.1% | $3,460 → $1,905 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $27,660 | 36 | 6 | **$4,610** | 16.7% | $27,482 | 🟢 17% | $5,016 → $3,798 | 15.4% → 20.0% | $772 → $760 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $21,472 | 28 | 1 | **$21,472** | 3.6% | $27,317 | 🔴 79% | $11,077 → sin pedidos | 7.1% → 0.0% | $791 → $742 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $5,942 | 4 | 0 | **sin pedidos** | 0.0% | $28,267 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $510 → $2,462 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $1,785 | 1 | 0 | **sin pedidos** | 0.0% | $28,267 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $992 → — |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · VIDEO · Desde $82.000 envío incluido_ | $37,343 | 36 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $1,010 → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $10,824 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $4,891 → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 | 12-19 | 12-20 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $837 · 2 · $20,085 | $936 · 1 · $29,947 | $943 · 2 · $14,624 | $1,308 · 3 · $10,462 | $1,348 · 1 · $36,405 | $871 · 4 · $7,406 | $839 · 2 · $17,202 |
| IMPERMEABLE · Domiciliarios - API | $1,507 · 0 · — | $448 · 2 · $8,522 | $1,104 · 0 · — | $1,836 · 0 · — | $1,028 · 2 · $9,248 | $727 · 1 · $16,002 | $852 · 2 · $8,516 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $1,201 · 1 · $12,012 | $940 · 0 · — | $1,065 · 0 · — | $1,178 · 0 · — | $1,226 · 2 · $4,903 | $2,092 · 0 · — | $931 · 1 · $9,307 |
| IMPERMEABLE · TEST Creativos - API | $1,253 · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | $1,272 · 0 · — | $1,397 · 2 · $5,587 | $1,264 · 3 · $3,793 |
| IMPERMEABLE · Motorizados - API | $834 · 0 · — | $587 · 0 · — | $586 · 2 · $2,343 | $669 · 0 · — | $506 · 1 · $5,055 | $756 · 1 · $3,780 | $459 · 1 · $5,970 |
| IMPERMEABLE · CAPI Nativo · Impermeables | sin conv · 1 · $5,705 | $1,829 · 1 · $5,488 | $1,129 · 1 · $4,515 | $1,614 · 0 · — | $2,447 · 0 · — | sin conv · 0 · — | $1,419 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | sin conv · 1 · $4,486 | sin conv · 1 · $4,328 | sin conv · 1 · $43 | — | sin conv · 0 · — | sin conv · 0 · — | — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,730 · 7 · $8,403 | $1,314 · 9 · $6,717 | $1,147 · 5 · $11,472 | $1,093 · 1 · $56,828 | $1,022 · 5 · $11,444 | $1,341 · 5 · $10,189 | $1,505 · 4 · $15,429 |
| Q58 · Motorizados - Q58 | $997 · 5 · $9,971 | $1,142 · 5 · $9,593 | $1,116 · 2 · $22,312 | $984 · 6 · $8,527 | $988 · 5 · $9,678 | $1,075 · 5 · $8,386 | $1,019 · 9 · $5,777 |
| Q58 · CAPI Nativo · Q58 MAX | $1,446 · 1 · $96,906 | $1,168 · 2 · $37,972 | $851 · 2 · $16,600 | $911 · 0 · — | $694 · 0 · — | $798 · 0 · — | — |
| Q58 · CAPI Nativo · Q58 MAX | sin conv · 0 · — | $6,486 · 1 · $12,973 | $4,595 · 2 · $11,488 | $3,308 · 5 · $3,969 | $2,988 · 2 · $8,963 | $15,626 · 2 · $7,813 | $4,714 · 0 · — |
| Q58 · Domiciliarios Q58 - | $1,972 · 1 · $11,831 | $1,062 · 2 · $6,374 | $1,357 · 3 · $3,618 | $1,808 · 0 · — | $1,036 · 4 · $2,848 | $1,642 · 1 · $11,493 | $1,343 · 0 · — |
| Q58 · Domiciliarios - Expancion - Q58 | $613 · 0 · — | $475 · 1 · $13,771 | $383 · 1 · $12,262 | $542 · 0 · — | $652 · 1 · $11,083 | $461 · 0 · — | $492 · 2 · $5,410 |
| RADIO · RADIO - Seguridad / Negocios | $1,602 · 3 · $19,228 | $1,609 · 7 · $10,574 | $1,481 · 3 · $21,232 | $1,486 · 8 · $9,471 | $1,690 · 8 · $8,238 | $1,534 · 2 · $28,378 | $1,229 · 7 · $10,890 |
| RADIO · RADIO - Moteros | $1,812 · 2 · $9,058 | $2,461 · 0 · — | $1,344 · 1 · $17,468 | $1,145 · 1 · $20,614 | $1,645 · 1 · $18,099 | $1,568 · 2 · $7,842 | $1,760 · 1 · $21,119 |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $3,918 · 2 · $15,672 | $3,608 · 2 · $16,238 | $2,803 · 1 · $19,623 | $3,424 · 1 · $6,849 | $4,852 · 0 · — | sin conv · 0 · — | $5,633 · 1 · $5,633 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,847 · 1 · $9,234 | $3,698 · 1 · $11,094 | $3,217 · 0 · — | $2,581 · 0 · — | $1,498 · 2 · $4,492 | $2,282 · 2 · $3,422 | $1,938 · 0 · — |
| RADIO · RADIO - Fincas | $1,073 · 0 · — | $1,103 · 0 · — | $1,935 · 1 · $9,675 | $1,459 · 0 · — | $4,514 · 1 · $9,029 | $860 · 1 · $7,737 | $2,096 · 0 · — |
| V10 · CAPI Nativo · V10 2X | $3,009 · 3 · $22,067 | $2,189 · 13 · $6,229 | $2,146 · 24 · $7,870 | $2,194 · 20 · $6,033 | $2,028 · 10 · $7,098 | $1,587 · 6 · $10,318 | $2,672 · 4 · $15,365 |
| V10 · Domiciliarios VIDEO INTER - API | $1,155 · 8 · $7,365 | $925 · 8 · $6,244 | $1,057 · 7 · $6,494 | $802 · 11 · $4,736 | $1,267 · 4 · $12,350 | $1,131 · 5 · $7,691 | $925 · 9 · $6,164 |
| V10 · Motorizados - INTER | $941 · 7 · $8,331 | $914 · 4 · $12,571 | $791 · 8 · $4,943 | $915 · 4 · $13,270 | $984 · 5 · $8,856 | $928 · 9 · $4,639 | $790 · 8 · $7,007 |
| V10 · Domiciliarios - Expancion - INTER | $1,114 · 2 · $20,044 | $843 · 5 · $8,431 | $891 · 6 · $6,234 | $819 · 7 · $5,848 | $972 · 4 · $8,987 | $1,260 · 5 · $6,806 | $871 · 6 · $7,259 |
| V10 · Domiciliarios INTER - API | $998 · 3 · $12,647 | $699 · 2 · $17,830 | $676 · 0 · — | $573 · 2 · $19,210 | $624 · 1 · $33,714 | $662 · 1 · $29,771 | $444 · 3 · $9,617 |
| V10 · CAPI Nativo · V10 2X | sin conv · 0 · — | sin conv · 0 · — | $1,638 · 1 · $6,550 | $2,977 · 1 · $8,930 | $1,975 · 2 · $8,886 | $1,568 · 0 · — | $2,508 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $712 · 2 · $3,560 | sin conv · 0 · — | $996 · 0 · — | $607 · 2 · $2,427 | sin conv · 0 · — | sin conv · 0 · — | $758 · 2 · $3,789 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $380 · 1 · $1,140 | $826 · 0 · — | — | sin conv · 0 · — | $2,295 · 0 · — | $663 · 0 · — | $489 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | $510 · 0 · — | — | — | $2,172 · 0 · — | sin conv · 0 · — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | sin conv · 0 · — | sin conv · 0 · — | $984 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · TEST Creativos - API | — | $794 · 0 · — | $2,282 · 0 · — | $936 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | $4,813 · 0 · — | $2,509 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |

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
