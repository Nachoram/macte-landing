// 13 · Umbral (3D). Las imágenes de Primera luz (propuestas/img/sala_noche, pasillo, puertas) hechas 3D en tiempo real.
// Una sala oscura y la A de pie, encendida, como un umbral. De este lado, papeles sueltos en penumbra; del otro, el trabajo
// apilado en orden bajo una luz de ventana. Al bajar, la cámara se acerca, gira en torno a la A y la cruza.
// Técnica: raymarching de SDF en un fragment shader con WebGL puro (sin Three.js, un triángulo a pantalla completa).
// La A es un SDF extruido fiel a APATH; la luz de la A se integra en forma analítica (dos fuentes lineales, una por trazo);
// suelo con reflejo difuso (trazado en cono), sombras blandas, oclusión ambiental y niebla leve.
// Ordena, automatiza y crece: la luz entra por la izquierda, por el centro (a través de la A) y por la derecha.
import {C,logo,A,APATH,flecha,navS,confS,botones,pieS,kitS,problema,solucion,casos,decide,contacto,kicker,lead,etapas,etapasLead} from './comun.mjs';

const TITULO='Del otro lado, el trabajo está en orden.';

// ---------- el trabajo en orden: pilas sueltas detrás de la A (x, z, giro, [alto, tipo 0 papel / 1 carpeta, giro, dx, dz]) ----------
const PIL=[
 [-1.75,-1.55,.22,[[.13,0,0,0,0],[.11,1,.04,.012,-.01],[.09,0,-.03,-.008,.006]]],
 [.95,-2.2,-.12,[[.18,0,0,0,0],[.12,0,.05,-.01,.012]]],
 [-.35,-3.35,.5,[[.16,0,0,0,0],[.1,1,-.04,.01,0],[.14,0,.02,-.006,.01],[.08,0,.06,.008,-.012]]],
 [2.35,-1.3,.78,[[.07,0,0,0,0]]],
 [2.55,-3.55,-.3,[[.15,0,0,0,0],[.13,0,.03,.01,.01],[.1,1,-.05,-.012,0]]],
 [-2.75,-3.05,.05,[[.2,0,0,0,0],[.09,0,-.04,.01,-.01]]],
 [.75,-4.75,.18,[[.12,1,0,0,0],[.16,0,.03,-.01,.008]]],
 [-1.45,-4.95,-.4,[[.1,0,0,0,0]]]];
const n4=v=>(+v).toFixed(4), v2=(a,b)=>`vec2(${n4(a)},${n4(b)})`, v3=(a,b,c)=>`vec3(${n4(a)},${n4(b)},${n4(c)})`;
let mS='', loc='', nb=0; const caja=[1e3,1e3,-1e3,-1e3,0];
PIL.forEach(([x,z,y,bs],k)=>{
 let base=0,R=0,cu='';
 bs.forEach(([h,kd,dy,ox,oz])=>{
  const c=Math.cos(y),s=Math.sin(y),cx=x+c*ox-s*oz,cz=z+s*ox+c*oz,yb=y+dy,cb=Math.cos(yb),sb=Math.sin(yb),hx=kd?.17:.16,hz=kd?.235:.22;
  R=Math.max(R,Math.hypot(cx-x,cz-z)+Math.hypot(hx,hz)+.01);
  const t=`q=p.xz-${v2(cx,cz)};q=vec2(${n4(cb)}*q.x+${n4(sb)}*q.y,${n4(-sb)}*q.x+${n4(cb)}*q.y);`;
  cu+=`${t}b=bxs(vec3(q.x,p.y-${n4(base+h/2)},q.y),${v3(hx,h/2,hz)});if(b<d){d=b;id=${nb}.;}\n`;
  loc+=`${nb?'else ':''}if(id<${nb}.5){q=p.xz-${v2(cx,cz)};c=${n4(cb)};s=${n4(sb)};y0=${n4(base+h/2)};hh=${v3(hx,h/2,hz)};k=${kd}.;}\n`;
  base+=h; nb++;
 });
 caja[0]=Math.min(caja[0],x-R);caja[1]=Math.min(caja[1],z-R);caja[2]=Math.max(caja[2],x+R);caja[3]=Math.max(caja[3],z+R);caja[4]=Math.max(caja[4],base);
 mS+=`if(${k===PIL.length-1?'uM>.8&&':''}max(length(p.xz-${v2(x,z)})-${n4(R)},p.y-${n4(base)})<d){\n${cu}}\n`;
});
const SMN=v3(caja[0],-.01,caja[1]), SMX=v3(caja[2],caja[4]+.01,caja[3]);

// ---------- shaders (GLSL ES 1.00: corre en WebGL 1 y 2) ----------
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform vec2 uR,uS,uLw;uniform vec3 uO,uX,uY,uZ,uLp,uLd,uLx,uLy;uniform float uF,uLi,uM;uniform vec4 uQ;
const vec3 CA=vec3(1.,.1441,.0742);const vec3 CS=vec3(.7454,.0561,.0242);const vec3 BG=vec3(.0056,.0056,.0065);
const vec3 PAP=vec3(.896,.879,.838);const vec3 PIE=vec3(.791,.768,.701);
const vec2 Q0=vec2(-.2,3.42424);const vec2 Q1=vec2(1.41429,0.);const vec2 Q2=vec2(1.17857,0.);const vec2 Q3=vec2(-.2,2.92408);
const vec3 AMN=vec3(-1.47,-.01,-.24);const vec3 AMX=vec3(1.47,3.06,.24);const vec3 SMN=${SMN};const vec3 SMX=${SMX};
const vec3 L0=vec3(-1.2964,0.,0.);const vec3 L1=vec3(0.,2.72,0.);const vec3 R0=vec3(1.2964,0.,0.);
const float DZ=.21;const float IA=1.1;const float HG=.045;const float RK=.32;const float FILL=.0933;
float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void ed(vec2 p,vec2 a,vec2 b,inout float d,inout float s){vec2 e=b-a,w=p-a;vec2 q=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(q,q));
 bvec3 c=bvec3(p.y>=a.y,p.y<b.y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))s=-s;}
// la A: polígono de APATH (un trazo, reflejado en x), extruido, con el canto apenas redondeado
float a2(vec3 p){vec2 q=vec2(abs(p.x),p.y);float d=dot(q-Q0,q-Q0),s=1.;ed(q,Q0,Q3,d,s);ed(q,Q1,Q0,d,s);ed(q,Q2,Q1,d,s);ed(q,Q3,Q2,d,s);return s*sqrt(d);}
float sA(vec3 p){vec2 w=vec2(a2(p)+.012,abs(p.z)-DZ+.012);return min(max(w.x,w.y),0.)+length(max(w,0.))-.012;}
float bA(vec3 p){vec3 q=abs(p-vec3(0.,1.52,0.))-vec3(1.45,1.53,.22);float b=length(max(q,0.));return b>.15?b:sA(p);}
float bxs(vec3 p,vec3 b){vec3 q=abs(p)-b+.004;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.004;}
// el trabajo en orden: fajos de papel y carpetas, cada pila con su cilindro de descarte
float mS(vec3 p,out float id){float d=1e3;id=-1.;vec3 g=abs(p-(SMN+SMX)*.5)-(SMX-SMN)*.5;float gb=length(max(g,0.));if(gb>.25)return gb;
 vec2 q;float b;
${mS}return d;}
// coordenadas locales y normal exacta de un fajo
vec3 loc(float id,vec3 p,out float k,out vec3 n,out vec3 hh){vec2 q=vec2(0.);float c=1.,s=0.,y0=0.;k=0.;hh=vec3(1.);
${loc}vec3 l=vec3(c*q.x+s*q.y,p.y-y0,-s*q.x+c*q.y);vec3 r=abs(l)/hh;
 vec3 m=sign(l)*max(abs(l)-hh+.004,0.);m=dot(m,m)>1e-10?normalize(m):r.x>r.y&&r.x>r.z?vec3(sign(l.x),0.,0.):r.y>r.z?vec3(0.,sign(l.y),0.):vec3(0.,0.,sign(l.z));
 n=vec3(c*m.x-s*m.z,m.y,s*m.x+c*m.z);return l;}
float map(vec3 p){float i;return min(bA(p),mS(p,i));}
vec2 bx(vec3 o,vec3 d,vec3 mn,vec3 mx){vec3 i=1./(d+step(abs(d),vec3(1e-6))*1e-6);vec3 a=(mn-o)*i,b=(mx-o)*i;vec3 lo=min(a,b),hi=max(a,b);
 return vec2(max(max(lo.x,lo.y),lo.z),min(min(hi.x,hi.y),hi.z));}
float cerca(vec3 p){return min(length(max(abs(p-(AMN+AMX)*.5)-(AMX-AMN)*.5,0.)),length(max(abs(p-(SMN+SMX)*.5)-(SMX-SMN)*.5,0.)));}
// sombra blanda: solo recorre las dos cajas (la A y las pilas) y salta el vacío entre ellas
float som(vec3 o,vec3 d,float tm,float k){vec2 a=bx(o,d,AMN-.3,AMX+.3),b=bx(o,d,SMN-.3,SMX+.3);
 if(a.y<max(a.x,0.))a=vec2(1e4,-1e4);if(b.y<max(b.x,0.))b=vec2(1e4,-1e4);float t1=min(max(a.y,b.y),tm);if(t1<=0.)return 1.;
 float r=1.,t=max(min(a.x,b.x),.015);
 for(int i=0;i<48;i++){if(float(i)>=uQ.y||t>t1)break;float h=map(o+d*t);r=min(r,k*h/t);if(r<.003)break;t+=clamp(h,.01,.5);
  if(t>b.y&&t<a.x)t=a.x;if(t>a.y&&t<b.x)t=b.x;}
 r=clamp(r,0.,1.);return r*r*(3.-2.*r);}
float oc(vec3 p,vec3 n){float o=0.,w=1.;for(int i=0;i<5;i++){if(float(i)>=uQ.z)break;float h=.02+.1*float(i);o+=(h-map(p+n*h))*w;w*=.75;}return clamp(1.-1.8*o,0.,1.);}
// irradiancia de una fuente lineal (un trazo de la A), integrada en forma cerrada
float le(vec3 p,vec3 n,vec3 a,vec3 b){vec3 q=a-p,d=b-a;float A=dot(q,q),B=dot(q,d),C=dot(d,d);float D=max(A*C-B*B,1e-5);
 float s0=sqrt(A),s1=sqrt(max(A+2.*B+C,1e-8));float i0=((C+B)/s1-B/s0)/D,i1=(A/s0-(A+B)/s1)/D;return max(dot(n,q)*i0+dot(n,d)*i1,0.)*sqrt(C);}
// distancia mínima entre un rayo [0,tm] y un segmento
float rs(vec3 o,vec3 d,vec3 a,vec3 b,float tm){vec3 e=b-a,w=o-a;float B=dot(d,e),C=dot(e,e),D=dot(d,w),E=dot(e,w);
 float t=clamp((B*E-C*D)/max(C-B*B,1e-6),0.,tm);float s=clamp((E+B*t)/C,0.,1.);t=clamp(dot(a+e*s-o,d),0.,tm);return length(o+d*t-a-e*s);}
// luz de ventana: un rectángulo proyectado desde lo alto
float ven(vec3 v){float z=dot(v,uLd);if(z<.05)return 0.;vec2 u=abs(vec2(dot(v,uLx),dot(v,uLy))/z);vec2 m=1.-smoothstep(uLw-.03,uLw+.03,u);return m.x*m.y;}
// toda la luz de un punto: relleno, la A (dos fuentes lineales) y la ventana; una sola marcha de sombra por luz
vec3 luz(vec3 p,vec3 n,vec3 al,float ao,float kd,float fl,out float kv){
 float e=le(p,n,L0,L1)+le(p,n,R0,L1);vec3 L=uLp-p;float dl=length(L);L/=dl;float nl=dot(n,L),w=uLi>0.&&nl>0.?ven(-L):0.;
 kv=w>0.?w*som(p+n*.01,L,dl,14.):0.;return al*(FILL*fl*ao+CA*(IA*e*(.55+.45*ao))+PAP*(uLi*max(nl,0.)*kv*kd));}
float ps(vec3 p,vec3 a,vec3 b){vec3 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));}
float hal(vec3 o,vec3 d,float th){float a=rs(o,d,L0,L1,th),b=rs(o,d,R0,L1,th);return (exp(-max(a-.1,0.)*3.5)+exp(-max(b-.1,0.)*3.5))*smoothstep(.6,2.2,min(ps(o,L0,L1),ps(o,R0,L1)));}
// reflejo de la A en el suelo: un cono que se abre con la distancia (reflejo difuso)
float rA(vec3 p,vec3 r,float k){vec2 b=bx(p,r,AMN-.5,AMX+.5);if(b.y<max(b.x,0.))return 0.;float t=max(b.x,.005),c=0.,ph=1e4;
 for(int i=0;i<48;i++){if(float(i)>=uQ.w||t>b.y)break;float d=sA(p+r*t),y=d*d/(2.*ph),e=sqrt(max(d*d-y*y,0.));c=max(c,1.-smoothstep(0.,k*max(t-y,.01)+.004,e));if(d<.002){c=1.;break;}ph=d;t+=max(d*.9,.01);}return c;}
float rAf(vec3 p,vec3 r,float k){float a=rs(p,r,L0,L1,20.),b=rs(p,r,R0,L1,20.);float t=length(p-vec3(0.,1.,0.));return 1.-smoothstep(.11,.11+k*t+.01,min(a,b));}
float rect(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
// renglones de una hoja
float txt(vec2 q,float pw,float sd){float f=1.-smoothstep(.003,.009,pw);if(f<=0.)return 0.;float r=(q.y+.175)/.0165,ri=floor(r);
 if(ri<0.||ri>19.)return 0.;float ln=.2*(.6+.4*hs(vec2(ri,sd)));ln*=mix(1.,.35,step(4.5,mod(ri+floor(sd*5.),6.)));
 return step(-.1,q.x)*step(q.x,-.1+ln)*(1.-smoothstep(.0018,.0018+pw,abs(fract(r)-.5)*.0165))*f;}
// papeles sueltos de este lado, en el suelo
float hojas(vec2 xz,float pw,out vec3 lc,out float sh){float cv=0.;sh=0.;lc=vec3(9.);
 for(int L=0;L<2;L++){float fl=float(L),cs=.78-.12*fl;vec2 of=vec2(.37,.61)*fl;vec2 ci=floor((xz+of)/cs);vec2 cw=(ci+.5)*cs-of;
  float cu=.5+.3*sin(cw.x*1.3+1.7)*sin(cw.y*1.1+.4)+.2*sin(cw.x*.7-cw.y*.9+2.);
  float dn=smoothstep(.45,1.,cw.y)*(1.-smoothstep(3.,5.2,abs(cw.x)+.25*cw.y))*(1.-smoothstep(4.8,7.2,cw.y))*smoothstep(.36,.7,cu)*.8*uM;
  if(hs(ci+13.1*fl)>dn)continue;
  float an=hs(ci+3.7+5.*fl)*6.2832;vec2 j=(vec2(hs(ci+7.3+fl),hs(ci+11.9-fl))-.5)*(cs-.4);
  vec2 q=xz-cw-j;float c=cos(an),s=sin(an);q=vec2(c*q.x+s*q.y,-s*q.x+c*q.y);
  float d=rect(q,vec2(.105,.1485)),m=1.-smoothstep(-pw,pw,d);
  sh=max(sh*(1.-m),(1.-smoothstep(0.,.02,d))*(1.-m));if(m>.5)lc=vec3(q,hs(ci+fl));cv=max(cv,m);}
 return cv;}
vec3 ton(vec3 c){vec3 x=max(c-.8,0.);return min(c,.8)+.2*(1.-exp(-x/.2));}
vec3 srgb(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
void main(){vec2 uv=(2.*gl_FragCoord.xy-uR)/uR.y-uS;vec3 ro=uO,rd=normalize(uX*uv.x+uY*uv.y+uZ*uF);float PA=2./(uR.y*uF);
 float tF=rd.y<-1e-4?-ro.y/rd.y:1e4,th=min(tF,80.),t=th,id=-1.,mA=1e3;
 vec2 a=bx(ro,rd,AMN,AMX),b=bx(ro,rd,SMN,SMX);float t0=1e4,t1=-1.;
 if(a.y>max(a.x,0.)){t0=min(t0,a.x);t1=max(t1,a.y);}if(b.y>max(b.x,0.)){t0=min(t0,b.x);t1=max(t1,b.y);}
 t0=max(t0,.01);t1=min(t1,th);
 if(t1>t0){float tt=t0;for(int i=0;i<160;i++){if(float(i)>=uQ.x)break;vec3 p=ro+rd*tt;float si;float da=bA(p),ds=mS(p,si);
  mA=min(mA,da/tt);float d=min(da,ds);if(d<3e-4*tt+1e-4){t=tt;id=da<ds?0.:1.+si;break;}tt+=d;if(tt>t1)break;}}
 vec3 col=BG,cA=CA;float cv=0.;
 if(id>-.5&&id<.5){vec3 p=ro+rd*t;cA=mix(CS,CA,smoothstep(-.006,.006,abs(p.z)-DZ-a2(p)));cv=1.;}
 else if(id>.5||tF<1e3){
  float ts=id>.5?t:tF,pw,rf=0.,se=0.,F=0.,kd=1.,fl=1.;vec3 p=ro+rd*ts,n=vec3(0.,1.,0.),al;vec2 ti=vec2(0.);
  if(id>.5){
   // un fajo: papel (renglones arriba, hojas en el canto) o carpeta
   float k;vec3 hh;vec3 l=loc(id-1.,p,k,n,hh);pw=ts*PA/max(abs(dot(n,rd)),.12);al=k>.5?PIE*.8:PAP*.9;fl=.7;
   if(n.y>.85){if(k<.5)al*=1.-.5*txt(l.xz*vec2(.94,.95),pw,id+3.);}
   else{float y=l.y+hh.y,gy=y/.016,fy=abs(fract(gy)-.5)*.016;al*=(.88-.04*hs(vec2(id,2.)))*(1.-.2*hs(vec2(floor(gy+.5),id))*(1.-smoothstep(.0007,.0007+pw,fy))*(1.-smoothstep(.003,.008,pw)));}
  }else{
   // el suelo: baldosas pulidas y papeles sueltos
   pw=ts*PA/max(sqrt(-rd.y),.2);vec3 lc;float sh;float hv=hojas(p.xz,pw,lc,sh);
   vec2 tq=p.xz/1.6,tf=abs(fract(tq)-.5);ti=floor(tq);float sd=(.5-max(tf.x,tf.y))*1.6;
   se=(1.-smoothstep(.002,.002+pw,sd))*(1.-smoothstep(.006,.03,pw));
   al=mix(vec3(.06*(.9+.2*hs(ti+41.))*(1.-.22*se)*(1.-.6*sh)),PAP*(.62+.12*lc.z)*(1.-.55*txt(lc.xy*1.42,pw*1.42,lc.z)),hv);
   F=.04+.96*pow(1.+rd.y,5.);rf=(1.-hv)*(1.-.3*se);kd=.42+.58*hv;fl=1.-.45*hv;
  }
  float ao=cerca(p)<.6?oc(p,n):1.,kv;col=luz(p,n,al,ao,kd,fl,kv);
  if(rf>0.){float k=.035+.015*hs(ti+7.);vec3 r=vec3(rd.x,-rd.y,rd.z);float rc=uQ.w>.5?rA(p,r,k):rAf(p,r,k);col+=CA*(rc*F*RK*rf*ao);
   if(kv>0.){vec3 L=normalize(uLp-p),h=normalize(L-rd);float nh=h.y,D=.06/(3.1416*pow(nh*nh*(-.94)+1.,2.));col+=PAP*(uLi*kv*D*F*L.y*.5*rf);}}
  col=mix(BG,col,exp(-max(ts-5.,0.)*.05));
 }
 col+=CA*(HG*hal(ro,rd,t));col=ton(col);
 if(cv<.5)cv=1.-smoothstep(.1*PA,1.1*PA,mA);
 col=mix(col,cA,cv);
 gl_FragColor=vec4(srgb(col)+(hs(gl_FragCoord.xy*1.37)-.5)/255.,1.);}
`;

// ---------- piezas de la página ----------
// la luz de cada etapa: arco del cielo, el punto por donde entra y su rayo
const luzG=i=>{const a=[158,90,22][i]*Math.PI/180,cx=56,cy=44,r=36,x=(cx+Math.cos(a)*r).toFixed(1),y=(cy-Math.sin(a)*r).toFixed(1);
 return `<svg class="lz" viewBox="0 0 112 52" aria-hidden="true"><path d="M4 44.5H108" stroke="#D9D5CA" stroke-width="1"></path><path d="M${cx-r} 44.5A${r} ${r} 0 0 1 ${cx+r} 44.5" fill="none" stroke="#D9D5CA" stroke-width="1"></path><path d="M${x} ${y}L${cx} 44.5" stroke="#111113" stroke-width="1.2"></path><circle cx="${x}" cy="${y}" r="4.5" fill="#111113"></circle></svg>`};
const lado=['Entra por la izquierda','Entra por el centro','Entra por la derecha'];
const et=i=>`<div class="tj et rv">${luzG(i)}<p class="v">${etapas[i].v}</p><h3>${etapas[i].s}</h3><p class="tx">${etapas[i].t}</p><p class="lu">${lado[i]}</p></div>`;
// sin WebGL: la A encendida con su reflejo, quieta
const quieta=`<svg class="qt" viewBox="-260 -260 1180 1700" aria-hidden="true"><defs><filter id="u17h" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="46"></feGaussianBlur></filter><filter id="u17r" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"></feGaussianBlur></filter></defs><path d="${APATH}" fill="#FF6A4D" opacity=".42" filter="url(#u17h)"></path><g opacity=".24" filter="url(#u17r)"><path d="${APATH}" fill="#FF6A4D" transform="matrix(1 0 0 -1 0 1400)"></path></g><path d="${APATH}" fill="#FF6A4D"></path></svg>`;

const css=kitS+`
.u{background:#111113;color:#F3F1EC}
.u .esc{position:fixed;left:0;top:0;width:100%;height:100%;z-index:0;overflow:hidden;background:#111113}
.u .esc canvas{display:block;width:100%;height:100%}
.u .qt{display:none;position:absolute;right:7%;top:17%;height:80%;width:auto}.u.sin3d .esc canvas{display:none}.u.sin3d .qt{display:block}
.u .nav{position:absolute;top:0;left:0;right:0;z-index:4}.u .links a{color:#F3F1EC}
.u .btn{background:#F3F1EC;color:#111113}.u .btn:hover{background:#E6E3DA}.u .sec{background:transparent;color:#F3F1EC;box-shadow:inset 0 0 0 1px #F3F1EC}.u .sec:hover{background:rgba(243,241,236,.1)}
.u a:focus-visible{outline:2px solid #FF6A4D;outline-offset:4px}.u .tj a:focus-visible,.u .dc a:focus-visible{outline-color:#E0432B}
.relato{position:relative;z-index:1}
.cap{position:relative;display:flex;align-items:center;min-height:calc(var(--h,900px)*1.15);padding:112px 40px;pointer-events:none}.cap.der{justify-content:flex-end}
.cap.hero{min-height:var(--h,900px);align-items:flex-end;padding-bottom:64px}
.tj{pointer-events:auto;position:relative;width:100%;max-width:488px;background:#FBFAF7;color:#111113;padding:40px 44px 44px;border-radius:2px;box-shadow:0 1px 2px rgba(0,0,0,.5),0 24px 48px -18px rgba(0,0,0,.7)}
.hero .tj{max-width:600px;padding:44px 48px 46px}
.tj .k{font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68;margin-bottom:20px}
.tj h1{font-size:clamp(44px,5vw,78px);line-height:.98;letter-spacing:-.045em}
.tj h2{font-weight:300;font-size:clamp(34px,3.3vw,50px);line-height:1.02;letter-spacing:-.035em}
.tj .tx{margin-top:20px;font-size:18px;line-height:1.5;max-width:30em}
.tj .bts{margin-top:32px}.tj .btn{background:#111113;color:#F3F1EC}.tj .btn:hover{background:#3a3a3d}
.tj .baja{margin-top:28px;font-size:14px;line-height:1.4;color:#6B6A68}
.tj .ix{display:flex;gap:28px;margin-top:28px;padding-top:18px;border-top:1px solid #D9D5CA;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.et .lz{width:112px;height:auto;margin-bottom:20px}
.et .v{font-weight:300;font-size:clamp(46px,4.2vw,68px);line-height:1;letter-spacing:-.045em}
.et h3{margin-top:16px;font-weight:400;font-size:21px}.et .tx{margin-top:8px;font-size:17px}
.et .lu{margin-top:24px;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}
.anim .rv{opacity:0;transform:translateY(24px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}.anim .rv.in{opacity:1;transform:none}
.sc{position:relative;z-index:1;padding:168px 40px}.sc .in{max-width:1280px;margin:0 auto;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}
.sc .k{font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;margin-bottom:24px}
.sc h2{font-weight:300;letter-spacing:-.045em;line-height:1}
.casos{background:#111113;color:#F3F1EC;border-top:1px solid #6B6A68}.casos .k{color:#A5A3A0}
.casos .ch{grid-column:1/6}.casos h2{font-size:clamp(48px,5.4vw,88px)}.casos .sub{margin-top:28px;font-size:19px;line-height:1.5;color:#A5A3A0;max-width:24em}
.casos .cl{grid-column:7/13;display:grid;gap:24px;align-content:start;padding-top:8px}
.casos .cl li{background:#FBFAF7;color:#111113;padding:36px 40px 40px;border-radius:2px;box-shadow:0 1px 2px rgba(0,0,0,.5),0 24px 48px -18px rgba(0,0,0,.7)}
.casos .cl .n{display:flex;justify-content:space-between;gap:16px;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68;margin-bottom:40px}
.casos .cl h3{font-weight:300;font-size:clamp(28px,2.5vw,36px);line-height:1.1;letter-spacing:-.025em}.casos .cl p:not(.n){margin-top:14px;font-size:17px;line-height:1.5;max-width:30em}
.dc{background:#F3F1EC;color:#111113}.dc .k{color:#6B6A68}.dc .dt{grid-column:1/8}.dc h2{font-size:clamp(52px,6.4vw,108px)}
.dc .dp{grid-column:9/13;align-self:end;font-size:19px;line-height:1.5;padding-bottom:10px}
.dc .conf{grid-column:1/-1;margin-top:128px}.dc .conf li{border-top:1px solid #111113;padding-top:20px}.dc .conf b{font-weight:400;font-size:21px}.dc .conf span{color:#6B6A68;font-size:16px}
.ct{background:#111113;color:#F3F1EC}.ct h2{grid-column:1/11;font-size:clamp(56px,8vw,136px);line-height:.96;letter-spacing:-.055em}
.ct .cd{grid-column:1/7;margin-top:48px}.ct .cd p{font-size:20px;line-height:1.5;color:#E6E3DA;max-width:28em}.ct .bts{margin-top:36px}
.u .pie{position:relative;z-index:1;background:#111113;color:#F3F1EC;border-top:1px solid #6B6A68}.u .pie .ds,.u .pie .cp{color:#A5A3A0;opacity:1}
.lona .esc{position:absolute;height:960px}
.lona .relato{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:24px;padding:0 40px 168px}
.lona .cap{min-height:0;padding:0}.lona .cap.hero{grid-column:1/-1;min-height:960px;margin:0 -40px;padding:0 40px 64px}
.lona .c1,.lona .c2{grid-column:span 3}.lona .c3{grid-column:1/-1;margin-top:144px}.lona .c4,.lona .c5,.lona .c6{grid-column:span 2}
.lona .cap:not(.hero) .tj{max-width:none;height:100%}.lona .c3 .tj{background:none;color:#F3F1EC;box-shadow:none;padding:0 0 24px}.lona .c3 .tj .k{color:#A5A3A0}.lona .c3 h2{font-size:clamp(48px,5.4vw,88px)}.lona .c3 .ix{border-color:#6B6A68}
.lona .baja{display:none}
@media(max-width:860px){
.u .qt{right:auto;left:50%;top:8%;height:52%;transform:translateX(-50%)}
.cap,.cap.der{align-items:flex-end;justify-content:flex-start;min-height:calc(var(--h,800px)*1.2);padding:96px 14px 20px}
.cap.hero{min-height:var(--h,800px);padding-bottom:16px}
.tj,.hero .tj{max-width:none;padding:28px 24px 30px}.tj h1{font-size:44px}.tj h2{font-size:34px}.tj .tx{font-size:17px;margin-top:16px}.tj .bts{margin-top:24px}.tj .baja{margin-top:20px}
.tj .ix{gap:18px;font-size:12px}.et .lz{width:96px;margin-bottom:14px}.et .v{font-size:46px}.et .lu{margin-top:18px}
.sc{padding:96px 20px}.sc .in{display:block}.casos h2{font-size:46px}.casos .sub{font-size:17px}.casos .cl{margin-top:48px}.casos .cl li{padding:28px 24px 30px}.casos .cl .n{margin-bottom:28px}.casos .cl h3{font-size:28px}
.dc h2{font-size:50px}.dc .dp{margin-top:24px;font-size:17px}.dc .conf{margin-top:64px}.ct h2{font-size:52px}.ct .cd{margin-top:32px}.ct .cd p{font-size:18px}
.lona .esc{height:640px}.lona .relato{display:block;padding:0 14px 96px}.lona .cap.hero{min-height:0;margin:0 -14px;padding:520px 14px 0}.lona .cap,.lona .cap.der{min-height:0;padding:0}.lona .cap:not(.hero){margin-top:16px}.lona .cap.c3{margin-top:80px}.lona .c3 h2{font-size:40px}}`;

const html=`<div class="r u" id="inicio">
<div class="esc" ref="{{ esc }}" role="img" aria-label="Una sala oscura con la A de Macte de pie y encendida, como un umbral. De este lado hay papeles sueltos en penumbra; del otro, el trabajo apilado en orden bajo una luz de ventana."><canvas ref="{{ gl }}" aria-hidden="true"></canvas>${quieta}</div>
${navS(logo(C.hueso,C.bc))}
<main class="relato" ref="{{ relato }}">
<section class="cap hero c0"><div class="tj rv"><p class="k">${kicker}</p><h1>${TITULO}</h1><p class="tx">${lead}</p><div class="bts"><a class="btn" href="#contacto">Conversemos ${flecha}</a></div><p class="baja" aria-hidden="true">Baja para cruzar</p></div></section>
<section class="cap der c1"><div class="tj rv"><p class="k">Hoy</p><h2>${problema.t}</h2><p class="tx">${problema.p}</p></div></section>
<section class="cap c2"><div class="tj rv"><p class="k">Lo que hacemos</p><h2>${solucion.t}</h2><p class="tx">${solucion.p}</p></div></section>
<section class="cap der c3" id="como-trabajamos"><div class="tj rv"><p class="k">Cómo trabajamos</p><h2>${etapasLead}</h2><ol class="ix">${etapas.map(e=>`<li>${e.v}</li>`).join('')}</ol></div></section>
<section class="cap c4">${et(0)}</section>
<section class="cap der c5">${et(1)}</section>
<section class="cap c6">${et(2)}</section>
</main>
<section class="sc casos" id="casos"><div class="in"><div class="ch"><p class="k">Casos</p><h2>${casos.t}</h2><p class="sub">${casos.p}</p></div>
<ul class="cl">${casos.l.map((c,i)=>`<li id="${c.id}"><p class="n"><span>Caso 0${i+1}</span>${c.k?`<span>${c.k}</span>`:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="sc dc"><div class="in"><div class="dt"><p class="k">El criterio</p><h2>${decide.t}</h2></div><p class="dp">${decide.p}</p>${confS()}</div></section>
<section class="sc ct" id="contacto"><div class="in"><h2>${contacto.t}</h2><div class="cd"><p>${contacto.p}</p>${botones('btn','btn sec')}</div></div></section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
renderVals() {
  if (!this.el) { const e = this.el = {}; const r = (k) => (n) => { if (n) e[k] = n; }; this.rv = { esc: r('esc'), gl: r('gl'), relato: r('relato') }; }
  return this.rv;
}
componentDidMount() {
  this.stop = []; const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const go = () => { this.stop.forEach((f) => f()); this.stop = []; const q = mq.matches, lona = window.innerHeight > 2000; this.textos(q, lona); this.escena(q, lona); };
  go(); mq.addEventListener('change', go); this.fin = () => mq.removeEventListener('change', go);
}
componentWillUnmount() { this.stop.forEach((f) => f()); this.stop = []; if (this.fin) this.fin(); }
textos(q, lona) {
  const raiz = this.el.relato.closest('.r'), rv = Array.from(raiz.querySelectorAll('.rv'));
  if (q || lona || !('IntersectionObserver' in window)) { raiz.classList.remove('anim'); return; }
  raiz.classList.add('anim');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  rv.forEach((n) => io.observe(n));
  this.stop.push(() => { io.disconnect(); raiz.classList.remove('anim'); rv.forEach((n) => n.classList.remove('in')); });
}
escena(q, lona) {
  const rel = this.el.relato, raiz = rel.closest('.r'), cv = this.el.gl, esc = this.el.esc;
  raiz.classList.toggle('lona', lona);
  // alto de cada capítulo: la altura de la ventana, en px (sin vh); en el canvas de diseño no se usa
  let altoV = 0, anchoV = 0;
  const pon = () => { const w = window.innerWidth, h = window.innerHeight; if (lona) { raiz.style.removeProperty('--h'); return; } if (w !== anchoV || Math.abs(h - altoV) > h * .25) { anchoV = w; altoV = h; raiz.style.setProperty('--h', Math.round(h) + 'px'); } };
  pon();
  const sin = () => raiz.classList.add('sin3d');
  const op = { antialias: false, alpha: false, depth: false, stencil: false, premultipliedAlpha: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' };
  let gl = null;
  try { gl = cv.getContext('webgl2', op) || cv.getContext('webgl', op) || cv.getContext('experimental-webgl', op); } catch (e) { gl = null; }
  if (!gl) { sin(); this.stop.push(() => raiz.classList.remove('lona', 'sin3d')); return; }
  const mk = (ty, src) => { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) { this.log = gl.getShaderInfoLog(s); console.warn('umbral:', this.log); } return s; };
  const pr = gl.createProgram(), vs = mk(gl.VERTEX_SHADER, ${JSON.stringify(VS)}), fs = mk(gl.FRAGMENT_SHADER, ${JSON.stringify(FS)});
  gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr);
  const buf = gl.createBuffer();
  const limpia = () => { try { gl.deleteProgram(pr); gl.deleteShader(vs); gl.deleteShader(fs); gl.deleteBuffer(buf); } catch (e) {} };
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { if (!gl.isContextLost()) console.warn('umbral:', gl.getProgramInfoLog(pr)); limpia(); sin(); this.stop.push(() => raiz.classList.remove('lona', 'sin3d')); return; }
  raiz.classList.remove('sin3d'); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['uR', 'uS', 'uLw', 'uO', 'uX', 'uY', 'uZ', 'uLp', 'uLd', 'uLx', 'uLy', 'uF', 'uLi', 'uM', 'uQ'].forEach((n) => { U[n] = gl.getUniformLocation(pr, n); });
  // calidad: resolución interna (DPR 1) y pasos; baja sola si el cuadro pasa de 25 ms (menos de 40 por segundo)
  let nom = ''; try { nom = String(gl.getParameter(gl.RENDERER) || ''); const ex = /webkit|mozilla/i.test(nom) ? gl.getExtension('WEBGL_debug_renderer_info') : null; if (ex) nom = String(gl.getParameter(ex.UNMASKED_RENDERER_WEBGL) || ''); } catch (e) {}
  const lento = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(nom);
  const NV = [[.75, 128, 40, 5, 40], [.62, 96, 28, 4, 28], [.5, 72, 18, 3, 0], [.4, 56, 12, 2, 0]];
  const qs = new URLSearchParams(location.search), fq = qs.get('q'), fp = qs.get('p'), fijo = fq !== null;
  const movil = window.innerWidth < 700;
  let nv = fijo ? Math.max(0, Math.min(3, Math.round(+fq) || 0)) : lento ? 3 : (movil || (navigator.hardwareConcurrency || 8) <= 4) ? 1 : 0;
  let W = 1, H = 1, ancho = true, retrato = false;
  const med = () => { const r = cv.getBoundingClientRect(), k = NV[nv][0]; W = Math.max(1, Math.round(r.width * k)); H = Math.max(1, Math.round(r.height * k)); if (cv.width !== W) cv.width = W; if (cv.height !== H) cv.height = H; gl.viewport(0, 0, W, H); ancho = r.width >= 860; retrato = r.width < r.height; };
  // vectores
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const len = (a) => Math.hypot(a[0], a[1], a[2]), nor = (a) => mul(a, 1 / (len(a) || 1)), crz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); }, lerp = (a, b, u) => a + (b - a) * u;
  const cr = (a, b, c, d, u) => .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
  // recorrido de cámara por capítulo (f = índice de capítulo): posición, mirada, corrimiento del encuadre (deja libre el lado de la tarjeta) y campo de visión
  const KF = [
    [0, [0, 1.12, 9.6], [0, 1.5, 0], [.44, .05], 34],
    [1, [-2.7, .62, 5.6], [.3, .8, .4], [-.32, .12], 42],
    [2, [4.8, 1.9, 3.4], [0, 1.3, -.5], [.36, 0], 36],
    [3, [.45, 1.05, 2.6], [0, 1.05, -2.2], [-.42, -.02], 50],
    [3.4, [.12, 1.02, -.2], [-.1, .75, -3.2], [-.05, -.04], 56],
    [3.75, [3.5, 1.3, -3.3], [-.5, .55, -2.6], [.12, 0], 46],
    [4, [1.3, 1.5, -7.7], [0, .9, -1.3], [.36, .03], 38],
    [5, [-1, 1.62, -8], [0, .88, -1.3], [-.36, .03], 38],
    [6, [.35, 2.85, -8.5], [0, .62, -1.6], [.36, .05], 40]];
  const camEn = (f) => {
    let j = 0; while (j < KF.length - 2 && f > KF[j + 1][0]) j++;
    const a = KF[Math.max(0, j - 1)], b = KF[j], c = KF[j + 1], d = KF[Math.min(KF.length - 1, j + 2)], u = cl((f - b[0]) / (c[0] - b[0]));
    const p = [0, 1, 2].map((i) => cr(a[1][i], b[1][i], c[1][i], d[1][i], u)), l = [0, 1, 2].map((i) => cr(a[2][i], b[2][i], c[2][i], d[2][i], u));
    const e = sm(u); return { p, l, s: [lerp(b[3][0], c[3][0], e), lerp(b[3][1], c[3][1], e)], v: lerp(b[4], c[4], e) };
  };
  // la luz: de lo alto sobre el trabajo en orden; luego entra por la izquierda (ordena), el centro (automatiza) y la derecha (crece)
  const AIM = [0, 0, -2.8], LP = [[.4, 9, 2.2], [6.8, 6.2, -1.2], [.5, 6.6, 6.4], [-6.8, 6.2, -1.2]];
  const luzEn = (f) => {
    const g = cl(f - 3, 0, 3), j = Math.min(2, Math.floor(g)), u = sm(g - j), a = sub(LP[j], AIM), b = sub(LP[j + 1], AIM);
    const p = add(AIM, mul(nor([lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)]), lerp(len(a), len(b), u)));
    return { p, i: 1.1 + .1 * cl(f - 3, 0, 3), w: [lerp(.33, .17, cl(f - 3)) + .025 * cl(f - 4, 0, 2), lerp(.27, .25, cl(f - 3)) + .03 * cl(f - 4, 0, 2)] };
  };
  const ponLuz = (L) => { const d = nor(sub(AIM, L.p)), x = nor(crz(d, [0, 1, 0])), y = crz(x, d); gl.uniform3fv(U.uLp, L.p); gl.uniform3fv(U.uLd, d); gl.uniform3fv(U.uLx, x); gl.uniform3fv(U.uLy, y); gl.uniform2fv(U.uLw, L.w); gl.uniform1f(U.uLi, L.i); };
  // capítulos: dónde queda el centro de cada tarjeta dentro del recorrido
  const caps = Array.from(rel.querySelectorAll('.cap')); let PK = caps.map((c, i) => i / (caps.length - 1));
  const medirP = () => { const vh = window.innerHeight, span = Math.max(1, rel.offsetHeight - vh); PK = caps.map((c, i) => i ? cl((c.offsetTop + c.offsetHeight / 2 - vh / 2) / span) : 0); };
  const fDe = (P) => { let i = 0; while (i < PK.length - 2 && P > PK[i + 1]) i++; const u = cl((P - PK[i]) / Math.max(1e-4, PK[i + 1] - PK[i])); return i + cl((u - .12) / .76); };
  const prog = () => { const r = rel.getBoundingClientRect(); return cl(-r.top / Math.max(1, rel.offsetHeight - window.innerHeight)); };
  let t = 0, raf = 0, ult = 0, vivo = true, F = 0, mx = 0, my = 0, tx = 0, ty = 0, cuadros = 0, suma = 0, n = 0, cambio = 0;
  const dibuja = () => {
    let c, L;
    if (lona) {
      // en el canvas de diseño no hay scroll: la cámara orbita sola y lenta en torno a la A
      const th = q ? 0 : t * Math.PI * 2 / 120, R = 10.4;
      c = { p: [Math.sin(th) * R, 1.35 + .22 * Math.sin(th * 2), Math.cos(th) * R - .9], l: [0, 1.4, -.9], s: [.42, .05], v: 35 };
      L = luzEn(0);
    } else if (q) { c = camEn(4); c.s = [.3, .03]; L = luzEn(4); }
    else { c = camEn(F); L = luzEn(F); }
    let s = c.s, v = c.v;
    if (!ancho) { s = [0, lona ? .2 : retrato ? .4 : .1]; v = retrato ? v + 16 : v; }
    let p = c.p;
    if (!q && !lona) { const dz = sub(p, c.l), a = .025 * Math.sin(t * .21) + mx * .05, ca = Math.cos(a), sa = Math.sin(a); p = add(c.l, [dz[0] * ca - dz[2] * sa, dz[1] + .04 * Math.sin(t * .17) - my * .12, dz[0] * sa + dz[2] * ca]); }
    const z = nor(sub(c.l, p)), x = nor(crz(z, [0, 1, 0])), y = crz(x, z);
    const Q = NV[nv];
    gl.uniform2f(U.uR, W, H); gl.uniform2fv(U.uS, s); gl.uniform3fv(U.uO, p); gl.uniform3fv(U.uX, x); gl.uniform3fv(U.uY, y); gl.uniform3fv(U.uZ, z);
    gl.uniform1f(U.uF, 1 / Math.tan(v * Math.PI / 360)); gl.uniform1f(U.uM, movil ? .7 : 1); gl.uniform4f(U.uQ, Q[1], Q[2], Q[3], Q[4]);
    ponLuz(L); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const objetivo = () => fp !== null ? cl(+fp || 0, 0, 6) : fDe(prog());
  const paso = (now) => {
    raf = 0; if (!vivo) return;
    const ms = ult ? now - ult : 16; ult = now; const dt = Math.min(.1, ms / 1000); t += dt; cuadros++;
    // calidad adaptativa: promedio de 30 cuadros, después de un segundo de arranque
    if (!fijo && nv < NV.length - 1 && cuadros > 40) { suma += ms; n++; if (n >= 30) { if (suma / n > 25 && now - cambio > 1500) { nv++; cambio = now; med(); } suma = 0; n = 0; } }
    const TF = objetivo(); F += (TF - F) * (1 - Math.exp(-dt * 4.5)); mx += (tx - mx) * .04; my += (ty - my) * .04;
    dibuja(); raf = requestAnimationFrame(paso);
  };
  const arranca = () => { if (!q && fp === null && vivo && !raf) { ult = 0; raf = requestAnimationFrame(paso); } };
  // con «reducir movimiento» no hay bucle: una toma quieta, que se redibuja solo si cambia el tamaño
  const onR = () => { pon(); med(); medirP(); if (q) dibuja(); };
  const onP = (e) => { if (!ancho) return; tx = e.clientX / window.innerWidth * 2 - 1; ty = e.clientY / window.innerHeight * 2 - 1; };
  const perdido = (e) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; vivo = false; sin(); };
  addEventListener('resize', onR); if (!q && !lona) addEventListener('pointermove', onP, { passive: true }); cv.addEventListener('webglcontextlost', perdido);
  // pausa fuera de pantalla: el relato (o el bloque de la escena en el canvas de diseño)
  const io = new IntersectionObserver((es) => { vivo = es[es.length - 1].isIntersecting; if (vivo) arranca(); else { cancelAnimationFrame(raf); raf = 0; } });
  io.observe(lona ? esc : rel);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { medirP(); });
  med(); medirP(); F = objetivo();
  if (fp !== null) { const t0 = performance.now(); dibuja(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); console.info('umbral: cuadro ' + Math.round(performance.now() - t0) + ' ms, ' + W + 'x' + H + ', ' + nom); } else { dibuja(); arranca(); }
  this.stop.push(() => {
    cancelAnimationFrame(raf); raf = 0; vivo = false; io.disconnect();
    removeEventListener('resize', onR); removeEventListener('pointermove', onP); cv.removeEventListener('webglcontextlost', perdido);
    limpia(); raiz.classList.remove('lona', 'sin3d'); raiz.style.removeProperty('--h');
  });
}
}`;

export default {css,html,js};
