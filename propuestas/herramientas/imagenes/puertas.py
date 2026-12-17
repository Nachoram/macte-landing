import numpy as np, sys; from PIL import Image
W=int(sys.argv[1]);Ht=int(W*.7)//40*40;f=np.float32;K=330/700;H=5.2;n=9;S=3.4;T=.62;CZ=-7.2;CY=1.75;hor=.60
fo=W/(2*np.tan(np.radians(33)));x=((np.arange(W)+.5-W/2)/fo).astype(f)[None,:];X0=x;res=[]
for y0 in range(0,Ht,40):
  y=((hor*Ht-(np.arange(y0,y0+40)+.5))/fo).astype(f)[:,None];x,y=np.broadcast_arrays(X0,y)
  v=np.full(x.shape,1.25,f);done=np.zeros(x.shape,bool);tf=np.where(y<0,-CY/np.minimum(y,-1e-6),1e9)
  ins=lambda X,Y:((H-Y)*K-np.abs(X))*.904
  end=n*S
  for k in range(n):
      z=k*S-CZ; q=k/(n-1); X=x*z;Y=CY+y*z; fl=(tf<z)&~done
      zz=tf+CZ; lit=1/(1+np.exp(-(H*K*.98-np.abs(x*tf))/(.10+.02*(end-zz).clip(0)))); vf=(.05+.95*lit)*(.16+1.0*np.exp(-(end-zz).clip(0)*.085)); st=.90+.10*np.clip(np.abs((zz%S)-.2)*4,0,1)
      v=np.where(fl,vf*st,v);done|=fl
      d=ins(X,Y); w=(d<0)&~done; base=.045+.36*q**1.5; glow=np.exp(d/.34)*(.16+.55*q)+np.exp(d/1.5)*(.05+.20*q)
      v=np.where(w,base+glow,v);done|=w
      z2=z+T;d2=ins(x*z2,CY+y*z2);j=(d2<0)&~done; v=np.where(j,.34+.78*q**.75+.10*np.clip(-d2/.2,0,1),v);done|=j
  v=np.where(done,v,1.3); rng=np.random.default_rng(y0); v=v*(1+rng.normal(0,.012,v.shape))
  st=[(0,'#0D0B0B'),(.10,'#2C100B'),(.24,'#7C2314'),(.42,'#C93A23'),(.56,'#E0432B'),(.74,'#FF7F5C'),(.92,'#FFCDB4'),(1.1,'#FBF3EA')]
  o=np.stack([np.interp(v,[a for a,_ in st],[int(c[1+2*i:3+2*i],16) for _,c in st]) for i in range(3)],-1)
  res.append(np.asarray(Image.fromarray(o.clip(0,255).astype(np.uint8)).resize((W//2,20),Image.BOX)))
Image.fromarray(np.concatenate(res)).save('img/puertas.jpg',quality=86,optimize=True)
