# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-15 23:17 Bogota.** Ventana **2026-12-08 a 2026-12-14** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,801,056 | 1884 | 179 | **$10,062** | $956 | 9.50% | $21,642,900 |
| **Q58** | $1,282,331 | 1369 | 127 | **$10,097** | $937 | 9.28% | $19,268,800 |
| **RADIO** | $928,662 | 481 | 68 | **$13,657** | $1,931 | 14.14% | $11,247,000 |
| **IMPERMEABLE** | $860,823 | 879 | 75 | **$11,478** | $979 | 8.53% | $7,119,900 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,872,872** (99.0%) |
| gasto de anuncios sin pedidos en la ventana | $48,606 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 19 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · Radios Baofeng BF-777S | $48,606 | 10 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249894780890390` -> {'Q58': 208, 'V10': 4}
- `120250722484010390` -> {'V10': 77, 'Q58': 2}
- `120249619720720390` -> {'V10': 192, 'Q58': 1}
- `120249619616140390` -> {'V10': 262, 'Q58': 4, 'IMPERMEABLE': 1}
- `120250027970510390` -> {'IMPERMEABLE': 2, 'Q58': 89}
- `120250016232010390` -> {'RADIO': 177, 'Q58': 7}
- `120249499375070390` -> {'IMPERMEABLE': 292, 'V10': 1}
- `120249619832930390` -> {'V10': 243, 'Q58': 7}
- `120249894780920390` -> {'Q58': 170, 'IMPERMEABLE': 1, 'V10': 2}
- `120249619947220390` -> {'V10': 228, 'Q58': 4}
- `120250722450280390` -> {'RADIO': 11, 'Q58': 1}
- `120249894780900390` -> {'Q58': 105, 'V10': 2}
- `tiktok:descarte` -> {'RADIO': 3, 'V10': 2, 'IMPERMEABLE': 1}
- `120250532378390390` -> {'RADIO': 44, 'Q58': 3}
- `122134287489394742` -> {'Q58': 2, 'V10': 1}
- `120250532588470390` -> {'V10': 37, 'Q58': 1}
- `120249499411810390` -> {'IMPERMEABLE': 161, 'V10': 1}
- `120250016231990390` -> {'RADIO': 42, 'Q58': 2}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 | $190,478 | 13 | $14,652 | $178,457 | 17 | $10,497 | $138,288 | 9 | $15,365 | $138,947 | 17 | $8,173 |
| 2026-12-09 | $226,610 | 22 | $10,300 | $200,060 | 17 | $11,768 | $184,189 | 7 | $26,313 | $151,096 | 3 | $50,365 |
| 2026-12-10 | $275,848 | 20 | $13,792 | $149,375 | 20 | $7,469 | $113,042 | 10 | $11,304 | $126,211 | 12 | $10,518 |
| 2026-12-11 | $294,850 | 27 | $10,920 | $157,660 | 18 | $8,759 | $125,540 | 8 | $15,692 | $108,932 | 20 | $5,447 |
| 2026-12-12 | $260,096 | 44 | $5,911 | $161,800 | 11 | $14,709 | $106,867 | 8 | $13,358 | $108,833 | 12 | $9,069 |
| 2026-12-13 | $280,072 | 28 | $10,003 | $194,706 | 26 | $7,489 | $134,798 | 17 | $7,929 | $131,331 | 6 | $21,888 |
| 2026-12-14 | $273,102 | 25 | $10,924 | $240,273 | 18 | $13,348 | $125,938 | 9 | $13,993 | $95,473 | 5 | $19,095 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,088 | **$27,923** | $10,062 | 🟡 2.8x | $3,197,189 |
| **Q58** | $41,640 | **$31,438** | $10,097 | 🟢 3.1x | $2,710,241 |
| **RADIO** | $59,150 | **$44,955** | $13,657 | 🟢 3.3x | $2,128,259 |
| **IMPERMEABLE** | $27,077 | **$20,195** | $11,478 | 🟡 1.8x | $653,800 |

**Utilidad de la ventana: $8,689,489** ($1,241,356/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-08 a 2026-12-11 · mitad 2: 2026-12-12 a 2026-12-14. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $220,076 | 355 | 23 | **$9,569** | 6.5% | $19,253 | 🟢 50% | $7,115 → $14,170 | 7.6% → 5.1% | $542 → $717 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $183,426 | 70 | 19 | **$9,654** | 27.1% | $19,842 | 🟢 49% | $11,018 → $7,316 | 24.0% → 35.0% | $2,644 → $2,560 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $176,462 | 207 | 14 | **$12,604** | 6.8% | $17,483 | 🟡 72% | $8,302 → $38,422 | 8.7% → 2.9% | $722 → $1,114 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $85,289 | 118 | 2 | **$42,644** | 1.7% | $18,613 | 🔴 229% | $58,353 → $26,936 | 1.3% → 2.3% | $778 → $626 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $71,842 | 75 | 5 | **$14,368** | 6.7% | $17,391 | 🔴 83% | $12,826 → $16,682 | 6.5% → 6.9% | $836 → $1,150 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $67,663 | 11 | 2 | **$33,832** | 18.2% | $23,949 | 🔴 141% | $51,944 → $15,719 | 12.5% → 33.3% | $6,493 → $5,240 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $56,065 | 43 | 2 | **$28,032** | 4.7% | $17,777 | 🔴 158% | $37,858 → $18,207 | 3.1% → 9.1% | $1,183 → $1,655 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $362,162 | 319 | 45 | **$8,048** | 14.1% | $32,259 | 🟢 25% | $7,674 → $8,475 | 13.3% → 15.1% | $1,023 → $1,280 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $328,844 | 365 | 39 | **$8,432** | 10.7% | $32,996 | 🟢 26% | $7,977 → $9,020 | 10.5% → 10.9% | $840 → $983 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $260,356 | 216 | 8 | **$32,544** | 3.7% | $29,831 | 🔴 109% | $24,488 → $45,972 | 5.2% → 2.5% | $1,275 → $1,149 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $193,048 | 397 | 9 | **$21,450** | 2.3% | $30,013 | 🟡 71% | $16,011 → $64,960 | 2.8% → 0.9% | $445 → $596 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $85,889 | 64 | 9 | **$9,543** | 14.1% | $30,212 | 🟢 32% | $11,817 → $7,724 | 10.3% → 20.0% | $1,212 → $1,545 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $52,032 | 8 | 4 | **$13,008** | 50.0% | $30,875 | 🟢 42% | $28,072 → $7,987 | 100.0% → 42.9% | $28,072 → $3,423 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $469,970 | 250 | 32 | **$14,687** | 12.8% | $47,331 | 🟢 31% | $19,151 → $11,214 | 9.3% → 18.2% | $1,776 → $2,039 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $145,401 | 74 | 9 | **$16,156** | 12.2% | $43,069 | 🟢 38% | $18,690 → $11,086 | 10.0% → 21.4% | $1,869 → $2,376 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $126,587 | 34 | 8 | **$15,823** | 23.5% | $47,987 | 🟢 33% | $17,678 → $13,968 | 28.6% → 20.0% | $5,051 → $2,794 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $93,397 | 65 | 3 | **$31,132** | 4.6% | $49,356 | 🟡 63% | $20,847 → sin pedidos | 6.5% → 0.0% | $1,360 → $1,624 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $93,307 | 58 | 10 | **$9,331** | 17.2% | $29,047 | 🟢 32% | $9,509 → $9,152 | 21.7% → 14.3% | $2,067 → $1,307 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $487,954 | 242 | 52 | **$9,384** | 21.5% | $27,812 | 🟢 34% | $11,457 → $7,310 | 18.1% → 26.5% | $2,069 → $1,939 |
| V10 | Motorizados - INTER · _LA RUTA_ | $369,623 | 458 | 43 | **$8,596** | 9.4% | $28,172 | 🟢 31% | $10,499 → $7,090 | 7.7% → 11.4% | $804 → $810 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $319,586 | 367 | 20 | **$15,979** | 5.4% | $27,731 | 🟡 58% | $17,506 → $14,113 | 4.8% → 6.6% | $834 → $934 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $251,573 | 394 | 19 | **$13,241** | 4.8% | $28,044 | 🟢 47% | $14,800 → $11,837 | 3.8% → 6.5% | $555 → $769 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $193,382 | 203 | 28 | **$6,906** | 13.8% | $28,494 | 🟢 24% | $6,823 → $6,929 | 11.8% → 14.5% | $803 → $1,003 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $114,298 | 182 | 6 | **$19,050** | 3.3% | $27,970 | 🟡 68% | $29,409 → $8,690 | 2.1% → 8.1% | $608 → $705 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $48,000 | 17 | 1 | **$48,000** | 5.9% | $27,813 | 🔴 173% | sin pedidos → $19,504 | 0.0% → 20.0% | $2,375 → $3,901 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $12,068 | 17 | 2 | **$6,034** | 11.8% | $27,565 | 🟢 22% | sin pedidos → $4,430 | 0.0% → 16.7% | $641 → $738 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $3,647 | 3 | 0 | **sin pedidos** | 0.0% | $27,923 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $960 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $925 | 1 | 1 | **$925** | 100.0% | $27,634 | 🟢 3% | $913 → sin pedidos | 100.0% → — | $913 → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $48,606 | 10 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $4,561 → $7,561 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-08 | 12-09 | 12-10 | 12-11 | 12-12 | 12-13 | 12-14 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $439 · 4 · $5,820 | $708 · 0 · — | $461 · 3 · $6,756 | $564 · 8 · $3,737 | $634 · 6 · $5,387 | $694 · 0 · — | $835 · 2 · $20,038 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $2,523 · 5 · $8,074 | $3,479 · 1 · $31,309 | $2,420 · 4 · $11,496 | $2,425 · 2 · $7,276 | $1,614 · 3 · $6,995 | $3,677 · 3 · $8,580 | sin conv · 1 · $4,486 |
| IMPERMEABLE · Domiciliarios - API | $517 · 3 · $7,576 | $949 · 0 · — | $820 · 2 · $8,612 | $709 · 7 · $4,049 | $1,005 · 1 · $25,119 | $1,021 · 1 · $30,632 | $1,507 · 0 · — |
| IMPERMEABLE · Motorizados - API | $712 · 1 · $12,810 | $716 · 0 · — | $897 · 0 · — | $856 · 0 · — | $504 · 1 · $9,570 | $678 · 0 · — | $834 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $727 · 1 · $7,996 | $742 · 0 · — | $958 · 1 · $7,668 | $995 · 1 · $10,949 | $1,294 · 0 · — | $1,025 · 1 · $12,297 | $1,201 · 1 · $12,012 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $11,406 · 0 · — | $4,574 · 0 · — | $8,194 · 1 · $16,389 | $1,797 · 0 · — | $3,659 · 0 · — | $2,696 · 0 · — | sin conv · 1 · $5,705 |
| IMPERMEABLE · TEST Creativos - API | $814 · 0 · — | $1,142 · 0 · — | $2,340 · 1 · $7,020 | $1,409 · 0 · — | $1,116 · 0 · — | $3,738 · 1 · $7,477 | $1,253 · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $839 · 9 · $4,384 | $922 · 7 · $7,640 | $1,290 · 2 · $20,634 | $1,162 · 6 · $8,331 | $1,247 · 2 · $24,936 | $1,066 · 12 · $5,774 | $1,730 · 7 · $8,403 |
| Q58 · Motorizados - Q58 | $683 · 5 · $7,508 | $993 · 4 · $12,167 | $797 · 7 · $5,810 | $900 · 6 · $8,103 | $862 · 4 · $11,205 | $1,087 · 8 · $7,335 | $997 · 5 · $9,969 |
| Q58 · CAPI Nativo · Q58 MAX | $1,278 · 1 · $53,674 | $2,232 · 1 · $31,242 | $1,043 · 1 · $23,997 | $796 · 2 · $6,763 | $897 · 0 · — | $637 · 2 · $7,964 | $1,446 · 1 · $96,887 |
| Q58 · Domiciliarios - Expancion - Q58 | $405 · 0 · — | $414 · 3 · $15,466 | $467 · 3 · $7,622 | $562 · 2 · $13,206 | $628 · 1 · $20,735 | $569 · 0 · — | $613 · 0 · — |
| Q58 · Domiciliarios Q58 - | $1,155 · 2 · $5,198 | $2,903 · 0 · — | $1,029 · 1 · $9,259 | $819 · 1 · $13,097 | $1,027 · 1 · $11,293 | $1,942 · 3 · $5,180 | $1,965 · 1 · $11,788 |
| Q58 · CAPI Nativo · Q58 MAX | sin conv · 0 · — | sin conv · 1 · $5,757 | $11,313 · 0 · — | sin conv · 0 · — | $1,663 · 3 · $3,326 | $4,524 · 0 · — | sin conv · 0 · — |
| RADIO · RADIO - Seguridad / Negocios | $1,937 · 5 · $12,009 | $1,799 · 5 · $16,551 | $1,307 · 2 · $25,478 | $2,125 · 2 · $37,180 | $2,318 · 4 · $15,649 | $2,267 · 11 · $7,419 | $1,601 · 3 · $19,216 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,333 · 1 · $27,992 | $2,833 · 3 · $14,163 | $1,905 · 1 · $22,861 | $1,567 · 1 · $18,802 | $2,063 · 0 · — | $3,428 · 2 · $6,856 | $1,847 · 1 · $9,234 |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $23,211 · 0 · — | $6,735 · 0 · — | $3,541 · 3 · $5,902 | $1,918 · 1 · $9,592 | $2,036 · 1 · $16,291 | $2,060 · 1 · $8,239 | $3,918 · 2 · $15,672 |
| RADIO · RADIO - Fincas | $1,162 · 0 · — | $2,037 · 0 · — | $950 · 1 · $11,403 | $1,304 · 2 · $5,214 | $2,116 · 0 · — | $2,132 · 0 · — | $1,066 · 0 · — |
| RADIO · RADIO - Moteros | $1,796 · 1 · $10,776 | $3,574 · 0 · — | $2,529 · 2 · $5,058 | $1,373 · 2 · $6,180 | $708 · 1 · $9,202 | $1,537 · 2 · $9,222 | $1,812 · 2 · $9,058 |
| V10 · CAPI Nativo · V10 2X | $2,850 · 2 · $21,373 | $1,490 · 6 · $5,713 | $1,973 · 9 · $15,567 | $2,307 · 9 · $8,973 | $1,710 · 14 · $5,374 | $1,520 · 9 · $5,404 | $3,009 · 3 · $22,066 |
| V10 · Motorizados - INTER | $761 · 3 · $16,999 | $838 · 6 · $9,778 | $750 · 0 · — | $844 · 10 · $5,906 | $776 · 10 · $4,968 | $740 · 6 · $10,360 | $941 · 8 · $7,289 |
| V10 · Domiciliarios - Expancion - INTER | $698 · 3 · $13,254 | $825 · 4 · $15,056 | $756 · 4 · $10,019 | $1,094 · 0 · — | $949 · 5 · $7,591 | $816 · 2 · $24,486 | $1,114 · 2 · $20,044 |
| V10 · Domiciliarios INTER - API | $386 · 3 · $9,393 | $564 · 3 · $13,151 | $669 · 2 · $14,380 | $682 · 1 · $36,808 | $637 · 4 · $8,434 | $741 · 3 · $15,565 | $998 · 3 · $12,647 |
| V10 · Domiciliarios VIDEO INTER - API | — | — | $694 · 1 · $5,550 | $823 · 5 · $7,077 | $917 · 9 · $4,383 | $932 · 5 · $10,817 | $1,155 · 8 · $7,365 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $571 · 1 · $19,977 | $624 · 1 · $25,583 | $479 · 0 · — | $789 · 1 · $24,449 | $801 · 1 · $10,416 | $691 · 1 · $14,514 | $380 · 1 · $1,140 |
| V10 · CAPI Nativo · V10 2X | sin conv · 0 · — | sin conv · 0 · — | $1,145 · 0 · — | $2,434 · 0 · — | $3,829 · 0 · — | $2,316 · 1 · $4,633 | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $747 · 0 · — | $240 · 0 · — | — | $864 · 0 · — | sin conv · 0 · — | $712 · 2 · $3,560 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | $625 · 0 · — | $457 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | — | sin conv · 0 · — | $858 · 1 · $858 | sin conv · 0 · — | sin conv · 0 · — | — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | $7,903 · 0 · — | $3,136 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $4,813 · 0 · — |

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
