// Genera y arma las voces de la muestra (misma vía que armar_dialogo.js, pero con actuación por frase y pausas medidas).
const fs = require("fs"), path = require("path"), { execFileSync, spawn } = require("child_process");
const G = require("./guion.js"), BASE = path.join(__dirname, ".."), R = path.join(BASE, "renders"), OUT = path.join(__dirname, "out");
const rehacer = (process.argv.find((a) => a.startsWith("--rehacer=")) || "").split("=")[1];
const gen = (p, i) => new Promise((ok, mal) => {
  const slug = `${G.slug}__p${i}`; if (fs.existsSync(path.join(R, slug + "_words.json")) && !(rehacer || "").split(",").includes(String(i))) return ok();
  const tmp = `_lab56_p${i}.json`;
  fs.writeFileSync(path.join(BASE, tmp), JSON.stringify({ html: "escena_toon.html", slug, texto: p.texto, voz: p.voz, maxExtra: 3, previews: "auto", merge: [], scenes: [{ shot: "hoja_munecos" }] }));
  const c = spawn("node", ["render_animado.js", `--spec-json=${tmp}`, `--voice=gemini:${p.gemini}`, `--slug=${slug}`, "--solo-voz"], { cwd: BASE }); let log = "";
  c.stdout.on("data", (d) => (log += d)); c.stderr.on("data", (d) => (log += d));
  c.on("close", (code) => { fs.unlinkSync(path.join(BASE, tmp)); console.log(`p${i} (${p.quien}) código ${code}\n` + log.split("\n").filter((l) => /intento|error|Error/i.test(l)).slice(-4).join("\n")); code ? mal(new Error("p" + i)) : ok(); });
});
(async () => {
  for (let i = 0; i < G.partes.length; i += 4) await Promise.all(G.partes.slice(i, i + 4).map((p, j) => gen(p, i + j)));
  const TEMPO = { rigo: 1.17, parce: 1.08 }; let t0 = 0.12; const words = [], partes = [], args = [], fil = [];
  G.partes.forEach((p, i) => {
    const K = TEMPO[p.quien], f = path.join(R, `${G.slug}__p${i}`), j = JSON.parse(fs.readFileSync(f + "_words.json", "utf8"));
    const ini = Math.max(0, j.words[0].s - 0.06), fin = Math.min(j.dur, (j.words.at(-1).e || j.words.at(-1).s + 0.4) + 0.12);
    j.words.forEach((w) => words.push({ w: w.w, s: +((w.s - ini) / K + t0).toFixed(3), e: +(((w.e || w.s + 0.25) - ini) / K + t0).toFixed(3), quien: p.quien, p: i }));
    partes.push({ i, quien: p.quien, s: +t0.toFixed(3), e: +(t0 + (fin - ini) / K).toFixed(3) });
    args.push("-i", f + ".mp3"); fil.push(`[${i}:a]atrim=${ini.toFixed(3)}:${fin.toFixed(3)},asetpts=PTS-STARTPTS,aresample=48000,atempo=${K},loudnorm=I=-17:TP=-2:LRA=9,aresample=48000,afade=t=in:d=0.015,afade=t=out:st=${((fin - ini) / K - 0.05).toFixed(3)}:d=0.05,adelay=${Math.round(t0 * 1000)}[a${i}]`);
    t0 += (fin - ini) / K + p.pausa;
  });
  const dur = +t0.toFixed(3);
  execFileSync("ffmpeg", ["-v", "error", "-y", ...args, "-filter_complex", fil.join(";") + ";" + partes.map((_, i) => `[a${i}]`).join("") + `amix=inputs=${partes.length}:normalize=0:duration=longest,apad=whole_dur=${dur}[o]`, "-map", "[o]", "-ac", "1", "-ar", "48000", path.join(OUT, "voz.wav")]);
  fs.writeFileSync(path.join(OUT, "voz.json"), JSON.stringify({ dur, partes, words }, null, 1));
  console.log("VOZ ✅", dur + "s"); partes.forEach((p) => console.log(p.i, p.quien, p.s, "→", p.e)); console.log(words.map((w) => w.w + "@" + w.s).join(" "));
})().catch((e) => { console.error(e.message); process.exit(1); });
