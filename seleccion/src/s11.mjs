// 7 · Lente. Un objeto sobre la mesa: una resolución de ejemplo y un lente de precisión. Bajo el lente, el texto se vuelve
// análisis (cada campo encuadrado con su etiqueta) y el panel «Datos encontrados» dice de dónde sale cada dato: página y línea.
// Es un ejemplo de lo que construimos para un equipo de litigación, no un producto.
// Sin cursor (celular, reposo, canvas, teclado) el lente recorre la resolución solo y se detiene en cada dato; elegir un dato del
// panel lleva el lente a su fuente. El resto habla el mismo idioma: las etapas son vistas bajo el lente, los casos son fichas con
// su fuente, el registro muestra quién revisó y el cierre deja el lente sobre «tu proceso».
// La A aparece una sola vez como gesto: el índice bermellón del bisel del lente, de 7 px. Aparte, solo el logo del menú y el del pie.
import {C,APATH,logo,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cab2} from '../../propuestas/src/comun.mjs';
import {util3} from '../../propuestas/src/comun2.mjs';

// ---- la resolución de ejemplo: una línea por renglón (las fuentes citan página y línea) ----
// [clave, etiqueta, valor que entrega el sistema, línea, etiqueta bajo el lente (con el dato ya normalizado)]
const DATOS=[['tribunal','Tribunal','1.er Juzgado Civil de Ejemplo',3,'Tribunal'],['rol','Rol','C-4.218-2026',4,'Rol'],['partes','Partes','Ejemplo con Banco Demo S.A.',5,'Partes'],['fecha','Fecha','12-03-2026',6,'Fecha · 12-03-2026'],['materia','Materia','Ley N.° 20.009',8,'Materia'],['monto','Monto','$2.480.000',9,'Monto · CLP'],['plazo','Plazo','5 días: acompañar la cartola',14,'Plazo · 5 días']];
const ETQ=Object.fromEntries(DATOS.map(d=>[d[0],d[4]]));
const DOC=[[1,'FOJA: 12 .- doce .-','h'],[2,'NOMENCLATURA','1. [40] Resolución'],[3,'JUZGADO','[[tribunal|1.er Juzgado Civil de Ejemplo]]'],[4,'CAUSA ROL','[[rol|C-4.218-2026]]'],[5,'CARATULADO','[[partes|EJEMPLO / BANCO DEMO S.A.]]'],0,
 [6,'Santiago, [[fecha|doce de marzo de dos mil veintiséis]].'],0,
 [7,'A lo principal: por interpuesta demanda de'],[8,'indemnización conforme a la [[materia|Ley N.° 20.009]],'],[9,'por la suma de [[monto|$2.480.000]], más reajustes,'],[10,'intereses y costas. Traslado.'],
 [11,'Al otrosí: por acompañados los documentos,'],[12,'con citación.'],[13,'Previo a proveer, la demandante acompañe la'],[14,'cartola de su cuenta [[plazo|dentro de quinto día]],'],[15,'bajo apercibimiento de tenerla por no'],[16,'presentada.'],0,
 [17,'Proveyó doña Ana Ejemplo Rojas, Juez Titular.']];
DATOS.forEach(([k,,,n])=>{const l=DOC.find(d=>d&&d[0]===n);if(!l||!l.join('').includes('[['+k+'|'))throw new Error(`s11: el dato «${k}» no está en la línea ${n}`)});
const linea=(l,ana)=>{
 if(!l)return '<p class="gap"></p>';
 const [n,a,b]=l, campo=/\[\[/.test(a+(b||'')), f=s=>s.replace(/\[\[(\w+)\|([^\]]+)\]\]/g,(m,k,v)=>`<span class="cm" data-c="${k}"${ana?` data-k="${ETQ[k]}"`:''}>${v}</span>`);
 const nu=`<i class="nl${ana&&campo?' fu':''}">${n}</i>`;
 if(b==='h')return `<p class="ln">${nu}${a}</p>`;
 if(b!==undefined)return `<p class="ln">${nu}<span class="rk">${a}</span>: ${f(b)}</p>`;
 return `<p class="ln">${nu}${f(a)}</p>`;
};
const capa=ana=>DOC.map(l=>linea(l,ana)).join('')+'<p class="ej">Documento de ejemplo</p>';
// el bisel del lente: anillo negro con marcas cada 5° y, solo en la portada, el índice: una A bermellón de 7 px
const bisel=conA=>{let t='';for(let i=0;i<72;i++){if(conA&&(i===0||i===1||i===71))continue;const a=i/72*Math.PI*2-Math.PI/2,r1=98.6,r0=r1-(i%6?2.6:5.2);t+=`M${(Math.cos(a)*r0).toFixed(2)} ${(Math.sin(a)*r0).toFixed(2)}L${(Math.cos(a)*r1).toFixed(2)} ${(Math.sin(a)*r1).toFixed(2)}`}
 return `<svg viewBox="-100 -100 200 200" aria-hidden="true"><circle r="95.4" fill="none" stroke="#111113" stroke-width="9.2"></circle><circle r="90.4" fill="none" stroke="#6B6A68" stroke-width=".5"></circle><path d="${t}" stroke="#F3F1EC" stroke-width=".7" fill="none"></path>${conA?`<path d="${APATH}" transform="translate(-3.49 -99.2) scale(${(7.4/700).toFixed(5)})" fill="#FF6A4D"></path>`:''}</svg>`};
const casoT=casos.l.find(c=>c.id==='titulos'), casoF=casos.l.find(c=>c.id==='fraude');
const TR=[['2021','Compraventa','Fs. 8.412 · N.° 11.930'],['2008','Compraventa','Fs. 5.077 · N.° 7.214'],['1996','Falta la inscripción','Solicitud lista',1],['1983','Adjudicación','Fs. 1.866 · N.° 2.305'],['1971','Compraventa','Fs. 940 · N.° 1.122']];
const causa=(rol,mo,cls,oculta)=>`<div class="ficha ${cls}"${oculta?' aria-hidden="true"':''}><p class="fh"><span>Causa ${rol}</span><span>Ejemplo</span></p><dl class="dd"><div><dt>Tribunal</dt><dd>1.er Juzgado Civil de Ejemplo</dd></div><div><dt>Monto</dt><dd>${mo}</dd></div><div><dt>Plazo</dt><dd><span class="bx" data-k="Al día">Quinto día, en seguimiento</span></dd></div><div><dt>Escrito</dt><dd>Cumple lo ordenado, listo para revisar</dd></div></dl></div>`;

const E='cubic-bezier(.2,.7,.2,1)', SOMBRA='0 1px 2px rgba(17,17,19,.08),0 10px 24px rgba(17,17,19,.10),0 32px 64px rgba(17,17,19,.10)';
const css=`.r{background:#F3F1EC;color:#111113;--P:max(40px,calc((100% - 1280px) / 2))}.r canvas{width:100%;height:100%}.r button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;text-align:left}
.btn{background:#111113;color:#F3F1EC}.btn:hover{background:#6B6A68;color:#F3F1EC}.sec{background:transparent;color:#111113;box-shadow:inset 0 0 0 1px #111113}.sec:hover{background:#F3F1EC;color:#111113}.bts{display:flex;flex-wrap:wrap;gap:12px}
.r a:focus-visible,.r button:focus-visible{outline:2px solid #E0432B;outline-offset:3px}.de a:focus-visible,.pie a:focus-visible{outline-color:#FF6A4D}
.k{font-size:13px;font-weight:600;line-height:1.4;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}
.nav{padding:28px var(--P);background:#E6E3DA}
/* portada: la mesa (piedra), la hoja con sombra, el lente encima y el panel, una tarjeta clara más arriba aún */
.por{background:#E6E3DA;padding:16px var(--P) 120px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:32px;align-items:start}
.pt{grid-column:1/6;grid-row:1;padding-top:64px}.pt h1{margin-top:28px;font-size:clamp(56px,6vw,88px);line-height:1;letter-spacing:-.045em}.pt h1 span{display:block}
.pt .ld{margin-top:32px;font-size:20px;line-height:1.5;max-width:24em}.pt .btn{margin-top:40px}
.cap{grid-column:1/6;grid-row:2;align-self:end;margin-top:72px;padding-top:16px;border-top:1px solid #A5A3A0;font-size:15px;line-height:1.5;color:#6B6A68;max-width:25em}.cap b{font-weight:400;color:#111113}
.mesa{grid-column:6/13;grid-row:1/3;position:relative;margin:0;padding-top:24px}
.hoja{position:relative;width:76%;aspect-ratio:1/1.32;background:#FBFAF7;box-shadow:${SOMBRA};container-type:inline-size;touch-action:pan-y;cursor:crosshair}
.capa{position:absolute;inset:0;padding:7cqw 5cqw 6cqw 10.5cqw;font-size:2.5cqw;line-height:1.95;white-space:nowrap}.capa p{margin:0}
.base{color:#6B6A68}.ana{z-index:1;background:#FBFAF7;color:#111113;clip-path:circle(0px at 50% 50%);transform:scale(1.2);transform-origin:50% 50%;pointer-events:none}
.ln{position:relative}.gap{height:1.95em}.rk{display:inline-block;width:8.4em}.nl{position:absolute;right:calc(100% + 2.6cqw);font-style:normal;font-size:.74em;letter-spacing:.04em;font-variant-numeric:tabular-nums}.nl.fu{color:#E0432B;font-weight:600}
.ej{position:absolute;left:10.5cqw;bottom:5cqw;font-size:.72em;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.ana .cm{position:relative;outline:1.5px solid #E0432B;outline-offset:.2em;border-radius:1px}.ana .cm::before{opacity:0;transition:opacity .4s ${E};content:attr(data-k);position:absolute;left:-.32em;bottom:calc(100% + .32em);padding:.2em .55em;background:#111113;color:#F3F1EC;font-size:.56em;font-weight:600;line-height:1.25;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}.ana .cm.cerca::before{opacity:1}
.lente{position:absolute;left:0;top:0;z-index:2;width:216px;height:216px;border-radius:50%;pointer-events:none;box-shadow:0 2px 4px rgba(17,17,19,.22),0 18px 36px rgba(17,17,19,.22);transform:translate(120px,260px);will-change:transform}.lente svg{width:100%;height:100%}
.panel{position:absolute;right:0;top:136px;z-index:3;width:min(312px,43%);background:#FBFAF7;box-shadow:0 1px 2px rgba(17,17,19,.1),0 16px 36px rgba(17,17,19,.14),0 48px 96px rgba(17,17,19,.12);padding:22px 22px 10px}
.phd{display:flex;justify-content:space-between;gap:12px;padding-bottom:12px}.phd span{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}.phd span+span{color:#6B6A68;font-variant-numeric:tabular-nums}
.dt{position:relative;display:grid;grid-template-columns:5.9em minmax(0,1fr);column-gap:10px;width:100%;min-height:44px;padding:10px 0 10px 14px;border-top:1px solid #D9D5CA}
.dt::before{content:"";position:absolute;left:0;top:10px;bottom:10px;width:2px;background:#E0432B;transform:scaleY(0);transform-origin:50% 0;transition:transform .6s ${E}}.dt.on::before{transform:none}
.dk{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;line-height:1.9;color:#6B6A68}.dv{font-size:15px;line-height:1.35;color:#6B6A68;transition:color .6s ${E}}.df{grid-column:2;margin-top:2px;font-size:12.5px;line-height:1.35;color:#6B6A68;font-variant-numeric:tabular-nums}
.dt.vis .dv,.dt.vis .dk{color:#111113}
/* secciones */
.sc{padding:152px var(--P)}.cab{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:32px;align-items:end}.cab>h2{grid-column:1/8;font-weight:300;font-size:clamp(40px,4.6vw,68px);line-height:1.03;letter-spacing:-.04em}.cab>p{grid-column:9/13;font-size:19px;line-height:1.5;color:#6B6A68}
.ps{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:32px}.ps>div{grid-column:span 6;padding-top:24px;border-top:1px solid #111113}.ps>div+div{grid-column:7/13}.ps h2{font-weight:300;font-size:clamp(36px,3.6vw,54px);line-height:1.05;letter-spacing:-.035em;max-width:11em}.ps p{margin-top:20px;font-size:19px;line-height:1.5;max-width:26em}.ps .ka{margin-bottom:24px}
.vis3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px;margin-top:96px}.vis3 .cv{height:360px}.vis3 .v{margin-top:24px;font-weight:300;font-size:44px;line-height:1;letter-spacing:-.04em}.vis3 h3{margin-top:16px;font-weight:400;font-size:19px;line-height:1.4;letter-spacing:0}.vis3 li>p:last-child{margin-top:4px;font-size:17px;line-height:1.5;color:#6B6A68;max-width:22em}
.cas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px;margin-top:96px}.obj{position:relative;height:480px;background:#E6E3DA;display:flex;align-items:center;justify-content:center;overflow:hidden}
.cas .k{margin-top:32px}.cas h3{margin-top:12px;font-weight:300;font-size:34px;line-height:1.08;letter-spacing:-.03em}.cas article>p:last-child{margin-top:12px;font-size:18px;line-height:1.5;max-width:26em}
.ficha{background:#FBFAF7;box-shadow:${SOMBRA};padding:22px 26px 14px;width:min(440px,84%)}.fh{display:flex;justify-content:space-between;gap:16px;padding-bottom:12px;border-bottom:1px solid #111113}.fh span{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}.fh span+span{color:#6B6A68}
.tr li{position:relative;display:grid;grid-template-columns:3em minmax(0,1fr) auto;column-gap:14px;align-items:baseline;padding:11px 0;border-bottom:1px solid #D9D5CA;font-size:15px;line-height:1.35}.tr li:last-child{border-bottom:0}.tr b{font-weight:300;font-size:21px;letter-spacing:-.02em}.tr .sr{font-size:12.5px;color:#6B6A68;text-align:right;font-variant-numeric:tabular-nums}
.tr .fa{margin-top:18px;outline:1.5px solid #E0432B;outline-offset:-1px;padding-left:10px;padding-right:10px;margin:18px -10px 0;border-bottom-color:transparent}.tr .fa .sr{color:#111113}
.bx,.tr .fa{position:relative}.bx{outline:1.5px solid #E0432B;outline-offset:3px}.bx::before,.tr .fa::before{content:attr(data-k);position:absolute;left:-4.5px;bottom:calc(100% + 3px);padding:2px 7px;background:#111113;color:#F3F1EC;font-size:10px;font-weight:600;line-height:1.3;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}.tr .fa::before{left:-1.5px;bottom:100%}
.pila{position:relative;width:min(440px,84%);height:296px;margin-top:40px}.pila .ficha{position:absolute;left:0;right:0;top:0;width:auto;transition:transform 1.2s ${E}}
.pila .f2{transform:translate(0,0)}.pila .f3{transform:translate(0,0)}.pila.on .f2{transform:translate(16px,-20px) rotate(1.2deg)}.pila.on .f3{transform:translate(32px,-40px) rotate(2.4deg)}
.dd>div{display:grid;grid-template-columns:5.6em minmax(0,1fr);column-gap:12px;padding:13px 0;border-bottom:1px solid #D9D5CA;font-size:15px;line-height:1.35}.dd>div:last-child{border-bottom:0}.dd dt{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;line-height:1.9;color:#6B6A68}.dd dd{margin:0}
.de{background:#111113;color:#F3F1EC;padding:152px var(--P)}.de .cab>h2{grid-column:1/7}.de .cab>p{grid-column:1/7;grid-row:2;margin-top:24px;color:#A5A3A0;max-width:26em}.de .cab{align-items:start}
.reg{grid-column:8/13;grid-row:1/4;align-self:start;background:#FBFAF7;color:#111113;box-shadow:0 24px 64px rgba(0,0,0,.45);padding:22px 26px 10px}.reg .dd dd b{font-weight:400;position:relative}
.de .conf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px;margin-top:120px}.de .conf li{border-top:1px solid #6B6A68;padding-top:16px}.de .conf b{display:block;font-weight:400;font-size:19px}.de .conf span{display:block;margin-top:4px;font-size:16px;line-height:1.5;color:#A5A3A0}
.co{background:#E6E3DA;padding:152px var(--P) 168px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:32px;align-items:center}.co .ct{grid-column:1/7}.co h2{margin-top:24px;font-weight:300;font-size:clamp(52px,6.4vw,96px);line-height:1;letter-spacing:-.045em}.co .ct>p:not(.k){margin-top:28px;font-size:20px;line-height:1.5;max-width:24em}.co .bts{margin-top:40px}
.tu{grid-column:8/13;position:relative;background:#FBFAF7;box-shadow:${SOMBRA};padding:40px 40px 36px}.tu .nt{margin-top:48px;padding-top:16px;border-top:1px solid #D9D5CA;font-size:15px;line-height:1.5;color:#6B6A68}.tu .tt{font-weight:300;font-size:32px;line-height:1.1;letter-spacing:-.03em}.tu .fl{display:flex;align-items:baseline;gap:16px;margin-top:28px;font-size:17px}.tu .fl i{flex:1;border-bottom:1px solid #A5A3A0;height:1px}
.tu .bx2{position:absolute;outline:1.5px dashed #E0432B;outline-offset:0}.tu .bx2::before{content:attr(data-k);position:absolute;left:-1.5px;bottom:100%;padding:2px 7px;background:#111113;color:#F3F1EC;font-size:10px;font-weight:600;line-height:1.3;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}
.tu .lente{transform:none;width:128px;height:128px}.tu .lente::before{content:"";position:absolute;left:10%;right:10%;top:50%;height:1.5px;margin-top:-.75px;background:#6B6A68}.tu .lente::after{content:"";position:absolute;left:30%;bottom:50%;width:2px;height:24px;background:#E0432B;animation:par 1.1s steps(1) infinite}@keyframes par{50%{opacity:0}}
.pie{background:#111113;color:#F3F1EC;padding:72px var(--P) 40px}.pie .ds{margin-top:12px;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#A5A3A0}.pie .cp{margin-top:56px;color:#A5A3A0}
@media(max-width:1100px){.panel{width:46%;top:96px}.dv{font-size:14px}}
@media(max-width:860px){.nav{padding:20px}.por{display:flex;flex-direction:column;padding:8px 20px 80px}.pt{padding-top:24px}.pt h1{margin-top:20px;font-size:48px;line-height:1}.pt .ld{margin-top:24px;font-size:18px}.pt .btn{margin-top:28px}.cap{order:3;margin-top:48px}
.mesa{padding-top:40px}.hoja{width:100%;aspect-ratio:1/1.36}.ej{bottom:9cqw}.capa{font-size:3.1cqw;line-height:1.8;padding:7cqw 4cqw 6cqw 9.5cqw}.rk{width:7.6em}.panel{position:relative;right:auto;top:auto;width:auto;margin:-24px 12px 0;padding:18px 18px 6px}
.sc,.de{padding:88px 20px}.cab{display:block}.cab h2{font-size:38px}.cab p{margin-top:20px;font-size:18px}.ps{display:block}.ps>div+div{margin-top:56px}.ps h2{font-size:34px}.ps p{font-size:18px}
.vis3{grid-template-columns:1fr;gap:64px;margin-top:48px}.vis3 .cv{height:330px}.vis3 .v{font-size:40px}
.cas{grid-template-columns:1fr;gap:72px;margin-top:48px}.obj{height:420px}.cas h3{font-size:30px}.ficha{padding:18px 18px 10px;width:88%}.tr li{column-gap:10px;font-size:14px}.tr .sr{font-size:12px}.pila{height:290px;width:84%}.dd>div{font-size:14px}
.de .conf{grid-template-columns:1fr;gap:24px;margin-top:64px}.reg{margin-top:48px}.co{display:block;padding:88px 20px 96px}.co h2{font-size:46px}.co .ct>p:not(.k){font-size:18px}.tu{margin-top:64px;padding:28px 24px 28px}.tu .lente{width:104px;height:104px}}`;

const html=`<div class="r" id="inicio">
${navS(logo(C.negro,C.b))}
<section class="por" ref="{{ portada }}"><div class="pt"><p class="k">${kicker}</p><h1><span>Cada dato,</span> <span>con su fuente.</span></h1><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a>
</div>
<p class="cap"><b>Lo construimos para un equipo de litigación:</b> el sistema lee cada resolución y deja cada dato con su página y su línea. <span ref="{{ pista }}">Pasa el lente por la resolución o elige un dato del panel.</span> Documento ficticio.</p>
<figure class="mesa"><div class="hoja" ref="{{ hoja }}"><div class="capa base">${capa(0)}</div><div class="capa ana" ref="{{ ana }}" aria-hidden="true">${capa(1)}</div><div class="lente" ref="{{ lente }}" aria-hidden="true">${bisel(1)}</div></div>
<figcaption class="panel" ref="{{ panel }}"><p class="phd"><span>Datos encontrados</span><span ref="{{ cuenta }}">7 de 7</span></p><ul>${DATOS.map(([k,t,v,n])=>`<li><button class="dt vis" type="button" data-c="${k}"><span class="dk">${t}</span><span class="dv">${v}</span><span class="df">pág. 1, línea ${n}</span></button></li>`).join('')}</ul></figcaption></figure></section>
<section class="sc"><div class="ps"><div><p class="k ka">El problema</p><h2>${problema.t}</h2><p>${problema.p}</p></div><div><p class="k ka">La solución</p><h2>${solucion.t}</h2><p>${solucion.p}</p></div></div></section>
<section class="sc" id="como-trabajamos" style="padding-top:0"><div class="cab"><h2>${etapasLead}</h2><p>Tres vistas bajo el lente: primero ordenamos, después automatizamos y al final crece.</p></div>
<ol class="vis3">${etapas.map((e,i)=>`<li><div class="cv"><canvas ref="{{ v${i} }}" aria-hidden="true"></canvas></div><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></section>
<section class="sc" id="casos" style="padding-top:0"><div class="cab"><h2>${casos.t}</h2><p>${casos.p}</p></div>
<div class="cas"><article id="titulos"><div class="obj"><div class="ficha"><p class="fh"><span>Estudio de títulos</span><span>Ejemplo</span></p><ol class="tr">${TR.map(([a,t,s,f])=>`<li${f?` class="fa" data-k="Falta"`:''}><b>${a}</b><span>${t}</span><span class="sr">${s}</span></li>`).join('')}</ol></div></div>
<p class="k">Caso 1</p><h3>${casoT.t}</h3><p>${casoT.p}</p></article>
<article id="fraude"><div class="obj"><div class="pila" ref="{{ pila }}">${causa('C-5.112-2026','$1.315.000','f3',1)}${causa('C-3.907-2026','$890.000','f2',1)}${causa('C-4.218-2026','$2.480.000','f1',0)}</div></div>
<p class="k">Caso 2 · ${casoF.k}</p><h3>${casoF.t}</h3><p>${casoF.p}</p></article></div></section>
<section class="de"><div class="cab"><h2>${decide.t}</h2><p>${decide.p}</p><div class="reg"><p class="fh"><span>Registro</span><span>Ejemplo</span></p><dl class="dd"><div><dt>Dato</dt><dd>Monto: $2.480.000</dd></div><div><dt>Fuente</dt><dd>Resolución, pág. 1, línea 9</dd></div><div><dt>Preparó</dt><dd>El sistema, 12 de marzo, 09:14</dd></div><div><dt>Revisó</dt><dd><span class="bx" data-k="Aprobado">Abogada a cargo, 12 de marzo, 11:02</span></dd></div></dl></div></div>
<ul class="conf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></section>
<section class="co" id="contacto"><div class="ct"><p class="k">Miremos de cerca tu proceso</p><h2>${contacto.t}</h2><p>${contacto.p}</p>${botones()}</div>
<div class="tu" aria-hidden="true" ref="{{ tu }}"><p class="tt">Tu proceso</p><p class="fl"><span>Qué llega</span><i></i></p><p class="fl"><span>Quién lo hace</span><i></i></p><p class="fl"><span>Dónde se traba</span><i></i></p><p class="fl" ref="{{ fila }}"><span>Qué se repite</span><i></i></p><p class="nt">Lo completamos contigo en la primera conversación.</p><span class="bx2" ref="{{ caja }}" data-k="Aquí partimos"></span><div class="lente" ref="{{ lente2 }}">${bisel(0)}</div></div></section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['portada','hoja','ana','lente','panel','cuenta','pista','v0','v1','v2','pila','tu','fila','caja','lente2'],'this.lupa(q); this.vistas(q); this.fichas(q); this.cierre();')}
${util3}
ez(v) { v = this.cl(v); return 1 - Math.pow(1 - v, 3); }
ezio(v) { v = this.cl(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }
// ---- el lente de la portada ----
lupa(q) {
  const E = this.el, H = E.hoja, A = E.ana, L = E.lente, F = this.todos(E.panel, '.dt'), B = this.todos(H, '.base .cm'), Z = this.todos(A, '.cm'), K = 1.2, fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const idx = F.map((f) => B.findIndex((b) => b.dataset.c === f.dataset.c));
  if (!fino) E.pista.textContent = 'El lente recorre la resolución solo; toca un dato del panel para ver su fuente.';
  let w = 0, h = 0, R = 0, Ri = 0, C = [], P = null, i = 0, t0 = 0, ahora = 0, ult = -9, foco = -1, raf = 0, prev = 0, ver = true; const M = { x: 0, y: 0 }, vistos = new Set();
  const mide = () => { const r = H.getBoundingClientRect(); w = H.clientWidth; h = H.clientHeight; if (!w || !r.width) return; const k = w / r.width; R = Math.max(72, Math.min(140, w * .235)); Ri = R * .9;
    C = idx.map((j) => { const z = B[j].getBoundingClientRect(); return { x: (z.left - r.left) * k + Math.min(z.width * k / 2, Ri / K * .6), y: (z.top + z.height / 2 - r.top) * k }; }); L.style.width = L.style.height = (R * 2).toFixed(1) + 'px'; if (!P && C.length) P = { x: C[0].x, y: C[0].y }; };
  const pon = () => {
    if (!P) return; const x = Math.max(R * .4, Math.min(w - R * .4, P.x)), y = Math.max(R * .4, Math.min(h - R * .4, P.y));
    A.style.clipPath = 'circle(' + (Ri / K).toFixed(1) + 'px at ' + x.toFixed(1) + 'px ' + y.toFixed(1) + 'px)'; A.style.transformOrigin = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
    L.style.transform = 'translate(' + (x - R).toFixed(1) + 'px,' + (y - R).toFixed(1) + 'px)';
    let n = vistos.size, cer = -1, dm = Ri / K * .8; C.forEach((c, j) => { const d = Math.hypot(c.x - x, c.y - y), on = d < Ri / K * .9; if (d < dm) { dm = d; cer = j; } if (on) vistos.add(j); if (F[j].classList.contains('on') !== on) F[j].classList.toggle('on', on); });
    const zc = cer < 0 ? '' : F[cer].dataset.c; Z.forEach((z) => { const v = z.dataset.c === zc; if (z.classList.contains('cerca') !== v) z.classList.toggle('cerca', v); });
    if (vistos.size !== n || !this.yaCuenta) { this.yaCuenta = true; F.forEach((f, j) => f.classList.toggle('vis', vistos.has(j))); E.cuenta.textContent = vistos.size + ' de ' + C.length; }
  };
  const cerca = () => { let b = 0, d = 1e9; C.forEach((c, j) => { const z = Math.hypot(c.x - P.x, c.y - P.y); if (z < d) { d = z; b = j; } }); return b; };
  const meta = (j) => ({ x: C[j].x, y: C[j].y - Ri / K * .16 });
  const paso = (t) => {
    const dt = prev ? Math.min(.1, (t - prev) / 1000) : 0; prev = t; ahora += dt; if (!C.length) mide(); if (!P) return;
    let T, rap = 3.2;
    if (foco >= 0) T = meta(foco);
    else if (ahora - ult < 2.4) { T = M; rap = 11; }
    else { if (ult > 0) { ult = -9; i = cerca(); t0 = ahora; } if (ahora - t0 > 2.8) { i = (i + 1) % C.length; t0 = ahora; } T = meta(i); }
    const k = 1 - Math.exp(-dt * rap); P.x += (T.x - P.x) * k; P.y += (T.y - P.y) * k; pon();
  };
  // con el cursor el lente lo sigue; con el dedo va donde se toca; al elegir un dato del panel va a su fuente
  const aqui = (e) => { const r = H.getBoundingClientRect(), k = w / r.width; M.x = (e.clientX - r.left) * k; M.y = (e.clientY - r.top) * k; ult = ahora || .01; if (q) { P.x = M.x; P.y = M.y; pon(); } };
  this.oir(H, 'pointermove', (e) => { if (e.pointerType !== 'touch') aqui(e); }); this.oir(H, 'pointerdown', aqui); this.oir(H, 'pointerleave', (e) => { if (e.pointerType !== 'touch') ult = ahora - 1.8; });
  const elige = (j) => { foco = j; i = j; t0 = ahora; if (q) { const m = meta(j); P.x = m.x; P.y = m.y; pon(); } };
  F.forEach((f, j) => { this.oir(f, 'focus', () => elige(j)); this.oir(f, 'click', () => elige(j)); this.oir(f, 'pointerenter', (e) => { if (e.pointerType !== 'touch') elige(j); }); this.oir(f, 'pointerleave', () => { if (document.activeElement !== f) { foco = -1; t0 = ahora; } }); this.oir(f, 'blur', () => { foco = -1; t0 = ahora; }); });
  const ro = new ResizeObserver(() => { mide(); pon(); }); ro.observe(H); if (document.fonts) document.fonts.ready.then(() => { mide(); pon(); });
  mide();
  if (q) { if (C.length) { const m = meta(5); P = { x: m.x, y: m.y }; } C.forEach((c, j) => vistos.add(j)); pon(); this.stop.push(() => ro.disconnect()); return; }
  const io = new IntersectionObserver((e) => { ver = e[0].isIntersecting; }); io.observe(H);
  const loop = (t) => { if (ver) paso(t); else prev = 0; raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop);
  this.stop.push(() => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); });
}
// ---- ordena, automatiza y crece: tres vistas bajo el mismo lente (sin la A) ----
caps(x, s, X, Y, f, c) { x.font = '600 ' + f + 'px Manrope, sans-serif'; x.fillStyle = c; if ('letterSpacing' in x) { x.letterSpacing = (f * .12).toFixed(2) + 'px'; x.fillText(s.toUpperCase(), X, Y); x.letterSpacing = '0px'; } else x.fillText(s.toUpperCase(), X, Y); }
caja(x, X, Y, w, h, tag, f, a) { x.globalAlpha *= a; x.strokeStyle = '#E0432B'; x.lineWidth = 1.5; x.strokeRect(X, Y, w, h); if (tag) { x.font = '600 ' + f + 'px Manrope, sans-serif'; const tw = x.measureText(tag.toUpperCase()).width + f * (1.2 + tag.length * .12); x.fillStyle = '#111113'; x.fillRect(X - .75, Y - f * 1.7, tw, f * 1.7); this.caps(x, tag, X + f * .55, Y - f * .48, f, '#F3F1EC'); } x.globalAlpha /= a || 1; }
vista(c, quieto, dib) {
  this.lienzo(c, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); if (!W || !H) return; const R = Math.min(W, H) / 2 - 32, cx = W / 2, cy = H / 2 - 14, r = R * .905;
    x.save(); x.shadowColor = 'rgba(17,17,19,.24)'; x.shadowBlur = 26; x.shadowOffsetY = 12; x.fillStyle = '#FBFAF7'; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill(); x.restore();
    x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.clip(); dib(x, cx, cy, r, t); x.restore(); x.globalAlpha = 1;
    x.lineWidth = R * .092; x.strokeStyle = '#111113'; x.beginPath(); x.arc(cx, cy, R * .954, 0, 7); x.stroke(); x.lineWidth = .6; x.strokeStyle = '#6B6A68'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
    x.strokeStyle = '#F3F1EC'; x.lineWidth = 1; x.beginPath(); for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, r1 = R * .986, r0 = r1 - (i % 6 ? R * .026 : R * .052); x.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); x.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); } x.stroke();
  }, quieto);
}
vistas(q) {
  const E = this.el, gris = '#A5A3A0';
  // ordena: lo que llega, suelto, se acomoda en un índice; el lente marca dónde se traba
  this.vista(E.v0, q, (x, cx, cy, r, t) => {
    const T = t < 0 ? 8 : (t + .3) % 10.5, it = ['Resoluciones', 'Cartolas', 'Correos', 'Certificados', 'Contratos'], n = it.length, rw = r * 1.32, rh = r * .19, g = r * .075, y0 = cy - (n * rh + (n - 1) * g) / 2, f = Math.max(8.5, r * .062);
    x.globalAlpha = t < 0 ? 1 : this.cl(T / .5) * (1 - this.cl((T - 9.8) / .6));
    for (let i = 0; i < n; i++) { const u = t < 0 ? 1 : this.ez(this.cl((T - .5 - i * .45) / 1.2)), X1 = cx - rw / 2, Y1 = y0 + i * (rh + g), X0 = cx + (this.az(i, 2) - .5) * r * 1.1 - rw / 2, Y0 = cy + (this.az(i, 7) - .5) * r * 1.2 - rh / 2;
      x.save(); x.translate((X0 + (X1 - X0) * u) + rw / 2, (Y0 + (Y1 - Y0) * u) + rh / 2); x.rotate((this.az(i, 4) - .5) * 1.1 * (1 - u));
      x.fillStyle = '#F3F1EC'; x.fillRect(-rw / 2, -rh / 2, rw, rh); x.strokeStyle = '#D9D5CA'; x.lineWidth = 1; x.strokeRect(-rw / 2 + .5, -rh / 2 + .5, rw - 1, rh - 1);
      const iw = rh * .5, ih = rh * .64; x.fillStyle = '#FBFAF7'; x.fillRect(-rw / 2 + rh * .32, -ih / 2, iw, ih); x.strokeStyle = gris; x.strokeRect(-rw / 2 + rh * .32 + .5, -ih / 2 + .5, iw - 1, ih - 1);
      this.caps(x, it[i], -rw / 2 + rh * .32 + iw + rh * .34, f * .36, f, '#111113'); x.fillStyle = gris; x.fillRect(rw / 2 - rh * .3 - r * .2, -.75, r * .2 * (.5 + this.az(i, 9) * .5), 1.5); x.restore(); }
    const b = t < 0 ? 1 : this.ez(this.cl((T - 3.6) / .6)); if (b > 0) this.caja(x, cx - rw / 2 - 4, y0 + 2 * (rh + g) - 4, rw + 8, rh + 8, 'Se traba', Math.max(8, r * .055), b);
  });
  // automatiza: el agente encuadra los datos de la resolución y arma el borrador, cada dato con su línea
  this.vista(E.v1, q, (x, cx, cy, r, t) => {
    // automatiza: el agente encuadra en la resolución los datos que importan y arma el borrador; cada dato lleva su línea
    const T = t < 0 ? 7 : (t + .2) % 10, f = Math.max(10.5, r * .085), fc = Math.max(8, f * .7), X = cx - r * .72, D = [['Rol', 'C-4.218-2026', 4, 'CAUSA ROL: '], ['Monto', '$2.480.000', 9, 'por la suma de '], ['Plazo', 'quinto día', 14, 'cartola dentro de ']];
    x.globalAlpha = t < 0 ? 1 : this.cl(T / .5) * (1 - this.cl((T - 9.3) / .6));
    D.forEach((d, i) => { const y = cy - r * .5 + i * f * 2.55, s = d[3]; x.font = '400 ' + f + 'px Manrope, sans-serif'; x.fillStyle = '#6B6A68'; x.fillText(s, X, y); const sw = x.measureText(s).width;
      x.fillStyle = '#111113'; x.fillText(d[0] === 'Plazo' ? d[1] : d[1], X + sw, y); const vw = x.measureText(d[1]).width, a = t < 0 ? 1 : this.ez(this.cl((T - .8 - i * .7) / .45)); if (a > 0) this.caja(x, X + sw - 3, y - f * 1.02, vw + 6, f * 1.42, d[0], fc, a); });
    const by = cy + r * .14, bw = r * 1.44, bx = cx - bw / 2, bh = r * .7; x.fillStyle = '#F3F1EC'; x.fillRect(bx, by, bw, bh); x.strokeStyle = '#D9D5CA'; x.lineWidth = 1; x.strokeRect(bx + .5, by + .5, bw - 1, bh - 1); this.caps(x, 'Borrador', bx + f, by + f * 1.6, fc, '#6B6A68');
    D.forEach((d, j) => { const y = by + f * 3.3 + j * f * 1.75, a = t < 0 ? 1 : this.cl((T - 3.2 - j * .7) / .5); this.caps(x, d[0], bx + f, y, fc, '#6B6A68'); if (a <= 0) return; x.font = '400 ' + f + 'px Manrope, sans-serif'; x.fillStyle = '#111113'; x.fillText(d[1].slice(0, Math.round(d[1].length * a)), bx + f * 4.6, y); if (a >= 1) { x.font = '400 ' + fc * 1.05 + 'px Manrope, sans-serif'; x.fillStyle = '#6B6A68'; x.textAlign = 'right'; x.fillText('línea ' + d[2], bx + bw - f, y); x.textAlign = 'left'; } });
  });
  // crece: el lente se aleja y aparecen muchas más causas, todas con sus datos encontrados
  this.vista(E.v2, q, (x, cx, cy, r, t) => {
    const T = t < 0 ? 7 : (t + .2) % 9.5, z = t < 0 ? 1 : 1 + 2.7 * (1 - this.ezio(this.cl((T - 1.2) / 4.2))), n = 9, s = r * .2 * z, g = s * .36, f = Math.max(7.5, s * .085);
    x.globalAlpha = t < 0 ? 1 : this.cl(T / .5) * (1 - this.cl((T - 8.8) / .6));
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const X = cx + (i - 4) * (s + g) - s / 2, Y = cy + (j - 4) * (s * 1.3 + g) - s * .65; if (X > cx + r || X + s < cx - r || Y > cy + r || Y + s * 1.3 < cy - r) continue;
      x.fillStyle = '#F3F1EC'; x.fillRect(X, Y, s, s * 1.3); x.strokeStyle = '#D9D5CA'; x.lineWidth = 1; x.strokeRect(X + .5, Y + .5, s - 1, s * 1.3 - 1); x.fillStyle = '#A5A3A0';
      for (let k = 0; k < 6; k++) x.fillRect(X + s * .14, Y + s * (.24 + k * .16), s * (k === 5 ? .4 : .62 + this.az(k, i + j * 9) * .12), Math.max(1, s * .03));
      const bw = s * .34, bxx = X + s * .14 + s * .2, byy = Y + s * (.24 + 2 * .16) - s * .07; x.strokeStyle = '#E0432B'; x.lineWidth = Math.max(1, Math.min(1.5, s * .02)); x.strokeRect(bxx, byy, bw, s * .14);
      if (s > 70) { x.globalAlpha *= this.cl((s - 70) / 30); this.caja(x, bxx, byy, bw, s * .14, 'Monto', f, 1); x.globalAlpha = t < 0 ? 1 : this.cl(T / .5) * (1 - this.cl((T - 8.8) / .6)); } }
  });
}
// ---- casos: la pila de causas casi iguales se abre al llegar ----
fichas(q) { const p = this.el.pila, va = () => p.classList.add('on'); if (q || innerHeight > 2000) va(); else this.visto(p, () => this.en(200, va)); }
// ---- cierre: el lente descansa sobre «Qué se repite» y encuadra el espacio en blanco ----
cierre() {
  const { tu, fila, caja, lente2 } = this.el;
  const lay = () => { const a = tu.getBoundingClientRect(), b = fila.getBoundingClientRect(), k = tu.clientWidth / (a.width || 1), i = fila.querySelector('i').getBoundingClientRect(), d = lente2.offsetWidth;
    const X = (i.left - a.left) * k, Y = (b.top - a.top) * k, W = i.width * k, H = b.height * k; caja.style.left = (X - 6).toFixed(1) + 'px'; caja.style.top = (Y - 8).toFixed(1) + 'px'; caja.style.width = (W + 12).toFixed(1) + 'px'; caja.style.height = (H + 16).toFixed(1) + 'px';
    lente2.style.left = (X + W * .68 - d / 2).toFixed(1) + 'px'; lente2.style.top = ((i.top - a.top) * k - d / 2).toFixed(1) + 'px'; };
  const ro = new ResizeObserver(lay); ro.observe(tu); if (document.fonts) document.fonts.ready.then(lay); lay(); this.stop.push(() => ro.disconnect());
}
}`;
export default {css,html,js};
