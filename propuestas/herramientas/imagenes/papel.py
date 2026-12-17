import numpy as np, sys; from PIL import Image, ImageFilter
which=sys.argv[1:];f=np.float32;K=330/700
def hx(c):return np.array([int(c[i:i+2],16) for i in(1,3,5)],f)
def ruido0(x,y,seed,o):
    s=0;a=1.;n=0
    for k in range(o):
        g=np.random.default_rng(seed+k).random((64,64)).astype(f)*2-1;u=x*2**k+k*7.3;v=y*2**k+k*3.1;i=np.floor(u).astype(np.int16);j=np.floor(v).astype(np.int16);p=u-i;q=v-j;p=p*p*p*(p*(p*6-15)+10);q=q*q*q*(q*(q*6-15)+10)
        G=lambda a_,b_:g[a_%64,b_%64]; s=s+a*((G(i,j)*(1-p)+G(i+1,j)*p)*(1-q)+(G(i,j+1)*(1-p)+G(i+1,j+1)*p)*q);n+=a;a*=.42
    return (s/n).astype(f)
def ruido(x,y,seed,o=3):
    H,W=x.shape;return np.asarray(Image.fromarray(ruido0(x[::4,::4],y[::4,::4],seed,o)).resize((W,H),Image.BICUBIC))
def capas(F,thr,cols,fondo,esc,nom,ss=1,q=85):
    Ht,W=F.shape;o=[np.full((Ht,W),v,f) for v in hx(fondo)];rng=np.random.default_rng(5)
    gr=np.asarray(Image.fromarray((rng.random((Ht//2,W//2),dtype=f)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7)).resize((W,Ht)))
    for t,c in zip(thr,cols):
        M=np.clip((F-t)*esc+.5,0,1); L=Image.fromarray((M*255).astype(np.uint8)); k=W/2400
        for b,dx,dy,al in((34,20,30,.42),(9,7,10,.34),(2,2,3,.22)):
            S=np.roll(np.asarray(L.filter(ImageFilter.GaussianBlur(b*k))),(int(dy*k),int(dx*k)),(0,1))
            for i,t_ in enumerate((.42,.22,.18)): o[i]*=1-S.astype(f)*(al/255*(1-t_))
        rim=np.clip(M-np.roll(M,(2,2),(0,1)),0,1)*22; C=hx(c)
        for i in range(3): o[i]*=1-M; o[i]+=(C[i]*(1+(gr.astype(f)/255-.5)*.045)+rim)*M
    im=Image.merge('RGB',[Image.fromarray(v.clip(0,255).astype(np.uint8)) for v in o]); im=im.crop((44,60,W,Ht)); im.save(f'img/{nom}.jpg',quality=q,optimize=True); print(nom,im.size)
def malla(W,H,ancho): # coords en unidades, centro 0
    x=((np.arange(W)+.5-W/2)/W*ancho).astype(f);y=((np.arange(H)+.5-H/2)/W*ancho).astype(f);return np.meshgrid(x,y)
def sdA(x,y,h): # distancia a la A: apex arriba en y=-h/2
    Y=y+h/2; ax=np.abs(x); w=55/700*h; d=np.abs(ax-(Y*K-w/2))*.904-w/2*.904
    # fuera de los extremos
    d=np.maximum(d,np.maximum(Y-h,-(Y)*.43)); 
    # distancia redondeada para las capas exteriores
    px,py=K*h-w/2,h; qx=ax;qy=Y; t=np.clip((qx*px+qy*py)/(px*px+py*py),0,1); r=np.hypot(qx-px*t,qy-py*t)-w*.45
    return d,r
HU=['#E0432B','#FF6A4D','#FF8F70','#FFB497','#FBD3C0','#F6E6DB','#F3F1EC']
if 'capas' in which:
    W,H=2080,1312;x,y=malla(W,H,10.);xc=x-2.15;yc=y-.02;d,r=sdA(xc,yc,4.3);n=ruido(x*.42+9,y*.42+4,3)
    F=np.where(d<.012,d,np.maximum(r,.02)); F=np.where(F>.05,F+n*np.clip((F-.16)*1.5,0,1.3)*1.0-.05*np.clip(F-.2,0,1),F); F=np.where((d>.012)&(F<.05),.05,F)-.10*np.exp(-((x-2.73)**2+(y+1.85)**2)/.10)*(r>.2)
    F=F+np.clip(-x-.9,0,6)*.55*np.clip((F-.3)*2,0,1)
    capas(F,[0,.17,.38,.64,.96,1.36],['#FF8F70','#FFA98B','#FFC2A8','#FBD9CA','#F6E8DF','#F3F1EC'],'#E8492F',W/10*.9,'capas',1,84)
if 'lote' in which:
    W,H=1600,1200;x,y=malla(W,H,10.)
    P=np.array([(-3.9,-2.6),(1.2,-3.1),(1.7,-1.4),(4.1,-1.0),(3.5,2.7),(-.4,3.0),(-.9,1.9),(-3.5,2.2)],f);D=np.full(x.shape,1e9,f);sg=np.zeros(x.shape,bool)
    for i in range(len(P)):
        a=P[i];b=P[(i+1)%len(P)];e=b-a;t=np.clip(((x-a[0])*e[0]+(y-a[1])*e[1])/(e@e),0,1);D=np.minimum(D,np.hypot(x-a[0]-e[0]*t,y-a[1]-e[1]*t));c=((a[1]>y)!=(b[1]>y));xx=(b[0]-a[0])*(y-a[1])/(b[1]-a[1]+1e-9)+a[0];sg^=c&(x<xx)
    F=np.where(sg,-D,D)+ruido(x*.5,y*.5,8)*.05
    th=[-2.3+.32*i for i in range(8)]; capas(F,th,['#5E1C10','#A82C17','#E0432B','#FF6A4D','#FF8F70','#FFB497','#FFC9B2','#FBD9CA'],'#111113',W/10*.9,'lote')
if 'causas' in which:
    W,H=1840,1150;x,y=malla(W,H,12.);P=.86;Q=.95;u=(x+P/2)%P-P/2;v=(y+Q/2)%Q-Q/2;d,r=sdA(u,v,.58);r=r+ruido(x*1.6,y*1.6,4)*.02
    capas(np.where(r<.03,d,r),[0,.062],['#FFB497','#F6E8DF'],'#F0543A',W/12*.9,'causas')
if 'etapas' in which:
    W,H=1400,1000;x,y=malla(W,H,6.)
    n=ruido(x*.62+2,y*.62+1,21,2)+.10*ruido(x*1.5,y*1.5,31,1); capas(n,[-.38,-.2,-.03,.14,.32],['#FF8F70','#FFB497','#FBD3C0','#F6E6DB','#F3F1EC'],'#E0432B',150,'etapa1')
    g=np.clip((x+3)/6,0,1);n2=(1-g)*ruido(x*.8+5,y*.9+3,41)*1.5+np.sin(y*3.2+(1-g)*ruido(x*.6,y*.6,51)*3)*(.35+.65*g); capas(n2*.6,[-.45,-.25,-.02,.2,.42],['#A82C17','#E0432B','#FF6A4D','#FF8F70','#FFB497'],'#5E1C10',130,'etapa2')
    Y=y-np.abs(x)*700/330*.5; capas(-Y+ruido(x*.5,y*.5,61)*.04,[-1.35,-.6,.15,.9,1.65,2.4,3.15],['#A82C17','#C23520','#E0432B','#FF6A4D','#FF8F70','#FFB497','#F3F1EC'],'#5E1C10',220,'etapa3')
