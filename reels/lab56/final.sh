#!/bin/bash
# final.sh <clave> <slug>: sonido + video final (2 tramos por turnos) → ../renders/<slug>.mp4. NO publica nada.
cd "$(dirname "$0")"; K=$1; O=out/$K; TU=/private/tmp/claude-501/s/965447035636/scratchpad/turno.sh
$TU node r56.js $K --t=1 --col=1 --T && node audio56.js $K || exit 1
$TU node r56.js $K --tramo=0/2 & a=$!; $TU node r56.js $K --tramo=1/2 & b=$!; wait $a || exit 1; wait $b || exit 1
printf "file tramo_0.mp4\nfile tramo_1.mp4\n" > $O/lista.txt && ffmpeg -v error -y -f concat -safe 0 -i $O/lista.txt -i $O/mezcla.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 21 -maxrate 14M -bufsize 20M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart ../renders/$2.mp4 && ffprobe -v error -show_entries format=duration,size -of csv=p=0 ../renders/$2.mp4
