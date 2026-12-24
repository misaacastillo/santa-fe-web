#!/bin/bash
# Pasa los cuadros de Blender a los videos de la web. Uso: exportar.sh <carpeta de cuadros> <repo>/assets/disco
set -e; cd "$1"; D="$2"; FF="ffmpeg -hide_banner -loglevel error -y"
B="color=c=0x0b0b0b:s=1200x675:r=24[b];[b][0:v]overlay=shortest=1:format=auto"
$FF -framerate 24 -pattern_type glob -i '*.png' -filter_complex "$B,scale=1200:676:flags=lanczos,format=yuv420p" -c:v libx264 -preset veryslow -crf 27 -movflags +faststart -an "$D/disco.mp4"
$FF -framerate 24 -pattern_type glob -i '*.png' -filter_complex "$B,crop=675:675:490:0,scale=600:600:flags=lanczos,format=yuv420p" -c:v libx264 -preset veryslow -crf 28 -profile:v main -movflags +faststart -an "$D/disco-m.mp4"
$FF -i "$D/disco.mp4" -frames:v 1 -quality 74 "$D/disco.webp"
$FF -i "$D/disco-m.mp4" -frames:v 1 -quality 70 "$D/disco-m.webp"
cp contacto.json "$D/contacto.json"
