#!/usr/bin/env node
// limpiar_tramos.js: borra los pedazos intermedios (out/<clave>/tramo_N.mp4) de Reels ya publicados.
//   node limpiar_tramos.js            → solo lista lo que borraría
//   node limpiar_tramos.js --borrar   → borra (así lo llaman final.sh y ../subir_media_cola.sh)
// Borra solo si se cumplen TODAS; ante cualquier duda, no borra:
//   1. out/<clave>/final.txt (lo escribe final.sh) dice cuál es su video en renders/
//   2. ese video figura "publicado" en la cola de GitHub (origin/main), hace 3 días o más
//   3. los tramos también tienen 3 días o más (si se volvió a renderizar, se respetan)
//   4. el video final existe, es posterior a los tramos, dura lo mismo y se lee entero sin errores
// Nunca toca renders/, guiones, voces ni portadas.
const fs = require("fs"), path = require("path"), { execFileSync, spawnSync } = require("child_process");
const DIAS = 3, MS = DIAS * 864e5;

function dur(f) {
  const r = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" });
  const d = r.status === 0 ? parseFloat(r.stdout) : NaN;
  return d > 0 ? d : NaN;
}

function leeEntero(f) {
  const r = spawnSync("ffmpeg", ["-v", "error", "-xerror", "-i", f, "-f", "null", "-"], { encoding: "utf8" });
  return r.status === 0 && !r.stderr.trim();
}

function revisar(dir, renders, cola, ahora) {
  const tramos = fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isFile() && /^tramo_\d+\.mp4$/.test(e.name)).map((e) => path.join(dir, e.name));
  if (!tramos.length) return null;
  const no = (motivo) => ({ tramos, motivo });
  const nota = path.join(dir, "final.txt");
  if (!fs.existsSync(nota)) return no("no consta cuál es su video final");
  const slug = fs.readFileSync(nota, "utf8").trim();
  if (!/^[\w-]+$/.test(slug)) return no("final.txt no es válido");
  const pub = cola.filter((x) => x.video === `renders/${slug}.mp4`);
  if (!pub.length || !pub.every((x) => x.estado === "publicado")) return no(`${slug} no consta como publicado`);
  const cuando = Math.max(...pub.map((x) => Date.parse(x.publicado_en))); // NaN si falta alguna fecha
  if (!(ahora - cuando >= MS)) return no(`${slug} no lleva ${DIAS} días publicado`);
  const ultimo = Math.max(...tramos.map((t) => fs.statSync(t).mtimeMs));
  if (!(ahora - ultimo >= MS)) return no(`tramos de hace menos de ${DIAS} días`);
  const final = path.join(renders, slug + ".mp4");
  if (!fs.existsSync(final)) return no(`falta el video final ${slug}.mp4`);
  if (fs.statSync(final).mtimeMs < ultimo) return no("los tramos son más nuevos que el video final");
  const suma = tramos.reduce((s, t) => s + dur(t), 0);
  if (!(Math.abs(dur(final) - suma) <= 0.5)) return no("el video final no dura lo mismo que los tramos");
  if (!leeEntero(final)) return no("el video final tiene errores");
  return { tramos, slug };
}

function colaGitHub() {
  const git = (...a) => execFileSync("git", ["-C", __dirname, ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 60000, maxBuffer: 5e7 });
  try { git("fetch", "-q", "origin", "main"); } catch { console.log("limpieza: sin conexión a GitHub, uso la última cola conocida"); }
  return JSON.parse(git("show", "origin/main:reels/cola_publicacion.json"));
}

function main({ out, renders, cola, ahora = Date.now(), borrar = false }) {
  let n = 0, mb = 0;
  for (const e of fs.readdirSync(out, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const r = revisar(path.join(out, e.name), renders, cola, ahora);
    if (!r) continue;
    const peso = r.tramos.reduce((s, t) => s + fs.statSync(t).size, 0) / 1e6;
    if (r.motivo) { console.log(`se queda   ${e.name} (${peso.toFixed(0)} MB): ${r.motivo}`); continue; }
    if (borrar) r.tramos.forEach((t) => fs.unlinkSync(t));
    n += r.tramos.length; mb += peso;
    console.log(`${borrar ? "borrado   " : "borraría  "} ${e.name} (${peso.toFixed(0)} MB) → ${r.slug}`);
  }
  console.log(`limpieza de tramos: ${n} archivos, ${mb.toFixed(0)} MB ${borrar ? "borrados" : "por borrar (solo lista)"}`);
  return n;
}

module.exports = { main };
if (require.main === module) main({ out: path.join(__dirname, "out"), renders: path.join(__dirname, "..", "renders"), cola: colaGitHub(), borrar: process.argv.includes("--borrar") });
