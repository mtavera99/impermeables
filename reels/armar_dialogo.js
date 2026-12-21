// Arma la voz de un capítulo con VARIOS personajes: cada parte se genera con su voz (Gemini) y se pegan en orden.
// Uso: node armar_dialogo.js --spec=t_parce02   (el spec trae `partes: [{ quien, texto }]` y `slug`)
// Deja <slug>.mp3 y <slug>_words.json listos para render_animado.js --reuse-audio.
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const key = (process.argv.find((a) => a.startsWith("--spec=")) || "").split("=")[1];
const SPECS = require("./specs_serie.js"), S = SPECS[key]; if (!S || !S.partes) throw new Error("spec sin partes: " + key);
const R = path.join(__dirname, "renders"), GAP = 0.18, VOCES = SPECS.VOCES;
let t0 = 0, words = [], lista = [];
S.partes.forEach((p, i) => {
  const v = VOCES[p.quien], pk = `${key}__p${i}`, slug = `${S.slug}__p${i}`;
  if (!fs.existsSync(path.join(R, slug + ".mp3")) || process.argv.includes("--rehacer")) {
    SPECS[pk] = { html: "escena_toon.html", slug, texto: p.texto, voz: v.voz, maxExtra: 4, previews: "auto", merge: [], scenes: [{ shot: "hoja_munecos" }] };
    fs.writeFileSync(path.join(__dirname, `_parte_tmp_${S.slug}.json`), JSON.stringify(SPECS[pk]));
    execFileSync("node", ["render_animado.js", `--spec-json=_parte_tmp_${S.slug}.json`, `--voice=gemini:${v.gemini}`, `--slug=${slug}`, "--solo-voz"], { cwd: __dirname, stdio: "inherit" });
  }
  const j = JSON.parse(fs.readFileSync(path.join(R, slug + "_words.json"), "utf8"));
  const ini = Math.max(0, (j.words[0] ? j.words[0].s : 0) - 0.08); // recorta el silencio del arranque
  words.push(...j.words.map((w) => ({ ...w, s: +(w.s - ini + t0).toFixed(3), e: +((w.e || w.s + 0.2) - ini + t0).toFixed(3), quien: p.quien })));
  lista.push({ f: path.join(R, slug + ".mp3"), ini, dur: j.dur - ini }); t0 += j.dur - ini + GAP;
});
const args = [], fil = [];
lista.forEach((x, i) => { args.push("-i", x.f); fil.push(`[${i}:a]atrim=${x.ini.toFixed(3)},asetpts=PTS-STARTPTS,aresample=24000,apad=pad_dur=${GAP}[a${i}]`); });
execFileSync("ffmpeg", ["-v", "error", "-y", ...args, "-filter_complex", fil.join(";") + ";" + lista.map((_, i) => `[a${i}]`).join("") + `concat=n=${lista.length}:v=0:a=1[o]`, "-map", "[o]", "-ac", "1", "-b:a", "192k", path.join(R, S.slug + ".mp3")]);
const dur = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path.join(R, S.slug + ".mp3")]).toString());
fs.writeFileSync(path.join(R, S.slug + "_words.json"), JSON.stringify({ dur, words, match: 1, extra: 0 }));
if (fs.existsSync(path.join(__dirname, `_parte_tmp_${S.slug}.json`))) fs.unlinkSync(path.join(__dirname, `_parte_tmp_${S.slug}.json`));
console.log(`DIÁLOGO ✅ ${S.slug}.mp3 · ${dur.toFixed(1)}s · ${words.length} palabras · ${S.partes.length} partes`);
