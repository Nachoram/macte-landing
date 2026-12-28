// 9 · Manifiesto. La sobriedad de un estudio de marca (Moving Brands) llevada a la paleta de Macte.
// Paneles a todo el ancho que alternan negro y hueso, una afirmación por panel en Manrope 300 y un índice 01 a 06 al costado.
// Los casos, como la grilla de trabajos de un estudio: imagen grande (SVG generado aquí) y leyenda de cliente.
// Movimiento contenido: las palabras suben al entrar en pantalla, y nada más. La A, una sola vez: gigante, quieta y recortada contra el borde de la portada.
import {C,logo,A,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS,kitS} from './comun.mjs';
import {cab} from '../../propuestas/src/motor.mjs';

// cada palabra va en su máscara; el retardo sale de su orden dentro del título (d0…d11)
let n=0;
const pal=(s)=>s.split(' ').map(w=>`<span class="w d${Math.min(n++,11)}"><span>${w}</span></span>`).join(' ');
const af=(s,tag='h2')=>{n=0;return `<${tag} class="af">${pal(s)}</${tag}>`};
const ln=(s,cls='')=>`<span class="ln${cls?' '+cls:''}">${pal(s)}</span>`;

// ---- imágenes de los casos (SVG quieto, generado al construir) ----
let sd=29;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const f=(v)=>Math.round(v*10)/10;
// Estudios de títulos: la carpeta de una propiedad vista de canto, en pilas de hojas; a una le faltan hojas, que quedan marcadas
const pilas=(()=>{
 const W=640,H=512,es=3.4,P=[[60,184,104],[272,136,60],[436,148,124]];let d='',g='';
 P.forEach(([x0,w,nl])=>{for(let l=0;l<nl;l++){const y=f(H-3-l*es),o=(R()-.5)*8,a=x0+o+R()*4,b=x0+w+o-R()*(l%11===7?38:5);d+=`M${f(a)} ${y}H${f(b)}`}});
 // la pila del medio está incompleta: lo que falta, en gris y punteado
 for(let l=60;l<92;l++){const y=f(H-3-l*es);g+=`M${f(272+R()*3)} ${y}H${f(408-R()*3)}`}
 return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="${W}" height="${H}" fill="#F3F1EC"></rect><path d="${d}" stroke="#111113" stroke-width="1" vector-effect="non-scaling-stroke" fill="none"></path><path d="${g}" stroke="#A5A3A0" stroke-width="1" stroke-dasharray="2 3" vector-effect="non-scaling-stroke" fill="none"></path></svg>`;
})();
// Litigación masiva: una retícula de hojas idénticas que sigue más allá del borde
const hojas=(()=>{
 const W=640,H=512,cw=20,ch=27,gx=10,gy=11;let r='',l='';
 for(let y=-14;y<H;y+=ch+gy)for(let x=-9;x<W;x+=cw+gx){r+=`M${x} ${y}h${cw}v${ch}h${-cw}Z`;for(let k=0;k<4;k++)l+=`M${f(x+4)} ${f(y+6.5+k*4.2)}h${k===3?6:12}`}
 return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${W}" height="${H}" fill="#E6E3DA"></rect><path d="${r}" fill="#FBFAF7" stroke="#111113" stroke-width="1" vector-effect="non-scaling-stroke"></path><path d="${l}" stroke="#111113" stroke-width="1" vector-effect="non-scaling-stroke" fill="none"></path></svg>`;
})();
const tiles=[
 {img:pilas,alt:'La carpeta de una propiedad vista de canto: pilas de hojas, una de ellas incompleta',tipo:'Lectura · Faltantes · Estudio'},
 {img:hojas,alt:'Una retícula de cientos de hojas idénticas',tipo:'Ley 20.009 · Escritos · Plazos'}];

const lg=logo(C.hueso,C.bc);
const ix=(i,t)=>`<p class="ix"><span>${String(i).padStart(2,'0')}</span>${t}</p>`;

const html=`<div class="r" id="inicio" ref="{{ raiz }}">
<section class="pa os por">${navS(lg)}${A(C.bc,'ga')}
<div class="in"><p class="ix ki">${kicker}</p><div class="cu"><h1 class="af">${(n=0,'')}${ln('Lo mecánico,')} ${ln('resuelto.')} ${ln('El criterio,','g')} ${ln('tuyo.','g')}</h1><p class="ld sube">${lead}</p></div></div></section>
<section class="pa cl"><div class="in">${ix(1,'El problema')}<div class="cu">${af(problema.t)}<p class="ba sube">${problema.p}</p></div></div></section>
<section class="pa os"><div class="in">${ix(2,'Lo construimos')}<div class="cu">${af(solucion.t)}<p class="ba sube">${solucion.p}</p></div></div></section>
<section class="pa cl" id="como-trabajamos"><div class="in">${ix(3,'Cómo trabajamos')}<div class="cu">${af(etapasLead)}<ol class="et sube">${etapas.map(e=>`<li><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></div></div></section>
<section class="pa os" id="casos"><div class="in">${ix(4,'Casos')}<div class="cu">${af(casos.t)}<p class="ba sube">${casos.p}</p></div>
<ul class="tr">${casos.l.map((c,i)=>`<li class="sube" id="${c.id}"><figure role="img" aria-label="${tiles[i].alt}">${tiles[i].img}</figure><div class="ley"><h3>${c.t}</h3><p class="ti">${tiles[i].tipo}</p><p class="tx">${c.p}</p></div></li>`).join('')}</ul></div></section>
<section class="pa cl"><div class="in">${ix(5,'Decide el abogado')}<div class="cu">${af(decide.t)}<p class="ba sube">${decide.p}</p><ul class="conf sube">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></div></section>
<section class="pa os" id="contacto"><div class="in">${ix(6,'Conversemos')}<div class="cu">${af(contacto.t)}<p class="ba sube">${contacto.p}</p><div class="sube">${botones()}</div></div></div></section>
${pieS(lg)}
</div>`;

const ez='cubic-bezier(.2,.7,.2,1)';
const css=kitS+`
.r{background:#111113;color:#F3F1EC}
.os{background:#111113;color:#F3F1EC}.cl{background:#F3F1EC;color:#111113}
.os a:focus-visible{outline-color:#FF6A4D}.cl a:focus-visible{outline-color:#E0432B}.r a:focus-visible{outline-width:2px;outline-style:solid}
.nav{position:relative;z-index:2;max-width:1280px;margin:0 auto}.nav .btn{background:#F3F1EC;color:#111113}.nav .btn:hover{background:#E6E3DA}.nav a:focus-visible{outline-color:#FF6A4D}
.pa{position:relative;padding:168px 0}
.in{position:relative;max-width:1280px;margin:0 auto;padding:0 40px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}
.ix{grid-column:1/3;font-size:13px;line-height:1.5;font-weight:600;letter-spacing:.12em;text-transform:uppercase;padding-top:24px}.ix span{display:block;margin-bottom:6px;font-weight:400;letter-spacing:.06em}
.os .ix{color:#A5A3A0}.cl .ix{color:#6B6A68}
.cu{grid-column:3/13;min-width:0}
.af{font-weight:300;font-size:clamp(48px,7.4vw,124px);line-height:.98;letter-spacing:-.045em;margin-left:-.055em;text-wrap:balance}
.ba{margin:64px 0 0 40%;max-width:28em;font-size:19px;line-height:1.5}.os .ba{color:#D9D5CA}
/* palabras que suben: la máscara deja aire para tildes y descendentes */
.w{display:inline-block;overflow:hidden;vertical-align:top;padding:.1em .02em .17em;margin:-.1em -.02em -.17em}.w>span{display:inline-block}
.anima .w>span{transform:translateY(108%);opacity:0;transition:transform 1100ms ${ez},opacity 800ms ${ez}}
.anima .on .w>span{transform:none;opacity:1}
${Array.from({length:12},(_,i)=>`.anima .d${i}>span{transition-delay:${i*70}ms}`).join('')}
.anima .sube{opacity:0;transform:translateY(24px);transition:opacity 1000ms ${ez} 320ms,transform 1000ms ${ez} 320ms}.anima .sube.on{opacity:1;transform:none}
/* portada: la A gigante, quieta, recortada contra el borde derecho y el inferior */
.por{padding:0 0 152px;overflow:hidden}.por .in{padding-top:128px}.ga{position:absolute;height:1060px;width:auto;top:244px;left:calc(50% - 30px);pointer-events:none}
.por .ix{padding-top:30px}.por h1{font-size:clamp(56px,8.5vw,134px);line-height:.96}.por .ln{display:block}.por .g{color:#A5A3A0}
.ld{margin-top:56px;max-width:25em;font-size:19px;line-height:1.5;color:#D9D5CA}
/* cómo trabajamos */
.et{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:104px}.et li{border-top:1px solid #111113;padding-top:24px}
.et .v{font-weight:300;font-size:44px;line-height:1.05;letter-spacing:-.035em}.et h3{margin-top:40px;font-weight:400;font-size:19px;line-height:1.35}.et p:not(.v){margin-top:8px;font-size:17px;line-height:1.5;color:#6B6A68;max-width:21em}
/* casos: grilla de trabajos */
.tr{grid-column:1/13;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:120px}
.tr figure{margin:0;aspect-ratio:5/4;overflow:hidden;background:#F3F1EC}.tr svg{width:100%;height:100%}
.tr li:nth-child(2){transition-delay:480ms}
.ley{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:8px 24px;padding-top:24px}.ley h3{font-weight:600;font-size:19px;line-height:1.35;letter-spacing:0}.ley .ti{grid-column:1;font-size:15px;line-height:1.45;color:#A5A3A0}.ley .tx{grid-column:2;grid-row:1/3;font-size:17px;line-height:1.5;color:#D9D5CA}
/* decide y confianza */
.conf{margin-top:112px;gap:24px}.conf li{border-color:#111113;padding-top:24px}.conf b{font-weight:400;font-size:19px}.conf span{margin-top:6px;font-size:16px;color:#6B6A68}
/* contacto */
.bts{margin:48px 0 0 40%}.os .btn{background:#F3F1EC;color:#111113}.os .btn:hover{background:#E6E3DA}.os .sec{background:transparent;color:#F3F1EC;box-shadow:inset 0 0 0 1px #F3F1EC}.os .sec:hover{background:transparent;box-shadow:inset 0 0 0 2px #F3F1EC}
.pie{max-width:1280px;margin:0 auto;padding:0 40px 40px}.pie .pg{border-top:1px solid #6B6A68;padding-top:56px}.pie .ds,.pie .cp{color:#A5A3A0;opacity:1}.pie a:focus-visible{outline-color:#FF6A4D}
@media(max-width:1180px){.ga{left:calc(50% + 40px);height:900px}.ley{grid-template-columns:1fr}.ley .tx{grid-column:1;grid-row:auto;margin-top:8px}}
@media(max-width:860px){
.pa{padding:88px 0}.in{display:block;padding:0 20px}.ix{padding:0 0 24px}.ix span{display:inline;margin:0 10px 0 0}
.af{font-size:44px;line-height:1;letter-spacing:-.04em}.ba,.bts{margin-left:0}.ba{margin-top:32px;font-size:18px}
.por{padding:0 0 330px}.por .in{padding-top:56px}.por .ix{padding:0 0 24px}.por h1{font-size:52px;line-height:.98}.ld{margin-top:32px;font-size:18px}
.ga{height:600px;top:auto;bottom:-360px;left:calc(50% + 72px - 283px)}
.et{grid-template-columns:1fr;gap:40px;margin-top:56px}.et h3{margin-top:16px}
.tr{margin-top:64px;grid-template-columns:1fr;gap:56px}.tr figure{aspect-ratio:4/3}.ley{padding-top:20px}
.conf{margin-top:56px;grid-template-columns:1fr}.bts{margin-top:32px}
.pie{padding:0 20px 32px}.pie .pg{padding-top:48px}}`;

const js=`class Component extends DCLogic {
${cab(['raiz'],'this.arranca(q);')}
// las palabras suben cuando el título entra en pantalla. En el canvas de diseño (ventana muy alta) y con «reducir movimiento», todo visible desde el inicio
arranca(q) {
  const r = this.el.raiz; if (!r) return; const L = Array.from(r.querySelectorAll('.af, .sube'));
  const todo = () => { r.classList.remove('anima'); L.forEach((e) => e.classList.add('on')); };
  if (q || window.innerHeight > 2000 || !('IntersectionObserver' in window)) { todo(); return; }
  r.classList.add('anima');
  const io = new IntersectionObserver((E) => E.forEach((z) => { if (z.isIntersecting) { z.target.classList.add('on'); io.unobserve(z.target); } }), { rootMargin: '0px 0px -12% 0px' });
  const f = requestAnimationFrame(() => L.forEach((e) => io.observe(e)));
  this.stop.push(() => { cancelAnimationFrame(f); io.disconnect(); todo(); });
}
}`;
export default {css,html,js};
