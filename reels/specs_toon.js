// Parrilla 48–59 (18 al 22-dic-2026) — estilo CARICATURA (escena_toon.html), cada reel con su propio mundo.
// Plan y fuentes: reels/parrillas/parrilla_2026-12-18.md. Regla del dueño: mismo estilo, videos distintos.
const TXT = {
  pais:
    "Uno de cada tres hogares en Colombia tiene moto. ¿Pero sabes de qué país es realmente la tuya? " +
    "Si es Bajaj, la marca es de la India. Si es Honda, Yamaha o Suzuki, es japonesa. KTM es de Austria, aunque hoy la controla Bajaj. " +
    "Y AKT es colombiana, con muchas piezas que llegan de China. " +
    "Pero aquí viene lo curioso: casi todas se arman en Colombia. Honda en Yumbo, Yamaha en Girardota, Suzuki en Pereira y AKT en Envigado. " +
    "Nueve de cada diez motos que se venden aquí se ensamblan en el país. " +
    "¿De qué país es la tuya? Te leo en los comentarios.",
  frio:
    "A quince grados y a sesenta kilómetros por hora, tu cuerpo siente como si estuviera a doce. " +
    "Y si vas mojado es peor: el agua te roba el calor unas veinticinco veces más rápido que el aire. " +
    "Por eso, después de un aguacero, empiezas a temblar, se te entumen las manos y reaccionas más lento. " +
    "La solución no es aguantar: es no mojarte. Un impermeable bien cerrado en el cuello, los puños y las botas te mantiene seco y despierto. " +
    "Mándaselo al que dice que la lluvia no le hace nada.",
  velocimetro:
    "Tu velocímetro te miente. Cuando marca setenta, puede que vayas a sesenta. " +
    "Y no es que esté dañado: es a propósito. Las normas no dejan que el velocímetro marque menos de lo que realmente vas, pero sí le permiten marcar de más. " +
    "Por eso los fabricantes lo calibran un poquito por encima: así nadie va más rápido de lo que cree. " +
    "Si quieres saber tu velocidad real, prende el GPS del celular y compara. " +
    "Y ojo: si le cambias el tamaño a la llanta o el piñón, el error cambia. " +
    "¿Cuánto te marca de más la tuya?",
  casco:
    "¿Por qué existe el casco? Porque un espía famoso murió en moto. " +
    "En mil novecientos treinta y cinco, Lawrence de Arabia, el famoso agente británico, se estrelló en su moto en Inglaterra. No llevaba casco, y murió seis días después. " +
    "Uno de sus médicos, el neurocirujano Hugh Cairns, se quedó con una idea: con casco, se habría salvado. " +
    "Estudió por años los golpes de los motociclistas, y en mil novecientos cuarenta y uno publicó que el casco salva vidas. " +
    "Por eso el ejército británico se lo empezó a dar a sus mensajeros en moto. Hoy es obligatorio en casi todo el mundo. " +
    "La próxima vez que te lo abroches, acuérdate de esta historia.",
  celular:
    "Mirar el celular dos segundos a sesenta kilómetros por hora es manejar treinta y tres metros con los ojos cerrados. " +
    "A esa velocidad recorres casi diecisiete metros cada segundo. Si en esos dos segundos frena el carro de adelante, no lo ves. " +
    "Y además es multa: usar el celular mientras manejas es una infracción tipo C, de quince salarios mínimos diarios, aunque estés quieto en el semáforo. " +
    "Si tienes que contestar o seguir la ruta, hazlo con manos libres: un intercomunicador en el casco y los ojos en la vía. " +
    "Mándaselo al que maneja mirando el WhatsApp.",
  reserva:
    "Así funciona la reserva de tu moto… y por qué no debes vivir en ella. " +
    "En muchas motos, la llave de gasolina tiene dos tubos dentro del tanque: uno alto, el normal, y uno más bajito, la reserva. " +
    "Cuando la gasolina baja del tubo alto, la moto se apaga y tú pasas a reserva. " +
    "Pero en el fondo del tanque se asienta la mugre: óxido, sedimento y agua. Si andas siempre en reserva, tu moto se alimenta del fondo, y esa mugre termina en el filtro y el carburador. " +
    "Y en las de inyección, la bomba se calienta, porque la gasolina también la enfría. " +
    "Tanquea antes de llegar a reserva. Mándaselo al que siempre anda con el tanque pelado.",
  peaje:
    "¿Por qué en moto no pagas peaje? Porque hay una ley que lo dice. " +
    "La Ley setecientos ochenta y siete de dos mil dos dice que el peaje lo pagan todos los vehículos, menos las motos y las bicicletas, entre otros. " +
    "La razón: una moto pesa muy poquito y casi no desgasta la vía. Una tractomula cargada pesa cientos de veces lo que pesa tu moto. " +
    "Por eso los peajes tienen un carril aparte para motos. " +
    "Cada tanto alguien propone cobrarles, pero hasta hoy la ley sigue igual. " +
    "¿Y tú qué opinas? ¿Las motos deberían seguir sin pagar? Te leo.",
  radios:
    "En la montaña tu celular dice sin servicio… y el parche se partió en dos. " +
    "Pasa mucho en las rodadas: los de adelante cogen un desvío, los de atrás no se enteran, y nadie tiene señal para llamar. " +
    "El celular depende de las antenas. Los radios no: se hablan directo, de uno a otro, sin señal y sin plan de datos. " +
    "Oprimes un botón, hablas, y todo el grupo te oye. " +
    "Antes de salir, cuadren el canal, y así nadie se queda atrás. " +
    "Mándaselo al que organiza las rodadas.",
  dot:
    "Tu llanta tiene escondida la fecha en que se fabricó. Y puede estar vieja aunque se vea nueva. " +
    "Busca en el costado las letras D, O, T. Al final hay cuatro números: los dos primeros son la semana, y los dos últimos, el año. " +
    "Por ejemplo, uno cinco dos dos quiere decir: semana quince de dos mil veintidós. " +
    "El caucho se endurece con el tiempo y con el sol, aunque no la uses: agarra menos y se cuartea. " +
    "Muchos fabricantes recomiendan revisarla a fondo después de cinco años, y cambiarla a los diez como máximo. " +
    "Ve a mirar la tuya y cuéntame de qué año es.",
  h2r:
    "Esta moto llega a cuatrocientos kilómetros por hora en veintiséis segundos. " +
    "Es la Kawasaki Ninja H2R: mil centímetros cúbicos y un compresor que le mete aire a presión al motor. " +
    "En dos mil dieciséis, el piloto Kenan Sofuoglu la llevó a cuatrocientos sobre un puente en Turquía, en unos veintiséis segundos. " +
    "Para que te hagas una idea: en ese mismo tiempo, una moto de ciento veinticinco no pasa de cien. " +
    "Y no la puedes sacar a la calle: es solo para pista. " +
    "¿Cuál es la moto más rápida que has manejado? Te leo.",
  aguacero:
    "Si te coge un aguacero en carretera, no te pongas el impermeable debajo de un puente. " +
    "Ahí paran muchos, y los carros que vienen no los ven a tiempo. " +
    "Paso uno: busca una bahía, una estación o un lugar fuera de la vía. " +
    "Paso dos: póntelo antes de que llueva duro, apenas veas la nube negra. " +
    "Paso tres: baja la velocidad y aléjate de las rayas pintadas, que con agua se vuelven jabón. " +
    "Paso cuatro: prende las luces, para que te vean. " +
    "Mándaselo al que viaja en estas vacaciones.",
  loma:
    "Si parqueas así en una loma, tu moto se puede ir sola. " +
    "En neutro y apoyada en la pata, la pendiente la empuja hacia abajo. Si se rueda un poquito, la pata se cierra y la moto se cae. " +
    "El truco: déjala con un cambio metido, en primera. Así el motor la frena y no se rueda. " +
    "Y si puedes, parquéala con la llanta de adelante hacia arriba. " +
    "Mándaselo al que vive en una loma.",
  tanque:
    "¿Le pides al bombero que te llene la moto hasta que se rebose? Estás botando plata. " +
    "La gasolina se expande con el calor del sol y del motor. Si la llenas hasta la tapa, no le queda espacio: " +
    "se sale por el respiradero, te mancha la pintura del tanque y te huele a gasolina todo el día. " +
    "Y lo peor: lo que se rebosa es plata que ya pagaste. " +
    "El truco: llena hasta donde corta la pistola la primera vez, y no sigas apretando. " +
    "Mándaselo al que le dice al bombero: ¡hasta arriba!",
  buzo:
    "¿Vas a salir a carretera de madrugada con un buzo de algodón? Vas a llegar tiritando. " +
    "El viento atraviesa el algodón como si nada. Y si en el páramo te cae una llovizna, el buzo se empapa y ya no se seca. " +
    "Pero espera, que lo peor no es el frío. Es el viento que se te mete: llegas con las manos tiesas y frenas más tarde. " +
    "El truco: un impermeable encima de la chaqueta. Corta el viento y te salva del aguacero que nadie esperaba. " +
    "Mándaselo al que va a viajar este diciembre.",
};
const META = [
  ["pais", "reel48_de_que_pais_es_tu_moto", ["¿De qué país es", "TU MOTO?"]],
  ["frio", "reel49_frio_mojado", ["Mojado en la moto", "SIENTES MÁS FRÍO"]],
  ["velocimetro", "reel50_velocimetro_miente", ["Tu velocímetro", "TE MIENTE"]],
  ["casco", "reel51_por_que_existe_el_casco", ["¿Por qué existe", "EL CASCO?"]],
  ["celular", "reel52_celular_33_metros", ["2 segundos mirando el cel", "= 33 METROS A CIEGAS"]],
  ["reserva", "reel53_reserva", ["Así funciona", "LA RESERVA"]],
  ["peaje", "reel54_peaje_motos", ["¿Por qué las motos", "NO PAGAN PEAJE?"]],
  ["radios", "reel55_radios_sin_senal", ["Sin señal en la montaña", "Y EL PARCHE SE PARTIÓ"]],
  ["dot", "reel56_fecha_llanta", ["Tu llanta tiene", "FECHA DE VENCIMIENTO"]],
  ["h2r", "reel57_moto_400kmh", ["0 a 400 km/h", "EN 26 SEGUNDOS"]],
  ["aguacero", "reel58_aguacero_carretera", ["Aguacero en carretera:", "NO TE PARES AQUÍ"]],
  ["loma", "reel59_parquear_en_loma", ["Parquear en una loma:", "EL TRUCO"]],
  ["buzo", "reel62_buzo_algodon_paramo", ["¿Buzo de algodón", "A LAS 4 A.M.?"]],
  ["tanque", "reel65_tanque_hasta_arriba", ["¿Llenas la moto", "HASTA QUE SE REBOSA?"]],
];
let SCN = {};
try { SCN = require("./escenas_toon.js"); } catch (e) { SCN = {}; }
const OUT = {};
for (const [key, slug, title] of META) {
  const sc = SCN[key] || {};
  OUT["t_" + key] = Object.assign({ html: "escena_toon.html", slug, tempo: 1.05, previews: "auto", texto: TXT[key], merge: [], maxExtra: 20,
    cover: { title, scene: 0, at: 0.6 }, scenes: [{ shot: "atras" }] }, sc);
}
module.exports = OUT;
