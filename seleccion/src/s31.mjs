// 14 · Mesa. Familia Trazo. Un solo escritorio, visto de frente, en distintos momentos del día: la cubierta es la línea y todo lo demás se apoya en ella.
// Portada: mañana, pilas de papel que se tambalean. Papeles: siguen cayendo y tapan la lámpara. Solución: las mismas hojas se van a sus bandejas.
// Etapas: emparejar, escribir solo, crecer con el mismo reloj. Casos: la carpeta de una casa y un estante de archivadores iguales.
// Decide: de noche, la firma. Cierre: la mesa despejada, un café, y la luz de la lámpara es la A.
import {C,logo,A,APATH,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,motor,extra,extra2,GEO,FIG,metodos} from './trazo-base.mjs';

const css=cssB()+`
.tz{overflow-x:clip}.gx{font-size:clamp(46px,6.2vw,94px)!important;line-height:.98!important;letter-spacing:-.048em!important}.bj{margin-top:28px}
.pp{background:#FBFAF7}.pd{background:#E6E3DA}.nc{background:#111113;color:#F3F1EC}.pd .kz,.pd .gs{color:#57565a}
.sc{position:relative;overflow:hidden;color:inherit}.sc svg{display:block;position:relative;left:50%;width:1440px;max-width:none;height:auto;transform:translateX(-50%);overflow:visible}.sc::after{content:"";display:block;height:22px;border-top:1.8px solid;border-bottom:1.8px solid}
.sc path,.sc circle,.sc rect,.sc line{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.hr .sc .f{fill:#F3F1EC}.pp .sc .f{fill:#FBFAF7}.so .sc .f,.ca .sc .f,.co .sc .f{fill:#F3F1EC}.pd .sc .f{fill:#E6E3DA}.nc .sc .f{fill:#111113}.sc .s{fill:currentColor}.sc .fi{stroke-width:1.2}.sc .ac{stroke:#E0432B;stroke-width:2.4}.sc .af{fill:#E0432B;stroke:none}
.hr h1{font-size:clamp(76px,13vw,206px);line-height:.86;letter-spacing:-.066em;margin-left:-.05em}.hr .ct{position:relative;z-index:2;padding-top:40px}.hr .g{display:flex;gap:56px;align-items:center;margin-top:44px}.hr .ld{font-size:20px;line-height:1.5;max-width:23em}.hr .sc{margin-top:-250px}
.g12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:end}
.pb{padding:168px 0 0}.pb .gx{grid-column:1/9}.pb .bj{grid-column:9/13;padding-bottom:10px}.pb .sc{margin-top:40px}
.so{padding:168px 0 0}.so .gx{grid-column:1/8}.so .bj{grid-column:8/13;padding-bottom:10px}.so .sc{margin-top:88px}
.cm{padding:168px 0 176px}.et{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-top:56px;width:100%}.et li>div:not(.sc){padding:0 24px 0 max(24px,calc((100vw - 1200px)/6))}.et li:first-child>div:not(.sc){padding-left:max(48px,calc((100vw - 1200px)/2))}.et .sc svg{width:480px}.et .v{margin-top:36px;font-weight:300;font-size:clamp(44px,4.6vw,70px);line-height:1;letter-spacing:-.048em}.et h3{margin-top:14px;font-size:19px;font-weight:600}.et p:not(.v){margin-top:4px;font-size:17px;line-height:1.5;color:#57565a;max-width:19em}
.ca{padding:176px 0 0}.ca .bj{margin-top:20px}.dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:24px}.dos .sc svg{width:720px}.dos li>div:not(.sc){padding:36px 48px 176px max(48px,calc((100vw - 1200px)/2))}.dos li+li>div:not(.sc){padding-left:12px}.dos h3{font-weight:300;font-size:clamp(30px,3.3vw,50px);line-height:1.04;letter-spacing:-.035em;margin-top:14px}.dos li p:last-child{margin-top:16px;max-width:25em}
.dc{padding:168px 0 120px}.dc .gx{grid-column:1/9}.dc .bj{grid-column:9/13;padding-bottom:10px}.dc .sc{margin-top:0}.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:72px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;color:#A5A3A0;max-width:20em}
.co{padding:176px 0 0}.co .ct{position:relative;z-index:2}.co h2{font-size:clamp(56px,8.2vw,126px)!important;line-height:.94!important;letter-spacing:-.056em!important;max-width:6.2em}.co .bj{font-size:20px;max-width:23em}.co .bts{margin-top:36px}.co .sc{margin-top:-360px}
@media(max-width:860px){.tz h2 br{display:none}
.gx{font-size:44px!important}.g12{display:block}.bj{margin-top:20px!important;padding:0!important}.sc svg{width:900px}.hr .ct{padding-top:24px}.hr h1{font-size:19.4vw}.hr .g{display:block;margin-top:28px}.hr .ld{font-size:18px}.hr .btn{margin-top:28px}.hr .sc{margin-top:0}.hr .sc svg{left:calc(50% - 110px)}
.pb{padding-top:112px}.pb .sc,.so .sc{margin-top:24px}.so{padding-top:112px}.cm{padding:112px 0}.et,.dos{display:block}.et{margin-top:24px}.et li+li{margin-top:56px}.et li>div:not(.sc),.et li:first-child>div:not(.sc){padding:0 24px}.et .sc svg{width:420px}.et .v{font-size:50px;margin-top:24px}
.ca{padding-top:112px}.dos .sc svg{width:560px}.dos li:first-child .sc svg{left:calc(50% - 20px)}.dos li>div:not(.sc),.dos li+li>div:not(.sc){padding:28px 24px 88px}.dos h3{font-size:32px;margin-top:10px}.dos li p:last-child{margin-top:10px}
.dc{padding:112px 0 88px}.cf{display:block;margin-top:56px}.cf li+li{margin-top:28px}.co{padding-top:112px}.co h2{font-size:56px!important}.co .bj{font-size:18px}.co .sc{margin-top:0}.co .sc svg{left:calc(50% - 140px)}}`;

// ---- piezas del escritorio: y = 0 es la cubierta, hacia arriba es negativo ----
const az=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)};
const g=(x,y,c,cls='',ex='')=>`<g transform="translate(${x} ${y})"><g class="${cls}" ${ex}>${c}</g></g>`;
const E=8;
// n hojas (de canto); des = cuánto se desordenan; w = ancho
const pila=(n,w,s,des=0,v=1)=>{let t='',a=0;for(let i=0;i<n;i++){a+=des*(az(i,s)-.5)*.5;const d=a+des*(az(i,s+9)-.5)*1.7,l=w*(1-.1*v*az(i,s+3)*(des?1:0));t+=`<path class="f ho" data-r="${(des*(az(i,s+5)-.5)*.12).toFixed(2)}" d="M${(d-l/2).toFixed(1)} ${-(i+1)*E+1}H${(d+l/2).toFixed(1)}V${-i*E}H${(d-l/2).toFixed(1)}Z"></path>`}return t};
const lampara='<path class="f" d="M-62 0V-8Q-62 -12 -56 -12H56Q62 -12 62 -8V0Z"></path><path d="M-3 -12L-55 -196L44 -352M5 -12L-46 -194L51 -347"></path><circle class="f" cx="-50" cy="-196" r="9"></circle><g transform="translate(48 -352) rotate(-28)"><path class="f" d="M-20 -26Q-20 -40 0 -40Q20 -40 20 -26L56 36H-56Z"></path><path d="M-20 36Q0 58 20 36"></path></g>';
const taza='<path class="f" d="M-34 -62H34L29 -8Q28 0 20 0H-20Q-28 0 -29 -8Z"></path><path d="M33 -50C62 -54 60 -14 30 -18"></path>';
const vapor='<path class="fi va" d="M-10 -78C-20 -94 2 -104 -8 -122"></path><path class="fi va" d="M10 -78C0 -94 22 -104 12 -122"></path>';
const lentes='<circle class="f" cx="-25" cy="-20" r="19"></circle><circle class="f" cx="25" cy="-20" r="19"></circle><path d="M-7 -25Q0 -31 7 -25M-44 -22L-56 -28M44 -22L56 -28"></path>';
const ventana=(luna)=>`<rect class="fi" width="230" height="300"></rect><path class="fi" d="M115 0V300M0 150H230M-14 300H244"></path>`;
const bandeja='<path d="M-150 -14V0H150V-14M-150 -96V-82H150V-96M-150 -178V-164H150V-178M-142 0V-196M142 0V-196"></path>';
const archivador='<rect class="f" x="-27" y="-206" width="54" height="206" rx="2"></rect><rect class="fi" x="-17" y="-184" width="34" height="62"></rect><path class="fi" d="M-10 -166H10M-10 -152H10M-10 -138H4"></path><circle class="fi" cy="-46" r="10"></circle>';
const casa='<path class="f" d="M-78 0V-92L0 -158L78 -92V0Z"></path><path d="M-98 -76L0 -158L98 -76M44 -121V-150H60V-108"></path><path class="fi" d="M-18 0V-54H18V0M-56 -48H-34V-74H-56ZM34 -48H56V-74H34Z"></path>';
const sc=(ref,W,H,c,lbl='')=>`<div class="sc"><svg ref="{{ ${ref} }}" viewBox="0 0 ${W} ${H}" ${lbl?`role="img" aria-label="${lbl}"`:'aria-hidden="true"'}><g transform="translate(0 ${H})">${c}</g></svg></div>`;

const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${navS(logo(C.negro,C.b))}
<section class="hr"><div class="ct"><h1>Despejar<br>la mesa.</h1><div class="g"><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></div>
${sc('mH',1440,560,g(1130,-540,ventana())+'<circle class="sol" cx="1188" cy="-466" r="26"></circle>'+g(1230,0,lampara)+g(300,0,pila(9,230,1,34),'pi')+g(660,0,pila(17,220,2,42),'pi')+g(960,0,pila(31,214,3,44),'pi')+g(655,-17*E,taza+vapor,'so2')+g(300,-9*E,lentes,'so1'))}</section>
<section class="pb pp"><div class="ct g12"><h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p></div>
${sc('mP',1440,560,g(1190,-540,ventana())+'<circle class="sol" cx="1305" cy="-452" r="26"></circle>'+g(1010,0,lampara)+[[150,34,4],[380,52,5],[620,40,6],[850,61,7],[1090,44,8],[1310,56,9]].map(([x,n,s])=>g(x,0,pila(n,206,s,46),'pi')).join(''),'Pilas de papel que siguen creciendo y tapan la lámpara')}</section>
<section class="so"><div class="ct g12"><h2 class="gx">${solucion.t}</h2><p class="bj">${solucion.p}</p></div>
${sc('mS',1440,400,[320,720,1120].map((x,k)=>g(x,0,bandeja+[0,1,2].map(j=>`<g transform="translate(0 ${-82*j-2})">${Array.from({length:7},(_,i)=>`<path class="f hs" data-k="${k}" data-j="${j}" data-i="${i}" d="M-124 ${-(i+1)*E+1}H124V${-i*E}H-124Z"></path>`).join('')}</g>`).join(''))).join(''),'Las hojas sueltas se van a sus bandejas')}</section>
<section class="cm pd" id="como-trabajamos"><div class="ct"><h2 class="gx">${etapasLead}</h2></div><ol class="et">${etapas.map((e,i)=>`<li>${sc('mE'+i,480,330,[
  g(240,0,pila(19,220,21,46,0),'pi'),
  g(240,0,'<rect class="f" x="-130" y="-196" width="260" height="184" rx="8"></rect><path class="f" d="M-168 -12H168L156 0H-156Z"></path>'+[0,1,2,3,4,5].map(j=>`<path class="fi es" pathLength="1" d="M-104 ${-166+j*24}H${[96,70,102,40,88,58][j]}"></path>`).join('')),
  g(396,-250,'<circle class="f" r="50"></circle><path class="fi" d="M0 -42V-36M42 0H36M0 42V36M-42 0H-36"></path><path d="M0 0V-26M0 0L20 10"></path><circle class="s" r="2"></circle>')+[[92,7],[230,14],[368,22]].map(([x,n],j)=>g(x,0,pila(n,112,30+j,0),'pc')).join('')][i])}<div><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></div></li>`).join('')}</ol></section>
<section class="ca" id="casos"><div class="ct"><h2 class="gx">${casos.t}</h2><p class="bj gs">${casos.p}</p></div><ul class="dos">${casos.l.map((c,i)=>`<li id="${c.id}">${sc('mC'+i,720,330,i?Array.from({length:10},(_,j)=>g(62+j*62,0,archivador,'ar')).join(''):g(250,0,casa)+g(500,0,'<path class="f" d="M-116 0V-210H-40L-28 -194H116V0Z"></path><path class="f ac hf" d="M-92 -20V-236H92V-20Z"></path><path class="fi hf" d="M-68 -210H36M-68 -190H60"></path><path class="f" d="M-122 0L-116 -168H122L116 0Z"></path>'),i?'Un estante con archivadores iguales':'Una casa y su carpeta, a la que llega la hoja que faltaba')}<div><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></div></li>`).join('')}</ul></section>
<section class="dc nc"><div class="ct g12"><h2 class="gx">Al final, <br>decide el abogado.</h2><p class="bj">${decide.p}</p></div>
${sc('mD',1440,500,g(1080,-480,ventana())+'<path class="lu" d="M1246 -424A34 34 0 1 0 1268 -372A28 28 0 0 1 1246 -424Z"></path>'+g(330,0,lampara)+g(640,0,'<path class="f" d="M-150 0V-400H150V0"></path><path class="fi" d="M-114 -356H40M-114 -326H112M-114 -300H104M-114 -274H112M-114 -248H60M-114 -210H112M-114 -184H86"></path><path class="fi" d="M-114 -62H114"></path><path class="fr" d="M0 0"></path><g class="lz"><path class="f" d="M0 0L7 -22L92 -146Q104 -152 108 -142L26 -14Z"></path><path class="fi" d="M7 -22L26 -14"></path></g>')+g(960,0,taza),'De noche, bajo la lámpara, el abogado firma')}
<div class="ct"><ul class="cf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct"><h2>${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}</div>
${sc('mA',1440,560,g(1300,0,'<path class="f" d="M-62 0V-8Q-62 -12 -56 -12H56Q62 -12 62 -8V0Z"></path><path d="M-3 -12L44 -250L-240 -470M5 -12L53 -252L-236 -477"></path><circle class="f" cx="48" cy="-251" r="9"></circle>')+`<g transform="translate(${1060-330*.6} ${-700*.6})"><g class="lz2"><path class="af" transform="scale(.6)" d="${APATH}"></path></g></g>`+g(1060,-420,'<path class="f" d="M-20 -50Q-20 -64 0 -64Q20 -64 20 -50L54 6H-54Z"></path>')+g(800,0,taza+vapor)+g(640,0,lentes),'')}</section>
${pieS(logo(C.negro,C.b))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','mH','mP','mS','mE0','mE1','mE2','mC0','mC1','mD','mA'],'this.dia(q);')}
${util}
${metodos(GEO)}
${metodos({fir:FIG.fir})}
${motor}
${extra}
dia(q) {
  const E = this.el, Q = (n, s) => [...n.querySelectorAll(s)], mv = (n, x, y, r, o) => { n.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px)' + (r ? ' rotate(' + r.toFixed(3) + 'deg)' : ''); if (o !== undefined) n.style.opacity = o; }, cu = (a, b, p) => this.ez((p - a) / (b - a)); this.seguir(q); const fin = this.quieto;
  // las hojas caen de a una, se pasan un poco y se acomodan
  const cae = (n, sel, op, o) => { const G = Q(n, sel).map((g) => [...g.children]); this.figura(n, (p) => { G.forEach((L, k) => L.forEach((h, i) => { const u = this.cl((p * 1.35 - k * .05 - i / L.length * .85) / .4), e = 1 - Math.pow(1 - u, 3); mv(h, (1 - e) * (this.az(i, k) - .5) * 90, (1 - e) * -260, (1 - e) * (this.az(i, k + 3) - .5) * 16, Math.min(1, u * 4).toFixed(2)); })); if (op) op(p); }, o); };
  const s1 = Q(E.mH, '.so1')[0], s2 = Q(E.mH, '.so2')[0]; cae(E.mH, '.pi', (p) => { const a = cu(.62, .92, p), b = cu(.72, 1, p); mv(s1, 0, (1 - a) * -60, 0, a); mv(s2, 0, (1 - b) * -60, 0, b); }, { intro: 3400, espera: 250 });
  cae(E.mP, '.pi', null, { a: .92, b: .3 });
  // solución: del desorden a su bandeja
  const HS = Q(E.mS, '.hs'); this.figura(E.mS, (p) => HS.forEach((h, n) => { const k = +h.dataset.k, j = +h.dataset.j, i = +h.dataset.i, u = this.ez(this.cl(p * 1.5 - (k * .1 + (2 - j) * .06 + i * .03))); mv(h, (1 - u) * (this.az(n, 1) - .5) * 520, (1 - u) * (-70 - 190 * this.az(n, 2)), (1 - u) * (this.az(n, 3) - .5) * 70); }), { a: .95, b: .45 });
  // etapas
  const H0 = Q(E.mE0, '.ho'), D = H0.map((h) => { const d = h.getAttribute('d').match(/-?[\\d.]+/g).map(Number); return (d[0] + d[2]) / 2; }); this.figura(E.mE0, (p) => H0.forEach((h, i) => { const u = this.ez(this.cl(p * 1.6 - i * .03)); mv(h, -D[i] * u, 0, 0); }), { a: .8, b: .42 });
  const es = Q(E.mE1, '.es'), pes = (f) => es.forEach((l, i) => { const u = this.cl(f * 6 - i); l.style.strokeDasharray = u + ' 2'; l.style.opacity = u > 0 ? 1 : 0; }); if (fin) pes(1); else { pes(0); this.latir(E.mE1, (t) => { const f = (t % 6.5) / 6.5; pes(f < .72 ? this.sm(f / .72) : 1); es.forEach((l) => { l.style.strokeOpacity = f > .9 ? ((1 - f) / .1).toFixed(2) : 1; }); }); }
  const pc = Q(E.mE2, '.pc').map((g) => [...g.children]); this.figura(E.mE2, (p) => pc.forEach((L, k) => L.forEach((h, i) => { const u = this.ez(this.cl((p * 1.3 - k * .2 - i * .022) / .35)); mv(h, 0, (1 - u) * -70, 0, u.toFixed(2)); })), { a: .85, b: .45 });
  const hf = Q(E.mC0, '.hf'); this.figura(E.mC0, (p) => { const u = cu(.25, 1, p); hf.forEach((h) => mv(h, 0, (1 - u) * -130, 0, this.cl(u * 3))); }, { a: .8, b: .4 });
  const ar = Q(E.mC1, '.ar'); this.figura(E.mC1, (p) => ar.forEach((g, i) => { const u = cu(i * .07, i * .07 + .35, p); mv(g, (1 - u) * 40, 0, 0, u.toFixed(2)); }), { a: .88, b: .5 });
  // decide: la lapicera firma
  const S = []; this.cr(this.fir()).forEach((c) => { for (let j = 0; j < 10; j++) { const v = j / 10, w = 1 - v; S.push([(w * w * w * c[0] + 3 * w * w * v * c[2] + 3 * w * v * v * c[4] + v * v * v * c[6]) * .42 - 96, (w * w * w * c[1] + 3 * w * w * v * c[3] + 3 * w * v * v * c[5] + v * v * v * c[7]) * .42 - 132]); } });
  const fr = Q(E.mD, '.fr')[0], lz = Q(E.mD, '.lz')[0]; this.figura(E.mD, (p) => { const k = Math.max(1, Math.floor((S.length - 1) * this.sm((p - .15) / .75))), v = S[k], z = cu(.92, 1, p); fr.setAttribute('d', 'M' + S.slice(0, k + 1).map((c) => c[0].toFixed(1) + ' ' + c[1].toFixed(1)).join('L')); fr.style.strokeWidth = '2.4'; mv(lz, v[0] + z * 26, v[1] + z * -8, 0); }, { a: .8, b: .3 });
  // cierre: se prende la lámpara y su luz es la A
  const a = Q(E.mA, '.lz2')[0]; a.style.transformOrigin = '198px 0'; this.figura(E.mA, (p) => { const u = cu(.3, 1, p); a.style.transform = 'scaleY(' + Math.max(.001, u).toFixed(4) + ')'; a.style.opacity = this.cl(u * 5).toFixed(2); }, { a: .7, b: .5, h: .8 });
  if (!fin) [E.mH, E.mA].forEach((n) => { const va = Q(n, '.va'); this.latir(n, (t) => va.forEach((v, i) => { const f = (t * .22 + i * .4) % 1; v.style.transform = 'translate(' + (3 * Math.sin(t * .9 + i)).toFixed(2) + 'px,' + (6 - 16 * f).toFixed(2) + 'px)'; v.style.opacity = Math.sin(Math.PI * f).toFixed(2); })); });
  this.pide();
}
}`;
export default {css,html,js};
