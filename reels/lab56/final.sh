#!/bin/bash
# final.sh <clave> <slug>: sonido + video final en una sola pasada (1 proceso, sin tramos) → ../renders/<slug>.mp4. NO publica nada.
cd "$(dirname "$0")"; K=$1; O=out/$K; TU=./turno.sh
libre() { df -m . | awk 'NR==2{print $4}'; }
[ "$(libre)" -lt 600 ] && { echo "ALTO: solo $(libre) MB libres, no se renderiza"; exit 3; }   # disco lleno deja archivos a medias
$TU node r56.js $K --t=1 --col=1 --T && node audio56.js $K || exit 1
$TU node r56.js $K --final=../renders/$2.mp4 && ffprobe -v error -show_entries format=duration,size -of csv=p=0 ../renders/$2.mp4 || exit 1
node limpiar_tramos.js --borrar || true   # tramos viejos de Reels publicados hace 3 días o más
