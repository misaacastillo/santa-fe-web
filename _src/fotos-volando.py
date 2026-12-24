# Fotos sin fondo para la web + su estela difuminada (para no usar filtros en el celular)
from PIL import Image, ImageFilter
import json
A='/Users/misaelcastillo/Desktop/Repuestos Santa Fe/Instagram/tandas/historias/assets/fotos/'
O='/Users/misaelcastillo/Desktop/Repuestos Santa Fe/web/repo/assets/img/'
F={'disco':('foto-disco-1',588),'pastilla':('bj30-pastilla-cara',760),'pastilla-dorso':('bj30-pastilla-dorso',760),'placa':('real-embrague-placa',720),'disco-emb':('real-embrague-disco',760),'crapodina':('real-crapodina',560),'amort-1':('real-amortiguador-1',860),'amort-2':('real-amortiguador-2',860),'liquido':('liquido-wagner',520)}
import numpy as np
D={}
for k,(f,w) in F.items():
    im=Image.open(A+f+'.png').convert('RGBA')
    a=np.asarray(im).copy()
    # se queda con la mancha principal: saca motas sueltas del recorte
    from collections import deque
    sm=im.split()[3].resize((im.width//4,im.height//4)); m=np.asarray(sm)>40
    lab=np.zeros(m.shape,int); best=(0,0); n=0
    for y,x in zip(*np.nonzero(m)):
        if lab[y,x]: continue
        n+=1; q=deque([(y,x)]); lab[y,x]=n; c=0
        while q:
            cy,cx=q.popleft(); c+=1
            for ny,nx in ((cy+1,cx),(cy-1,cx),(cy,cx+1),(cy,cx-1)):
                if 0<=ny<m.shape[0] and 0<=nx<m.shape[1] and m[ny,nx] and not lab[ny,nx]: lab[ny,nx]=n; q.append((ny,nx))
        best=max(best,(c,n))
    keep=Image.fromarray(((lab==best[1])*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).resize(im.size)
    a[...,3]=np.minimum(a[...,3],np.asarray(keep)); im=Image.fromarray(a)
    im=im.crop(im.split()[3].point(lambda v:255 if v>12 else 0).getbbox())
    w=min(w,680)
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+f'v-{k}.webp',quality=72,alpha_quality=80,method=6)
    g=im.resize((180,round(im.height*180/im.width))); p=Image.new('RGBA',(g.width+48,g.height+48),(60,60,60,0)); p.paste(g,(24,24)); p=p.filter(ImageFilter.GaussianBlur(5))
    p.save(O+f'v-{k}-g.webp',quality=50,method=6)
    D[k]=[im.width,im.height]
print(json.dumps(D))
