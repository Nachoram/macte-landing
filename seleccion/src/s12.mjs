// 8 · Armado. Tú dices qué se repite y ves armarse el sistema que te construiríamos.
// Portada: las tareas reales de un equipo legal como botones (aria-pressed) y, al lado, el diagrama de «tu sistema»
// en SVG: cada tarea marcada entra como pieza en su módulo (lee, ordena, redacta), el módulo se conecta al núcleo
// (la A, única vez en la página), pasa por «revisa» y llega al bloque negro del abogado. Todo el diagrama está en el
// HTML desde el inicio: el script solo cambia clases, atributos, textContent y los href del contacto.
// Etapas, casos, decide y contacto siguen el mismo lenguaje: piezas con su check, corchetes de encaje, trazos
// limpios (punteado = disponible, continuo = conectado) y el bloque negro del abogado al final.
import {C,logo,APATH,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,etapasS,confS,navS,pieS,kitS,MAIL,WA,AGENDA} from './comun.mjs';
import {c1,c2} from '../../propuestas/src/base.mjs';
import {cab2} from '../../propuestas/src/comun.mjs';

// tareas (en el orden de las ranuras del diagrama) y módulo al que entra cada una
const T=[['Leer cartolas',0],['Revisar títulos',0],['Calcular plazos',1],['Ordenar causas',1],['Redactar demandas',2],['Responder resoluciones',2],['Preparar informes',2]];
const MODS=[['Lee','Cartolas, carpetas y certificados'],['Ordena','Causas, plazos y etapas'],['Redacta','Con los modelos del estudio']];
const DEF=[0,4,5];            // de partida: nunca vacío, y un módulo libre para que se vea conectarse otro
const ORDEN=[0,1,2,3,4,6,5];  // orden de los botones (para que corten bien en cuatro filas)

const f1=n=>+(+n).toFixed(1);
// corchetes de encaje en las cuatro esquinas de una caja
const esq=(x,y,w,h,a)=>`M${f1(x)} ${f1(y+a)}V${f1(y)}H${f1(x+a)}M${f1(x+w-a)} ${f1(y)}H${f1(x+w)}V${f1(y+a)}M${f1(x+w)} ${f1(y+h-a)}V${f1(y+h)}H${f1(x+w-a)}M${f1(x+a)} ${f1(y+h)}H${f1(x)}V${f1(y+h-a)}`;
const visto=(x,y,r,c='pc',k='pk')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" class="${c}"/><path d="M${f1(x-r*.44)} ${f1(y+r*.02)}l${f1(r*.32)} ${f1(r*.32)}l${f1(r*.62)} ${f1(-r*.64)}" class="${k}"/>`;

// ---- el diagrama de «tu sistema», en dos composiciones (escritorio y celular) con los mismos nodos ----
function sistema(L,cls){
  const {W,H,mw,fv,fs,fd,sh,sg,y0,bus,cx,cy,cs,ah,cin,rev,sale,abo,pulso}=L;
  let fondo='',ov='',pz='';
  MODS.forEach(([v,d],m)=>{
    const y=y0[m],ry=y+fv+12,r=8;
    let con;
    if(ry===cy)con=`H${cin}`;
    else{const s=ry<cy?1:-1;con=`H${bus-r}Q${bus} ${ry} ${bus} ${ry+s*r}V${cy-s*r}Q${bus} ${cy} ${bus+r} ${cy}H${cin}`}
    const p=`M0 ${ry}H${mw}${con}`;
    fondo+=`<text class="vb v${m}" x="0" y="${y+fv}" font-size="${fv}">${v}</text>${fd?`<text class="ds" x="${mw}" y="${y+fv}" font-size="${fd}" text-anchor="end">${d}</text>`:''}<path class="ba" d="${p}"/>`;
    ov+=`<path class="ov o${m}" d="${p}" pathLength="1"/><path class="pl l${m}" d="M${mw} ${ry}${con}" pathLength="1"/>`;
    let k=0;
    T.forEach(([t,mm],i)=>{if(mm!==m)return;const sy=ry+14+k*(sh+sg);k++;
      fondo+=`<rect class="hu" x=".5" y="${sy+.5}" width="${mw-1}" height="${sh-1}" rx="3"/>`;
      pz+=`<g class="br b${i}"><path d="${esq(-3,sy-3,mw+6,sh+6,6)}"/></g><g class="pz p${i}"><rect class="pr" x=".5" y="${sy+.5}" width="${mw-1}" height="${sh-1}" rx="3"/>${visto(sh/2,sy+sh/2,sh*.25)}<text x="${sh}" y="${f1(sy+sh/2+fs*.36)}" font-size="${fs}">${t}</text></g>`;
    });
  });
  const aw=ah*660/700;
  const nucleo=`<rect class="cf" x="${cx-cs/2}" y="${cy-cs/2}" width="${cs}" height="${cs}"/><path class="co" d="${esq(cx-cs/2,cy-cs/2,cs,cs,Math.round(cs*.13))}"/><path d="${APATH}" fill="#E0432B" transform="translate(${f1(cx-aw/2)} ${f1(cy-ah/2)}) scale(${(ah/700).toFixed(4)})"/>`;
  const revisa=`<text class="vb on" x="${rev.x}" y="${rev.y-12}" font-size="${fv}">Revisa</text><text class="ds" x="${rev.dx}" y="${rev.dy}" font-size="${fs-1}" text-anchor="${rev.da||'start'}">Contra los documentos</text><path class="cn" d="M${rev.x} ${rev.y}H${rev.x+rev.w}"/>`;
  const abogado=`<rect class="ab" x="${abo.x}" y="${abo.y}" width="${abo.w}" height="${abo.h}" rx="3"/><text class="abt" x="${abo.x+20}" y="${abo.y+abo.h*.36}" font-size="${fv-2}">Decide el abogado</text><text class="abs" x="${abo.x+20}" y="${abo.y+abo.h*.36+24}" font-size="${fs-1}">Revisa, corrige y firma.</text><path class="abf" d="M${abo.x+20} ${abo.y+abo.h-20}h${Math.min(120,abo.w-40)}"/>`;
  return `<svg class="dg ${cls}" viewBox="-8 -8 ${W+16} ${H+16}" aria-hidden="true">${fondo}${ov}${pz}${nucleo}<path class="cn" d="${sale}"/>${revisa}${abogado}<path class="pl lo" d="${pulso}" pathLength="1"/></svg>`;
}
const DGD=sistema({W:800,H:440,mw:250,fv:24,fs:14,fd:12,sh:30,sg:10,y0:[0,140,280],bus:286,cx:400,cy:176,cs:152,ah:112,cin:324,
  rev:{x:520,y:176,w:280,dx:800,dy:164,da:'end'},sale:'M476 176H520M540 176V316',abo:{x:520,y:316,w:280,h:124},pulso:'M476 176H540V316'},'dgD');
const DGM=sistema({W:360,H:592,mw:214,fv:22,fs:13,fd:0,sh:30,sg:10,y0:[0,136,272],bus:236,cx:308,cy:170,cs:96,ah:70,cin:260,
  rev:{x:0,y:468,w:360,dx:86,dy:456},sale:'M308 218V468M308 468V492',abo:{x:0,y:492,w:360,h:100},pulso:'M308 218V492'},'dgM');

const chips=ORDEN.map(i=>`<button type="button" class="chip" data-t="${i}" aria-pressed="${DEF.includes(i)}"><svg class="ck" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9"></circle><path d="M6 10.2l2.7 2.7L14 7.6"></path></svg>${T[i][0]}</button>`).join('');
const clsIni=['sis',...DEF.map(i=>'k'+i),...[...new Set(DEF.map(i=>T[i][1]))].map(m=>'m'+m)].join(' ');
const resIni=`${DEF.length} procesos · revisión del abogado al final`;
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a[a.length-1];
const msgIni='Hola, quiero conversar con Macte sobre un sistema para '+lista(DEF.map(i=>T[i][0].toLowerCase()))+'.';
const waIni='https://wa.me/56973395820?text='+encodeURIComponent(msgIni);
const agIni=`mailto:${MAIL}?subject=${encodeURIComponent('Agendar 30 minutos')}&body=${encodeURIComponent(msgIni)}`;

// ---- etapas: tres miniaturas en el mismo lenguaje ----
const mini=(b,l)=>`<svg class="mini" viewBox="-6 -6 372 172" role="img" aria-label="${l}">${b}</svg>`;
const caja=(x,y,w,h,t,fs=13)=>`<rect class="pr" x="${x+.5}" y="${y+.5}" width="${w-1}" height="${h-1}" rx="3"/><text x="${x+w/2}" y="${f1(y+h/2+fs*.36)}" font-size="${fs}" text-anchor="middle">${t}</text>`;
// Ordena: el proceso de hoy, medido nodo por nodo; donde se traba, el trazo se corta (en el ángulo de la A)
const e1=(()=>{let s=`<text class="ds" x="0" y="34" font-size="12">Tu proceso, hoy</text>`;const X=[0,132,264],y=64,w=96,h=40;
  X.forEach((x,i)=>{s+=caja(x,y,w,h,['Llega','Lo hace','Se traba'][i])+`<path class="cnf" d="${esq(x-6,y-6,w+12,h+12,8)}"/>`});
  s+=`<path class="cnf" d="M${96+6} 84H${132-6}"/><path class="cnf" d="M${228+6} 84H${240}M${252} 84H${264-6}"/><path class="cnf" d="M${241.8} ${90}l${5.6} -12M${247.8} ${90}l${5.6} -12"/>`;
  return mini(s,'Tres pasos del proceso de hoy, medidos; el último está trabado')})();
// Automatiza: piezas que se conectan a un núcleo y llegan preparadas al abogado
const e2=(()=>{let s='';const P=['Lee el correo','Redacta borradores','Pide documentos','Hace seguimiento'],w=178,h=28,g=8,cy=74;
  P.forEach((t,i)=>{const y=12+i*(h+g),ry=y+h/2;s+=`<rect class="pr" x=".5" y="${y+.5}" width="${w-1}" height="${h-1}" rx="3"/>${visto(h/2,ry,h*.25)}<text x="${h}" y="${f1(ry+12.5*.36)}" font-size="12.5">${t}</text>`;
    const sg=ry<cy?1:-1;s+=`<path class="cnf" d="M${w} ${ry}H${196}${Math.abs(ry-cy)>1?`Q204 ${ry} 204 ${ry+sg*8}V${cy-sg*8}Q204 ${cy} 212 ${cy}`:''}H226"/>`});
  s+=`<path class="cnf" d="${esq(226,cy-30,60,60,9)}"/><rect x="${256-5}" y="${cy-5}" width="10" height="10" fill="#111113"/><path class="cnf" d="M286 ${cy}H${326}"/><rect class="ab" x="326" y="${cy-17}" width="34" height="34" rx="3"/>`;
  return mini(s,'Cuatro tareas conectadas a un sistema que entrega el trabajo preparado a tu equipo')})();
// Crece: muchas más piezas por el mismo sistema, y el mismo bloque del abogado
const e3=(()=>{let s='';const cy=74;for(let r=0;r<6;r++){const y=8+r*22;for(let c=0;c<3;c++){const x=c*52;s+=`<rect class="pr" x="${x+.5}" y="${y+.5}" width="45" height="15" rx="2"/><circle class="pc" cx="${x+8}" cy="${y+8}" r="3"/>`}
    const ry=y+8,sg=ry<cy?1:-1;s+=`<path class="cnf" d="M150 ${ry}H${196}${Math.abs(ry-cy)>1?`Q204 ${ry} 204 ${ry+sg*8}V${cy-sg*8}Q204 ${cy} 212 ${cy}`:''}H226"/>`}
  s+=`<path class="cnf" d="${esq(226,cy-30,60,60,9)}"/><rect x="${256-5}" y="${cy-5}" width="10" height="10" fill="#111113"/><path class="cnf" d="M286 ${cy}H${326}"/><rect class="ab" x="326" y="${cy-17}" width="34" height="34" rx="3"/>`;
  return mini(s,'Muchas más tareas pasan por el mismo sistema y llegan al mismo equipo')})();
const ETA=[e1,e2,e3];

// ---- casos: cada uno, un sistema ya armado (pieza por paso, con su módulo, hasta el abogado) ----
const pipe=(pasos,fin)=>`<ol class="pipe">${pasos.map(([m,t])=>`<li><span class="mv">${m}</span><span class="pz2"><svg class="ck" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9"></circle><path d="M6 10.2l2.7 2.7L14 7.6"></path></svg>${t}</span></li>`).join('')}<li class="fin"><span class="mv">Abogado</span><span class="pz2">${fin}</span></li></ol>`;
const PT=[['Lee',c2.pasos[0][0]],['Revisa',c2.pasos[1][0]],['Ordena',c2.pasos[2][0]],['Redacta',c2.pasos[3][0]]];
const PF=[['Ordena',c1.pasos[0][0]],['Redacta',c1.pasos[1][0]],['Revisa',c1.pasos[2][0]],['Redacta',c1.pasos[3][0]],['Lee',c1.pasos[4][0]],['Redacta',c1.pasos[5][0]]];
const CASOS=[pipe(PT,c2.d),pipe(PF,c1.d)];

const lg=logo(C.negro,C.b);
const html=`<div class="r" id="inicio">
${navS(lg)}
<section class="hero"><div class="w">
<p class="kk">${kicker}</p>
<h1><span class="sal">Tú dices qué se repite.</span> <span class="sal">Nosotros lo construimos.</span></h1>
<div class="mesa g12">
<div class="iz"><p class="ld">${lead}</p><p class="et" id="ar-tareas">Marca lo que se repite en tu equipo</p>
<div class="chips" role="group" aria-labelledby="ar-tareas" ref="{{ chips }}">${chips}</div>
<p class="res"><span ref="{{ res }}" aria-live="polite">${resIni}</span></p></div>
<figure class="fig"><figcaption class="cap"><span class="kk">Tu sistema</span><span class="ley" aria-hidden="true"><i></i>Conectado<i class="l2"></i>Disponible</span></figcaption>
<div class="${clsIni}" ref="{{ sis }}" role="img" aria-label="Diagrama de tu sistema: las tareas que marcas entran como piezas en los módulos Lee, Ordena y Redacta, se conectan al núcleo de Macte, se revisan contra los documentos y llegan al abogado, que decide.">${DGD}${DGM}</div></figure>
</div></div></section>
<section class="ps"><div class="w g12"><div class="pa"><p class="kk">Hoy</p><h2 class="tt">${problema.t}</h2><p>${problema.p}</p></div><div class="pb"><p class="kk">Lo que hacemos</p><h2 class="tt">${solucion.t}</h2><p>${solucion.p}</p></div></div></section>
<section class="ct" id="como-trabajamos"><div class="w"><h2 class="tt">${etapasLead}</h2>${etapasS(i=>ETA[i])}</div></section>
<section class="ca" id="casos"><div class="w"><div class="g12 cab"><h2 class="tt">${casos.t}</h2><p class="sub">${casos.p}</p></div>
<ul class="cs2">${casos.l.map((c,i)=>`<li id="${c.id}"><div class="ctx"><p class="kk">Sistema 0${i+1}${c.k?' · '+c.k:''}</p><h3><span class="mk">${c.t}</span></h3><p>${c.p}</p></div>${CASOS[i]}</li>`).join('')}</ul></div></section>
<section class="dc"><div class="w g12"><div class="dct"><h2 class="tt">${decide.t}</h2><p>${decide.p}</p></div>
<div class="dcd" role="img" aria-label="Llega preparado: el borrador, la fuente de cada dato y alertas donde hay dudas. Tu equipo revisa, corrige y firma."><ul class="dpz"><li>Borrador listo</li><li>Fuente de cada dato</li><li>Alertas donde hay dudas</li></ul><span class="dln" aria-hidden="true"></span><div class="dac"><span>Revisa.</span><span>Corrige.</span><span>Firma.</span></div></div>
<div class="dcf">${confS()}</div></div></section>
<section class="co" id="contacto"><div class="w g12"><div class="cot"><h2>${contacto.t}</h2><p>${contacto.p}</p><div class="bts"><a class="btn" ref="{{ ag }}" href="${agIni}">Agenda 30 minutos ${flecha}</a><a class="btn sec" ref="{{ wa }}" href="${waIni}">WhatsApp</a></div></div>
<aside class="fi ${DEF.map(i=>'k'+i).join(' ')}" ref="{{ fi }}" aria-label="Lo que marcaste"><p class="kk">Lo que marcaste</p><ul>${T.map((t,i)=>`<li class="f${i}"><svg class="ck" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9"></circle><path d="M6 10.2l2.7 2.7L14 7.6"></path></svg>${t[0]}</li>`).join('')}<li class="vac">Nada marcado todavía</li><li class="fab">Revisión del abogado al final</li></ul><a class="cam" href="#inicio">Cambiar la selección</a></aside></div></section>
${pieS(lg)}
</div>`;

const I=T.map((_,i)=>i),Mi=[0,1,2];
const css=kitS+`
.r{background:#F3F1EC;color:#111113}.r button{font:inherit}.r .chip{font-size:15px}
.w{max-width:1280px;margin:0 auto;padding:0 40px}
.g12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}
.kk{font-size:13px;line-height:1.4;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}
.tt{font-weight:300;font-size:clamp(40px,4.2vw,62px);line-height:1.02;letter-spacing:-.04em;text-wrap:balance}
.r a:focus-visible,.r button:focus-visible{outline:2px solid #E0432B;outline-offset:3px}
.nav{max-width:1280px;margin:0 auto;padding:28px 40px}
.hero{padding:32px 0 144px}
.hero h1{margin-top:20px;font-size:clamp(52px,5.8vw,84px);line-height:.98;letter-spacing:-.045em}.hero h1 .sal{text-wrap:balance}
.mesa{margin-top:56px;border-top:1px solid #111113;padding-top:20px}
.iz{grid-column:1/span 4;padding-top:2px}.fig{grid-column:5/span 8;margin:0}
.ld{font-size:18px;line-height:1.5;max-width:30em}
.et{margin-top:28px;font-weight:600;font-size:16px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.chip{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 11px;border:1px solid #A5A3A0;border-radius:999px;background:none;color:#111113;font-size:15px;line-height:1.2;cursor:pointer;transition:border-color .6s cubic-bezier(.2,.7,.2,1)}
.ck{width:20px;height:20px;flex:none;display:block}.ck circle{fill:none;stroke:#A5A3A0;transition:fill .5s,stroke .5s}.ck path{fill:none;stroke:#F3F1EC;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:12;stroke-dashoffset:12;transition:stroke-dashoffset .6s .1s cubic-bezier(.2,.7,.2,1)}
.chip[aria-pressed=true]{border-color:#111113}.chip[aria-pressed=true] .ck circle{fill:#111113;stroke:#111113}.chip[aria-pressed=true] .ck path{stroke-dashoffset:0}
@media(hover:hover){.chip:hover .ck circle{stroke:#111113}}
.res{margin-top:28px;padding-top:14px;border-top:1px solid #D9D5CA;font-size:16px}
.cap{display:flex;justify-content:space-between;align-items:baseline;gap:24px;margin-bottom:14px}
.ley{display:flex;align-items:center;gap:8px;font-size:13px;color:#6B6A68}.ley i{display:inline-block;width:24px;border-top:1px solid #111113}.ley i.l2{margin-left:14px;border-top:1px dashed #A5A3A0}
/* diagrama */
.dg{display:block;width:100%;height:auto;overflow:visible}.dgM{display:none}
.dg text{font-family:Manrope,system-ui,sans-serif;fill:#111113}
.dg .vb{font-weight:300;letter-spacing:-.02em;fill:#6B6A68;transition:fill .6s cubic-bezier(.2,.7,.2,1)}.dg .vb.on{fill:#111113}.dg .ds,.mini .ds{fill:#6B6A68}
.dg .ba{fill:none;stroke:#A5A3A0;stroke-dasharray:3 4}
.dg .ov{fill:none;stroke:#111113;stroke-width:1.25;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1s cubic-bezier(.2,.7,.2,1)}
.dg .cn,.dg .co,.mini .cnf{fill:none;stroke:#111113;stroke-width:1.25}.dg .cf{fill:none;stroke:#D9D5CA}
.dg .hu{fill:none;stroke:#A5A3A0;stroke-dasharray:3 4}
.dg .pz{opacity:0;transform:translateX(-44px);transition:transform .8s cubic-bezier(.2,.7,.2,1),opacity .45s}
.pr{fill:#FBFAF7;stroke:#111113}.pc{fill:#111113}.pk{fill:none;stroke:#F3F1EC;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.dg .br{opacity:0;transform:scale(1.05);transform-box:fill-box;transform-origin:center;transition:opacity .3s .55s,transform .55s .55s cubic-bezier(.2,.7,.2,1)}.dg .br path{fill:none;stroke:#111113}
.dg .pl{fill:none;stroke:#111113;stroke-width:3;stroke-linecap:round;stroke-dasharray:.05 3;stroke-dashoffset:.05;opacity:0}
.ab{fill:#111113}.dg .abt{fill:#F3F1EC;font-weight:300;letter-spacing:-.01em}.dg .abs{fill:#A5A3A0}.dg .abf{stroke:#6B6A68}
.sis.sin *{transition:none!important}
${I.map(i=>`.sis.k${i} .p${i}`).join(',')}{opacity:1;transform:none}
${I.map(i=>`.sis.k${i} .b${i}`).join(',')}{opacity:1;transform:none}
${Mi.map(m=>`.sis.m${m} .o${m}`).join(',')}{stroke-dashoffset:0}
${Mi.map(m=>`.sis.m${m} .v${m}`).join(',')}{fill:#111113}
${Mi.map(m=>`.sis.q${m} .l${m}`).join(',')}{animation:ar-pulso 1s .35s cubic-bezier(.4,0,.2,1) both}
.sis.qo .lo{animation:ar-pulso .9s 1.25s cubic-bezier(.4,0,.2,1) both}
@keyframes ar-pulso{0%{stroke-dashoffset:.05;opacity:1}88%{opacity:1}100%{stroke-dashoffset:-1;opacity:0}}
/* problema y solución */
.ps{padding:0 0 160px}.ps .pa{grid-column:1/span 5}.ps .pb{grid-column:7/span 6}.ps .tt{margin-top:16px;font-size:clamp(36px,3.6vw,52px)}.ps .pa .tt{color:#6B6A68}.ps p:not(.kk){margin-top:20px;max-width:30em}
.ps .pa,.ps .pb{border-top:1px dashed #A5A3A0;padding-top:20px}.ps .pb{border-top:1px solid #111113}
/* etapas */
.ct{padding:160px 0;background:#FBFAF7;border-top:1px solid #D9D5CA;border-bottom:1px solid #D9D5CA}.ct>.w>.tt{max-width:12em}
.eta{margin-top:80px;gap:24px}.eta li{border-top:1px solid #111113;padding-top:28px}.mini{display:block;width:100%;height:auto;overflow:visible;margin-bottom:40px}.mini text{font-family:Manrope,system-ui,sans-serif;fill:#111113}
.eta .v{font-size:40px}.eta h3{font-size:20px}.eta p:not(.v){color:#6B6A68}
/* casos */
.ca{padding:160px 0}.ca .cab{align-items:end}.ca .cab .tt{grid-column:1/span 7}.ca .sub{grid-column:9/span 4;color:#6B6A68}
.cs2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:80px}.cs2>li{border-top:1px solid #111113;padding-top:28px}
.ctx h3{margin-top:18px;font-weight:300;font-size:32px;line-height:1.1;letter-spacing:-.025em}.ctx>p:last-child{margin-top:14px;max-width:28em;color:#6B6A68}
.mk{position:relative;display:inline-block;padding:10px 14px}.mk::before,.mk::after{content:"";position:absolute;width:12px;height:12px;border:1px solid #111113}.mk::before{left:0;top:0;border-right:0;border-bottom:0}.mk::after{right:0;bottom:0;border-left:0;border-top:0}
.pipe{margin-top:36px;max-width:520px}.pipe li{display:grid;grid-template-columns:84px minmax(0,1fr);align-items:center}.pipe li+li{margin-top:12px}
.mv{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}
.pz2{position:relative;display:flex;align-items:center;gap:10px;min-height:44px;padding:8px 16px 8px 11px;border:1px solid #111113;border-radius:3px;background:#FBFAF7;font-size:16px;line-height:1.35}
.pz2 .ck circle{fill:#111113;stroke:#111113}.pz2 .ck path{stroke-dashoffset:0}
.pipe li:not(:last-child) .pz2::after{content:"";position:absolute;left:21px;top:100%;height:13px;border-left:1px solid #111113}
.pipe .fin .pz2{background:#111113;color:#F3F1EC;padding-left:41px}.pipe .fin .mv{color:#111113}
/* decide */
.dc{background:#111113;color:#F3F1EC;padding:160px 0 144px}.dct{grid-column:1/span 5}.dct p{margin-top:24px;color:#A5A3A0;max-width:26em}
.dcd{grid-column:7/span 6;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,1.4fr) minmax(0,3.6fr);align-items:center;align-self:center}
.dpz{position:relative;display:grid;gap:16px}.dpz li{position:relative;display:flex;align-items:center;min-height:48px;padding:0 16px;border:1px solid #F3F1EC;border-radius:3px;font-size:16px}
.dpz li::after{content:"";position:absolute;left:100%;top:50%;width:24px;border-top:1px solid #F3F1EC}.dpz::after{content:"";position:absolute;left:calc(100% + 24px);top:24px;bottom:24px;border-left:1px solid #F3F1EC}
.dln{display:block;margin-left:24px;border-top:1px solid #F3F1EC}
.dac{position:relative;padding:20px 0 20px 24px;display:grid;gap:2px}.dac span{font-weight:300;font-size:clamp(32px,3vw,44px);line-height:1.12;letter-spacing:-.03em}
.dac::before,.dac::after{content:"";position:absolute;width:16px;height:16px;border:1px solid #F3F1EC}.dac::before{left:0;top:0;border-right:0;border-bottom:0}.dac::after{right:0;bottom:0;border-left:0;border-top:0}
.dcf{grid-column:1/-1;margin-top:120px}.dc .conf li{border-top-color:#6B6A68}.dc .conf span{color:#A5A3A0}
/* contacto */
.co{padding:160px 0}.cot{grid-column:1/span 7}.co h2{font-weight:300;font-size:clamp(48px,6vw,92px);line-height:.98;letter-spacing:-.045em}.cot>p{margin-top:28px;font-size:20px;max-width:26em}.cot .bts{margin-top:40px}
.fi{grid-column:9/span 4;align-self:end;border-top:1px solid #111113;padding-top:20px}.fi ul{display:grid;gap:8px;margin-top:16px}
.fi li{display:none;align-items:center;gap:10px;min-height:40px;padding:0 14px 0 10px;border:1px solid #111113;border-radius:3px;background:#FBFAF7;font-size:15px}.fi li .ck circle{fill:#111113;stroke:#111113}.fi li .ck path{stroke-dashoffset:0}
${I.map(i=>`.fi.k${i} .f${i}`).join(',')}{display:flex}.fi.n0 .vac{display:flex;border-style:dashed;border-color:#A5A3A0;color:#6B6A68;background:none}
.fi .fab{display:flex;background:#111113;color:#F3F1EC;margin-top:4px;padding-left:16px}
.cam{display:inline-flex;align-items:center;min-height:44px;margin-top:8px;font-size:15px;text-underline-offset:5px}
.pie{border-top:1px solid #D9D5CA;max-width:1280px;margin:0 auto}.pie .ds,.pie .cp{color:#6B6A68;opacity:1}
@media(max-width:1100px){.dcd{grid-column:1/-1;margin-top:64px}.dct{grid-column:1/span 8}.fi{grid-column:8/span 5}.cot{grid-column:1/span 7}}
@media(max-width:860px){.w{padding:0 20px}.nav{padding:20px}
.hero{padding:24px 0 96px}.hero h1{font-size:44px;line-height:1;letter-spacing:-.04em}.hero h1 .sal{margin-top:4px}
.mesa{display:block;margin-top:36px}.ld{font-size:17px}.fig{margin-top:56px}.dgD{display:none}.dgM{display:block}.cap{margin-bottom:18px}
.tt{font-size:38px}.ps{padding:0 0 96px}.ps .g12{display:block}.ps .pb{margin-top:56px}.ps .tt{font-size:32px}
.ct{padding:96px 0}.eta{margin-top:48px;gap:56px}.mini{margin-bottom:28px}
.ca{padding:96px 0}.ca .cab{display:block}.ca .sub{margin-top:16px}.cs2{grid-template-columns:1fr;gap:64px;margin-top:48px}.ctx h3{font-size:28px}.pipe li{grid-template-columns:72px minmax(0,1fr)}
.dc{padding:96px 0}.dc .g12{display:block}.dcd{display:block;margin-top:48px}.dpz li::after,.dpz::after{display:none}.dpz li+li::before{content:"";position:absolute;left:23px;bottom:100%;height:17px;border-left:1px solid #F3F1EC}.dln{width:1px;height:32px;margin:0 0 0 24px;border-top:0;border-left:1px solid #F3F1EC}.dac{padding:16px 0 16px 20px}.dac span{font-size:36px}.dcf{margin-top:72px}
.co{padding:96px 0}.co .g12{display:block}.co h2{font-size:48px}.cot>p{font-size:18px}.fi{margin-top:56px}
.pie{padding:48px 20px 32px}}`;

const js=`class Component extends DCLogic {
${cab2(['chips','sis','res','fi','ag','wa'],'this.arma(q);')}
arma(q) {
  const E = this.el, B = Array.from(E.chips.querySelectorAll('button')), N = ${JSON.stringify(T.map(t=>t[0]))}, M = ${JSON.stringify(T.map(t=>t[1]))};
  const S = new Set(${JSON.stringify(DEF)}), cl = E.sis.classList, lienzo = window.innerHeight > 2000, tt = [];
  const lista = (a) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  const pulso = (m) => { cl.remove('q0', 'q1', 'q2', 'qo'); void E.sis.getBoundingClientRect(); cl.add('q' + m, 'qo'); };
  const pinta = () => {
    B.forEach((b) => b.setAttribute('aria-pressed', S.has(+b.dataset.t) ? 'true' : 'false'));
    for (let i = 0; i < N.length; i++) { cl.toggle('k' + i, S.has(i)); E.fi.classList.toggle('k' + i, S.has(i)); }
    for (let m = 0; m < 3; m++) cl.toggle('m' + m, Array.from(S).some((i) => M[i] === m));
    const n = S.size, txt = lista(Array.from(S).sort((a, b) => a - b).map((i) => N[i].toLowerCase()));
    E.fi.classList.toggle('n0', !n);
    E.res.textContent = (n ? n + (n === 1 ? ' proceso' : ' procesos') : 'Ningún proceso marcado') + ' · revisión del abogado al final';
    const msg = 'Hola, quiero conversar con Macte sobre un sistema para ' + (n ? txt : 'un proceso de mi equipo legal') + '.';
    E.wa.setAttribute('href', 'https://wa.me/56973395820?text=' + encodeURIComponent(msg));
    E.ag.setAttribute('href', 'mailto:${MAIL}?subject=' + encodeURIComponent('Agendar 30 minutos') + '&body=' + encodeURIComponent(msg));
  };
  const cambia = (i) => { if (S.has(i)) S.delete(i); else { S.add(i); if (!q) pulso(M[i]); } pinta(); };
  B.forEach((b) => { const f = () => { tt.forEach(clearTimeout); cambia(+b.dataset.t); }; b.addEventListener('click', f); this.stop.push(() => b.removeEventListener('click', f)); });
  this.stop.push(() => { tt.forEach(clearTimeout); cl.remove('q0', 'q1', 'q2', 'qo', 'sin'); });
  if (q) { pinta(); return; }
  if (lienzo) { pinta(); const z = setInterval(() => cambia(2), 4200); this.stop.push(() => clearInterval(z)); return; }
  // al cargar, el sistema se arma pieza por pieza con la selección de partida
  const ini = Array.from(S); S.clear(); cl.add('sin'); pinta(); void E.sis.getBoundingClientRect(); cl.remove('sin');
  ini.forEach((i, k) => tt.push(setTimeout(() => { if (!S.has(i)) cambia(i); }, 450 + k * 650)));
}
}`;
export default {css,html,js};
