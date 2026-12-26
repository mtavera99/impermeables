# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-26 10:40 Bogota.** Ventana **2026-12-19 a 2026-12-25** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,701,090 | 1648 | 218 | **$7,803** | $1,032 | 13.23% | $26,532,600 |
| **Q58** | $930,053 | 823 | 96 | **$9,688** | $1,130 | 11.66% | $14,498,800 |
| **RADIO** | $463,963 | 293 | 44 | **$10,545** | $1,583 | 15.02% | $7,087,000 |
| **IMPERMEABLE** | $429,236 | 435 | 41 | **$10,469** | $987 | 9.43% | $4,365,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$3,524,342** (99.9%) |
| gasto de anuncios sin pedidos en la ventana | $4,103 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · Radios Baofeng BF-777S | $4,084 | 3 |
| TEST Creativos - API | $19 | 0 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249894780920390` -> {'Q58': 224, 'V10': 3, 'IMPERMEABLE': 1}
- `120250722484010390` -> {'V10': 182, 'Q58': 6}
- `120249894780900390` -> {'Q58': 116, 'V10': 2}
- `120249619616140390` -> {'V10': 328, 'Q58': 5, 'IMPERMEABLE': 1}
- `120249619720720390` -> {'V10': 211, 'Q58': 2}
- `120249619947220390` -> {'V10': 283, 'Q58': 4}
- `120249894780890390` -> {'Q58': 248, 'V10': 5}
- `tiktok:descarte` -> {'V10': 21, 'RADIO': 6, 'IMPERMEABLE': 3, 'Q58': 6}
- `120249499375070390` -> {'IMPERMEABLE': 301, 'V10': 2}
- `120249499667390390` -> {'IMPERMEABLE': 271, 'V10': 1}
- `120249619832930390` -> {'V10': 280, 'Q58': 7}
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
| 2026-12-19 | $227,259 | 29 | $7,837 | $131,261 | 13 | $10,097 | $91,035 | 6 | $15,172 | $72,047 | 7 | $10,292 |
| 2026-12-20 | $264,689 | 34 | $7,785 | $156,219 | 16 | $9,764 | $123,197 | 10 | $12,320 | $81,029 | 8 | $10,129 |
| 2026-12-21 | $371,171 | 47 | $7,897 | $182,057 | 23 | $7,916 | $129,522 | 16 | $8,095 | $72,963 | 4 | $18,241 |
| 2026-12-22 | $375,930 | 40 | $9,398 | $183,037 | 17 | $10,767 | $120,209 | 9 | $13,357 | $77,896 | 12 | $6,491 |
| 2026-12-23 | $250,390 | 38 | $6,589 | $151,475 | 18 | $8,415 | $0 | 2 | $0 | $61,830 | 4 | $15,458 |
| 2026-12-24 | $103,402 | 11 | $9,400 | $61,477 | 6 | $10,246 | $0 | 0 | — | $28,148 | 4 | $7,037 |
| 2026-12-25 | $108,249 | 19 | $5,697 | $64,527 | 3 | $21,509 | $0 | 1 | $0 | $35,323 | 2 | $17,662 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,688 | **$28,386** | $7,803 | 🟢 3.6x | $4,487,165 |
| **Q58** | $41,487 | **$31,319** | $9,688 | 🟢 3.2x | $2,076,600 |
| **RADIO** | $56,342 | **$42,787** | $10,545 | 🟢 4.1x | $1,418,667 |
| **IMPERMEABLE** | $27,791 | **$20,746** | $10,469 | 🟡 2.0x | $421,333 |

**Utilidad de la ventana: $8,403,766** ($1,200,538/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-19 a 2026-12-22 · mitad 2: 2026-12-23 a 2026-12-25. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $173,565 | 198 | 13 | **$13,351** | 6.6% | $20,050 | 🟡 67% | $14,040 → $11,802 | 6.2% → 7.5% | $871 → $891 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $81,925 | 98 | 8 | **$10,241** | 8.2% | $25,817 | 🟢 40% | $12,220 → $6,941 | 6.2% → 16.7% | $764 → $1,157 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $62,614 | 46 | 8 | **$7,827** | 17.4% | $25,168 | 🟢 31% | $6,154 → $19,534 | 22.6% → 6.7% | $1,390 → $1,302 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $50,579 | 43 | 3 | **$16,860** | 7.0% | $18,857 | 🔴 89% | $11,549 → sin pedidos | 10.3% → 0.0% | $1,195 → $1,138 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $33,828 | 39 | 3 | **$11,276** | 7.7% | $18,072 | 🟡 62% | $6,617 → sin pedidos | 9.4% → 0.0% | $620 → $1,997 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $17,788 | 6 | 1 | **$17,788** | 16.7% | $17,777 | 🔴 100% | $13,539 → sin pedidos | 16.7% → — | $2,256 → — |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $8,937 | 5 | 0 | **sin pedidos** | 0.0% | $20,746 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $2,680 → $1,193 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $335,146 | 271 | 30 | **$11,172** | 11.1% | $30,961 | 🟢 36% | $11,556 → $10,274 | 10.8% → 11.7% | $1,251 → $1,201 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $282,469 | 312 | 39 | **$7,243** | 12.5% | $31,661 | 🟢 23% | $6,852 → $8,547 | 13.8% → 9.5% | $947 → $810 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $166,921 | 37 | 11 | **$15,175** | 29.7% | $31,168 | 🟢 49% | $16,865 → $13,146 | 27.3% → 33.3% | $4,600 → $4,382 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $85,651 | 63 | 3 | **$28,550** | 4.8% | $31,031 | 🔴 92% | $30,298 → $25,056 | 4.8% → 4.8% | $1,443 → $1,193 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $58,270 | 138 | 3 | **$19,423** | 2.2% | $30,570 | 🟡 64% | $13,656 → sin pedidos | 3.0% → 0.0% | $414 → $444 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $1,596 | 2 | 0 | **sin pedidos** | 0.0% | $31,319 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $798 → — |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $281,124 | 198 | 21 | **$13,387** | 10.6% | $45,091 | 🟢 30% | $13,387 → — | 10.6% → — | $1,420 → — |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $75,154 | 44 | 9 | **$8,350** | 20.5% | $34,933 | 🟢 24% | $8,350 → — | 20.5% → — | $1,708 → — |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $40,578 | 21 | 2 | **$20,289** | 9.5% | $45,845 | 🟢 44% | $20,289 → — | 9.5% → — | $1,932 → — |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $35,274 | 6 | 2 | **$17,637** | 33.3% | $41,985 | 🟢 42% | $17,637 → — | 33.3% → — | $5,879 → — |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $31,833 | 24 | 2 | **$15,916** | 8.3% | $83,149 | 🟢 19% | $15,916 → — | 8.3% → — | $1,326 → — |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $584,400 | 281 | 57 | **$10,253** | 20.3% | $28,345 | 🟢 36% | $13,032 → $6,144 | 17.3% → 27.4% | $2,249 → $1,682 |
| V10 | Motorizados - INTER · _LA RUTA_ | $290,937 | 393 | 39 | **$7,460** | 9.9% | $28,786 | 🟢 26% | $7,958 → $6,464 | 9.8% → 10.1% | $784 → $651 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $285,567 | 314 | 45 | **$6,346** | 14.3% | $27,817 | 🟢 23% | $6,308 → $6,451 | 14.7% → 13.5% | $925 → $870 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $227,566 | 256 | 20 | **$11,378** | 7.8% | $27,541 | 🟢 41% | $9,757 → $20,567 | 9.5% → 3.9% | $927 → $801 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $157,001 | 306 | 17 | **$9,235** | 5.6% | $27,910 | 🟢 33% | $11,561 → $5,913 | 4.4% → 8.9% | $509 → $524 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $105,072 | 44 | 5 | **$21,014** | 11.4% | $27,972 | 🔴 75% | $21,604 → $20,130 | 15.0% → 8.3% | $3,241 → $1,678 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $33,166 | 37 | 5 | **$6,633** | 13.5% | $27,891 | 🟢 24% | $6,035 → $9,027 | 13.8% → 12.5% | $832 → $1,128 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $8,976 | 13 | 0 | **sin pedidos** | 0.0% | $28,386 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $624 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $6,273 | 3 | 1 | **$6,273** | 33.3% | $27,317 | 🟢 23% | sin pedidos → $5,693 | — → 33.3% | — → $1,898 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,132 | 1 | 0 | **sin pedidos** | 0.0% | $28,386 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $334 |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $4,084 | 3 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → 0.0% | $2,042 → $0 |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · VIDEO · Desde $82.000 envío incluido_ | $19 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → — | — → — | — → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-19 | 12-20 | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $871 · 4 · $7,406 | $840 · 2 · $17,224 | $888 · 0 · — | $891 · 3 · $10,398 | $1,017 · 1 · $24,409 | $1,013 · 2 · $5,064 | $667 · 1 · $12,670 |
| IMPERMEABLE · Domiciliarios - API | $727 · 0 · — | $852 · 2 · $8,520 | $671 · 2 · $6,042 | $799 · 1 · $15,976 | $1,259 · 1 · $10,073 | $1,467 · 1 · $4,402 | $907 · 1 · $6,349 |
| IMPERMEABLE · TEST Creativos - API | $1,397 · 1 · $11,174 | $1,266 · 3 · $3,798 | $1,559 · 2 · $5,458 | $1,371 · 1 · $9,597 | $1,110 · 1 · $9,994 | $1,536 · 0 · — | $1,644 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $2,092 · 0 · — | $931 · 1 · $9,314 | $968 · 0 · — | $1,376 · 2 · $4,128 | $829 · 0 · — | sin conv · 0 · — | $871 · 0 · — |
| IMPERMEABLE · Motorizados - API | $756 · 1 · $3,780 | $460 · 1 · $5,986 | $638 · 0 · — | $831 · 1 · $4,986 | $1,076 · 0 · — | sin conv · 0 · — | $2,644 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | sin conv · 0 · — | $1,424 · 0 · — | $2,534 · 0 · — | $1,618 · 1 · $3,235 | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | sin conv · 0 · — | — | — | $2,326 · 0 · — | $1,625 · 0 · — | — | $328 · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,341 · 4 · $12,736 | $1,506 · 4 · $15,436 | $1,091 · 6 · $10,909 | $1,173 · 7 · $9,220 | $1,173 · 6 · $8,208 | $1,322 · 2 · $9,256 | $1,176 · 1 · $24,705 |
| Q58 · Motorizados - Q58 | $1,075 · 5 · $8,386 | $1,020 · 9 · $5,781 | $924 · 11 · $5,208 | $835 · 5 · $10,860 | $774 · 6 · $6,965 | $654 · 3 · $5,231 | $1,143 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | $15,626 · 2 · $7,813 | $4,718 · 0 · — | $3,401 · 1 · $34,007 | $4,675 · 3 · $12,468 | $3,679 · 3 · $13,489 | $17,546 · 1 · $17,546 | $2,573 · 1 · $7,719 |
| Q58 · Domiciliarios Q58 - | $1,642 · 1 · $11,493 | $1,343 · 0 · — | $1,683 · 0 · — | $1,269 · 1 · $16,497 | $1,196 · 1 · $13,153 | $810 · 0 · — | $1,760 · 0 · — |
| Q58 · Domiciliarios - Expancion - Q58 | $461 · 0 · — | $492 · 2 · $5,418 | $363 · 1 · $10,163 | $368 · 0 · — | $852 · 0 · — | $324 · 0 · — | $351 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | $798 · 0 · — | — | — | — | — | — | — |
| RADIO · RADIO - Seguridad / Negocios | $1,534 · 1 · $56,756 | $1,231 · 7 · $10,907 | $1,246 · 9 · $8,587 | $1,912 · 4 · $17,684 | — | — | — |
| RADIO · RADIO - Moteros | $1,568 · 2 · $7,842 | $1,766 · 1 · $21,186 | $1,892 · 3 · $6,308 | $1,613 · 3 · $6,453 | — | — | — |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $2,282 · 2 · $3,422 | $1,939 · 0 · — | $2,241 · 0 · — | $1,557 · 0 · — | — | — | — |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | $5,634 · 1 · $5,634 | $14,515 · 0 · — | $2,778 · 1 · $11,113 | — | — | — |
| RADIO · RADIO - Fincas | $860 · 1 · $7,737 | $2,098 · 0 · — | $1,086 · 1 · $7,600 | $2,026 · 0 · — | — | — | — |
| V10 · CAPI Nativo · V10 2X | $1,587 · 6 · $10,318 | $2,673 · 4 · $15,372 | $2,296 · 10 · $16,760 | $2,453 · 14 · $10,863 | $1,765 · 17 · $4,776 | $1,870 · 2 · $17,764 | $1,295 · 4 · $6,150 |
| V10 · Motorizados - INTER | $928 · 9 · $4,639 | $790 · 8 · $7,012 | $686 · 6 · $8,920 | $793 · 3 · $18,513 | $739 · 7 · $6,228 | $474 · 1 · $17,073 | $687 · 5 · $4,674 |
| V10 · Domiciliarios VIDEO INTER - API | $1,131 · 5 · $7,691 | $926 · 9 · $6,173 | $802 · 10 · $5,132 | $938 · 9 · $6,980 | $1,097 · 5 · $7,897 | $768 · 5 · $2,766 | $689 · 2 · $12,051 |
| V10 · Domiciliarios - Expancion - INTER | $1,260 · 5 · $6,806 | $871 · 6 · $7,262 | $867 · 4 · $11,058 | $863 · 2 · $22,014 | $984 · 2 · $16,238 | $977 · 1 · $13,682 | $518 · 0 · — |
| V10 · Domiciliarios INTER - API | $662 · 1 · $29,771 | $444 · 3 · $9,624 | $559 · 3 · $9,884 | $427 · 3 · $9,105 | $661 · 3 · $7,049 | $615 · 1 · $9,220 | $344 · 3 · $3,675 |
| V10 · CAPI Nativo · V10 2X | $1,568 · 0 · — | $2,513 · 0 · — | $3,868 · 3 · $5,158 | $8,391 · 0 · — | $1,870 · 1 · $26,182 | $1,092 · 0 · — | $4,252 · 1 · $4,252 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $758 · 2 · $3,792 | $949 · 0 · — | $815 · 2 · $4,482 | $2,167 · 1 · $4,334 | $706 · 0 · — | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $663 · 0 · — | $489 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | — | — | — | sin conv · 0 · — | — | $1,528 · 1 · $4,584 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — | $324 · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | sin conv · 0 · — | $863 · 0 · — | sin conv · 0 · — | — | — | — |
| SIN PEDIDOS · TEST Creativos - API | sin conv · 0 · — | — | — | — | — | — | — |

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
