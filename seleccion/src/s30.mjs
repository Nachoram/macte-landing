// 13 · Signo. Familia Trazo. La línea escribe signos de puntuación, enormes, y cada uno dice lo que hace su sección.
// Pantalla partida: a la izquierda, sobre negro, un solo signo que se transforma en el siguiente; a la derecha, el texto, tranquilo.
// ¶ punto y aparte · … papeles que no terminan · : la solución · { } ordena · 〃 ídem, automatiza · + crece · § los casos
// · . punto final, decide el abogado · ( ) tus datos, adentro · ? la pregunta del cierre, que se resuelve en la A.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,motor,extra,extra2} from './trazo-base.mjs';

const css=cssB()+`
.gx{font-size:clamp(44px,4.9vw,76px)!important;line-height:1!important;letter-spacing:-.045em!important}.bj{margin-top:32px;font-size:20px;max-width:23em}
.nav{position:absolute!important;left:0;right:0;top:0;z-index:5!important;width:100%;padding:28px 48px;color:#111113}
.sg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.iz{background:#111113;position:relative;min-height:724px}.iz canvas{position:absolute;inset:0;width:100%;height:100%}.no{position:absolute;left:48px;bottom:40px;color:#A5A3A0}
.de{display:flex;flex-direction:column;justify-content:center;padding:136px 48px 136px 96px;border-top:1px solid #D9D5CA}.sg:first-of-type .de{border:0}.de .btn{align-self:flex-start}
.hr h1{font-size:clamp(68px,8.6vw,136px);line-height:.92;letter-spacing:-.06em;margin-left:-.045em}.hr .ld{margin-top:44px;font-size:20px;line-height:1.5;max-width:23em}.hr .btn{margin-top:36px}
.et .v{font-weight:300;font-size:clamp(64px,7.6vw,120px);line-height:.95;letter-spacing:-.058em;margin-left:-.04em}.et h3{margin-top:28px;font-size:20px;font-weight:600}.et .de p:not(.v):not(.kz){margin-top:6px;font-size:18px;line-height:1.5;color:#6B6A68;max-width:23em}.et .kz{margin-bottom:28px}
.dos{margin-top:72px}.dos li{padding:32px 0 0;border-top:1px solid #111113}.dos li+li{margin-top:56px}.dos h3{font-weight:300;font-size:clamp(28px,2.7vw,40px);line-height:1.08;letter-spacing:-.03em;margin-top:12px}.dos li>p:last-child{margin-top:14px;max-width:25em}
.cf li{padding:26px 0;border-top:1px solid #111113}.cf li:last-child{border-bottom:1px solid #111113}.cf b{display:block;font-weight:300;font-size:32px;line-height:1.15;letter-spacing:-.025em}.cf span{display:block;margin-top:6px;font-size:17px;color:#6B6A68}
.co h2{font-size:clamp(52px,6.4vw,100px)!important;line-height:.96!important;letter-spacing:-.052em!important}.co .bts{margin-top:40px}.co svg.af{position:absolute;left:50%;top:50%;height:46%;width:auto;transform:translate(-50%,-50%);opacity:0;transition:opacity .9s cubic-bezier(.2,.7,.2,1);z-index:3}.co svg.af.on{opacity:1}
.fj{display:none}.tz>.cu{position:relative}
.fp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));position:relative;z-index:2}.fp .pie{grid-column:1/3;width:100%;padding:56px 48px 40px;background:#F3F1EC;border-top:1px solid #D9D5CA}
@media(min-width:861px){.tz .nav .lk:focus-visible{outline-color:#FF6A4D}
.viv .fj{display:block;position:absolute;left:0;top:0;bottom:0;width:50%;pointer-events:none;z-index:2}.viv .fj canvas{position:sticky;top:0;display:block;width:100%;height:var(--alto)}.viv .iz canvas{display:none}.viv .iz .no{display:none}
.viv .iz,.viv .hr .de{min-height:var(--alto)}.viv .co svg.af{height:min(46%,420px)}}
@media(max-width:860px){
.nav{position:relative!important;background:#111113;padding:20px 24px}.nav .btn{background:#F3F1EC;color:#111113}.sg{display:block}.iz{min-height:0;height:312px}.no{left:24px;bottom:20px}.de{display:block;padding:44px 24px 76px;border:0}.gx{font-size:44px!important}.bj{font-size:18px;margin-top:22px}
.hr h1{font-size:18.4vw}.hr .ld{font-size:18px;margin-top:28px}.hr .btn{margin-top:28px}.et .v{font-size:17vw}.et h3{margin-top:18px}.et .kz{margin-bottom:18px}.dos{margin-top:48px}.dos h3{font-size:30px}.cf b{font-size:28px}.co h2{font-size:54px!important}.co .iz{height:380px}.co svg.af{height:58%}
.fp .pie{padding:48px 24px 32px}}`;

const N=['Punto y aparte','Puntos suspensivos','Dos puntos','Llaves','Ídem','Más','Sección','Punto final','Paréntesis',''];
const sg=(i,cls,inner,id='',ex='')=>`<section class="sg ${cls}" ref="{{ s${i} }}" ${id?`id="${id}"`:''}><div class="iz" aria-hidden="true"><canvas ref="{{ c${i} }}"></canvas>${ex}${N[i]?`<p class="kz no">${N[i]}</p>`:''}</div><div class="de">${inner}</div></section>`;
const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${navS(logo(C.hueso,C.bc))}
<div class="cu"><div class="fj" aria-hidden="true"><canvas ref="{{ fj }}"></canvas></div>
${sg(0,'hr',`<h1>Punto<br>y aparte.</h1><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a>`)}
${sg(1,'',`<h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p>`)}
${sg(2,'',`<h2 class="gx">${solucion.t}</h2><p class="bj">${solucion.p}</p>`)}
${etapas.map((e,i)=>sg(3+i,'et',`${i?'':`<p class="kz">${etapasLead}</p>`}<p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p>`,i?'':'como-trabajamos')).join('\n')}
${sg(6,'',`<h2 class="gx">${casos.t}</h2><p class="bj gs">${casos.p}</p><ul class="dos">${casos.l.map((c,i)=>`<li id="${c.id}"><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul>`,'casos')}
${sg(7,'',`<h2 class="gx">${decide.t}</h2><p class="bj">${decide.p}</p>`)}
${sg(8,'',`<ul class="cf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul>`)}
${sg(9,'co',`<h2>${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}`,'contacto',A(C.bc,'af','ref="{{ af }}"'))}
</div>
<div class="fp">${pieS(logo(C.negro,C.b))}</div>
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','fj','af',...N.map((_,i)=>'s'+i),...N.map((_,i)=>'c'+i)],'this.signos(q);')}
${util}
${motor}
${extra}
${extra2}
// pasa por los puntos con una curva suave y la reparte en 56 tramos iguales
trazo(q) {
  const P = [], M = 56; if (q.length === 1) return Array.from({ length: M }, () => q[0].slice());
  if (q.length === 2) return Array.from({ length: M }, (_, i) => [q[0][0] + (q[1][0] - q[0][0]) * i / (M - 1), q[0][1] + (q[1][1] - q[0][1]) * i / (M - 1)]);
  for (let i = 0; i < q.length - 1; i++) { const a = q[i - 1] || q[i], b = q[i], c = q[i + 1], d = q[i + 2] || c; for (let j = 0; j < 24; j++) { const t = j / 24, u = t * t, v = u * t; P.push([0, 1].map((k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * v))); } } P.push(q[q.length - 1]);
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const T = L[L.length - 1], R = []; let j = 1; for (let i = 0; i < M; i++) { const s = T * i / (M - 1); while (j < L.length - 1 && L[j] < s) j++; const f = (s - L[j - 1]) / ((L[j] - L[j - 1]) || 1); R.push([P[j - 1][0] + (P[j][0] - P[j - 1][0]) * f, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * f]); } return R;
}
signos(q) {
  const E = this.el, es = (l) => l.map((p) => [-p[0], p[1]]), gi = (l) => l.map((p) => [-p[0], -p[1]]);
  const lla = [[-.36, -1.16], [-.66, -1.1], [-.76, -.86], [-.76, -.42], [-.84, -.14], [-1.06, 0], [-.84, .14], [-.76, .42], [-.76, .86], [-.66, 1.1], [-.36, 1.16]], pa = [[-.5, -1.2], [-.82, -.72], [-.94, 0], [-.82, .72], [-.5, 1.2]], sec = [[.5, -.84], [.28, -1.12], [-.12, -1.2], [-.42, -1], [-.44, -.68], [-.16, -.42], [.26, -.2], [.52, .08], [.42, .4], [.14, .56]];
  // cada signo: tres trazos con su grosor. Un trazo de un solo punto es un punto
  const NOM = ${JSON.stringify(N)};
  const S = [
    [[[[.72, -1.08], [.1, -1.08], [-.4, -1.0], [-.72, -.72], [-.76, -.46], [-.66, -.14], [-.34, .1], [.12, .14]], 1], [[[.12, -1.08], [.12, 1.16]], 1], [[[.66, -1.08], [.66, 1.16]], 1]],
    [[[[-.86, .1]], 2], [[[0, .1]], 2], [[[.86, .1]], 2]], [[[[0, -.56]], 2.3], [[[0, .56]], 2.3], [[[0, .56]], 2.3]], [[lla, 1], [es(lla), 1], [[[0, 0]], 2]],
    [[[[-.16, -.5], [-.5, .5]], 1.25], [[[.5, -.5], [.16, .5]], 1.25], [[[.5, -.5], [.16, .5]], 1.25]], [[[[0, -.94], [0, .94]], 1], [[[-.94, 0], [.94, 0]], 1], [[[-.94, 0], [.94, 0]], 1]],
    [[sec, 1], [gi(sec), 1], [gi(sec), 1]], [[[[0, .0]], 6], [[[0, .0]], 6], [[[0, .0]], 6]], [[pa, 1], [es(pa), 1], [[[0, 0]], 1.6]],
    [[[[-.56, -.62], [-.42, -1.02], [0, -1.2], [.44, -1.02], [.56, -.62], [.36, -.26], [.08, 0], [0, .42]], 1], [[[0, 1.02]], 1.9], [[[0, 1.02]], 1.9]],
    [[[[0, -.96], [-.9, .96]], .82], [[[0, -.96], [.9, .96]], .82], [[[0, -.96], [.9, .96]], .82]]
  ].map((s) => s.map((t) => [this.trazo(t[0]), t[1]])), Z = S.length - 1;
  const pinta = (x, W, H, v) => {
    const i = Math.max(0, Math.min(Z - 1, Math.floor(v))), f = v - i, u = Math.min(W * .3, H * .29), g = u * .2, col = this.cl(v - (Z - 1)); x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = col > .5 ? '#FF6A4D' : '#F3F1EC';
    for (let k = 0; k < 3; k++) { const a = S[i][k], b = S[i + 1][k], e = this.ez(this.cl(f * 1.18 - k * .09)); x.lineWidth = g * this.mz(a[1], b[1], e); x.globalAlpha = v >= Z - .001 ? 0 : 1; x.beginPath(); for (let j = 0; j < a[0].length; j++) { const X = W / 2 + u * this.mz(a[0][j][0], b[0][j][0], e), Y = H / 2 + u * this.mz(a[0][j][1], b[0][j][1], e); if (j) x.lineTo(X, Y); else x.moveTo(X, Y); } x.lineTo(W / 2 + u * this.mz(a[0][55][0], b[0][55][0], e), H / 2 + u * this.mz(a[0][55][1], b[0][55][1], e) + .01); x.stroke(); } x.globalAlpha = 1;
  };
  this.seguir(q); this.fijar(); const fin = this.quieto, K = S.slice(0, -1).map((_, i) => i), sale = (v) => E.af.classList.toggle('on', v >= Z - .02);
  // celular y canvas: cada panel con su signo, que llega transformándose desde el anterior
  K.forEach((i) => { const ul = i === 9; this.cuadro(E['c' + i], (x, W, H, p) => { const v = i === 0 ? 0 : (ul ? i - 1 + 2 * p : i - 1 + p); pinta(x, W, H, v); if (ul && (fin || window.innerWidth <= 860)) sale(v); }, { a: .95, b: ul ? .3 : .55, h: ul ? .8 : .5 }); });
  if (fin) { sale(Z); this.pide(); return; }
  // escritorio: un solo signo fijo que cambia con la lectura
  let v = 0; const c = this.cuadro(E.fj, (x, W, H) => { pinta(x, W, H, v); const i = Math.round(v), n = NOM[i]; if (n) { x.globalAlpha = this.cl(1.6 - 4 * Math.abs(v - i)); x.fillStyle = '#A5A3A0'; x.font = '600 12px Manrope, sans-serif'; x.letterSpacing = '1.2px'; x.fillText(n.toUpperCase(), 48, H - 40); x.globalAlpha = 1; } }, { guia: E.raiz, k: .1, libre: 1, meta: () => { const vh = window.innerHeight, y = vh * .62; let r = 0; for (const i of K) { const b = E['s' + i].getBoundingClientRect(); if (b.top > y) break; r = i ? i - 1 + this.cl((y - b.top) / Math.min(b.height * .5, vh * .46)) : 0; } const b = E.s9.getBoundingClientRect(); r += this.cl((vh * .22 - b.top) / (vh * .22)); return this.cl(r / Z); } });
  const pp = c.pinta; c.pinta = () => { v = c.p * Z; pp(); if (window.innerWidth > 860) sale(v); }; this.pide(); this.figura(E.raiz, () => c.pinta(), { meta: () => c.p });
}
}`;
export default {css,html,js};
