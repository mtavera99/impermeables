#!/bin/bash
# ver.sh <clave> <tiempos> [col] [ancho]: hoja de cuadros para revisar
cd "$(dirname "$0")" && ./turno.sh node r56.js "$1" --t="$2" --col=${3:-6} --w=${4:-300} --T
