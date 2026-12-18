// 4 · En lo principal. La página se lee como un escrito (estética de Otrosí, d19): suma arriba, «En lo principal:» lo que hacemos,
// «Primer otrosí:» los casos, «Segundo otrosí:» la confianza y «Por tanto,» el contacto. Fresca pero tradicional, con poco texto.
// El juego que le faltaba a Otrosí es el subrayado de Subrayado (d12): frases clave que se subrayan en bermellón al entrar en
// pantalla y, con cursor, cualquier frase que se lee. Logo completo arriba con la A en bermellón; nada de fondos bermellón.
import {C,logo,flecha,lead,problema,solucion,casos,decide,contacto,etapasLead,navS,etapasS,casosS,confS,botones,pieS,kitS} from './comun.mjs';
import {cab2} from '../../propuestas/src/comun.mjs';
import {util3} from '../../propuestas/src/comun2.mjs';

// relleno liso bermellón (sin degradado) para el subrayado que se dibuja de izquierda a derecha
const RAYA=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Crect width='1' height='1' fill='%23E0432B'/%3E%3C/svg%3E")`;
// frase clave: se subraya sola al entrar en pantalla (i = orden dentro de su grupo)
const sb=(s,i=0)=>`<span class="sb" data-i="${i}">${s}</span>`;
const marca=(s,f,i)=>{if(!s.includes(f))throw new Error(`s4: no está «${f}» en «${s}»`);return s.replace(f,sb(f,i))};
// frases que se subrayan al pasar el cursor; el texto común queda igual, solo se envuelve
const trozos=(s,re=/(?<=[.?])\s+/)=>s.split(re).map(t=>`<span class="fr">${t}</span>`).join(' ');
// las tres etapas (Ordena, Automatiza, Crece) se subrayan en orden
let iv=0; const eta=etapasS().replace(/<p class="v">([^<]+)<\/p>/g,(m,t)=>`<p class="v">${sb(t,iv++)}</p>`);
if(iv!==3)throw new Error('s4: cambió el marcado de etapasS');
const sec=(id,or,tx,cl='')=>`<section class="s${cl}" id="${id}"><div class="mg"><p class="or">${or}</p></div><div class="tx">${tx}</div></section>`;
const suma=[['principal','En lo principal:','lo que hacemos.'],['casos','Primer otrosí:','los casos.'],['confianza','Segundo otrosí:','la confianza.'],['contacto','Por tanto,','conversemos.']];

const css=kitS+`
.r{background:#F3F1EC;color:#111113}
.sb,.fr{background:${RAYA} no-repeat 0 90%/0 .2em;transition:background-size .7s cubic-bezier(.6,0,.2,1);-webkit-box-decoration-break:clone;box-decoration-break:clone}.sb.on{background-size:100% .2em}
@media(hover:hover){.fr:hover{background-size:100% .2em}}
.por{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:48px 72px;align-items:start;padding:64px 40px 88px}.por h1{font-size:clamp(52px,7.4vw,136px);line-height:1.04;letter-spacing:-.055em}.por .ln{display:block}
.por .ld{margin-top:36px;font-size:clamp(20px,1.6vw,24px);line-height:1.55;max-width:28em}.por .btn{margin-top:36px}
.suma{border-left:1px solid #111113;padding:2px 0 2px 24px;margin-top:14px}.suma li+li{margin-top:4px}.suma a{display:block;padding:7px 0;text-decoration:none;font-size:17px;line-height:1.35}.suma a:hover span{text-decoration:underline;text-underline-offset:4px}.suma b{display:block;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase}
.s{display:grid;grid-template-columns:220px minmax(0,1fr);border-top:1px solid #D9D5CA}.mg{padding:84px 24px 84px 40px;border-right:1px solid #D9D5CA}.or{position:sticky;top:28px;font-weight:600;font-size:19px;line-height:1.3}
.tx{min-width:0;padding:80px 40px 96px 48px}.tx h2{font-weight:300;font-size:clamp(36px,4.2vw,72px);line-height:1.06;letter-spacing:-.045em;max-width:15em}.tx h2+p{margin-top:20px;font-size:20px;max-width:32em}
.ps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px 64px}.tx .ps h2{font-size:clamp(30px,3vw,50px)}.tx .ps p{margin-top:16px;font-size:19px;max-width:28em}
.cw{margin-top:80px;padding-top:72px;border-top:1px solid #D9D5CA}.cw .eta{margin-top:48px}.eta .v{font-size:48px}.tx .cs,.tx .conf{margin-top:48px}
.fin .tx h2{font-size:clamp(44px,5.6vw,100px);line-height:1.02}.cierre{display:flex;flex-wrap:wrap;align-items:center;gap:28px 48px;margin-top:40px}
.sello{border:2px solid #111113;font-weight:600;font-size:20px;line-height:1;padding:12px 16px 13px;transform:rotate(-4deg);transition:opacity .25s,transform .4s cubic-bezier(.3,0,.2,1)}.sello.esp{opacity:0;transform:rotate(-4deg) scale(1.2)}
.pie{background:#E6E3DA}
@media(max-width:860px){.por{display:flex;flex-direction:column;gap:40px;padding:32px 20px 64px}.por h1{font-size:50px}.por .ld{margin-top:24px;font-size:19px}.por .btn{margin-top:28px}.suma{margin-top:0}
.s{display:block}.mg{padding:56px 20px 0;border-right:0}.or{position:static;font-size:17px}.tx{padding:12px 20px 64px}.tx h2{font-size:36px}.tx h2+p{font-size:18px}
.ps{grid-template-columns:1fr}.tx .ps h2{font-size:30px}.tx .ps p{font-size:18px}.cw{margin-top:56px;padding-top:48px}.eta .v{font-size:42px}.fin .tx h2{font-size:44px}}`;

const html=`<div class="r" id="inicio">
${navS(logo(C.negro,C.b))}
<main ref="{{ cuerpo }}">
<section class="por"><div><h1><span class="ln">Software legal</span> <span class="ln">${sb('a la medida',1)}.</span></h1><p class="ld">${trozos(lead,/(?<=,)\s+/)}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div>
<nav class="suma" aria-label="Suma"><ol>${suma.map(([h,b,t])=>`<li><a href="#${h}"><b>${b}</b> <span>${t}</span></a></li>`).join('')}</ol></nav></section>
${sec('principal','En lo principal:',`<div class="ps"><div><h2>${trozos(problema.t)}</h2><p>${trozos(problema.p)}</p></div><div><h2>${marca(solucion.t,'el sistema que los ordena')}</h2><p>${trozos(solucion.p)}</p></div></div>
<div class="cw" id="como-trabajamos"><h2>${trozos(etapasLead)}</h2>${eta}</div>`)}
${sec('casos','Primer otrosí:',`<h2>${trozos(casos.t)}</h2><p>${trozos(casos.p)}</p>${marca(casosS(),'detecta lo que falta')}`)}
${sec('confianza','Segundo otrosí:',`<h2>${marca(decide.t,'decide el abogado')}</h2><p>${trozos(decide.p)}</p>${confS()}`)}
${sec('contacto','Por tanto,',`<h2>${marca(contacto.t,'se repite')}</h2><p>${trozos(contacto.p)}</p><div class="cierre">${botones()}<p class="sello" ref="{{ sello }}">Como se pide.</p></div>`,' fin')}
</main>
${pieS(logo(C.negro,C.b))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['cuerpo','sello'],'this.subraya(q);')}
${util3}
subraya(q) {
  const { cuerpo, sello } = this.el, S = this.todos(cuerpo, '.sb'), on = (s) => s.classList.add('on');
  if (q) { S.forEach(on); return; }
  S.forEach((s) => this.visto(s, () => this.en(300 + (Number(s.dataset.i) || 0) * 550, () => on(s))));
  sello.classList.add('esp'); this.visto(sello, () => this.en(900, () => sello.classList.remove('esp')));
  this.stop.push(() => sello.classList.remove('esp'));
}
}`;
export default {css,html,js};
