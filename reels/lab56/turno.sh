#!/bin/bash
# turno.sh <comando...>: máximo 1 render a la vez (TURNOS=2 para dos; Mac de 8 GB, 4 CPU). Espera su cupo y luego corre el comando.
D=${TMPDIR:-/tmp}/turnos_reels; mkdir -p "$D"
while :; do while [ -f "$D/pausa" ]; do sleep 5; done; for n in $(seq 1 ${TURNOS:-1}); do L="$D/$n"
  if mkdir "$L" 2>/dev/null; then echo $$ > "$L/pid"; trap 'rm -f "$L/pid"; rmdir "$L" 2>/dev/null' EXIT; nice -n 15 "$@"; exit $?; fi
  p=$(cat "$L/pid" 2>/dev/null); if [ -n "$p" ] && ! kill -0 "$p" 2>/dev/null; then rm -f "$L/pid"; rmdir "$L" 2>/dev/null; fi
done; sleep 2; done
