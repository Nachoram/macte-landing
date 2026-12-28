// 5 · Eco. Familia Trazo, en noche. Una línea se dibuja una sola vez y el resto la repite: detrás de la bermellón vienen sus copias,
// una tras otra. Cuando dejas de bajar, las copias siguen y terminan solas: es la idea del trabajo que se repite, hecha movimiento.
// Portada: una cinta que se abre. Papeles: cada copia sale distinta. Solución: todas iguales. Ordena: la línea sola. Automatiza: la misma
// onda, repetida. Crece: la onda se abre. Casos: la silueta de una carpeta y de una hoja, repetidas, se vuelven volumen. Decide: las copias
// se detienen y la línea sigue sola. Cierre: la A.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,metodos,GEO,motor,extra,fondo,cssF} from './trazo-base.mjs';

const css=cssB({f:'#111113',t:'#F3F1EC',g:'#A5A3A0',a:'#FF6A4D',bh:'#E6E3DA'})+cssF+`
.tz{overflow-x:clip}.g12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px}
.gx{font-size:clamp(46px,5.7vw,86px)!important;line-height:.99!important;letter-spacing:-.044em!important}.bj{margin-top:28px}
.hr{padding:64px 0 0}.hr h1{font-size:clamp(72px,11.6vw,178px);line-height:.92;letter-spacing:-.058em;margin-left:-.045em}.hr h1 span{display:block}.hr .kz{margin-top:72px}.hr .ld{margin-top:16px;font-size:20px;line-height:1.5;max-width:22em}.hr .btn{margin-top:32px}
.ol{height:300px}.o2{height:352px}.o1{height:248px}
.pb .tx{grid-column:6/13;padding:40px 0}
.so .tx{grid-column:1/9;padding:56px 0}
.cm{padding-top:24px}.tira{height:356px;margin-top:8px}.et{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 40px}.et .v{font-weight:300;font-size:46px;line-height:1.05;letter-spacing:-.04em}.et h3{margin-top:12px;font-size:19px;font-weight:600}.et p:not(.v){margin-top:6px;font-size:17px;line-height:1.5;color:#A5A3A0;max-width:19em}
.o4{height:330px}.ca .bj{margin-top:20px}.fg{height:310px}.dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 72px}.dos .kz{margin-top:32px}.dos h3{margin-top:12px;font-size:30px;font-weight:300;line-height:1.12;letter-spacing:-.02em}.dos li>p:last-child{margin-top:14px;max-width:25em;font-size:18px;line-height:1.5}
.o5{height:360px}.dc .iz{grid-column:3/9}.dc .de{grid-column:9/13;padding-top:14px}.dc .de .bj{margin-top:0}
.cf{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;margin-top:104px}.cf li:nth-child(1){grid-column:3/6}.cf li:nth-child(2){grid-column:6/9}.cf li:nth-child(3){grid-column:9/12}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;color:#A5A3A0}
.co{padding:248px 0 128px}.co .g12{align-items:end}.co .tx{grid-column:1/9}.co h2{font-size:clamp(52px,7.4vw,112px)!important;line-height:.96!important;letter-spacing:-.05em!important}.co .bj{font-size:20px;max-width:24em}.co .bts{margin-top:40px}
.aa{grid-column:9/13;justify-self:end;position:relative;width:100%;max-width:350px;aspect-ratio:660/700}.af{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.2s cubic-bezier(.2,.7,.2,1)}.af.on{opacity:1}
@media(max-width:860px){
.g12{display:block}.gx{font-size:42px!important;line-height:1.02!important}.hr{padding:36px 0 0}.hr h1{font-size:16.4vw;line-height:.95}.hr .kz{margin-top:40px}.hr .ld{font-size:18px}
.ol,.o2,.o4{height:216px}.o1{height:256px}.pb .tx,.so .tx{padding:28px 0 32px}.bj{margin-top:20px}
.cm{padding-top:0}.tira{height:0;margin:0}.et{display:block}.et li{padding-top:188px}.et li+li{margin-top:32px}.et .v{font-size:42px}
.fg{height:0}.dos{display:block}.dos li{padding-top:236px}.dos li+li{margin-top:24px}.dos .kz{margin-top:0}.dos h3{font-size:27px}
.o5{height:248px}.dc .de{padding-top:0}.dc .de .bj{margin-top:20px}.cf{display:block;margin-top:56px}.cf li+li{margin-top:28px}
.co{padding:152px 0 72px}.co h2{font-size:50px!important}.co .bj{font-size:18px}.aa{width:240px;margin:144px auto 0}}`;

const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${fondo(9)}
${navS(logo(C.hueso,C.bc))}
<section class="hr" ref="{{ hr }}"><div class="ct"><h1><span>Que se repita</span><span>solo.</span></h1><p class="kz">${kicker}</p><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></section>
<div class="ol o1" ref="{{ o1 }}" aria-hidden="true"></div>
<section class="pb"><div class="ct g12" ref="{{ pb }}"><div class="tx"><h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p></div></div></section>
<div class="ol o2" ref="{{ o2 }}" aria-hidden="true"></div>
<section class="so"><div class="ct g12" ref="{{ so }}"><div class="tx"><h2 class="gx">${solucion.t}</h2><p class="bj">${solucion.p}</p></div></div></section>
<div class="ol" ref="{{ o3 }}" aria-hidden="true"></div>
<section class="cm" id="como-trabajamos"><div class="ct"><h2 class="gx" ref="{{ ch }}">${etapasLead}</h2><div class="tira" ref="{{ on }}" aria-hidden="true"></div><ol class="et" ref="{{ et }}">${etapas.map((e,i)=>`<li ref="{{ e${i} }}"><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></div></section>
<div class="ol o4" ref="{{ o4 }}" aria-hidden="true"></div>
<section class="ca" id="casos"><div class="ct"><div ref="{{ ah }}"><h2 class="gx">${casos.t}</h2><p class="bj gs">${casos.p}</p></div><div class="fg" ref="{{ fg }}" aria-hidden="true"></div><ul class="dos">${casos.l.map((c,i)=>`<li id="${c.id}" ref="{{ c${i} }}"><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<div class="ol o5" ref="{{ o5 }}" aria-hidden="true"></div>
<section class="dc"><div class="ct" ref="{{ dc }}"><div class="g12"><div class="iz"><h2 class="gx">${decide.t}</h2></div><div class="de"><p class="bj">${decide.p}</p></div></div><ul class="cf" ref="{{ cf }}">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct g12"><div class="tx" ref="{{ tx }}"><h2>${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}</div><div class="aa" ref="{{ aa }}" aria-hidden="true">${A(C.bc,'af','ref="{{ af }}"').replace('fill="#FF6A4D">','fill="#FF6A4D" stroke="#FF6A4D" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke">')}</div></div></section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','fo','hr','o1','pb','o2','so','o3','ch','on','et','e0','e1','e2','o4','ah','fg','c0','c1','o5','dc','cf','tx','aa','af'],'this.eco(q);')}
${util}
${metodos(GEO)}
${motor}
${extra}
lazo(P, dx, dy, Q, ex, ey, k1, k2) { const h = Math.hypot(Q[0] - P[0], Q[1] - P[1]), a = h * (k1 || .5), b = h * (k2 || k1 || .5); return [P[0], P[1], P[0] + dx * a, P[1] + dy * a, Q[0] - ex * b, Q[1] - ey * b, Q[0], Q[1]]; }
// el recorrido: cada tramo lleva a dónde llegan las copias (D: cuánto se separa la última), cuánto se desordenan (j) y cuánto respiran (v)
trama() {
  const E = this.el, W = E.raiz.clientWidth, mov = W <= 860, b = (n) => this.caja(E[n]), T = [], ct = b('dc'), mg = ct.x, cR = ct.x + ct.w, rl = mov ? -34 : mg * .5, rd = W - rl, mid = (n, k) => { const c = b(n); return c.y + c.h * (k === undefined ? .5 : k); };
  const va = (s, D, j, v, o) => T.push(Object.assign({ s, D, j: j || 0, v: v === undefined ? 1 : v }, o || {}));
  const aire = (c, an) => rd - c.x - Math.min(an, c.w) - 14, hr = b('hr'), o1 = b('o1'), e = [b('e0'), b('e1'), b('e2')], z = mov ? .5 : 1;
  const S0 = mov ? [W + 16, o1.y + 74] : [W + 24, hr.y + hr.h * .56], M1 = [W * (mov ? .46 : .4), mid('o1', mov ? .62 : .4)], T1 = [rl, mid('pb', .5)];
  this.D0 = mov ? [6, -128] : [30, -350];
  va([this.lazo(S0, -1, mov ? .1 : .22, M1, -1, .2, .46, .42)], mov ? [26, 74] : [30, 92], 0, 1, { intro: 1 }); va([this.lazo(M1, -1, .2, T1, 0, 1, .58, .52)], mov ? [-20, 0] : [118, -6]);
  // papeles: cada copia sale distinta. Solución: todas a la misma distancia
  const M2 = [W * .5, mid('o2')], T2 = [rd, mid('so', .42)], M3 = [W * .5, mid('o3', .46)], T3 = [rl, mov ? e[0].y + 60 : mid('ch', .6)];
  va([this.lazo(T1, 0, 1, M2, 1, .1, .5, .44)], [26 * z, -60 * z], mov ? .62 : 1.35); va([this.lazo(M2, 1, .1, T2, 0, 1, .5, .5)], mov ? [20, 0] : [-150, 0], 0, .4);
  va([this.lazo(T2, 0, 1, M3, -1, .14, .52, .46)], [0, -132 * z], 0, .8); va([this.lazo(M3, -1, .14, T3, 0, 1, .5, .5)], [0, 0], 0, .5);
  // etapas: una onda que primero va sola, después se repite igual y al final se abre
  const on = b('on'), yb = on.y + on.h - 92, onda = (x0, x1, y, am, wl, n0) => { const L = [], n = Math.ceil((x1 - x0) / 10); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, f = n0 ? this.sm((x - n0[0]) / n0[1]) : 1, u = (x - x0) / wl * Math.PI * 2; L.push([x, y - am * f * (1 - Math.cos(u)) / 2 * (n0 && n0[2] ? .72 + .5 * this.az(Math.floor(u / Math.PI / 2 + .001), 3) : 1)]); } return this.cr(L); };
  if (!mov) {
    const wl = (e[1].x - e[0].x) / 2, am = 66, x0 = e[0].x, x1 = e[1].x - wl * .5, x2 = e[2].x - wl * .5;
    va(this.orto([T3, [rl, yb], [x0, yb]], 60), [0, 0], 0, 0);
    va(onda(x0, x1, yb, am, wl), [0, 0], 0, 0, { f: 1 }); va(onda(x1, x2, yb, -am, wl).map((g) => g.map((v, i) => i % 2 ? v - am : v)), [0, -112], 0, 0, { f: 1, r: .16 }); va(onda(x2, x2 + wl * 1.5, yb, -am, wl).map((g) => g.map((v, i) => i % 2 ? v - am : v)), [34, b('ch').h < 90 ? -176 : -262], 0, .4, { f: 1 });
    const P = [x2 + wl * 1.5, yb], T4 = [rd, mid('et', .8)]; va([this.lazo(P, 1, 0, T4, 0, 1, .62, .5)], [-Math.max(34, Math.min(96, aire(e[2], 323))), -8]);
    const M4 = [W * .5, mid('o4', .52)], T5 = [rl, mid('ah', .5)]; va([this.lazo(T4, 0, 1, M4, -1, .14, .54, .46)], [0, -118], 0, 1); va([this.lazo(M4, -1, .14, T5, 0, 1, .5, .5)], [0, 0], 0, .5);
  } else {
    // en celular la línea entra y sale por los costados; las vueltas quedan fuera de la pantalla
    let P = T3; e.forEach((c, i) => {
      const y = c.y + 148, wl = W / 4.5, Q = [rl, y]; if (i) va([this.cub(P, Q)], [0, i === 2 ? -62 : 0], 0, 0, { corta: 1 }); else va([this.cub(P, Q)], [0, 0], 0, 0);
      va(onda(rl, rd, y, 34, wl), i === 0 ? [0, 0] : i === 1 ? [0, -78] : [14, -128], 0, 0, { f: 1, r: i === 1 ? .16 : 0 }); P = [rd, y];
    });
    const V = [rd, mid('o4', .3)], M4 = [W * .5, mid('o4')], T5 = [rl, mid('ah')]; va([this.cub(P, V)], [0, -60]); va([this.lazo(V, -.3, 1, M4, -1, .14, .5, .46)], [0, -72], 0, 1); va([this.lazo(M4, -1, .14, T5, 0, 1, .5, .5)], [0, 0], 0, .5);
  }
  // casos: la silueta se repite y se vuelve volumen
  const c = [b('c0'), b('c1')], fg = b('fg'), yf = mov ? [c[0].y + 200, c[1].y + 200] : [fg.y + fg.h - 20, fg.y + fg.h - 20], k = mov ? .74 : 1, hx = mov ? mg : 0;
  const carp = [[0, 0], [0, -150], [74, -150], [92, -128], [216, -128], [216, 0], [0, 0], [216, 0]], hoja = [[0, 0], [0, -166], [92, -166], [124, -134], [92, -134], [92, -166], [124, -134], [124, 0], [0, 0], [124, 0]], pol = (L) => L.slice(1).map((p, i) => this.cub(L[i], p));
  const fig = (x, y, F) => F.map((p) => [x + p[0] * k, y + p[1] * k]), hasta = (P, Q) => this.cub(P, Q);
  const x0 = (mov ? c[0].x : c[0].x + 6), x1 = (mov ? c[1].x : c[1].x + 6), Fa = fig(x0, yf[0], carp), Fb = fig(x1, yf[1], hoja), T5b = [rl, mov ? yf[0] - 60 : fg.y + 20];
  va([this.cub(T[T.length - 1].s.slice(-1)[0].slice(6), T5b)], [0, 0], 0, 0);
  va(this.orto([T5b, [rl, yf[0]], Fa[0]], mov ? 18 : 60), [0, 0], 0, 0); va(pol(Fa), [132 * k, -84 * k], 0, 0, { f: 1, r: .0001, falta: 1 });
  if (mov) { const P = Fa[Fa.length - 1], V = [rd, yf[0]], Q = [rl, yf[1]]; va([hasta(P, V)], [0, 0], 0, 0, { r: .0001 }); va([hasta(V, Q)], [0, 0], 0, 0, { corta: 1 }); va([hasta(Q, Fb[0])], [0, 0], 0, 0); } else va([hasta(Fa[Fa.length - 1], Fb[0])], [0, 0], 0, 0, { r: .0001 });
  va(pol(Fb), [(mov ? 200 : 300) * 1, -76 * k], 0, 0, { f: 1, r: .0001 });
  // decide: las copias se detienen; sigue una sola
  const P6 = Fb[Fb.length - 1], T6 = [rd, mid('c1', mov ? .97 : .7)], M5 = [W * (mov ? .5 : .56), mid('o5', .46)], ya = b('dc').y, cf = b('cf'), tx = b('tx'), a = b('aa'), ka = a.w / 660, ax = a.x + 330 * ka;
  if (mov) { va([hasta(P6, [rd, yf[1]])], [0, 0], 0, 0, { r: .0001 }); va([this.cub([rd, yf[1]], T6)], [0, -40], 0, 0); } else { const P7 = [P6[0] + 4, P6[1]]; va([hasta(P6, P7)], [0, 0], 0, 0, { r: .0001 }); va(this.orto([P7, [rd, yf[1]], T6], 60), [-Math.max(34, Math.min(104, aire(c[1], 450))), 0], 0, 0); }
  va([this.lazo(T6, 0, 1, M5, -1, .1, .52, .44)], [0, -128 * z], 0, .9, { alto: 1 });
  if (mov) { const yr = tx.y - 76, x2 = 11; va([this.lazo(M5, -1, .1, [x2, ya + 20], 0, 1, .5, .5), this.cub([x2, ya + 20], [x2, a.y - 130]), this.lazo([x2, a.y - 130], 0, 1, [ax, a.y], 0, 1, .66, .62)], [0, 0], 0, 0); }
  else { const y2 = cf.y + cf.h + 104, xm = ax - 330; va([this.lazo(M5, -1, .1, [rl, ya + 60], 0, 1, .5, .5)], [0, 0], 0, 0); va(this.orto([[rl, ya + 60], [rl, y2], [xm, y2]], 72), [0, 0], 0, 0); va([this.lazo([xm, y2], 1, 0, [ax, a.y], 0, 1, .62, .34)], [0, 0], 0, 0); }
  va(this.cr([[330, 0, 1], [660, 700, 1], [605, 700, 1], [330, 116.7, 1], [55, 700, 1], [0, 700, 1], [330, 0, 1]].map((p) => [a.x + p[0] * ka, a.y + p[1] * ka, 1])), [0, 0], 0, 0, { f: 1 });
  return T;
}
eco(q) {
  const E = this.el, R = E.raiz, INTRO = 2600, t0 = performance.now(); this.seguir(q);
  let K = 24, n = 0, X, Y, U, V, J, B, S, FA, CO, Z = [], tot = 0, alto = 0, c = [], corr = {}, ut = -1;
  this.medir = () => {
    const mov = R.clientWidth <= 860; K = mov ? 16 : 24; const T = this.trama(), x = [], y = [], u = [], v = [], j = [], b = [], s = [], fa = [], co = []; let D = this.D0, jp = 0, vp = 1, o = 0, yb = -1; Z = [];
    T.forEach((t, it) => {
      const m = this.largo(t.s), paso = t.f && !t.r ? 7 : 9; let l = 0, px = t.s[0][0], py = t.s[0][1]; const i0 = x.length;
      const pon = (qx, qy) => { l += Math.hypot(qx - px, qy - py); px = qx; py = qy; const f = l / (m.L || 1), w = t.r ? this.sm(f / t.r) : this.sm(f), wj = this.sm(f); x.push(qx); y.push(qy); u.push(D[0] + (t.D[0] - D[0]) * w); v.push(D[1] + (t.D[1] - D[1]) * w); j.push(jp + (t.j - jp) * wj); b.push(vp + (t.v - vp) * wj); s.push(o + l); fa.push(t.falta ? 1 : 0); co.push(t.corta ? 1 : 0); };
      if (!it) pon(px, py); else if (t.r === .0001) { x.push(px); y.push(py); u.push(t.D[0]); v.push(t.D[1]); j.push(0); b.push(0); s.push(o); fa.push(t.falta ? 1 : 0); co.push(0); }
      t.s.forEach((g) => { const L = Math.hypot(g[6] - g[0], g[7] - g[1]), nn = Math.max(1, Math.ceil(L * 1.1 / paso)); for (let i = 1; i <= nn; i++) { const h = i / nn, w = 1 - h; pon(w * w * w * g[0] + 3 * w * w * h * g[2] + 3 * w * h * h * g[4] + h * h * h * g[6], w * w * w * g[1] + 3 * w * w * h * g[3] + 3 * w * h * h * g[5] + h * h * h * g[7]); } });
      const z = { o, L: l }; o += l; if (!it) z.a = z.b = -1; else { z.a = Math.max(yb, Math.min(m.y0, m.y1)); z.b = Math.max(z.a + (t.f ? Math.min(l * .3, 210) : 1), m.y1); } yb = z.b; Z.push(z); if (t.alto) alto = o; D = t.D; jp = t.j; vp = t.v;
    });
    n = x.length; [X, Y, U, V, J, B, S] = [x, y, u, v, j, b, s].map((l) => Float32Array.from(l)); FA = fa; CO = co; tot = o; corr = {}; if (this.quieto) { c = Array(K + 1).fill(tot); E.af.classList.add('on'); } else if (c.length !== K + 1) c = Array(K + 1).fill(0); if (this.tejer) this.tejer();
  };
  // el avance: la primera sigue la lectura; cada copia persigue a la anterior
  const meta = () => {
    const rr = R.getBoundingClientRect(), pen = -rr.top + window.innerHeight * .76; let h = 0;
    for (const z of Z) { if (pen >= z.b) { h = z.o + z.L; continue; } if (pen > z.a) h = z.o + z.L * (pen - z.a) / (z.b - z.a); break; }
    if (rr.bottom <= window.innerHeight + 4) h = tot; const ti = performance.now() - t0; return ti < INTRO ? Math.min(h, Z[0].L * this.sm(ti / INTRO)) : h;
  };
  const avanza = (t) => { if (this.quieto || t === ut) return; const d = Math.min(3, Math.max(.4, (t - ut) * 60)); ut = t; const h = meta(); c[0] += (h - c[0]) * (1 - Math.pow(.88, d)); if (Math.abs(h - c[0]) < .4) c[0] = h; for (let k = 1; k <= K; k++) c[k] += (c[k - 1] - c[k]) * (1 - Math.pow(.78, d)); E.af.classList.toggle('on', c[0] >= tot - 2); };
  const tramos = (y0, y1) => { const id = y0 | 0; if (corr[id]) return corr[id]; const L = []; let a = -1; for (let i = 0; i < n; i++) { const p = 16 + 110 * J[i], d = V[i], dentro = Math.max(Y[i], Y[i] + d) + p >= y0 && Math.min(Y[i], Y[i] + d) - p <= y1; if (dentro && a < 0) a = Math.max(0, i - 1); if (!dentro && a >= 0) { L.push([a, i]); a = -1; } } if (a >= 0) L.push([a, n - 1]); return (corr[id] = L); };
  this.mosaico(E.fo, (x, W, y0, y1, t) => {
    if (!n) return true; avanza(t); const L = tramos(y0, y1); x.lineJoin = x.lineCap = 'round';
    for (let k = K; k >= 0; k--) {
      const f = k / K, lim = k ? Math.min(c[k], alto) : c[0], rojo = !k; x.beginPath(); let fin = null, rj = null;
      for (const [a, b] of L) {
        if (S[a] >= lim) break; let sub = false;
        for (let i = a; i <= b; i++) {
          let px = X[i], py = Y[i];
          if (k) { px += U[i] * f; py += V[i] * f; if (J[i] > .002) { const s = S[i]; px += J[i] * 74 * this.ru(s * .0052 + k * 7.3, k * 1.7) ; py += J[i] * 104 * this.ru(s * .0064 + k * 3.1, k * 2.9 + 40); } if (B[i] > .01) { const r = B[i] * f * 7 * Math.sin(S[i] * .0052 - t * .7 + f * 2.2); py += r; px += r * .4; } }
          if (S[i] > lim) { const h = i ? (lim - S[i - 1]) / (S[i] - S[i - 1] || 1) : 1; if (sub && !CO[i]) x.lineTo(ux + (px - ux) * h, uy + (py - uy) * h); fin = [ux + (px - ux) * h, uy + (py - uy) * h]; break; }
          if (sub && !CO[i]) x.lineTo(px, py); else { x.moveTo(px, py); sub = true; } var ux = px, uy = py;
          if (k === 10 && FA[i]) (rj = rj || []).push([px, py]);
        }
        if (fin) break;
      }
      x.strokeStyle = rojo ? '#FF6A4D' : 'rgba(243,241,236,' + (.2 + .46 * Math.pow(1 - f, 1.2)).toFixed(3) + ')'; x.lineWidth = rojo ? 2.2 : 1; x.stroke();
      if (rj && rj.length > 1) { x.beginPath(); rj.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.strokeStyle = '#FF6A4D'; x.lineWidth = 1.8; x.stroke(); }
      if (k && fin && lim >= alto - .5) { x.beginPath(); x.arc(fin[0], fin[1], 2.1, 0, 7); x.fillStyle = 'rgba(243,241,236,' + (.45 + .5 * (1 - f)).toFixed(3) + ')'; x.fill(); }
    }
    return true;
  });
  const lt = () => { this.medir(); this.rehacer(); }; if (document.fonts && document.fonts.addEventListener) { document.fonts.addEventListener('loadingdone', lt); this.stop.push(() => document.fonts.removeEventListener('loadingdone', lt)); }
  this.medir(); if (!this.quieto) { window.addEventListener('scroll', this.toca, { passive: true }); this.stop.push(() => window.removeEventListener('scroll', this.toca)); }
}
}`;
export default {css,html,js};
