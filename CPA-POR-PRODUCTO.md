# 🎯 CPA exacto por producto — BikerPro

> **Ultima lectura: 2026-12-19 09:58 Bogota.** Ventana **2026-12-12 a 2026-12-18** (solo dias cerrados).
> Generado por `analisis/cpa-por-producto.py`. **Solo lectura** — regla 4-B.

El gasto se atribuye **por anuncio**, no por el nombre del conjunto: cada pedido guarda de que anuncio vino. No hay ninguna proporcion estimada en esta tabla.

## Resumen de la ventana

| producto | gasto | conv | pedidos | **CPA** | $/conv | cierre | recaudo |
|---|---|---|---|---|---|---|---|
| **V10** | $2,026,998 | 1878 | 267 | **$7,592** | $1,079 | 14.22% | $32,374,700 |
| **Q58** | $1,311,763 | 1217 | 127 | **$10,329** | $1,078 | 10.44% | $19,606,300 |
| **RADIO** | $863,741 | 474 | 76 | **$11,365** | $1,822 | 16.03% | $12,303,000 |
| **IMPERMEABLE** | $619,964 | 614 | 45 | **$13,777** | $1,010 | 7.33% | $4,355,000 |

### 🔎 Cuanta confianza tienen estos numeros

| | |
|---|---|
| gasto atribuido a un producto | **$4,822,466** (99.0%) |
| gasto de anuncios sin pedidos en la ventana | $49,933 |
| anuncios clasificados por la forma de sus pedidos | 49 |
| anuncios con pedidos de MAS de un producto | 20 ⚠️ |
| pedidos que no se pudieron clasificar | 0 ✅ |

Ese gasto **no se reparte entre los productos**: repartirlo seria volver a estimar, que es justo lo que este informe vino a eliminar. Si la cifra es grande, el CPA de arriba esta medido sobre menos gasto del real.

| conjunto | gasto sin atribuir | conv |
|---|---|---|
| TEST Creativos - API | $37,324 | 36 |
| CAPI Nativo · Radios Baofeng BF-777S | $12,609 | 2 |

### ⚠️ Anuncios con pedidos de mas de un producto

Un anuncio deberia vender un solo producto. Si aparece mezclado, o el anuncio cambio de creativo, o hay pedidos mal atribuidos (el bug del 1-oct).

- `120250722484010390` -> {'V10': 130, 'Q58': 4}
- `120249619832930390` -> {'V10': 263, 'Q58': 7}
- `120249894780920390` -> {'Q58': 184, 'IMPERMEABLE': 1, 'V10': 2}
- `120249619616140390` -> {'V10': 286, 'Q58': 4, 'IMPERMEABLE': 1}
- `120249619947220390` -> {'V10': 244, 'Q58': 5}
- `120249894780890390` -> {'Q58': 219, 'V10': 5}
- `120249619720720390` -> {'V10': 196, 'Q58': 1}
- `120249499667390390` -> {'IMPERMEABLE': 261, 'V10': 1}
- `120250016232010390` -> {'RADIO': 196, 'Q58': 7}
- `120249894780900390` -> {'Q58': 111, 'V10': 2}
- `120250016231990390` -> {'RADIO': 44, 'Q58': 2}
- `tiktok:descarte` -> {'V10': 9, 'RADIO': 3, 'Q58': 3, 'IMPERMEABLE': 1}
- `120249499411810390` -> {'IMPERMEABLE': 164, 'V10': 1}
- `120249499375070390` -> {'IMPERMEABLE': 294, 'V10': 1}
- `120250027970510390` -> {'Q58': 91, 'IMPERMEABLE': 2}
- `120250532378390390` -> {'RADIO': 46, 'Q58': 3}
- `120250722450280390` -> {'RADIO': 13, 'Q58': 1}
- `122134287489394742` -> {'Q58': 2, 'V10': 1}
- `120250532588470390` -> {'V10': 37, 'Q58': 1}
- `120249894780910390` -> {'V10': 1, 'Q58': 10}

## Dia por dia

| dia | gasto V10 | ped | CPA V10 | gasto Q58 | ped | CPA Q58 | gasto radio | ped | CPA radio | gasto imper | ped | CPA imper |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 | $260,096 | 44 | $5,911 | $161,800 | 11 | $14,709 | $106,867 | 8 | $13,358 | $108,833 | 12 | $9,069 |
| 2026-12-13 | $280,072 | 28 | $10,003 | $194,706 | 26 | $7,489 | $134,798 | 16 | $8,425 | $131,331 | 6 | $21,888 |
| 2026-12-14 | $273,114 | 24 | $11,380 | $240,348 | 18 | $13,353 | $126,030 | 9 | $14,003 | $95,568 | 5 | $19,114 |
| 2026-12-15 | $274,626 | 36 | $7,628 | $223,859 | 19 | $11,782 | $145,851 | 11 | $13,259 | $71,507 | 6 | $11,918 |
| 2026-12-16 | $359,639 | 49 | $7,340 | $181,275 | 20 | $9,064 | $120,115 | 8 | $15,014 | $62,461 | 6 | $10,410 |
| 2026-12-17 | $320,813 | 51 | $6,290 | $162,802 | 15 | $10,853 | $123,756 | 11 | $11,251 | $69,363 | 4 | $17,341 |
| 2026-12-18 | $258,638 | 35 | $7,390 | $146,973 | 18 | $8,165 | $106,324 | 13 | $8,179 | $80,901 | 6 | $13,484 |

## Cada producto contra SU propio equilibrio

*(Nunca el promedio de la cuenta como umbral — error #12.)*

| producto | contrib/entregado | **CPA de equilibrio** | CPA real | colchon | utilidad |
|---|---|---|---|---|---|
| **V10** | $37,146 | **$27,968** | $7,592 | 🟢 3.7x | $5,440,349 |
| **Q58** | $43,415 | **$32,808** | $10,329 | 🟢 3.2x | $2,854,816 |
| **RADIO** | $53,947 | **$40,938** | $11,365 | 🟢 3.6x | $2,247,560 |
| **IMPERMEABLE** | $26,288 | **$19,585** | $13,777 | 🔴 1.4x | $261,372 |

**Utilidad de la ventana: $10,804,097** ($1,543,442/dia)

## Por anuncio (= por conjunto)

*Mitad 1: 2026-12-12 a 2026-12-15 · mitad 2: 2026-12-16 a 2026-12-18. El semaforo mira el CPA de la ventana entera contra el equilibrio de SU producto: 🟢 menos del 50% · 🟡 50-75% · 🔴 mas del 75% (alarmas de 0-BL). Los pedidos llegan con atraso: los ultimos 1-2 dias de la mitad 2 suelen estar cortos.*

*El equilibrio de cada fila sale de la contribucion de LOS PEDIDOS DE ESE ANUNCIO (un combo x6 deja mas que una caja), con la misma devolucion que el resto del informe.*

| producto | conjunto | gasto | conv | ped | **CPA** | cierre | su equilibrio | % del equilibrio | CPA mitad 1 → 2 | cierre mitad 1 → 2 | $/conv mitad 1 → 2 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| IMPERMEABLE | Domiciliarios VIDEO - API · _VIDEO - Copia_ | $240,129 | 272 | 15 | **$16,009** | 5.5% | $20,850 | 🔴 77% | $15,933 → $16,122 | 4.7% → 7.3% | $755 → $1,180 |
| IMPERMEABLE | Domiciliarios - API · _Fondo azul sin personaje - Copia_ | $146,165 | 149 | 6 | **$24,361** | 4.0% | $17,399 | 🔴 140% | $23,472 → $26,140 | 3.7% → 4.8% | $877 → $1,245 |
| IMPERMEABLE | [EXP] Sur Lluvioso · Impermeable Tradicional · _VIDEO - Copia_ | $70,435 | 63 | 4 | **$17,609** | 6.3% | $21,313 | 🔴 83% | $21,384 → $13,834 | 5.1% → 8.3% | $1,097 → $1,153 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER VIDEO_ | $55,870 | 20 | 10 | **$5,587** | 50.0% | $18,926 | 🟢 30% | $6,942 → $166 | 40.0% → — | $2,777 → — |
| IMPERMEABLE | Motorizados - API · _Fondo azul sin personaje - Copia_ | $47,304 | 78 | 4 | **$11,826** | 5.1% | $17,725 | 🟡 67% | $32,219 → $5,028 | 1.9% → 11.5% | $620 → $580 |
| IMPERMEABLE | CAPI Nativo · Impermeables · _NATIVO · IMPER FONDO AZUL_ | $33,009 | 14 | 3 | **$11,003** | 21.4% | $16,916 | 🟡 65% | $10,604 → $11,802 | 33.3% → 12.5% | $3,534 → $1,475 |
| IMPERMEABLE | TEST Creativos - API · _TEST DIC · Kit 4 Piezas Fondo Noche ($59.900)_ | $27,052 | 18 | 1 | **$27,052** | 5.6% | $17,777 | 🔴 152% | $18,221 → sin pedidos | 9.1% → 0.0% | $1,656 → $1,262 |
| Q58 | Domiciliarios VIDEO Q58 - · _SON DOS_ | $409,748 | 343 | 41 | **$9,994** | 12.0% | $33,669 | 🟢 30% | $7,948 → $15,574 | 16.2% → 7.0% | $1,289 → $1,084 |
| Q58 | Motorizados - Q58 · _VERDE LIMA_ | $345,358 | 339 | 35 | **$9,867** | 10.3% | $32,469 | 🟢 30% | $9,151 → $11,080 | 11.1% → 9.2% | $1,017 → $1,022 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 ACOMPAÑANTE_ | $259,404 | 238 | 7 | **$37,058** | 2.9% | $29,972 | 🔴 124% | $42,776 → $22,762 | 2.7% → 3.8% | $1,156 → $859 |
| Q58 | Domiciliarios - Expancion - Q58 · _ACOMPAÑANTE - Copia_ | $113,402 | 208 | 4 | **$28,350** | 1.9% | $24,892 | 🔴 114% | $39,366 → $17,336 | 1.4% → 2.9% | $571 → $495 |
| Q58 | CAPI Nativo · Q58 MAX · _NATIVO · Q58 SON DOS_ | $97,610 | 26 | 13 | **$7,508** | 50.0% | $30,886 | 🟢 24% | $9,233 → $6,742 | 44.4% → 52.9% | $4,104 → $3,569 |
| Q58 | Domiciliarios Q58 - · _ACOMPAÑANTE_ | $86,241 | 63 | 14 | **$6,160** | 22.2% | $30,806 | 🟢 20% | $7,345 → $4,975 | 18.9% → 26.9% | $1,390 → $1,340 |
| RADIO | RADIO - Seguridad / Negocios · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $480,924 | 278 | 44 | **$10,930** | 15.8% | $41,965 | 🟢 26% | $11,036 → $10,790 | 17.2% → 14.3% | $1,903 → $1,541 |
| RADIO | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · COMBO X4 SEGURIDAD (k)_ | $119,621 | 39 | 8 | **$14,953** | 20.5% | $52,817 | 🟢 28% | $14,725 → $15,636 | 20.7% → 20.0% | $3,047 → $3,127 |
| RADIO | RADIO - Moteros · _ANUNCIO 1 - COMBO X2 MOTEROS ($99.000)_ | $119,135 | 84 | 8 | **$14,892** | 9.5% | $26,045 | 🟡 57% | $12,598 → $18,715 | 11.9% → 7.1% | $1,500 → $1,337 |
| RADIO | [EXP] Llanos y Boyacá · Radios Baofeng · _ANUNCIO 1 - COMBO X4 SEGURIDAD ($169.000)_ | $73,251 | 30 | 6 | **$12,208** | 20.0% | $32,978 | 🟢 37% | $11,088 → $14,450 | 23.5% → 15.4% | $2,609 → $2,223 |
| RADIO | RADIO - Fincas · _ANUNCIO 1 - MEGACOMBO X6 FINCAS ($229.000)_ | $70,810 | 43 | 2 | **$35,405** | 4.7% | $54,971 | 🟡 64% | sin pedidos → $14,430 | 0.0% → 14.3% | $1,447 → $2,062 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 COMBO DOS_ | $651,363 | 313 | 93 | **$7,004** | 29.7% | $27,846 | 🟢 25% | $6,950 → $7,043 | 28.9% → 30.3% | $2,008 → $2,137 |
| V10 | Motorizados - INTER · _LA RUTA_ | $357,312 | 418 | 44 | **$8,121** | 10.5% | $29,993 | 🟢 27% | $8,165 → $8,051 | 10.2% → 11.1% | $832 → $895 |
| V10 | Domiciliarios VIDEO INTER - API · _VIDEO INTERCOMUNICADORES_ | $349,156 | 353 | 52 | **$6,715** | 14.7% | $28,361 | 🟢 24% | $6,747 → $6,671 | 14.6% → 15.0% | $983 → $998 |
| V10 | Domiciliarios - Expancion - INTER · _COMBO DOS_ | $283,412 | 315 | 31 | **$9,142** | 9.8% | $28,615 | 🟢 32% | $12,084 → $6,720 | 7.5% → 13.2% | $910 → $886 |
| V10 | Domiciliarios INTER - API · _CANSADO DE GRITAR_ | $259,869 | 376 | 15 | **$17,325** | 4.0% | $27,995 | 🟡 62% | $12,836 → $35,279 | 5.9% → 1.8% | $751 → $619 |
| V10 | CAPI Nativo · V10 2X · _NATIVO · V10 CANSADO DE GRITAR_ | $57,892 | 21 | 5 | **$11,578** | 23.8% | $27,581 | 🟢 42% | $24,859 → $8,258 | 20.0% → 25.0% | $4,972 → $2,065 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _CANSADO DE GRITAR - Copia_ | $38,302 | 49 | 3 | **$12,767** | 6.1% | $27,482 | 🟢 46% | $11,720 → sin pedidos | 6.2% → 0.0% | $732 → $3,142 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _LA RUTA - Copia_ | $21,820 | 28 | 4 | **$5,455** | 14.3% | $27,441 | 🟢 20% | $4,492 → $6,418 | 16.7% → 12.5% | $749 → $802 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _VIDEO INTERCOMUNICADORES - Copia_ | $5,344 | 4 | 0 | **sin pedidos** | 0.0% | $27,968 | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $516 → $2,156 |
| V10 | [EXP] Costa Caribe · V10 Intercomunicadores · _COMBO DOS - Copia_ | $2,528 | 1 | 0 | **sin pedidos** | 0.0% | $27,968 | 🔴 sin pedidos | sin pedidos → sin pedidos | — → 0.0% | — → $1,757 |
| SIN PEDIDOS | TEST Creativos - API · _TEST DIC · VIDEO · Desde $82.000 envío incluido_ | $37,324 | 36 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → 0.0% | $794 → $1,309 |
| SIN PEDIDOS | CAPI Nativo · Radios Baofeng BF-777S · _NATIVO · MEGACOMBO X6 FINCAS (k)_ | $12,609 | 2 | 0 | **sin pedidos** | 0.0% | — | 🔴 sin pedidos | sin pedidos → sin pedidos | 0.0% → — | $5,035 → — |

### Ultimos 7 dias por conjunto: `$/conv · pedidos · CPA`

| conjunto | 12-12 | 12-13 | 12-14 | 12-15 | 12-16 | 12-17 | 12-18 |
|---|---|---|---|---|---|---|---|
| IMPERMEABLE · Domiciliarios VIDEO - API | $634 · 6 · $5,387 | $694 · 0 · — | $837 · 2 · $20,085 | $936 · 1 · $29,947 | $943 · 2 · $14,624 | $1,308 · 3 · $10,462 | $1,337 · 1 · $36,096 |
| IMPERMEABLE · Domiciliarios - API | $1,005 · 1 · $25,119 | $1,021 · 1 · $30,632 | $1,507 · 0 · — | $448 · 2 · $8,522 | $1,104 · 0 · — | $1,836 · 0 · — | $1,026 · 2 · $9,236 |
| IMPERMEABLE · [EXP] Sur Lluvioso · Impermeable Tradicional | $1,294 · 0 · — | $1,025 · 1 · $12,297 | $1,201 · 1 · $12,012 | $940 · 0 · — | $1,065 · 0 · — | $1,178 · 0 · — | $1,216 · 2 · $4,864 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $1,614 · 3 · $6,995 | $3,677 · 3 · $8,580 | sin conv · 1 · $4,486 | sin conv · 1 · $4,328 | sin conv · 1 · $43 | — | sin conv · 0 · — |
| IMPERMEABLE · Motorizados - API | $504 · 1 · $9,570 | $678 · 0 · — | $834 · 0 · — | $587 · 0 · — | $586 · 2 · $2,343 | $669 · 0 · — | $505 · 1 · $5,049 |
| IMPERMEABLE · CAPI Nativo · Impermeables | $3,659 · 0 · — | $2,696 · 0 · — | sin conv · 1 · $5,705 | $1,829 · 1 · $5,488 | $1,129 · 1 · $4,515 | $1,614 · 0 · — | $2,444 · 0 · — |
| IMPERMEABLE · TEST Creativos - API | $1,116 · 0 · — | $3,738 · 1 · $7,477 | $1,253 · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | $1,261 · 0 · — |
| Q58 · Domiciliarios VIDEO Q58 - | $1,247 · 2 · $24,936 | $1,066 · 12 · $5,774 | $1,730 · 7 · $8,403 | $1,314 · 9 · $6,717 | $1,147 · 5 · $11,472 | $1,093 · 1 · $56,828 | $1,020 · 5 · $11,426 |
| Q58 · Motorizados - Q58 | $862 · 4 · $11,205 | $1,087 · 8 · $7,335 | $997 · 5 · $9,971 | $1,142 · 5 · $9,593 | $1,116 · 2 · $22,312 | $984 · 6 · $8,527 | $985 · 5 · $9,650 |
| Q58 · CAPI Nativo · Q58 MAX | $897 · 0 · — | $637 · 2 · $7,964 | $1,446 · 1 · $96,906 | $1,168 · 2 · $37,972 | $851 · 2 · $16,600 | $911 · 0 · — | $694 · 0 · — |
| Q58 · Domiciliarios - Expancion - Q58 | $628 · 1 · $20,735 | $569 · 0 · — | $613 · 0 · — | $475 · 1 · $13,771 | $383 · 1 · $12,262 | $542 · 0 · — | $649 · 1 · $11,034 |
| Q58 · CAPI Nativo · Q58 MAX | $1,663 · 3 · $3,326 | $4,524 · 0 · — | sin conv · 0 · — | $6,486 · 1 · $12,973 | $4,595 · 2 · $11,488 | $3,308 · 5 · $3,969 | $2,976 · 2 · $8,926 |
| Q58 · Domiciliarios Q58 - | $1,027 · 1 · $11,293 | $1,942 · 3 · $5,180 | $1,972 · 1 · $11,831 | $1,062 · 2 · $6,374 | $1,357 · 3 · $3,618 | $1,808 · 0 · — | $1,029 · 4 · $2,830 |
| RADIO · RADIO - Seguridad / Negocios | $2,318 · 4 · $15,649 | $2,267 · 11 · $7,419 | $1,602 · 3 · $19,228 | $1,609 · 7 · $10,574 | $1,481 · 3 · $21,232 | $1,486 · 8 · $9,471 | $1,681 · 8 · $8,194 |
| RADIO · CAPI Nativo · Radios Baofeng BF-777S | $2,036 · 1 · $16,291 | $2,060 · 1 · $8,239 | $3,918 · 2 · $15,672 | $3,608 · 2 · $16,238 | $2,803 · 1 · $19,623 | $3,424 · 1 · $6,849 | $4,800 · 0 · — |
| RADIO · RADIO - Moteros | $708 · 1 · $9,202 | $1,537 · 2 · $9,222 | $1,812 · 2 · $9,058 | $2,461 · 0 · — | $1,344 · 1 · $17,468 | $1,145 · 1 · $20,614 | $1,642 · 1 · $18,064 |
| RADIO · [EXP] Llanos y Boyacá · Radios Baofeng | $2,063 · 0 · — | $3,428 · 2 · $6,856 | $1,847 · 1 · $9,234 | $3,698 · 1 · $11,094 | $3,217 · 0 · — | $2,579 · 0 · — | $1,488 · 2 · $4,466 |
| RADIO · RADIO - Fincas | $2,116 · 0 · — | $2,132 · 0 · — | $1,073 · 0 · — | $1,103 · 0 · — | $1,935 · 1 · $9,675 | $1,459 · 0 · — | $4,487 · 1 · $8,974 |
| V10 · CAPI Nativo · V10 2X | $1,710 · 14 · $5,374 | $1,520 · 9 · $5,404 | $3,009 · 3 · $22,067 | $2,189 · 13 · $6,229 | $2,146 · 24 · $7,870 | $2,194 · 20 · $6,033 | $2,022 · 10 · $7,076 |
| V10 · Motorizados - INTER | $776 · 10 · $4,968 | $740 · 6 · $10,360 | $941 · 7 · $8,331 | $914 · 4 · $12,571 | $791 · 8 · $4,943 | $915 · 4 · $13,270 | $983 · 5 · $8,849 |
| V10 · Domiciliarios VIDEO INTER - API | $917 · 9 · $4,383 | $932 · 5 · $10,817 | $1,155 · 8 · $7,365 | $925 · 8 · $6,244 | $1,057 · 7 · $6,494 | $802 · 11 · $4,736 | $1,261 · 4 · $12,299 |
| V10 · Domiciliarios - Expancion - INTER | $949 · 5 · $7,591 | $816 · 2 · $24,486 | $1,114 · 2 · $20,044 | $843 · 5 · $8,431 | $891 · 6 · $6,234 | $819 · 7 · $5,848 | $970 · 4 · $8,974 |
| V10 · Domiciliarios INTER - API | $637 · 4 · $8,434 | $741 · 3 · $15,565 | $998 · 3 · $12,647 | $699 · 2 · $17,830 | $676 · 0 · — | $573 · 2 · $19,210 | $622 · 1 · $33,593 |
| V10 · CAPI Nativo · V10 2X | $3,829 · 0 · — | $2,316 · 1 · $4,633 | sin conv · 0 · — | sin conv · 0 · — | $1,638 · 1 · $6,550 | $2,977 · 1 · $8,930 | $1,950 · 2 · $8,776 |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $801 · 1 · $10,416 | $691 · 1 · $14,514 | $380 · 1 · $1,140 | $826 · 0 · — | — | sin conv · 0 · — | $2,295 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | $864 · 0 · — | sin conv · 0 · — | $712 · 2 · $3,560 | sin conv · 0 · — | $996 · 0 · — | $607 · 2 · $2,427 | sin conv · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | — | $510 · 0 · — | — | — | $2,156 · 0 · — |
| V10 · [EXP] Costa Caribe · V10 Intercomunicadores | sin conv · 0 · — | sin conv · 0 · — | — | sin conv · 0 · — | sin conv · 0 · — | $984 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · TEST Creativos - API | — | — | — | $794 · 0 · — | $2,282 · 0 · — | $936 · 0 · — | sin conv · 0 · — |
| SIN PEDIDOS · CAPI Nativo · Radios Baofeng BF-777S | sin conv · 0 · — | sin conv · 0 · — | $4,813 · 0 · — | $2,509 · 0 · — | sin conv · 0 · — | sin conv · 0 · — | sin conv · 0 · — |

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
