# Pasa los PNG de Blender a los cuadros de la web. Uso: python3 exportar.py <carpeta compu> <carpeta celular>
import json, os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'disco')
def uno(a):
    src, dst, q = a
    if not os.path.exists(src): return 0
    im = Image.open(src).convert('RGBA'); b = Image.new('RGB', im.size, (11, 11, 11)); b.paste(im, (0, 0), im)
    b.save(dst, quality=q, method=5); return os.path.getsize(dst)
if __name__ == '__main__':
    D, M = sys.argv[1:3]
    for v in 'dm': os.makedirs(f'{OUT}/{v}', exist_ok=True)
    t = [(f'{D}/{f:03d}.png', f'{OUT}/d/{f:02d}.webp', 72) for f in range(96)]
    u = [(f'{M}/{2*i+1:03d}.png', f'{OUT}/m/{i:02d}.webp', 70) for i in range(48)]
    with ProcessPoolExecutor(6) as ex:
        print('compu KB', sum(ex.map(uno, t)) // 1024, 'celular KB', sum(ex.map(uno, u)) // 1024)
    json.dump(json.load(open(f'{D}/contacto.json')), open(f'{OUT}/d.json', 'w'))
    if os.path.exists(f'{M}/contacto.json'): json.dump(json.load(open(f'{M}/contacto.json'))[1::2], open(f'{OUT}/m.json', 'w'))
