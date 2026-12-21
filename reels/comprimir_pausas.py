#!/usr/bin/env python3
"""Acorta los silencios largos entre palabras de una voz ya armada (mp3 + _words.json).
Uso: python3 reels/comprimir_pausas.py renders/<slug> [--max 0.6] [--deja 0.45]
Cada hueco entre palabras mayor que --max queda en --deja segundos; corre los tiempos de las palabras."""
import json, subprocess, sys
base = sys.argv[1]; arg = lambda k, d: float(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
MAX, DEJA = arg("--max", 0.6), arg("--deja", 0.45)
d = json.load(open(base + "_words.json")); W = d["words"]
keep, quita, cur = [], 0.0, 0.0
for i in range(len(W) - 1):
    fin, ini = W[i].get("e", W[i]["s"] + 0.2), W[i + 1]["s"]
    if ini - fin > MAX:
        corte_ini = fin + DEJA / 2; corte_fin = ini - DEJA / 2
        keep.append((cur, corte_ini)); cur = corte_fin
keep.append((cur, d["dur"]))
if len(keep) == 1: print("sin pausas largas"); sys.exit(0)
f = ";".join(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS[a{i}]" for i, (a, b) in enumerate(keep))
f += ";" + "".join(f"[a{i}]" for i in range(len(keep))) + f"concat=n={len(keep)}:v=0:a=1[o]"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", base + ".mp3", "-filter_complex", f, "-map", "[o]", "-b:a", "192k", base + "_cp.mp3"], check=True)
subprocess.run(["mv", base + "_cp.mp3", base + ".mp3"])
def mapa(t):
    off = 0.0
    for i, (a, b) in enumerate(keep):
        if t <= b: return t - a + off
        off += b - a
    return t
for w in W:
    w["s"] = round(mapa(w["s"]), 3); w["e"] = round(mapa(w.get("e", w["s"] + 0.2)), 3)
d["dur"] = round(sum(b - a for a, b in keep), 3); json.dump(d, open(base + "_words.json", "w"), ensure_ascii=False)
print(f"{len(keep) - 1} pausas acortadas · dur {d['dur']:.2f}s")
