# 1B: mismas imágenes de Cumbre, en negro, bermellón y hueso. La A pasa a hueso.
import numpy as np
from PIL import Image, ImageFilter
dia=[(0,'#111113'),(.04,'#111113'),(.22,'#4E170D'),(.42,'#A82C17'),(.60,'#E0432B'),(.76,'#FF8A66'),(.90,'#FFA07E'),(1,'#FFD2BB')]
map_=[(0,'#140A09'),(.30,'#A82C17'),(.62,'#E0432B'),(.85,'#F6D6C6'),(1,'#F3F1EC')]
lin=[(0,'#111113'),(.12,'#111113'),(.4,'#B7351F'),(.7,'#FF6A4D'),(1,'#F3F1EC')]
noc=[(0,'#111113'),(.088,'#111113'),(.22,'#5E1C10'),(.36,'#B7351F'),(.6,'#E0432B'),(1,'#FF8A66')]
for n,r in dict(hero=dia,pares=dia,estratos=dia,mapa=map_,lineas=lin,cumbre=dia,noche=noc).items():
    im=np.asarray(Image.open(f'img/{n}.jpg').convert('RGB')).astype(np.float32); l=(im@np.array([.3,.59,.11],np.float32))/255
    sat=(im[...,0]-im[...,2]); m=np.clip((sat-60)/50,0,1)
    M=Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(.8)); m=np.asarray(M).astype(np.float32)[...,None]/255
    if n not in('noche',): lo,hi=np.percentile(l,[.5,99.5]); l=np.clip((l-lo)/(hi-lo),0,1)
    o=np.stack([np.interp(l,[s[0] for s in r],[int(s[1][1+2*c:3+2*c],16) for s in r]) for c in range(3)],-1)
    o=o*(1-m)+np.array([243,241,236],np.float32)*m
    Image.fromarray(o.clip(0,255).astype(np.uint8)).save(f'visor/img/{n}-color.jpg',quality=84,optimize=True); print(n,round(float(m.mean()),4))
