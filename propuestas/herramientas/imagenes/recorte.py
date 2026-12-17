from PIL import Image
im=Image.open('img/causas.jpg');W,H=1840,1150;u=W/12;P,Q=.86,.95
x0=next(v for v in [(k-6.5)*P for k in range(14)] if (v+6)*u>=44); y0=next(v for v in [(k-4.5)*Q for k in range(14)] if v*u+H/2>=60)
l=int((x0+6)*u-44);t=int(y0*u+H/2-60);n=int((H-60-t)//(Q*u));im.crop((l,t,im.width,int(t+n*Q*u))).save('img/causas.jpg',quality=86,optimize=True);print(l,t,n,Image.open('img/causas.jpg').size)
