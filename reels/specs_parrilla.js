// Parrilla 36–47 (15 al 18-dic-2026) — protocolo nuevo: 3 ángulos por día y aperturas distintas.
// Ver reels/parrillas/parrilla_2026-12-15.md y la sección "Investigación 2026-12-14" de GUIA-ESTILO-REELS.md.
// Escenas de pantalla completa (sc.full) en escena_vector.html: ninguna abre con la moto de lado.
const TXT = {
  gasolina:
    "¿Le echas gasolina extra a tu moto para que rinda más? Estás botando plata. " +
    "La extra no tiene más energía que la corriente. Lo que tiene es más octanaje, y eso solo sirve para que no detone en motores de alta compresión. " +
    "Si el manual de tu moto dice corriente, la extra no le da más fuerza ni más kilómetros por galón. " +
    "Lo que sí le ayuda: el filtro de aire limpio, las llantas bien infladas y la cadena al punto. " +
    "Mándaselo al parcero que siempre tanquea extra.",
  patios:
    "Si te llevan la moto a los patios en Bogotá, el día tres es el más caro. " +
    "El primer día pagas cincuenta y cuatro mil pesos. El segundo, setenta y cinco mil. El tercero, ciento dieciocho mil. " +
    "Y desde el cuarto día, diecisiete mil pesos diarios. " +
    "A eso súmale la grúa: doscientos cuarenta y cinco mil pesos. " +
    "Así que si te la inmovilizan, sácala rápido: arregla lo que te pidieron, saca la cita por internet y paga en línea. " +
    "Guárdalo por si algún día te toca.",
  senas:
    "Cinco señas de mano que todo motero debe saber. " +
    "Brazo izquierdo estirado y señalando: voy a girar a la izquierda. " +
    "Brazo izquierdo doblado hacia arriba: giro a la derecha. " +
    "Mano abierta hacia abajo, moviéndola: bajen la velocidad. " +
    "Señalar el piso: ojo, hay un hueco en la vía. " +
    "Y señalar el tanque: necesito gasolina. " +
    "Si ruedan en grupo, apréndanselas todos, o mejor, háblenlo casco a casco con un intercomunicador. " +
    "Mándaselo a tu grupo de rodada.",
  embrague:
    "¿Vas con el embrague medio pisado todo el tiempo? Lo estás quemando. " +
    "Cuando la palanca queda a medias, los discos del embrague patinan: se rozan, se calientan y se cristalizan. " +
    "Después la moto acelera pero no avanza, y te toca cambiar el kit de embrague. " +
    "Úsalo solo para arrancar y para hacer los cambios. Si vas despacio en el trancón, mejor baja un cambio. " +
    "Y no lleves los dedos apoyados en la palanca. " +
    "Mándaselo al que maneja colgado del embrague.",
  historia:
    "La historia de las motos en Colombia empezó con unas gringas. " +
    "En mil novecientos cuarenta y cinco, Paúl Vásquez, el fundador de Auteco, trajo por el puerto de Barranquilla un lote de motos Indian. " +
    "Nueve años después consiguió la licencia de la Lambretta y montó en Itagüí la primera ensambladora de motos del país. " +
    "Hoy en Colombia hay más de trece millones de motos: casi dos por cada carro. " +
    "¿Cuál fue la primera moto que tuviste tú? Cuéntalo en los comentarios.",
  noche:
    "Así te ve un carro de noche cuando está lloviendo. " +
    "Gotas en el vidrio, reflejos de luces por todos lados, y el limpiabrisas tapando cada segundo. " +
    "Y en medio de todo eso, una moto oscura con un piloto de chaqueta negra: prácticamente invisible. " +
    "Para que te vean: luces siempre prendidas, ropa clara o reflectiva, y nunca te quedes en el punto ciego. " +
    "Un impermeable con franjas reflectivas hace que el carro te vea mucho antes. " +
    "Mándaselo al que rueda todo de negro.",
  lavado:
    "¿Lavas la moto con hidrolavadora? Le estás sacando la grasa. " +
    "El chorro a presión se mete donde no debe: en los rodamientos de las ruedas, en la dirección, en los conectores eléctricos y en la cadena. " +
    "Saca la grasa, mete agua, y con el tiempo vienen el óxido y los ruidos. " +
    "Lávala con manguera suave, jabón y esponja. Y si usas hidrolavadora, de lejos y nunca directo a esas partes. " +
    "Al terminar, sécala y lubrica la cadena. " +
    "Guárdalo para el próximo lavado.",
  amarillo:
    "Pasarte el semáforo en amarillo te puede costar lo mismo que en rojo. " +
    "La infracción por no detenerse ante la luz roja o amarilla del semáforo vale más de un millón doscientos mil pesos. " +
    "Es la misma plata que andar sin SOAT. " +
    "El amarillo no significa acelera: significa detente, si lo puedes hacer con seguridad. " +
    "¿Ya te pusieron el comparendo? Si haces el curso y pagas en los primeros cinco días hábiles, te descuentan la mitad. " +
    "Mándaselo al que acelera en amarillo.",
  viaje:
    "¿Vas a viajar en moto en diciembre? Revisa estas cinco cosas antes de salir. " +
    "Uno: las llantas, con la presión del manual y lejos del testigo. " +
    "Dos: la cadena, tensionada y lubricada. " +
    "Tres: las luces y los frenos, adelante y atrás. " +
    "Cuatro: los papeles al día, SOAT, técnico mecánica y licencia. " +
    "Y cinco: el impermeable a la mano, porque en la carretera el aguacero llega sin avisar. " +
    "Guárdalo y revísalo antes de arrancar.",
  aceite:
    "¿Mides el aceite con la moto parada en la pata lateral? Te está mintiendo. " +
    "Inclinada, el aceite se va hacia un lado, y la ventanilla te marca un nivel que no es. " +
    "Para medirlo bien: moto derecha, en piso plano, y con el motor apagado unos minutos para que el aceite baje. " +
    "Si es de varilla, mira lo que dice el manual: unas se miden enroscadas y otras apenas apoyadas. " +
    "El nivel tiene que quedar entre la marca mínima y la máxima. " +
    "Guárdalo para tu próximo cambio de aceite.",
  duenos:
    "Tu Pulsar y una KTM Duke ahora tienen el mismo dueño. " +
    "En noviembre de dos mil veinticinco, Bajaj, la marca india de la Pulsar y la Boxer, se quedó con el control de KTM, la marca austriaca. " +
    "Y en Colombia, las dos las vende Auteco. " +
    "Ahora compara: la Pulsar NS doscientos tiene veinticuatro caballos y medio. La Duke doscientos tiene veinticinco. " +
    "Menos de un caballo de diferencia. " +
    "¿Cuál te llevas tú? Te leo en los comentarios.",
  ruido:
    "A ochenta kilómetros por hora, el viento dentro de tu casco puede pasar de noventa decibeles. " +
    "Es como llevar una licuadora prendida pegada al oído. " +
    "Y por encima de ochenta y cinco decibeles, durante horas, el oído se empieza a dañar. " +
    "Por eso, después de un viaje largo, sientes un pito en los oídos. " +
    "Usa tapones para moto: bajan el ruido pero te dejan oír la vía. " +
    "Y si usas intercomunicador, mantenlo a volumen bajo. " +
    "Mándaselo al que llega sordo de cada rodada.",
};

const META = [
  ["gasolina", "reel36_gasolina_extra", "¿GASOLINA EXTRA", "PARA QUE RINDA?", "#ff8a3d", "day"],
  ["patios", "reel37_patios_bogota", "EN LOS PATIOS", "EL DÍA 3 ES EL MÁS CARO", "#ff5a5f", "night"],
  ["senas", "reel38_senas_de_mano", "5 SEÑAS DE MANO", "QUE DEBES SABER", "#ffd23f", "dusk"],
  ["embrague", "reel39_embrague_medio", "¿EMBRAGUE MEDIO PISADO?", "LO ESTÁS QUEMANDO", "#ff5a5f", "day"],
  ["historia", "reel40_historia_motos_colombia", "ASÍ LLEGARON LAS MOTOS", "A COLOMBIA", "#ffd23f", "day"],
  ["noche", "reel41_carro_noche_lluvia", "ASÍ TE VE UN CARRO", "DE NOCHE CON LLUVIA", "#ff8a3d", "rain"],
  ["lavado", "reel42_hidrolavadora", "¿HIDROLAVADORA?", "LE SACAS LA GRASA", "#ff8a3d", "day"],
  ["amarillo", "reel43_semaforo_amarillo", "EL AMARILLO", "CUESTA COMO EL ROJO", "#ffd23f", "night"],
  ["viaje", "reel44_viaje_diciembre", "¿VIAJAS EN DICIEMBRE?", "REVISA ESTO", "#3ee07a", "dawn"],
  ["aceite", "reel45_aceite_pata_lateral", "¿MIDES EL ACEITE ASÍ?", "TE ESTÁ MINTIENDO", "#ff5a5f", "day"],
  ["duenos", "reel46_pulsar_duke_mismo_dueno", "PULSAR Y DUKE", "MISMO DUEÑO", "#ff8a3d", "night"],
  ["ruido", "reel47_ruido_casco", "EL VIENTO EN TU CASCO", "TE ESTÁ DEJANDO SORDO", "#ffd23f", "dusk"],
];

let SCENES = {};
try { SCENES = require("./escenas_parrilla.js"); } catch (e) { SCENES = {}; }

const OUT = {};
for (const [key, slug, top, bottom, color, world] of META) {
  const sc = SCENES[key] || {};
  OUT["p_" + key] = {
    html: "escena_vector.html", slug, tempo: sc.tempo || 1.05, previews: "auto", world: sc.world || world,
    texto: TXT[key], merge: sc.merge || [], maxExtra: sc.maxExtra,
    hook: Object.assign({ top, bottom, color }, sc.hook || {}),
    cover: Object.assign({ top, bottom, color, y: 640, scene: 0, at: 0.9 }, sc.cover || {}),
    scenes: sc.scenes || [{ full: { type: "blank" } }, { cue: "a", full: { type: "blank" } }],
  };
}
module.exports = OUT;
