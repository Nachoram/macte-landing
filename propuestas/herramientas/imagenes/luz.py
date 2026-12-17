# Sala de hormigón con una ranura en forma de A: luz directa, rebote, haz en el aire y piso pulido.
import sys, numpy as np
from PIL import Image
which=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 2000; Ht=int(W*.625); f=np.float32
cfg={'amanecer':dict(alt=21,sk=.10),'noche':dict(alt=15,sk=-.16),'manana':dict(alt=30,sk=.36),'pasillo':dict(alt=26,sk=.5)}[which]
H=5.7; K=330/700; WW=55/700*H*1.12; T=.55; X=8.6; Y=10.5; CZ=-16.; CY=3.0; PAS=which=='pasillo'
if PAS: CZ=-6.2; CY=2.3; X=1e6; REP=6.6; PSI=np.radians(52); Y=40.
ta=np.tan(np.radians(cfg['alt'])); sk=cfg['sk']
def sd(x,y):  # distancia firmada a la A (positivo dentro)
    if PAS: x=(x+REP/2)%REP-REP/2
    ax=np.abs(x); c=(H-y)*K-WW/2; d=(WW/2-np.abs(ax-c))*.904
    return np.minimum(d,np.minimum(y+.02,(H-y)*.43))
def sol(x,y,z):  # luz directa en un punto de la sala (z<0)
    r=-z; return np.clip(sd(x-sk*r,y+ta*r)/(.018+.013*r)+.5,0,1)*(r>0)
rng=np.random.default_rng(4)
def ruido(u,v,seed,o=4):
    s=0;a=1.;n=0
    for k in range(o):
        g=np.random.default_rng(seed+k).random((128,128)).astype(f); fu=u*2**k;fv=v*2**k
        i=np.floor(fu).astype(int);j=np.floor(fv).astype(int);p=fu-i;q=fv-j;p=p*p*(3-2*p);q=q*q*(3-2*q)
        G=lambda a_,b_:g[a_%128,b_%128]
        s=s+a*((G(i,j)*(1-p)+G(i+1,j)*p)*(1-q)+(G(i,j+1)*(1-p)+G(i+1,j+1)*p)*q);n+=a;a*=.5
    return s/n
# emisores: puntos en la ranura y manchas de sol en el piso
ys=np.linspace(.15,H-.25,22); em=np.array([(s*((H-y)*K-WW/2)+o,y,-.02) for o in (REP*np.arange(-1,8) if PAS else [0]) for y in (ys[::4] if PAS else ys) for s in(-1,1)],f); kem=4 if PAS else 1
gx,gz=np.meshgrid(np.linspace(-6 if PAS else -X,46 if PAS else X,150 if PAS else 70),np.linspace(-16,-.2,90)); L=sol(gx,0*gx,gz); 
sel=np.argsort(-L.ravel())[:int((L>.3).sum())]; sel=sel[::max(1,len(sel)//(110 if PAS else 70))]; pi=np.stack([gx.ravel()[sel],0*sel+.02,gz.ravel()[sel]],1).astype(f); kp=float(L.sum())/max(1,len(sel))
def irr(P,N,E,En):
    o=0
    for e in E:
        d=e-P; r2=(d*d).sum(-1)+.25; r=np.sqrt(r2); o=o+np.clip((d*N).sum(-1)/r,0,1)*np.clip(-(d*En).sum(-1)/r,.0,1)/r2
    return o
fo=W/(2*np.tan(np.radians(31))); h_=np.float16; out=np.empty((Ht,W),h_); mk=np.zeros((Ht,W),h_); sun=np.zeros((Ht,W),h_); amb=np.empty((Ht,W),h_)
xs=((np.arange(W)+.5-W/2)/fo).astype(f); hor=.46 if PAS else .53
for y0 in range(0,Ht,20):
    r=np.arange(y0,min(Ht,y0+20)); dy=((hor*Ht-(r+.5))/fo).astype(f)[:,None]; dx=xs[None,:]; dx,dy=np.broadcast_arrays(dx,dy); dz=np.ones_like(dx)
    if PAS: dx,dz=(np.cos(PSI)*dx+np.sin(PSI)).astype(f),(np.cos(PSI)-np.sin(PSI)*dx).astype(f)
    t=np.where(dz>1e-3,-CZ/np.maximum(dz,1e-3),90).astype(f); t=np.minimum(t,90); id_=np.zeros(dx.shape,int)
    for k,(tt) in enumerate([np.where(dy<0,-CY/np.minimum(dy,-1e-6),1e9),np.where(dy>0,(Y-CY)/np.maximum(dy,1e-6),1e9),np.where(dx!=0,X/np.maximum(np.abs(dx),1e-6),1e9)]):
        m=tt<t; t=np.where(m,tt,t); id_=np.where(m,k+1,id_)
    P=np.stack([dx*t,CY+dy*t,CZ+dz*t],-1).astype(f); x,y,z=P[...,0],P[...,1],P[...,2]
    N=np.zeros_like(P); N[...,2]=np.where(id_==0,-1,0); N[...,1]=np.where(id_==1,1,np.where(id_==2,-1,0)); N[...,0]=np.where(id_==3,-np.sign(dx),0)
    E1=irr(P,N,em,np.array([0,0,-1],f)); E2=irr(P,N,pi,np.array([0,1,0],f))*kp
    a=(E1*.9*kem+E2*.055)*(np.exp(-t*.012) if PAS else 1)
    dir_=np.where(id_==1,sol(x,y,z),0)*np.exp(z*.055)
    # textura: tablero de hormigón
    u=np.where(id_==3,z,x); v=np.where((id_==1)|(id_==2),z,y); tx=.90+.2*ruido(u*1.3+40,v*1.3+40,7,5)
    ju=np.abs(((u/2.05)+.5)%1-.5)*2.05; jv=np.abs(((v/1.42)+.0)%1-.0); jv=np.minimum(jv,1-jv)*1.42
    ju=1.025-ju if False else np.minimum(((u+50*2.05)%2.05),2.05-((u+50*2.05)%2.05))
    px=.012+.0006*t; line=np.exp(-(ju/px)**2)+np.exp(-(jv/px)**2); tx=tx*(1-.16*np.clip(line,0,1)*(id_!=2))
    hu=np.abs(ju-.5); hv=np.abs(jv-.36); tx=tx*(1-.30*np.clip((.045-np.hypot(hu,hv))/.012,0,1)*(id_!=1))
    # reflejo en el piso
    tr=(-z)/np.maximum(dz,1e-6); rx=x+dx*tr; ry=-dy*tr; blur=.05+.16*ry; refl=np.where(id_==1,np.clip(sd(rx,ry)/blur+.5,0,1)*np.exp(-ry*.35),0)
    # haz volumétrico
    vol=0; n=64; jit=rng.random(dx.shape).astype(f)
    for k in range(n):
        s=(k+jit)/n*t; zz=CZ+s; vol=vol+sol(dx*s,CY+dy*s,zz)*np.exp(zz*.10)*t/n
    vis=np.where((id_==0)&(t<89),np.clip(sd(x,y)/.012+.5,0,1),0)
    tb=(-CZ+T)/np.maximum(dz,1e-3); xb=dx*tb; yb=CY+dy*tb; thru=np.clip(sd(xb,yb)/.012+.5,0,1)
    out[r]=(a*tx+dir_*1.15*tx+refl*.34+vol*.085)*(1-vis)
    amb[r]=a*tx*(1-vis); sun[r]=np.clip(dir_*tx+refl*.30+vol*.05,0,1.4)*(1-vis); mk[r]=vis*(.62+.38*thru)
def ramp(v,st):
    v=np.clip(v,0,1); o=np.empty(v.shape+(3,),f); p=[s[0] for s in st]
    for c in range(3): o[...,c]=np.interp(v,p,[int(s[1][1+2*c:3+2*c],16) for s in st])
    return o
p97=np.percentile(amb[::3,::3],97); fin=np.empty((Ht,W,3),np.uint8); Amb,Sun,Mk,Out=amb,sun,mk,out
for y0 in range(0,Ht,40):
    q=slice(y0,y0+40); amb,sun,mk,out=[A_[q].astype(f) for A_ in(Amb,Sun,Mk,Out)]; m=mk[...,None]
    if which=='manana':
        base=ramp(np.clip(amb/p97,0,1)**.5,[(0,'#C9BFAF'),(.45,'#E3DCCF'),(1,'#F7F4EE')]); s=np.clip(sun*.9,0,1)[...,None]
        img=base*(1-s)+np.array([232,78,52],f)*s; img=img*(1-m)+np.array([224,67,43],f)*m*(.9+.1*m); img=np.where(m>.98,np.array([224,67,43],f),img)
    elif which in('noche','pasillo'):
        img=ramp(1-np.exp(-out*1.05),[(0,'#0B0A0B'),(.12,'#160E0E'),(.35,'#4E1A12'),(.62,'#B23520'),(.85,'#F0583A'),(1,'#FF8A6C')]); k=np.clip(m*1.6,0,1); img=img*(1-k)+np.array([255,106,77],f)*k*np.clip(.55+.5*m,0,1)
    else:
        img=ramp(1-np.exp(-out*1.15),[(0,'#8E2413'),(.12,'#A92C18'),(.32,'#CC3A22'),(.55,'#E8512F'),(.78,'#FF8F66'),(1,'#FFD9C2')]); k=np.clip(m*1.6,0,1); img=img*(1-k)+np.array([250,246,239],f)*k*np.clip(.72+.3*m,0,1)
    fin[q]=np.clip(img+rng.normal(0,1.6,img.shape[:2]+(1,)),0,255)
Image.fromarray(fin).save(f'img/{which}.jpg',quality=86,optimize=True); print(which,fin.shape)
