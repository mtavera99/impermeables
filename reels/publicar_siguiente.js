#!/usr/bin/env node
/**
 * Publica el siguiente Reel APROBADO de la cola (reels/cola_publicacion.json).
 *
 * Quién lo dispara: el workflow de GitHub `.github/workflows/publicar-reels.yml`
 * (corre en la nube; no depende de que el Mac esté prendido). Antes lo hacía
 * launchd en el Mac (reels/launchd/, ya desactivado).
 *
 * Formato de la cola (lista en orden de salida):
 * [
 *   { "video": "renders/reel21_..._PRO2.mp4", "caption": "renders/reel21_..._caption.txt",
 *     "estado": "aprobado" }        // "pendiente" (no sale), "aprobado" (sale), "publicado"
 * ]
 * Solo se publica lo que el dueño aprobó: nada en "pendiente" sale nunca.
 *
 * Modo franja (REELS_MODO_FRANJA=1, el que usa GitHub):
 *   Hay 3 franjas al día (hora Colombia): 6:30, 18:30 y 20:45. El cron de GitHub a
 *   veces se atrasa o se salta corridas, así que el workflow corre varias veces
 *   después de cada franja. Cada corrida publica SOLO si:
 *     - ya pasó la hora de la franja y no han pasado más de VENTANA_H horas, y
 *     - nada de la cola se publicó desde esa hora (así no sale doble).
 *   Si el intento falla, el siguiente cron de la misma franja lo reintenta.
 *
 * REELS_DRY_RUN=1: valida token, archivos y franja, sin publicar ni tocar la cola.
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const BASE = __dirname;
const COLA = path.join(BASE, "cola_publicacion.json");
const LOCK = path.join(BASE, ".publicando.lock");
const FRANJAS = [[6, 30], [18, 30], [20, 45]]; // prueba del dueño desde el 20-dic: el de mediodía pasó a las 8:45 p. m. // hora Colombia (UTC-5, sin horario de verano)
const VENTANA_H = 3;
const MODO_FRANJA = process.env.REELS_MODO_FRANJA === "1";
const DRY_RUN = process.env.REELS_DRY_RUN === "1";

function log(...a) { console.log(new Date().toISOString(), ...a); }

// Devuelve el inicio (Date UTC) de la franja vigente, o null si no hay ninguna abierta.
function franjaVigente(ahora = new Date()) {
  const cot = new Date(ahora.getTime() - 5 * 3600 * 1000); // reloj de Colombia expresado en UTC
  const candidatas = [];
  for (const dias of [0, -1]) {
    for (const [h, m] of FRANJAS) {
      const t = Date.UTC(cot.getUTCFullYear(), cot.getUTCMonth(), cot.getUTCDate() + dias, h + 5, m);
      candidatas.push(t);
    }
  }
  const abiertas = candidatas.filter((t) => t <= ahora.getTime() && ahora.getTime() - t < VENTANA_H * 3600 * 1000);
  return abiertas.length ? new Date(Math.max(...abiertas)) : null;
}

// La cola tal como está AHORA en main. Una corrida que esperó a otra trabaja con el commit
// de cuando la dispararon, sin el "publicado" de la anterior: así salió doble el Reel 54 (20-dic).
function colaEnMain() {
  const git = (...a) => execFileSync("git", a, { cwd: BASE, encoding: "utf8", timeout: 60 * 1000, maxBuffer: 20 * 1024 * 1024 });
  git("fetch", "-q", ...(process.env.GITHUB_ACTIONS ? ["--depth=1"] : []), "origin", "main");
  return JSON.parse(git("show", "FETCH_HEAD:reels/cola_publicacion.json"));
}

// Motivo para NO publicar `item` según la cola actual, o null si puede salir.
function motivoNoPublicar(colaActual, item, franja) {
  if (franja && colaActual.some((x) => x.publicado_en && new Date(x.publicado_en) >= franja)) return "otra corrida ya publicó en esta franja";
  const it = colaActual.find((x) => x.video === item.video);
  if (!it || it.estado !== "aprobado") return `${item.video} ya no está "aprobado" en main`;
  return null;
}

function main() {
  // Un solo publicador: GitHub Actions. El 21-dic el launchd del Mac revivió tras un reinicio
  // y el Reel 56 salió doble (Mac 11:30Z + GitHub 11:32Z). Fuera de GitHub no publica,
  // salvo que se pida a propósito con REELS_PUBLICAR_LOCAL=1.
  if (!process.env.GITHUB_ACTIONS && process.env.REELS_PUBLICAR_LOCAL !== "1" && !DRY_RUN) {
    log("Fuera de GitHub Actions no publico (el único publicador es el workflow). Para forzar: REELS_PUBLICAR_LOCAL=1.");
    return;
  }
  if (!fs.existsSync(COLA)) { log("Sin cola de publicación; nada que hacer."); return; }
  if (fs.existsSync(LOCK) && Date.now() - fs.statSync(LOCK).mtimeMs < 30 * 60 * 1000) { log("Otra publicación en curso; salgo."); return; }
  const cola = JSON.parse(fs.readFileSync(COLA, "utf8"));

  if (MODO_FRANJA) {
    const franja = franjaVigente();
    if (!franja && !DRY_RUN) { log("Ninguna franja abierta ahora; nada que hacer."); return; }
    if (franja) {
      const yaSalio = cola.some((x) => x.publicado_en && new Date(x.publicado_en) >= franja);
      if (yaSalio && !DRY_RUN) { log("La franja de", franja.toISOString(), "ya tiene su Reel; nada que hacer."); return; }
      log("Franja abierta:", franja.toISOString(), yaSalio ? "(ya publicada)" : "(pendiente)");
    }
  }

  const item = cola.find((x) => x.estado === "aprobado");
  if (!item) { log("No hay Reels aprobados en cola; nada que publicar."); return; }
  const video = path.join(BASE, item.video);
  const caption = path.join(BASE, item.caption);
  for (const f of [video, caption]) {
    if (!fs.existsSync(f)) { log("ERROR: falta el archivo", path.relative(BASE, f)); process.exitCode = 1; return; }
  }

  if (DRY_RUN) {
    log("PRUEBA (sin publicar). Siguiente:", item.video);
    console.log(execFileSync("node", [path.join(BASE, "publicar_reel.js"), `--video=${video}`, `--caption-file=${caption}`, "--dry-run"], { encoding: "utf8" }));
    return;
  }

  if (MODO_FRANJA) {
    let motivo;
    try { motivo = motivoNoPublicar(colaEnMain(), item, franjaVigente()); }
    catch (e) { log("ERROR: no pude leer la cola actual de main; no publico a ciegas:", e.message); process.exitCode = 1; return; }
    if (motivo) { log("No publico:", motivo); return; }
  }

  fs.writeFileSync(LOCK, String(process.pid));
  try {
    log("Publicando", item.video);
    const out = execFileSync("node", [path.join(BASE, "publicar_reel.js"), `--video=${video}`, `--caption-file=${caption}`], { encoding: "utf8", timeout: 20 * 60 * 1000 });
    console.log(out);
    item.estado = "publicado";
    item.publicado_en = new Date().toISOString();
    item.ig = (out.match(/\[IG\] ✅ PUBLICADO: (\S+)/) || [])[1] || null;
    item.fb = (out.match(/\[FB\] ✅ PUBLICADO: (\S+)/) || [])[1] || null;
  } catch (e) {
    const so = String(e.stdout || "");
    const ig = (so.match(/\[IG\] ✅ PUBLICADO: (\S+)/) || [])[1];
    if (ig) { item.estado = "publicado_parcial"; item.ig = ig; item.publicado_en = new Date().toISOString(); } // no repetir IG
    item.ultimo_error = String(so + "\n" + (e.stderr || e.message)).slice(-500);
    item.intentos = (item.intentos || 0) + 1;
    log("ERROR publicando:", item.ultimo_error);
    process.exitCode = 1;
  } finally {
    fs.writeFileSync(COLA, JSON.stringify(cola, null, 2) + "\n");
    fs.rmSync(LOCK, { force: true });
  }
}

if (require.main === module) main();
module.exports = { franjaVigente, colaEnMain, motivoNoPublicar };
