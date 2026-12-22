#!/bin/bash
# turno.sh <comando...>: máximo 2 renders a la vez en este Mac (8 GB, 4 CPU). Espera su cupo y luego corre el comando.
D=/private/tmp/claude-501/s/965447035636/scratchpad/turnos; mkdir -p "$D"
while :; do for n in 1 2; do L="$D/$n"
  if mkdir "$L" 2>/dev/null; then echo $$ > "$L/pid"; trap 'rm -f "$L/pid"; rmdir "$L" 2>/dev/null' EXIT; nice -n 5 "$@"; exit $?; fi
  p=$(cat "$L/pid" 2>/dev/null); if [ -n "$p" ] && ! kill -0 "$p" 2>/dev/null; then rm -f "$L/pid"; rmdir "$L" 2>/dev/null; fi
done; sleep 2; done
