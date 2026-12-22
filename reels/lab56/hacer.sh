#!/bin/bash
# Muestra completa: 2 tramos en paralelo + sonido. NO publica nada.
cd "$(dirname "$0")" && (node render.js --tramo=0/2 & node render.js --tramo=1/2 & wait) && printf "file tramo_0.mp4\nfile tramo_1.mp4\n" > out/lista.txt && ffmpeg -v error -y -f concat -safe 0 -i out/lista.txt -i out/mezcla.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 21 -maxrate 14M -bufsize 20M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out/muestra_opus56.mp4 && ffprobe -v error -show_entries format=duration,size -of csv=p=0 out/muestra_opus56.mp4
