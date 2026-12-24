# Disco rectificándose (sección "Repará y pagá la mitad")

Son 96 cuadros renderizados en Blender (Cycles); el scroll elige cuál se ve. Las chispas no están en los cuadros: las dibuja `assets/js/site.js` en vivo, desde el punto de contacto que guarda `contacto.json`.

1. Compu: `blender -b --python disco.py -- 0:96 d 32 /tmp/disco-d` (unos 8 minutos en una M3 Pro).
2. Celular: `blender -b --python disco.py -- 1,3,5,…,95 m 32 /tmp/disco-m` (solo los impares).
3. `python3 exportar.py /tmp/disco-d /tmp/disco-m` los deja en `assets/disco/`.
4. Subí `V` en `_src/build.mjs` y corré `node _src/build.mjs`.
