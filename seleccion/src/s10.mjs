// 6 · Cotas. «A la medida», al pie de la letra: la página es un juego de planos.
// Antes de construir, medimos cómo trabaja tu equipo. Papel con grilla de 8 px, líneas finas, rótulos en mayúsculas.
// Lámina 01 (portada): la planta del flujo de un equipo legal, con cotas que miden con palabras y su cajetín.
// Láminas 02 a 04: ordena (levantamiento), automatiza (la pieza, en elevación) y crece (ampliación, de punteada a llena).
// Láminas 05 y 06: los dos casos, con cajetín propio. «Decide el abogado» es la casilla «Firma del responsable».
// Lámina 07: el plano que falta, el de tu equipo, por medir. La A aparece una sola vez: es la flecha del norte, en bermellón.
import {C,logo,APATH,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS,kitS} from './comun.mjs';
import {cab2} from '../../propuestas/src/comun.mjs';

// ---- dibujo: cada trazo se dibuja solo (pathLength 1); --d es su turno en la secuencia ----
const f=v=>+v.toFixed(1);
const ln=(d,dl,cl='')=>`<path class="ln${cl?' '+cl:''}" pathLength="1" style="--d:${dl}s" d="${d}"></path>`;
const pu=(d,dl,cl='')=>`<path class="pu${cl?' '+cl:''}" style="--d:${dl}s" d="${d}"></path>`; // punteada: aparece, no se dibuja
const tx=(x,y,s,dl,cl='',a='middle',rot=0)=>{const L=[].concat(s);return `<text class="tx${cl?' '+cl:''}" x="${f(x)}" y="${f(y)}" text-anchor="${a}" style="--d:${dl}s"${rot?` transform="rotate(${rot} ${f(x)} ${f(y)})"`:''}>${L.map((t,i)=>i?`<tspan x="${f(x)}" dy="1.25em">${t}</tspan>`:t).join('')}</text>`};
// cota horizontal: mide de x1 a x2 sobre la recta y; las líneas de extensión bajan (o suben) hasta y0
const cotaH=(x1,x2,y,y0,lab,dl,arr=true)=>{const s=y0>y?1:-1,k=4,L=Array.isArray(lab)?lab.length:1;
 return ln(`M${x1} ${y0-s*3}V${y-s*k}M${x2} ${y0-s*3}V${y-s*k}`,dl,'fi')+ln(`M${x1} ${y}H${x2}`,dl+.15,'co')+(arr?ln(`M${x1+7} ${y-2.6}L${x1} ${y}L${x1+7} ${y+2.6}M${x2-7} ${y-2.6}L${x2} ${y}L${x2-7} ${y+2.6}`,dl+.5,'co'):'')+tx((x1+x2)/2,y-7-(L-1)*13.75,lab,dl+.6,'ct')};
// cota vertical: mide de y1 a y2 sobre la recta x; rótulo a la derecha (o girado)
const cotaV=(y1,y2,x,x0,lab,dl,{gir=false,der=true}={})=>{const s=x0>x?1:-1;
 return ln(`M${x0-s*3} ${y1}H${x-s*4}M${x0-s*3} ${y2}H${x-s*4}`,dl,'fi')+ln(`M${x} ${y1}V${y2}`,dl+.15,'co')+ln(`M${x-2.6} ${y1+7}L${x} ${y1}L${x+2.6} ${y1+7}M${x-2.6} ${y2-7}L${x} ${y2}L${x+2.6} ${y2-7}`,dl+.5,'co')+
  (gir?tx(x-7,(y1+y2)/2,lab,dl+.6,'ct','middle',-90):tx(der?x+10:x-10,(y1+y2)/2+4,lab,dl+.6,'ct',der?'start':'end'))};
// puerta: hoja y giro (bisagra en h, abierta hacia p, cierra en q)
const puerta=(h,p,q,r,dl)=>ln(`M${h[0]} ${h[1]}L${p[0]} ${p[1]}A${r} ${r} 0 0 0 ${q[0]} ${q[1]}`,dl,'fi');
const rect=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}Z`;
// la A, una sola vez: la flecha del norte
const norte=(cx,cy,dl)=>{const h=32,s=h/700;return ln(`M${cx-26} ${cy}a26 26 0 1 0 52 0a26 26 0 1 0 -52 0`,dl,'fi')+tx(cx,cy-34,'N',dl+.3,'ct')+`<path class="na" style="--d:${dl+.4}s" fill="#E0432B" transform="translate(${f(cx-330*s)} ${f(cy-h/2-1)}) scale(${s.toFixed(5)})" d="${APATH}"></path>`};
const svg=(w,h,body,label)=>`<svg viewBox="0 0 ${w} ${h}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${body}</svg>`;

// ---- Lámina 01: planta del flujo de trabajo de un equipo legal ----
const plantaD=svg(720,500,
 // muros
 ln('M40 300V80H600V430H40V350',0,'mu')+ln('M220 80V130M220 170V430',.25,'mu')+ln('M220 250H300M340 250H600',.4,'mu')+ln('M430 250V320M430 360V430',.5,'mu')+
 // puertas
 puerta([40,350],[90,350],[40,300],50,.8)+puerta([220,170],[260,170],[220,130],40,.9)+puerta([300,250],[300,290],[340,250],40,1)+puerta([430,360],[470,360],[430,320],40,1.1)+
 // mobiliario
 ln(rect(78,108,110,26),1.2,'fi')+ln(rect(336,140,200,40),1.3,'fi')+[354,402,450,498].map((x,i)=>ln(rect(x,124,18,10),1.35+i*.05,'fi')+ln(rect(x,186,18,10),1.4+i*.05,'fi')).join('')+
 ln(rect(246,354,70,30),1.5,'fi')+ln(rect(342,354,70,30),1.55,'fi')+ln(rect(272,390,18,10),1.6,'fi')+ln(rect(368,390,18,10),1.65,'fi')+ln(rect(470,380,96,28),1.7,'fi')+ln(rect(509,364,18,10),1.75,'fi')+
 // recintos
 tx(130,404,'Recepción',1.6,'re')+tx(436,226,'Revisión',1.7,'re')+tx(388,290,'Redacción',1.8,'re')+tx(515,290,'Firma',1.9,'re')+
 // el flujo, de la entrada a la firma
 pu('M6 325H96C156 325 160 150 236 150C290 150 318 190 318 262C318 314 350 332 446 332H486',2.1,'fl')+ln('M478 327.5L486 332L478 336.5',2.5,'co')+
 // cotas que miden con palabras
 cotaH(40,430,466,434,'Lo que se repite',2.7)+cotaH(430,600,466,434,['Lo que decide','el abogado'],3)+cotaV(80,430,640,604,'Hecho a la medida',3.3,{gir:true})+
 norte(674,46,3.6),
 'Planta del flujo de trabajo de un equipo legal: recepción, revisión, redacción y firma. Las cotas miden lo que se repite y lo que decide el abogado.');
// en celular, la misma planta recompuesta en vertical
const plantaM=svg(340,504,
 ln('M24 250V70H316V410H24V300',0,'mu')+ln('M170 70V110M170 150V230',.25,'mu')+ln('M24 230H90M130 230H316',.4,'mu')+ln('M210 230V300M210 340V410',.5,'mu')+
 puerta([24,300],[64,300],[24,260],40,.8)+puerta([170,150],[206,150],[170,114],36,.9)+puerta([90,230],[90,266],[126,230],36,1)+puerta([210,340],[246,340],[210,304],36,1.1)+
 ln(rect(44,96,92,22),1.2,'fi')+ln(rect(206,170,84,34),1.3,'fi')+ln(rect(56,348,64,30),1.4,'fi')+ln(rect(232,368,62,24),1.5,'fi')+
 tx(34,150,'Recepción',1.6,'re','start')+tx(243,134,'Revisión',1.7,'re')+tx(118,300,['Redac-','ción'],1.8,'re')+tx(263,296,'Firma',1.9,'re')+
 pu('M4 280H60C110 280 120 130 186 130C226 130 230 200 110 214C100 250 150 320 226 320H250',2.1,'fl')+ln('M242 315.5L250 320L242 324.5',2.5,'co')+
 cotaH(24,210,474,414,'Lo que se repite',2.7)+cotaH(210,316,474,414,['Lo que','decide el','abogado'],3)+
 norte(290,34,3.6),
 'Planta del flujo de trabajo de un equipo legal: recepción, revisión, redacción y firma. Las cotas miden lo que se repite y lo que decide el abogado.');

// ---- Láminas 02 a 04: las etapas ----
const lev=svg(400,280,
 // el pasillo que se angosta: dónde se traba
 ln('M30 110H170M210 110H300L350 140H380',0,'mu')+ln('M30 190H300L350 160H380',.2,'mu')+ln('M130 110V40H250V110',.35,'mu')+puerta([210,110],[210,74],[170,110],40,.6)+ln(rect(156,52,66,16),.8,'fi')+ln(rect(180,72,18,10),.85,'fi')+
 // lo que llega
 [0,1,2].map(i=>ln(rect(44+i*10,128+i*8,26,34),.9+i*.1,'fi')).join('')+ln('M100 150H128M121 145.5L128 150L121 154.5',1.2,'co')+
 cotaH(30,130,226,194,'Qué llega',1.4)+cotaH(130,250,226,194,['Quién','lo hace'],1.7)+cotaH(250,380,226,194,['Dónde','se traba'],2),
 'Levantamiento: un pasillo de trabajo medido en lo que llega, quién lo hace y dónde se angosta.');
const pieza=svg(400,280,
 ln(rect(110,44,160,196),0,'mu')+ln('M118 250H262V240',.3,'mu')+ln('M118 240V250',.3,'mu')+
 [0,1,2,3].map(i=>{const y=44+i*49;return (i?ln(`M110 ${y}H270`,.4+i*.1,'mu'):'')+ln(rect(118,y+7,144,35),.7+i*.12,'fi')+ln(`M172 ${y+24.5}H208`,.9+i*.12,'fi')}).join('')+
 cotaH(110,270,24,40,'A la medida',1.4)+['Lee','Redacta','Pide','Sigue'].map((v,i)=>cotaV(44+i*49,93+i*49,306,274,v,1.6+i*.25)).join(''),
 'La pieza, en elevación: un mueble de cuatro cajones medidos como lee, redacta, pide y sigue.');
const ampl=svg(400,280,
 ln(rect(40,64,160,146),0,'mu')+ln('M120 64V130M120 160V210',.3,'mu')+ln('M40 140H80',.4,'mu')+
 // el ala nueva: primero punteada, después llena
 pu('M200 104H340V210H200',.8,'nu')+ln('M200 104H340V210H200',2,'mu')+ln('M268 104V150',2.3,'fi')+
 cotaH(40,200,246,214,'Las mismas horas',1)+cotaH(200,340,246,214,'Más casos',2.4),
 'Ampliación: al edificio de siempre se le suma un ala nueva, que pasa de punteada a línea llena.');

// ---- Láminas 05 y 06: los casos ----
const P=[[40,46],[290,34],[322,196],[64,222]],en=(a,b,t)=>[f(a[0]+(b[0]-a[0])*t),f(a[1]+(b[1]-a[1])*t)];
const q1=en(P[0],P[1],.56),q2=en(P[0],P[1],.8),qm=en(P[0],P[1],.68);
const titulos=svg(440,260,
 ln(`M${q1[0]} ${q1[1]}L${P[0][0]} ${P[0][1]}L${P[3][0]} ${P[3][1]}L${P[2][0]} ${P[2][1]}L${P[1][0]} ${P[1][1]}L${q2[0]} ${q2[1]}`,0,'mu')+pu(`M${q1[0]} ${q1[1]}L${q2[0]} ${q2[1]}`,.9,'nu')+
 ln(rect(122,92,108,70),.6,'fi')+ln('M176 92V162M122 128H176',.8,'fi')+
 tx(100,32,'Norte',1,'re','middle',-2.7)+tx(193,232,'Sur',1.05,'re','middle',-5.8)+tx(36,134,'Poniente',1.1,'re','middle',-84.3)+tx(320,115,'Oriente',1.15,'re','middle',78.9)+
 ln(`M${qm[0]} ${qm[1]-4}L${qm[0]+26} 12H300`,1.3,'co')+tx(306,16,'Lo que falta',1.5,'ct','start'),
 'Estudio de títulos: el plano de una propiedad con sus deslindes norte, sur, oriente y poniente; un tramo punteado marca lo que falta.');
const masiva=svg(440,260,
 Array.from({length:10},(_,i)=>{const x=40+i*36;return ln(`M${x} 196V82H${x+10}L${x+14} 74H${x+24}L${x+28} 82H${x+30}V196Z`,.1+i*.07,'fi')+ln(`M${x+6} 104H${x+24}M${x+6} 114H${x+24}M${x+6} 124H${x+18}`,.4+i*.07,'fi')}).join('')+
 cotaH(40,70,52,70,'Una causa',1.3)+cotaH(40,394,226,200,'Con el mismo criterio',1.6),
 'Litigación masiva: diez carpetas idénticas en fila, medidas como una causa y como un mismo criterio para todas.');
// ---- Lámina 07: la de tu equipo, por medir ----
const tuya=svg(440,300,
 pu(rect(60,70,320,170),0,'nu')+pu('M200 70V150M200 190V240M200 160H380',.3,'nu')+
 cotaH(60,380,40,66,'Por medir',.8)+cotaV(70,240,410,384,'Por medir',1.1,{gir:true}),
 'Una lámina en blanco: la planta de tu equipo, con sus cotas por medir.');

// ---- cajetín: proyecto, contenido y número de lámina ----
const caj=(c,cl='')=>`<dl class="cj${cl?' '+cl:''}">${c.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

const GR=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Cpath d='M0 .5H64M.5 0V64' stroke='%23D9D5CA' fill='none'/%3E%3C/svg%3E"),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Cpath d='M0 .5H8M.5 0V8' stroke='%23D9D5CA' stroke-opacity='.45' fill='none'/%3E%3C/svg%3E")`;
const ease='cubic-bezier(.2,.7,.2,1)';
const css=kitS+`
.co10{background-color:#FBFAF7;background-image:${GR};background-size:64px 64px,8px 8px;color:#111113}
.co10 a:focus-visible{outline:2px solid #E0432B;outline-offset:4px}
.ct{width:min(1200px,calc(100% - 96px));margin:0 auto}.nav{width:min(1200px,calc(100% - 96px));margin:0 auto;padding-left:0;padding-right:0}
.k6{font-size:12px;font-weight:600;line-height:1.4;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}
.co10 h2{font-weight:300;font-size:clamp(40px,4.4vw,64px);line-height:1.02;letter-spacing:-.035em;text-wrap:balance}.k6+h1,.k6+h2{margin-top:20px}
.bj{margin-top:24px;font-size:19px;line-height:1.5;max-width:28em}
/* láminas */
.lm{position:relative;background:#FBFAF7;border:1px solid #111113;box-shadow:0 0 0 6px #FBFAF7,0 0 0 7px #A5A3A0}
.lm svg{width:100%;height:auto;overflow:visible}
.lm path{fill:none;stroke-linejoin:miter}.lm .mu{stroke:#111113;stroke-width:2}.lm .fi{stroke:#6B6A68;stroke-width:1}.lm .co{stroke:#111113;stroke-width:1}
.lm .pu{stroke-width:1;stroke-dasharray:5 4}.lm .fl{stroke:#111113}.lm .nu{stroke:#6B6A68;stroke-width:1.25}
.lm .na{fill:#E0432B;stroke:none}.lm .tx{font:600 12px Manrope,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;fill:#111113}.lm .re{fill:#6B6A68}
.lm .ln{stroke-dasharray:1 1;stroke-dashoffset:0}
.anim .lm:not(.on) .ln{stroke-dashoffset:1}.anim .lm:not(.on) .tx,.anim .lm:not(.on) .pu,.anim .lm:not(.on) .na{opacity:0}
.anim .lm.on .ln{transition:stroke-dashoffset 1s ${ease} var(--d)}.anim .lm.on .tx,.anim .lm.on .pu,.anim .lm.on .na{transition:opacity .7s ${ease} var(--d)}
/* cajetín */
.cj{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);margin:0;border-top:1px solid #111113}.cj>div{padding:12px 16px 14px;border-left:1px solid #111113;min-width:0}.cj>div:first-child{border-left:0}
.cj dt{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68;line-height:1.3}.cj dd{margin:4px 0 0;font-size:15px;line-height:1.35}
/* portada */
.por{padding:16px 0 128px}.por .lm{display:grid;grid-template-columns:5fr 7fr}.por .tx1{padding:56px 40px 48px 48px;display:flex;flex-direction:column}
.por h1{font-size:clamp(52px,6vw,92px);line-height:.98;letter-spacing:-.045em;margin-left:-.04em}.por h1 span{display:block}.por .ld{margin:28px 0 40px;font-size:19px;line-height:1.5;max-width:24em}.por .btn{margin-top:auto;align-self:flex-start}
.por .dib{padding:32px 32px 24px 16px;border-left:1px solid #D9D5CA;display:flex;align-items:center}.por .dib>div{width:100%}.por .pm{display:none}.por .cj{grid-column:1/-1}
/* memoria */
.me{padding:0 0 144px}.me .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:48px}.me .g>div{border-top:1px solid #111113;padding-top:24px}.me h2{font-size:clamp(34px,3.4vw,48px)}.me .bj{font-size:18px}
/* etapas */
.et6{padding:0 0 144px}.et6 ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px;margin-top:72px}
.et6 .lm svg{padding:16px 12px 4px}.et6 .cj dd{font-size:14px}.et6 .v{margin-top:32px;font-weight:300;font-size:44px;line-height:1.05;letter-spacing:-.035em}.et6 h3{margin-top:12px;font-size:19px;font-weight:600}.et6 li>p:last-child{margin-top:8px;font-size:17px;color:#6B6A68;max-width:20em}
/* casos */
.ca6{padding:0 0 144px}.ca6 ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px;margin-top:72px}.ca6 .lm svg{padding:24px 24px 8px}
.ca6 .cj{grid-auto-flow:row;grid-template-columns:auto minmax(0,1fr) auto}.ca6 .cj h3{font-size:15px;font-weight:400;line-height:1.35;letter-spacing:0}.ca6 li>p{margin-top:28px;font-size:18px;max-width:28em}
/* decide: la casilla de la firma */
.de6{padding:0 0 144px}.de6 .g{display:grid;grid-template-columns:5fr 7fr;gap:48px;align-items:start}
.fr6{margin:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr)}.fr6>div{padding:16px 20px 18px;border-top:1px solid #111113}.fr6>div:nth-child(-n+2){border-top:0}.fr6>div:nth-child(even){border-left:1px solid #111113}
.fr6 dt{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}.fr6 dd{margin:6px 0 0;font-size:16px;line-height:1.4}
.fr6 .fm{grid-column:1/-1;min-height:200px;display:flex;flex-direction:column;border-left:0!important}.fr6 .fm dt{color:#111113}.fr6 .raya{display:block;margin-top:auto;height:1px;background:#111113;transform-origin:0 50%}.anim .lm:not(.on) .raya{transform:scaleX(0)}.anim .lm.on .raya{transition:transform 1.2s ${ease} .5s}.fr6 .fm dd{color:#6B6A68;font-size:14px}
.no6{margin-top:72px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px;counter-reset:n}.no6 li{counter-increment:n;border-top:1px solid #111113;padding-top:16px}.no6 li::before{content:"Nota " counter(n);display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}.no6 b{display:block;margin-top:8px;font-weight:600;font-size:19px}.no6 span{display:block;margin-top:4px;font-size:16px;color:#6B6A68}
/* cierre */
.ci6{padding:0 0 160px}.ci6 .g{display:grid;grid-template-columns:5fr 7fr;gap:48px;align-items:center}.ci6 h2{font-size:clamp(46px,5.4vw,84px);line-height:.98;letter-spacing:-.045em}.ci6 .bts{margin-top:40px}.ci6 .lm svg{padding:24px 32px 8px}
.pie{width:min(1200px,calc(100% - 96px));margin:0 auto;padding:48px 0 40px;border-top:1px solid #111113}.pie .ds,.pie .cp{color:#6B6A68;opacity:1}
@media(max-width:1100px){.et6 ol{gap:24px}.cj>div{padding:10px 12px 12px}}
@media(max-width:860px){
.ct,.nav,.pie{width:calc(100% - 40px)}
.lm{box-shadow:0 0 0 4px #FBFAF7,0 0 0 5px #A5A3A0}.lm .tx{font-size:12px}
.por{padding:8px 0 88px}.por .lm{display:block}.por .tx1{padding:32px 20px 28px}.por h1{font-size:48px}.por .ld{font-size:18px;margin:20px 0 0}.por .btn{margin-top:28px}
.por .dib{padding:8px 12px 16px;border-left:0;border-top:1px solid #D9D5CA}.por .pd{display:none}.por .pm{display:block}
.cj{grid-auto-flow:row;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-columns:auto}.cj>div:nth-child(odd){border-left:0}.cj>div:nth-child(n+3){border-top:1px solid #111113}
.co10 h2{font-size:36px;line-height:1.05}.bj{font-size:18px}
.me{padding-bottom:88px}.me .g{grid-template-columns:1fr;gap:40px}.me h2{font-size:32px}
.et6,.ca6,.de6{padding-bottom:88px}.et6 ol,.ca6 ul{grid-template-columns:1fr;gap:56px;margin-top:48px}.et6 .v{font-size:40px;margin-top:28px}.ca6 .lm svg{padding:16px 12px 4px}
.de6 .g,.ci6 .g{grid-template-columns:1fr;gap:40px}.fr6{grid-template-columns:1fr}.fr6>div:nth-child(even){border-left:0}.fr6>div:nth-child(2){border-top:1px solid #111113}.fr6 .fm{min-height:168px}
.no6{grid-template-columns:1fr;gap:28px;margin-top:56px}
.cj>div:last-child:nth-child(odd){grid-column:1/-1}.ca6 .cj>div{border-top:0}.ca6 .cj>div:nth-child(3){border-left:1px solid #111113;grid-column:auto}
.ci6{padding-bottom:96px}.ci6 h2{font-size:46px}.ci6 .lm svg{padding:16px 8px 4px}
.pie{padding:40px 0 32px}}`;

const etapasF=[[lev,'02','Levantamiento'],[pieza,'03','La pieza'],[ampl,'04','Ampliación']];
const casosF=[[titulos,'05'],[masiva,'06']];
const html=`<div class="r co10" id="inicio" ref="{{ raiz }}">
${navS(logo(C.negro,C.b))}
<section class="por"><div class="ct"><div class="lm">
<div class="tx1"><p class="k6">${kicker}</p><h1><span>Medimos</span> <span>antes de</span> <span>construir.</span></h1><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div>
<div class="dib"><div class="pd">${plantaD}</div><div class="pm">${plantaM}</div></div>
${caj([['Proyecto','Tu equipo legal'],['Contenido','Planta del flujo de trabajo'],['Escala','Hecho a la medida'],['Lámina','01']])}
</div></div></section>
<section class="me"><div class="ct"><p class="k6">Memoria</p><div class="g" style="margin-top:24px"><div><p class="k6">Situación actual</p><h2>${problema.t}</h2><p class="bj">${problema.p}</p></div><div><p class="k6">Lo que proponemos</p><h2>${solucion.t}</h2><p class="bj">${solucion.p}</p></div></div></div></section>
<section class="et6" id="como-trabajamos"><div class="ct"><p class="k6">Cómo trabajamos</p><h2>${etapasLead}</h2>
<ol>${etapas.map((e,i)=>`<li><div class="lm">${etapasF[i][0]}${caj([['Lámina',etapasF[i][1]],['Contenido',etapasF[i][2]]])}</div><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></div></section>
<section class="ca6" id="casos"><div class="ct"><p class="k6">Casos</p><h2>${casos.t}</h2><p class="bj" style="color:#6B6A68">${casos.p}</p>
<ul>${casos.l.map((c,i)=>`<li id="${c.id}"><div class="lm">${casosF[i][0]}<dl class="cj"><div><dt>Lámina</dt><dd>${casosF[i][1]}</dd></div><div><dt>Caso</dt><dd><h3>${c.t}</h3></dd></div>${c.k?`<div><dt>Norma</dt><dd>${c.k}</dd></div>`:'<div><dt>Estado</dt><dd>Construido</dd></div>'}</dl></div><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="de6"><div class="ct"><div class="g"><div><p class="k6">Decide el abogado</p><h2>${decide.t}</h2><p class="bj">${decide.p}</p></div>
<div class="lm on6"><dl class="fr6"><div><dt>Preparó</dt><dd>El sistema</dd></div><div><dt>Fuente</dt><dd>Indica de dónde sale cada dato</dd></div><div><dt>Revisó y corrigió</dt><dd>Tu equipo</dd></div><div><dt>Aprobó</dt><dd>Tu equipo</dd></div>
<div class="fm"><dt>Firma del responsable</dt><i class="raya" aria-hidden="true"></i><dd>El abogado</dd></div></dl></div></div>
<ol class="no6">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ol></div></section>
<section class="ci6" id="contacto"><div class="ct"><div class="g"><div><p class="k6">Pide tu levantamiento</p><h2>${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}</div>
<div class="lm">${tuya}${caj([['Proyecto','Tu equipo legal'],['Estado','Por levantar'],['Lámina','07']])}</div></div></div></section>
${pieS(logo(C.negro,C.b))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz'],'this.planos(q);')}
// cada lámina se dibuja cuando entra en pantalla; en el canvas de diseño y con «reducir movimiento» todo queda dibujado
planos(q) {
  const R = this.el.raiz, L = Array.from(R.querySelectorAll('.lm')), lam = window.innerHeight > 2000;
  if (q || lam) { R.classList.remove('anim'); L.forEach((l) => l.classList.add('on')); return; }
  R.classList.add('anim');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -14% 0px' });
  L.forEach((l) => io.observe(l));
  this.stop.push(() => { io.disconnect(); R.classList.remove('anim'); L.forEach((l) => l.classList.add('on')); });
}
}`;
export default {css,html,js};
