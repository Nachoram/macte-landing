// 5 · Pluma. Familia Trazo. La misma línea, con mano: se carga al bajar y se afina al subir, como la letra inglesa de los escritos de antes.
// Portada: una rúbrica que se suelta y se calma. Papeles: escritura apurada que nadie alcanza a leer. Solución: un solo gesto limpio.
// Etapas: tres planas de caligrafía (ordena, repite igual, crece). Casos: el rosetón de un sello y muchos § iguales. Decide: la firma.
// Cierre: la A de la marca, en dos trazos. Toda la inclinación sale de la A: 25,2°.
import {C,logo,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,metodos,GEO,FIG,motor} from './trazo-base.mjs';

const css=cssB()+`
.tz{overflow-x:clip}.tn{position:relative;width:100%}.tn>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.tn path{fill:#111113}.tn path.ra{fill:none;stroke:#D9D5CA;stroke-width:1}.tn path.be{fill:#E0432B}
.g12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px}
.gx{font-size:clamp(44px,5.4vw,82px)!important;line-height:1!important;letter-spacing:-.042em!important}
.hr{padding:40px 0 0}.hr h1{font-size:clamp(56px,11.1vw,172px);line-height:.95;letter-spacing:-.06em;margin:16px 0 0 -.05em;white-space:nowrap}.hr .tn{height:380px;margin-top:8px}.hr .ab{margin-top:28px;align-items:end}.hr .ld{grid-column:8/13;font-size:20px;line-height:1.5;max-width:23em}.hr .ab .btn{grid-column:1/6;grid-row:1;justify-self:start}
.pb{padding:176px 0 0}.pb .gx,.so .gx{grid-column:1/8}.pb .bj,.so .bj{grid-column:9/13;align-self:end}.pb .tn{height:300px;margin-top:64px}
.so{padding:176px 0 0}.so .tn{height:330px;margin-top:48px}
.cm{padding:192px 0 0}.et{margin-top:72px}.et li{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:center}.et li+li{margin-top:72px}.et .qe{grid-column:1/5}.et .tn{grid-column:5/13;height:132px}.et .v{font-weight:300;font-size:52px;line-height:1;letter-spacing:-.04em}.et h3{margin-top:14px;font-size:19px;font-weight:600}.et .qe p:last-child{margin-top:4px;font-size:17px;line-height:1.5;color:#6B6A68;max-width:20em}
.ca{padding:208px 0 0}.ca .bj{margin-top:20px}.dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 72px;margin-top:56px}.dos .tn{height:360px}.dos .kz{margin-top:32px}.dos h3{margin-top:10px;font-size:26px;font-weight:600}.dos li>p:last-child{margin-top:8px;max-width:26em}
.dc{padding:208px 0 0}.dc .gx{grid-column:1/8}.dc .bj{grid-column:9/13;align-self:end}.dc .tn{height:420px;margin-top:32px}
.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:64px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;color:#6B6A68;max-width:20em}
.co{padding:216px 0 136px}.co .g12{align-items:center}.co .tx{grid-column:1/8}.co h2{font-size:clamp(52px,6.9vw,104px)!important;line-height:.97!important;letter-spacing:-.05em!important}.co .bj{margin-top:28px;font-size:20px;max-width:24em}.co .bts{margin-top:40px}.co .tn{grid-column:9/13;justify-self:end;max-width:372px;aspect-ratio:660/700}
@media(max-width:860px){
.g12{display:block}.gx{font-size:44px!important}.hr{padding:20px 0 0}.hr h1{font-size:18.6vw;white-space:normal}.hr .tn{height:210px;margin-top:20px}.hr .ab{margin-top:20px}.hr .ld{font-size:18px}.hr .ab .btn{margin-top:28px}
.pb,.so{padding-top:120px}.pb .bj,.so .bj{margin-top:20px}.pb .tn{height:210px;margin-top:40px}.so .tn{height:210px;margin-top:40px}
.cm{padding-top:128px}.et{margin-top:48px}.et li{display:block}.et li+li{margin-top:56px}.et .tn{height:104px;margin-top:24px}.et .v{font-size:44px}
.ca{padding-top:136px}.dos{display:block;margin-top:40px}.dos .tn{height:300px}.dos .kz{margin-top:24px}.dos li+li{margin-top:64px}
.dc{padding-top:136px}.dc .bj{margin-top:20px}.dc .tn{height:220px}.cf{display:block;margin-top:40px}.cf li+li{margin-top:28px}
.co{padding:136px 0 80px}.co h2{font-size:56px!important}.co .bj{font-size:18px}.co .tn{width:240px;margin:64px auto 0}}`;

const tn=(k,lbl='',c='',ra=0)=>`<div class="tn" ref="{{ b${k} }}" ${lbl?`role="img" aria-label="${lbl}"`:'aria-hidden="true"'}><svg ref="{{ s${k} }}" viewBox="0 0 1440 400" preserveAspectRatio="none">${ra?`<path class="ra" ref="{{ r${k} }}" d="M0 0"></path>`:''}<path ref="{{ p${k} }}"${c?` class="${c}"`:''} d="M0 0"></path></svg></div>`;
const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${navS(logo(C.negro,C.b))}
<section class="hr"><div class="ct"><p class="kz">${kicker}</p><h1>Con buena letra.</h1></div>${tn('H')}<div class="ct g12 ab"><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></section>
<section class="pb"><div class="ct g12"><h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p></div>${tn('P','Renglones de escritura apurada')}</section>
<section class="so"><div class="ct g12"><h2 class="gx">${solucion.t}</h2><p class="bj">${solucion.p}</p></div>${tn('S','Un solo trazo limpio')}</section>
<section class="cm" id="como-trabajamos"><div class="ct"><h2 class="gx">${etapasLead}</h2><ol class="et">${etapas.map((e,i)=>`<li><div class="qe"><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></div>${tn('E'+i,'','',1)}</li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><h2 class="gx">${casos.t}</h2><p class="bj gs">${casos.p}</p><ul class="dos">${casos.l.map((c,i)=>`<li id="${c.id}">${tn('C'+i,i?'Muchos signos de párrafo iguales':'El rosetón de un sello')}<p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="dc"><div class="ct g12"><h2 class="gx">${decide.t}</h2><p class="bj">${decide.p}</p></div>${tn('F','Una firma')}<div class="ct"><ul class="cf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct g12"><div class="tx"><h2>${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}</div>${tn('A','','be')}</div></section>
${pieS(logo(C.negro,C.b))}
</div>`;

const ks=['H','P','S','E0','E1','E2','C0','C1','F','A'];
const js=`class Component extends DCLogic {
${cab2(['raiz',...ks.flatMap(k=>['b'+k,'s'+k,'p'+k]),'rE0','rE1','rE2'],'this.pluma(q);')}
${util}
${metodos(GEO)}
${metodos({fir:FIG.fir})}
${motor}
// puntos seguidos a partir de curvas
puntos(S, n) { const P = []; S.forEach((g, k) => { for (let j = k ? 1 : 0; j <= n; j++) { const v = j / n, w = 1 - v; P.push([w * w * w * g[0] + 3 * w * w * v * g[2] + 3 * w * v * v * g[4] + v * v * v * g[6], w * w * w * g[1] + 3 * w * w * v * g[3] + 3 * w * v * v * g[5] + v * v * v * g[7]]); } }); return P; }
// óvalos de caligrafía: V = [{a: alto, b: medio ancho, d: avance, y: renglón}]. Suben por la derecha y bajan por la izquierda, inclinados como la A
ovalos(x, V, n) { const P = [], T = 330 / 700; let X = x; V.forEach((v, k) => { const y0 = k ? V[k - 1].y : v.y; for (let j = k ? 1 : 0; j <= n; j++) { const u = j / n, f = -Math.PI / 2 + u * Math.PI * 2, h = v.a * (1 + Math.sin(f)) / 2; P.push([X + v.d * u + v.b * Math.cos(f) + h * T, y0 + (v.y - y0) * this.sm(u) - h]); } X += v.d; }); return P; }
// la tinta: del recorrido sale una cinta que engorda al bajar y se afina al subir
tinta(P, w0, w1, fuerza) {
  const n = P.length, L = [0], W = [], N = []; for (let i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const T = L[n - 1] || 1;
  for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[0] - a[0]) / h, y = (b[1] - a[1]) / h; N.push([-y, x]); W.push(w0 + w1 * (fuerza ? fuerza(L[i] / T) : Math.pow(Math.max(0, y), 1.5))); }
  for (let r = 0; r < 3; r++) for (let i = 1; i < n - 1; i++) W[i] = (W[i - 1] + W[i] * 2 + W[i + 1]) / 4;
  return { P, N, W, L, T };
}
// dibuja varias cintas seguidas, hasta la fracción p del largo total
traza(el, C, p) {
  const tot = C.reduce((a, c) => a + c.T, 0); let q = p * tot, d = ''; const n = (v) => v.toFixed(1);
  for (const c of C) {
    if (q <= .5) break; const h = Math.min(q, c.T), I = [], D = [], pt = Math.min(22, c.T * .16);
    for (let i = 0; i < c.P.length; i++) { const l = c.L[i]; let x = c.P[i][0], y = c.P[i][1], fin = false; if (l > h) { const a = c.P[i - 1], r = (h - c.L[i - 1]) / ((l - c.L[i - 1]) || 1); x = a[0] + (x - a[0]) * r; y = a[1] + (y - a[1]) * r; fin = true; } const s = Math.min(l, h), w = c.W[i] / 2 * Math.sqrt(Math.min(1, .04 + s / pt, .04 + (h - s) / pt)); I.push(n(x + c.N[i][0] * w) + ' ' + n(y + c.N[i][1] * w)); D.push(n(x - c.N[i][0] * w) + ' ' + n(y - c.N[i][1] * w)); if (fin) break; }
    d += 'M' + I.join('L') + 'L' + D.reverse().join('L') + 'Z'; q -= c.T;
  }
  el.setAttribute('d', d || 'M0 0');
}
pluma(q) {
  const E = this.el, az = (i, j) => this.az(i, j), D = {}, X = {}, T = 330 / 700, rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)); this.seguir(q);
  const linea = (P, Q) => this.puntos([[P[0], P[1], P[0] + (Q[0] - P[0]) * .5, P[1], Q[0] - (Q[0] - P[0]) * .5, Q[1], Q[0], Q[1]]], 40);
  this.medir = () => {
    ['H','P','S','E0','E1','E2','C0','C1','F','A'].forEach((k) => { const b = E['b' + k]; D[k] = { w: b.clientWidth, h: b.clientHeight }; E['s' + k].setAttribute('viewBox', '0 0 ' + D[k].w + ' ' + D[k].h); });
    const mov = E.raiz.clientWidth <= 860; let d = D.H, y, V, P;
    // portada: la rúbrica entra suelta y se va calmando
    y = d.h * .93; V = [1, .74, .5, .31, .17].map((a) => ({ a: d.h * .9 * a, b: d.h * .33 * a, d: d.h * (.06 + .62 * a), y })); let x = d.w * (mov ? .1 : .15); P = linea([-30, y - d.h * .16], [x, y]).slice(0, -1).concat(this.ovalos(x, V, 72)); let u = P[P.length - 1]; X.H = [this.tinta(P.concat(linea(u, [d.w + 30, y - d.h * .1]).slice(1)), mov ? 1.1 : 1.6, mov ? 7 : 13)];
    // papeles: escritura apurada, en tres renglones, con palabras que no se alcanzan a leer
    d = D.P; X.P = rep(3, (r) => { const f = mov ? .62 : 1, b = d.h * (.28 + .33 * r); V = []; let l = -40 * f; const hasta = d.w * [1.03, .93, 1.03][r]; for (let i = 0; l < hasta; i++) { const g = az(i, 31 + r), pal = az(i, 41 + r) > .86, a = (g > .8 ? 70 + 34 * az(i, 51) : 18 + 30 * g) * f, v = { a: pal ? 3 : a, b: (pal ? 1 : a * (.16 + .26 * az(i, 61 + r))), d: (pal ? 40 : 13 + 17 * az(i, 71 + r)) * f, y: b + (az(i, 81 + r) - .5) * 15 * f }; V.push(v); l += v.d; } return this.tinta(this.ovalos(-40 * f, V, 28), .9, mov ? 2.2 : 3.4); });
    // solución: un gesto
    d = D.S; y = d.h * .95; x = d.w * (mov ? .34 : .44); P = linea([-30, y - d.h * .3], [x, y]).slice(0, -1).concat(this.ovalos(x, [{ a: d.h * .93, b: d.h * .36, d: d.h * .28, y }], 90)); u = P[P.length - 1]; X.S = [this.tinta(P.concat(linea(u, [d.w + 30, y - d.h * .42]).slice(1)), mov ? 1.3 : 1.9, mov ? 9 : 17)];
    // planas de caligrafía: el renglón y su ejercicio
    ['E0','E1','E2'].forEach((k) => { const e = D[k]; E['r' + k].setAttribute('d', [.02, .5, .98].map((v) => 'M0 ' + (e.h * v).toFixed(1) + 'H' + e.w).join('')); });
    d = D.E0; let b = d.h * .98, n = mov ? 13 : 24, m = (d.w - d.h * .5) / n; X.E0 = rep(n, (i) => { const s = this.sm(i / n * 1.55), a = d.h * (.48 + (1 - s) * (az(i, 5) - .3) * .5), t = T + (1 - s) * (az(i, 6) - .5) * .8, x0 = m * (i + .3) + (1 - s) * (az(i, 7) - .5) * m * .7, y0 = b - (1 - s) * (az(i, 8) - .2) * d.h * .2; return this.tinta(this.puntos([[x0 + a * t, y0 - a, x0 + a * t * .66, y0 - a * .66, x0 + a * t * .33, y0 - a * .33, x0, y0]], 16), 1, mov ? 2.8 : 3.8, () => 1); });
    d = D.E1; b = d.h * .98; n = mov ? 9 : 17; m = (d.w - d.h * .3) / n; X.E1 = [this.tinta(this.ovalos(0, rep(n, () => ({ a: d.h * .48, b: d.h * .13, d: m, y: b })), 44), 1.1, mov ? 3.4 : 4.6)];
    d = D.E2; b = d.h * .98; n = mov ? 7 : 12; m = (d.w - d.h * .56) / (n * (n + 5) / 2); X.E2 = [this.tinta(this.ovalos(0, rep(n, (i) => { const a = d.h * (.18 + .78 * i / (n - 1)); return { a, b: a * .27, d: m * (i + 3), y: b }; }), 52), 1.1, mov ? 4 : 5.6)];
    // títulos: el rosetón de un sello, de un solo trazo. Fraude: el mismo § muchas veces
    d = D.C0; const R = Math.min(d.w, d.h) * .5, cx = R + 4, cy = d.h / 2; X.C0 = [this.tinta(rep(1501, (i) => { const t = i / 1500 * Math.PI * 2 - Math.PI / 2; return [cx + R * (.66 * Math.cos(t) + .33 * Math.cos(t * 17)), cy + R * (.66 * Math.sin(t) + .33 * Math.sin(t * 17))]; }), .8, mov ? 1.8 : 2.3)];
    d = D.C1; const S = [[76, 34], [66, 13], [42, 7], [20, 26], [27, 53], [52, 74], [76, 95], [85, 121], [68, 141]], nx = mov ? 7 : 9, ny = 3, ce = d.w / nx, al = d.h / (ny + .12), k = Math.min(ce * .62 / 100, al * .84 / 220), sig = (gx, gy, gira) => this.puntos(this.cr(S.map((v) => [gx + (gira ? 100 - v[0] : v[0]) * k, gy + (gira ? 220 - v[1] : v[1]) * k])), 7); X.C1 = []; rep(nx * ny, (i) => { const gx = (i % nx) * ce, gy = Math.floor(i / nx) * al + al * .08; X.C1.push(this.tinta(sig(gx, gy, 0), 1, mov ? 2.2 : 3.2), this.tinta(sig(gx, gy, 1).reverse(), 1, mov ? 2.2 : 3.2)); });
    // la firma
    d = D.F; const e = Math.min(d.w * (mov ? .92 : .66) / 480, d.h * .96 / 200), fx = mov ? (d.w - 480 * e) / 2 : (d.w - 480 * e) * .5; X.F = [this.tinta(this.puntos(this.cr(this.fir().map((v) => [fx + v[0] * e, d.h * .02 + v[1] * e])), 26), mov ? 1.2 : 1.8, mov ? 6 : 12)];
  };
  this.medir();
  this.figura(E.bH, (p) => this.traza(E.pH, X.H, this.quieto ? 1 : 1 - Math.pow(1 - p, 2.2)), { intro: 3400, espera: 250 });
  [['P', .86, .52], ['S', .84, .5], ['E0', .9, .6], ['E1', .9, .6], ['E2', .9, .6], ['C0', .9, .52], ['C1', .9, .52], ['F', .82, .46]].forEach(([k, a, b]) => this.figura(E['b' + k], (p) => this.traza(E['p' + k], X[k], p), { a, b }));
  // la A: un trazo que sube y otro que baja. Es la forma exacta de la marca, descubierta en el orden de la mano
  this.figura(E.bA, (p) => {
    const k = D.A.w / 660, n = (x, y) => (x * k).toFixed(1) + ' ' + (y * k).toFixed(1), t = 116.7, L = (y) => 330 - 330 * y / 700, I = (y) => 330 - 275 * (y - t) / (700 - t), a = this.sm(p / .5) , b = this.sm((p - .42) / .56); let d = '';
    if (a > 0) { const y = 700 * (1 - a); d += 'M' + n(0, 700) + 'L' + n(L(y), y) + (y < t ? 'L' + n(330, y) + 'L' + n(330, t) : 'L' + n(I(y), y)) + 'L' + n(55, 700) + 'Z'; }
    if (b > 0) { const y = 700 * b; d += 'M' + n(329.4, 0) + 'L' + n(330, 0) + 'L' + n(660 - L(y), y) + (y < t ? 'L' + n(329.4, y) : 'L' + n(660 - I(y), y) + 'L' + n(330, t) + 'L' + n(329.4, t)) + 'Z'; }
    E.pA.setAttribute('d', d || 'M0 0');
  }, { a: .86, b: .66 });
  this.pide();
}
}`;
export default {css,html,js};
