# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-27 11:07 Bogota.** Ventana **2026-12-20 a 2026-12-26** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $1,706,346 | 1673 | 217 | **$7,863** | $1,020 | 12.97% | $26,378,600 |
| **Q58** | $903,149 | 834 | 103 | **$8,768** | $1,083 | 12.35% | $15,493,900 |
| **RADIO** | $372,928 | 235 | 38 | **$9,814** | $1,587 | 16.17% | $6,174,000 |
| **IMPERMEABLE** | $409,213 | 423 | 37 | **$11,060** | $967 | 8.75% | $3,996,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$3,391,636** (99.9%) |
| gasto de anuncios sin pedidos en la ventana | $3,802 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| CAPI Nativo · Radios Baofeng BF-777S | $3,802 | 3 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120249894780890390` -> {'Q58': 255, 'V10': 5}
- `120249619616140390` -> {'V10': 336, 'Q58': 5, 'IMPERMEABLE': 1}
- `120249619720720390` -> {'V10': 213, 'Q58': 2}
- `120250722484010390` -> {'V10': 190, 'Q58': 7}
- `120249499375070390` -> {'IMPERMEABLE': 303, 'V10': 2}
- `120249894780920390` -> {'Q58': 230, 'V10': 3, 'IMPERMEABLE': 1}
- `120249619947220390` -> {'V10': 287, 'Q58': 4}
- `120249499667390390` -> {'IMPERMEABLE': 272, 'V10': 1}
- `120250027970510390` -> {'Q58': 95, 'IMPERMEABLE': 3}
- `tiktok:descarte` -> {'V10': 23, 'RADIO': 6, 'IMPERMEABLE': 3, 'Q58': 6}
- `120249619832930390` -> {'V10': 282, 'Q58': 7}
- `120249894780900390` -> {'Q58': 119, 'V10': 2}
- `120250016232010390` -> {'RADIO': 215, 'Q58': 7}
- `120249499411810390` -> {'IMPERMEABLE': 167, 'V10': 1}
- `120250722450280390` -> {'RADIO': 15, 'Q58': 1}
- `120250016231990390` -> {'RADIO': 46, 'Q58': 2}
- `120250532378390390` -> {'RADIO': 48, 'Q58': 3}
- `122134287489394742` -> {'Q58': 2, 'V10': 1}
- `120250532588470390` -> {'V10': 37, 'Q58': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-20 | $264,689 | 34 | $7,785 | $156,219 | 16 | $9,764 | $123,197 | 10 | $12,320 | $81,029 | 8 | $10,129 |
| 2026-12-21 | $371,171 | 47 | $7,897 | $182,057 | 23 | $7,916 | $129,522 | 16 | $8,095 | $72,963 | 4 | $18,241 |
| 2026-12-22 | $375,930 | 40 | $9,398 | $183,037 | 17 | $10,767 | $120,209 | 9 | $13,357 | $77,896 | 12 | $6,491 |
| 2026-12-23 | $250,390 | 38 | $6,589 | $151,475 | 18 | $8,415 | $0 | 2 | $0 | $61,830 | 4 | $15,458 |
| 2026-12-24 | $103,402 | 11 | $9,400 | $61,477 | 6 | $10,246 | $0 | 0 | — | $28,167 | 4 | $7,042 |
| 2026-12-25 | $108,490 | 19 | $5,710 | $64,620 | 3 | $21,540 | $0 | 1 | $0 | $35,396 | 2 | $17,698 |
| 2026-12-26 | $232,274 | 28 | $8,296 | $104,264 | 20 | $5,213 | $0 | 0 | — | $51,932 | 3 | $17,311 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,779 | **$28,457** | $7,863 | 🟢 3.6x | $4,468,787 |
| **Q58** | $41,403 | **$31,254** | $8,768 | 🟢 3.6x | $2,316,063 |
| **RADIO** | $56,173 | **$42,657** | $9,814 | 🟢 4.3x | $1,248,032 |
| **IMPERMEABLE** | $28,427 | **$21,236** | $11,060 | 🟡 1.9x | $376,535 |

**Utilidad de la ventana: $8,409,418** ($1,201,345/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-20 a 2026-12-23 · mitad 2: 2026-12-24 a 2026-12-26. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $165,388 | 196 | 10 | **$16,539** | 5.1% | $20,870 | 🔴 79% | $20,190 → $11,062 | 4.4% → 6.6% | $897 → $725 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $76,101 | 87 | 8 | **$9,513** | 9.2% | $25,817 | 🟢 37% | $9,195 → $10,464 | 9.1% → 9.5% | $836 → $997 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $58,656 | 47 | 7 | **$8,379** | 14.9% | $26,223 | 🟢 32% | $5,986 → sin pedidos | 21.9% → 0.0% | $1,309 → $1,117 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $47,830 | 43 | 3 | **$15,943** | 7.0% | $18,857 | 🔴 85% | $10,971 → sin pedidos | 9.1% → 0.0% | $997 → $1,492 |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $34,993 | 39 | 2 | **$17,496** | 5.1% | $18,220 | 🔴 96% | $10,726 → sin pedidos | 6.2% → 0.0% | $670 → $1,934 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $18,013 | 6 | 1 | **$18,013** | 16.7% | $17,777 | 🔴 101% | $13,240 → sin pedidos | 16.7% → — | $2,207 → — |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $8,232 | 5 | 0 | **sin pedidos** | 0.0% | $21,236 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $1,975 → $331 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $324,922 | 283 | 30 | **$10,831** | 10.6% | $30,935 | 🟢 35% | $10,478 → $11,991 | 11.6% → 8.2% | $1,217 → $988 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $275,662 | 311 | 42 | **$6,563** | 13.5% | $31,455 | 🟢 21% | $6,626 → $6,387 | 13.4% → 13.9% | $885 → $889 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $162,400 | 41 | 10 | **$16,240** | 24.4% | $31,349 | 🟡 52% | $18,004 → $12,123 | 21.9% → 33.3% | $3,938 → $4,041 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $84,871 | 66 | 7 | **$12,124** | 10.6% | $31,306 | 🟢 39% | $31,128 → $4,523 | 4.3% → 25.0% | $1,353 → $1,131 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $55,294 | 133 | 5 | **$11,059** | 3.8% | $31,141 | 🟢 36% | $12,704 → $8,590 | 3.5% → 4.3% | $443 → $366 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $224,368 | 161 | 20 | **$11,218** | 12.4% | $45,053 | 🟢 25% | $11,218 → — | 12.4% → — | $1,394 → — |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $59,469 | 35 | 7 | **$8,496** | 20.0% | $34,132 | 🟢 25% | $8,496 → — | 20.6% → 0.0% | $1,749 → $0 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $33,733 | 18 | 0 | **sin pedidos** | 0.0% | $42,657 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $1,874 → — |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $31,262 | 6 | 2 | **$15,631** | 33.3% | $41,985 | 🟢 37% | $15,631 → — | 33.3% → — | $5,210 → — |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $24,096 | 15 | 1 | **$24,096** | 6.7% | $117,641 | 🟢 20% | $24,096 → — | 6.7% → — | $1,606 → — |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $623,386 | 301 | 61 | **$10,219** | 20.3% | $28,384 | 🟢 36% | $10,275 → $10,064 | 22.1% → 16.5% | $2,266 → $1,660 |
| V10 | Motorizados - INTER · _LA RUTA_ | $285,255 | 396 | 35 | **$8,150** | 8.8% | $29,229 | 🟢 28% | $8,698 → $6,955 | 8.6% → 9.3% | $751 → $648 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $282,707 | 323 | 44 | **$6,425** | 13.6% | $27,824 | 🟢 23% | $6,339 → $6,684 | 14.5% → 11.5% | $922 → $766 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $222,109 | 259 | 17 | **$13,065** | 6.6% | $27,552 | 🟢 47% | $11,736 → $19,266 | 7.6% → 4.1% | $888 → $781 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $145,420 | 306 | 17 | **$8,554** | 5.6% | $28,137 | 🟢 30% | $8,916 → $7,687 | 5.6% → 5.4% | $500 → $418 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $98,483 | 36 | 5 | **$19,697** | 13.9% | $27,972 | 🟡 70% | $19,220 → $21,601 | 16.0% → 9.1% | $3,075 → $1,964 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $33,167 | 37 | 5 | **$6,633** | 13.5% | $27,891 | 🟢 24% | $5,694 → sin pedidos | 16.1% → 0.0% | $918 → $783 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $11,364 | 11 | 3 | **$3,788** | 27.3% | $27,229 | 🟢 14% | sin pedidos → $3,418 | — → 27.3% | — → $932 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $2,343 | 3 | 0 | **sin pedidos** | 0.0% | $28,457 | 🔴 sin pedidos | sin pedidos → — | 0.0% → — | $781 → — |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,112 | 1 | 0 | **sin pedidos** | 0.0% | $28,457 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $326 |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $3,802 | 3 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → — | 0.0% → 0.0% | $1,901 → $0 |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-20 | 12-21 | 12-22 | 12-23 | 12-24 | 12-25 | 12-26 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $840 · 2 · $17,224 | $888 · 0 · — | $891 · 3 · $10,398 | $1,017 · 1 · $24,409 | $1,014 · 2 · $5,070 | $668 · 1 · $12,699 | $669 · 1 · $21,409 |
| IMPERMEABLE · Domiciliarios - API | $852 · 2 · $8,520 | $671 · 2 · $6,042 | $799 · 1 · $15,976 | $1,259 · 1 · $10,073 | $1,467 · 1 · $4,402 | $913 · 1 · $6,389 | $922 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $1,266 · 3 · $3,798 | $1,559 · 2 · $5,458 | $1,371 · 1 · $9,597 | $1,110 · 1 · $9,994 | $1,536 · 0 · — | $1,644 · 0 · — | $802 · 0 · — |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $931 · 1 · $9,314 | $968 · 0 · — | $1,376 · 2 · $4,128 | $829 · 0 · — | sin conv · 0 · — | $871 · 0 · — | $1,405 · 0 · — |
| IMPERMEABLE · Motorizados - API | $460 · 1 · $5,986 | $638 · 0 · — | $831 · 1 · $4,986 | $1,076 · 0 · — | sin conv · 0 · — | $2,646 · 0 · — | $987 · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | $1,424 · 0 · — | $2,534 · 0 · — | $1,618 · 1 · $3,235 | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| IMPERMEABLE · CAPI Nativo · Impermeables | — | — | $2,326 · 0 · — | $1,625 · 0 · — | — | $328 · 0 · — | sin conv · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,506 · 4 · $15,436 | $1,091 · 6 · $10,909 | $1,173 · 7 · $9,220 | $1,173 · 6 · $8,208 | $1,322 · 2 · $9,256 | $1,178 · 1 · $24,738 | $814 · 4 · $10,172 |
| Q58 · Motorizados - Q58 | $1,020 · 9 · $5,781 | $924 · 11 · $5,208 | $835 · 5 · $10,860 | $774 · 6 · $6,965 | $654 · 3 · $5,231 | $1,146 · 0 · — | $923 · 8 · $4,386 |
| Q58 · CAPI Nativo · Q58 MAX | $4,718 · 0 · — | $3,401 · 1 · $34,007 | $4,675 · 3 · $12,468 | $3,679 · 3 · $13,489 | $17,546 · 1 · $17,546 | $2,574 · 1 · $7,721 | $2,221 · 1 · $11,103 |
| Q58 · Domiciliarios Q58 - | $1,343 · 0 · — | $1,683 · 0 · — | $1,269 · 1 · $16,497 | $1,196 · 1 · $13,153 | $810 · 0 · — | $1,765 · 0 · — | $1,069 · 5 · $2,139 |
| Q58 · Domiciliarios - Expancion - Q58 | $492 · 2 · $5,418 | $363 · 1 · $10,163 | $368 · 0 · — | $852 · 0 · — | $324 · 0 · — | $352 · 0 · — | $418 · 2 · $3,347 |
| RADIO · RADIO - Seguridad / Negocios | $1,231 · 7 · $10,907 | $1,246 · 9 · $8,587 | $1,912 · 4 · $17,684 | — | — | — | — |
| RADIO · RADIO - Moteros | $1,766 · 1 · $21,186 | $1,892 · 3 · $6,308 | $1,613 · 3 · $6,453 | — | — | — | — |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $1,939 · 0 · — | $2,241 · 0 · — | $1,557 · 0 · — | — | — | — | — |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $5,634 · 1 · $5,634 | $14,515 · 0 · — | $2,778 · 1 · $11,113 | — | — | — | — |
| RADIO · RADIO - Fincas | $2,098 · 0 · — | $1,086 · 1 · $7,600 | $2,026 · 0 · — | — | — | — | — |
| V10 · CAPI Nativo · V10 2X | $2,673 · 4 · $15,372 | $2,296 · 10 · $16,760 | $2,453 · 14 · $10,863 | $1,765 · 17 · $4,776 | $1,870 · 2 · $17,764 | $1,296 · 4 · $6,158 | $1,710 · 10 · $10,086 |
| V10 · Motorizados - INTER | $790 · 8 · $7,012 | $686 · 6 · $8,920 | $793 · 3 · $18,513 | $739 · 7 · $6,228 | $474 · 1 · $17,073 | $688 · 5 · $4,680 | $751 · 5 · $7,207 |
| V10 · Domiciliarios VIDEO INTER - API | $926 · 9 · $6,173 | $802 · 10 · $5,132 | $938 · 9 · $6,980 | $1,097 · 5 · $7,897 | $768 · 5 · $2,766 | $692 · 2 · $12,102 | $825 · 4 · $8,873 |
| V10 · Domiciliarios - Expancion - INTER | $871 · 6 · $7,262 | $867 · 4 · $11,058 | $863 · 2 · $22,014 | $984 · 2 · $16,238 | $977 · 1 · $13,682 | $520 · 0 · — | $951 · 2 · $14,266 |
| V10 · Domiciliarios INTER - API | $444 · 3 · $9,624 | $559 · 3 · $9,884 | $427 · 3 · $9,105 | $661 · 3 · $7,049 | $615 · 1 · $9,220 | $345 · 3 · $3,681 | $404 · 1 · $18,172 |
| V10 · CAPI Nativo · V10 2X | $2,513 · 0 · — | $3,868 · 3 · $5,158 | $8,391 · 0 · — | $1,870 · 1 · $26,182 | $1,092 · 0 · — | $4,259 · 1 · $4,259 | $7,515 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $758 · 2 · $3,792 | $949 · 0 · — | $815 · 2 · $4,482 | $2,167 · 1 · $4,334 | $706 · 0 · — | sin conv · 0 · — | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | — | — | — | sin conv · 0 · — | — | $1,531 · 1 · $4,593 | $708 · 2 · $2,831 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $489 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — | — | — | — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — | $324 · 0 · — | — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | $863 · 0 · — | sin conv · 0 · — | — | — | — | — |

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
