// 20-dic: "¿las dos personas escuchan lo mismo?" en el V10 → el bot no sabía y la
// venta quedó esperando. El dueño confirmó que sí. Sin red.
const c = require("./src/catalogo");
let mal = 0;
const ok = (n, v, d) => { console.log(`${v ? "✅" : "🔴"} ${n}${v ? "" : "  → " + d}`); if (!v) mal++; };
const REAL = "Cuando dices musica las dos personas escuchan lo mismo que se pone el celular?";
for (const p of ["intercom_v10_2x", "intercom_q58_max"]) {
  const r = c.respuestaConfirmada(REAL, p);
  ok(`${p}: la pregunta real responde música compartida`, r && r.clave === "compartirMusica", JSON.stringify(r));
  ok(`${p}: "¿sirve con iPhone?" sigue en celular`, c.respuestaConfirmada("sirve con iphone?", p)?.clave === "celular");
  ok(`${p}: "¿se emparejan entre los dos?" sigue en emparejar`, c.respuestaConfirmada("como se emparejan entre los dos?", p)?.clave === "emparejar");
}
console.log(mal ? `🔴 ${mal} fallas` : "✅ Todo bien");
process.exit(mal ? 1 : 0);
