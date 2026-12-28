// 1 · Hilo. Familia Trazo. El hilo lee contigo: un solo hilo bermellón atraviesa los textos y marca la palabra que importa en cada frase.
// No hay ilustraciones: la letra es la imagen y el hilo es la regla, el subrayado, el separador y, al final, la A.
// Portada: entra suelto, da una vuelta y subraya «hilo». Papeles: se enreda bajo «cientos». Solución: una recta bajo «ordena».
// Etapas: va y vuelve bajo cada verbo, como quien lee renglón a renglón. Casos: separa los dos. Decide: rodea «abogado». Cierre: la A.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,metodos,GEO,recorrer,motor} from './trazo-base.mjs';

const css=cssB()+`
.tz>.hilo{position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none;overflow:hidden}
.hilo path{fill:none;stroke:#E0432B;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tz u{text-decoration:none;white-space:nowrap}
.hr{padding:56px 0 152px}.hr h1{font-size:clamp(88px,15.6vw,236px);line-height:.92;letter-spacing:-.06em;margin-left:-.05em}.hr h1 span{display:block}
.hd{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;margin-top:88px;align-items:start}.hd .kz{grid-column:1/5;padding-top:6px}.hd div{grid-column:8/13}.hd .ld{font-size:20px;line-height:1.5}.hd .btn{margin-top:32px}
.pb{padding:120px 0 0}.fr{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px}.gx{font-size:clamp(48px,6.9vw,104px)!important;line-height:.98!important;letter-spacing:-.045em!important}
.pb .gx{grid-column:4/13}.pb .bj{grid-column:8/13;margin-top:56px}
.so{padding:200px 0 0}.so .gx{grid-column:1/11}.so .bj{grid-column:1/6;margin-top:56px}
.cm{padding:216px 0 0}.cm h2{max-width:11em}
.ren{margin-top:56px}.ren li{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;align-items:end;padding:44px 0 40px}.ren .v{grid-column:1/8;font-weight:300;font-size:clamp(60px,9.4vw,140px);line-height:.95;letter-spacing:-.055em;margin-left:-.04em}.ren div{grid-column:8/13;padding-bottom:10px}.ren h3{font-size:20px;font-weight:600}.ren div p{margin-top:4px;font-size:17px;line-height:1.5;color:#6B6A68;max-width:22em}
.ca{padding:200px 0 0}.ca .bj{margin-top:40px;max-width:16em}
.dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 144px;margin-top:104px}.dos li{padding:8px 0 24px}.dos h3{font-size:clamp(28px,2.6vw,38px);font-weight:300;line-height:1.12;letter-spacing:-.025em;margin-top:20px;min-height:2.24em}.dos li>p:last-child{margin-top:20px;max-width:25em}
.dc{padding:208px 0 0}.dc .gx{grid-column:3/13}.dc .bj{grid-column:8/13;margin-top:88px}
.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:136px;padding-top:32px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;color:#6B6A68;max-width:20em}
.co{padding:152px 0 168px}.cog{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;align-items:end}.cog>div:first-child{grid-column:1/9}.co h2{font-size:clamp(52px,7.6vw,116px);line-height:.96;letter-spacing:-.05em}.co .bj{margin-top:56px;font-size:20px;max-width:24em}.co .bts{margin-top:36px}
.aa{grid-column:9/13;aspect-ratio:660/700;width:100%;max-width:330px;justify-self:end;position:relative}.af{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.2s cubic-bezier(.2,.7,.2,1)}.af.on{opacity:1}
@media(max-width:860px){
.hr{padding:40px 0 104px}.hr h1{font-size:29vw;line-height:.94}.hd{display:block;margin-top:72px}.hd .ld{margin-top:16px;font-size:18px}
.pb{padding-top:72px}.fr{display:block}.gx{font-size:50px!important}.pb .bj{margin:48px 0 0 auto;max-width:17em}.so{padding-top:136px}.so .bj{margin-top:44px}
.cm{padding-top:144px}.ren{margin-top:40px}.ren li{display:block;padding:36px 0 28px}.ren .v{font-size:17.5vw}.ren div{padding:16px 0 0}
.ca{padding-top:136px}.dos{display:block;margin-top:72px}.dos li{padding:0}.dos li+li{margin-top:88px}.dos h3{min-height:0;margin-top:12px;font-size:30px}.dos li>p:last-child{margin-top:12px}
.dc{padding-top:152px}.dc .bj{margin-top:64px}.cf{display:block;margin-top:88px}.cf li+li{margin-top:28px}
.co{padding:128px 0 96px}.cog{display:block}.co h2{font-size:56px}.co .bj{margin-top:44px;font-size:18px}.aa{max-width:210px;margin:104px auto 0}}`;

const marca=(t,w,ref)=>t.replace(w,`<u ref="{{ ${ref} }}">${w}</u>`);
const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
<svg class="hilo" ref="{{ hilo }}" aria-hidden="true" viewBox="0 0 1440 6000" preserveAspectRatio="xMinYMin meet"><path ref="{{ linea }}" d="M0 0"></path></svg>
${navS(logo(C.negro,C.b))}
<section class="hr"><div class="ct"><h1 ref="{{ h1 }}"><span>Sigue</span><span>el <u ref="{{ w0 }}">hilo.</u></span></h1><div class="hd" ref="{{ hb }}"><p class="kz">${kicker}</p><div><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></div></div></section>
<section class="pb"><div class="ct fr"><h2 class="gx">${marca(problema.t,'cientos','w1')}</h2><p class="bj">${problema.p}</p></div></section>
<section class="so"><div class="ct fr"><h2 class="gx">${marca(solucion.t,'ordena.','w2')}</h2><p class="bj">${solucion.p}</p></div></section>
<section class="cm" id="como-trabajamos"><div class="ct"><h2>${etapasLead}</h2><ol class="ren">${etapas.map((e,i)=>`<li ref="{{ e${i} }}"><p class="v">${e.v}</p><div><h3>${e.s}</h3><p>${e.t}</p></div></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><h2>${marca(casos.t,'dos equipos.','w3')}</h2><p class="bj gs">${casos.p}</p><ul class="dos" ref="{{ dos }}">${casos.l.map((c,i)=>`<li id="${c.id}" ref="{{ c${i} }}"><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="dc"><div class="ct"><div class="fr"><h2 class="gx">${marca(decide.t,'abogado.','w4').replace('final, ','final,<br>')}</h2><p class="bj">${decide.p}</p></div><ul class="cf" ref="{{ cf }}">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct cog"><div><h2>${marca(contacto.t,'repite','w5')}</h2><p class="bj">${contacto.p}</p>${botones()}</div><div class="aa" ref="{{ aa }}">${A(C.b,'af','ref="{{ af }}"').replace('fill="#E0432B">','fill="#E0432B" stroke="#E0432B" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke">')}</div></div></section>
${pieS(logo(C.negro,C.b))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','hilo','linea','h1','hb','w0','w1','w2','w3','w4','w5','e0','e1','e2','dos','c0','c1','cf','aa','af'],'this.recorrer(q);')}
${util}
${metodos(GEO)}
${motor}
${recorrer}
recorrido() {
  const E = this.el, W = E.raiz.clientWidth, mov = W < 860, T = [], cj = (n) => this.caja(n);
  const base = (b) => b.y + b.h * (mov ? .875 : .868);
  const s1 = (...g) => T.push({ s: g, k: 'c' }), fg = (p) => T.push({ s: this.cr(p), k: 'f' });
  const h = cj(E.h1), m = h.x + (mov ? 6 : 12), cL = cj(E.cf).x, cR = cL + cj(E.cf).w, mg = cL, w0 = cj(E.w0), y0 = base(w0);
  // portada: entra por la derecha, da una vuelta amplia, pasa por detrás de la letra y vuelve para subrayar
  const px = (a, b) => [W * a, h.y + h.h * b];
  const ox = W * (mov ? .83 : .79), oy = h.y + h.h * (mov ? .2 : .27), ax = W * (mov ? .085 : .078), ay = h.h * (mov ? .1 : .155), vt = [];
  for (let i = 0; i <= 16; i++) { const a = -Math.PI / 2 - i / 16 * Math.PI * 2.04, X = Math.cos(a) * ax, Y = Math.sin(a) * ay; vt.push([ox + X * .97 - Y * .3 - i * W * .0016, oy + X * .16 + Y * .97 + i * .7]); }
  const gir = [m - Math.min(mg * .62, 70), h.y + h.h * .8], n0 = vt.length - 1, dv = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, v0a = dv(vt[0], vt[1]), v0b = dv(vt[n0 - 1], vt[n0]);
  T.push({ s: [this.lazo(px(1.02, mov ? -.05 : -.02), -.97, .12, vt[0], v0a[0], v0a[1], .4), ...this.cr(vt), this.lazo(vt[n0], v0b[0], v0b[1], [gir[0], gir[1]], 0, 1, .42, .3), this.lazo(gir, 0, 1, [m + 30, y0 + 1], 1, 0, .62, .55), this.lazo([m + 30, y0 + 1], 1, 0, [w0.x + w0.w, y0], 1, -.01, .3)], k: 'f' });
  let P = [w0.x + w0.w, y0];
  // papeles: baja y se enreda bajo «cientos», con varias pasadas
  const w1 = cj(E.w1), y1 = base(w1), a1 = mov ? 5 : 9;
  if (mov) { const xm = W - mg * .42, b = cj(E.hb), yb = b.y + b.h + 14; s1(this.lazo(P, 1, 0, [xm, P[1] + 44], 0, 1, .5, .5), this.cub([xm, P[1] + 44], [xm, yb]), this.lazo([xm, yb], 0, 1, [w1.x, y1 - a1 * .4], 1, .06, .62, .5)); }
  else s1(this.lazo(P, 1, -.04, [w1.x, y1 - a1 * .4], 1, .06, .62, .7));
  const r1 = w1.x + w1.w, l1 = w1.x;
  fg([[l1, y1 - a1 * .4], [l1 + w1.w * .5, y1 - a1 * .2], [r1 + 4, y1], [r1 - w1.w * .3, y1 + a1 * .7], [l1 + w1.w * .1, y1 + a1 * .55], [l1 - 6, y1 + a1 * 1.1], [l1 + w1.w * .45, y1 + a1 * 1.5], [r1 + 10, y1 + a1 * 1.2], [r1 + 2, y1 + a1 * 1.9], [l1 + w1.w * .55, y1 + a1 * 2.1], [l1 + w1.w * .16, y1 + a1 * 2.3], [l1 + w1.w * .1, y1 + a1 * 3], [l1 + w1.w * .5, y1 + a1 * 3], [r1, y1 + a1 * 2.7]]);
  P = [r1, y1 + a1 * 2.7];
  // solución: vuelve por la derecha y es una sola recta bajo «ordena»
  const w2 = cj(E.w2), y2 = base(w2), xd = W - mg * (mov ? .5 : .42), xi = mg * (mov ? .5 : .42), ym2 = P[1] + (y2 - P[1]) * .56;
  s1(this.lazo(P, 1, -.02, [xd, ym2], 0, 1, .72, .5), this.lazo([xd, ym2], 0, 1, [w2.x + w2.w, y2], -1, 0, .5, .6));
  // etapas: renglón a renglón, de ida y de vuelta
  const L = [cj(E.e0), cj(E.e1), cj(E.e2)], yy = L.map((b) => b.y + b.h), r = Math.min(mg - 8, (yy[1] - yy[0]) / 2, 86), re = mov ? 20 : 64;
  s1(...this.orto([[w2.x + w2.w, y2], [xi, y2], [xi, yy[0]], [cL + 40, yy[0]]], re));
  T.push({ s: this.orto([[cL + 40, yy[0]], [cR + r, yy[0]], [cR + r, yy[1]], [cL - r, yy[1]], [cL - r, yy[2]], [cR, yy[2]]], r), k: 'f' });
  // casos: subraya «dos equipos» de vuelta y baja a separarlos
  const w3 = cj(E.w3), y3 = base(w3), d = cj(E.dos), c0 = cj(E.c0), c1 = cj(E.c1);
  P = [cR, yy[2]];
  s1(this.lazo(P, 1, 0, [w3.x + w3.w, y3], -1, 0, .55, .55));
  s1(this.cub([w3.x + w3.w, y3], [w3.x, y3]));
  let Q;
  if (mov) { const ym = (c0.y + c0.h + c1.y) / 2, x = W - mg * .5; s1(...this.orto([[w3.x, y3], [mg * .5, y3], [mg * .5, ym], [x, ym]], 22)); Q = [x, ym]; }
  else { const x = d.x + d.w / 2; s1(this.lazo([w3.x, y3], -1, 0, [x, d.y], 0, 1, .55, .5)); s1(this.cub([x, d.y], [x, d.y + d.h])); Q = [x, d.y + d.h]; }
  // decide: una vuelta alrededor de «abogado»
  const w4 = cj(E.w4), cx = w4.x + w4.w / 2, cy = w4.y + w4.h * .56, rx = w4.w * .565, ry = w4.h * .47, vu = [], n = 28, a0 = Math.PI * (mov ? -.3 : -.66), gi = mov ? -1 : 1;
  for (let i = 0; i <= n; i++) { const a = a0 + gi * i / n * Math.PI * 2.24, z = 1 + .07 * (i / n - .4); vu.push([cx + Math.cos(a) * rx * z, cy + Math.sin(a - .05 * gi) * ry * z]); }
  const v0 = vu[0], v1 = vu[1], dl = Math.hypot(v1[0] - v0[0], v1[1] - v0[1]);
  if (mov) s1(this.lazo(Q, 1, 0, [xd, Q[1] + 60], 0, 1, .5, .6), this.cub([xd, Q[1] + 60], [xd, v0[1] - 110]), this.lazo([xd, v0[1] - 110], 0, 1, v0, (v1[0] - v0[0]) / dl, (v1[1] - v0[1]) / dl, .7, .5));
  else s1(this.lazo(Q, 0, 1, v0, (v1[0] - v0[0]) / dl, (v1[1] - v0[1]) / dl, .62, .4));
  T.push({ s: this.cr(vu), k: 'f' });
  // confianza: el hilo es la regla de las tres. Cierre: subraya «repite» y sube a dibujar la A
  const cf = cj(E.cf), yc = cf.y, e = vu[n], ep = vu[n - 1], el = Math.hypot(e[0] - ep[0], e[1] - ep[1]), sale = [(e[0] - ep[0]) / el, (e[1] - ep[1]) / el], w5 = cj(E.w5), y5 = base(w5), a = cj(E.aa), k = a.w / 660, ap = [a.x + 330 * k, a.y];
  if (mov) {
    s1(this.lazo(e, sale[0], sale[1], [xi, e[1] + 90], 0, 1, .7, .5), ...this.orto([[xi, e[1] + 90], [xi, yc], [xd, yc], [xd, y5], [xi, y5], [xi, ap[1] - 150]], re));
    s1(this.lazo([xi, ap[1] - 150], 0, 1, ap, 0, 1, .75, .75));
  } else {
    const yq = Math.min(yc - 90, e[1] + 190);
    s1(this.lazo(e, sale[0], sale[1], [xd, yq], 0, 1, .6, .5), ...this.orto([[xd, yq], [xd, yc], [xi, yc], [xi, y5], [w5.x + w5.w, y5]], re));
    s1(this.lazo([w5.x + w5.w, y5], 1, 0, ap, 0, 1, .62, .62));
  }
  T.push({ s: this.cr([[330, 0, 1], [660, 700, 1], [605, 700, 1], [330, 116.7, 1], [55, 700, 1], [0, 700, 1], [330, 0, 1]].map((p) => [a.x + p[0] * k, a.y + p[1] * k, 1])), k: 'f' });
  return T;
}
}`;
export default {css,html,js};
