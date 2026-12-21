// 15 · Capas. Familia Trazo. La página es una pila de hojas: cada una sube, cubre a la anterior y deja a la vista solo su canto.
// La línea es ese canto. Arriba se van juntando, parejos, los bordes de lo que ya se leyó; al final la pila está completa y en orden.
// En cada hoja, una frase enorme y un dibujo hecho solo con rectas: cantos de papel vistos de lado.
// Papeles: rectas en cualquier dirección. Solución: las mismas, horizontales. Etapas: se agrupan, el grupo se repite, los grupos crecen.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,motor,extra,extra2} from './trazo-base.mjs';

const css=cssB()+`
.gx{font-size:clamp(56px,9.2vw,142px)!important;line-height:.92!important;letter-spacing:-.06em!important;margin-left:-.045em}.bj{font-size:20px;max-width:23em}
.hj{position:relative;min-height:640px;border-top:1.5px solid #111113;background:#F3F1EC;display:flex;flex-direction:column;overflow:hidden}.hj.a{background:#FBFAF7}.hj.b{background:#E6E3DA}.hj.b .kz,.hj.b .gs{color:#57565a}.hj.n{background:#111113;color:#F3F1EC;border-top-color:#A5A3A0}.hj.n .kz,.hj.n .gs{color:#A5A3A0}.hj:first-child{border:0}
.cb{display:flex;justify-content:space-between;padding:22px 48px 0}.cb .kz{letter-spacing:.1em}
.tx{position:relative;z-index:1;padding:56px 48px 0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:end}.tx .gx{grid-column:1/13}.tx .bj{grid-column:9/13;margin-top:48px}.li{display:block;width:100%;flex:1 1 240px;min-height:240px;margin-top:24px}
.hj:first-child{min-height:712px}.hr h1{font-size:clamp(84px,17.4vw,276px);line-height:.82;letter-spacing:-.072em;margin-left:-.055em}.hr .tx{padding-top:48px;flex:1;align-content:space-between;padding-bottom:56px}.hr h1{grid-column:1/13}.hr .ld{grid-column:1/6;font-size:20px;line-height:1.5}.hr .bt{grid-column:9/13;justify-self:end}
.et .tx{align-items:end}.et .v{grid-column:1/10;font-weight:300;font-size:clamp(76px,14.6vw,228px);line-height:.84;letter-spacing:-.07em;margin-left:-.05em}.et .in{grid-column:9/13;margin-top:40px}.et h3{font-size:20px;font-weight:600}.et .in p{margin-top:4px;font-size:18px;line-height:1.5;color:#57565a;max-width:22em}
.cs h3{grid-column:1/13;font-weight:300;font-size:clamp(52px,8.2vw,128px);line-height:.93;letter-spacing:-.058em;margin-left:-.045em}
.cf{padding:32px 48px 48px;flex:1;display:flex;flex-direction:column;justify-content:space-evenly}.cf li{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:baseline;padding:36px 0;border-top:1px solid #111113}.cf li:first-child{border:0}.cf b{grid-column:1/9;font-weight:300;font-size:clamp(44px,6.2vw,96px);line-height:1;letter-spacing:-.052em}.cf span{grid-column:9/13;font-size:18px;line-height:1.5;color:#6B6A68}
.co .tx{flex:1;align-items:end;padding-bottom:72px}.co h2{grid-column:1/13;align-self:start;font-size:clamp(60px,11.2vw,174px)!important;line-height:.87!important;letter-spacing:-.066em!important;margin-left:-.05em}.co .ab{grid-column:1/7;margin-top:64px}.co .bts{margin-top:32px}.co .aa{grid-column:9/13;justify-self:end;width:min(100%,330px);margin-top:-40px}.co .aa svg{width:100%;height:auto}
.fp{background:#E6E3DA;position:relative;z-index:30!important}.fp .pie{width:100%;padding:48px 48px 40px;border-top:1px solid #111113}.fp .pie .ds,.fp .pie .cp{color:#57565a}.nav{width:100%;padding:28px 48px}
.viv .hj{position:sticky;min-height:calc(var(--alto) - var(--i)*var(--c))}.viv .hj:first-child{min-height:var(--alto)}.tz{--c:11px}
@media(max-width:860px){.tz h2 br{display:none}
.tz{--c:5px}.hj:first-child{min-height:700px}.nav{padding:20px 24px}.hj{min-height:640px}.cb{padding:16px 24px 0}.cb .kz{font-size:12px}.tx{display:block;padding:44px 24px 0}.gx{font-size:15vw!important}.tx .bj{margin-top:28px;font-size:18px}.li{flex-basis:240px;min-height:240px;margin-top:24px}
.hr .tx{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;padding:32px 24px 40px}.hr h1{font-size:25.5vw}.hr .ld{font-size:18px;margin-top:auto;padding-top:48px}.hr .bt{margin-top:28px}
.et .v{font-size:18.6vw}.et .in{margin-top:24px}.cs h3{font-size:13.4vw}.cf{padding:40px 24px 56px}.cf li{display:block;padding:26px 0}.cf b{display:block;font-size:44px}.cf span{display:block;margin-top:8px;font-size:17px}
.co .tx{padding-bottom:56px}.co h2{font-size:17.4vw!important}.co .ab{margin-top:28px}.co .aa{width:170px;margin:56px 0 0 auto}.fp .pie{padding:40px 24px 32px}}`;

const cv=(r,l='')=>`<canvas class="li" ref="{{ ${r} }}" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'}></canvas>`;
const L=[
 ['hr','',`${navS(logo(C.negro,C.b))}<div class="tx"><h1>Una cosa<br>a la vez.</h1><p class="ld">${lead}</p><a class="btn bt" href="#contacto">Conversemos ${flecha}</a></div>`],
 ['a','El problema',`<div class="tx"><h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p></div>${cv('c0','Hojas de canto, en cualquier dirección')}`],
 ['b','La solución',`<div class="tx"><h2 class="gx">${solucion.t}</h2><p class="bj">${solucion.p}</p></div>${cv('c1','Las mismas hojas, parejas')}`],
 ...etapas.map((e,i)=>['et '+['','a','b'][i],i?'Cómo trabajamos':etapasLead,`<div class="tx"><p class="v">${e.v}</p><div class="in"><h3>${e.s}</h3><p>${e.t}</p></div></div>${cv('c'+(2+i))}`,i?'':'como-trabajamos']),
 ...casos.l.map((c,i)=>['cs n',i?'Caso 02 · '+c.k:'Caso 01. '+casos.t,`<div class="tx"><h3>${c.t}</h3><p class="bj">${c.p}</p></div>${cv('c'+(5+i),i?'Muchas hojas iguales':'Una pila a la que le faltaba una hoja')}`,i?'':'casos']),
 ['','Quién decide',`<div class="tx"><h2 class="gx">Al final, decide <br>el abogado.</h2><p class="bj">${decide.p}</p></div>${cv('c7')}`],
 ['a','Confianza',`<ul class="cf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul>`],
 ['co b','Contacto',`<div class="tx"><h2>${contacto.t.replace('repite en','repite <br>en')}</h2><div class="ab"><p class="bj">${contacto.p}</p>${botones()}</div><div class="aa">${A(C.b)}</div></div>`,'contacto']];
const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
<div class="pl" ref="{{ pl }}">${L.map(([cls,t,h,id],i)=>`<section class="hj ${cls}" style="--i:${i}" ${id?`id="${id}"`:''}>${t?`<div class="cb"><p class="kz">${t}</p><p class="kz" aria-hidden="true">${String(i).padStart(2,'0')}</p></div>`:''}${h}</section>`).join('\n')}</div>
<div class="fp">${pieS(logo(C.negro,C.b))}</div>
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','pl',...[0,1,2,3,4,5,6,7].map(i=>'c'+i)],'this.capas(q);')}
${util}
${motor}
${extra}
${extra2}
capas(q) {
  const E = this.el, H = [...E.pl.children]; this.seguir(q); this.fijar(); const fin = this.quieto;
  // cada hoja se detiene un poco más abajo que la anterior; si es más alta que la ventana, espera a que se termine de leer
  this.medir = () => { const c = window.innerWidth <= 860 ? 5 : 11; H.forEach((h, i) => { h.style.top = fin ? '' : Math.min(i * c, window.innerHeight - h.offsetHeight) + 'px'; }); }; this.medir();
  // los enlaces del menú: una hoja pegada arriba no sabe dónde empieza; se suma el alto de las anteriores
  if (!fin) { const ir = (e) => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const i = H.findIndex((h) => '#' + h.id === a.getAttribute('href')); if (i < 0) return; e.preventDefault(); let y = 0; for (let k = 0; k < i; k++) y += H[k].offsetHeight; window.scrollTo({ top: y - i * (window.innerWidth <= 860 ? 5 : 11), behavior: 'smooth' }); }; E.raiz.addEventListener('click', ir); this.stop.push(() => E.raiz.removeEventListener('click', ir)); }
  const N = '#111113', U = '#F3F1EC', ra = (x, X, Y, l, a, c, w) => { const dx = Math.cos(a) * l / 2, dy = Math.sin(a) * l / 2; x.strokeStyle = c; x.lineWidth = w || 1.6; x.lineCap = 'butt'; x.beginPath(); x.moveTo(X - dx, Y - dy); x.lineTo(X + dx, Y + dy); x.stroke(); };
  const mg = (W) => W <= 860 ? 24 : 48, O = { a: .98, b: .5, h: .7 };
  const suelta = (i, W, h, n) => { const m = mg(W), l = Math.min(W * .36, 520) * (.55 + .6 * this.az(i, 4)); return [m + l * .4 + (W - 2 * m - l * .8) * this.az(i, 1), 24 + (h - 60) * this.az(i, 2), l, (this.az(i, 3) - .5) * 1.9]; };
  const n1 = (W) => W <= 860 ? 22 : 34;
  this.cuadro(E.c0, (x, W, h, p) => { const n = n1(W); for (let i = 0; i < n; i++) { const s = suelta(i, W, h), u = this.ez(this.cl(p * 1.5 - i / n * .6)); if (u > 0) ra(x, s[0], s[1] - (1 - u) * h, s[2] , s[3] * u + (1 - u) * (this.az(i, 6) - .5) * 5, N); } }, O);
  this.cuadro(E.c1, (x, W, h, p) => { const n = n1(W), m = mg(W); for (let i = 0; i < n; i++) { const s = suelta(i, W, h), u = this.ez(this.cl(p * 1.35 - this.az(i, 7) * .3)), k = this.mz; ra(x, k(s[0], W / 2, u), k(s[1], h - 40 - (n - 1 - i) * (h - 64) / (n - 1), u), k(s[2], W - 2 * m, u), s[3] * (1 - u), N); } }, O);
  // ordena: tres grupos. automatiza: el mismo grupo pasa y pasa. crece: cada pila más alta
  this.cuadro(E.c2, (x, W, h, p) => { const m = mg(W), n = 10, g = W <= 860 ? 16 : 24, w = (W - 2 * m - 2 * g) / 3, dy = Math.min(15, (h - 80) / n); for (let i = 0; i < 3 * n; i++) { const c = i % 3, j = Math.floor(i / 3), u = this.ez(this.cl(p * 1.4 - (i * 7 % 30) / 30 * .4)), X = m + w / 2 + c * (w + g), Y = h - 40 - j * dy, X0 = m + (W - 2 * m) * this.az(i, 11), Y0 = h - 40 - (n * dy) * this.az(i, 12); ra(x, this.mz(X0, X, u), this.mz(Y0, Y, u), w * this.mz(.5 + .5 * this.az(i, 13), 1, u), (1 - u) * (this.az(i, 14) - .5) * .8, N); } }, O);
  this.cuadro(E.c3, (x, W, h, p, t) => { const n = 10, w = W <= 860 ? 130 : 250, g = W <= 860 ? 20 : 40, d = w + g, dy = Math.min(15, (h - 80) / n), o = fin ? g : (t * 26) % d; for (let k = -1; k * d < W + d; k++) for (let j = 0; j < n; j++) ra(x, k * d + o + w / 2, h - 40 - j * dy, w, 0, N); }, { vivo: 1 });
  this.cuadro(E.c4, (x, W, h, p) => { const m = mg(W), K = W <= 860 ? 5 : 8, g = W <= 860 ? 8 : 20, w = (W - 2 * m - (K - 1) * g) / K, mx = W <= 860 ? 18 : 24, dy = (h - 64) / mx, e = this.ez(p); for (let k = 0; k < K; k++) { const n = Math.round(2 + (mx - 2) * Math.pow(k / (K - 1), 1.35) * e); for (let j = 0; j < n; j++) ra(x, m + w / 2 + k * (w + g), h - 40 - j * dy, w, 0, N); } }, O);
  // títulos: la hoja que faltaba. fraude: todas iguales
  this.cuadro(E.c5, (x, W, h, p) => { const m = mg(W), n = 15, dy = (h - 72) / (n - 1), u = this.ez((p - .3) / .7); for (let j = 0; j < n; j++) if (j !== 8) ra(x, W / 2, h - 44 - j * dy, W - 2 * m, 0, U, 1.6); ra(x, W / 2 + (1 - u) * W, h - 44 - 8 * dy, W - 2 * m, 0, '#FF6A4D', 3); }, O);
  this.cuadro(E.c6, (x, W, h, p) => { const m = mg(W), K = W <= 860 ? 9 : 24, g = W <= 860 ? 9 : 14, n = W <= 860 ? 14 : 17, w = (W - 2 * m - (K - 1) * g) / K, dy = (h - 72) / (n - 1); for (let k = 0; k < K; k++) for (let j = 0; j < n; j++) { const u = this.ez(this.cl(p * 2.2 - k / K - .2 * j / n)); if (u > 0) ra(x, m + k * (w + g) + w * u / 2, h - 44 - j * dy, w * u, 0, U); } }, O);
  this.cuadro(E.c7, (x, W, h, p) => { const m = mg(W), u = this.ez(p); ra(x, m + (W - 2 * m) * u / 2, h * .55, (W - 2 * m) * u, 0, N, W <= 860 ? 5 : 9); }, Object.assign({}, O, { a: .9, b: .35 }));
  this.pide();
}
}`;
export default {css,html,js};
