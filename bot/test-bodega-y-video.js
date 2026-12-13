// 13-dic: dos frases falsas del bot que llegaban al cliente.
//  1. "Los despachamos desde nuestra bodega principal en Medellín" (la bodega está en Bogotá).
//  2. "Aquí tenés el video" cuando de los intercomunicadores no hay video: llegaba una foto o nada.
const promesas = require("./src/promesas");
const media = require("./src/media");

let fallas = 0;
function chequear(nombre, ok) {
  console.log(`${ok ? "✅" : "❌"} ${nombre}`);
  if (!ok) fallas++;
}

const ctx = { ciudad: "Bello" };
const bello = "Los despachamos desde nuestra bodega principal en Medellín, por eso el envío a Bello es rápido. 📦 ¿Está todo bien?";
chequear("detecta «despachamos desde nuestra bodega en Medellín»", !promesas.revisar(bello, ctx).ok);
const c = promesas.corregir(bello, ctx).texto;
chequear("la corrige a Bogotá y conserva la pregunta", c.includes("Bogotá") && !c.includes("Medellín") && c.includes("¿Está todo bien?"));
chequear("detecta «enviamos desde Cali»", !promesas.revisar("Enviamos desde Cali a todo el país.", ctx).ok);
chequear("detecta «nuestra sede principal queda en Medellín»", !promesas.revisar("Nuestra sede principal queda en Medellín.", ctx).ok);
chequear("«estamos en todo el país» se sigue corrigiendo", !promesas.revisar("Estamos en todo el país 🙌", ctx).ok);
chequear("«salen desde Bogotá» es cierto y no se toca", promesas.revisar("Salen desde Bogotá en 1 a 3 días hábiles.", ctx).ok);
chequear("«nuestra bodega está en Bogotá» no se toca", promesas.revisar("Nuestra bodega está en Bogotá y enviamos a toda Colombia.", ctx).ok);
chequear("«oficina de Interrapidísimo en Medellín» no es la bodega",
  promesas.revisar("Te llega a la oficina de Interrapidísimo en Medellín.", { ciudad: "Medellín" }).ok);

const v1 = media.corregirVideoPrometido("¡Claro que sí! Aquí tenés el video para que veas el equipo en detalle:\n¿Te parece bien?", ["q58"]);
chequear("con foto: «el video» pasa a «la foto»", v1.includes("Aquí tenés la foto") && !/video/i.test(v1));
const v2 = media.corregirVideoPrometido("¡Claro! Aquí tenés el video del producto:\n¿Te parece bien?", []);
chequear("sin nada que mandar: dice que no hay video y conserva la pregunta", v2.includes("Video no tengo") && v2.includes("¿Te parece bien?"));
const v3 = "Mira el video del producto 🏍️";
chequear("si sale un video de verdad, no se toca", media.corregirVideoPrometido(v3, ["video"]) === v3);
const v4 = "No tengo videos por ahora. ¿Para qué ciudad?";
chequear("una frase que no promete el video no se toca", media.corregirVideoPrometido(v4, ["q58"]) === v4);

const agent = require("./src/agent");
const k = agent.detectMediaIntent("me envías video del producto", "intercom_q58_max");
chequear("al cliente del Q58 que pide video no le sale el video del impermeable", !k.includes("video"));

console.log(fallas ? `\n❌ ${fallas} fallas` : "\n✅ Todo bien");
process.exit(fallas ? 1 : 0);
