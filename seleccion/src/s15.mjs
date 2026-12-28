// 11 · Corte. Lo mismo, antes y después, separado por un corte en el ángulo exacto del trazo izquierdo de la A
// (330 de ancho por 700 de alto: 25,24° desde la vertical). La página está construida sobre los dos trazos de la A.
// Portada a todo el ancho: «Hoy» sobre negro (un amontonamiento denso de fragmentos reales del trabajo, en grises)
// y «Con tu sistema» sobre hueso (la misma información en una tabla, con su fuente). El corte se arrastra con el
// puntero o se mueve con un input range; en reposo barre una vez y queda dejando «orden.» del lado ordenado.
// Etapas: tres pares en miniatura con el mismo corte. Casos: su antes y después. Decide: la diagonal separa lo que
// hace el sistema de lo que decide el abogado. Cierre: aparece el segundo trazo y se encuentra con el primero en el
// vértice; es el único gesto de la A, en bermellón. En celular el corte pasa a la misma diagonal girada (más plana).
import {C,logo,APATH,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,confS,navS,pieS,kitS,botones} from './comun.mjs';
import {cab2} from '../../propuestas/src/comun.mjs';
import {util3,anios} from '../../propuestas/src/comun2.mjs';

const K=330/700, KH=+(400*K).toFixed(2), KC=+(210*K).toFixed(2), KM=+(32*K).toFixed(2);
let sd=17;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const f1=n=>+(+n).toFixed(1);

// ---- fragmentos reales del trabajo (una causa: Banco Ejemplo con Soto) ----
const DOCS=[
 ['Cartola histórica',['Cuenta corriente N.° 0-012-34567-8','03/03   Transferencia a terceros   620.000','03/03   Transferencia a terceros   640.000','03/03   Transferencia a terceros   600.000','03/03   Transferencia a terceros   620.000']],
 ['Resolución',['Santiago, catorce de abril de dos mil veintiséis.','Previo a proveer, precise las operaciones,','dentro de quinto día, bajo apercibimiento.','Rol C-925-2026']],
 ['Certificado',['Certifico que hoy, 27 de marzo, notifiqué','personalmente la demanda a doña María Soto.','Doy fe.']],
 ['Reclamo N.° 3381',['Desconoce cuatro operaciones','por un total de $2.480.000.']],
 ['En lo principal',['Cumple lo ordenado.','Otrosí: acompaña documentos.']],
 ['RE: RE: causa Soto',['¿Quién la tiene?','Adjunto la cartola de nuevo.']],
 ['Planilla de causas',['C-925-2026      Soto      pendiente','C-1.204-2026   Rojas     ¿notificado?','C-1.377-2026   Pérez     sentencia']],
 ['Nota',['¿Vence el 20 o el 21?','quinto día desde el estado diario']],
 ['Estado diario',['14 de abril de 2026','C-925-2026  Banco Ejemplo con Soto']],
 ['Cartola',['03/03   Transferencia   640.000','03/03   Transferencia   600.000']],
];
const SUEL=['$2.480.000','620.000','640.000','600.000','Rol C-925-2026','C-925-2026','14/04','27/03','03/03','Banco Ejemplo con Soto','bajo apercibimiento','previo a proveer','notifíquese','Doy fe.','téngase presente','quinto día','Cuenta corriente','Transferencia','plazo','¿20 o 21?','ver cartola','Ley 20.009','estado diario','Reclamo N.° 3381','urgente','S. J. L. en lo Civil','4 operaciones','¿quién la tiene?'];
const TIT=['Fojas 8.412','N.° 11.930','Compraventa','Inscripción de dominio','CBR de Santiago','Fojas 5.077, N.° 7.214','1983','Adjudicación','¿1996?','Fojas 940','N.° 2.305','Repertorio','Certificado de dominio vigente','Hipotecas y gravámenes','Prohibiciones','1971','Fojas 1.866','año 2008','copia autorizada','¿y la de 1996?','2021','Vigencia'];
const FRA=['C-925-2026','C-1.204-2026','C-1.377-2026','C-1.412-2026','C-1.530-2026','C-1.588-2026','C-1.602-2026','previo a proveer','¿notificado?','sentencia','¿apelar?','medida prejudicial','contestación','Ley 20.009','vence','¿plazo?','estado diario','cúmplase','demanda','$2.480.000','$1.930.000','$3.120.000'];

const GR=['$2.480.000','14/04','C-925-2026','620.000','¿20 o 21?','03/03','640.000','27/03'];
const DTIT=[['Inscripción',['Fojas 8.412, N.° 11.930','del año 2021','CBR de Santiago']],['Certificado',['de dominio vigente','Fojas 8.412, N.° 11.930']],['Hipotecas y gravámenes',['Fojas 5.077, N.° 7.214','año 2008']],['Adjudicación',['Fojas 1.866, N.° 2.305','año 1983']],['Compraventa',['Fojas 940, N.° 1.122','año 1971']],['Nota',['¿Y la de 1996?','pedir copia']]];
const DFRA=[['Estado diario',['C-1.204-2026   demanda','C-1.377-2026   sentencia']],['Resolución',['Previo a proveer,','precise las operaciones.']],['Planilla',['C-1.412-2026   prejudicial','C-1.530-2026   contestación']],['RE: Pérez',['¿Apelamos?','vence el viernes']],['Sentencia',['C-1.377-2026','se acoge la demanda']]];

// Amontonamiento denso: una grilla con desorden; en cada celda, un documento, un par de sueltos o un número grande.
// Se ubica al construir (posición en % del ancho y px de alto, con una regla CSS por pieza).
function pila(pre,Z,cols,rows,docs,sueltos,grandes,evita,k){
  let hb='',hf='',c='',n=0,id=0,is=0,ig=0;
  const cw=(Z.x1-Z.x0)/cols,rh=(Z.y1-Z.y0)/rows;
  const libre=(x,y,w,hh)=>!evita.some(([a,b,cc,d])=>x<cc&&x+w>a&&y<d&&y+hh>b);
  const pon=(x,y,sz,r,cl,txt,atras)=>{const cls=pre+(n++);c+=`.${cls}{left:${f1(x)}%;top:${Math.round(y)}px;font-size:${f1(sz)}px;transform:rotate(${f1(r)}deg)}`;const s=`<span class="fz ${cls} ${cl}">${txt}</span>`;if(atras)hb+=s;else hf+=s};
  const prueba=(x0,y0,w,hh,f)=>{for(let t=0;t<10;t++){const x=x0+(R()-.2)*cw,y=y0+(R()-.25)*rh;if(libre(x,y,w,hh)){f(x,y);return}}};
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const x0=Z.x0+i*cw,y0=Z.y0+j*rh,u=R();
    if(u<.46&&docs.length){const d=docs[id++%docs.length],sz=(11.5+R()*2.5)*k,ch=Math.max(d[0].length,...d[1].map(s=>s.length)),w=ch*sz*.52/Z.W*100,hh=(d[1].length+1)*sz*1.3;
      prueba(x0,y0,w,hh,(x,y)=>pon(x,y,sz,(R()-.5)*7,R()<.55?'g1':'g2',`<b>${d[0]}</b>${d[1].join('<br>')}`))}
    else if(u<.86){for(let m=0;m<2;m++){const t=sueltos[is++%sueltos.length],sz=(13+R()*7)*k,w=t.length*sz*.52/Z.W*100,hh=sz*1.3;
      prueba(x0,y0+m*rh*.4,w,hh,(x,y)=>pon(x,y,sz,(R()-.5)*12,(R()<.5?'g1':'g2')+(R()<.3?' w6':''),t))}}
    else{const t=grandes[ig++%grandes.length],sz=(32+R()*18)*k,w=t.length*sz*.5/Z.W*100,hh=sz*1.1;
      prueba(x0,y0,w,hh,(x,y)=>pon(x,y,sz,(R()-.5)*6,'g2 w3',t,true))}
  }
  return {h:hb+hf,c};
}
// portada: escritorio (escenario de 800 px) y celular (1140 px)
const PD=pila('pd',{x0:-2,x1:100,y0:300,y1:800,W:1440},12,6,DOCS,SUEL,GR,[[0,300,57,402],[3,410,19,448]],1);
const PM=pila('pm',{x0:-4,x1:100,y0:344,y1:640,W:390},3,5,DOCS,SUEL,GR,[[0,300,40,338]],.8);
// casos (figura de 420 px en escritorio y 760 en celular; el antes ocupa la parte izquierda o de arriba)
const pc=(pre,docs,lista,gr)=>({d:pila(pre+'d',{x0:0,x1:50,y0:56,y1:414,W:1200},6,5,docs,lista,gr,[[0,0,20,54]],1),m:pila(pre+'m',{x0:-3,x1:98,y0:44,y1:440,W:350},3,6,docs,lista,gr,[[0,0,42,42]],.82)});
const CT=pc('ct',DTIT,TIT,['1996','8.412','1983','11.930','2008']),CF=pc('cf',DFRA,FRA,['C-1.204','$1.930.000','C-925','C-1.377']);

// ---- tablas: la misma información, ordenada y con su fuente ----
const fila=(a,b,c)=>`<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`;
const tabla=(cap,cols,rows,id='')=>`<table${id}><caption class="lab">${cap}</caption><thead><tr>${cols.map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>fila(...r)).join('')}</tbody></table>`;
const TH=tabla('Con tu sistema',['Dato','Valor','Fuente'],[
 ['Causa','Banco Ejemplo con Soto, rol <span class="nw">C-925-2026</span>','Carátula'],
 ['Operaciones','Cuatro transferencias del 3 de marzo','Cartola de marzo'],
 ['Monto','$2.480.000','Cartola y reclamo N.° 3381'],
 ['Demanda','Notificada en persona el 27 de marzo','Certificado del receptor'],
 ['Resolución','Precisar las operaciones, en quinto día','Resolución del 14 de abril'],
 ['Vence','Lunes 20 de abril','Estado diario del 14 de abril']]);
const TT=tabla('Con tu sistema',['Año','Título','Inscripción'],anios.map(([a,t,i])=>t?[a,t,i]:[a,'<b>Falta</b>','Solicitud lista, con fojas, número y año']));
const TF=tabla('Con tu sistema',['Rol','Etapa','Próximo paso'],[
 ['C-925-2026','Previo a proveer','Cumplir lo ordenado: vence el 20 de abril'],
 ['C-1.204-2026','Demanda presentada','Notificar'],
 ['C-1.377-2026','Sentencia','Evaluar si procede apelar'],
 ['C-1.412-2026','Medida prejudicial','Redactar la demanda'],
 ['C-1.530-2026','Contestación','Revisar el escrito']]);

// ---- etapas: tres pares en miniatura con el mismo corte ----
const sg=(x,y,a,l)=>{const dx=Math.cos(a)*l/2,dy=Math.sin(a)*l/2;return `M${f1(x-dx)} ${f1(y-dy)}L${f1(x+dx)} ${f1(y+dy)}`};
function par(i,antes,despues,lbl){
  const W=400,H=260,xt=f1(200+H/2*K),xb=f1(200-H/2*K),L=`0,0 ${xt},0 ${xb},${H} 0,${H}`,Rr=`${xt},0 ${W},0 ${W},${H} ${xb},${H}`;
  return `<svg class="mi" viewBox="0 0 ${W} ${H}" role="img" aria-label="${lbl}"><defs><clipPath id="c15i${i}"><polygon points="${L}"></polygon></clipPath><clipPath id="c15d${i}"><polygon points="${Rr}"></polygon></clipPath></defs><polygon points="${L}" fill="#111113"></polygon><polygon points="${Rr}" fill="#FBFAF7"></polygon><g clip-path="url(#c15i${i})">${antes}</g><g clip-path="url(#c15d${i})">${despues}</g><text class="ml" x="16" y="28">Hoy</text><text class="ml md" x="384" y="244" text-anchor="end">Con tu sistema</text></svg>`;
}
// Ordena: el proceso enredado, y el mismo proceso mapeado en tres pasos
let enr='';for(let n=0;n<7;n++){const p=()=>[f1(14+R()*190),f1(44+R()*196)];const a=p(),b=p(),c=p(),d=p();enr+=`M${a}C${b} ${c} ${d}`}
const pal=[['correo',24,78,-6],['carpeta',96,142,5],['¿quién?',30,206,-3],['planilla',118,92,8]].map(([t,x,y,r])=>`<text class="mt" x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})">${t}</text>`).join('');
const m1=par(0,`<path d="${enr}" fill="none" stroke="#6B6A68" stroke-width="1.4"></path>${pal}`,
 `<path d="M290 70V194" stroke="#111113" stroke-width="1.2"></path>${[['Llega',70],['Lo hace',132],['Se traba',194]].map(([t,y])=>`<circle cx="290" cy="${y}" r="5" fill="#111113"></circle><text class="mx" x="306" y="${y+5}">${t}</text>`).join('')}`,'Antes, un proceso enredado; después, el mismo proceso mapeado en tres pasos: llega, lo hace, se traba');
// Automatiza: papeles sueltos, y un borrador listo para revisar
const hoja=(cx,cy,w,h,r,f,s,l)=>{let t='';for(let j=0;j<7;j++){const y=-h/2+16+j*11,ww=(j===6?.4:.74)*w;t+=`<path d="M${f1(-w/2+10)} ${f1(y)}h${f1(ww)}" stroke="${l}" stroke-width="2"></path>`}return `<g transform="translate(${cx} ${cy}) rotate(${r})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${f}" stroke="${s}" stroke-width="1.2"></rect>${t}</g>`};
const m2=par(1,hoja(66,104,70,92,-12,'#111113','#6B6A68','#6B6A68')+hoja(112,150,70,92,7,'#111113','#A5A3A0','#6B6A68')+hoja(66,192,70,92,-4,'#111113','#6B6A68','#6B6A68'),
 `<g><rect x="278" y="44" width="92" height="170" fill="#F3F1EC" stroke="#111113" stroke-width="1.2"></rect>${[0,1,2,3,4,5,6,7].map(j=>`<path d="M290 ${66+j*13}h${j===7?36:66}" stroke="#111113" stroke-width="2"></path>`).join('')}<circle cx="296" cy="194" r="7" fill="#111113"></circle><path d="M292.6 194.2l2.3 2.3l4.4-4.6" fill="none" stroke="#F3F1EC" stroke-width="1.4"></path><text class="mx ms" x="309" y="198">Listo</text></g>`,'Antes, papeles sueltos; después, un borrador ordenado y listo para revisar');
// Crece: pocas causas antes, muchas después, y el mismo reloj partido por el corte
const reloj=(c)=>`<circle cx="200" cy="130" r="26" fill="none" stroke="${c}" stroke-width="1.4"></circle><path d="M200 130L186 122M200 130L214 119" stroke="${c}" stroke-width="1.6" stroke-linecap="round"></path>${[0,1,2,3].map(j=>{const a=j*Math.PI/2;return `<path d="M${f1(200+Math.cos(a)*21)} ${f1(130+Math.sin(a)*21)}L${f1(200+Math.cos(a)*25)} ${f1(130+Math.sin(a)*25)}" stroke="${c}" stroke-width="1.4"></path>`}).join('')}`;
const m3=par(2,[0,1,2,3].map(j=>`<rect x="24" y="${92+j*22}" width="${[86,70,92,60][j]}" height="7" fill="#6B6A68" transform="rotate(${[-3,2,-1,3][j]} 60 ${96+j*22})"></rect>`).join('')+reloj('#F3F1EC'),
 Array.from({length:12},(_,j)=>`<rect x="284" y="${44+j*14}" width="${j%5===4?60:86}" height="7" fill="#111113"></rect>`).join('')+reloj('#111113'),'Antes, pocas causas; después, muchas más con el mismo reloj');
const MI=[m1,m2,m3];

// ---- cierre: la A. El primer trazo está; el segundo aparece y se encuentra con él en el vértice ----
const cuna=`${f1(-0.3*330)},${f1(700+0.3*700)} ${f1(1.7*330)},${f1(700-1.7*700)} -4000,${f1(700-1.7*700)} -4000,${f1(700+0.3*700)}`;
const ux=-.4264,uy=-.9045,S0=[632.5+40*.4264,700+40*.9045],S1=[632.5+820*ux,700+820*uy];
const ACI=`<svg class="aci" viewBox="0 0 660 700" aria-hidden="true"><defs><clipPath id="c15pd"><path d="M330 0L660 700L605 700L330 116.7Z"></path></clipPath></defs>
<polygon class="cuna" points="${cuna}"></polygon>
<path class="t1" d="M0 700L330 0L330 116.7L55 700Z"></path>
<g clip-path="url(#c15pd)"><path class="t2" d="M${f1(S0[0])} ${f1(S0[1])}L${f1(S1[0])} ${f1(S1[1])}" pathLength="1"></path></g>
<path class="af" d="${APATH}"></path>
<text class="csp" transform="translate(${f1(39.6-38*.9045)} ${f1(616-38*.4264)}) rotate(${f1(-Math.atan2(700,330)*180/Math.PI)})">Como se pide.</text></svg>`;

const lg=logo(C.hueso,C.bc);
const cabeza=(h1)=>`<div class="cab"><p class="kk">${kicker}</p>${h1}<p class="ld">${lead}</p></div>`;
const html=`<div class="r" id="inicio">
${navS(lg)}
<section class="st" ref="{{ st }}" aria-label="Hoy y con tu sistema, separados por un corte que puedes mover">
<div class="ly hoy">${cabeza(`<h1 class="h1">Lo mismo, en <span ref="{{ ord }}">orden.</span></h1>`)}<p class="lab lh">Hoy</p>
<div class="pila pd" aria-hidden="true">${PD.h}</div><div class="pila pm" aria-hidden="true">${PM.h}</div></div>
<div class="ly sis"><div aria-hidden="true">${cabeza(`<p class="h1">Lo mismo, en orden.</p>`)}</div><div class="tab"><span class="ancla" ref="{{ labm }}"></span>${TH}</div></div>
<input class="cut" type="range" min="0" max="1000" step="10" value="550" ref="{{ cut }}" aria-label="Corte entre hoy y con tu sistema" aria-valuetext="55 % hoy, 45 % con tu sistema">
</section>
<section class="ps"><div class="w g12"><div class="pa"><p class="kk">Hoy</p><h2>${problema.t}</h2><p>${problema.p}</p></div><span class="raya" aria-hidden="true"></span><div class="pb"><p class="kk">Con tu sistema</p><h2>${solucion.t}</h2><p>${solucion.p}</p></div></div></section>
<section class="ct" id="como-trabajamos"><div class="w"><h2 class="tt">${etapasLead}</h2><ol class="eta">${etapas.map((e,i)=>`<li>${MI[i]}<p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="w"><div class="g12 cab2"><h2 class="tt">${casos.t}</h2><p class="sub">${casos.p}</p></div>
<ul class="cs3">${casos.l.map((c,i)=>{const P=i?CF:CT,T=i?TF:TT;return `<li id="${c.id}"><div class="g12 ctx"><div class="ct1">${c.k?`<p class="kk">${c.k}</p>`:''}<h3>${c.t}</h3></div><p class="ct2">${c.p}</p></div>
<figure class="cf"><div class="ly hoy" aria-hidden="true"><p class="lab">Hoy</p><div class="pila pd">${P.d.h}</div><div class="pila pm">${P.m.h}</div></div><div class="ly sis"><div class="tw">${T}</div></div></figure></li>`}).join('')}</ul></div></section>
<section class="dc"><div class="w g12"><div class="dsi"><p class="kk">Lo que hace el sistema</p><p class="dg">El sistema prepara el borrador e indica de dónde sale cada dato.</p></div>
<div class="dab"><p class="kk">Lo que decide el abogado</p><h2>${decide.t}</h2><p>Tu equipo revisa, corrige y firma.</p></div></div></section>
<section class="cn"><div class="w">${confS()}</div></section>
<section class="fin" id="contacto" ref="{{ fin }}"><div class="fa">${ACI}</div><div class="w g12"><div class="ft"><h2>${contacto.t}</h2><p>${contacto.p}</p>${botones()}</div></div></section>
${pieS(lg)}
</div>`;

const THUMB=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23111113' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 6.5L3.5 12L9 17.5M15 6.5L20.5 12L15 17.5'/%3E%3C/svg%3E")`;
const xh='28px + var(--v) * (100% - 56px)';
const css=kitS+`
.r{background:#F3F1EC;color:#111113}
.w{max-width:1280px;margin:0 auto;padding:0 40px}
.g12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}
.kk,.lab{font-size:13px;line-height:1.4;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.kk{color:#6B6A68}
.tt{font-weight:300;font-size:clamp(40px,4.2vw,62px);line-height:1.02;letter-spacing:-.04em;text-wrap:balance}
.r a:focus-visible{outline:2px solid #E0432B;outline-offset:3px}
.nav{background:#111113;color:#F3F1EC;padding:28px max(40px,calc(50% - 600px))}.nav .btn{background:#F3F1EC;color:#111113}.nav .btn:hover{background:#E6E3DA}.nav a:focus-visible{outline-color:#FF6A4D}
/* portada: dos capas iguales; la de hueso se recorta por el corte */
.st{position:relative;height:800px;overflow:hidden;--v:.55;-webkit-user-select:none;user-select:none}.st.cerca{cursor:ew-resize}
.ly{position:absolute;inset:0}.ly.hoy{background:#111113;color:#F3F1EC}.ly.sis{background:#F3F1EC;color:#111113}
.st>.sis{clip-path:polygon(calc(${xh} + ${KH}px) 0,100% 0,100% 100%,calc(${xh} - ${KH}px) 100%)}
.cab{position:absolute;left:0;right:0;top:0;max-width:1280px;margin:0 auto;padding:48px 40px 0;pointer-events:none}
.hoy .kk{color:#A5A3A0}
.h1{margin-top:28px;font-weight:300;font-size:clamp(64px,8.9vw,132px);line-height:.95;letter-spacing:-.045em;white-space:nowrap}
.ld{margin-top:36px;font-size:20px;line-height:1.5;max-width:27em}
.lab{color:#6B6A68}.hoy .lab{color:#A5A3A0}
.lh{position:absolute;left:max(40px,calc(50% - 600px));top:350px}
.pila{position:absolute;inset:0;pointer-events:none}.pm{display:none}
.fz{position:absolute;white-space:nowrap;line-height:1.3;transform-origin:0 0;font-variant-numeric:tabular-nums;white-space:pre}.fz b{display:block;font-weight:600;letter-spacing:.1em;text-transform:uppercase;font-size:.84em;margin-bottom:.15em}
.g1{color:#A5A3A0}.g2{color:#6B6A68}.w3{font-weight:300;letter-spacing:-.03em}.w4{font-weight:400}.w6{font-weight:600}
${PD.c}${PM.c}${CT.d.c}${CT.m.c}${CF.d.c}${CF.m.c}
.ancla{display:block;height:0}.tab{position:absolute;top:346px;left:calc(55% + 52px);right:max(40px,calc(50% - 600px))}
.r table{width:100%;border-collapse:collapse;font-size:16px;line-height:1.35}.r caption{caption-side:top;text-align:left;padding-bottom:14px}
.r thead th{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68;text-align:left;padding:0 16px 10px 0;border-bottom:1px solid #111113}
.r tbody th,.r tbody td{padding:12px 16px 12px 0;border-bottom:1px solid #D9D5CA;vertical-align:top;text-align:left}
.r tbody th{font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#6B6A68;padding-top:14px;white-space:nowrap}
.r tbody td:last-child{font-size:14px;color:#6B6A68;padding-right:0}.r td b{font-weight:600}.nw{white-space:nowrap}
.tab th:nth-child(1){width:25%}.tab th:nth-child(2){width:42%}
.cut{position:absolute;z-index:3;left:0;top:calc(50% - 28px);width:100%;height:56px;margin:0;padding:0;background:none;-webkit-appearance:none;appearance:none;cursor:ew-resize;pointer-events:none}
.cut::-webkit-slider-runnable-track{height:56px;background:none;border:0}.cut::-moz-range-track{height:56px;background:none;border:0}
.cut::-webkit-slider-thumb{pointer-events:auto;cursor:grab;-webkit-appearance:none;appearance:none;width:56px;height:56px;border-radius:50%;border:1px solid #111113;background:#F3F1EC ${THUMB} center/24px no-repeat;box-shadow:0 0 0 1px #F3F1EC}
.cut::-moz-range-thumb{pointer-events:auto;cursor:grab;width:54px;height:54px;border-radius:50%;border:1px solid #111113;background:#F3F1EC ${THUMB} center/24px no-repeat;box-shadow:0 0 0 1px #F3F1EC}
.cut:focus{outline:none}.cut:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 3px #F3F1EC,0 0 0 5px #E0432B}.cut:focus-visible::-moz-range-thumb{box-shadow:0 0 0 3px #F3F1EC,0 0 0 5px #E0432B}
/* problema y solución: el corte como raya */
.ps{padding:160px 0}.ps .g12{position:relative}.ps .pa{grid-column:1/span 5}.ps .pb{grid-column:8/span 5}
.ps h2{margin-top:18px;font-weight:300;font-size:clamp(36px,3.6vw,52px);line-height:1.04;letter-spacing:-.04em;text-wrap:balance}.ps .pa h2{color:#6B6A68}.ps p:not(.kk){margin-top:20px;max-width:28em}
.raya{position:absolute;left:50%;top:-24px;bottom:-24px;border-left:1px solid #111113;transform:skewX(-${f1(Math.atan(K)*180/Math.PI*100)/100}deg)}
/* etapas */
.ct{padding:0 0 160px}.ct .tt{max-width:12em}.eta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:80px}
.mi{display:block;width:100%;height:auto;margin-bottom:36px}.mi text{font-family:Manrope,system-ui,sans-serif}.mi .ml{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;fill:#A5A3A0}.mi .md{fill:#6B6A68}
.mi .mt{font-size:13px;fill:#A5A3A0}.mi .mx{font-size:15px;fill:#111113}.mi .ms{font-size:13px}
.eta .v{font-weight:300;font-size:40px;line-height:1.1;letter-spacing:-.03em}.eta h3{margin-top:8px;font-size:20px}.eta p:not(.v){margin-top:8px;color:#6B6A68;max-width:24em}
/* casos */
.ca{padding:0 0 160px}.cab2{align-items:end}.cab2 .tt{grid-column:1/span 7}.cab2 .sub{grid-column:9/span 4;color:#6B6A68}
.cs3>li{margin-top:96px}.ctx{align-items:end;border-top:1px solid #111113;padding-top:24px}.ct1{grid-column:1/span 6}.ct1 h3{margin-top:12px;font-weight:300;font-size:36px;line-height:1.1;letter-spacing:-.03em}.ct2{grid-column:8/span 5;color:#6B6A68}
.cf{position:relative;height:420px;margin:32px 0 0;overflow:hidden}.cf .hoy .lab{position:absolute;left:24px;top:22px}
.cf>.sis{clip-path:polygon(calc(46% + ${KC}px) 0,100% 0,100% 100%,calc(46% - ${KC}px) 100%)}.cf>.hoy{clip-path:polygon(0 0,calc(46% + ${KC}px + 1px) 0,calc(46% - ${KC}px + 1px) 100%,0 100%)}
.cf .tw{position:absolute;top:22px;left:calc(46% + 132px);right:32px}.cf th:nth-child(1){width:22%}
/* decide: el corte separa lo que hace el sistema de lo que decide el abogado */
.dc{position:relative;overflow:hidden;padding:160px 0}
.dc::before{content:"";position:absolute;top:0;bottom:0;left:50%;width:150%;background:#111113;transform:skewX(-${f1(Math.atan(K)*180/Math.PI*100)/100}deg);transform-origin:0 50%}
.dc .g12{position:relative}.dsi{grid-column:1/span 5}.dg{margin-top:20px;font-weight:300;font-size:clamp(28px,2.6vw,38px);line-height:1.22;letter-spacing:-.025em;max-width:13em}
.dab{grid-column:8/span 5;margin-top:120px;color:#F3F1EC}.dab .kk{color:#A5A3A0}.dab h2{margin-top:18px;font-weight:300;font-size:clamp(44px,5vw,76px);line-height:1;letter-spacing:-.045em}.dab p:last-child{margin-top:20px;font-size:20px}
.cn{padding:120px 0 0}.cn .conf span{color:#6B6A68}
/* cierre */
.fin{position:relative;overflow:hidden;height:720px;margin-top:120px}
.fa{position:absolute;inset:0}.aci{position:absolute;left:max(40px,calc(50% - 600px));bottom:80px;height:500px;width:auto;overflow:visible}
.cuna{fill:#111113}.t1,.af{fill:#E0432B}.t2{fill:none;stroke:#E0432B;stroke-width:84;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.2s cubic-bezier(.2,.7,.2,1)}
.af{opacity:0}.fin.on .t2{stroke-dashoffset:0}.fin.ya .af{opacity:1}
.csp{font-family:Manrope,system-ui,sans-serif;font-size:34px;font-weight:300;letter-spacing:-.01em;fill:#F3F1EC;opacity:0;transition:opacity 1s 1.1s}.fin.on .csp{opacity:1}
.fin .g12{position:relative;height:100%;align-items:center}.ft{grid-column:7/span 6}.ft h2{font-weight:300;font-size:clamp(48px,5.6vw,88px);line-height:.98;letter-spacing:-.045em}.ft>p{margin-top:28px;font-size:20px;max-width:26em}.ft .bts{margin-top:40px}
.pie{background:#111113;color:#F3F1EC}.pie .pg{max-width:1200px;margin:0 auto}.pie .cp{color:#A5A3A0;opacity:1;max-width:1200px;margin-left:auto;margin-right:auto}.pie .ds{color:#A5A3A0;opacity:1}.pie a:focus-visible{outline-color:#FF6A4D}
@media(max-width:1100px){.tab{left:calc(52% + 24px)}.ft{grid-column:6/span 7}}
@media(max-width:860px){.w{padding:0 20px}.nav{padding:20px}
.st{height:1180px}.st>.sis{clip-path:polygon(0 calc(${xh} - (100vw - 32px) * ${K.toFixed(4)}),100% calc(${xh} + ${KM}px),100% 100%,0 100%)}
.cab{padding:36px 20px 0}.h1{margin-top:20px;font-size:50px;line-height:1;letter-spacing:-.04em;white-space:normal}.ld{margin-top:24px;font-size:17px}
.lh{left:20px;top:312px}.pd{display:none}.pm{display:block}
.tab{top:700px;left:20px;right:20px}.tab thead{display:none}.tab tbody tr{display:grid;grid-template-columns:108px minmax(0,1fr);border-bottom:1px solid #D9D5CA;padding:9px 0}.tab tbody th,.tab tbody td{border:0;padding:0}.tab td{font-size:15px}.tab caption{padding-bottom:8px}.tab tbody th{padding-top:2px}.tab tbody td:last-child{grid-column:2;margin-top:2px;font-size:13px}
.cut{left:calc(100% - 622px);width:1180px;transform:rotate(90deg);cursor:ns-resize;touch-action:none}
.ps{padding:96px 0}.ps .g12{display:block}.ps h2{font-size:32px}.raya{position:relative;display:block;left:40px;top:0;bottom:auto;width:0;height:72px;margin:48px 0}
.ct{padding:0 0 96px}.eta{grid-template-columns:1fr;gap:56px;margin-top:48px}.mi{margin-bottom:28px}
.ca{padding:0 0 96px}.cab2{display:block}.cab2 .sub{margin-top:16px}.cs3>li{margin-top:64px}.ctx{display:block}.ct1 h3{font-size:28px}.ct2{margin-top:14px}
.cf{height:880px;margin-top:28px}.cf>.sis{clip-path:polygon(0 calc(45% - (100vw - 40px) * ${(K/2).toFixed(4)}),100% calc(45% + (100vw - 40px) * ${(K/2).toFixed(4)}),100% 100%,0 100%)}
.cf .hoy .lab{left:16px;top:16px}.cf>.hoy{clip-path:polygon(0 0,100% 0,100% calc(45% + (100vw - 40px) * ${(K/2).toFixed(4)} + 1px),0 calc(45% - (100vw - 40px) * ${(K/2).toFixed(4)} + 1px))}.cf .tw{top:auto;bottom:20px;left:16px;right:16px}.cf thead{display:none}.cf tbody tr{display:grid;grid-template-columns:108px minmax(0,1fr);padding:9px 0;border-bottom:1px solid #D9D5CA}.cf tbody th,.cf tbody td{border:0;padding:0}.cf tbody td:last-child{grid-column:2;font-size:13px;margin-top:2px}.cf caption{padding-bottom:10px}
.dc{padding:96px 0 112px}.dc::before{left:0;width:100%;transform:none;clip-path:polygon(0 calc(46% - 100vw * ${(K/2).toFixed(4)}),100% calc(46% + 100vw * ${(K/2).toFixed(4)}),100% 100%,0 100%)}
.dc .g12{display:block}.dg{font-size:28px}.dab{margin-top:200px}.dab h2{font-size:44px}.dab p:last-child{font-size:18px}
.cn{padding:80px 0 0}
.fin{height:auto;margin-top:96px;display:flex;flex-direction:column-reverse}.fin .g12{display:block;height:auto}.ft h2{font-size:48px}.ft>p{font-size:18px}
.fa{position:relative;inset:auto;height:440px;margin-top:64px;overflow:hidden}.aci{left:44px;bottom:48px;height:320px}.csp{font-size:40px}
.pie{padding:48px 20px 32px}}`;

const js=`class Component extends DCLogic {
${cab2(['st','cut','ord','labm','fin'],'this.corte(q); this.cierre(q);')}
${util3}
bz(x) { let t = x; for (let i = 0; i < 8; i++) { const u = 1 - t, X = 3 * .2 * t * u * u + 3 * .2 * t * t * u + t * t * t - x, D = 3 * .2 * u * u + 6 * (.2 - .2) * t * u + 3 * (1 - .2) * t * t; if (Math.abs(D) < 1e-6) break; t = Math.max(0, Math.min(1, t - X / D)); } const u = 1 - t; return 3 * .7 * t * u * u + 3 * t * t * u + t * t * t; }
corte(q) {
  const E = this.el, st = E.st, cut = E.cut, mov = matchMedia('(max-width: 860px)'), K = 330 / 700, lienzo = window.innerHeight > 2000;
  let v = .55, an = 0, toc = false, drag = false;
  const lim = (a, b, c) => Math.max(b, Math.min(c, a));
  const pon = (x) => { v = lim(x, 0, 1); st.style.setProperty('--v', v.toFixed(4)); cut.value = String(Math.round(v * 1000)); const p = Math.round(v * 100); cut.setAttribute('aria-valuetext', p + ' % hoy, ' + (100 - p) + ' % con tu sistema'); };
  // reposo: en escritorio, el corte pasa justo antes de «orden.»; en celular, sobre la tabla
  const reposo = () => {
    const r = st.getBoundingClientRect(), W = st.clientWidth, H = st.clientHeight;
    if (mov.matches) { const l = E.labm.getBoundingClientRect(), yh = l.top - r.top - 26 - 32 * K; return lim((yh - 28) / (H - 56), .45, .8); }
    const o = E.ord.getBoundingClientRect(), fs = parseFloat(getComputedStyle(E.ord).fontSize) || 100, px = o.left - r.left - fs * .1, py = o.top - r.top + o.height * .58;
    return lim((px - (H / 2 - py) * K - 28) / (W - 56), .36, .64);
  };
  const barre = () => { const a = v, b = reposo(), t0 = performance.now(), D = 2600; const f = (t) => { if (toc) return; const u = Math.min(1, (t - t0) / D); pon(a + (b - a) * this.bz(u)); if (u < 1) an = requestAnimationFrame(f); else an = 0; }; an = requestAnimationFrame(f); };
  this.stop.push(() => cancelAnimationFrame(an));
  const suelta = () => { toc = true; cancelAnimationFrame(an); an = 0; };
  this.oir(cut, 'input', () => { suelta(); pon(cut.value / 1000); });
  const mide = (e) => { const r = st.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, W = st.clientWidth, H = st.clientHeight, xl = 28 + v * (W - 56) + (H / 2 - y) * K; return { d: x - xl, n: (x - (H / 2 - y) * K - 28) / (W - 56) }; };
  this.oir(st, 'pointerdown', (e) => { if (mov.matches || e.target === cut || e.button) return; const m = mide(e); if (Math.abs(m.d) > 48) return; drag = true; suelta(); try { st.setPointerCapture(e.pointerId); } catch (z) {} pon(m.n); e.preventDefault(); });
  this.oir(st, 'pointermove', (e) => { if (mov.matches) return; const m = mide(e); if (drag) pon(m.n); else st.classList.toggle('cerca', Math.abs(m.d) < 48 && e.target !== cut); });
  const fin = () => { drag = false; };
  this.oir(st, 'pointerup', fin); this.oir(st, 'pointercancel', fin); this.oir(st, 'pointerleave', () => st.classList.remove('cerca'));
  this.oir(mov, 'change', () => { if (!drag) pon(reposo()); });
  this.oir(window, 'resize', () => { if (!toc && !an) pon(reposo()); });
  this.stop.push(() => { st.classList.remove('cerca'); st.style.removeProperty('--v'); });
  const listo = (f) => { if (document.fonts && document.fonts.ready) document.fonts.ready.then(f); else f(); };
  if (q) { pon(.55); listo(() => { if (!toc) pon(reposo()); }); return; }
  // en reposo (y en el canvas): todo es «hoy» y el corte barre una vez, con calma, hasta su lugar
  pon(.97); listo(() => this.en(lienzo ? 400 : 650, barre));
}
cierre(q) {
  const f = this.el.fin, on = () => { f.classList.add('on'); this.en(1500, () => f.classList.add('ya')); };
  this.stop.push(() => f.classList.remove('on', 'ya'));
  if (q) { f.classList.add('on', 'ya'); return; }
  if (window.innerHeight > 2000) { this.en(1800, on); return; }
  const a = f.querySelector('.aci') || f, io = new IntersectionObserver((e) => { if (e.some((z) => z.isIntersecting)) { io.disconnect(); this.en(200, on); } }, { threshold: .6 });
  io.observe(a); this.stop.push(() => io.disconnect());
}
}`;
export default {css,html,js};
