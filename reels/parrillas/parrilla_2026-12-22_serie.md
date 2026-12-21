# Parrilla Reels 60+ (desde el martes 22-dic)

Regla del dueño (21-dic):
- Cada día, MÍNIMO 1 de los 3 Reels va SIN muñeco, en el formato caricatura de siempre, con la voz paisa (Puck), y con ganchos y temas que ya probamos que traen vistas (consejos tipo calentar la moto, ruido del casco y lo que pegó en FB).
- Los otros 2 PUEDEN llevar a El Parce o Don Rigo, guionados. Algunos con historia o trama que sigue entre capítulos, pero sin perder la venta: el producto BikerPro va dentro de la historia y el cierre lleva a comprar, seguir la cuenta o comentar.
- Horario: 6:30, 18:30 y 20:45 COT.
- Voces: El Parce = Gemini Puck paisa; Don Rigo = Gemini Algieba (voz 5, viejito paisa cascarrabias).
- Producto real: siempre metido en la historia (un personaje lo presenta o lo señala, con una transición clara), nunca como un recorte pegado.

## Cola actual
| Franja | Reel | Tipo |
|---|---|---|
| lun 21, 6:30 / 18:30 / 20:45 | 56 · 57 · 58 | sin muñeco (ya aprobados) |
| mar 22, 6:30 | 59 parquear en loma | sin muñeco (ya aprobado) |
| mar 22, 18:30 | **60 · El Parce cap. 1 "La bolsa de basura"** | personaje → impermeable. En cola como "pendiente": versión final con cara nueva, boca por sílabas y clip real en la tarjeta. Sale cuando el dueño dé el OK |
| mar 22, 20:45 | **61 · Don Rigo cap. 1 "Cómo lo roban en el taller"** | personaje → impermeable (Don Rigo lo señala en el televisor del taller). En cola como "pendiente" hasta el OK |

## Lo que sigue (guiones en `reels/BANCO-GUIONES.md`)
Fórmula que no se negocia: hábito que casi todo motero tiene + "lo estás haciendo mal y te cuesta" + un dato que sorprende. Gancho completo en 0-2 s, giro al ~40 %, CTA "mándaselo al parcero que…" y la venta en el caption. Diciembre seco (El Niño): el impermeable se vende como cortaviento y para el aguacero que nadie esperaba.

| Día | 6:30 (sin muñeco) | 18:30 (personaje) | 20:45 (personaje) |
|---|---|---|---|
| mié 23 | 62 · S7 buzo de algodón en el páramo | 63 · P2 El Parce y la parrillera que no lo oía (→ V10) | 64 · R3 Don Rigo y los 10 minutos de calentamiento |
| jue 24 | 65 · S1 tanquear hasta el pico | 66 · R4 Lo que Don Rigo le pidió al Niño Dios (→ V10/Q58 de regalo) | 67 · P3 El Parce y el páramo a las 4 a. m. (→ impermeable) |
| vie 25 | 68 · S2 frenar solo con el de atrás | 69 · R2 Don Rigo vs el "run run" | 70 · P4 El Parce y el retén |
| sáb 26 | 71 · S6 gritarle al parrillero (→ intercom) | 72 · R5 Don Rigo revisa la moto antes del viaje | 73 · P5 El aguacero que nadie esperaba (cierra la temporada) |

## Producción (21-dic madrugada)
- **62 · S7 buzo de algodón** (`reel62_buzo_algodon_paramo.mp4`, 24 s): listo, con el clip real del impermeable en la tarjeta "ASÍ SE VE DE VERDAD". En cola como "pendiente".
- **63 · P2 El Parce cap. 2 "La parrillera"** (`serie_parce02_parrillera.mp4`, 34 s): primer capítulo con diálogo de 3 voces (Parce = Puck, novia = Kore, Don Rigo = Algieba), armado con `node reels/armar_dialogo.js --spec=t_parce02`. Personaje nuevo: la novia (`parceraPro`, misma base del Parce). Foto real del V10 puesto en el casco cuando Don Rigo dice "intercomunicador". Escenas en `toon/s03.js`.
- En los diálogos, cada muñeco mueve la boca solo con sus palabras (`quien` en las palabras).

## Producción (21-dic mañana): cubierto hasta el jueves 24
| Franja | Reel | Archivo |
|---|---|---|
| mié 23, 20:45 | 64 · Don Rigo cap. 2 "La moto no es un tamal" (diálogo con el Parce; impermeable real en el celular de Don Rigo) | `serie_rigo02_cap2.mp4` (30 s) |
| jue 24, 6:30 | 65 · sin muñeco: tanquear hasta el pico (tanque en corte en la bomba) | `reel65_tanque_hasta_arriba.mp4` (25 s) |
| jue 24, 18:30 | 66 · Don Rigo cap. 3 "La carta al Niño Dios" (foto real del combo V10 con moño) | `serie_rigo03_ninodios.mp4` (31 s) |
| jue 24, 20:45 | 67 · El Parce cap. 3 "El páramo a las 4 a. m." (la novia saca el impermeable real; callback de la bolsa) | `serie_parce03_cap3.mp4` (24,5 s) |

Herramientas nuevas: `reels/comprimir_pausas.py` (acorta silencios largos de una voz armada) y la opción `camiseta` del Parce.
Falta: viernes 25 (68 S2 frenar solo con el de atrás · 69 R2 "run run" · 70 P4 el retén) y sábado 26.

## Regla nueva (21-dic): solo 1 de 3 vende
Ajuste aplicado a la cola: venden **61** (Don Rigo cap. 1, mar), **63** (El Parce cap. 2, V10, mié) y **66** (Don Rigo cap. 3, V10 de regalo, jue).
Sin producto (sin clip REAL ni venta en video o caption): 60, 62, 64, 65 y 67. En 62 y 64 el consejo ya no nombra el impermeable ("por capas y algo que corte el viento"); en 67 la novia saca un impermeable dibujado, sin marca.
Series: El Parce no / sí / no; Don Rigo sí / no / sí. El cap. 4 del Parce (el retén) puede llevar producto.
