import {C,logo,A,flecha,CTA,lead,etapas,etapasLead,cobro,c1,c2,faqHtml,nav,pie} from './base.mjs';
const css=`.r{background:#111113;color:#F3F1EC}
.hero{position:relative;height:66vw;min-height:800px;max-height:1240px;overflow:hidden;color:#111113;background:#F3F1EC}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:68% 60%;animation:acerca 5s cubic-bezier(.16,.8,.3,1)}
@keyframes acerca{from{transform:scale(1.07) translateY(1.5%)}}
.hero .nav{position:relative;padding:32px 80px}.hero .btn{background:#111113;color:#F3F1EC}.hero .btn:hover{background:#2b2b2e}
.ht{position:relative;padding:36px 80px 0}.ht h1{font-size:clamp(44px,6.05vw,112px);white-space:nowrap}
.ht p{margin-top:26px;max-width:31em;font-size:19px;line-height:1.55}.ht .btn{margin-top:26px}
.mos{position:relative;margin:-72px 80px 0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));z-index:2}
.t{position:relative;overflow:hidden;display:flex;flex-direction:column;text-decoration:none;min-height:560px;color:#F3F1EC}
.t>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.6s cubic-bezier(.16,.8,.3,1)}.t:hover>img,.et:hover .im img{transform:scale(1.045)}
.t .vel{position:absolute;inset:0;background:linear-gradient(180deg,rgba(17,17,19,0) 30%,rgba(17,17,19,.86) 88%)}
.t .tx{position:relative;margin-top:auto;padding:40px;z-index:2;transition:color .35s}.t .tx h2{font-weight:300;font-size:46px;letter-spacing:-.03em;line-height:1.08}.t .tx p{margin-top:14px;max-width:30em}.t .ver{display:inline-flex;align-items:center;gap:10px;margin-top:22px;font-weight:600;font-size:16px}
.t::after{content:"";position:absolute;inset:0;background:#F3F1EC;transform:translateY(101%);transition:transform .55s cubic-bezier(.2,.8,.2,1);z-index:1}.t:hover::after,.t:focus-visible::after{transform:none}.t:hover .tx,.t:focus-visible .tx{color:#111113}
.et{display:flex;flex-direction:column}.et .im{height:300px;overflow:hidden}.et .im img{width:100%;height:100%;object-fit:cover;transition:transform 1.6s cubic-bezier(.16,.8,.3,1)}.et .tx{padding:32px 32px 44px;flex:1}.et h3{margin-top:2px}.et .v{font-weight:300;font-size:44px;line-height:1.1;letter-spacing:-.03em}.et p.d{margin-top:12px;font-size:16px}
.caso{padding:150px 80px 0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px}.caso .iz{grid-column:1/6}.caso .de{grid-column:7/13}
.caso h2{font-weight:300;font-size:60px;letter-spacing:-.03em;line-height:1.05}.caso .ley{display:block;color:#A5A3A0;margin-top:18px;font-size:18px}.caso .pb{margin-top:28px;color:#D9D6CE}
.dec{margin-top:40px;padding-top:24px;border-top:1px solid #4a494a}.dec b,.res b{font-weight:600}.dec p{margin-top:6px;color:#D9D6CE}
.pasos li{padding:24px 0;border-top:1px solid #3a3a3c;display:grid;grid-template-columns:5fr 7fr;gap:24px}.pasos li:last-child{border-bottom:1px solid #3a3a3c}.pasos b{font-weight:600;font-size:20px;line-height:1.35}.pasos span{color:#D9D6CE;font-size:17px}
.cif{grid-column:1/13;display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:72px}.cif b{display:block;font-weight:300;font-size:clamp(88px,13.5vw,220px);line-height:.95;letter-spacing:-.06em;white-space:nowrap}.cif span{display:block;margin-top:18px;color:#D9D6CE}
.luz{margin-top:170px;background:#F3F1EC;color:#111113;padding:140px 80px 150px}
.cob{font-weight:300;font-size:clamp(36px,4.6vw,76px);line-height:1.08;letter-spacing:-.03em;max-width:17em}.cob span{color:#6B6A68}
.pr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:84px}.pr li{border-top:1px solid #111113;padding-top:22px}.pr p{margin-top:8px;max-width:22em}
.fq{display:grid;grid-template-columns:4fr 8fr;gap:24px;margin-top:150px}.q{border-top:1px solid #c9c5bb}.q:last-child{border-bottom:1px solid #c9c5bb}
.noche{position:relative;overflow:hidden;min-height:calc(54vw + 330px);background:#111113;text-align:center;padding:120px 40px 0}.noche>img{position:absolute;left:0;bottom:0;width:100%;height:auto}.noche div{position:relative}.noche h2{font-weight:300;font-size:clamp(38px,4.5vw,72px);line-height:1.08;letter-spacing:-.03em;max-width:17em;margin:0 auto}.noche .btn{margin-top:34px;background:#F3F1EC;color:#111113}.noche .btn:hover{background:#E6E3DA}
.pie{padding:24px 80px 48px;color:#F3F1EC}.pie .cp{margin-top:56px;color:#A5A3A0}
@media(max-width:860px){.hero{height:960px;min-height:0}.hero>img{top:auto;bottom:0;height:600px;object-position:72% 100%}.hero .nav{padding:20px}.ht{padding:20px 20px 0}.ht h1{white-space:normal;font-size:46px}.ht p{font-size:17px;margin-top:18px}.mos{margin:-40px 0 0;display:block}.t{min-height:430px}.t .tx{padding:28px 20px}.t .tx h2{font-size:36px}.et .im{height:230px}.et .tx{padding:26px 20px 40px}.caso{padding:90px 20px 0;display:block}.caso .de{margin-top:44px}.caso h2{font-size:40px}.pasos li{grid-template-columns:1fr;gap:6px}.cif{grid-template-columns:1fr;gap:40px;margin-top:56px}.luz{margin-top:100px;padding:80px 20px 90px}.pr,.fq{grid-template-columns:1fr}.pr{margin-top:56px;gap:32px}.fq{margin-top:90px}.noche{padding:90px 20px 0;min-height:700px}.noche>img{width:200%;max-width:none;left:-50%}.pie{padding:24px 20px 40px}}`;
const caso=(id,c,extra)=>`<section class="caso" id="${id}"><div class="iz"><h2>${c.t}</h2>${c.ley?`<span class="ley">${c.ley}</span>`:''}<p class="pb">${c.p}</p><div class="dec"><b>Decide el abogado</b><p>${c.d}</p></div>${c.ley?`<div class="dec"><b>${c.r}</b></div>`:''}</div><ol class="de pasos">${c.pasos.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>${extra||''}</section>`;
const ims=['mapa','lineas','cumbre'], fondo=['#F3F1EC','#111113','#E6E3DA'], tinta=['#111113','#F3F1EC','#111113'];
const html=`<div class="r" id="inicio">
<section class="hero"><img src="%%hero%%" alt="Cordillera entre niebla con la A de Macte en pie sobre una cresta">
${nav(logo(C.negro,C.b))}
<div class="ht"><h1>Automatizamos flujos legales</h1><p>${lead}</p><a class="btn" href="${CTA}">Conversemos ${flecha}</a></div></section>
<section class="mos" id="casos" aria-label="Casos y forma de trabajo">
<a class="t" href="#caso-1" style="grid-column: span 7"><img src="%%pares%%" alt=""><span class="vel"></span><div class="tx"><h2>${c1.t}</h2><p>${c1.corto}</p><span class="ver">Ver caso ${flecha}</span></div></a>
<a class="t" href="#caso-2" style="grid-column: span 5"><img src="%%estratos%%" alt=""><span class="vel"></span><div class="tx"><h2>${c2.t}</h2><p>De 8 horas a 30 minutos.</p><span class="ver">Ver caso ${flecha}</span></div></a>
${etapas.map((e,i)=>`<article class="et"${i===0?' id="como-trabajamos"':''} style="grid-column: span 4; background: ${fondo[i]}; color: ${tinta[i]}"><div class="im"><img src="%%${ims[i]}%%" alt=""></div><div class="tx"><h2 class="v">${e.v}</h2><h3>${e.s}</h3><p class="d">${e.t}</p></div></article>`).join('\n')}
</section>
${caso('caso-1',c1)}
${caso('caso-2',c2,`<div class="cif">${c2.r.map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>`)}
<section class="luz"><p class="cob">${cobro[0]} <span class="sal">${cobro[1]}</span></p>
<div class="fq" id="preguntas"><h2>Preguntas</h2><div>${faqHtml()}</div></div></section>
<section class="noche"><img src="%%noche%%" alt="La misma cordillera de noche, con la A encendida"><div><h2>¿Qué se repite en tu equipo?</h2><a class="btn" href="${CTA}">Conversemos ${flecha}</a></div></section>
${pie(logo(C.hueso,C.bc))}
</div>`;
export default {css,html};
