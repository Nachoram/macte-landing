// Trazo negro: la primera versión, hoy material gráfico. La elegida es s36, en bermellón, que hereda de este archivo.
// Una sola línea recorre la página entera, sobre papel hueso.
// Portada: la línea parte como un enredo junto al titular (el papeleo) y, al bajar, se desenreda.
// Viaja por la página dibujando a línea continua: la pila de papeles, la línea que se calma, el archivo (ordena),
// el bucle que se repite (automatiza), el perfil que sube (crece), la propiedad y su carpeta, las hojas iguales,
// la firma del abogado y, al final, el contorno exacto de la A, que se rellena de bermellón. Es el único gesto de la A.
// La línea es un solo <path> que el script compone midiendo dónde quedó cada figura: no se deforma en ningún ancho.
import {C,logo,A,APATH,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS,kitS} from './comun.mjs';
import {cab2,util} from '../../propuestas/src/comun.mjs';

// Figuras en coordenadas propias (ancho × alto fijos; el script solo las escala parejo).
// Cada punto es [x, y] (curva suave) o [x, y, 1] (esquina: tramo recto).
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
// medidas propias de cada figura: el CSS usa la misma proporción, así nada se deforma
const M={enr:[480,480],pila:[440,320],ord:[360,220],aut:[360,220],cre:[360,220],hoj:[560,200],cas:[560,200],fir:[480,200],a:[660,700]};
const ar=k=>`aspect-ratio:${M[k][0]}/${M[k][1]}`;

// geometría: curvas suaves por los puntos, esquinas redondeadas para los empalmes, largo y alto de cada tramo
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
const metodos=o=>Object.values(o).map(f=>f.toString()).join('\n');

const css=kitS+`
.tz{background:#F3F1EC;color:#111113}.tz>*{position:relative;z-index:1}
.tz>.hilo{position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none;overflow:visible}
.hilo path{fill:none;stroke:#111113;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.tz a:focus-visible{outline:2px solid #E0432B;outline-offset:4px}
.ct{width:min(1200px,calc(100% - 96px));margin:0 auto}
.nav{width:min(1200px,calc(100% - 96px));margin:0 auto;padding-left:0;padding-right:0}
.kz{font-size:13px;font-weight:600;line-height:1.4;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}
.tz h2{font-weight:300;font-size:clamp(40px,4.4vw,64px);line-height:1.02;letter-spacing:-.035em;text-wrap:balance}
.kz+h1,.kz+h2{margin-top:20px}.bj{margin-top:24px;font-size:19px;line-height:1.5;max-width:28em;color:#111113}
.fg{width:100%}
.hr{padding:40px 0 112px}.hrg{display:grid;grid-template-columns:7fr 5fr;gap:24px;align-items:center}
.hr h1{font-size:clamp(56px,7.6vw,116px);line-height:.96;letter-spacing:-.045em;margin-left:-.04em}.hr h1 span{display:block}
.hr .ld{margin-top:32px;font-size:20px;line-height:1.5;max-width:25em}.hr .btn{margin-top:40px}
.enr{${ar('enr')};max-width:460px;justify-self:end}
.pb{padding-top:128px}.g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;align-items:center}
.pila{${ar('pila')};max-width:460px;justify-self:end}
.so{margin-top:96px}.so h2{max-width:9.5em}.calma{height:120px}.so2{padding-bottom:128px}.so2 .bj{margin-top:0}
.cm{padding:128px 0}.cm h2{max-width:12em}
.et{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 40px;margin-top:88px}
.et .fg{${ar('ord')}}.et .v{margin-top:32px;font-weight:300;font-size:44px;line-height:1.05;letter-spacing:-.035em}.et h3{margin-top:12px;font-size:19px;font-weight:600}.et p:not(.v){margin-top:8px;font-size:17px;line-height:1.5;color:#6B6A68;max-width:19em}
.ca{padding:16px 0 112px}.ca .bj{color:#6B6A68}
.cs2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 48px;margin-top:88px}.cs2 .fg{${ar('hoj')}}
.cs2 .kz{margin-top:32px}.cs2 h3{margin-top:8px;font-size:24px;font-weight:600}.cs2 .kz+h3{margin-top:8px}.cs2 li>p:last-child{margin-top:8px;max-width:26em}.cs2 .tt{margin-top:32px}
.dc{padding:0 0 112px}.dc .g2{padding-top:136px}.fir{${ar('fir')};max-width:460px;justify-self:end}
.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:120px;padding-top:28px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;color:#6B6A68;max-width:20em}
.co{padding:128px 0 176px}.cog{display:grid;grid-template-columns:5fr 7fr;gap:24px;align-items:center}
.aa{${ar('a')};width:100%;max-width:340px;position:relative}.af{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.1s cubic-bezier(.2,.7,.2,1)}.af.on{opacity:1}
.co h2{font-size:clamp(48px,6vw,92px);line-height:.98;letter-spacing:-.045em}.co .bj{font-size:20px;max-width:24em}.co .bts{margin-top:40px}
.pie{width:min(1200px,calc(100% - 96px));margin:0 auto;padding:48px 0 40px}.pie .ds,.pie .cp{color:#6B6A68;opacity:1}
@media(max-width:860px){
.ct,.nav,.pie{width:calc(100% - 56px)}.nav{padding-top:20px;padding-bottom:20px}
.hr{padding:24px 0 88px}.hrg{display:block}.hr h1{font-size:50px;line-height:.98}.hr .ld{margin-top:24px;font-size:18px}.hr .btn{margin-top:32px}
.enr{width:84%;margin:56px auto 0}
.pb{padding-top:88px}.g2{display:block}.pila{margin:48px auto 0}.so{margin-top:72px}.calma{height:104px}
.tz h2{font-size:38px;line-height:1.04}.bj{font-size:18px}
.so2{padding-bottom:88px}
.cm{padding:88px 0}.et{grid-template-columns:1fr;gap:72px;margin-top:56px}.et .v{margin-top:24px;font-size:40px}
.ca{padding:0 0 88px}.cs2{grid-template-columns:1fr;gap:72px;margin-top:56px}
.dc{padding-bottom:88px}.dc .g2{padding-top:88px}.fir{margin:56px 0 0}
.cf{grid-template-columns:1fr;gap:28px;margin-top:72px}
.co{padding:88px 0}.cog{display:flex;flex-direction:column-reverse;align-items:stretch}.aa{max-width:210px;margin:72px auto 0}.co h2{font-size:48px}
.pie{padding:40px 0 32px}}`;

const etapasH=`<ol class="et">${etapas.map((e,i)=>`<li><div class="fg" ref="{{ ${['ord','aut','cre'][i]} }}" aria-hidden="true"></div><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol>`;
const figC=[['cas','Una casa y su carpeta, dibujadas con la misma línea'],['hoj','Muchas hojas iguales, una tras otra, dibujadas con la misma línea']];
const casosH=`<ul class="cs2">${casos.l.map((c,i)=>`<li id="${c.id}"><div class="fg" ref="{{ ${figC[i][0]} }}" role="img" aria-label="${figC[i][1]}"></div><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul>`;

const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
<svg class="hilo" ref="{{ hilo }}" aria-hidden="true" viewBox="0 0 1440 6000" preserveAspectRatio="xMinYMin meet"><path ref="{{ linea }}" d="M0 0"></path></svg>
${navS(logo(C.negro,C.b))}
<section class="hr" ref="{{ hero }}"><div class="ct hrg"><div><p class="kz">${kicker}</p><h1><span>Del enredo,</span> <span>una línea.</span></h1><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div><div class="fg enr" ref="{{ enr }}" aria-hidden="true"></div></div></section>
<section class="pb"><div class="ct g2"><div><p class="kz">Hoy</p><h2>${problema.t}</h2><p class="bj">${problema.p}</p></div><div class="fg pila" ref="{{ pila }}" role="img" aria-label="Una pila de papeles dibujada con una sola línea"></div></div>
<div class="ct so"><p class="kz">Lo que hacemos</p><h2>${solucion.t}</h2></div><div class="calma" ref="{{ calma }}" aria-hidden="true"></div><div class="ct so2"><p class="bj">${solucion.p}</p></div></section>
<section class="cm" id="como-trabajamos"><div class="ct"><p class="kz">Cómo trabajamos</p><h2>${etapasLead}</h2>${etapasH}</div></section>
<section class="ca" id="casos"><div class="ct"><p class="kz">Casos</p><h2>${casos.t}</h2><p class="bj">${casos.p}</p>${casosH}</div></section>
<section class="dc"><div class="ct"><div class="g2"><div><p class="kz">Decide el abogado</p><h2>${decide.t}</h2><p class="bj">${decide.p}</p></div><div class="fg fir" ref="{{ fir }}" role="img" aria-label="Una firma"></div></div>
<ul class="cf" ref="{{ regla }}">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct cog"><div class="aa" ref="{{ aa }}">${A(C.b,'af','ref="{{ af }}"').replace('fill="#E0432B">','fill="#E0432B" stroke="#E0432B" stroke-width="2.2" stroke-linejoin="round" vector-effect="non-scaling-stroke">')}</div>
<div><p class="kz">Conversemos</p><h2>${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}</div></div></section>
${pieS(logo(C.negro,C.b))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','hilo','linea','hero','enr','pila','calma','ord','aut','cre','cas','hoj','fir','regla','aa','af'],'this.trazo(q);')}
${util}
${metodos(FIG)}
${metodos(GEO)}
// arma el recorrido completo midiendo dónde quedó cada figura
recorrido() {
  const E = this.el, R = E.raiz, rr = R.getBoundingClientRect(), W = R.clientWidth, mov = W < 860;
  const caja = (n) => { const b = n.getBoundingClientRect(); return { x: b.left - rr.left, y: b.top - rr.top, w: b.width, h: b.height }; };
  const M = ${JSON.stringify(M)};
  const fig = (k, n, rev) => { const b = caja(n), s = b.w / M[k][0], p = this[k]().map((q) => [b.x + q[0] * s, b.y + q[1] * s, q[2]]); if (rev) p.reverse(); return { p, b, s, S: p[0], E: p[p.length - 1] }; };
  const ct = caja(R.querySelector('.ct')), mg = ct.x, rl = Math.max(12, mg / 2), rd = W - rl, cL = ct.x, cR = ct.x + ct.w, r = mov ? 22 : 64;
  const T = [], tr = (s, k) => T.push({ s, k }), orto = (q) => tr(this.orto(q, r), 'c'), cr = (f) => tr(this.cr(f.p), 'f');
  const en = fig('enr', E.enr), pi = fig('pila', E.pila), cb = caja(E.calma), yc = cb.y + cb.h / 2;
  cr(en);
  if (mov) { const gy = caja(E.hero).y + caja(E.hero).h - 40; orto([en.E, [en.E[0], gy], [rl, gy], [rl, pi.S[1] - 36], [pi.S[0], pi.S[1] - 36], pi.S]); }
  else { const P = en.E, Q = pi.S, h = Q[1] - P[1]; tr([[P[0], P[1], P[0], P[1] + h * .55, Q[0], Q[1] - h * .55, Q[0], Q[1]]], 'c'); }
  cr(pi);
  const x0 = pi.E[0], x1 = rl + r + 2, ca = this.calma(x0, x1, yc, mov ? 22 : 34);
  orto([pi.E, [x0, yc - 44]]);
  tr(this.cr([[x0, yc - 44]].concat(ca)), 'f');
  const o = fig('ord', E.ord), au = fig('aut', E.aut, mov), cre = fig('cre', E.cre);
  orto([[x1, yc], [rl, yc], [rl, o.S[1]], o.S]);
  cr(o);
  if (mov) { orto([o.E, [rd, o.E[1]], [rd, au.S[1]], au.S]); cr(au); orto([au.E, [rl, au.E[1]], [rl, cre.S[1]], cre.S]); }
  else { orto([o.E, au.S]); cr(au); orto([au.E, cre.S]); }
  cr(cre);
  const c1 = fig('cas', E.cas, true), c2 = fig('hoj', E.hoj, !mov), fi = fig('fir', E.fir), A = fig('a', E.aa), rg = caja(E.regla);
  const z = cre.E, zy = z[1] + (mov ? 36 : 80); tr(this.cr([z, [z[0] + (rd - z[0]) * .55, z[1] - (mov ? 8 : 20)], [rd, z[1] + (mov ? 14 : 30)], [rd, zy]]), 'c');
  if (mov) {
    orto([[rd, zy], [rd, c1.S[1]], c1.S]); cr(c1);
    orto([c1.E, [rl, c1.E[1]], [rl, c2.S[1]], c2.S]); cr(c2);
    const gy = fi.b.y - 28; orto([c2.E, [rd, c2.E[1]], [rd, gy], [fi.S[0], gy], fi.S]);
  } else {
    orto([[rd, zy], [rd, c2.S[1]], c2.S]); cr(c2);
    orto([c2.E, c1.S]); cr(c1);
    const gy = caja(R.querySelector('.dc .g2')).y + 64; orto([c1.E, [rl, c1.E[1]], [rl, gy], [fi.S[0], gy], fi.S]);
  }
  cr(fi);
  const ry = rg.y, ay = A.S[1] - (mov ? 32 : 48), xr = Math.max(fi.E[0], cR) + (mov ? 14 : 32);
  orto([fi.E, [xr, fi.E[1]], [xr, ry], [rl, ry], [rl, ay], [A.S[0], ay], A.S]);
  tr(this.cr(A.p), 'f');
  return T;
}
// ritmo(T, vh, fin): cuánto trazo toca en cada punto del scroll. La punta tiene que quedar siempre a la vista, entre el 30 % y
// el 88 % del alto de la ventana: eso da, para cada punto de la línea, un scroll mínimo y uno máximo. Entre esos dos bordes se tira
// una cuerda tensa: es el recorrido más parejo posible, sin frenazos ni carreras. Las figuras muy tupidas pesan menos que su largo,
// para que tres dibujos en fila se repartan el scroll y no se lo lleve uno solo. Devuelve nudos [scroll, trazo], de menor a mayor.
ritmo(T, vh, fin) {
  const ds = 12, lo = [], up = [], B = []; let o = 0, e = 0, u = -1, L0 = 0;
  // la A se completa mientras se ve entera, también en ventanas bajas
  const z = T[T.length - 1].s; fin = Math.max(1, Math.min(fin, Math.max(z[0][1] - vh * .12, Math.max(...z.map((g) => g[7])) - vh * .84)));
  T.forEach((t, i) => {
    const L = this.largo(t.s).L, w = i && t.k === 'f' && L > 500 ? Math.sqrt(500 / L) : 1; let px, py, r = 0;
    if (!i) { o = L0 = L; B.push([0, L0]); return; }
    for (const g of t.s) for (let j = 0; j <= 8; j++) {
      const v = j / 8, m = 1 - v, x = m * m * m * g[0] + 3 * m * m * v * g[2] + 3 * m * v * v * g[4] + v * v * v * g[6], y = m * m * m * g[1] + 3 * m * m * v * g[3] + 3 * m * v * v * g[5] + v * v * v * g[7];
      if (px !== undefined) r += Math.hypot(x - px, y - py); px = x; py = y;
      const b = Math.floor((e + Math.min(r, L) * w) / ds); while (u < b) { u++; lo[u] = -1e9; up[u] = 1e9; }
      lo[b] = Math.max(lo[b], y - vh * .88); up[b] = Math.min(up[b], i === T.length - 1 ? fin : y - vh * .3);
    }
    o += L; e += L * w; B.push([e, o]);
  });
  const n = lo.length - 1; if (n < 1) return [[0, L0], [1, o]];
  for (let k = 0; k <= n; k++) lo[k] = Math.min(fin, Math.max(k ? lo[k - 1] : 0, lo[k]));
  for (let k = n - 1; k >= 0; k--) up[k] = Math.min(up[k], up[k + 1]);
  for (let k = 0; k <= n; k++) up[k] = Math.min(fin, Math.max(up[k], lo[k]));
  lo[n] = up[n] = fin;
  const K = [[lo[0], 0]]; let i = 0, y = lo[0];
  while (i < n) {
    let a = -1e9, b = 1e9, ia = i + 1, ib = i + 1, c = 0;
    for (let k = i + 1; k <= n; k++) {
      const p = (lo[k] - y) / (k - i), q = (up[k] - y) / (k - i);
      if (p > b) { c = ib; y = up[ib]; break; } if (q < a) { c = ia; y = lo[ia]; break; }
      if (p >= a) { a = p; ia = k; } if (q <= b) { b = q; ib = k; }
    }
    if (!c) { c = n; y = fin; } i = c; K.push([y, i === n ? e : i * ds]);
  }
  // de peso a largo real: se juntan los nudos de la cuerda con los empalmes entre tramos
  const en = (l, a, b, v) => { let k = 1; while (k < l.length - 1 && l[k][a] < v) k++; const p = l[k - 1], q = l[k], z = q[a] - p[a]; return z ? p[b] + (q[b] - p[b]) * this.cl((v - p[a]) / z) : q[b]; };
  return [...new Set(K.map((v) => v[1]).concat(B.map((v) => v[0])))].sort((p, q) => p - q).map((v) => [en(K, 1, 0, v), en(B, 0, 1, v)]);
}
trazo(q) {
  const E = this.el, R = E.raiz, P = E.linea, lam = window.innerHeight > 2000, quieto = q || lam;
  R.classList.toggle('lam', lam);
  let K = [], L0 = 0, tot = 0, k = 1, vh = 0, tope = 1, heroH = 1, pos = null, raf = 0, antes = 0, guion = 0, ok = false;
  const armar = () => {
    const W = R.clientWidth, H = R.offsetHeight; if (!W) return;
    E.hilo.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    const T = this.recorrido(); let d = '', o = 0;
    T.forEach((t, i) => { const m = this.largo(t.s); t.s.forEach((g, j) => { if (!i && !j) d += 'M' + g[0].toFixed(1) + ' ' + g[1].toFixed(1); d += 'C' + g.slice(2).map((v) => v.toFixed(1)).join(' '); }); if (!i) L0 = m.L; o += m.L; });
    P.setAttribute('d', d); tot = o; k = (P.getTotalLength() || o) / o; heroH = E.hero.offsetHeight; vh = window.innerHeight; tope = Math.max(1, H - vh);
    // la A termina de dibujarse un poco antes del final de la página (en el celular la ventana crece al esconderse la barra)
    K = this.ritmo(T, vh, Math.max(1, tope - Math.min(vh * .12, tope * .1))); ok = true; pide();
  };
  // trazo que corresponde a un scroll dado
  const largoEn = (y) => { if (y <= K[0][0]) return L0; for (let i = 1; i < K.length; i++) { const a = K[i - 1], b = K[i]; if (y < b[0]) return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); } return tot; };
  const paso = (ya) => {
    raf = 0; if (!ok) return;
    const dt = Math.min(64, antes ? ya - antes : 16.7), rr = R.getBoundingClientRect(), y = rr.bottom <= window.innerHeight + 2 ? tope : Math.max(0, Math.min(tope, -rr.top)); antes = ya;
    // se suaviza el scroll, no el largo: así la línea llega apenas después que la mano, y nunca queda más de un quinto de ventana atrás
    if (pos === null) pos = y; pos += (y - pos) * (1 - Math.exp(-dt / 90)); pos = Math.max(y - vh * .2, Math.min(y + vh * .2, pos)); if (Math.abs(y - pos) < .3) pos = y;
    // el enredo se dibuja solo al cargar; si ya se está bajando, se apura para no frenar a nadie
    if (guion < 1) guion = Math.min(1, guion + dt / 2800 + (y > 4 ? dt / 420 : 0));
    const h = largoEn(pos) * this.sm(guion), c = Math.min(h, L0 * this.sm(pos / (heroH * .8))), v = h - c;
    P.style.visibility = v < .5 ? 'hidden' : 'visible';
    P.style.strokeDasharray = (v * k).toFixed(1) + ' ' + ((tot + 40) * k).toFixed(1); P.style.strokeDashoffset = (-c * k).toFixed(1);
    E.af.classList.toggle('on', h >= tot - 2);
    if (guion < 1 || pos !== y) pide(); else antes = 0;
  };
  const pide = () => { if (quieto) { if (ok) { P.style.strokeDasharray = 'none'; P.style.strokeDashoffset = '0'; P.style.visibility = 'visible'; E.af.classList.add('on'); } return; } if (!raf) raf = requestAnimationFrame(paso); };
  let rq = 0; const re = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; armar(); }); }, alto = () => { if (Math.abs(window.innerHeight - vh) > 140) re(); };
  const ro = new ResizeObserver(re); ro.observe(R); armar(); if (document.fonts) document.fonts.ready.then(re);
  if (!quieto) { window.addEventListener('scroll', pide, { passive: true }); window.addEventListener('resize', alto); }
  this.stop.push(() => { ro.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(rq); window.removeEventListener('scroll', pide); window.removeEventListener('resize', alto); R.classList.remove('lam'); });
}
}`;
export default {css,html,js};
