# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-29 12:13 Bogota.** Ventana **2026-12-22 a 2026-12-28** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,566,940 | 1506 | 198 | **$7,914** | $1,040 | 13.15% | $24,079,600 |
| **Q58** | $830,940 | 782 | 92 | **$9,032** | $1,063 | 11.76% | $14,036,700 |
| **RADIO** | $120,209 | 65 | 12 | **$10,017** | $1,849 | 18.46% | $2,061,000 |
| **IMPERMEABLE** | $374,734 | 413 | 34 | **$11,022** | $907 | 8.23% | $3,271,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$2,892,823** (100.0%) |
| gasto de anuncios sin pedidos en la ventana | $1,395 |
| anuncios clasificados por la forma de sus pedidos | 50 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · Radios Baofeng BF-777S | $1,395 | 1 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249894780890390` -> {'Q58': 268, 'V10': 5}
- `120249619947220390` -> {'V10': 294, 'Q58': 4}
- `tiktok:descarte` -> {'V10': 25, 'Q58': 8, 'RADIO': 6, 'IMPERMEABLE': 3}
- `120250722484010390` -> {'Q58': 9, 'V10': 212}
- `120249619832930390` -> {'V10': 286, 'Q58': 8}
- `120249619616140390` -> {'V10': 352, 'Q58': 5, 'IMPERMEABLE': 1}
- `120249894780900390` -> {'Q58': 125, 'V10': 2}
- `120249499667390390` -> {'IMPERMEABLE': 276, 'V10': 1}
- `120249619720720390` -> {'V10': 217, 'Q58': 2}
- `120249894780920390` -> {'Q58': 232, 'V10': 3, 'IMPERMEABLE': 1}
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
| 2026-12-22 | $375,930 | 40 | $9,398 | $183,037 | 17 | $10,767 | $120,209 | 9 | $13,357 | $77,896 | 11 | $7,081 |
| 2026-12-23 | $250,390 | 38 | $6,589 | $151,475 | 17 | $8,910 | $0 | 2 | $0 | $61,830 | 4 | $15,458 |
| 2026-12-24 | $103,402 | 10 | $10,340 | $61,477 | 6 | $10,246 | $0 | 0 | — | $28,167 | 4 | $7,042 |
| 2026-12-25 | $108,506 | 19 | $5,711 | $64,620 | 3 | $21,540 | $0 | 1 | $0 | $35,396 | 2 | $17,698 |
| 2026-12-26 | $232,566 | 28 | $8,306 | $104,373 | 20 | $5,219 | $0 | 0 | — | $52,091 | 3 | $17,364 |
| 2026-12-27 | $259,986 | 32 | $8,125 | $137,755 | 9 | $15,306 | $0 | 0 | — | $68,238 | 7 | $9,748 |
| 2026-12-28 | $236,160 | 31 | $7,618 | $128,203 | 20 | $6,410 | $0 | 0 | — | $51,116 | 3 | $17,039 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,812 | **$28,482** | $7,914 | 🟢 3.6x | $4,072,542 |
| **Q58** | $42,342 | **$31,979** | $9,032 | 🟢 3.5x | $2,111,125 |
| **RADIO** | $60,224 | **$45,784** | $10,017 | 🟢 4.6x | $429,200 |
| **IMPERMEABLE** | $25,729 | **$19,154** | $11,022 | 🟡 1.7x | $276,509 |

**Utilidad de la ventana: $6,889,375** ($984,196/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-22 a 2026-12-25 · mitad 2: 2026-12-26 a 2026-12-28. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $146,798 | 204 | 12 | **$12,233** | 5.9% | $19,400 | 🟡 63% | $13,074 → $11,393 | 6.8% → 5.2% | $891 → $589 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $70,072 | 88 | 7 | **$10,010** | 8.0% | $18,515 | 🟡 54% | $9,210 → $11,077 | 10.5% → 6.0% | $969 → $665 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $52,873 | 39 | 2 | **$26,436** | 5.1% | $17,687 | 🔴 149% | $14,566 → sin pedidos | 9.1% → 0.0% | $1,324 → $1,397 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $41,773 | 31 | 2 | **$20,886** | 6.5% | $17,529 | 🔴 119% | $12,094 → sin pedidos | 10.0% → 0.0% | $1,209 → $1,599 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $35,664 | 40 | 2 | **$17,832** | 5.0% | $23,238 | 🔴 77% | $18,974 → $16,690 | 7.7% → 3.7% | $1,460 → $618 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $19,322 | 6 | 3 | **$6,441** | 50.0% | $17,446 | 🟢 37% | $7,484 → $5,919 | 50.0% → 50.0% | $3,742 → $2,960 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $8,232 | 5 | 0 | **sin pedidos** | 0.0% | $19,154 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $1,646 → — |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $289,013 | 300 | 32 | **$9,032** | 10.7% | $31,093 | 🟢 29% | $10,469 → $7,763 | 11.4% → 10.1% | $1,190 → $786 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $237,714 | 271 | 25 | **$9,509** | 9.2% | $31,840 | 🟢 30% | $9,376 → $9,677 | 8.8% → 9.9% | $820 → $959 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $179,028 | 37 | 11 | **$16,275** | 29.7% | $31,309 | 🟡 52% | $12,892 → $25,297 | 34.8% → 21.4% | $4,484 → $5,421 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $76,525 | 62 | 13 | **$5,887** | 21.0% | $31,150 | 🟢 19% | $20,786 → $3,177 | 5.9% → 39.3% | $1,223 → $1,248 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $48,660 | 112 | 2 | **$24,330** | 1.8% | $31,997 | 🔴 76% | sin pedidos → $10,529 | 0.0% → 4.4% | $412 → $468 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $70,736 | 37 | 4 | **$17,684** | 10.8% | $50,873 | 🟢 35% | $17,684 → — | 10.8% → — | $1,912 → — |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $19,360 | 13 | 3 | **$6,453** | 23.1% | $30,405 | 🟢 21% | $6,453 → — | 25.0% → 0.0% | $1,613 → $0 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $11,113 | 4 | 1 | **$11,113** | 25.0% | $61,285 | 🟢 18% | $11,113 → — | 25.0% → — | $2,778 → — |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $10,896 | 7 | 0 | **sin pedidos** | 0.0% | $45,784 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $1,557 → — |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $8,104 | 4 | 0 | **sin pedidos** | 0.0% | $45,784 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $2,026 → — |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $587,377 | 293 | 71 | **$8,273** | 24.2% | $28,401 | 🟢 29% | $8,151 → $8,398 | 24.7% → 23.8% | $2,010 → $2,000 |
| V10 | Motorizados - INTER · _LA RUTA_ | $250,390 | 339 | 25 | **$10,016** | 7.4% | $29,727 | 🟢 34% | $8,725 → $12,310 | 8.0% → 6.4% | $702 → $791 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $246,758 | 285 | 43 | **$5,739** | 15.1% | $28,514 | 🟢 20% | $6,683 → $4,837 | 13.5% → 17.1% | $900 → $825 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $197,812 | 256 | 11 | **$17,983** | 4.3% | $30,430 | 🟡 59% | $21,155 → $15,340 | 3.9% → 4.7% | $826 → $719 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $126,473 | 248 | 17 | **$7,440** | 6.9% | $28,130 | 🟢 26% | $6,872 → $8,250 | 7.0% → 6.7% | $481 → $550 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $116,049 | 43 | 3 | **$38,683** | 7.0% | $27,778 | 🔴 139% | $32,721 → $50,607 | 7.4% → 6.2% | $2,424 → $3,163 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $22,865 | 22 | 4 | **$5,716** | 18.2% | $27,330 | 🟢 21% | $5,702 → $5,721 | 33.3% → 15.8% | $1,901 → $903 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $17,995 | 19 | 3 | **$5,998** | 15.8% | $28,108 | 🟢 21% | $5,997 → sin pedidos | 15.8% → — | $947 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $874 | 0 | 0 | **sin pedidos** | — | $28,482 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → — | — → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $347 | 1 | 0 | **sin pedidos** | 0.0% | $28,482 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $334 → — |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $1,395 | 1 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $1,395 → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 | 12-27 | 12-28 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $891 · 2 · $15,598 | $1,017 · 1 · $24,409 | $1,014 · 2 · $5,070 | $668 · 1 · $12,699 | $673 · 1 · $21,540 | $548 · 2 · $13,414 | $571 · 3 · $6,663 |
| IMPERMEABLE · Domiciliarios - API | $799 · 1 · $15,976 | $1,259 · 1 · $10,073 | $1,467 · 1 · $4,402 | $913 · 1 · $6,389 | $923 · 0 · — | $616 · 3 · $4,516 | $560 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $1,371 · 1 · $9,597 | $1,110 · 1 · $9,994 | $1,536 · 0 · — | $1,644 · 0 · — | $802 · 0 · — | $3,139 · 0 · — | $1,422 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $1,376 · 2 · $4,128 | $829 · 0 · — | sin conv · 0 · — | $871 · 0 · — | $1,407 · 0 · — | $1,488 · 0 · — | $2,260 · 0 · — |
| IMPERMEABLE · Motorizados - API | $831 · 1 · $4,986 | $1,076 · 0 · — | sin conv · 0 · — | $2,646 · 0 · — | $987 · 0 · — | $471 · 1 · $6,595 | $645 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | $1,618 · 1 · $3,235 | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | $1,471 · 2 · $2,206 | $4,811 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | $2,326 · 0 · — | $1,625 · 0 · — | — | $328 · 0 · — | sin conv · 0 · — | — | — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,173 · 7 · $9,220 | $1,173 · 5 · $9,849 | $1,322 · 2 · $9,256 | $1,178 · 1 · $24,738 | $815 · 4 · $10,184 | $853 · 6 · $8,243 | $696 · 7 · $5,970 |
| Q58 · Motorizados - Q58 | $835 · 5 · $10,860 | $774 · 6 · $6,965 | $654 · 3 · $5,231 | $1,146 · 0 · — | $924 · 8 · $4,391 | $972 · 2 · $19,922 | $984 · 1 · $31,480 |
| Q58 · CAPI Nativo · Q58 MAX | $4,675 · 3 · $12,468 | $3,679 · 3 · $13,489 | $17,546 · 1 · $17,546 | $2,574 · 1 · $7,721 | $2,222 · 1 · $11,108 | $4,372 · 1 · $26,230 | $12,851 · 1 · $38,553 |
| Q58 · Domiciliarios Q58 - | $1,269 · 1 · $16,497 | $1,196 · 1 · $13,153 | $810 · 0 · — | $1,765 · 0 · — | $1,071 · 5 · $2,142 | $1,863 · 0 · — | $1,018 · 6 · $1,867 |
| Q58 · Domiciliarios - Expancion - Q58 | $368 · 0 · — | $852 · 0 · — | $324 · 0 · — | $352 · 0 · — | $418 · 2 · $3,348 | $612 · 0 · — | $370 · 0 · — |
| RADIO · RADIO - Seguridad / Negocios | $1,912 · 4 · $17,684 | — | — | — | — | — | — |
| RADIO · RADIO - Moteros | $1,613 · 3 · $6,453 | — | — | — | — | — | — |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $2,778 · 1 · $11,113 | — | — | — | — | — | — |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,557 · 0 · — | — | — | — | — | — | — |
| RADIO · RADIO - Fincas | $2,026 · 0 · — | — | — | — | — | — | — |
| V10 · CAPI Nativo · V10 2X | $2,453 · 14 · $10,863 | $1,765 · 17 · $4,776 | $1,870 · 1 · $35,529 | $1,296 · 4 · $6,158 | $1,711 · 10 · $10,094 | $2,459 · 10 · $9,098 | $2,001 · 15 · $6,802 |
| V10 · Motorizados - INTER | $793 · 3 · $18,513 | $739 · 7 · $6,228 | $474 · 1 · $17,073 | $688 · 5 · $4,680 | $752 · 5 · $7,221 | $897 · 1 · $42,167 | $723 · 3 · $10,838 |
| V10 · Domiciliarios VIDEO INTER - API | $938 · 9 · $6,980 | $1,097 · 5 · $7,897 | $768 · 5 · $2,766 | $692 · 2 · $12,110 | $827 · 4 · $8,894 | $874 · 10 · $4,107 | $763 · 8 · $3,720 |
| V10 · Domiciliarios - Expancion - INTER | $863 · 2 · $22,014 | $984 · 2 · $16,238 | $977 · 1 · $13,682 | $520 · 0 · — | $951 · 2 · $14,271 | $878 · 0 · — | $502 · 4 · $7,536 |
| V10 · Domiciliarios INTER - API | $427 · 3 · $9,105 | $661 · 3 · $7,049 | $615 · 1 · $9,220 | $345 · 3 · $3,681 | $405 · 1 · $18,209 | $740 · 5 · $4,441 | $578 · 1 · $17,336 |
| V10 · CAPI Nativo · V10 2X | $8,391 · 0 · — | $1,870 · 1 · $26,182 | $1,092 · 0 · — | $4,259 · 1 · $4,259 | $7,529 · 0 · — | $3,839 · 0 · — | $2,227 · 1 · $20,042 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | sin conv · 0 · — | — | $1,531 · 1 · $4,593 | $708 · 2 · $2,832 | $1,794 · 0 · — | $618 · 1 · $4,325 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $815 · 2 · $4,482 | $2,167 · 1 · $4,334 | $706 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | — | — | — | — | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | sin conv · 0 · — | sin conv · 0 · — | $324 · 0 · — | — | — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | — | — | — | — | — | — |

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
