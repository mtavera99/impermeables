#!/bin/bash
# Sube a la rama `reels-media` de GitHub los videos, portadas y textos de los Reels
# "aprobado" de la cola, para que el workflow publicar-reels.yml los publique sin el Mac.
#
# Uso (después de aprobar Reels nuevos y agregarlos a cola_publicacion.json):
#   bash reels/subir_media_cola.sh
#   git add reels/cola_publicacion.json && git commit -m "Reels: cola" && git push
#
# La rama reels-media NO comparte historia con main (solo guarda reels/renders/).
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
WT="$(mktemp -d)/reels-media"
cd "$REPO"

git fetch origin reels-media 2>/dev/null || true
if git rev-parse --verify -q origin/reels-media >/dev/null; then
  git worktree add -q "$WT" -B reels-media origin/reels-media
else
  git worktree add -q --detach "$WT"
  git -C "$WT" checkout -q --orphan reels-media
  git -C "$WT" rm -rq --cached . && find "$WT" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
fi

mkdir -p "$WT/reels/renders"
python3 - "$REPO/reels" "$WT/reels" <<'PY'
import json, os, shutil, sys
src, dst = sys.argv[1], sys.argv[2]
cola = json.load(open(os.path.join(src, "cola_publicacion.json")))
n = 0
for it in cola:
    if it.get("estado") != "aprobado":
        continue
    v = it["video"]
    for rel in (v, it["caption"], v[:-4] + "_cover.jpg"):
        a = os.path.join(src, rel)
        if os.path.exists(a):
            os.makedirs(os.path.dirname(os.path.join(dst, rel)), exist_ok=True)
            shutil.copy2(a, os.path.join(dst, rel))
            n += 1
        elif not rel.endswith("_cover.jpg"):
            sys.exit("FALTA " + rel)
print("archivos copiados:", n)
PY

git -C "$WT" add -A reels
if git -C "$WT" diff --cached --quiet; then
  echo "reels-media ya estaba al día."
else
  git -C "$WT" commit -qm "Reels: media de la cola $(date +%F)"
  git -C "$WT" push -q origin reels-media
  echo "reels-media subida ✅"
fi
git worktree remove --force "$WT"

# Libera disco: pedazos intermedios de Reels publicados hace 3 días o más (no toca renders/)
node "$REPO/reels/lab56/limpiar_tramos.js" --borrar || true
