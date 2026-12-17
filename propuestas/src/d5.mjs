import {C,logo,A,APATH,flecha,CTA,lead,etapas,etapasLead,cobro,c1,c2,faqHtml,nav,pie} from './base.mjs';
let s=5;const R=()=>(s=(s*16807)%2147483647)/2147483647;
const a=(x,y,h,f)=>`<path d="${APATH}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(h/700).toFixed(4)})" fill="${f}"></path>`;
const svg=(w,h,c,k='')=>`<svg class="pat ${k}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${c}</svg>`;
// patrones: siempre la A derecha, nunca rotada
let p1='';for(let j=0;j<6;j++)for(let i=0;i<9;i++){const d=Math.pow(1-j/5,1.5),h=46*(1+(R()-.5)*1.5*d);p1+=a(18+i*52+(R()-.5)*58*d,14+j*56+(R()-.5)*52*d+(46-h)/2,h,C.hueso)}
let p2='';for(let j=0;j<12;j++)for(let i=-1;i<5;i++)p2+=a(i*113.2,j*46-40,120,C.negro);
let p3='';[60,104,158,224,304].forEach((h)=>{p3+=a(240-h*.4714,340-h,h,C.hueso)});
let p4='';for(let j=0;j<22;j++)for(let i=0;i<16;i++)p4+=a(14+i*29,10+j*29.4,20,(i*7+j*3)%11===0?'#6B6A68':C.hueso);
const css=`.r{background:#F3F1EC;color:#111113}.btn{background:#111113;color:#F3F1EC}.btn:hover{background:#333336}
.hero{position:relative;background:#E0432B;font-size:clamp(10.4px,1vw,21px);height:64em;overflow:hidden}.hero .nav{position:relative;z-index:3;font-weight:600}
.hl{position:absolute;left:40px;top:150px;width:330px;z-index:3}.hl p{font-size:18px;line-height:1.55;font-weight:600}.hl .btn{margin-top:28px}
.carpa{position:absolute;left:50%;bottom:0;width:53.74em;height:57em;margin-left:-26.87em}.carpa svg{width:100%;height:100%;animation:alza 1.5s cubic-bezier(.16,.85,.25,1) both}@keyframes alza{from{transform:translateY(100%)}}
.carpa h1{position:absolute;left:0;right:0;bottom:2.1em;text-align:center;font-size:5.25em;line-height:1.04;letter-spacing:-.05em;color:#F3F1EC;bottom:.42em}
.m{display:grid;grid-template-columns:repeat(12,minmax(0,1fr))}.t{position:relative;padding:40px;display:flex;flex-direction:column;overflow:hidden}.hu{background:#F3F1EC}.ne{background:#111113;color:#F3F1EC}.pi{background:#E6E3DA}.be{background:#E0432B;color:#111113}
.gr{font-weight:300;font-size:clamp(38px,5.6vw,108px);line-height:1.02;letter-spacing:-.045em}.me{font-weight:300;font-size:clamp(30px,2.9vw,54px);line-height:1.14;letter-spacing:-.03em}.baj{margin-top:auto}
.pat{position:absolute;left:0;top:0;width:100%;height:380px}.eta{min-height:720px;padding-top:420px}.eta h2{font-weight:300;font-size:56px;letter-spacing:-.04em;line-height:1}.eta h3{margin-top:18px;font-size:22px}.eta p{margin-top:8px;font-size:17px}.be p{font-weight:600}.be .cif{font-weight:300}
.sube{animation:sube 5s linear infinite}@keyframes sube{to{transform:translateY(-46px)}}
.pb{font-size:20px;max-width:32em;margin-top:36px}.dec{margin-top:40px}.dec b{font-weight:600}.dec p{margin-top:4px;max-width:30em}
.pl{position:absolute;inset:0;width:100%;height:100%}.eti{position:relative;margin:auto -40px -40px;background:#111113;padding:22px 40px 30px;font-weight:600;font-size:20px;line-height:1.35}.eti span{display:block;font-weight:400;color:#C9C6BF;font-size:16px;margin-top:4px}
.fl{min-height:280px;transition:background .35s}.fl:hover{background:#E0432B}.fl b{font-weight:600;font-size:22px;line-height:1.3}.fl p{margin-top:auto;padding-top:40px;font-size:17px}
.cif{font-weight:300;font-size:clamp(96px,17.4vw,330px);line-height:.9;letter-spacing:-.07em;white-space:nowrap;margin-left:-.04em}.be .cif{color:#F3F1EC}.cl{font-size:26px;line-height:1.3;font-weight:600;margin-top:28px;max-width:16em;letter-spacing:-.01em}
.lis li{border-top:1px solid #111113;padding:20px 0 22px}.lis b{font-weight:600;font-size:20px}.lis span{display:block;font-size:17px;margin-top:2px}
.q{border-top:1px solid #111113}.q:last-child{border-bottom:1px solid #111113}
.fin{background:#E0432B;padding:130px 40px 44px;display:flex;flex-direction:column;min-height:780px}.fin h2{font-weight:300;font-size:clamp(46px,9.1vw,176px);line-height:.96;letter-spacing:-.055em;color:#F3F1EC;margin-left:-.03em}.fin .btn{margin-top:auto;align-self:flex-start;min-height:64px;padding:0 36px;font-size:18px}
.pie{background:#111113;color:#F3F1EC;padding:64px 40px 40px}.pie .cp{margin-top:72px;color:#A5A3A0}
@media(max-width:860px){.hero{height:auto;font-size:min(1.78vw,12px);padding-bottom:0}.hl{position:relative;left:auto;top:auto;width:auto;padding:12px 20px 36px}.hl p{font-size:17px}.carpa{position:relative;margin:0 auto;left:auto}.m{display:block}.m .t{min-height:0!important}.m .alt{min-height:440px!important}.m .baj{margin-top:36px}#preguntas{padding:80px 0!important}#preguntas>*{padding-left:20px!important;padding-right:20px!important}.t{padding:32px 20px}.pat{height:300px}.eta{min-height:0;padding-top:330px;padding-bottom:40px}.gr{font-size:40px}.pb{font-size:18px}.fl{min-height:0}.fl p{padding-top:14px}.alt{min-height:440px}.eti{margin:auto -20px -32px;padding:18px 20px 24px}.cif{font-size:27vw}.cl{font-size:21px}.fin{padding:80px 20px 32px;min-height:560px}.fin h2{font-size:50px}.pie{padding:48px 20px 32px}}`;
const html=`<div class="r" id="inicio">
<section class="hero">${nav(logo(C.hueso,C.hueso))}
<div class="hl"><p>${lead}</p><a class="btn" href="${CTA}">Conversemos ${flecha}</a></div>
<div class="carpa">${A(C.hueso)}<h1>Flujos<br>legales,<br>automatizados.</h1></div></section>
<section class="m" id="como-trabajamos">
<div class="t hu" style="grid-column: span 8; min-height: 480px"><h2 class="gr">${etapasLead}</h2></div>
<div class="t ne" style="grid-column: span 4"><p class="me baj">${cobro[0]} ${cobro[1]}</p></div>
<article class="t ne eta" style="grid-column: span 4">${svg(480,340,p1)}<h2>${etapas[0].v}</h2><h3>${etapas[0].s}</h3><p>${etapas[0].t}</p></article>
<article class="t pi eta" style="grid-column: span 4">${svg(480,340,`<g class="sube">${p2}</g>`)}<h2>${etapas[1].v}</h2><h3>${etapas[1].s}</h3><p>${etapas[1].t}</p></article>
<article class="t be eta" style="grid-column: span 4">${svg(480,340,p3)}<h2>${etapas[2].v}</h2><h3>${etapas[2].s}</h3><p>${etapas[2].t}</p></article>
</section>
<section class="m" id="casos">
<article class="t hu" style="grid-column: span 8; min-height: 680px"><h2 class="gr">${c1.t}</h2><div class="baj"><p class="pb">${c1.p}</p><div class="dec"><b>Decide el abogado</b><p>${c1.d}</p></div></div></article>
<div class="t ne alt" style="grid-column: span 4">${svg(480,660,p4,'pl')}<p class="eti">${c1.r}<span>${c1.ley}</span></p></div>
${c1.pasos.map(([h,t],i)=>`<div class="t fl ${[0,2,4].includes(i)?'pi':'hu'}" style="grid-column: span 4"><b>${h}</b><p>${t}</p></div>`).join('\n')}
<article class="t ne" style="grid-column: span 5; min-height: 700px"><h2 class="gr">${c2.t}</h2><div class="baj"><p class="pb" style="font-size: 18px">${c2.p}</p><div class="dec"><b>Decide el abogado</b><p>${c2.d}</p></div></div></article>
<div class="t be" style="grid-column: span 7"><p class="cif">${c2.r[0][0]}</p><p class="cl">${c2.r[0][1]}</p></div>
<div class="t hu" style="grid-column: span 7; min-height: 620px"><p class="cif">${c2.r[1][0]}</p><p class="cl">${c2.r[1][1]}</p></div>
<ol class="t pi lis" style="grid-column: span 5; justify-content: space-between">${c2.pasos.map(([h,t])=>`<li><b>${h}</b><span>${t}</span></li>`).join('')}</ol>
</section>
<section class="m hu" id="preguntas" style="padding: 110px 0 120px"><h2 style="grid-column: span 4; padding: 0 40px 32px">Preguntas</h2><div style="grid-column: span 8; padding: 0 40px">${faqHtml()}</div></section>
<section class="fin"><h2>¿Qué se repite en tu equipo?</h2><a class="btn" href="${CTA}">Conversemos ${flecha}</a></section>
${pie(logo(C.hueso,C.bc))}
</div>`;
export default {css,html};
