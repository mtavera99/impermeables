# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-25 11:33 Bogota.** Ventana **2026-12-18 a 2026-12-24** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,852,084 | 1715 | 237 | **$7,815** | $1,080 | 13.82% | $28,769,600 |
| **Q58** | $1,012,625 | 903 | 112 | **$9,041** | $1,121 | 12.40% | $17,088,500 |
| **RADIO** | $570,832 | 352 | 53 | **$10,770** | $1,622 | 15.06% | $8,595,000 |
| **IMPERMEABLE** | $475,271 | 468 | 45 | **$10,562** | $1,016 | 9.62% | $4,852,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$3,910,812** (99.9%) |
| gasto de anuncios sin pedidos en la ventana | $5,135 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · Radios Baofeng BF-777S | $4,163 | 3 |
| TEST Creativos - API | $972 | 0 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249894780890390` -> {'Q58': 248, 'V10': 5}
- `120249894780900390` -> {'Q58': 115, 'V10': 2}
- `120250722484010390` -> {'V10': 177, 'Q58': 6}
- `120249619720720390` -> {'V10': 209, 'Q58': 2}
- `120249619947220390` -> {'V10': 280, 'Q58': 4}
- `120249619616140390` -> {'V10': 326, 'Q58': 5, 'IMPERMEABLE': 1}
- `120249894780920390` -> {'V10': 3, 'Q58': 221, 'IMPERMEABLE': 1}
- `tiktok:descarte` -> {'IMPERMEABLE': 3, 'V10': 19, 'RADIO': 5, 'Q58': 6}
- `120249499667390390` -> {'IMPERMEABLE': 270, 'V10': 1}
- `120249499375070390` -> {'IMPERMEABLE': 300, 'V10': 2}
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
| 2026-12-18 | $259,520 | 35 | $7,415 | $147,397 | 18 | $8,189 | $106,869 | 10 | $10,687 | $81,398 | 6 | $13,566 |
| 2026-12-19 | $227,259 | 29 | $7,837 | $131,261 | 13 | $10,097 | $91,035 | 6 | $15,172 | $72,047 | 7 | $10,292 |
| 2026-12-20 | $264,689 | 34 | $7,785 | $156,219 | 16 | $9,764 | $123,197 | 10 | $12,320 | $81,029 | 8 | $10,129 |
| 2026-12-21 | $371,171 | 47 | $7,897 | $182,057 | 23 | $7,916 | $129,522 | 16 | $8,095 | $72,963 | 4 | $18,241 |
| 2026-12-22 | $375,930 | 40 | $9,398 | $183,037 | 17 | $10,767 | $120,209 | 9 | $13,357 | $77,896 | 12 | $6,491 |
| 2026-12-23 | $250,353 | 39 | $6,419 | $151,427 | 18 | $8,413 | $0 | 2 | $0 | $61,830 | 4 | $15,458 |
| 2026-12-24 | $103,162 | 13 | $7,936 | $61,227 | 7 | $8,747 | $0 | 0 | — | $28,108 | 4 | $7,027 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,612 | **$28,328** | $7,815 | 🟢 3.6x | $4,861,557 |
| **Q58** | $42,738 | **$32,285** | $9,041 | 🟢 3.6x | $2,603,284 |
| **RADIO** | $55,162 | **$41,876** | $10,770 | 🟢 3.9x | $1,648,603 |
| **IMPERMEABLE** | $28,286 | **$21,128** | $10,562 | 🟡 2.0x | $475,478 |

**Utilidad de la ventana: $9,588,921** ($1,369,846/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-18 a 2026-12-21 · mitad 2: 2026-12-22 a 2026-12-24. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $197,294 | 206 | 13 | **$15,176** | 6.3% | $20,754 | 🟡 73% | $18,795 → $10,954 | 5.1% → 8.7% | $960 → $953 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $94,067 | 109 | 9 | **$10,452** | 8.3% | $24,959 | 🟢 42% | $10,603 → $10,149 | 7.7% → 9.7% | $816 → $982 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $66,584 | 50 | 8 | **$8,323** | 16.0% | $25,168 | 🟢 33% | $7,064 → $12,100 | 19.4% → 10.5% | $1,367 → $1,274 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $55,154 | 45 | 5 | **$11,031** | 11.1% | $21,389 | 🟡 52% | $12,066 → $9,478 | 9.7% → 14.3% | $1,168 → $1,354 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $33,578 | 47 | 4 | **$8,394** | 8.5% | $17,875 | 🟢 47% | $6,640 → $13,657 | 8.3% → 9.1% | $553 → $1,242 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $19,696 | 7 | 1 | **$19,696** | 14.3% | $17,777 | 🔴 111% | sin pedidos → $6,945 | 0.0% → 50.0% | $2,550 → $3,472 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $8,898 | 4 | 0 | **sin pedidos** | 0.0% | $21,128 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,975 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $367,617 | 306 | 35 | **$10,503** | 11.4% | $30,900 | 🟢 34% | $12,387 → $8,266 | 9.7% → 14.4% | $1,207 → $1,191 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $311,410 | 344 | 44 | **$7,078** | 12.8% | $32,286 | 🟢 22% | $6,654 → $7,984 | 14.9% → 9.8% | $993 → $782 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $176,966 | 40 | 12 | **$14,747** | 30.0% | $31,162 | 🟢 47% | $16,342 → $13,608 | 25.0% → 35.0% | $4,086 → $4,763 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $90,002 | 70 | 7 | **$12,857** | 10.0% | $31,210 | 🟢 41% | $11,098 → $17,256 | 12.5% → 6.7% | $1,387 → $1,150 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $63,647 | 139 | 4 | **$15,912** | 2.9% | $29,302 | 🟡 54% | $10,438 → sin pedidos | 4.5% → 0.0% | $474 → $429 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $2,983 | 4 | 0 | **sin pedidos** | 0.0% | $32,285 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $746 → — |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $347,028 | 237 | 27 | **$12,853** | 11.4% | $44,469 | 🟢 29% | $12,013 → $17,684 | 11.5% → 10.8% | $1,381 → $1,912 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $93,253 | 55 | 9 | **$10,361** | 16.4% | $34,933 | 🟢 30% | $12,316 → $6,453 | 14.0% → 25.0% | $1,718 → $1,613 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $49,563 | 27 | 4 | **$12,391** | 14.8% | $26,545 | 🟢 47% | $9,667 → sin pedidos | 20.0% → 0.0% | $1,933 → $1,557 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $40,862 | 26 | 3 | **$13,621** | 11.5% | $75,861 | 🟢 18% | $10,919 → sin pedidos | 13.6% → 0.0% | $1,489 → $2,026 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $40,126 | 7 | 2 | **$20,063** | 28.6% | $41,985 | 🟢 48% | $29,013 → $11,113 | 33.3% → 25.0% | $9,671 → $2,778 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $630,687 | 297 | 63 | **$10,011** | 21.2% | $28,323 | 🟢 35% | $12,066 → $8,143 | 17.6% → 26.0% | $2,129 → $2,116 |
| V10 | Motorizados - INTER · _LA RUTA_ | $311,811 | 404 | 41 | **$7,605** | 10.1% | $30,926 | 🟢 25% | $6,987 → $8,936 | 11.7% → 7.9% | $819 → $704 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $310,808 | 318 | 48 | **$6,475** | 15.1% | $27,815 | 🟢 23% | $6,955 → $5,804 | 14.2% → 16.5% | $988 → $959 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $247,960 | 263 | 24 | **$10,332** | 9.1% | $27,582 | 🟢 37% | $8,305 → $18,035 | 11.5% → 5.1% | $956 → $920 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $179,661 | 328 | 15 | **$11,977** | 4.6% | $27,887 | 🟢 43% | $15,251 → $8,236 | 3.7% → 6.3% | $562 → $519 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $118,552 | 52 | 6 | **$19,759** | 11.5% | $27,915 | 🟡 71% | $11,482 → $61,144 | 19.2% → 3.8% | $2,208 → $2,352 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $32,726 | 37 | 5 | **$6,545** | 13.5% | $27,891 | 🟢 23% | $7,594 → $5,846 | 11.1% → 15.8% | $844 → $923 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $11,271 | 14 | 0 | **sin pedidos** | 0.0% | $28,328 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $743 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $6,032 | 2 | 0 | **sin pedidos** | 0.0% | $28,328 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $2,462 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,576 | 0 | 0 | **sin pedidos** | — | $28,328 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $4,163 | 3 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $1,384 → $1,395 |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · VIDEO · Desde $82.000 envío incluido_ | $972 | 0 | 0 | **sin pedidos** | — | — | 🔴 sin pedidos | sin pedidos → — | — → — | — → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-18 | 12-19 | 12-20 | 12-21 | 12-22 | 12-23 | 12-24 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $1,348 · 1 · $36,405 | $871 · 4 · $7,406 | $840 · 2 · $17,224 | $888 · 0 · — | $891 · 3 · $10,398 | $1,017 · 1 · $24,409 | $1,012 · 2 · $5,062 |
| IMPERMEABLE · Domiciliarios - API | $1,028 · 2 · $9,248 | $727 · 0 · — | $852 · 2 · $8,520 | $671 · 2 · $6,042 | $799 · 1 · $15,976 | $1,259 · 1 · $10,073 | $1,466 · 1 · $4,398 |
| IMPERMEABLE · TEST Creativos - API | $1,272 · 0 · — | $1,397 · 1 · $11,174 | $1,266 · 3 · $3,798 | $1,559 · 2 · $5,458 | $1,371 · 1 · $9,597 | $1,110 · 1 · $9,994 | $1,536 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $1,226 · 2 · $4,903 | $2,092 · 0 · — | $931 · 1 · $9,314 | $968 · 0 · — | $1,376 · 2 · $4,128 | $829 · 0 · — | sin conv · 0 · — |
| IMPERMEABLE · Motorizados - API | $506 · 1 · $5,055 | $756 · 1 · $3,780 | $460 · 1 · $5,986 | $638 · 0 · — | $831 · 1 · $4,986 | $1,076 · 0 · — | sin conv · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | $2,447 · 0 · — | sin conv · 0 · — | $1,424 · 0 · — | $2,534 · 0 · — | $1,618 · 1 · $3,235 | sin conv · 0 · — | sin conv · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | sin conv · 0 · — | sin conv · 0 · — | — | — | $2,326 · 0 · — | $1,625 · 0 · — | — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,022 · 5 · $11,444 | $1,341 · 4 · $12,736 | $1,506 · 4 · $15,436 | $1,091 · 6 · $10,909 | $1,173 · 7 · $9,220 | $1,173 · 6 · $8,208 | $1,319 · 3 · $6,157 |
| Q58 · Motorizados - Q58 | $988 · 5 · $9,678 | $1,075 · 5 · $8,386 | $1,020 · 9 · $5,781 | $924 · 11 · $5,208 | $835 · 5 · $10,860 | $774 · 6 · $6,965 | $653 · 3 · $5,227 |
| Q58 · CAPI Nativo · Q58 MAX | $2,988 · 2 · $8,963 | $15,626 · 2 · $7,813 | $4,718 · 0 · — | $3,401 · 1 · $34,007 | $4,675 · 3 · $12,468 | $3,674 · 3 · $13,473 | $17,432 · 1 · $17,432 |
| Q58 · Domiciliarios Q58 - | $1,036 · 4 · $2,848 | $1,642 · 1 · $11,493 | $1,343 · 0 · — | $1,683 · 0 · — | $1,269 · 1 · $16,497 | $1,196 · 1 · $13,153 | $810 · 0 · — |
| Q58 · Domiciliarios - Expancion - Q58 | $652 · 1 · $11,083 | $461 · 0 · — | $492 · 2 · $5,418 | $363 · 1 · $10,163 | $368 · 0 · — | $852 · 0 · — | $319 · 0 · — |
| Q58 · CAPI Nativo · Q58 MAX | $694 · 0 · — | $798 · 0 · — | — | — | — | — | — |
| RADIO · RADIO - Seguridad / Negocios | $1,690 · 6 · $10,984 | $1,534 · 1 · $56,756 | $1,231 · 7 · $10,907 | $1,246 · 9 · $8,587 | $1,912 · 4 · $17,684 | — | — |
| RADIO · RADIO - Moteros | $1,645 · 0 · — | $1,568 · 2 · $7,842 | $1,766 · 1 · $21,186 | $1,892 · 3 · $6,308 | $1,613 · 3 · $6,453 | — | — |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,498 · 2 · $4,492 | $2,282 · 2 · $3,422 | $1,939 · 0 · — | $2,241 · 0 · — | $1,557 · 0 · — | — | — |
| RADIO · RADIO - Fincas | $4,514 · 1 · $9,029 | $860 · 1 · $7,737 | $2,098 · 0 · — | $1,086 · 1 · $7,600 | $2,026 · 0 · — | — | — |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $4,852 · 0 · — | sin conv · 0 · — | $5,634 · 1 · $5,634 | $14,515 · 0 · — | $2,778 · 1 · $11,113 | — | — |
| V10 · CAPI Nativo · V10 2X | $2,028 · 10 · $7,098 | $1,587 · 6 · $10,318 | $2,673 · 4 · $15,372 | $2,296 · 10 · $16,760 | $2,453 · 14 · $10,863 | $1,765 · 17 · $4,776 | $1,865 · 2 · $17,716 |
| V10 · Motorizados - INTER | $984 · 5 · $8,856 | $928 · 9 · $4,639 | $790 · 8 · $7,012 | $686 · 6 · $8,920 | $793 · 3 · $18,513 | $738 · 8 · $5,446 | $474 · 2 · $8,530 |
| V10 · Domiciliarios VIDEO INTER - API | $1,267 · 4 · $12,350 | $1,131 · 5 · $7,691 | $926 · 9 · $6,173 | $802 · 10 · $5,132 | $938 · 9 · $6,980 | $1,096 · 5 · $7,894 | $766 · 6 · $2,297 |
| V10 · Domiciliarios - Expancion - INTER | $972 · 4 · $8,987 | $1,260 · 5 · $6,806 | $871 · 6 · $7,262 | $867 · 4 · $11,058 | $863 · 2 · $22,014 | $984 · 2 · $16,238 | $976 · 1 · $13,668 |
| V10 · Domiciliarios INTER - API | $624 · 1 · $33,714 | $662 · 1 · $29,771 | $444 · 3 · $9,624 | $559 · 3 · $9,884 | $427 · 3 · $9,105 | $661 · 3 · $7,049 | $613 · 1 · $9,190 |
| V10 · CAPI Nativo · V10 2X | $1,975 · 2 · $8,886 | $1,568 · 0 · — | $2,513 · 0 · — | $3,868 · 3 · $5,158 | $8,391 · 0 · — | $1,870 · 1 · $26,182 | $1,088 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | $758 · 2 · $3,792 | $949 · 0 · — | $815 · 2 · $4,482 | $2,167 · 1 · $4,334 | $706 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $2,295 · 0 · — | $663 · 0 · — | $489 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $2,172 · 0 · — | sin conv · 0 · — | — | — | — | sin conv · 0 · — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $863 · 0 · — | sin conv · 0 · — | — | — |
| SIN PEDIDOS · TEST Creativos - API | sin conv · 0 · — | sin conv · 0 · — | — | — | — | — | — |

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
