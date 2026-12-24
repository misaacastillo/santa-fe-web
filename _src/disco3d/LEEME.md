# Disco rectificándose (sección "Repará y pagá la mitad")

Video corto en bucle de 6 segundos hecho en Blender. Las chispas no están en el video: las dibuja `assets/js/site.js`
encima, usando `contacto.json` (dónde toca la piedra en cada cuadro).

1. `blender -b --python disco.py -- 0:144 24 <carpeta de cuadros>` (unos 10 minutos en la Mac)
2. `./exportar.sh <carpeta de cuadros> <repo>/assets/disco`
3. `node _src/build.mjs`

El video se baja recién cuando la persona se acerca a esa sección. Con ahorro de datos o movimiento reducido queda la foto.
