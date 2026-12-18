// 12 · Taller (3D). El software a la medida como oficio: un taller de piezas fotografiado con luz de día.
// Al bajar, las piezas sueltas del suelo (desorden) se agrupan por material (ordena), una pieza recorre un riel
// en bucle (automatiza) y la obra se ensambla y suma un nivel alrededor de la A (crece). La cámara da una vuelta
// completa en torno a la A y llega a ella antes de la solución. Clara, mate, con sombras reales y tarjetas de papel.
// Debajo, en 2D, el mismo idioma: axonometrías a trazo fino de cada caso y de la última pieza, la que pone el abogado.
import {C,logo,flecha,navS,casosS,confS,botones,pieS,kitS,problema,solucion,casos,decide,contacto,kicker,lead,etapas,etapasLead,APATH} from './comun.mjs';

const D2R=Math.PI/180, f1=n=>Math.round(n*10)/10, f3=n=>Math.round(n*1000)/1000;
// la A exacta del logo (APATH, 660 × 700)
const AP=(APATH.match(/-?[\d.]+/g)||[]).map(Number).reduce((a,n,i)=>(i%2?a[a.length-1].push(n):a.push([n]),a),[]);

// ---------- la obra: cada pieza con su medida, su lugar final, su nivel y si se queda en equipos modestos ----------
// t: l losa (piedra), b bloque (hueso), v varilla (negro), c cilindro (gris). y = cara inferior. a = giro en grados.
// n: 1 se arma con «automatiza», 2 es el nivel que suma «crece». e: 2 siempre, 1 desde gama media, 0 solo en equipos potentes.
const gira=(cx,cz,a,L)=>L.map(p=>{const s=Math.sin(a*D2R),c=Math.cos(a*D2R);return {...p,x:cx+p.x*c+p.z*s,z:cz-p.x*s+p.z*c,a:(p.a||0)+a}});
// todo sobre la grilla de la A (0° o 90°): el orden final se lee como obra, no como piezas sueltas
const OBRA0=[
 // pórtico atrás a la izquierda: el riel pasa por debajo
 ...gira(-3.15,-1.75,0,[
  {t:'b',w:.7,h:1.4,d:.7,x:-1.1,y:0,z:0,n:1,e:2},
  {t:'c',r:.17,h:1.4,x:1.1,y:0,z:0,n:1,e:2},
  {t:'v',w:2.75,h:.08,d:.08,x:0,y:1.4,z:0,n:1,e:2},
  {t:'l',w:3.1,h:.12,d:1.4,x:-.05,y:1.48,z:-.12,n:2,e:2},
  {t:'b',w:.62,h:.62,d:.62,x:-.85,y:1.6,z:-.3,n:2,e:0}]),
 // pabellón a la derecha: terraza escalonada, un bloque y un voladizo hacia el frente sobre una columna
 {t:'l',w:2.8,h:.2,d:2.0,x:3.4,y:0,z:-1.7,n:1,e:2},
 {t:'l',w:2.0,h:.2,d:1.4,x:3.7,y:.2,z:-2.0,n:1,e:2},
 {t:'l',w:1.3,h:.2,d:.9,x:4.0,y:.4,z:-2.25,n:2,e:2},
 {t:'b',w:.9,h:1.0,d:.6,x:4.1,y:.6,z:-2.4,n:2,e:2},
 {t:'l',w:1.8,h:.12,d:1.2,x:4.1,y:0,z:.6,n:1,e:1},
 {t:'c',r:.14,h:1.48,x:4.1,y:.12,z:.2,n:2,e:1},
 {t:'l',w:1.2,h:.12,d:3.2,x:4.1,y:1.6,z:-1.1,n:2,e:1},
 // montantes finos bajo el voladizo
 ...[.0,.18,.36].map(z=>({t:'v',w:.045,h:1.48,d:.045,x:4.62,y:.12,z:.08+z,n:2,e:0})),
 // columna alta atrás, entre el pórtico y la A
 {t:'c',r:.22,h:2.5,x:-.9,y:0,z:-3.4,n:2,e:1},
 // umbral: dos varillas en el suelo, paralelas a la base de la A
 {t:'v',w:4.2,h:.06,d:.06,x:.7,y:0,z:1.55,n:1,e:2},
 {t:'v',w:3.0,h:.06,d:.06,x:1.1,y:0,z:1.72,n:1,e:0},
 // pedestal con los papeles, ya en orden
 {t:'c',r:.55,h:.14,x:-1.85,y:0,z:2.35,n:1,e:1},
 ...[0,1,2,3,4,5].map(i=>({t:'b',w:.72,h:.032,d:.52,x:-1.85+[0,.02,-.015,.01,-.01,.015][i],y:.14+i*.032,z:2.35+[0,-.01,.015,0,.01,-.012][i],a:[0,3,-2,1.5,-1,2.5][i],n:2,e:i<2?1:0}))];
const OBRA=OBRA0.map(p=>{const o={t:p.t,x:f3(p.x),y:f3(p.y+p.h/2),z:f3(p.z),a:f1(p.a||0),n:p.n,e:p.e,h:p.h};if(p.t==='c')o.r=p.r;else{o.w=p.w;o.d=p.d}return o});
// el riel: un óvalo en el suelo que atraviesa el pórtico (centro, medio largo, radio, giro)
const RIEL={x:-3.15,z:-.25,l:2.45,r:.45,a:0};
// dónde se agrupa cada material al ordenar (x, z, giro, radio libre)
// a la derecha de la A, lejos de la obra: losas de canto en atril, bloques y papeles, varillas en atado, cilindros de pie
const GR={l:[7.0,-2.0,0,2.7],v:[5.9,2.9,90,2.3],b:[2.9,3.7,8,2.0],c:[3.2,-4.7,0,1.5]};
// cámara por capítulo: giro, altura (grados), distancia, mira (x, y, z) y corrimiento horizontal (lado libre de la tarjeta).
// Una vuelta completa: empieza y termina en la misma toma, primero en desorden y al final con la obra hecha.
const KD=[[-40,24,18.5,.6,.8,.8,.16],[15,18,14.5,.2,.7,1.2,-.16],[50,8,8.6,0,1.6,0,.15],[130,30,19,3.6,.5,-.6,-.15],[215,27,15.5,-2.3,.6,-1,.15],[320,23,19.5,.4,1.1,-.7,-.1]];
// celular: lo mismo, más lejos y con el motivo arriba (la tarjeta va abajo)
const KM=[[-40,26,17,.4,.8,.6,.15],[15,20,14.5,.2,.6,1,.15],[50,10,9,0,1.5,0,.14],[130,32,18,3.2,.5,-.6,.15],[215,28,15,-2.1,.6,-.9,.15],[320,25,17.5,.4,1.1,-.7,.15]];

// ---------- axonometría a trazo (se genera al construir: versión sin WebGL y figuras 2D) ----------
const COL={b:['#FBFAF7','#F3F1EC','#D9D5CA'],l:['#F3F1EC','#E6E3DA','#D9D5CA'],v:['#111113','#111113','#111113'],c:['#A5A3A0','#6B6A68','#6B6A68']};
const LUZ=[.643,.669,-.372];
function axo(items,{th=-32,el=30,k=60,pad=16,cls='',aria='aria-hidden="true"'}={}){
 const s=Math.sin(th*D2R),c=Math.cos(th*D2R),se=Math.sin(el*D2R),ce=Math.cos(el*D2R);
 const RR=[c,0,-s],UU=[-s*se,ce,-c*se],VV=[s*ce,se,c*ce];
 const dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], P=p=>[dt(p,RR)*k,-dt(p,UU)*k];
 const som=p=>[p[0]-LUZ[0]*p[1]/LUZ[1],0,p[2]-LUZ[2]*p[1]/LUZ[1]];
 const bb=[1e9,1e9,-1e9,-1e9], mide=q=>{bb[0]=Math.min(bb[0],q[0]);bb[1]=Math.min(bb[1],q[1]);bb[2]=Math.max(bb[2],q[0]);bb[3]=Math.max(bb[3],q[1])};
 const poli=a=>{a.forEach(mide);return 'M'+a.map(q=>f1(q[0])+' '+f1(q[1])).join('L')+'Z'};
 const hull=Q=>{const p=Q.map(q=>[q[0],q[2]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
  for(const q of p){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}
  for(const q of p.slice().reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}
  return lo.slice(0,-1).concat(up.slice(0,-1)).map(q=>[q[0],0,q[1]])};
 const sombras=[],suelo=[],cuerpos=[],encima=[];
 const esquinas=o=>{const cs=Math.cos((o.a||0)*D2R),sn=Math.sin((o.a||0)*D2R),Q=[];for(let i=0;i<8;i++){const lx=(i&4?1:-1)*o.w/2,ly=(i&2?1:-1)*o.h/2,lz=(i&1?1:-1)*o.d/2;Q.push([o.x+lx*cs+lz*sn,o.y+ly,o.z-lx*sn+lz*cs])}return Q};
 const CARAS=[[[0,1,3,2],[-1,0,0]],[[4,5,7,6],[1,0,0]],[[2,3,7,6],[0,1,0]],[[0,2,6,4],[0,0,-1]],[[1,3,7,5],[0,0,1]]];
 for(const o of items){
  if(o.t==='riel'){suelo.push(`<path d="${poli(o.pts.map(q=>P([q[0],.03,q[1]])))}" fill="none" stroke="#111113" stroke-width="1.4" vector-effect="non-scaling-stroke"></path>`);continue}
  if(o.t==='guia'){const a=P(o.a),b=P(o.b);mide(a);mide(b);encima.push(`<path d="M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}" stroke="#E0432B" stroke-width="1" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"></path>`);continue}
  if(o.t==='A'){const sc=o.alto/700,pts=AP.map(q=>[o.x+(q[0]-330)*sc,o.y+(700-q[1])*sc,o.z]);
   sombras.push(`<path d="${poli(pts.map(q=>P(som(q))))}"></path>`);
   cuerpos.push([dt([o.x,o.y+o.alto/2,o.z],VV),`<path d="${poli(pts.map(P))}" fill="#E0432B"></path>`]);continue}
  if(o.t==='c'){const ct=P([o.x,o.y+o.h/2,o.z]),cb=P([o.x,o.y-o.h/2,o.z]),rx=o.r*k,ry=o.r*se*k,cc=COL[o.m||'c'];
   const ring=[];for(let i=0;i<24;i++){const a=i/24*Math.PI*2;ring.push([o.x+Math.cos(a)*o.r,o.y-o.h/2,o.z+Math.sin(a)*o.r],[o.x+Math.cos(a)*o.r,o.y+o.h/2,o.z+Math.sin(a)*o.r])}
   sombras.push(`<path d="${poli(hull(ring.map(som)).map(P))}"></path>`);mide([cb[0]-rx,cb[1]+ry]);mide([ct[0]+rx,ct[1]-ry]);
   cuerpos.push([dt([o.x,o.y,o.z],VV)+2*(o.y-o.h/2)+(o.o||0),`<path d="M${f1(ct[0]-rx)} ${f1(ct[1])}L${f1(cb[0]-rx)} ${f1(cb[1])}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(cb[0]+rx)} ${f1(cb[1])}L${f1(ct[0]+rx)} ${f1(ct[1])}Z" fill="${cc[1]}"></path><ellipse cx="${f1(ct[0])}" cy="${f1(ct[1])}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${cc[0]}"></ellipse>`]);continue}
  // caja (o pila de hojas con sus juntas, o el hueco de la pieza que falta)
  const Q=esquinas(o),cs=Math.cos((o.a||0)*D2R),sn=Math.sin((o.a||0)*D2R),falta=o.m==='falta',cc=COL[o.m]||COL.l;let g='';
  if(!falta&&!o.flota)sombras.push(`<path d="${poli(hull(Q.map(som)).map(P))}"></path>`);
  if(o.flota){const yb=o.y-o.h/2;sombras.push(`<path d="${poli(hull(Q.map(q=>[q[0],q[1]-yb,q[2]]).map(som)).map(P))}"></path>`)}
  for(const [ix,n] of CARAS){const nw=[n[0]*cs+n[2]*sn,n[1],-n[0]*sn+n[2]*cs];if(dt(nw,VV)<=1e-6)continue;
   const d=poli(ix.map(i=>P(Q[i])));
   if(falta){encima.push(`<path d="${d}" fill="none" stroke="#E0432B" stroke-width="1" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"></path>`);continue}
   g+=`<path d="${d}" fill="${n[1]?cc[0]:dt(nw,LUZ)>0?cc[1]:cc[2]}"></path>`;
   if(o.capas&&!n[1]){const b=ix.filter(i=>!(i&2));for(let j=1;j<o.capas;j++){const f=j/o.capas,L=b.map(i=>{const p0=P(Q[i]),p1=P(Q[i+2]);return [p0[0]+(p1[0]-p0[0])*f,p0[1]+(p1[1]-p0[1])*f]});g+=`<path d="M${f1(L[0][0])} ${f1(L[0][1])}L${f1(L[1][0])} ${f1(L[1][1])}" fill="none"></path>`}}}
  if(g)cuerpos.push([dt([o.x,o.y,o.z],VV)+2*(o.y-o.h/2)+(o.flota?50:0)+(o.o||0),g]);
 }
 cuerpos.sort((a,b)=>a[0]-b[0]);
 const w=bb[2]-bb[0]+pad*2,h=bb[3]-bb[1]+pad*2;
 return `<svg class="${cls}" viewBox="${f1(bb[0]-pad)} ${f1(bb[1]-pad)} ${f1(w)} ${f1(h)}" ${aria}><g fill="#E6E3DA">${sombras.join('')}</g>${suelo.join('')}<g stroke="#111113" stroke-width="1" stroke-linejoin="round" vector-effect="non-scaling-stroke">${cuerpos.map(c=>c[1]).join('')}</g>${encima.join('')}</svg>`;
}
const caja=(m,x,y,z,w,h,d,a=0,extra={})=>({t:'caja',m,x,y:y+h/2,z,w,h,d,a,...extra});
// el riel como polilínea
const rielPts=()=>{const P=[],L1=2*RIEL.l,Lc=Math.PI*RIEL.r,Lt=2*L1+2*Lc;for(let i=0;i<96;i++){let s=i/96*Lt,lx,lz;
 if(s<L1){lx=RIEL.r;lz=RIEL.l-s}else if((s-=L1)<Lc){const f=s/RIEL.r;lx=RIEL.r*Math.cos(f);lz=-RIEL.l-RIEL.r*Math.sin(f)}else if((s-=Lc)<L1){lx=-RIEL.r;lz=-RIEL.l+s}else{s-=L1;const f=s/RIEL.r;lx=-RIEL.r*Math.cos(f);lz=RIEL.l+RIEL.r*Math.sin(f)}
 P.push([RIEL.x+lx,RIEL.z+lz])}return P};
// versión sin WebGL: la obra terminada, quieta
const obraAxo=axo([...OBRA.map(p=>p.t==='c'?{t:'c',m:'c',x:p.x,y:p.y,z:p.z,r:p.r,h:p.h}:{t:'caja',m:p.t,x:p.x,y:p.y,z:p.z,w:p.w,h:p.h,d:p.d,a:p.a}),
 {t:'riel',pts:rielPts()},caja('v',RIEL.x-RIEL.r,.06,RIEL.z+RIEL.l*.4,.3,.07,.46),caja('b',RIEL.x-RIEL.r,.13,RIEL.z+RIEL.l*.4,.26,.26,.26),
 {t:'A',x:0,y:0,z:0,alto:3.2}],{cls:'axo',k:56});
// casos: la carpeta de títulos (una inscripción falta y se repone) y las causas en pilas iguales, al día
const titulosAxo=axo([
 ...[0,1,2,3,4,5].map(i=>caja(i===3?'falta':'l',i*.56,0,0,.5,.3+i*.26,1.2)),
 caja('b',3*.56,2.75,0,.5,.3+3*.26,1.2,0,{flota:1}),
 {t:'guia',a:[3*.56-.25,2.75,.6],b:[3*.56-.25,.3+3*.26+.04,.6]},{t:'guia',a:[3*.56+.25,2.75,-.6],b:[3*.56+.25,.3+3*.26+.04,-.6]}],{k:62,cls:'fx'});
const fraudeAxo=axo([
 ...[[0,0,4],[1.3,.4,-5],[2.5,-.2,3],[.75,1.65,-3],[2.0,1.55,6]].map(([x,z,a])=>caja('b',x,0,z,.92,.72,.64,a,{capas:9})),
 caja('v',1.25,0,2.85,3.6,.06,.06,-7)],{k:58,cls:'fx'});
// la última pieza: la pone el abogado
const decideAxo=axo([
 caja('b',0,0,0,3.0,.16,1.9,0),
 {t:'c',m:'c',x:-1.15,y:.16+.6,z:-.55,r:.16,h:1.2,o:5},
 caja('b',.95,.16,-.45,.7,1.2,.7,0,{o:5}),
 caja('v',-.1,1.36,-.5,2.6,.08,.08,0,{o:6}),
 caja('falta',-.05,1.44,-.45,2.7,.12,1.3),
 caja('b',-.05,2.5,-.45,2.7,.12,1.3,0,{flota:1}),
 {t:'guia',a:[-1.4,2.5,.2],b:[-1.4,1.56,.2]},{t:'guia',a:[1.3,2.5,.2],b:[1.3,1.56,.2]}],{k:64,cls:'fx'});

const fig=i=>`<figure class="fg" role="img" aria-label="${i===0?'Axonometría: la historia de una propiedad como escalones en orden; falta uno y la pieza que falta baja a su lugar.':'Axonometría: pilas de causas casi iguales, todas a la misma altura, junto a una regla negra: el mismo criterio para cada una.'}">${i===0?titulosAxo:fraudeAxo}</figure>`;
const pz=i=>`<span class="pz" aria-hidden="true">${[0,1,2].map(j=>`<i${j===i?' class="on"':''}></i>`).join('')}</span>`;
const etapa=(i,cab)=>{const e=etapas[i];return `<section class="ch ${i===1?'iz':'de'}"><div class="t rv">${cab?`<p class="k">Cómo trabajamos</p><h2>${etapasLead}</h2>`:`<p class="k">Cómo trabajamos</p>`}<div class="et">${pz(i)}<p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></div></div></section>`};

const css=kitS+`
.r{background:#F3F1EC;color:#111113}.r a:focus-visible{outline:2px solid #E0432B;outline-offset:4px}
.nav{position:absolute;top:0;left:0;right:0;z-index:5}
.btn{background:#111113;color:#F3F1EC}.btn:hover{background:#333336}.btn.sec{background:transparent;color:#111113;box-shadow:inset 0 0 0 1px #111113}.btn.sec:hover{background:transparent;box-shadow:inset 0 0 0 2px #111113}
.k{font-size:13px;font-weight:600;line-height:1.4;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}
.esc{position:fixed;left:0;top:0;width:100%;height:100%;z-index:0;background:#F3F1EC;overflow:hidden}
.gl{display:block;width:100%;height:100%}.axo{display:none}
.sin3d .gl{display:none}.sin3d .axo{display:block;position:absolute;right:2%;top:50%;width:min(50vw,860px);height:auto;transform:translateY(-46%)}
.relato{position:relative;z-index:1}
.ch{position:relative;min-height:calc(var(--alto,900px)*1.15);display:flex;align-items:center;padding:112px 40px;pointer-events:none}.ch.de{justify-content:flex-end}
.ch.hero{min-height:var(--alto,900px);align-items:flex-end;padding-bottom:48px}
.t{pointer-events:auto;width:100%;max-width:468px;background:#FBFAF7;border-radius:4px;padding:36px 40px 40px;box-shadow:0 0 0 1px rgba(17,17,19,.06),0 1px 2px rgba(17,17,19,.08),0 24px 48px -24px rgba(17,17,19,.32)}
.hero .t{max-width:600px;padding:40px 44px 44px}
.hero h1{margin-top:20px;font-size:clamp(56px,5.4vw,80px);line-height:.98;letter-spacing:-.045em}.ln{display:block}
.ld{margin-top:24px;font-size:19px;line-height:1.5;max-width:28em}
.ac{display:flex;flex-wrap:wrap;align-items:center;gap:16px 28px;margin-top:32px}.baja{display:flex;align-items:center;gap:12px;font-size:14px;line-height:1.4;color:#6B6A68}.baja i{display:block;width:32px;height:1px;background:#6B6A68}
.t h2{margin-top:16px;font-weight:300;font-size:clamp(34px,3vw,44px);line-height:1.04;letter-spacing:-.035em}
.t>p:not(.k){margin-top:20px;font-size:18px;line-height:1.5}
.et{margin-top:28px;padding-top:24px;border-top:1px solid #D9D5CA}.et:first-of-type:nth-child(2){margin-top:20px}
.pz{display:flex;gap:6px;margin-bottom:20px}.pz i{display:block;width:22px;height:6px;border-radius:1px;background:#D9D5CA}.pz i.on{background:#111113}
.et .v{font-weight:300;font-size:56px;line-height:1;letter-spacing:-.045em}.et h3{margin-top:16px;font-size:19px;line-height:1.35;font-weight:600}.et p:last-child{margin-top:8px;font-size:17px;line-height:1.5}
.w{max-width:1280px;margin:0 auto;padding:0 40px}
.cas,.dec,.con,.pie{position:relative;z-index:1}
.cas{background:#F3F1EC;padding:168px 0 152px}
.cab{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:end}.cab>div{grid-column:1/span 7}.cab>p{grid-column:9/span 4;font-size:18px;line-height:1.5;color:#6B6A68}
.sec2{margin-top:16px;font-weight:300;font-size:clamp(44px,5vw,76px);line-height:1;letter-spacing:-.045em}
.cas .cs{margin-top:96px;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px}.cas .cs li{grid-column:1/span 5}.cas .cs li+li{grid-column:7/span 5;margin-top:128px}
.fg{margin:0 0 32px;height:300px;display:flex;align-items:flex-end;border-bottom:1px solid #D9D5CA;padding-bottom:24px}.fg svg{width:auto;max-width:100%;height:100%}
.cas .cs .k{color:#6B6A68;letter-spacing:.12em;font-size:13px}.cas .cs h3{font-size:24px}.cas .cs p:not(.k){margin-top:10px;font-size:18px;line-height:1.5;max-width:28em}
.dec{background:#E6E3DA;padding:160px 0 144px}
.dg{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:center}.dg .tx{grid-column:1/span 5}.dg .tx>p:not(.k){margin-top:24px;font-size:19px;line-height:1.5;max-width:26em}.dg figure{grid-column:7/span 6;margin:0}.dg figure svg{width:100%;height:auto;max-height:420px}
.dec .k2{margin-top:128px}.dec .conf{margin-top:24px}.dec .conf li{border-top:1px solid #111113;padding-top:20px}.dec .conf b{font-size:19px}.dec .conf span{font-size:17px;color:#6B6A68;line-height:1.5;margin-top:6px}
.con{background:#F3F1EC;padding:176px 0 168px}.con h2{font-weight:300;font-size:clamp(56px,7.6vw,128px);line-height:.96;letter-spacing:-.05em;max-width:9.5em}.con p{margin-top:32px;font-size:20px;line-height:1.5;max-width:28em}.con .bts{margin-top:40px}
.pie{background:#F3F1EC;padding:0 40px 40px}.pie .pg{max-width:1200px;margin:0 auto;border-top:1px solid #D9D5CA;padding-top:56px}.pie .cp{max-width:1200px;margin:48px auto 0;color:#6B6A68;opacity:1}.pie .ds{color:#6B6A68;opacity:1}
.anim .rv{opacity:0;transform:translateY(28px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}.anim .rv.in{opacity:1;transform:none}
.quieta .ch.de{justify-content:flex-start}
.lienzo .esc{position:relative;height:960px}
.lienzo .relato{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;align-items:start;max-width:1360px;margin:0 auto;padding:120px 40px 48px}
.lienzo .ch{min-height:0;padding:0;display:block;pointer-events:auto}.lienzo .ch.hero{min-height:0}.lienzo .t{max-width:none}
.lienzo .hero{position:absolute;left:0;right:0;top:-960px;height:960px;display:flex;align-items:flex-end;padding:0 40px 48px}.lienzo .hero .t{max-width:600px;height:auto}
.lienzo .relato>.ch:nth-child(2){grid-column:1/span 5}.lienzo .relato>.ch:nth-child(3){grid-column:7/span 5;margin-top:96px}
.lienzo #como-trabajamos{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:72px;align-items:end}
@media(max-width:860px){
.ch{min-height:calc(var(--alto,800px)*1.1);align-items:flex-end;padding:96px 16px 24px}.ch.de{justify-content:flex-start}.ch.hero{min-height:var(--alto,800px);padding-bottom:16px}
.t,.hero .t{max-width:none;padding:28px 24px 30px}.hero h1{margin-top:16px;font-size:46px;line-height:1}.ld{margin-top:18px;font-size:17px}.ac{margin-top:24px}.baja{display:none}
.t h2{font-size:32px}.t>p:not(.k){font-size:17px;margin-top:16px}.et{margin-top:22px;padding-top:20px}.et .v{font-size:44px}.et h3{font-size:18px;margin-top:12px}.et p:last-child{font-size:16px}.pz{margin-bottom:16px}
.sin3d .axo{right:0;left:0;top:96px;width:100%;transform:none;padding:0 16px}
.w{padding:0 20px}.cas{padding:96px 0 88px}.cab{display:block}.cab>p{margin-top:20px;font-size:17px}.sec2{font-size:42px}
.cas .cs{display:block;margin-top:56px}.cas .cs li+li{margin-top:72px}.fg{height:220px;margin-bottom:24px}.cas .cs h3{font-size:22px}.cas .cs p:not(.k){font-size:17px}
.dec{padding:96px 0 88px}.dg{display:block}.dg figure{margin-top:48px}.dg .tx>p:not(.k){font-size:17px}.dec .k2{margin-top:80px}.dec .conf{display:grid;gap:24px}
.con{padding:104px 0 96px}.con h2{font-size:50px;line-height:1}.con p{font-size:18px;margin-top:24px}.con .bts{margin-top:32px}
.pie{padding:0 20px 32px}
.lienzo .esc{height:520px}.lienzo .relato{display:block;padding:24px 16px 96px}.lienzo .ch{margin-top:24px}.lienzo .hero{position:relative;top:0;height:auto;padding:0;margin-top:0}.lienzo .relato>.ch:nth-child(3){margin-top:24px}.lienzo #como-trabajamos{display:block;margin-top:0}}`;

const html=`<div class="r" id="inicio">
${navS(logo(C.negro,C.b))}
<div class="esc" ref="{{ esc }}" role="img" aria-label="Maqueta en 3D: piezas de piedra, hueso, negro y gris sueltas en el suelo que, al bajar, se ordenan por material, pasan por un riel y se ensamblan en una obra escalonada alrededor de la A de Macte.">
<canvas class="gl" ref="{{ gl }}" aria-hidden="true"></canvas>
${obraAxo}
</div>
<main class="relato" ref="{{ relato }}">
<section class="ch iz hero"><div class="t rv"><p class="k">${kicker}</p><h1><span class="ln">Cada pieza,</span><span class="ln">en su lugar.</span></h1><p class="ld">${lead}</p><div class="ac"><a class="btn" href="#contacto">Conversemos ${flecha}</a><p class="baja" aria-hidden="true"><i></i>Baja y mira cómo se arma</p></div></div></section>
<section class="ch de"><div class="t rv"><p class="k">Hoy</p><h2>${problema.t}</h2><p>${problema.p}</p></div></section>
<section class="ch iz"><div class="t rv"><p class="k">Lo que hacemos</p><h2>${solucion.t}</h2><p>${solucion.p}</p></div></section>
<div id="como-trabajamos">${etapa(0,true)}${etapa(1)}${etapa(2)}</div>
</main>
<section class="cas" id="casos"><div class="w"><div class="cab rv"><div><p class="k">Casos</p><h2 class="sec2">${casos.t}</h2></div><p>${casos.p}</p></div>${casosS(fig)}</div></section>
<section class="dec"><div class="w"><div class="dg"><div class="tx rv"><p class="k">El abogado decide</p><h2 class="sec2">${decide.t}</h2><p>${decide.p}</p></div><figure class="rv" role="img" aria-label="Axonometría: la obra casi terminada; la última pieza espera sobre su lugar. La pone el abogado.">${decideAxo}</figure></div>
<p class="k k2">Confidencialidad</p>${confS()}</div></section>
<section class="con" id="contacto"><div class="w rv"><h2>${contacto.t}</h2><p>${contacto.p}</p>${botones()}</div></section>
${pieS(logo(C.negro,C.b))}
</div>`;

const js=`class Component extends DCLogic {
renderVals() {
  if (!this.el) { const e = this.el = {}; const r = (k) => (n) => { if (n) e[k] = n; }; this.rv = { esc: r('esc'), gl: r('gl'), relato: r('relato') }; }
  return this.rv;
}
componentDidMount() {
  this.stop = []; const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const go = () => { this.stop.forEach((f) => f()); this.stop = []; const q = mq.matches; this.modo(q); this.textos(q); this.escena(q); };
  this.go = go;
  // en el canvas de diseño Three puede llegar después del montaje: se espera hasta 5 s
  const ya = () => { if (window.THREE || (this.esp = (this.esp || 0) + 1) > 50) go(); else this.tt = setTimeout(ya, 100); }; ya(); mq.addEventListener('change', go); this.fin = () => { clearTimeout(this.tt); mq.removeEventListener('change', go); };
}
componentWillUnmount() { this.stop.forEach((f) => f()); this.stop = []; if (this.fin) this.fin(); if (this.R) { this.R.dispose(); this.R.forceContextLoss(); this.R = null; } }
// modo canvas (ventana más alta que 2000 px: no hay scroll) y alto de cada capítulo en px, sin vh
modo(q) {
  const raiz = this.el.relato.closest('.r'); let lz = innerHeight > 2000, w = innerWidth, h = innerHeight;
  const pon = () => { raiz.classList.toggle('lienzo', lz); raiz.classList.toggle('quieta', q); raiz.style.setProperty('--alto', Math.max(560, Math.min(1400, h)) + 'px'); };
  pon();
  const rs = () => { if ((innerHeight > 2000) !== lz) { this.go(); return; } if (innerWidth !== w || Math.abs(innerHeight - h) > 140) { w = innerWidth; h = innerHeight; pon(); } };
  addEventListener('resize', rs); this.stop.push(() => removeEventListener('resize', rs));
}
textos(q) {
  const raiz = this.el.relato.closest('.r'), rv = Array.from(raiz.querySelectorAll('.rv'));
  if (q || raiz.classList.contains('lienzo') || !('IntersectionObserver' in window)) { raiz.classList.remove('anim'); return; }
  raiz.classList.add('anim');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  rv.forEach((n) => io.observe(n));
  this.stop.push(() => { io.disconnect(); raiz.classList.remove('anim'); rv.forEach((n) => n.classList.remove('in')); });
}
escena(q) {
  const T = window.THREE, el = this.el, rel = el.relato, raiz = rel.closest('.r'), esc = el.esc, cv = el.gl, lz = raiz.classList.contains('lienzo');
  const sin = () => raiz.classList.add('sin3d');
  if (!T || !cv) { sin(); return; }
  let R = this.R;
  if (!R) { try { R = this.R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) { sin(); return; } }
  const gl = R.getContext(); if (!gl || (gl.isContextLost && gl.isContextLost())) { sin(); return; }
  raiz.classList.remove('sin3d');
  // calidad por capas: render por software (0), celular o pocos núcleos (1), equipo potente (2)
  let nom = ''; try { const ex = gl.getExtension('WEBGL_debug_renderer_info'); nom = String(gl.getParameter(ex ? ex.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || ''); } catch (e) {}
  const lento = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(nom), nuc = navigator.hardwareConcurrency || 4;
  const niv = lento ? 0 : innerWidth < 760 || nuc <= 4 ? 1 : 2;
  R.setPixelRatio(Math.min(niv ? 1.5 : 1, window.devicePixelRatio || 1));
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.NoToneMapping;
  R.shadowMap.enabled = true; R.shadowMap.type = niv ? T.PCFSoftShadowMap : T.PCFShadowMap;
  const D2R = Math.PI / 180, PI2 = Math.PI * 2, UP = new T.Vector3(0, 1, 0), EX = new T.Vector3(1, 0, 0), EZ = new T.Vector3(0, 0, 1);
  const cl = (v) => v < 0 ? 0 : v > 1 ? 1 : v, seg = (v, a, b) => cl((v - a) / (b - a)), sm = (u) => u * u * (3 - 2 * u), mix = (a, b, u) => a + (b - a) * u;
  const ez = (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  let sd = 11; const rn = () => { sd = sd + 0x6D2B79F5 | 0; let x = Math.imul(sd ^ sd >>> 15, 1 | sd); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  const lin = (h) => new T.Color(h).convertSRGBToLinear(), HUESO = new T.Color('#F3F1EC'), geos = [], mats = [];
  const S = new T.Scene(); S.background = HUESO; S.fog = new T.Fog(HUESO, 40, 95);
  const cam = new T.PerspectiveCamera(30, 1, .5, 240);
  // luz de día: cielo hemisférico de relleno y un sol cálido; sin tone mapping, para que cada plano quede en su color de paleta
  const HI = .68, KI = .48, KC = new T.Color('#FFF8EF'), LD = new T.Vector3(${LUZ.join(', ')}).normalize();
  const cielo = new T.HemisphereLight(0xffffff, new T.Color('#D9D5CA'), HI), sol = new T.DirectionalLight(KC, KI);
  sol.position.copy(LD).multiplyScalar(30); S.add(cielo, sol, sol.target);
  const smz = niv === 2 ? 2048 : 1024; sol.castShadow = true; sol.shadow.mapSize.set(smz, smz);
  const scm = sol.shadow.camera; scm.left = scm.bottom = -11.5; scm.right = scm.top = 11.5; scm.near = 12; scm.far = 50; scm.updateProjectionMatrix();
  sol.shadow.bias = -.0005; sol.shadow.normalBias = .025;
  // suelo hueso: con la luz directa queda exacto en #F3F1EC, así se funde con la página; las sombras lo oscurecen
  const hl = lin('#F3F1EC'), den = (k) => HI + KI * k * LD.y;
  const suelo = new T.Mesh(new T.PlaneGeometry(260, 260), new T.MeshLambertMaterial({ color: new T.Color(Math.min(1, hl.r / den(KC.r)), Math.min(1, hl.g / den(KC.g)), Math.min(1, hl.b / den(KC.b))) }));
  suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; S.add(suelo); geos.push(suelo.geometry); mats.push(suelo.material);
  // piezas con bisel: cajas extruidas de esquinas suaves y cilindros torneados con chaflán
  const caja = (w, h, d, b) => {
    const x = w / 2 - b, z = d / 2 - b, r = Math.min(b, x * .9, z * .9), s = new T.Shape();
    s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.quadraticCurveTo(x, -z, x, -z + r); s.lineTo(x, z - r); s.quadraticCurveTo(x, z, x - r, z); s.lineTo(-x + r, z); s.quadraticCurveTo(-x, z, -x, z - r); s.lineTo(-x, -z + r); s.quadraticCurveTo(-x, -z, -x + r, -z);
    const g = new T.ExtrudeGeometry(s, { depth: Math.max(.001, h - 2 * b), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 1, curveSegments: 2 });
    g.rotateX(-Math.PI / 2); g.translate(0, b - h / 2, 0); geos.push(g); return g;
  };
  const cil = (r, h, b) => { const y = h / 2, P = [[0, -y], [r - b, -y], [r - b, -y], [r, b - y], [r, b - y], [r, y - b], [r, y - b], [r - b, y], [r - b, y], [0, y]].map((p) => new T.Vector2(p[0], p[1])); const g = new T.LatheGeometry(P, niv ? 48 : 28); geos.push(g); return g; };
  const MT = { l: ['#E6E3DA', .92], b: ['#F3F1EC', .9], v: ['#111113', .55], c: ['#6B6A68', .8] }, mat = {};
  for (const k in MT) { mat[k] = new T.MeshStandardMaterial({ color: lin(MT[k][0]), roughness: MT[k][1], metalness: 0 }); mats.push(mat[k]); }
  // la A, extruida desde el trazado exacto del logo; caras en bermellón fijo, cantos con luz
  const AP = ${JSON.stringify(AP)}, sA = 3.2 / 700, sh = new T.Shape();
  AP.forEach((p, i) => { const X = (p[0] - 330) * sA, Y = (700 - p[1]) * sA; if (i) sh.lineTo(X, Y); else sh.moveTo(X, Y); }); sh.closePath();
  const ag = new T.ExtrudeGeometry(sh, { depth: .52, bevelEnabled: true, bevelThickness: .02, bevelSize: .016, bevelSegments: 1, curveSegments: 1 }); ag.translate(0, .016, -.26); geos.push(ag);
  const caraA = new T.MeshBasicMaterial({ color: lin('#E0432B') }), ladoA = new T.MeshStandardMaterial({ color: lin('#E0432B'), roughness: .75, metalness: 0 }); mats.push(caraA, ladoA);
  const Am = new T.Mesh(ag, [caraA, ladoA]); Am.castShadow = true; Am.receiveShadow = true; S.add(Am);
  // piezas: menos en equipos modestos
  const P = ${JSON.stringify(OBRA)}.filter((p) => p.e >= 2 - niv);
  P.forEach((p) => {
    p.m = new T.Mesh(p.t === 'c' ? cil(p.r, p.h, .018) : caja(p.w, p.h, p.d, p.t === 'v' ? .01 : p.t === 'l' ? .018 : .022), mat[p.t]);
    p.m.castShadow = p.m.receiveShadow = true; S.add(p.m);
    p.F = { p: new T.Vector3(p.x, p.y, p.z), q: new T.Quaternion().setFromAxisAngle(UP, p.a * D2R) };
  });
  // orden de armado: primero el nivel, después de abajo hacia arriba y en el sentido del giro
  const kb = (p) => p.n * 1000 + (p.y - p.h / 2) * 100 + (Math.atan2(p.x, p.z) + Math.PI) / 7;
  const M4 = new T.Matrix4(), yq = (a) => new T.Quaternion().setFromAxisAngle(UP, a);
  const medio = (p, q) => { M4.makeRotationFromQuaternion(q); const e = M4.elements; if (p.t === 'c') { const ry = Math.abs(e[5]); return ry * p.h / 2 + p.r * Math.sqrt(Math.max(0, 1 - ry * ry)); } return Math.abs(e[1]) * p.w / 2 + Math.abs(e[5]) * p.h / 2 + Math.abs(e[9]) * p.d / 2; };
  const tendida = (p) => { if (p.t === 'c') return new T.Quaternion(); const m = Math.max(p.w, p.h, p.d); return m === p.h ? new T.Quaternion().setFromAxisAngle(EZ, Math.PI / 2) : m === p.d ? yq(Math.PI / 2) : new T.Quaternion(); };
  // ordena: cada material en su grupo suelto (losas apiladas, bloques juntos, varillas en atado, cilindros de pie)
  const GR = ${JSON.stringify(GR)}, lleva = (g, a, lx, lz) => [g[0] + lx * Math.cos(a) + lz * Math.sin(a), g[1] - lx * Math.sin(a) + lz * Math.cos(a)];
  for (const t in GR) {
    const g = GR[t], a = g[2] * D2R, L = P.filter((p) => p.t === t);
    // losas de canto, como carpetas en un atril: se puede sacar cualquiera sin desarmar las otras
    // losas en pilas ordenadas: lo que se arma al final abajo, lo primero arriba; ninguna pila se desarma desde abajo
    if (t === 'l') { const pil = [], lg = (p) => Math.max(p.w, p.d), co = (p) => Math.min(p.w, p.d);
      L.sort((u, v) => kb(v) - kb(u)).forEach((p) => { const s = pil.find((s) => { const o = s[s.length - 1]; return lg(o) >= lg(p) - .1 && co(o) >= co(p) - .3; }); if (s) s.push(p); else pil.push([p]); });
      let z = -pil.reduce((s, k) => s + co(k[0]) + .32, -.32) / 2;
      pil.forEach((k) => { const an = co(k[0]); z += an / 2; let y = 0; k.forEach((p) => { const o = lleva(g, a, (rn() - .5) * .1, z + (rn() - .5) * .08); p.O = { p: new T.Vector3(o[0], y + p.h / 2, o[1]), q: yq(a + (p.w < p.d ? Math.PI / 2 : 0) + (rn() - .5) * .05) }; y += p.h; }); z += an / 2 + .32; }); }
    if (t === 'v') L.sort((u, v) => Math.max(v.w, v.h) - Math.max(u.w, u.h)).forEach((p, k) => { const q = yq(a + (rn() - .5) * .03).multiply(tendida(p)), o = lleva(g, a, (rn() - .5) * .16, (k - (L.length - 1) / 2) * .17); p.O = { p: new T.Vector3(o[0], medio(p, q), o[1]), q }; });
    // bloques de pie, sueltos; los papeles en una pila (el de más arriba en la obra va abajo, para que salga último)
    if (t === 'b') { const bl = L.filter((p) => p.h >= .1).sort((u, v) => v.h - u.h), ho = L.filter((p) => p.h < .1).sort((u, v) => kb(v) - kb(u)), pos = []; let x = 0, y = 0;
      bl.forEach((p, k) => { pos.push([p, x + p.w / 2, (k % 2 ? .38 : -.18) + (rn() - .5) * .08, 0]); x += p.w + .24; });
      ho.forEach((p) => { pos.push([p, x + .3 + (rn() - .5) * .03, (rn() - .5) * .03, y]); y += p.h; });
      const cx = (x + .6) / 2; pos.forEach(([p, lx, lz, ly]) => { const o = lleva(g, a, lx - cx, lz); p.O = { p: new T.Vector3(o[0], ly + p.h / 2, o[1]), q: yq(a + (rn() - .5) * .06) }; }); }
    if (t === 'c') { let cx = 0; L.sort((u, v) => v.h - u.h).forEach((p, k) => { const lx = cx + p.r; cx += 2 * p.r + .24; const o = lleva(g, a, lx - .9, (k % 2 ? .32 : -.1) + (rn() - .5) * .08); p.O = { p: new T.Vector3(o[0], p.h / 2, o[1]), q: yq(rn() * PI2) }; }); }
  }
  // desorden: sueltas en el suelo, cada una apoyada sobre una cara cualquiera y en un ángulo propio
  const rad = (p) => p.t === 'c' ? Math.max(p.r, p.h / 2) : Math.max(p.w, p.h, p.d) / 2, hechos = [], R0 = 2.7, R1 = innerWidth < 760 ? 7 : 8;
  P.slice().sort((u, v) => rad(v) - rad(u)).forEach((p) => {
    const ra = rad(p); let x = 0, z = 0;
    for (let n = 0; n < 400; n++) {
      const an = rn() * PI2, rr = Math.sqrt(mix(R0 * R0, R1 * R1, rn())); x = Math.sin(an) * rr; z = Math.cos(an) * rr;
      if (Math.abs(x) < 1.7 + ra && Math.abs(z) < .6 + ra) continue;
      if (Object.keys(GR).some((t) => Math.hypot(x - GR[t][0], z - GR[t][1]) < GR[t][3] + ra)) continue;
      if (hechos.some((o) => Math.hypot(x - o[0], z - o[1]) < ra + o[2] + .2 - Math.min(.6, n * .002))) continue;
      break;
    }
    hechos.push([x, z, ra]);
    let q = new T.Quaternion();
    if (p.t === 'b' && p.h >= .1) { const k = Math.floor(rn() * 3); if (k === 1) q.setFromAxisAngle(EX, Math.PI / 2); if (k === 2) q.setFromAxisAngle(EZ, Math.PI / 2); }
    if (p.t === 'c' && p.h > p.r * 2.4) q.setFromAxisAngle(EX, Math.PI / 2);
    if (p.t === 'v') q = tendida(p);
    q.premultiply(yq(rn() * PI2));
    p.D = { p: new T.Vector3(x, medio(p, q), z), q };
  });
  // orden de llegada: de abajo hacia arriba, para que nada quede en el aire
  P.slice().sort((u, v) => u.O.p.y - v.O.p.y || Math.atan2(u.O.p.x, u.O.p.z) - Math.atan2(v.O.p.x, v.O.p.z)).forEach((p, k, L) => { p.so = k / Math.max(1, L.length - 1); });
  [1, 2].forEach((n) => P.filter((p) => p.n === n).sort((u, v) => kb(u) - kb(v)).forEach((p, k, L) => { p.sf = k / Math.max(1, L.length - 1); }));
  // vuelo de una pieza: rodea la A (interpolación polar en torno a su eje) con un arco suave
  const vuela = (A, B, k, m) => {
    if (k <= 0) { m.position.copy(A.p); m.quaternion.copy(A.q); return; }
    if (k >= 1) { m.position.copy(B.p); m.quaternion.copy(B.q); return; }
    const a0 = Math.atan2(A.p.x, A.p.z), a1 = Math.atan2(B.p.x, B.p.z); let da = a1 - a0; da -= Math.round(da / PI2) * PI2;
    const r0 = Math.hypot(A.p.x, A.p.z), r1 = Math.hypot(B.p.x, B.p.z), an = a0 + da * k, rr = mix(r0, r1, k), d = A.p.distanceTo(B.p);
    m.position.set(Math.sin(an) * rr, mix(A.p.y, B.p.y, k) + Math.sin(Math.PI * k) * (.45 + d * .13), Math.cos(an) * rr);
    m.quaternion.copy(A.q).slerp(B.q, k);
  };
  const pose = (p, c, z) => {
    if (z > 0) { vuela(p.F, p.D, ez(cl(z * 1.35 - (1 - p.sf) * .35)), p.m); return; }
    const t0 = (p.n === 1 ? 3.12 : 4.12) + p.sf * .5, kf = ez(seg(c, t0, t0 + .38));
    if (kf > 0) vuela(p.O, p.F, kf, p.m); else { const t1 = 2.05 + p.so * .5; vuela(p.D, p.O, ez(seg(c, t1, t1 + .42)), p.m); }
  };
  // automatiza: el riel se dibuja sobre el suelo y una pieza lo recorre en bucle, con dos pausas
  const RL = ${JSON.stringify(RIEL)}, L1 = 2 * RL.l, Lc = Math.PI * RL.r, Lt = 2 * L1 + 2 * Lc, ra = RL.a * D2R;
  const riel = (u, o) => {
    let s = (((u % 1) + 1) % 1) * Lt, lx, lz, h;
    if (s < L1) { lx = RL.r; lz = RL.l - s; h = Math.PI; } else if ((s -= L1) < Lc) { const f = s / RL.r; lx = RL.r * Math.cos(f); lz = -RL.l - RL.r * Math.sin(f); h = Math.PI + f; }
    else if ((s -= Lc) < L1) { lx = -RL.r; lz = -RL.l + s; h = 0; } else { s -= L1; const f = s / RL.r; lx = -RL.r * Math.cos(f); lz = RL.l + RL.r * Math.sin(f); h = f; }
    o.x = RL.x + lx * Math.cos(ra) + lz * Math.sin(ra); o.z = RL.z - lx * Math.sin(ra) + lz * Math.cos(ra); o.h = h + ra; return o;
  };
  const NS = 240, pts = [], tmp = {}; for (let i = 0; i < NS; i++) { riel(i / NS, tmp); pts.push(new T.Vector3(tmp.x, .034, tmp.z)); }
  const tubo = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts, true), NS, .03, niv ? 8 : 6, true), mat.v); tubo.castShadow = true; tubo.receiveShadow = true; S.add(tubo); geos.push(tubo.geometry);
  const nIdx = tubo.geometry.index.count, porSeg = nIdx / NS;
  const carro = new T.Group(), base = new T.Mesh(caja(.3, .07, .48, .01), mat.v), carga = new T.Mesh(caja(.26, .26, .26, .02), mat.b);
  base.position.y = .1; carga.position.y = .27; carga.rotation.y = .2; [base, carga].forEach((m) => { m.castShadow = m.receiveShadow = true; carro.add(m); }); S.add(carro);
  const uf = (2 * L1 + 1.5 * Lc) / Lt, ub = (L1 + .5 * Lc) / Lt;
  const ciclo = (tt) => { const f = (tt % 8) / 8; return f < .1 ? uf : f < .5 ? uf + sm((f - .1) / .4) * (1 - uf + ub) : f < .6 ? ub : ub + sm((f - .6) / .4) * (uf - ub); };
  // cámara: una vuelta completa en torno a la A; el corrimiento de lente deja libre el lado de la tarjeta
  const KD = ${JSON.stringify(KD)}, KM = ${JSON.stringify(KM)}, CT = new T.Vector3();
  let W = 0, H = 0, mx = 0, my = 0, tx = 0, ty = 0;
  const camara = (c, t) => {
    const cel = W < 760 || H > W * 1.15, K = cel ? KM : KD, i = Math.min(K.length - 2, Math.floor(c)), u = sm(cl(c - i)), a = K[i], b = K[i + 1], v = (j) => mix(a[j], b[j], u);
    let th = mix(a[0], b[0], sm(u)), el = v(1), d = v(2), sx = cel ? 0 : v(6), sy = cel ? v(6) : 0; CT.set(v(3), v(4), v(5));
    if (lz && !q) { const f = K[5]; th = f[0] + t * 3.6; el = f[1]; d = f[2] * (cel ? .9 : 1.04); CT.set(f[3], f[4], f[5]); sx = cel ? 0 : .16; sy = 0; }
    else if (q) { sx = cel ? 0 : .15; if (lz) { sx = cel ? 0 : .16; sy = 0; } }
    else { th += Math.sin(t * .23) * 1.4 + mx * 2.5; el += Math.sin(t * .31) * .6 - my * 1.2; }
    const ce = Math.cos(el * D2R); cam.position.set(CT.x + Math.sin(th * D2R) * ce * d, CT.y + Math.sin(el * D2R) * d, CT.z + Math.cos(th * D2R) * ce * d); cam.lookAt(CT);
    const fv = cel ? Math.min(62, 2 * Math.atan(Math.tan(17 * D2R) / (W / H)) / D2R) : 30, dx = sx * W, dy = sy * H, FW = W + 2 * Math.abs(dx), FH = H + 2 * Math.abs(dy);
    cam.fov = 2 * Math.atan(Math.tan(fv * D2R / 2) * FH / H) / D2R; cam.aspect = FW / FH; cam.setViewOffset(FW, FH, Math.abs(dx) - dx, Math.abs(dy) + dy, W, H); cam.updateProjectionMatrix();
  };
  // línea de tiempo: con scroll (c de 0 a 5), en bucle en el modo canvas, o la obra terminada con «reducir movimiento»
  let C = 0, TC = 0, t = 0;
  const linea = () => { if (q) return [5, 0]; if (!lz) return [C, 0]; const f = t % 30; return f < 6 ? [5, 0] : f < 10 ? [0, sm((f - 6) / 4)] : f < 12 ? [0, 0] : [(f - 12) / 18 * 5, 0]; };
  const dibuja = () => {
    const [c, z] = linea();
    for (const p of P) pose(p, c, z);
    const kr = z > 0 ? 1 - sm(cl(z * 2)) : seg(c, 3.0, 3.55), ks = z > 0 ? 1 - sm(cl(z * 3)) : sm(seg(c, 3.5, 3.75));
    tubo.visible = kr > 0; tubo.geometry.setDrawRange(0, Math.round(kr * NS) * porSeg);
    carro.visible = ks > .001; carro.scale.setScalar(Math.max(.001, ks)); riel(q ? uf - .06 : ciclo(t), tmp); carro.position.set(tmp.x, 0, tmp.z); carro.rotation.y = tmp.h;
    camara(lz && !q ? 0 : c, t); R.render(S, cam);
  };
  // cada capítulo llega cuando su tarjeta está en su sitio: al centro en escritorio, abajo y entera en celular
  const tarjetas = Array.from(rel.querySelectorAll('.ch > .t'));
  const prog = () => { if (lz) return;
    const H0 = innerHeight, abajo = innerWidth <= 860, v = tarjetas.map((n) => { const r = n.getBoundingClientRect(); return r.top + r.height / 2 - (abajo ? H0 - 24 - r.height / 2 : H0 / 2); });
    let c = v.length - 1; if (v[0] >= 0) c = 0; else for (let i = 0; i < v.length - 1; i++) if (v[i + 1] >= 0) { c = i + -v[i] / (v[i + 1] - v[i]); break; }
    TC = Math.min(5, Math.max(0, c)); };
  const med = () => { W = esc.clientWidth || innerWidth; H = esc.clientHeight || innerHeight; R.setSize(W, H, false); };
  let raf = 0, ult = 0, ud = 0, vivo = true;
  const paso = (now) => {
    raf = 0; const dt = ult ? Math.min(.05, (now - ult) / 1000) : .016; ult = now; t += dt;
    C += (TC - C) * (1 - Math.exp(-dt * 3.2)); mx += (tx - mx) * .04; my += (ty - my) * .04;
    if (niv || now - ud > 30) { ud = now; dibuja(); }
    if (vivo) raf = requestAnimationFrame(paso);
  };
  const una = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; dibuja(); }); };
  const onS = () => prog(), onR = () => { med(); prog(); if (q) una(); };
  const onP = (e) => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; };
  const perdido = (e) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; vivo = false; sin(); };
  addEventListener('scroll', onS, { passive: true }); addEventListener('resize', onR); if (!q && !lz) addEventListener('pointermove', onP, { passive: true }); cv.addEventListener('webglcontextlost', perdido);
  // pausa fuera de pantalla: el relato (o el escenario, en modo canvas) deja de verse y el bucle se detiene
  const io = new IntersectionObserver((es) => { vivo = es[es.length - 1].isIntersecting; if (vivo && !q && !raf) { ult = 0; raf = requestAnimationFrame(paso); } });
  io.observe(lz ? esc : rel);
  med(); prog(); C = TC; dibuja(); if (!q) raf = requestAnimationFrame(paso);
  this.stop.push(() => {
    cancelAnimationFrame(raf); raf = 0; vivo = false; io.disconnect();
    removeEventListener('scroll', onS); removeEventListener('resize', onR); removeEventListener('pointermove', onP); cv.removeEventListener('webglcontextlost', perdido);
    geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); R.renderLists.dispose();
  });
}
}`;

export default {css,html,js,three:true};
