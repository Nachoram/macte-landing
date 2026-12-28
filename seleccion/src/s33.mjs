// 4 · A la par. Familia Trazo. Dos líneas recorren juntas toda la página: la negra es tu equipo; la bermellón, el sistema.
// Portada: llegan de lados distintos, se dan una vuelta y bajan juntas. Papeles: la negra se enreda sola, la bermellón espera al lado.
// Solución: la negra vibra en torno a la bermellón hasta calmarse. Ordena: la bermellón copia el camino de la negra. Automatiza: da las
// vueltas y la negra sigue derecho. Crece: sube la bermellón (los casos) y la negra queda igual (las horas). Casos: la bermellón pone la hoja
// que falta, y repite la primera. Decide: la bermellón escribe el borrador, la negra firma. Cierre: cada una traza un lado de la A.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,metodos,GEO,FIG,motor} from './trazo-base.mjs';

const css=cssB()+`
.tz>.duo{position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none;overflow:hidden}
.duo path{fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.duo .ln{stroke:#111113}.duo .lr{stroke:#E0432B}
.g12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px}
.gx{font-size:clamp(44px,5.3vw,80px)!important;line-height:1!important;letter-spacing:-.042em!important}
.hr{padding:48px 0 0}.hr h1{font-size:clamp(72px,11.2vw,172px);line-height:.92;letter-spacing:-.058em;margin-left:-.045em}.hr h1 span{display:block}
.hf{margin-top:48px}.hf .tx{grid-column:1/6;padding-top:112px}.hf .ld{font-size:20px;line-height:1.5;margin-top:16px;max-width:22em}.hf .btn{margin-top:32px}.an{grid-column:7/13;height:372px}
.pb{padding:192px 0 0}.pb .tx{grid-column:1/7;padding-top:24px}.bj{margin-top:28px}.gar{grid-column:8/13;height:352px}
.tira{height:200px}
.so{padding:40px 0 0}.so .gx{grid-column:1/8}.so .bj{grid-column:9/13;margin-top:12px}
.cm{padding:208px 0 0}.cm .gx{max-width:9.5em}
.tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 40px;margin-top:40px}.tr .bx{height:256px}.tr .v{margin-top:24px;font-weight:300;font-size:46px;line-height:1.05;letter-spacing:-.04em}.tr h3{margin-top:12px;font-size:19px;font-weight:600}.tr p:not(.v){margin-top:6px;font-size:17px;line-height:1.5;color:#6B6A68;max-width:19em}
.ca{padding:240px 0 0}.ca .bj{margin-top:20px}
.do{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 72px;margin-top:56px}.do .bx{height:150px}.do .kz{margin-top:32px}.do h3{margin-top:12px;font-size:30px;font-weight:300;line-height:1.12;letter-spacing:-.02em}.do li>p:last-child{margin-top:14px;max-width:25em;font-size:18px;line-height:1.5}
.dc{padding:312px 0 0}.dc .bo{grid-column:1/7;height:380px}.dc .tx{grid-column:8/13}
.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:136px;padding-top:32px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;color:#6B6A68;max-width:20em}
.co{padding:232px 0 136px}.co .g12{align-items:end}.co h2{grid-column:1/6;font-size:clamp(48px,5.6vw,84px)!important;line-height:.98!important;letter-spacing:-.046em!important}.co .fi{grid-column:9/13}.co .bj{margin-top:0;font-size:19px}.co .bts{margin-top:32px}
.aa{grid-column:6/9;justify-self:center;position:relative;width:100%;max-width:290px;aspect-ratio:660/700}.af{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.2s cubic-bezier(.2,.7,.2,1)}.af.on{opacity:1}
@media(max-width:860px){
.g12{display:block}.gx{font-size:42px!important;line-height:1.02!important}.hr{padding:36px 0 0}.hr h1{font-size:17.6vw;line-height:.95}.hf{margin-top:32px}.hf .tx{padding-top:0}.hf .ld{font-size:18px}.an{height:236px;margin-top:56px}
.pb{padding-top:128px}.pb .tx{padding-top:0}.bj{margin-top:20px}.gar{height:236px;margin-top:40px}.tira{height:136px}.so{padding-top:24px}.so .bj{margin-top:20px}
.cm{padding-top:128px}.tr{display:block;margin-top:24px}.tr .bx{height:188px}.tr li+li{margin-top:96px}.tr .v{margin-top:20px;font-size:42px}
.ca{padding-top:152px}.do{display:block;margin-top:24px}.do .bx{height:128px}.do li+li{margin-top:88px}.do .kz{margin-top:24px}.do h3{font-size:27px}
.dc{padding-top:152px}.dc .bo{height:300px;margin-top:0}.dc .g12{display:flex;flex-direction:column-reverse;gap:48px}.cf{display:block;margin-top:80px}.cf li+li{margin-top:28px}
.co{padding:120px 0 88px}.co .g12{display:flex;flex-direction:column;align-items:stretch}.co h2{font-size:50px!important}.co .fi{margin-top:28px}.co .bj{font-size:18px}.aa{order:3;width:220px;margin:152px auto 0}}`;

const li=(e,i)=>`<li><div class="bx" ref="{{ e${i} }}" aria-hidden="true"></div><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`;
const lc=(c,i)=>`<li id="${c.id}"><div class="bx" ref="{{ c${i} }}" aria-hidden="true"></div><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`;
const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
<svg class="duo" ref="{{ duo }}" aria-hidden="true" viewBox="0 0 1440 6000" preserveAspectRatio="xMinYMin meet"><path class="ln" ref="{{ ln }}" d="M0 0"></path><path class="lr" ref="{{ lr }}" d="M0 0"></path></svg>
${navS(logo(C.negro,C.b))}
<section class="hr"><div class="ct"><h1><span>A la par</span><span>de tu equipo.</span></h1><div class="g12 hf"><div class="tx"><p class="kz">${kicker}</p><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div><div class="an" ref="{{ an }}" aria-hidden="true"></div></div></div></section>
<section class="pb"><div class="ct g12"><div class="tx"><h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p></div><div class="gar" ref="{{ gar }}" aria-hidden="true"></div></div></section>
<div class="tira" ref="{{ on }}" aria-hidden="true"></div>
<section class="so"><div class="ct g12"><h2 class="gx">${solucion.t}</h2><p class="bj">${solucion.p}</p></div></section>
<section class="cm" id="como-trabajamos"><div class="ct"><h2 class="gx">${etapasLead}</h2><ol class="tr" ref="{{ tr }}">${etapas.map(li).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><div ref="{{ ch }}"><h2 class="gx">${casos.t}</h2><p class="bj gs">${casos.p}</p></div><ul class="do" ref="{{ dos }}">${casos.l.map(lc).join('')}</ul></div></section>
<section class="dc"><div class="ct"><div class="g12" ref="{{ dg }}"><div class="bo" ref="{{ bo }}" role="img" aria-label="El sistema escribe el borrador y el abogado lo firma"></div><div class="tx"><h2 class="gx">${decide.t}</h2><p class="bj">${decide.p}</p></div></div><ul class="cf" ref="{{ cf }}">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct g12"><h2>${contacto.t}</h2><div class="aa" ref="{{ aa }}" aria-hidden="true">${A(C.b,'af','ref="{{ af }}"').replace('fill="#E0432B">','fill="#E0432B" stroke="#E0432B" stroke-width="3.4" stroke-linejoin="round" vector-effect="non-scaling-stroke">')}</div><div class="fi"><p class="bj">${contacto.p}</p>${botones()}</div></div></section>
${pieS(logo(C.negro,C.b))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','duo','ln','lr','an','gar','on','tr','e0','e1','e2','ch','dos','c0','c1','dg','bo','cf','aa','af'],'this.dueto(q);')}
${util}
${metodos(GEO)}
${metodos({fir:FIG.fir})}
${motor}
lazo(P, dx, dy, Q, ex, ey, k1, k2) { const h = Math.hypot(Q[0] - P[0], Q[1] - P[1]), a = h * (k1 || .5), b = h * (k2 || k1 || .5); return [P[0], P[1], P[0] + dx * a, P[1] + dy * a, Q[0] - ex * b, Q[1] - ey * b, Q[0], Q[1]]; }
// la paralela de una serie de curvas, a distancia o hacia la izquierda de la marcha
para(s, o) {
  const L = [];
  for (const g of s) {
    const rec = Math.abs((g[2] - g[0]) * (g[7] - g[1]) - (g[3] - g[1]) * (g[6] - g[0])) + Math.abs((g[4] - g[0]) * (g[7] - g[1]) - (g[5] - g[1]) * (g[6] - g[0])) < .5, n = rec ? 1 : 5;
    const pt = (t) => { const u = 1 - t, f = (i) => u * u * u * g[i] + 3 * u * u * t * g[2 + i] + 3 * u * t * t * g[4 + i] + t * t * t * g[6 + i], d = (i) => 3 * (u * u * (g[2 + i] - g[i]) + 2 * u * t * (g[4 + i] - g[2 + i]) + t * t * (g[6 + i] - g[4 + i])), x = d(0), y = d(1), l = Math.hypot(x, y) || 1; return { x: f(0), y: f(1), dx: x, dy: y, nx: y / l, ny: -x / l }; };
    for (let j = 0; j < n; j++) {
      const a = pt(j / n), b = pt((j + 1) / n), A = [a.x + a.nx * o, a.y + a.ny * o], B = [b.x + b.nx * o, b.y + b.ny * o], e = Math.hypot(B[0] - A[0], B[1] - A[1]) / (Math.hypot(b.x - a.x, b.y - a.y) || 1) / 3 / n;
      L.push([A[0], A[1], A[0] + a.dx * e, A[1] + a.dy * e, B[0] - b.dx * e, B[1] - b.dy * e, B[0], B[1]]);
    }
  }
  return L;
}
// puntos a la misma distancia y sin quiebres: r vueltas de promedio, con las puntas fijas
pareja(P, d, r) {
  const Q = [P[0]]; let a = P[0], i = 1, f = 0; while (i < P.length) { const b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (f + l < d) { f += l; a = b; i++; } else { const u = (d - f) / l; a = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; Q.push(a); f = 0; } }
  if (f > d * .4) Q.push(P[P.length - 1]); else Q[Q.length - 1] = P[P.length - 1];
  for (let k = 0; k < r; k++) for (let j = 1, p = Q[0]; j < Q.length - 1; j++) { const o = Q[j]; Q[j] = [o[0] * .5 + (p[0] + Q[j + 1][0]) * .25, o[1] * .5 + (p[1] + Q[j + 1][1]) * .25]; p = o; }
  return Q;
}
puntos(s, n) { const L = []; for (const g of s) for (let j = 0; j < n; j++) { const t = j / n, u = 1 - t; L.push([0, 1].map((i) => u * u * u * g[i] + 3 * u * u * t * g[2 + i] + 3 * u * t * t * g[4 + i] + t * t * t * g[6 + i])); } return L; }
recorrido() {
  const E = this.el, W = E.raiz.clientWidth, mov = W <= 860, T = [], cj = (n) => this.caja(n), g = mov ? 7 : 10, m = g / 2;
  const pon = (n, r, k, o) => T.push({ n, r, k: k || 'c', o }), junto = (s, k) => pon(this.para(s, m), this.para(s, -m), k);
  const cf = cj(E.cf), mg = cf.x, cR = cf.x + cf.w, rl = mg * .5, rd = W - rl, re = mov ? 18 : 60;
  // portada: cada una llega por su lado, dan una vuelta y salen hacia abajo
  const an = cj(E.an), R = mov ? 58 : Math.min(112, an.w * .2), ax = mov ? W * .52 : cj(E.gar).x - 34, ay = an.y + R + (mov ? 6 : 12), esp = mov ? 9 : 14, y9 = an.y + an.h + (mov ? 14 : 70);
  const vuelta = (s, cx, cy, rx, ry, gi) => { const L = [], n = Math.round((rx + ry) * Math.PI * 1.25 / esp), c = Math.cos(gi), z = Math.sin(gi); for (let i = 0; i <= n; i++) { const u = i / n, a = -Math.PI / 2 + u * Math.PI * 2.42, k = 1 - .13 * u, X = Math.cos(a) * rx * k, Y = Math.sin(a) * ry * k; L.push([cx + s * (X * c - Y * z), cy + u * R * .12 + X * z + Y * c]); } return L; };
  const trenza = (v, s) => { const f = v[v.length - 1], A = s * (f[0] - ax), L = []; for (let i = 1; i <= 26; i++) { const u = i / 26, k = m + (A - m) * Math.pow(1 - u, 1.35); L.push([ax + s * k * Math.cos(u * Math.PI * 2), f[1] + (y9 - f[1]) * (u * .92 + .08 * u * u)]); } return L; };
  const vn = vuelta(1, ax - R * .34, ay + R * .16, R * 1.36, R * .9, -.24), vr = vuelta(-1, ax + R * .5, ay - R * .06, R * 1.04, R * .74, -.4), ln = [], lr = [], dn = vn[0][0] + 16;
  for (let x = -16; x < vn[0][0] - esp * .8; x += esp) { const u = (x + 16) / dn, a = (mov ? 8 : 17) * Math.pow(1 - u, .7) * this.sm((1 - u) * 4); ln.push([x, vn[0][1] + (mov ? 6 : 20) * Math.pow(1 - u, 2) + a * (Math.sin(x / (mov ? 15 : 27) + 1.2 * Math.sin(x / 61)) + .4 * Math.sin(x / 11.3))]); }
  for (let x = W + 16; x > vr[0][0] + esp * .8; x -= esp) { const u = (x - vr[0][0]) / (W + 16 - vr[0][0]); lr.push([x, vr[0][1] - (mov ? 10 : 44) * u * u]); }
  const pin = [ax, y9 + 12], tn = trenza(vn, 1), tr0 = trenza(vr, -1);
  pon([...this.cr(this.pareja(ln.concat(vn, tn), esp * .7, 24)), this.cub(tn[tn.length - 1], [ax + m, pin[1]])], [...this.cr(this.pareja(lr.concat(vr, tr0), esp * .7, 24)), this.cub(tr0[tr0.length - 1], [ax - m, pin[1]])], 'f');
  // papeles: la bermellón baja derecho; la negra se enreda renglón a renglón
  const gr = cj(E.gar), on = cj(E.on), ys = on.y + on.h * .5, xa = mov ? rd : ax, y1 = gr.y - (mov ? 8 : 30);
  if (mov) junto([this.lazo(pin, 0, 1, [xa, pin[1] + 84], 0, 1, .62, .62), this.cub([xa, pin[1] + 84], [xa, y1])]); else junto([this.cub(pin, [xa, y1])]);
  const G = [], fil = mov ? 4 : 5, sal = (gr.h - (mov ? 66 : 96)) / (fil - 1), z = mov ? .62 : 1; let sem = 0; const rz = () => this.az(++sem, 11);
  for (let i = 0; i < fil; i++) {
    const da = i % 2 === (mov ? 0 : 1) ? -1 : 1, a = gr.x + (mov ? 8 : 6) + 30 * z * this.az(i, 3), b = gr.x + gr.w - 20 * z - (mov ? 44 : 90) * this.az(i, 4), lar = b - a, y = gr.y + (mov ? 40 : 58) + i * sal; let u = 0, le = 0;
    while (u < lar - 8) {
      const t = rz(), hue = le > 2 && t < .24, an = Math.min(lar - u, (hue ? 30 : t < .42 ? 25 : t < .7 ? 19 : 17) * z), A = hue ? 0 : (t < .42 ? 46 + 14 * rz() : t < .7 ? 20 : t < .86 ? 15 : -30) * z, lp = hue || (t >= .7 && t < .86) ? 0 : an * .5, n = hue ? 2 : 10;
      for (let j = 0; j < n; j++) { const v = j / n, al = A * (1 - Math.cos(v * Math.PI * 2)) / 2, X = u + an * v + lp * Math.sin(v * Math.PI * 2); G.push([(da > 0 ? a + X : b - X) + al * .3, y - al + 3 * z * Math.sin((u + an * v) / 37 + i)]); }
      u += an; le = hue ? 0 : le + 1;
    }
    G.push([da > 0 ? b : a, y]); if (i < fil - 1) G.push([(da > 0 ? b : a) + da * 17 * z, y + sal * .42]);
  }
  const g0 = G[0], gn = G[G.length - 1], dir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, e0 = dir(G[0], G[1]), en = dir(G[G.length - 2], gn);
  // solución: la negra vibra en torno a la recta hasta que se calma y quedan paralelas
  const xs = mov ? W - mg - 34 : gr.x + gr.w - 96, xc = rl + re + 6, O = [], A0 = mov ? 30 : 54, lar = xs - xc; let ph = 0;
  for (let s = 0; s <= lar; s += 9) { const a = A0 * Math.exp(-s / (lar * .23)) * (1 - this.sm((s / lar - .62) / .3)); O.push([xs - s, ys + m + a * (Math.cos(ph) - .06)]); ph += 9 / ((mov ? 34 : 62) + s * .16) * Math.PI * 2; }
  const cab = (W - 18 - Math.max(gn[0], O[0][0])) / .75 / (Math.hypot(O[0][0] - gn[0], O[0][1] - gn[1]) || 1), rx = xa - m, entra = [xa + m, y1];
  pon([this.lazo(entra, 0, 1, g0, e0[0], e0[1], .5, .5), ...this.cr(G)], [this.cub([rx, y1], [rx, gr.y + gr.h])], 'f');
  pon([...this.cr(this.pareja(this.puntos([this.lazo(gn, en[0], en[1], O[0], -1, 0, mov ? .5 : Math.min(1, cab), mov ? .5 : Math.min(.8, cab))], 24).concat(O), 7, 14)), this.cub(O[O.length - 1], [xc, ys + m])], this.orto([[rx, gr.y + gr.h], [rx, ys - m], [xc, ys - m]], re), 'f', 1);
  // etapas
  const e = [cj(E.e0), cj(E.e1), cj(E.e2)], tr = cj(E.tr), bs = (b) => b.y + b.h - (mov ? 34 : 60);
  junto(this.orto([[xc, ys], [rl, ys], [rl, bs(e[0])], [e[0].x, bs(e[0])]], re));
  // de un bloque al que sigue, en celular: por la derecha, cruza el aire y vuelve por la izquierda
  const cruza = (P, ya, Q) => junto(this.orto([P, [rd, P[1]], [rd, ya], [rl, ya], [rl, Q[1]], Q], re));
  const ord = (b) => { const y = bs(b), h = mov ? .8 : 1.12, L = [[0, 0], [.07, 0], [.13, -9], [.2, -58], [.27, -74], [.33, -52], [.4, -88], [.47, -126], [.54, -112], [.6, -50], [.66, -26], [.72, -52], [.79, -48], [.86, -8], [.93, 0], [1, 0]].map((p) => [b.x + p[0] * b.w, y + p[1] * h]); junto(this.cr(L), 'f'); };
  const aut = (b) => { const y = bs(b), n = 6, x0 = b.x + b.w * .13, x1 = b.x + b.w * .87, r = (x1 - x0) / (n * 2 * Math.PI), H = mov ? 40 : 50, L = [[b.x, y + m], [b.x + b.w * .05, y + m]];
    for (let j = 0; j <= n * 20; j++) { const u = j / 20 * Math.PI * 2, k = this.sm(Math.min(j, n * 20 - j) / 10); L.push([x0 + r * u + r * 2.7 * Math.sin(u), y - m + (g + (H - g) * k) * Math.cos(u)]); } L.push([b.x + b.w * .95, y + m], [b.x + b.w, y + m]);
    pon([this.cub([b.x, y - m], [b.x + b.w, y - m])], this.cr(L), 'f'); };
  const cre = (b) => { const y = bs(b), x1 = b.x + b.w * .8, yt = y - (mov ? 108 : 146), sg = Math.hypot(.42, .9), P = [x1, yt], hc = Math.min(1, 245 / Math.hypot(rd - m - x1, y + 60 - yt)); pon(this.orto([[b.x, y - m], [rd + m, y - m], [rd + m, y + 60]], re + m), [this.lazo([b.x, y + m], 1, 0, P, .42 / sg, -.9 / sg, .62, .42), this.lazo(P, .42 / sg, -.9 / sg, [rd - m, y + 60], 0, 1, .52 * hc, .8 * hc)], 'f'); return [rd, y + 60]; };
  const fin = (b) => [b.x + b.w, bs(b)], ini = (b) => [b.x, bs(b)];
  ord(e[0]); if (mov) cruza(fin(e[0]), e[1].y - 44, ini(e[1])); else junto([this.cub(fin(e[0]), ini(e[1]))]);
  aut(e[1]); if (mov) cruza(fin(e[1]), e[2].y - 44, ini(e[2])); else junto([this.cub(fin(e[1]), ini(e[2]))]);
  let P = cre(e[2]);
  // casos: hojas sobre la misma línea. La bermellón pone la que falta, y repite la primera
  const c = [cj(E.c0), cj(E.c1)], ch = cj(E.ch), bc = (b) => b.y + b.h - 12, tope = Math.min(1, 1330 / (rd - rl)), baja = (P, y0, y1, Q) => { const L = [this.lazo([rd, y0], 0, 1, [rl, y1], 0, 1, .56 * tope, .56 * tope)]; if (y0 - P[1] > 1) L.unshift(this.cub(P, [rd, y0])); junto(L.concat(this.orto([[rl, y1], [rl, Q[1]], Q], re))); };
  const t2 = tr.y + tr.h; if (mov) junto(this.orto([P, [rd, (t2 + ch.y) / 2], [rl, (t2 + ch.y) / 2], [rl, bc(c[0])], [c[0].x, bc(c[0])]], re)); else baja(P, t2 - 60, ch.y + 60, [c[0].x, bc(c[0])]);
  const hojas = (b, H, sep, rojas) => {
    const yn = bc(b) - m, yr = bc(b) + m, an = H.reduce((s, h) => s + h[0], 0) + sep * (H.length - 1), k = Math.min(1, b.w / an), N = [[b.x, yn, 1]], Q = [[b.x, yr, 1]]; let x = b.x;
    H.forEach(([w, h], i) => { const L = rojas(i) ? Q : N, y = rojas(i) ? yr : yn, t = bc(b) - h * k, W2 = w * k, f = 14 * k; L.push([x, y, 1], [x, t, 1], [x + W2 - f, t, 1], [x + W2, t + f, 1], [x + W2 - f, t + f, 1], [x + W2 - f, t, 1], [x + W2 - f, t + f, 1], [x + W2, t + f, 1], [x + W2, y, 1]); x += W2 + sep * k; });
    N.push([b.x + b.w, yn, 1]); Q.push([b.x + b.w, yr, 1]); const u = (l) => l.filter((p, i) => !i || Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) > .01); pon(this.cr(u(N)), this.cr(u(Q)), 'f');
  };
  hojas(c[0], [[70, 104], [98, 82], [70, 118], [116, 70], [76, 98]], 25, (i) => i === 2);
  if (mov) cruza([c[0].x + c[0].w, bc(c[0])], c[1].y - 40, [c[1].x, bc(c[1])]); else junto([this.cub([c[0].x + c[0].w, bc(c[0])], [c[1].x, bc(c[1])])]);
  hojas(c[1], Array.from({ length: 9 }, () => [48, 76]), 16.5, (i) => i > 0);
  // decide: la bermellón escribe el borrador y la negra lo firma
  const dg = cj(E.dg), b = cj(E.bo), ds = cj(E.dos), sp = mov ? 27 : 34, yl = b.y + (mov ? 14 : 20), yf = b.y + b.h - (mov ? 24 : 30), xL = b.x + sp / 2 + 4, xR = b.x + b.w - sp / 2, y0 = ds.y + ds.h;
  P = [c[1].x + c[1].w, bc(c[1])]; const yq = P[1] + re + 20;
  junto(this.orto([P, [rd, P[1]], [rd, yq]], re));
  if (mov) junto(this.orto([[rd, yq], [rd, (y0 + dg.y) / 2], [rl, (y0 + dg.y) / 2], [rl, yl - 40]], re)); else junto([this.cub([rd, yq], [rd, y0 - 20]), this.lazo([rd, y0 - 20], 0, 1, [rl, yl - 34], 0, 1, .5 * tope, .4 * tope)]);
  const yb = mov ? yl - 40 : yl - 34, fs = b.w / 480 * .94, F = this.fir().map((p) => [b.x + b.w * .06 + p[0] * fs, yf - m + (p[1] - 144) * fs]), f0 = F[0], fd = dir(F[0], F[1]), fu = F[F.length - 1];
  pon([...this.orto([[rl + m, yb], [rl + m, f0[1]], [f0[0] - 6, f0[1]]], re), this.cub([f0[0] - 6, f0[1]], f0), ...this.cr(F), this.cub(fu, [b.x + b.w + 2, yf - m])],
    this.orto([[rl - m, yb], [rl - m, yl], [xR, yl], [xR, yl + sp], [xL, yl + sp], [xL, yl + sp * 2], [xR - b.w * .1, yl + sp * 2], [xR - b.w * .1, yl + sp * 3], [xL, yl + sp * 3], [xL, yf + m], [b.x + b.w + 2, yf + m]], sp / 2), 'f', 2);
  // confianza: van juntas, como regla. Cierre: se separan y cada una traza un lado de la A
  const a = cj(E.aa), k = a.w / 660, vx = a.x + 330 * k, ye = cf.y + cf.h - (mov ? 0 : 30);
  junto(this.orto([[b.x + b.w + 2, yf], [rd, yf], [rd, cf.y], [rl, cf.y], [rl, ye]], re));
  const y2 = mov ? a.y - 132 : ye, S = this.lazo([rl, y2], 0, 1, [vx, a.y - (mov ? 40 : 72)], 0, 1, mov ? .66 : .62, mov ? .6 : .5), jn = this.para([S], m), jr = this.para([S], -m), pu = (s) => this.lazo([vx + s * m, a.y - (mov ? 40 : 72)], 0, 1, [vx + s * .6, a.y], 0, 1, .5);
  if (mov) junto([this.cub([rl, ye], [rl, y2])]); pon([...jn, pu(1)], [...jr, pu(-1)]);
  const lado = (s) => this.cr([[330 + s, 0, 1], [330 + s * 330, 700, 1], [330 + s * 275, 700, 1], [330, 116.7, 1]].map((p) => [a.x + p[0] * k, a.y + p[1] * k, 1])); pon(lado(1), lado(-1), 'f');
  return T;
}
// motor de las dos líneas: comparten el avance, así siempre llegan juntas a cada punto de encuentro
dueto(q) {
  const E = this.el, R = E.raiz, quieto = q || window.innerHeight > 2000, INTRO = 3000, t0 = performance.now(); let Z = [], tot = 0, kn = 1, kr = 1, tn = 0, tr = 0, cur = 0, raf = 0, rq = 0, ok = false;
  const txt = (s, ini) => { let d = ini ? 'M' + s[0][0].toFixed(1) + ' ' + s[0][1].toFixed(1) : ''; s.forEach((g) => { d += 'C' + g.slice(2).map((v) => v.toFixed(1)).join(' '); }); return d; };
  const armar = () => {
    const W = R.clientWidth, H = R.offsetHeight; if (!W) return; E.duo.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    let dn = '', dr = '', b = -1; tot = tn = tr = 0;
    Z = this.recorrido().map((t, i) => {
      const n = this.largo(t.n), r = this.largo(t.r); dn += txt(t.n, !i); dr += txt(t.r, !i);
      const z = { o: tot, L: (n.L + r.L) / 2, on: tn, Ln: n.L, or: tr, Lr: r.L, m: t.o }; tot += z.L; tn += n.L; tr += r.L;
      const y0 = Math.min(n.y0, r.y0), y1 = Math.max(n.y1, r.y1);
      if (!i) z.a = z.b = -1; else { z.a = Math.max(b, Math.min(y0, y1)); z.b = Math.max(z.a + (t.k === 'f' ? Math.min(z.L * .26, 220) : 1), y1); }
      b = z.b; return z;
    });
    E.ln.setAttribute('d', dn); E.lr.setAttribute('d', dr); kn = (E.ln.getTotalLength() || tn) / tn; kr = (E.lr.getTotalLength() || tr) / tr; ok = true; pide();
  };
  const meta = () => {
    const rr = R.getBoundingClientRect(), pen = -rr.top + window.innerHeight * .74; let h = 0;
    for (const z of Z) { if (pen >= z.b) { h = z.o + z.L; continue; } if (pen > z.a) h = z.o + z.L * (pen - z.a) / (z.b - z.a); break; }
    if (rr.bottom <= window.innerHeight + 4) h = tot;
    const ti = performance.now() - t0; if (ti < INTRO) h = Math.min(h, Z[0].L * this.sm(ti / INTRO)); return [h, ti < INTRO];
  };
  const raya = (p, h, t, k) => { p.style.visibility = h < .5 ? 'hidden' : 'visible'; p.style.strokeDasharray = (h * k).toFixed(1) + ' ' + ((t + 40) * k).toFixed(1); };
  const pinta = (h) => {
    let z = Z[Z.length - 1]; for (const y of Z) if (h < y.o + y.L) { z = y; break; } const f = this.cl((h - z.o) / z.L); let n = f, r = f;
    if (z.m === 1) { r = this.cl(f * 1.5); } else if (z.m === 2) { r = this.cl(f * 1.9); n = this.cl((f - .42) / .58); }
    raya(E.ln, z.on + z.Ln * n, tn, kn); raya(E.lr, z.or + z.Lr * r, tr, kr); E.af.classList.toggle('on', h >= tot - 2);
  };
  const paso = () => { raf = 0; if (!ok) return; const [h, intro] = meta(); cur += (h - cur) * .11; if (Math.abs(h - cur) < .5) cur = h; pinta(cur); if (intro || cur !== h) pide(); };
  const pide = () => { if (quieto) { if (ok) { [E.ln, E.lr].forEach((p) => { p.style.strokeDasharray = 'none'; p.style.visibility = 'visible'; }); E.af.classList.add('on'); } return; } if (!raf) raf = requestAnimationFrame(paso); };
  const rh = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; armar(); }); };
  const ro = new ResizeObserver(rh); ro.observe(R); armar(); if (document.fonts) { document.fonts.ready.then(rh); if (document.fonts.addEventListener) { document.fonts.addEventListener('loadingdone', rh); this.stop.push(() => document.fonts.removeEventListener('loadingdone', rh)); } }
  if (!quieto) window.addEventListener('scroll', pide, { passive: true });
  this.stop.push(() => { ro.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(rq); window.removeEventListener('scroll', pide); });
}
}`;
export default {css,html,js};
