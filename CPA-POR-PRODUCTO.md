# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-28 14:59 Bogota.** Ventana **2026-12-21 a 2026-12-27** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,701,833 | 1596 | 214 | **$7,952** | $1,066 | 13.41% | $25,907,700 |
| **Q58** | $884,691 | 831 | 95 | **$9,313** | $1,065 | 11.43% | $14,324,900 |
| **RADIO** | $249,731 | 150 | 28 | **$8,919** | $1,665 | 18.67% | $4,748,000 |
| **IMPERMEABLE** | $396,544 | 424 | 35 | **$11,330** | $935 | 8.25% | $3,612,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$3,232,799** (99.9%) |
| gasto de anuncios sin pedidos en la ventana | $3,121 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · Radios Baofeng BF-777S | $3,121 | 3 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250722484010390` -> {'V10': 206, 'Q58': 7}
- `120249894780900390` -> {'Q58': 122, 'V10': 2}
- `120249619947220390` -> {'V10': 290, 'Q58': 4}
- `120249619616140390` -> {'V10': 345, 'Q58': 5, 'IMPERMEABLE': 1}
- `120249619832930390` -> {'V10': 285, 'Q58': 7}
- `120249894780890390` -> {'Q58': 261, 'V10': 5}
- `tiktok:descarte` -> {'Q58': 7, 'V10': 24, 'RADIO': 6, 'IMPERMEABLE': 3}
- `120249499667390390` -> {'IMPERMEABLE': 274, 'V10': 1}
- `120249619720720390` -> {'V10': 216, 'Q58': 2}
- `120249894780920390` -> {'Q58': 231, 'V10': 3, 'IMPERMEABLE': 1}
- `120249499411810390` -> {'V10': 2, 'IMPERMEABLE': 167}
- `120249499375070390` -> {'IMPERMEABLE': 304, 'V10': 2}
- `120250027970510390` -> {'Q58': 95, 'IMPERMEABLE': 3}
- `120250016232010390` -> {'RADIO': 215, 'Q58': 7}
- `120250722450280390` -> {'RADIO': 15, 'Q58': 1}
- `120250016231990390` -> {'RADIO': 46, 'Q58': 2}
- `120250532378390390` -> {'RADIO': 48, 'Q58': 3}
- `122134287489394742` -> {'Q58': 2, 'V10': 1}
- `120250532588470390` -> {'V10': 37, 'Q58': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-21 | $371,171 | 47 | $7,897 | $182,057 | 23 | $7,916 | $129,522 | 16 | $8,095 | $72,963 | 4 | $18,241 |
| 2026-12-22 | $375,930 | 40 | $9,398 | $183,037 | 17 | $10,767 | $120,209 | 9 | $13,357 | $77,896 | 11 | $7,081 |
| 2026-12-23 | $250,390 | 38 | $6,589 | $151,475 | 17 | $8,910 | $0 | 2 | $0 | $61,830 | 4 | $15,458 |
| 2026-12-24 | $103,402 | 10 | $10,340 | $61,477 | 6 | $10,246 | $0 | 0 | — | $28,167 | 4 | $7,042 |
| 2026-12-25 | $108,506 | 19 | $5,711 | $64,620 | 3 | $21,540 | $0 | 1 | $0 | $35,396 | 2 | $17,698 |
| 2026-12-26 | $232,566 | 28 | $8,306 | $104,373 | 20 | $5,219 | $0 | 0 | — | $52,086 | 3 | $17,362 |
| 2026-12-27 | $259,868 | 32 | $8,121 | $137,652 | 9 | $15,295 | $0 | 0 | — | $68,206 | 7 | $9,744 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,576 | **$28,300** | $7,952 | 🟢 3.6x | $4,354,366 |
| **Q58** | $41,484 | **$31,317** | $9,313 | 🟢 3.4x | $2,090,399 |
| **RADIO** | $56,935 | **$43,245** | $8,919 | 🟢 4.8x | $961,127 |
| **IMPERMEABLE** | $27,104 | **$20,216** | $11,330 | 🟡 1.8x | $310,999 |

**Utilidad de la ventana: $7,716,891** ($1,102,413/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-21 a 2026-12-24 · mitad 2: 2026-12-25 a 2026-12-27. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $157,885 | 204 | 9 | **$17,543** | 4.4% | $19,646 | 🔴 89% | $19,366 → $15,263 | 4.8% → 4.0% | $931 → $611 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $72,606 | 89 | 9 | **$8,067** | 10.1% | $18,296 | 🟢 44% | $8,507 → $7,518 | 10.2% → 10.0% | $868 → $752 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $56,678 | 41 | 4 | **$14,170** | 9.8% | $28,152 | 🟡 50% | $8,779 → sin pedidos | 15.4% → 0.0% | $1,351 → $1,438 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $45,963 | 38 | 2 | **$22,982** | 5.3% | $17,529 | 🔴 131% | $13,836 → sin pedidos | 8.7% → 0.0% | $1,203 → $1,219 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $35,602 | 40 | 2 | **$17,801** | 5.0% | $23,238 | 🔴 77% | $18,782 → $16,820 | 5.3% → 4.8% | $989 → $801 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $19,578 | 7 | 3 | **$6,526** | 42.9% | $17,446 | 🟢 37% | $12,019 → $3,780 | 25.0% → 66.7% | $3,005 → $2,520 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $8,232 | 5 | 0 | **sin pedidos** | 0.0% | $20,216 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $1,975 → $331 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $312,611 | 300 | 31 | **$10,084** | 10.3% | $30,993 | 🟢 33% | $9,888 → $10,442 | 11.7% → 8.5% | $1,156 → $890 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $263,505 | 301 | 35 | **$7,529** | 11.6% | $31,559 | 🟢 24% | $6,763 → $9,443 | 12.2% → 10.4% | $825 → $984 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $174,477 | 44 | 11 | **$15,862** | 25.0% | $31,309 | 🟡 51% | $16,178 → $15,018 | 26.7% → 21.4% | $4,314 → $3,218 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $80,459 | 60 | 7 | **$11,494** | 11.7% | $31,306 | 🟢 37% | $24,830 → $6,160 | 5.1% → 23.8% | $1,273 → $1,467 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $53,639 | 126 | 3 | **$17,880** | 2.4% | $31,632 | 🟡 57% | $32,141 → $10,749 | 1.3% → 4.3% | $407 → $457 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $148,017 | 99 | 13 | **$11,386** | 13.1% | $44,639 | 🟢 26% | $11,386 → — | 13.1% → — | $1,495 → — |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $38,283 | 23 | 6 | **$6,380** | 26.1% | $34,265 | 🟢 19% | $6,380 → — | 27.3% → 0.0% | $1,740 → $0 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $25,628 | 5 | 1 | **$25,628** | 20.0% | $61,285 | 🟢 42% | $25,628 → — | 20.0% → — | $5,126 → — |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $22,099 | 12 | 0 | **sin pedidos** | 0.0% | $43,245 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $1,842 → — |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $15,704 | 11 | 1 | **$15,704** | 9.1% | $117,641 | 🟢 13% | $15,704 → — | 9.1% → — | $1,428 → — |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $652,893 | 315 | 66 | **$9,892** | 21.0% | $28,367 | 🟢 35% | $10,391 → $9,020 | 21.0% → 20.9% | $2,182 → $1,882 |
| V10 | Motorizados - INTER · _LA RUTA_ | $271,393 | 372 | 28 | **$9,693** | 7.5% | $29,544 | 🟢 33% | $9,984 → $9,243 | 7.0% → 8.5% | $698 → $788 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $268,286 | 310 | 45 | **$5,962** | 14.5% | $27,852 | 🟢 21% | $5,774 → $6,302 | 15.7% → 12.8% | $905 → $807 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $211,900 | 247 | 11 | **$19,264** | 4.5% | $27,592 | 🟡 70% | $14,936 → $38,739 | 6.0% → 2.0% | $902 → $791 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $138,786 | 271 | 19 | **$7,305** | 7.0% | $28,127 | 🟢 26% | $8,733 → $5,717 | 6.1% → 8.4% | $533 → $481 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $111,474 | 38 | 5 | **$22,295** | 13.2% | $27,972 | 🔴 80% | $19,164 → $34,818 | 13.3% → 12.5% | $2,555 → $4,352 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $25,584 | 27 | 3 | **$8,528** | 11.1% | $28,108 | 🟢 30% | $8,375 → sin pedidos | 11.1% → — | $931 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $18,534 | 15 | 3 | **$6,178** | 20.0% | $27,229 | 🟢 23% | sin pedidos → $5,808 | — → 20.0% | — → $1,162 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,107 | 1 | 0 | **sin pedidos** | 0.0% | $28,300 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $324 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $876 | 0 | 0 | **sin pedidos** | — | $28,300 | 🔴 sin pedidos | sin pedidos → — | — → — | — → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $3,121 | 3 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $1,040 → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | 12-27 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $888 · 0 · — | $891 · 2 · $15,598 | $1,017 · 1 · $24,409 | $1,014 · 2 · $5,070 | $668 · 1 · $12,699 | $673 · 1 · $21,540 | $547 · 2 · $13,407 |
| IMPERMEABLE · Domiciliarios - API | $671 · 2 · $6,042 | $799 · 1 · $15,976 | $1,259 · 1 · $10,073 | $1,467 · 1 · $4,402 | $913 · 1 · $6,389 | $923 · 0 · — | $615 · 3 · $4,510 |
| IMPERMEABLE · TEST Creativos - API | $1,559 · 2 · $5,458 | $1,371 · 1 · $9,597 | $1,110 · 1 · $9,994 | $1,536 · 0 · — | $1,644 · 0 · — | $802 · 0 · — | $3,139 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $968 · 0 · — | $1,376 · 2 · $4,128 | $829 · 0 · — | sin conv · 0 · — | $871 · 0 · — | $1,407 · 0 · — | $1,488 · 0 · — |
| IMPERMEABLE · Motorizados - API | $638 · 0 · — | $831 · 1 · $4,986 | $1,076 · 0 · — | sin conv · 0 · — | $2,646 · 0 · — | $987 · 0 · — | $471 · 1 · $6,595 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $2,534 · 0 · — | $1,618 · 1 · $3,235 | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $1,471 · 2 · $2,206 |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | $2,326 · 0 · — | $1,625 · 0 · — | — | $328 · 0 · — | sin conv · 0 · — | — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,091 · 6 · $10,909 | $1,173 · 7 · $9,220 | $1,173 · 5 · $9,849 | $1,322 · 2 · $9,256 | $1,178 · 1 · $24,738 | $815 · 4 · $10,184 | $852 · 6 · $8,231 |
| Q58 · Motorizados - Q58 | $924 · 11 · $5,208 | $835 · 5 · $10,860 | $774 · 6 · $6,965 | $654 · 3 · $5,231 | $1,146 · 0 · — | $924 · 8 · $4,391 | $971 · 2 · $19,916 |
| Q58 · CAPI Nativo · Q58 MAX | $3,401 · 1 · $34,007 | $4,675 · 3 · $12,468 | $3,679 · 3 · $13,489 | $17,546 · 1 · $17,546 | $2,574 · 1 · $7,721 | $2,222 · 1 · $11,108 | $4,371 · 1 · $26,225 |
| Q58 · Domiciliarios Q58 - | $1,683 · 0 · — | $1,269 · 1 · $16,497 | $1,196 · 1 · $13,153 | $810 · 0 · — | $1,765 · 0 · — | $1,071 · 5 · $2,142 | $1,861 · 0 · — |
| Q58 · Domiciliarios - Expancion - Q58 | $363 · 1 · $10,163 | $368 · 0 · — | $852 · 0 · — | $324 · 0 · — | $352 · 0 · — | $418 · 2 · $3,348 | $612 · 0 · — |
| RADIO · RADIO - Seguridad / Negocios | $1,246 · 9 · $8,587 | $1,912 · 4 · $17,684 | — | — | — | — | — |
| RADIO · RADIO - Moteros | $1,892 · 3 · $6,308 | $1,613 · 3 · $6,453 | — | — | — | — | — |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $14,515 · 0 · — | $2,778 · 1 · $11,113 | — | — | — | — | — |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $2,241 · 0 · — | $1,557 · 0 · — | — | — | — | — | — |
| RADIO · RADIO - Fincas | $1,086 · 1 · $7,600 | $2,026 · 0 · — | — | — | — | — | — |
| V10 · CAPI Nativo · V10 2X | $2,296 · 10 · $16,760 | $2,453 · 14 · $10,863 | $1,765 · 17 · $4,776 | $1,870 · 1 · $35,529 | $1,296 · 4 · $6,158 | $1,711 · 10 · $10,094 | $2,457 · 10 · $9,092 |
| V10 · Motorizados - INTER | $686 · 6 · $8,920 | $793 · 3 · $18,513 | $739 · 7 · $6,228 | $474 · 1 · $17,073 | $688 · 5 · $4,680 | $752 · 5 · $7,221 | $897 · 1 · $42,165 |
| V10 · Domiciliarios VIDEO INTER - API | $802 · 10 · $5,132 | $938 · 9 · $6,980 | $1,097 · 5 · $7,897 | $768 · 5 · $2,766 | $692 · 2 · $12,110 | $827 · 4 · $8,894 | $873 · 10 · $4,103 |
| V10 · Domiciliarios - Expancion - INTER | $867 · 4 · $11,058 | $863 · 2 · $22,014 | $984 · 2 · $16,238 | $977 · 1 · $13,682 | $520 · 0 · — | $951 · 2 · $14,271 | $878 · 0 · — |
| V10 · Domiciliarios INTER - API | $559 · 3 · $9,884 | $427 · 3 · $9,105 | $661 · 3 · $7,049 | $615 · 1 · $9,220 | $345 · 3 · $3,681 | $405 · 1 · $18,209 | $740 · 5 · $4,440 |
| V10 · CAPI Nativo · V10 2X | $3,868 · 3 · $5,158 | $8,391 · 0 · — | $1,870 · 1 · $26,182 | $1,092 · 0 · — | $4,259 · 1 · $4,259 | $7,529 · 0 · — | $3,838 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $949 · 0 · — | $815 · 2 · $4,482 | $2,167 · 1 · $4,334 | $706 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | — | sin conv · 0 · — | — | $1,531 · 1 · $4,593 | $708 · 2 · $2,832 | $1,792 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — | $324 · 0 · — | — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | — | — | — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | $863 · 0 · — | sin conv · 0 · — | — | — | — | — | — |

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
