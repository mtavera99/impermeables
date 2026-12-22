// Clásicos (sin muñeco) de la semana 28-dic → 3-ene. Texto aquí; tomas en escenas_s28/<clave>.js; dibujos en toon/r<NN>.js.
const fs = require("fs"), path = require("path");
const S = {
  bateria: ["r77", "reel77_bateria_dos_minutos", ["¿La prendes 2 minutos", "PA' LA BATERÍA?"],
    "¿Prendes la moto dos minutos para que no se le baje la batería? La estás descargando más. " +
    "Cada arranque le saca un corrientazo a la batería. Y en ralentí, dos minutos no alcanzan a devolvérselo. " +
    "Y lo peor: lo haces todos los días. La estás matando de a poquitos. " +
    "¿La vas a dejar quieta? Sácala a rodar veinte minutos por semana, o desconéctale el cable negativo. " +
    "Mándaselo al que dejó la moto guardada en vacaciones."],
  neutro: ["r78", "reel78_neutro_primera_segunda", ["¿Por qué el neutro está", "ENTRE 1ª Y 2ª?"],
    "¿Por qué el neutro está entre primera y segunda, y no abajo del todo? No es un capricho: te puede salvar. " +
    "Imagínate bajando una loma, frenando de afán y pateando la palanca hacia abajo. " +
    "Si el neutro fuera el último, te quedarías sin freno de motor justo cuando más lo necesitas. " +
    "Por eso, por más que patees, abajo del todo siempre encuentras la primera. " +
    "Y para caer en neutro toca con medio toque, suavecito. " +
    "Mándaselo al que nunca lo encuentra en el semáforo."],
  camara: ["r79", "reel79_celular_en_el_manubrio", ["¿Celular en el manubrio?", "ADIÓS CÁMARA"],
    "¿Llevas el celular en el manubrio? Le puedes estar dañando la cámara. Y no lo digo yo: lo advirtió Apple. " +
    "Adentro del lente hay piezas diminutas que flotan para que la foto no salga movida. " +
    "La vibración del motor las golpea miles de veces por minuto, y un día todo sale borroso. " +
    "¿Y el mapa? Guarda el celular y que el mapa te hable. Con el V10 en el casco oyes el GPS y la música. " +
    "El par vale noventa y nueve mil novecientos. El envío no está incluido, y pagas al recibir. " +
    "Mándaselo al que lleva el celular temblando."],
  camion: ["r80", "reel80_el_camion_te_chupa", ["¿El camión te CHUPA", "CUANDO LO PASAS?"],
    "¿Has sentido que el camión te chupa cuando lo pasas? No te lo estás imaginando. " +
    "Adelante, el camión empuja el aire y te avienta hacia afuera. " +
    "Pero al lado, ese aire pasa rapidísimo, baja la presión, y te jala hacia él. " +
    "O sea: primero te chupa, y al salir adelante te pega el empujón. Dos golpes en segundos. " +
    "Por eso, pásalo con espacio, con el manubrio firme pero sin apretarlo, y nunca te quedes al lado. " +
    "Mándaselo al que se les pega a las mulas."],
  boton: ["r81", "reel81_boton_rojo", ["¿Apagas la moto con", "EL BOTÓN ROJO?"],
    "¿Apagas la moto con el botón rojo? Tranquilo, no le daña nada. El problema es lo que haces después. " +
    "Ese botón es para una emergencia: si se te pega el acelerador, la apagas sin soltar el manubrio. " +
    "Pero apagas con el botón, te bajas, y dejas la llave en on. La luz sigue prendida, y al otro día no hay batería. " +
    "Y el clásico: la moto no prende, la empujas tres cuadras, llamas al mecánico, y era el botón. " +
    "Mándaselo al que ya le pasó y no lo quiere contar."],
  ancha: ["r82", "reel82_llanta_mas_ancha", ["¿Llanta MÁS GORDA atrás?", "ESPÉRATE"],
    "¿Le vas a poner una llanta más gorda atrás? Espérate, que la moto te puede quedar peor. " +
    "La de atrás es ancha porque empuja la moto y carga más peso. La de adelante es delgada para girar fácil. " +
    "Y para acostarte en una curva, la llanta tiene que rodar de un lado al otro, como un barril. " +
    "Entre más gorda, más le cuesta acostarse. Y en un rin angosto queda ahorcada, y pisa menos de lo que crees. " +
    "Se ve más brava, sí, pero gira como un ropero. " +
    "Mándaselo al que le quiere poner llanta de carro."],
  aire: ["r83", "reel83_ir_a_cien", ["¿Vas a 100 para llegar", "MÁS RÁPIDO?"],
    "¿Vas a cien para llegar más rápido? Mira cuánto te ganas. En un viaje de veinte kilómetros, " +
    "ir a cien en vez de ochenta te ahorra tres minutos. Tres. " +
    "¿Y cuánto te cuesta? A cien, el aire te empuja casi tres veces más duro que a sesenta. " +
    "Tu pecho es la vela de un barco, y el motor pelea contra ese viento con gasolina. " +
    "Tres minutos, a cambio de tanquear más seguido. " +
    "Mándaselo al que siempre va tarde."],
  murphy: ["r84", "reel84_el_dia_que_no_lo_llevas", ["¿Por qué SIEMPRE llueve", "CUANDO NO LO LLEVAS?"],
    "¿Por qué siempre llueve el día que dejas el impermeable? No es mala suerte: es tu cabeza haciéndote trampa. " +
    "Los días que lo dejaste y no llovió, ni te acuerdas. Pero el día que llegaste escurriendo al trabajo, ese no se te olvida nunca. " +
    "Y hay una forma de ganarle: que el impermeable no viva en tu casa. Que viva en la moto. " +
    "Este es el conjunto de BikerPro: chaqueta, pantalón y zapatones, doblado en su bolsa. " +
    "Lo pides por WhatsApp y lo pagas al recibir. " +
    "Mándaselo al que siempre dice: hoy no va a llover."],
  reversa: ["r85", "reel85_por_que_no_tiene_reversa", ["¿Por qué las motos", "NO TIENEN REVERSA?"],
    "¿Por qué las motos no tienen reversa? Porque la reversa eres tú. " +
    "Una moto normal es liviana: te sientas, empujas con los pies y sale para atrás. " +
    "Ponerle reversa sería más peso, más piezas y más plata, para usarla dos veces al día. " +
    "Pero sí hay motos con reversa. La Honda Gold Wing pesa casi cuatrocientos kilos, y con un botón sale solita para atrás. " +
    "¿Y tú? Si la parqueas de frente en una bajada, suerte sacándola. Métela siempre de cola. " +
    "Mándaselo al que siempre pide ayuda para sacarla."],
  respiradero: ["r86", "reel86_se_apaga_con_gasolina", ["¿Se te apaga andando", "Y CON GASOLINA?"],
    "¿Se te apaga la moto andando, y con gasolina? Antes de llevarla al taller, abre la tapa del tanque. " +
    "¿Sonó fssss? Ahí está el daño. " +
    "La tapa tiene un huequito por donde entra aire. Si se tapa con mugre, el tanque hace vacío, " +
    "como cuando chupas una botella y se te pega. Y la gasolina deja de bajar. " +
    "La moto se ahoga con el tanque lleno. Abres, entra el aire, y prende como si nada. " +
    "Limpia ese huequito, y listo. " +
    "Mándaselo al que ya le cambió hasta la bujía."],
  pelitos: ["r87", "reel87_pelitos_de_la_llanta", ["¿Para qué sirven", "ESTOS PELITOS?"],
    "¿Para qué sirven los pelitos de las llantas nuevas? Para nada. Son cicatrices. " +
    "La llanta nace en un molde caliente, a presión. El aire atrapado se escapa por unos huequitos, " +
    "y detrás del aire se cuela un hilito de caucho. Abren el molde, y ahí quedan los pelitos. " +
    "No agarran más, ni miden el desgaste. Y si una llanta los tiene, ojo, tampoco quiere decir que sea nueva: puede llevar años guardada. " +
    "Mándaselo al que se los arranca uno por uno."],
  audifono: ["r88", "reel88_audifono_en_la_oreja", ["¿Un audífono", "DEBAJO DEL CASCO?"],
    "¿Manejas con un audífono metido en la oreja? Entonces andas con medio oído apagado. " +
    "Te tapa el pito, la ambulancia, y la moto que viene atrás. " +
    "Y cada vez que te pones el casco, se te sale, se te entierra, o se te pierde. " +
    "El parlante no va en la oreja: va en el casco. Así es el V10: oyes tu música, el mapa, y también la calle. " +
    "El par vale noventa y nueve mil novecientos. El envío no está incluido, y pagas al recibir. " +
    "Mándaselo al que ya perdió uno."],
  caliente: ["r89", "reel89_sacarle_aire_caliente", ["¿Le SACASTE AIRE", "RECIÉN LLEGADO?"],
    "¿Le sacaste aire a la llanta porque marcaba de más? La acabas de dejar baja. " +
    "Cuando ruedas, la llanta se calienta, el aire se hincha, y la presión sube solita. Eso es normal. " +
    "El número del manual es con la llanta fría. Si le sacas en caliente, cuando se enfríe queda por debajo. " +
    "Y una llanta baja se dobla más, se calienta más, y te gasta más gasolina. " +
    "Mídela en la mañana, antes de salir. " +
    "Mándaselo al que la calibra llegando del paseo."],
  discos: ["r90", "reel90_huecos_del_disco", ["¿Los huecos del disco", "SON DE ADORNO?"],
    "¿Los huecos del disco de freno son de adorno? No: son una salida de emergencia. " +
    "Cuando frenas, la pastilla aprieta el disco y lo pone hirviendo. Y si llueve, en la mitad se mete el agua. " +
    "Por los huecos se escapan el agua, el calor y el polvo, y la pastilla vuelve a morder. " +
    "Ahora haz esta prueba: con el disco frío, pásale la uña por el borde. " +
    "¿Sientes un escalón? Ese disco ya se está acabando. " +
    "Mándaselo al que nunca lo ha mirado."],
};
const OUT = {};
for (const [k, [num, slug, title, texto]] of Object.entries(S)) {
  let sc = {}; const f = path.join(__dirname, "escenas_s28", k + ".js"); if (fs.existsSync(f)) sc = require(f);
  OUT["t_" + k] = Object.assign({ html: "escena_toon.html", slug, num, tempo: 1.1, previews: "auto", texto, merge: [], maxExtra: 20, cover: { title, scene: 0, at: 0.6 }, scenes: [{ shot: "atras" }] }, sc);
  if (sc.cover) OUT["t_" + k].cover = Object.assign({ title }, sc.cover);
}
module.exports = OUT;
