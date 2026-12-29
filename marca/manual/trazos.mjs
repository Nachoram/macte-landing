// Figuras a trazo continuo de la landing Trazo (seleccion/src/s9.mjs y s36.mjs), con sus curvas. Cada punto es [x, y] (curva) o [x, y, 1] (esquina).
export const FIG={
 // el enredo: una madeja suelta, con su cabo arriba y la salida abajo (480 × 480)
 enr(){
  // vueltas de tamaño, centro y giro distintos, como una madeja hecha a pulso
  const q=[],T=Math.PI*2,n=210;
  for(let k=0;k<=n;k++){
   const t=k/10*T,a=t+.7*Math.sin(t*.31);
   const g=.5+.5*Math.sin(t*.173+.8)*Math.sin(t*.061+2.2),rx=62+118*g+10*Math.sin(t*.9),ry=52+104*(1-.55*g)*(.75+.25*Math.sin(t*.41+1))+8*Math.sin(t*1.3);
   const ro=t*.083+.9*Math.sin(t*.047),cx=236+58*Math.sin(t*.127+.4)+20*Math.sin(t*.53),cy=236+50*Math.sin(t*.097+2.6)+16*Math.cos(t*.47);
   const ex=rx*Math.cos(a),ey=ry*Math.sin(a);
   q.push([244+(cx+ex*Math.cos(ro)-ey*Math.sin(ro)-236)*.92,232+(cy+ex*Math.sin(ro)+ey*Math.cos(ro)-236)*.92]);
  }
  // entra por el punto más alto de la primera vuelta y sale por el más bajo de la última: sin cuerdas que crucen la madeja
  let i0=0,i1=q.length-1;for(let k=0;k<10;k++)if(q[k][1]-q[k][0]*.4<q[i0][1]-q[i0][0]*.4)i0=k;for(let k=q.length-51;k<q.length;k++)if(q[k][1]>q[i1][1])i1=k;
  const b=q.slice(i0,i1+1),f=b[b.length-1],s=b[0];
  return [[470,10],[452,24],[s[0]+(470-s[0])*.45,s[1]-16]].concat(b,[[f[0]+4,f[1]+(480-f[1])*.5],[f[0]+2,480]]);
 },
 // la pila de papeles, en perspectiva caballera: la hoja de arriba con renglones y los cantos de las de abajo (440 × 320)
 pila(){
  const w=250,d=150,N=11,J=[[0,0,.03],[6,-4,.03],[-8,3,-.02],[18,6,.07],[-4,-6,-.04],[12,4,.02],[-10,0,.05],[-16,4,-.06],[-6,-2,.01],[8,3,-.04],[-2,5,.03],[6,-3,0]];
  const P=(u,v,i)=>{const j=J[i],c=Math.cos(j[2]),s=Math.sin(j[2]),x=u-w/2,y=v-d/2,U=x*c-y*s+w/2+j[0],V=x*s+y*c+d/2+j[1];return [64+U+.6*V,166-.36*V+11*i,1]};
  const p=[P(w,d,0),P(0,d,0)];
  [[34,196],[62,214],[90,178],[118,112]].forEach(([v,l])=>p.push(P(0,d-v,0),P(l,d-v,0),P(0,d-v,0)));
  p.push(P(0,0,0),P(w,0,0),P(w,d,0));
  for(let i=1;i<=N;i++)p.push(...(i%2?[P(w,d,i),P(w,0,i),P(0,0,i)]:[P(0,0,i),P(w,0,i),P(w,d,i)]));
  // la última hoja termina en su esquina delantera derecha, para salir hacia abajo
  if(N%2)p.push(P(w,0,N),P(w,d,N),P(w,0,N));else p.push(P(w,0,N));
  return p;
 },
 // ordena: la misma pila, ahora en orden. La línea se pliega en paralelas, como el canto de un archivo (360 × 220, suelo en 200)
 ord(){
  const w=196,N=12,e=6,x0=46,b=200,P=(u,v,i)=>[x0+u+.6*v,b-e*(N-i)-.36*v,1],d=120,p=[[0,b,1]];
  for(let i=N;i>=0;i--)p.push(...((N-i)%2?[P(w,0,i),P(0,0,i)]:[P(0,0,i),P(w,0,i)]));
  p.push(P(w,d,0),P(0,d,0),P(0,0,0),P(w,0,0),P(w,d,0));
  for(let i=1;i<=N;i++)p.push(...(i%2?[P(w,d,i),P(w,0,i)]:[P(w,0,i),P(w,d,i)]));
  if(N%2===0)p.push(P(w,0,N));
  p.push([360,b,1]);
  return p;
 },
 // automatiza: un mismo bucle que se repite (360 × 220)
 aut(){
  const b=200,p=[[0,b],[16,b]],n=5,x0=32,r=58/(2*Math.PI),d=r*2.5,H=118;
  for(let k=0;k<=n*24;k++){const u=k/24*Math.PI*2;p.push([x0+r*u+d*Math.sin(u),b-H*(1-Math.cos(u))/2])}
  p.push([344,b],[360,b]);
  return p;
 },
 // crece: un perfil que sube (360 × 220)
 cre(){
  const b=200;
  return [[0,b],[24,b],[64,168],[90,176],[132,126],[160,134],[210,80],[240,88],[302,30],[330,14]];
 },
 // litigación masiva: muchas hojas iguales, una tras otra (560 × 200, suelo en 190)
 hoj(){
  const b=190,n=8,w=48,h=68,g=16,x0=32,f=13,p=[[0,b,1]];
  for(let i=0;i<n;i++){const x=x0+i*(w+g),t=b-h;
   p.push([x,b,1],[x,t,1],[x+w-f,t,1],[x+w,t+f,1],[x+w-f,t+f,1],[x+w-f,t,1],[x+w-f,t+f,1],[x+w,t+f,1],[x+w,b,1])}
  p.push([560,b,1]);
  return p;
 },
 // estudios de títulos: una propiedad y su carpeta (560 × 200, suelo en 190)
 cas(){
  const b=190,y=(x,a,c)=>a[1]+(c[1]-a[1])*(x-a[0])/(c[0]-a[0]),L=[58,120],T=[142,42],R=[226,120];
  return [[0,b,1],[70,b,1],[70,y(70,L,T),1],L.concat(1),T.concat(1),[178,y(178,T,R),1],[178,56,1],[194,56,1],[194,y(194,T,R),1],R.concat(1),[214,y(214,T,R),1],[214,b,1],
   [158,b,1],[158,146,1],[130,146,1],[130,b,1],[214,b,1],
   [300,b,1],[300,70,1],[346,70,1],[356,84,1],[470,84,1],[470,104,1],[300,116,1],[470,104,1],[470,b,1],[560,b,1]];
 },
 // la firma del abogado, con su rúbrica (480 × 200)
 fir(){
  return [[0,152],[28,146],[54,124],[72,88],[86,46],[94,22],[100,40],[92,90],[82,136],[86,156],[102,140],[122,106],[136,96],[140,112],[130,140],[142,148],[164,118],[180,104],[186,118],[176,144],[190,148],[214,120],[236,104],[242,118],[232,144],[250,144],[284,106],[312,80],[328,72],[326,94],[306,140],[300,162],[312,150],[340,124],[372,112],[404,116],
   [420,128],[412,150],[372,164],[290,172],[180,174],[112,170],[96,163],[114,158],[220,158],[360,152],[480,144]];
 },
 // el contorno exacto de la A (APATH, 660 × 700), del vértice al vértice
 a(){return [[330,0,1],[660,700,1],[605,700,1],[330,116.7,1],[55,700,1],[0,700,1],[330,0,1]]}
};
// uniones más suaves de la versión en bermellón (s36.mjs)
const enr0=FIG.enr,cre0=FIG.cre;FIG.fir0=FIG.fir;
FIG.enr=()=>{const p=enr0(),n=p.length-2,f=p[n-1];return p.slice(0,n).concat([[f[0]-40,f[1]+36],[f[0]-46,480]])};
FIG.cre=()=>[[0,200],[16,200],[30,196],[46,185]].concat(cre0().slice(2,-2),[[277,50],[308,24],[330,14]]);
FIG.fir=()=>[[0,98],[4,128],[18,147],[40,135],[58,111]].concat(FIG.fir0().slice(3));
export const MED={enr:[480,480],pila:[440,320],ord:[360,220],aut:[360,220],cre:[360,220],hoj:[560,200],cas:[560,200],fir:[480,200],a:[660,700]};
export const GEO={
 cub(a,b){return [a[0],a[1],a[0]+(b[0]-a[0])/3,a[1]+(b[1]-a[1])/3,a[0]+(b[0]-a[0])*2/3,a[1]+(b[1]-a[1])*2/3,b[0],b[1]]},
 cr(p){
  const s=[];
  for(let i=0;i<p.length-1;i++){
   const a=p[i],b=p[i+1],z=p[i-1]||a,d=p[i+2]||b;
   if(a[2]&&b[2]){s.push(this.cub(a,b));continue}
   const ta=a[2]?[(b[0]-a[0])*.5,(b[1]-a[1])*.5]:[(b[0]-z[0])*.5,(b[1]-z[1])*.5],tb=b[2]?[(b[0]-a[0])*.5,(b[1]-a[1])*.5]:[(d[0]-a[0])*.5,(d[1]-a[1])*.5];
   s.push([a[0],a[1],a[0]+ta[0]/3,a[1]+ta[1]/3,b[0]-tb[0]/3,b[1]-tb[1]/3,b[0],b[1]]);
  }
  return s;
 },
 orto(q,r){
  const p=q.filter((v,i)=>!i||Math.hypot(v[0]-q[i-1][0],v[1]-q[i-1][1])>.01),s=[];let c=p[0];
  for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],n=p[i+1];
   if(!n){if(Math.hypot(b[0]-c[0],b[1]-c[1])>.01)s.push(this.cub(c,b));break}
   const l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(n[0]-b[0],n[1]-b[1]),u=[(b[0]-a[0])/l1,(b[1]-a[1])/l1],v=[(n[0]-b[0])/l2,(n[1]-b[1])/l2],k=Math.min(r,l1/2,l2/2);
   const A=[b[0]-u[0]*k,b[1]-u[1]*k],B=[b[0]+v[0]*k,b[1]+v[1]*k];
   if(Math.hypot(A[0]-c[0],A[1]-c[1])>.01)s.push(this.cub(c,A));
   s.push([A[0],A[1],A[0]+u[0]*k*.552,A[1]+u[1]*k*.552,B[0]-v[0]*k*.552,B[1]-v[1]*k*.552,B[0],B[1]]);c=B;
  }
  return s;
 },
 // la línea que se calma: de derecha a izquierda, la onda se apaga hasta quedar recta
 calma(x0,x1,y,A0){
  const p=[],D=x0-x1;let ph=0;
  for(let s=0;s<=D;s+=8){const a=A0*Math.exp(-s/Math.min(150,D*.12)),wl=56+s*.45;p.push([x0-s,y-a*Math.sin(ph)]);ph+=8/wl*Math.PI*2;if(a<.25){p.push([x1,y]);break}}
  return p;
 },
 largo(s){
  let L=0,y0=s.length?s[0][1]:0,y1=y0;
  for(const g of s){let px=g[0],py=g[1];for(let j=1;j<=10;j++){const t=j/10,u=1-t,x=u*u*u*g[0]+3*u*u*t*g[2]+3*u*t*t*g[4]+t*t*t*g[6],y=u*u*u*g[1]+3*u*u*t*g[3]+3*u*t*t*g[5]+t*t*t*g[7];L+=Math.hypot(x-px,y-py);px=x;py=y}y1=g[7]}
  return {L,y0,y1};
 }
};
const f=n=>+n.toFixed(1);
// path de una figura, llevada a (x, y) con escala k
export const d=(pts,x=0,y=0,k=1)=>GEO.cr(pts.map(p=>[x+p[0]*k,y+p[1]*k,p[2]])).map((s,i)=>(i?'':`M${f(s[0])} ${f(s[1])}`)+`C${s.slice(2).map(f).join(' ')}`).join('');
export const fig=(n,x,y,k)=>d(FIG[n](),x,y,k);
