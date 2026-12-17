import numpy as np, sys, time
from PIL import Image, ImageDraw, ImageFilter
OUT=sys.argv[1]; which=sys.argv[2:]
HUESO=np.array([243,241,236.]); NEGRO=np.array([17,17,19.]); BERM=np.array([224,67,43.])
def grad_noise(x,y,seed):
    xi=np.floor(x).astype(np.int32); yi=np.floor(y).astype(np.int32); xf=(x-xi).astype(np.float32); yf=(y-yi).astype(np.float32)
    rng=np.random.default_rng(seed); P=512
    ang=rng.random((P,P))*2*np.pi; gx=np.cos(ang).astype(np.float32); gy=np.sin(ang).astype(np.float32)
    u=xf*xf*xf*(xf*(xf*6-15)+10); v=yf*yf*yf*(yf*(yf*6-15)+10)
    def g(ix,iy,dx,dy): a=ix%P;b=iy%P; return gx[a,b]*dx+gy[a,b]*dy
    a=g(xi,yi,xf,yf); b=g(xi+1,yi,xf-1,yf); c=g(xi,yi+1,xf,yf-1); d=g(xi+1,yi+1,xf-1,yf-1)
    return (a+u*(b-a)+v*(c-a)+u*v*(a-b-c+d))*1.5
def ridged(x,y,seed,octv=9,lac=2.03,gain=.5):
    amp=1.;s=0.;w=np.ones_like(x);f=1.;n=0.
    for o in range(octv):
        r=1-np.abs(grad_noise(x*f+o*17.3,y*f-o*9.1,seed+o)); r=r*r
        r=r*w; w=np.clip(r*1.9,0,1); s=s+r*amp; n+=amp; amp*=gain; f*=lac
    return s/n
def fbm(x,y,seed,octv=6,gain=.5):
    s=0;a=1.;f=1.;n=0
    for o in range(octv): s=s+a*grad_noise(x*f+o*5.2,y*f+o*3.7,seed+o); n+=a; a*=gain; f*=2.01
    return s/n
import os; N=int(os.environ.get("NG","1792")); EXT=12.0
def grid():
    t=(np.arange(N,dtype=np.float32)+.5)/N*EXT
    return np.meshgrid(t-EXT/2,t,indexing='ij')   # X lateral, Z profundidad
def erode(H,it=40,t=.0035):
    for _ in range(it):
        for ax,sh in((0,1),(0,-1),(1,1),(1,-1)):
            d=H-np.roll(H,sh,ax); m=np.clip(d-t,0,None)*.22; H=H-m; H=H+np.roll(m,-sh,ax)
    return H
def samp(A,x,z):
    u=np.clip((x+EXT/2)/EXT*N-.5,0,N-2.001); v=np.clip(z/EXT*N-.5,0,N-2.001)
    i=u.astype(np.int32); j=v.astype(np.int32); a=(u-i).astype(np.float32); b=(v-j).astype(np.float32)
    return (A[i,j]*(1-a)+A[i+1,j]*a)*(1-b)+(A[i,j+1]*(1-a)+A[i+1,j+1]*a)*b
def shadows(H,az,alt,steps=220):
    """sombra proyectada: recorre hacia la luz"""
    dx,dz=np.cos(az),np.sin(az); cell=EXT/N; sh=np.zeros_like(H); st=4
    best=np.full_like(H,-9)
    for k in range(1,steps):
        sx=int(round(dx*k*st)); sz=int(round(dz*k*st))
        best=np.maximum(best,np.roll(np.roll(H,-sx,0),-sz,1)-k*st*cell*np.tan(alt))
    return np.clip(1-(best-H)/.03,0,1)
def render(H,W,Ht,cam,fov,horizon,fogk,fogcol_top,fogcol_bot,light=(-.9,.35),alt=.42,lowfog=(.0,6.,.0),tone=(.03,.60),A=None,far=11.6,near=.25,D=1500,sky=None,seed=3,contrast=1.15):
    cell=EXT/N
    gxm=(np.roll(H,-1,0)-np.roll(H,1,0))/(2*cell); gzm=(np.roll(H,-1,1)-np.roll(H,1,1))/(2*cell)
    az=np.arctan2(light[1],light[0]); L=np.array([np.cos(az)*np.cos(alt),np.sin(alt),np.sin(az)*np.cos(alt)])
    nl=np.sqrt(gxm**2+gzm**2+1); dif=np.clip((-gxm*L[0]+L[1]-gzm*L[2])/nl,0,1)
    S=shadows(H,az,alt); lit=dif*(.25+.75*S)+.10*(1/nl)
    sc=W/(2*np.tan(fov/2)); cx,cy,cz=cam
    z=(near*(far/near)**(np.linspace(0,1,D))).astype(np.float32); allc=(((np.arange(W)+.5)-W/2)/sc).astype(np.float32)
    lit=lit.astype(np.float32); del S,dif,gxm,gzm,nl; rows=np.arange(Ht); O=np.empty((Ht,W,3),np.float32); DI=np.empty((Ht,W),np.float32)
    skyc0=None if sky is None else sky(Ht,W,rows)
    for c0 in range(0,W,240):
        cols=allc[c0:c0+240]; w_=len(cols); zz=z[:,None]; xs=cx+cols[None,:]*zz; h=samp(H,xs,np.broadcast_to(cz+zz,xs.shape))
        M=np.minimum.accumulate((horizon*Ht-(h-cy)/zz*sc).astype(np.float32),axis=0)
        idx=np.empty((Ht,w_),np.int32)
        for c in range(w_): idx[:,c]=np.searchsorted(-M[:,c],-(rows+.5))
        hit=idx<D; dist=z[np.clip(idx,0,D-1)]; xx=cx+cols[None,:]*dist; zzp=cz+dist; hh=samp(H,xx,zzp)
        tn=(tone[0]+(tone[1]-tone[0])*np.clip(samp(lit,xx,zzp),0,1)**contrast).astype(np.float32)
        f=1-np.exp(-(dist*fogk[0])**fogk[1]); lf,lk,lam=lowfog
        if lam>0:
            wisp=fbm(xx*1.3+4,zzp*1.1+hh*2,seed+50,4)*.5+.5
            g=np.clip((lf-hh+(wisp-.5)*.22)*lk,0,1)*np.clip(dist/2.2,0,1)*lam; f=1-(1-f)*(1-g)
        k=np.clip((rows/Ht)/horizon/1.15 if horizon>0 else rows/Ht,0,1)[:,None,None]; fog=(fogcol_top*(1-k)+fogcol_bot*k).astype(np.float32)
        img=(NEGRO+(HUESO-NEGRO)*tn[...,None])*(1-f[...,None])+fog*f[...,None]
        O[:,c0:c0+240]=np.where(hit[...,None],img,fog if skyc0 is None else skyc0[:,c0:c0+240]); DI[:,c0:c0+240]=np.where(hit,dist,99)
    img=O; dist=DI; hit=DI<99
    if A:  # (xcentro, profundidad, alto en px, fila base px)
        ax,ad,hp,by=A; ss=4; s=hp/700.; w=int(660*s)+4; m=Image.new('L',(w*ss,(int(hp)+2)*ss),0)
        P=[(0,700),(330,0),(660,700),(605,700),(330,116.7),(55,700)]
        ImageDraw.Draw(m).polygon([(p[0]*s*ss,p[1]*s*ss) for p in P],fill=255); m=np.asarray(m.resize((w,int(hp)+2),Image.LANCZOS),np.float32)/255
        x0=int(ax-w/2); y0=int(by-hp); sub=img[y0:y0+m.shape[0],x0:x0+w]; d=np.where(hit,dist,99)[y0:y0+m.shape[0],x0:x0+w]
        mm=m*(d>ad); img=img.copy(); img[y0:y0+m.shape[0],x0:x0+w]=sub*(1-mm[...,None])+BERM*mm[...,None]
    return img,dist,None
def save(img,name,size,q=84,grain=2.2,seed=1):
    g=np.random.default_rng(seed).normal(0,grain,img.shape[:2])[...,None]
    im=Image.fromarray(np.clip(img+g,0,255).astype(np.uint8)); im=im.resize(size,Image.LANCZOS) if im.size!=size else im
    im.save(f'{OUT}/{name}.jpg',quality=q,optimize=True,progressive=True); print(name,im.size)
def andes():
    X,Z=grid(); wx=fbm(X*.5,Z*.5,90,4)*.55; wz=fbm(X*.5+9,Z*.5+3,95,4)*.55
    R=ridged((X+wx)*.42+3.1,(Z+wz)*.42+1.7,21,10)
    env=np.clip((Z-1.2)/5.5,0,1)**1.1
    peak=np.exp(-(((X-1.15)/1.5)**2+((Z-8.2)/1.5)**2))*.75
    R=R**1.18
    H=R*(.34+1.55*env)+peak*(.35+.9*R)+.035*fbm(X*3,Z*3,7,4)
    return erode(H.astype(np.float32),14,.0042)
t0=time.time()
if __name__=='__main__':
    np.seterr(all='ignore')
    if 'prueba' in which or 'hero' in which:
        H=andes(); np.save(f'{OUT}/H.npy',H); print('H',H.min(),H.max(),time.time()-t0)
        q=2 if 'prueba' in which else 1
        W,Ht=(1440,950) if q==2 else (2400,1583)
        img,d,h=render(H,W,Ht,(0,1.18,0.0),.98,.50,(.165,1.9),np.array([243,241,236.]),np.array([226,222,214.]),lowfog=(.80,1.9,.86),tone=(.0,.66),contrast=1.3,alt=.36,D=1500 if q==2 else 2400,
                     A=(W*.70,5.2,int(330*W/1440),Ht*.655))
        # fundido a negro en el pie
        y=np.linspace(0,1,Ht)[:,None,None]; k=np.clip((y-.74)/.25,0,1); k=k*k*(3-2*k); img=img*(1-k)+NEGRO*k
        save(img,'hero' if q==1 else 'hero_prueba',(2400,1583) if q==1 else (W,Ht),82); print(time.time()-t0)
    BCL=np.array([255,106,77.])
    if any(k in which for k in('mapa','lineas','cumbre','noche')):
        H=np.load(f'{OUT}/H.npy')
    if 'noche' in which:
        BERM=BCL; W,Ht=2400,1300
        def cielo(Ht,W,rows):
            t=np.clip(rows/Ht/.56,0,1)[:,None,None]**2.2; return np.broadcast_to(NEGRO+(np.array([78,75,72.])-NEGRO)*t,(Ht,W,3))
        img,d,h=render(H,W,Ht,(-1.1,1.30,.6),.95,.52,(.17,1.8),np.array([40,39,39.]),np.array([74,71,68.]),lowfog=(.80,1.9,.8),tone=(-.02,.22),contrast=1.3,alt=.30,light=(.9,.5),D=1900,sky=cielo,
                       A=(W*.5,4.4,430,Ht*.64))
        y=np.linspace(0,1,Ht)[:,None,None]; k=np.clip((y-.66)/.32,0,1); k=k*k*(3-2*k); img=img*(1-k)+NEGRO*k
        save(img,'noche',(2400,1300),80,1.8)
    if 'cumbre' in which:
        W,Ht=1600,1300
        img,d,h=render(H,W,Ht,(.9,1.75,3.6),.72,.36,(.12,1.6),np.array([243,241,236.]),np.array([234,231,224.]),lowfog=(1.28,2.6,1.0),tone=(.0,.62),contrast=1.3,alt=.4,D=1500)
        save(img,'cumbre',(1400,1138),82)
    if 'mapa' in which:
        n=1500; i0=N//2-150; a=H[i0-520:i0+520, 560:1600]; im=Image.fromarray(a.astype(np.float32)).resize((2800,2800),Image.BICUBIC).filter(ImageFilter.GaussianBlur(5)) if False else Image.fromarray(a.astype(np.float32)).resize((2000,2000),Image.BICUBIC)
        B=np.asarray(im,np.float32); k=np.hanning(31).astype(np.float32); k/=k.sum()
        B=np.apply_along_axis(lambda v:np.convolve(v,k,'same'),0,B); B=np.apply_along_axis(lambda v:np.convolve(v,k,'same'),1,B)
        B=B.astype(np.float32); gx,gy=np.gradient(B); g=np.hypot(gx,gy)+1e-7
        def curvas(n,w): f=(B*n)%1; dd=np.minimum(f,1-f)/(g*n); return np.clip(w-dd+.5,0,1)
        c=np.maximum(curvas(34,.45)*.42,curvas(34/5,1.15)*.95)[60:-60,60:-60]
        c=c.astype(np.float32)[100:1630,0:1882]; img=(HUESO.astype(np.float32)*(1-c[...,None])+NEGRO.astype(np.float32)*c[...,None])
        save(img,'mapa',(1400,1138),84,1.2)
    if 'lineas' in which:
        W,Ht=2800,2276; im=Image.new('RGB',(W,Ht),(17,17,19)); dr=ImageDraw.Draw(im); L=46
        for r in range(L):
            z0=5.2+ (L-r)/L*5.0; xs=np.linspace(-2.3,2.9,900).astype(np.float32); h=samp(H,xs,np.full_like(xs,z0)); h=np.convolve(np.pad(h,6,'edge'),np.hanning(13)/np.hanning(13).sum(),'valid')
            y=Ht*.20+r/L*Ht*.78 - (h-.35)*Ht*.20*(0.75+.5*r/L); X=np.linspace(-20,W+20,900); pts=list(zip(X,y))
            dr.polygon(pts+[(W+20,Ht+50),(-20,Ht+50)],fill=(17,17,19)); t=.35+.65*(r/L); col=tuple(int(17+(v-17)*t) for v in(243,241,236)); dr.line(pts,fill=col,width=4,joint='curve')
        im.resize((1400,1138),Image.LANCZOS).save(f'{OUT}/lineas.jpg',quality=84,optimize=True); print('lineas')
    if 'dunas' in which:
        X,Z=grid(); w=fbm(X*.35,Z*.35,5,5)*1.5; w2=fbm(X*1.2+3,Z*1.2,9,4)*.22
        ph=(Z*1.55+X*.42+w+w2)*2.1; f=ph%1; r=np.where(f<.68,(f/.68)**1.25,1-((f-.68)/.32)**.85)
        Hd=(r*.15*(.65+.7*(fbm(X*.5+8,Z*.5,33,3)*.5+.5))+fbm(X*.25,Z*.25,44,3)*.25+.2).astype(np.float32)
        Hd=erode(Hd,3,.004); W,Ht=2100,1500
        img,d,h=render(Hd,W,Ht,(0,1.75,0.0),.74,-.10,(.085,2.0),np.array([150,147,143.]),np.array([120,117,113.]),lowfog=(0,1,0),tone=(-.05,.74),contrast=1.25,alt=.30,light=(-.75,-.6),D=2200)
        save(img,'dunas',(1800,1286),82,2)
    if 'estratos' in which:
        W,Ht=2400,1700; x=np.linspace(0,6,W,dtype=np.float32); y=np.linspace(0,4.25,Ht,dtype=np.float32); X,Y=np.meshgrid(x,y)
        fal=np.clip((X-(3.9+ (Y-2)*.4714))*60,0,1); off=fal*.34
        d=Y+off+ .34*np.sin(X*.75+.6)+fbm(X*.55,Y*.22,12,4)*.55+fbm(X*3,Y*1.2,15,4)*.05
        rng=np.random.default_rng(11); e=np.concatenate([[-3],-2.8+np.cumsum(rng.gamma(1.6,.062,120))]); ix=np.clip(np.searchsorted(e,d.ravel()).reshape(d.shape),0,len(e)-1)
        base=np.clip(rng.beta(1.0,1.5,len(e)+1)*.80+.02,0,1); tono=base[ix]
        loc=(d-e[np.clip(ix-1,0,None)])/np.maximum(e[ix]-e[np.clip(ix-1,0,None)],1e-3)
        fib=fbm(X*1.2,d*26,61,3); gr=fbm(X*9,d*30,66,3)
        tono=tono*(.80+.32*np.clip(loc,0,1))+fib*.05+gr*.035
        ed=np.clip(1-np.abs((X-(3.9+(Y-2)*.4714))*60-.5)/1.2,0,1); tono=tono*(1-.8*ed)
        img=NEGRO+(HUESO-NEGRO)*np.clip(tono,0,1)[...,None]
        save(img,'estratos',(1800,1275),82,2)

    if 'pares' in which:
        X,Z=grid(); wx=X+fbm(X*.6,Z*.6,5,3)*.22; wz=Z+fbm(X*.6+7,Z*.6,8,3)*.22; c=.62; Hd=np.zeros_like(X)
        gi=np.floor(wz/(c*.86)).astype(np.int32); rng=np.random.default_rng(4); J=rng.random((64,64,3)).astype(np.float32)
        for dj in(-1,0,1):
            rj=gi+dj; off=(rj%2)*.5
            for di in(-1,0,1,2):
                ri=np.floor(wx/c-off).astype(np.int32)+di; j=J[ri%64,rj%64]; px=(ri+off+(j[...,0]-.5)*.16)*c; pz=(rj+.5+(j[...,1]-.5)*.16)*c*.86
                r=np.hypot(wx-px,wz-pz); hh=.60*(.86+.28*j[...,2]); Hd=np.maximum(Hd,hh-r*1.75)
        R=ridged(X*1.5+2,Z*1.5,31,7); Hd=(np.clip(Hd,0,None)+(R-.4)*.16*np.clip(Hd*4+.3,0,1)).astype(np.float32); Hd=erode(Hd,10,.006)
        W,Ht=1900,1360
        img,d,h=render(Hd,W,Ht,(0,1.95,-.2),.62,-.02,(.105,2.4),np.array([206,203,197.]),np.array([170,167,162.]),lowfog=(.16,4.2,.55),tone=(-.04,.74),contrast=1.2,alt=.5,light=(-.9,.1),D=1700)
        save(img,'pares',(1800,1288),82,2)
