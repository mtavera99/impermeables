# Guía de estilo — Reels BikerPro (v2, dic-2026)

## Qué hace que las referencias funcionen
Referencias: `@lacasadelmoterocol` (reel "La línea blanca mojada TE TUMBA", ~120.000 vistas en 21 h contra ~300 de sus videos grabados), `@moto_aprende` y `@soy_motologia`.

1. **Gancho en 1–2 s con texto grande.** La primera imagen ya dice el peligro ("TE TUMBA", "¿TE VEN?") en 2 líneas y 2 colores: blanco arriba y naranja, amarillo o rojo abajo. Esa misma imagen es la portada del feed.
2. **Un cambio visual cada 2–3 s.** Puede ser un escenario nuevo o un corte de cámara dentro del mismo escenario (punch-in o zoom). Nunca más de ~3 s quieto.
3. **Escenarios distintos en cada video.** Vista cenital tipo simulador, POV desde el manubrio, corte del motor o el casco, primer plano de la pieza. No se repite la misma moto lateral para abrir y cerrar.
4. **Un dato gigante por escena,** en cápsula o con contador animado, más subtítulos karaoke arriba de 1–3 palabras.
5. **Sonido:** whoosh en cada corte, golpe en el impacto, "ding" en la regla correcta, error en el mito, más una base rítmica baja que baja de volumen cuando habla la voz.
6. **Estructura de 30–40 s:** gancho, luego el mecanismo ("ciencia simple"), luego la regla accionable, y al final "Mándaselo al parcero que…". El CTA de compartir impulsa los envíos por DM, que es la señal principal del algoritmo.
7. **Portada diseñada:** el momento más fuerte del video con el título en 2 líneas dentro de la zona central 3:4. Así el feed se ve como una revista y no como fotogramas sueltos.

## Por qué los Reels 16–20 se veían planos
- Abren y cierran con la misma moto lateral sobre el mismo atardecer morado, y las cápsulas tienen siempre el mismo estilo.
- Solo usan un tipo de transición (destello blanco) y no tienen cortes internos: hay escenas de 4–6 s quietas.
- No tienen SFX ni base musical: solo la voz. Están a 24 fps.
- No tienen portada: el feed muestra un fotograma con subtítulo a medias.
- El Reel 20 muestra "$99.900 x2" sin decir "envío NO incluido". Ver la regla de precios.

## Qué hace ahora el motor (`render_animado.js` + `escena_pro.html`)
- **Transiciones variadas** por escena (`tr`): `whip`, `slide`, `zoom`, `glitch`, `iris`, `flash`. Si no se indica, rotan solas.
- **Cortes internos automáticos:** las escenas de más de 2,6 s alternan plano abierto y cerrado cada ~2,2 s (`noSub: true` los apaga; `focus: [x,y]` elige el punto del zoom).
- **`shake: true`** hace temblar la cámara en el impacto (y suma el SFX `impact`).
- **SFX sintetizados con ffmpeg** (sin licencias) en `reels/sfx/`, que se generan solos: `whoosh`, `impact`, `click`, `pop`, `ding`, `buzz`, `tick`, `riser`, `glitch`, `skid`, `cash`, más la base `bed`. Por escena se agrega `sfx: [["ding", 0.4, 0.7]]` (nombre, segundos desde el inicio de la escena, volumen). `--no-sfx` los desactiva.
- **Título de gancho + portada:** `cover: { top, bottom, color, y, scene, at }`. Se ve en el primer 1,5 s y genera `<slug>_cover.jpg` con el momento `scene`/`at`.
- **30 fps.**
- **Publicación con portada:** `publicar_reel.js` toma `<video>_cover.jpg`. En IG usa `cover_url` (la sube como foto no publicada de la página para tener URL pública) y, si eso falla, `thumb_offset`. En FB la aplica como `thumbnail` del Reel.

## Reglas de contenido
- Precios V10 2X ($99.900) y Q58 ($129.900): decir siempre "el envío NO está incluido, se paga aparte".
- 70% educativos sin venta y 30% con un puente suave al producto en los últimos 5 s.
- Cada video debe usar al menos 3 escenarios que no se hayan usado en los 3 videos anteriores.

## Horarios (propuesta, por validar)
El token de publicación no tiene permiso de estadísticas (`instagram_manage_insights`), así que no se pudieron leer los seguidores en línea por hora. Con los likes de nuestros Reels, el mejor fue el de las 18:00 (144 likes); los de las 11–12 h y las 22 h sacaron 45–67. Propuesta: **6:30 a. m.** (salida a trabajar y domiciliarios), **12:30 p. m.** (almuerzo) y **7:00 p. m.** (regreso). Revisarla con datos reales cuando el token tenga el permiso de estadísticas.

## Investigación 2026-12-09 (antes del lote v4)
**Métricas.** @bikerproco: 14 reels, todos entre 1.200 y 3.700 vistas (ninguno despegó). @soy_motologia: 7 de 24 recientes pasan de 70 mil, el mejor 591 mil. @moto_aprende: 17 de 24 pasan de 50 mil, el mejor 2,2 M y otro 1 M.

**Qué tienen los más vistos:**
1. **Tema de curiosidad o de "bando", no consejo genérico.** Los títulos de los más vistos:
   - "¿Por qué el neutral está en medio?" (2,2 M).
   - Motor rotativo de Mazda (1 M).
   - "¿Por qué los de la DR / KLR…? Un día fueron la misma moto. ¿De qué bando eres?" (591 mil).
   - "¿Tu moto suena *clac* al arrancar?" (425 mil, síntoma concreto).
   - Mustang vs Camaro, "¿de qué bando eres?" (416 mil).
2. **Vehículos REALES, no dibujos de cajas.**
   - Motos y carros de modelos reconocibles, con aspecto fotorrealista o render 3D, sobre un escenario estilizado: piso con reflejo, bokeh, reflector, letrero de neón de la marca.
   - La mecánica se muestra con ilustración detallada y sombreada (cadena, basculante, caja de cambios), no con formas planas.
3. **Pocas tomas, pero muy ricas.** El de 2,2 M usa casi siempre la misma toma (la moto en detalle de cerca) y le monta una infografía animada encima (barras 3D de los cambios N-1-2-3). La calidad de la imagen pesa más que la cantidad de cortes.
4. **Subtítulos centrados de 1–3 palabras** con la palabra clave resaltada, y a mitad del video un botón animado de "+ Seguir".
5. **En TikTok** pegan los "¿Por qué…?" de física (por qué se inclina, por qué no se cae) y los personajes estilo Pixar, por ejemplo un motor con cara.

**Plan v4:**
- Generar imágenes fotorrealistas o estilo Pixar con Gemini (`gemini-3.1-flash-image`, probado: `renders/ia/nkd_test.png`) para las motos, los personajes y la mecánica. Animarlas en el motor: zoom tipo Ken Burns, paralaje, reflejos, infografías y HUD encima.
- Temas: un "¿Por qué…?" de curiosidad mecánica, un "¿De qué bando eres?" con motos populares en Colombia y un síntoma concreto ("si tu moto hace X…").
- CTA de comentario ("¿de qué bando eres?") además del de compartir.

## Referencias del dueño (2026-12-09 noche) — ESTE es el estilo objetivo
El v4 con fotos IA fue RECHAZADO ("horribles"). Los v3 de muñecos cuadrados tampoco. Referencias enviadas por el dueño (IG, ej. @lacasadelmotorocol: 12 mil likes, 1.683 compartidos):
- DgsSIb8uoHQ (cadena que suena, 86 s), DgpwKuAOHA2 (DR650 = KLR650, 50 s), DgoGssAAAO3 (moto guardada sin prender, 85 s), Dgqc8nfGeTp (primera moto en Colombia, 110 s).
Qué tienen en común:
- **Ilustración vectorial plana y limpia** (estilo explainer), con degradados suaves, NO fotos ni 3D de cajas. Motos dibujadas con detalle y proporciones reales (rines con radios, cadena de eslabones, tanque con brillo).
- **Un solo mundo por video**; la cámara hace zoom continuo hacia el mecanismo (de moto completa → piñón → dientes gastados). Pocas escenas, transiciones suaves, sin efectos agresivos.
- **Piezas animadas de verdad**: la cadena corre, el piñón gira, aparece un dedo que hala la cadena, gotas de humedad sobre el metal, onomatopeyas tipo cómic ("¡CLAC!").
- **Subtítulos pequeños blancos arriba** con 1–2 palabras resaltadas en negrita; etiquetas tipo píldora con texto ("GASTADOS", "RODAMIENTOS", "SUZUKI = KAWASAKI").
- Escenarios cohesivos de una paleta: fondo azul oscuro texturizado, sepia para historia, barrio colombiano pastel de día, escenario con reflectores y bokeh para comparativas.
- Videos LARGOS (50–110 s), narración tranquila, temas de curiosidad/historia/mantenimiento con datos concretos.

## Investigación 2026-12-14 (antes del lote 36+)
**Nuestros datos (lote vectorial 22–35):**
- Ganadores: Reel 32 "calentar la moto" (99,2k en IG, 13k en FB), Reel 24 "contramanubrio" (69,7k en FB, 2,9k en IG) y Reel 27 "neutro en lomas" (19k en FB, 2,4k en IG).
- Los tres son **mitos de un hábito diario** con un número o una física contraintuitiva y un hook en forma de pregunta acusadora.
- Producto directo (parrillero V10): 376 en FB y 1,4k en IG. El resto queda en 1,3–3k en IG.
- **Problema:** los 13 abren con la misma toma (moto roja de lado, el mismo piloto y las mismas casas). Ver la hoja de contacto de aperturas.

**Referencias:**
- @moto_aprende, top 388k "¿se te apaga sola la moto?":
  - Abre en **primera persona** (manubrio, tacómetro y tanque, con la carretera al atardecer).
  - Luego hace un **macro** de la pieza (respiradero de la tapa del tanque).
  - Otros top del mes: 244k "¿para qué son los pelitos de las llantas?" y 157k "así funciona el clic-clac". Son curiosidades de objetos cotidianos y "cómo funciona".
- @soy_motologia, top 134k "Tiger 800" y 81,9k "MT-09 vs Tiger en Brasil":
  - **Moto real recortada en un showroom oscuro** con reflector y piso reflejado.
  - Luego infografía vectorial: pistón en corte con "800 cc" y la medida, más un botón de interfaz "Siguiente" con un dedo que toca.
  - Los temas son historias de modelos, "¿por qué X sigue viva?" y polémicas de mercado.
- TikTok Colombia: las historias de modelos icónicos (DT en Medellín, RX115, NKD, los 50 años de Yamaha Incolmotos) tienen mucha tracción.

**Reglas para el lote nuevo:**
1. **Cada video con una apertura distinta.** Banco de aperturas:
   - POV del manubrio y el tablero.
   - Macro de la pieza (cadena, pistón, bujía).
   - Letrero de tránsito o comparendo con sello.
   - Showroom con una moto reconocible y reflector.
   - Línea de tiempo con el año gigante.
   - Pantalla dividida "VS" con marcador.
   - Cenital.
   - Sol o luna que cae.
   - Velocímetro o manómetro.
   - Rayos X o corte del motor.
   - Mapa de Colombia.
   - Glitch "ERROR".
2. **Tres ángulos por día:** educativo (mito o hábito), historia, curiosidad o ley de Colombia, y uno ligado al producto sin venta directa.
3. **Loop:** la última imagen vuelve a la primera, sin cierre largo. El CTA de envíos va como "mándaselo al parcero que…". El de guardados, como "guárdalo para…".
4. **Comparativas:** la moto debe ser reconocible por su forma (tanque, farola, colín), sin logos ni la gráfica de fábrica. El modelo se nombra en la voz o el texto.

## v6 — Estilo "caricatura animada" (17-dic-2026, referencia: @lacasadelmoterocol)
Revisé sus 16 reels animados cuadro a cuadro (el resto de su cuenta son videos de producto con persona). Los que más pegan: rebasar camión 453k, moto al sol 402k, curva en 4 pasos 190k, lluvia 163k, primera moto de Colombia 149k.

**Lo que hace que se vea así:**
1. **Todo es ilustración vectorial plana**, colores limpios, cielo azul con nubes y sol con halo, montañas en capas, calle con casas de colores. Nada de fotos reales encima del dibujo.
2. **Un personaje fijo (la mascota):** la misma moto roja con el motero de casco negro y cuerpo de silueta oscura, en todos los videos. Se reconoce al instante.
3. **La pantalla completa ES la escena.** No hay tarjetas tapando el mundo: la información son etiquetas pequeñas (píldoras), flechas, medidas, círculos que se dibujan, señales de tránsito, papelitos tipo comparendo.
4. **Cambian de cámara dentro del mismo mundo, cada 2–4 s:** vista lateral, desde atrás (tercera persona, carriles que corren en perspectiva), desde arriba (mapa con la vía), desde el manubrio (POV con espejos), primer plano de una pieza (llanta, disco, tanque, casco) y corte transversal (asfalto, tela).
5. **Dentro de cada toma todo se mueve sin parar y suave:** líneas de la vía que corren, la moto que se balancea, llantas que giran, carros que se acercan, el sol que baja, la noche que llega, colores que cambian poco a poco (la llanta se calienta hasta ponerse naranja, el tanque se destiñe), cosas que se deforman (la llanta se desinfla, el balón rebota con aplastamiento). Nunca un cuadro quieto.
6. **Cuando hace falta algo que no se puede dibujar** (una moto real de una marca, una foto histórica), la generan en Gemini y la ponen **dentro del mismo mundo**: sobre un podio, bajo un foco, con sombra, con tinte del ambiente (sepia en lo histórico). No cambian el resto del estilo.
7. **Recursos que repiten:** contador que sube (días, km, pesos), anillo cronómetro, balanza que se inclina, comparación arriba/abajo (pantalla partida), cortina antes/después, calendario que pasa hojas, sello de goma al final ("LA CURVA SE GANA ANTES", "NUNCA POR LA DERECHA"), botón "Compártelo", pausa a mitad con el logo y "+ SEGUIR".
8. **Subtítulos:** blancos, pequeños, arriba (y≈330 de 1920); la palabra dicha aparece, la clave va en recuadro naranja con puntitos de selección.
9. **Duración:** 50–140 s. Explican de verdad (física, datos con fuente), en pasos numerados.

**Qué NO hacer (lo que el dueño rechazó):** foto real recortada del motero sobre un fondo, tarjetas blancas grandes que tapan todo, cuadros quietos.

**⚠️ Regla del dueño (17-dic): mismo estilo, videos distintos.** No repetir el mismo esqueleto de tomas cambiando solo textos u objetos. Cada Reel lleva su propio mundo (ciudad, lluvia, noche, taller, bomba, pista, mapa desde arriba, POV, corte transversal, historia en sepia…), su propio recurso central (contador, balanza, antes/después, calendario, física con flechas, podio/top, pasos numerados…), su propio gancho y su propio cierre. Antes de animar una parrilla, comparar todos los guiones gráficos lado a lado: si dos comparten la secuencia, rehacer uno.

## v7 — Estilo nuevo "mundo 3D con personajes" (22-dic-2026, a prueba)
**Mezcla (Santiago, 21 y 22-dic):** cada día, 2 Reels con personajes en este estilo y 1 clásico sin muñeco (v6), del 28-dic al 3-ene. A las 48 h se comparan segundos vistos, compartidos y seguidores nuevos. Si gana, se rediseñan los personajes para este motor.

- **Motor:** `reels/lab56/` (WebGL propio, sin fotos ni IA generativa). Los personajes son láminas dibujadas dentro de una calle con profundidad, sombra, piso mojado, desenfoque y cámara que se mueve.
  - `base.js` (cámara, calle, personajes, subtítulos, título), `mundos.js` (campo, avenida, salón, noche, cuento), `piezas.js` (perro, carro con cara, hígado, llanta, caballo, espada…), `piezas2.js` (mofle por dentro, gota de aceite, casco con visor, cono, señor de 1904), `gl.js` y `arte.js`.
  - Cada historia es `h/<clave>.js`: tomas ancladas a palabras de la voz, sonido propio y cierre propio. Diálogos en `guiones.js`.
- **Pasos:** `node voz56.js <clave>` (voz) → `./ver.sh <clave> 0.05,2,5…` (hoja de cuadros para revisar) → `./final.sh <clave> <slug>` (video en `reels/renders/`).
- **Un solo mundo por video**, distinto al de los demás; toma nueva cada 1,5–3 s; el golpe entra antes de 0,5 s; el último cuadro da pie al primero.
- **Ojo con el Mac (8 GB):** máximo 2 renders a la vez. `turno.sh` hace la fila; sin eso la máquina se queda sin memoria y todo va 10 veces más lento.
