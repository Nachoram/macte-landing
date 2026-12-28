// 6 · Ángulo. Familia Trazo. Un móvil de alambre cuelga de la página, con su sombra en el muro. Cada figura es una sola línea en el espacio:
// de lado es un enredo; al girar y quedar de frente, se ordena. Es la misma línea, vista desde otro ángulo.
// Portada: el enredo gira y es una hoja escrita. Papeles: el enredo, de lado. Solución: ese mismo alambre, de frente: un estante de archivadores.
// Etapas y casos cuelgan de una varilla: el mapa del proceso, el correo, la planta; la casa y la tarjeta. Decide: la pluma, y de ella sale la firma.
// Cierre: la A cuelga de canto, como una línea más, y gira hasta quedar de frente.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,metodos,GEO,motor,extra,fondo,cssF} from './trazo-base.mjs';

const css=cssB({f:'#E6E3DA',t:'#111113',g:'#57565a',a:'#E0432B',bh:'#57565a'})+cssF+`
.tz{overflow-x:clip}.g12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:center}
.gx{font-size:clamp(46px,5.5vw,84px)!important;line-height:.99!important;letter-spacing:-.044em!important}.bj{margin-top:28px}
.hr{padding:0}.hr .g12{align-items:start}.hr .tx{grid-column:1/9;padding-top:72px}.hr h1{font-size:clamp(68px,10.6vw,164px);line-height:.92;letter-spacing:-.056em;margin-left:-.045em}.hr h1 span{display:block}.hr .kz{margin-top:72px}.hr .ld{margin-top:16px;font-size:20px;line-height:1.5;max-width:22em}.hr .btn{margin-top:32px}.f0{grid-column:9/13;height:640px}
.pb{padding:120px 0 0}.pb .tx{grid-column:1/7}.f1{grid-column:7/13;height:430px}
.so{padding:176px 0 0}.so .tx{grid-column:8/13}.so .gx{font-size:clamp(46px,5.5vw,76px)!important}.f2{grid-column:1/7;height:430px}
.cm{padding:184px 0 0}.cm h2{margin-left:calc(50% + 12px)}.va{height:176px}
.tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 40px}.bx{height:262px}.tr .v{margin-top:28px;font-weight:300;font-size:46px;line-height:1.05;letter-spacing:-.04em}.tr h3{margin-top:12px;font-size:19px;font-weight:600}.tr p:not(.v){margin-top:6px;font-size:17px;line-height:1.5;color:#57565a;max-width:19em}
.ca{padding:216px 0 0}.ca .bj{margin-top:20px}.v2{height:204px}.do{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 72px}.do .kz{margin-top:32px}.do h3{margin-top:12px;font-size:30px;font-weight:300;line-height:1.12;letter-spacing:-.02em}.do li>p:last-child{margin-top:14px;max-width:25em;font-size:18px;line-height:1.5}
.dc{padding:216px 0 0}.dc .tx{grid-column:7/13}.f7{grid-column:1/6;height:470px}
.cf{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;margin-top:88px}.cf li{grid-column:span 4}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;color:#57565a;max-width:20em}
.co{padding:264px 0 136px}.co .g12{align-items:end}.co .tx{grid-column:1/9}.co h2{font-size:clamp(52px,7.2vw,108px)!important;line-height:.96!important;letter-spacing:-.05em!important}.co .bj{font-size:20px;max-width:24em}.co .bts{margin-top:40px}
.aa{grid-column:9/13;justify-self:end;position:relative;width:100%;max-width:350px;aspect-ratio:660/700}.af{position:absolute;inset:0;width:100%;height:100%;transform:scaleX(.004);will-change:transform}
@media(max-width:860px){
.g12{display:block}.gx,.so .gx{font-size:42px!important;line-height:1.02!important}.hr .tx{padding-top:32px}.hr h1{font-size:17.8vw;line-height:.95}.hr .kz{margin-top:40px}.hr .ld{font-size:18px}.f0{height:430px;margin-top:40px}
.pb{padding-top:72px}.pb .tx,.so .tx,.dc .tx{padding-right:20px}.bj{margin-top:20px}.f1,.f2{height:330px}.pb .f1{margin-top:24px}.so{padding-top:56px}.so .tx{margin-top:32px}
.cm{padding-top:120px}.cm h2{margin-left:0;padding-right:20px}.va,.v2{height:32px}.tr{display:block}.tr li,.do li{padding-right:20px}.bx{height:300px}.tr li+li{margin-top:24px}.tr .v{margin-top:20px;font-size:42px}
.ca{padding-top:120px}.do{display:block}.do li+li{margin-top:24px}.do .kz{margin-top:20px}.do h3{font-size:27px}
.dc{padding-top:72px}.f7{height:440px}.dc .tx{margin-top:32px}.cf{display:block;margin-top:56px;padding-right:20px}.cf li+li{margin-top:28px}
.co{padding:120px 0 80px}.co .tx{padding-right:20px}.co h2{font-size:50px!important}.co .bj{font-size:18px}.aa{width:232px;margin:168px auto 0}}`;

const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${fondo(9)}
${navS(logo(C.negro,C.b)).replace('class="btn nb"','class="btn nb" ref="{{ nb }}"')}
<section class="hr"><div class="ct g12"><div class="tx"><h1><span>Desde otro</span><span>ángulo.</span></h1><p class="kz">${kicker}</p><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div><div class="f0" ref="{{ f0 }}" role="img" aria-label="Un enredo de alambre que, al girar, resulta ser una hoja escrita"></div></div></section>
<section class="pb"><div class="ct g12"><div class="tx"><h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p></div><div class="f1" ref="{{ f1 }}" aria-hidden="true"></div></div></section>
<section class="so"><div class="ct g12"><div class="f2" ref="{{ f2 }}" role="img" aria-label="El mismo alambre, de frente: un estante de archivadores en orden"></div><div class="tx"><h2 class="gx">${solucion.t}</h2><p class="bj">${solucion.p}</p></div></div></section>
<section class="cm" id="como-trabajamos"><div class="ct"><h2 class="gx" ref="{{ ch }}">${etapasLead}</h2><div class="va" ref="{{ v1 }}" aria-hidden="true"></div><ol class="tr" ref="{{ tr }}">${etapas.map((e,i)=>`<li><div class="bx" ref="{{ e${i} }}" aria-hidden="true"></div><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><h2 class="gx" ref="{{ ah }}">${casos.t}</h2><p class="bj gs">${casos.p}</p><div class="va v2" ref="{{ v2 }}" aria-hidden="true"></div><ul class="do" ref="{{ dos }}">${casos.l.map((c,i)=>`<li id="${c.id}"><div class="bx" ref="{{ c${i} }}" aria-hidden="true"></div><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="dc"><div class="ct"><div class="g12"><div class="f7" ref="{{ f7 }}" role="img" aria-label="Una pluma y una firma"></div><div class="tx"><h2 class="gx">${decide.t}</h2><p class="bj">${decide.p}</p></div></div><ul class="cf" ref="{{ cf }}">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct g12"><div class="tx" ref="{{ tx }}"><h2>${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}</div><div class="aa" ref="{{ aa }}" aria-hidden="true">${A(C.b,'af','ref="{{ af }}"')}</div></div></section>
${pieS(logo(C.negro,C.b))}
</div>`;

// Las figuras, de frente. Todas entran por arriba al centro (0, 0) y salen por abajo al centro: el alambre pasa por el eje y ellas giran en torno a él.
const FI={
 // una hoja con la punta doblada, renglones y firma
 hoja(){return [...this.recta([[0,0],[112,0],[112,50],[162,50],[112,0],[162,50],[162,430],[-162,430],[-162,0],[0,0],[0,86],[-112,86],[-112,120],[112,120],[112,154],[-112,154],[-112,188],[112,188],[112,222],[-112,222],[-112,256],[26,256],[26,292]],9),
  ...this.cr([[26,292],[24,330],[10,356],[2,348],[20,316],[38,304],[40,322],[30,350],[42,348],[58,322],[68,322],[62,346],[76,344],[92,320],[106,316],[104,336],[84,356],[40,368],[8,378],[0,396],[0,412]]),this.cub([0,412],[0,430])]},
 // estante de archivadores
 estante(){const n=7,w=50,g=14,R=[];let L=[[0,0],[0,20],[-232,20],[-232,262]];for(let i=0;i<n;i++){const x=-217+i*(w+g),m=x+w/2,v=[];L.push([x,262,1],[x,62],[m,62,1],[m,84,1],[m-13,84],[m-13,152],[m+13,152],[m+13,84],[m,84,1],[m,62,1],[x+w,62],[x+w,262,1],[m,262,1],[m,240]);
  for(let k=0;k<=12;k++){const a=Math.PI/2+k/12*Math.PI*2;v.push([m+10*Math.cos(a),230+10*Math.sin(a)])}R.push(...this.recta(L,4),...this.cr(v));L=[[m,240],[m,262,1],[x,262,1],[x+w,262,1]]}L.push([232,262],[232,288],[0,288],[0,310]);return [...R,...this.recta(L,4)]},
 // el mapa del proceso
 mapa(){const c=(x,y,w,h)=>[[x,y],[x-w,y],[x-w,y+h],[x+w,y+h],[x+w,y],[x,y]];return this.recta([[0,0],[0,14],...c(0,14,42,40),[-42,14],[-42,54],[0,54],[0,84],[-92,84],[-92,116],...c(-92,116,34,46),[-92,84],[92,84],[92,116],...c(92,116,34,46),[92,84],[0,84],[0,116],...c(0,116,34,46),[-34,116],[-34,162],[0,162],[0,200]],5)},
 // un sobre: el correo que leen los agentes
 sobre(){return this.recta([[0,0],[0,18],[116,18],[0,102],[-116,18],[0,18],[-116,18],[-116,170],[116,170],[116,18],[116,170],[0,170],[0,200]],6)},
 // una planta
 planta(){const h=(y,x,s)=>[[0,y,x*.32,y+4*s,x*.86,y-10*s,x,y-46*s],[x,y-46*s,x*.62,y-48*s,x*.1,y-36*s,0,y]],T=(a,b)=>this.cub([0,a],[0,b]);
  return [[0,0,-26,26,-20,48,0,64],[0,64,20,48,26,26,0,0],T(0,64),T(64,106),...h(106,-62,1),...h(106,62,1),T(106,146),...h(146,-84,1.1),...h(146,84,1.1),T(146,182),...h(182,-64,.8),...h(182,64,.8),T(182,206)]},
 // una casa, con su puerta y su ventana redonda
 casa(){const v=[];for(let i=0;i<=24;i++){const a=-Math.PI/2+i/16*Math.PI*2;v.push([18*Math.cos(a),102+18*Math.sin(a)])}
  return [...this.recta([[0,0],[-128,88],[-104,88],[-104,226],[-28,226,1],[-28,146],[28,146],[28,226,1],[104,226],[104,88],[128,88],[0,0],[0,84]],4),...this.cr(v),...this.recta([[0,120],[0,146,1],[28,146],[28,226]],4)]},
 // una tarjeta, con su banda, su chip y sus dos renglones
 tarjeta(){return this.recta([[0,0],[0,20],[-128,20],[-128,178],[128,178],[128,20],[0,20],[128,20],[128,52],[-128,52],[-128,78],[-88,78],[-88,98],[-110,98],[-110,128],[-66,128],[-66,98],[-88,98],[-88,78],[128,78],[128,113],[-30,113],[128,113],[128,148],[-110,148],[128,148],[128,178],[0,178],[0,204]],8)},
 // la pluma, de punta
 pluma(){const v=[];for(let i=0;i<=12;i++){const a=Math.PI/2+i/12*Math.PI*2;v.push([5*Math.cos(a),210+5*Math.sin(a)])}
  return [...this.recta([[0,0,1],[-17,0],[-17,150,1],[-24,184],[0,268,1],[0,215]],4),...this.cr(v),...this.recta([[0,215],[0,268,1],[24,184],[17,150,1],[-17,150],[17,150],[17,132],[-17,132],[17,132],[17,0],[0,0,1],[-17,0],[-17,150,1],[-24,184],[0,268]],4)]}
};
const js=`class Component extends DCLogic {
${cab2(['raiz','fo','nb','f0','f1','f2','ch','v1','tr','e0','e1','e2','ah','v2','dos','c0','c1','f7','cf','tx','aa','af'],'this.movil(q);')}
${util}
${metodos(GEO)}
${metodos(FI)}
${motor}
${extra}
lazo(P, dx, dy, Q, ex, ey, k1, k2) { const h = Math.hypot(Q[0] - P[0], Q[1] - P[1]), a = h * (k1 || .5), b = h * (k2 || k1 || .5); return [P[0], P[1], P[0] + dx * a, P[1] + dy * a, Q[0] - ex * b, Q[1] - ey * b, Q[0], Q[1]]; }
puntos(s, d) { const L = [[s[0][0], s[0][1], 0]]; let o = 0; for (const g of s) { let l = 0, px = g[0], py = g[1]; const f = (t) => { const u = 1 - t; return [0, 1].map((i) => u * u * u * g[i] + 3 * u * u * t * g[2 + i] + 3 * u * t * t * g[4 + i] + t * t * t * g[6 + i]); }; for (let j = 1; j <= 8; j++) { const p = f(j / 8); l += Math.hypot(p[0] - px, p[1] - py); px = p[0]; py = p[1]; } const n = Math.max(1, Math.ceil(l / d)); px = g[0]; py = g[1]; for (let j = 1; j <= n; j++) { const p = f(j / n); o += Math.hypot(p[0] - px, p[1] - py); px = p[0]; py = p[1]; L.push([px, py, o]); } } return L; }
// tramos rectos con esquinas redondeadas. Donde se juntan tres o más líneas la esquina va viva, y en las idas y vueltas la línea llega
// hasta la punta: así dos pasadas caen justo una sobre otra y el trazo se ve siempre del mismo grosor. Los vértices calzan en la grilla.
recta(q, r) {
  const g = this.red, aj = (v) => (Math.round(v * g.s * g.d) / g.d) / g.s, p = q.map((v) => [aj(v[0]), aj(v[1]), v[2]]).filter((v, i, l) => !i || Math.hypot(v[0] - l[i - 1][0], v[1] - l[i - 1][1]) > .01), s = []; let c = p[0];
  const dir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; };
  const cruces = (b) => { const D = [], pon = (u) => { if (!D.some((v) => v[0] * u[0] + v[1] * u[1] > .999)) D.push(u); }; for (let i = 1; i < p.length; i++) { const A = p[i - 1], B = p[i], t = dir(A, B), m = (b[0] - A[0]) * t[0] + (b[1] - A[1]) * t[1]; if (Math.abs((b[0] - A[0]) * t[1] - (b[1] - A[1]) * t[0]) > .3 || m < -.3 || m > t[2] + .3) continue; if (m > .3) pon([-t[0], -t[1]]); if (m < t[2] - .3) pon([t[0], t[1]]); } return D.length; };
  for (let i = 1; i < p.length; i++) {
    const b = p[i], n = p[i + 1], u = dir(p[i - 1], b), v = n && dir(b, n);
    if (!n || u[0] * v[0] + u[1] * v[1] < -.99 || b[2] || cruces(b) > 2) { if (Math.hypot(b[0] - c[0], b[1] - c[1]) > .01) s.push(this.cub(c, b)); c = b; continue; }
    const k = Math.min(r, u[2] / 2, v[2] / 2), A = [b[0] - u[0] * k, b[1] - u[1] * k], B = [b[0] + v[0] * k, b[1] + v[1] * k];
    if (Math.hypot(A[0] - c[0], A[1] - c[1]) > .01) s.push(this.cub(c, A));
    s.push([A[0], A[1], A[0] + u[0] * k * .552, A[1] + u[1] * k * .552, B[0] - v[0] * k * .552, B[1] - v[1] * k * .552, B[0], B[1]]); c = B;
  }
  return s;
}
// una figura en el espacio. De frente (x, y) es el dibujo exacto; de lado (mx, my, mz) es el mismo alambre suelto, una madeja de vueltas
// amplias. Los cabos salen derechos, para seguir en el alambre que baja por la página.
espacio(nom, Z, sem) {
  const P = this.puntos(this[nom](), 5), n = P.length, T = P[n - 1][2], F = P[n - 1], h = F[1], N = T / (Z * 3.5), K = Math.min(300, T * .3), ry = Math.min(h * .56, Z);
  const arma = (sg) => P.map((p) => {
    const t = p[2] / T * N * Math.PI * 2, a = t + .7 * Math.sin(t * .31 + sg), g = .5 + .5 * Math.sin(t * .173 + .8 + sg) * Math.sin(t * .061 + 2.2), ro = t * .083 + .9 * Math.sin(t * .047 + sg);
    const ex = (.4 + .62 * g) * Math.cos(a), ey = (.42 + .5 * (1 - .55 * g)) * Math.sin(a), cx = .26 * Math.sin(t * .127 + .4 + sg), cy = .2 * Math.sin(t * .097 + 2.6 + sg);
    const X = Z * (cx + ex * Math.cos(ro) - ey * Math.sin(ro)), Y = h * .5 + ry * (cy + ex * Math.sin(ro) + ey * Math.cos(ro)), D = Z * .8 * Math.sin(a + 1.1), q = T - p[2], u = this.sm(p[2] / K), v = this.sm(q / K);
    const A = [X * u, Y * u + p[2] * .8 * (1 - u)];
    return { x: p[0], y: p[1], o: p[2], mx: F[0] + (A[0] - F[0]) * v, my: h - q * .8 + (A[1] - h + q * .8) * v, mz: D * u * v };
  });
  // de varias madejas posibles queda la de curvas más suaves: sin quiebres al entrar ni al salir
  let mejor = null, menos = 1e9; for (let k = 0; k < 28; k++) { const L = arma(this.az(sem, 1) * 6.3 + k * .45); let peor = 0; for (let i = 8; i < n - 8; i += 2) { const a = L[i - 8], b = L[i], c = L[i + 8], ux = b.mx - a.mx, uy = b.my - a.my, vx = c.mx - b.mx, vy = c.my - b.my; peor = Math.max(peor, Math.abs(Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy))); } if (peor < menos) { menos = peor; mejor = L; } }
  return mejor;
}
movil(q) {
  const E = this.el, R = E.raiz, t0 = performance.now(); this.seguir(q); let P = [], H = 0, W = 0, cur = 0, ut = -1, mov = false, aA = null; const GR = 1.5; let dp = 1, fa = 0, so = 22;
  const FG = {}, alto = { hoja: 430, estante: 310, mapa: 200, sobre: 200, planta: 206, casa: 226, tarjeta: 204, pluma: 268 }, prof = { hoja: 150, estante: 190, mapa: 100, sobre: 100, planta: 84, casa: 110, tarjeta: 112, pluma: 60 }, cabo = { casa: 2, mapa: 38, sobre: 30, tarjeta: 26 };
  const esp = (n, i, s) => { const k = n + s.toFixed(4) + dp; if (!FG[k]) { this.red = { s, d: dp }; FG[k] = this.espacio(n, prof[n], i); } return FG[k]; };
  // calza una coordenada en la grilla de píxeles: todas las rectas quedan igual de nítidas y del mismo peso
  const sn = (v) => (Math.round(v * dp - fa) + fa) / dp;
  this.medir = () => {
    W = R.clientWidth; H = R.offsetHeight; mov = W <= 860; P = []; dp = Math.min(this.quieto ? 1.5 : 2, window.devicePixelRatio || 1); fa = Math.floor(GR * dp + .4) % 2 / 2; const b = (n) => this.caja(E[n]), ct = b('cf'), rl = sn(ct.x * .5), rd = sn(W - ct.x * .5); let ult = 0; so = mov ? 12 : Math.min(22, ct.x * .27);
    // tramo de alambre: rango de lectura [a, b] según su altura; las varillas se dibujan en un tramo corto
    const hilo = (s, o) => { const L = this.puntos(s, 8), ys = L.map((p) => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), a = Math.max(ult, (o && o.a) || L[0][1]), z = Math.max(a + ((o && o.r) || 1), L[L.length - 1][1]); if (!o || !o.rama) ult = z; const p = Object.assign({ k: 'h', L, T: L[L.length - 1][2], a, b: z, y0, y1 }, o || {}); P.push(p); return p; };
    const fig = (n, x, y, s, o) => { const G = esp(n, n.length * 3 + n.charCodeAt(0), s), h = alto[n] * s, a = o && o.rama ? y : Math.max(ult, y), f = Object.assign({ k: 'f', n, G, x, y, s, h, a, b: a + h * .9, T: G[G.length - 1].o - (o && o.rama && cabo[n] || 0), y0: y - 90 * s, y1: y + h + 90 * s, de: 1.9, th: 0, i: P.length }, o || {}); f.b = Math.max(f.b, f.a + 120); if (!o || !o.rama) ult = f.b; P.push(f); return [x + G[G.length - 1].x * s, y + G[G.length - 1].y * s]; };
    const S = (A, B, k1, k2) => this.lazo(A, 0, 1, B, 0, 1, k1 || .5, k2 || k1 || .5), I = (A, B) => this.cub(A, B);
    const f0 = b('f0'), f1 = b('f1'), f2 = b('f2'), e = [b('e0'), b('e1'), b('e2')], c = [b('c0'), b('c1')], f7 = b('f7'), a = b('aa'), nb = b('nb');
    // portada
    let s = mov ? Math.min(.86, (W - 72) / 340) : Math.min(1.12, (W - nb.x - 24) / 176), x = sn(mov ? W / 2 : nb.x - 16), y = sn(mov ? f0.y + 44 : f0.y + 46), Q;
    hilo(mov ? [this.lazo([W + 12, f0.y - 14], -1, 0, [x, y], 0, 1, .7, .6)] : [I([x, -4], [x, y])], { ini: 1 }); Q = fig('hoja', x, y, s, { hero: 1, de: 2.1 });
    // papeles, y el mismo alambre de frente
    s = mov ? Math.min(.72, (W - 60) / 470) : 1.08; x = sn(mov ? W / 2 : f1.x + f1.w - 236 * s); y = sn(f1.y + (mov ? 56 : 48));
    if (mov) { const y1 = f0.y + f0.h + 6; hilo([S(Q, [rd, y1], .6), I([rd, y1], [rd, f1.y - 44]), S([rd, f1.y - 44], [x, y], .6)]); } else hilo([S(Q, [x, y])]); Q = fig('estante', x, y, s, { de: 2.1, th: 1.28 });
    const xe = sn(mov ? W / 2 : f2.x + 232 * s), ye = sn(f2.y + (mov ? 40 : 56)); hilo([S(Q, [xe, ye], mov ? .5 : .62)]); Q = fig('estante', xe, ye, s, { de: 1.28 });
    const cuelga = (x, y, n, s, o) => fig(n, x, y, s, Object.assign({ rama: 1 }, o)), an = { mapa: 126, sobre: 116, planta: 84, casa: 128, tarjeta: 128 };
    if (mov) {
      // en celular, una figura bajo la otra; el alambre baja por el costado de los textos
      const r = 1.08, paso = (n, b2, tope) => { const y2 = sn(b2.y + 58), xm = sn(W / 2); hilo([S(Q, [rd, Q[1] + 72], .6), I([rd, Q[1] + 72], [rd, b2.y - 18]), S([rd, b2.y - 18], [xm, y2], .6)]); Q = fig(n, xm, y2, r, {}); };
      paso('mapa', e[0]); paso('sobre', e[1]); paso('planta', e[2]); paso('casa', c[0]); paso('tarjeta', c[1]);
    } else {
      // la varilla de las etapas: cuelga de un punto, y de ella cuelgan las tres
      const v = b('v1'), yv = sn(v.y + 74), px = sn(e[1].x + 46), r = 1.12, X = e.map((d, i) => sn(d.x + an[['mapa', 'sobre', 'planta'][i]] * r + 2));
      // la varilla: recta de punta a punta, y dobla hacia abajo en un extremo
      const varilla = (px, yv, xi, xd) => { const r = 48, u = Math.sign(xd - px); return [[I([px, yv], [xi, yv])], [I([px, yv], [xd - u * r, yv]), [xd - u * r, yv, xd - u * r * .448, yv, xd, yv + r * .448, xd, yv + r], I([xd, yv + r], [xd, yv + 76])]]; };
      const arma = (px, yv, xi, xd, L, r) => { const [B1, B2] = varilla(px, yv, xi, xd), a0 = ult; hilo(B1, { r: 150, rama: 1, a: a0, ojo: 1 }); hilo(B2, { r: 200, a: a0 }); L.forEach(([n, X, y], i) => { const d = a0 + 60 + Math.abs(X - px) * .16; y = sn(y); const c = hilo([I([X, yv], [X, y])], { rama: 1, a: d, r: 40, ojo: 1 }); fig(n, X, y, r, { rama: 1, a: c.b, de: i % 2 ? -1.9 : 1.9 }); }); };
      hilo([S(Q, [px, yv], .62)]);
      arma(px, yv, X[0] - 34, rd, [['mapa', X[0], e[0].y + 8], ['sobre', X[1], e[1].y + 14], ['planta', X[2], e[2].y + 10]], r);
      const u = P.filter((p) => p.k === 'h').pop(), fin = [rd, yv + 76], w = b('v2'), yw = sn(w.y + 118), r2 = 1.1, Y = [sn(c[0].x + an.casa * r2 + 2), sn(c[1].x + an.tarjeta * r2 + 2)], pz = sn(Y[0] + (Y[1] - Y[0]) * .5), t2 = b('tr'), ya = t2.y + t2.h - 20, yh = b('ah').y - 40;
      ult = Math.max(ult, fin[1]); hilo([I(fin, [rd, ya]), S([rd, ya], [rd, yh], .5), this.lazo([rd, yh], 0, 1, [pz, yw], 0, 1, .6, .24)]);
      // la segunda varilla queda más pesada a la izquierda: sale hacia ese lado
      const V = varilla(pz, yw, Y[1] + 40, rl), a0 = ult; hilo(V[0], { r: 150, rama: 1, a: a0, ojo: 1 }); hilo(V[1], { r: 200, a: a0 });
      [['casa', Y[0], c[0].y + 6], ['tarjeta', Y[1], c[1].y + 26]].forEach(([n, X, y], i) => { const d = a0 + 60 + Math.abs(X - pz) * .16; y = sn(y); const c = hilo([I([X, yw], [X, y])], { rama: 1, a: d, r: 40, ojo: 1 }); fig(n, X, y, r2, { rama: 1, a: c.b, de: i ? -1.9 : 1.9 }); });
      const d2 = b('dos'); Q = [rl, yw + 76]; hilo([I(Q, [rl, d2.y + d2.h - 10])]); Q = [rl, d2.y + d2.h - 10];
    }
    // decide: de la pluma sale la firma, y la firma sigue hasta la A
    const sp = mov ? 1 : 1.22, xp = sn(mov ? W * .24 : f7.x + 92), yp = sn(f7.y + (mov ? 52 : 40));
    if (mov) hilo([S(Q, [rd, Q[1] + 72], .6), I([rd, Q[1] + 72], [rd, f7.y - 70]), S([rd, f7.y - 70], [xp, yp], .62)]); else hilo([S(Q, [xp, yp], .5)]);
    Q = fig('pluma', xp, yp, sp, { de: 1.5 });
    const kf = mov ? .58 : 1, F = [[0, 0], [10, 26], [34, 26], [58, -8], [76, -58], [82, -94], [70, -96], [58, -50], [52, 4], [62, 28], [86, 8], [104, -22], [116, -20], [108, 10], [120, 22], [146, -4], [158, -20], [164, -4], [156, 20], [172, 22], [200, -10], [224, -42], [230, -26], [212, 14], [222, 26], [252, 4], [288, -10], [318, -4], [322, 14], [286, 32], [210, 42], [120, 46], [86, 42], [104, 34], [180, 36], [290, 40]].map((p) => [Q[0] + p[0] * kf, Q[1] + p[1] * kf]), fin = F[F.length - 1], ka = a.w / 660, ax = sn(a.x + 330 * ka);
    const cf = b('cf'), yr = mov ? cf.y - 24 : cf.y - 44;
    if (mov) { const tx = b('tx'); hilo([...this.cr(F), this.lazo(fin, 1, .06, [rd, fin[1] + 60], 0, 1, .7, .5), I([rd, fin[1] + 60], [rd, a.y - 150]), S([rd, a.y - 150], [ax, a.y], .62)], { firma: 1, r: 260 }); }
    else { hilo([...this.cr(F), this.lazo(fin, 1, .05, [rd, fin[1] + 96], 0, 1, .74, .1)], { r: 260 }); const yk = cf.y + cf.h; hilo([I([rd, fin[1] + 96], [rd, yk]), S([rd, yk], [ax, a.y], .6)]); }
    // la A, de canto: una línea bermellón que se abre
    aA = { x: ax, y: a.y, h: a.h, w: a.w }; if (this.tejer) this.tejer();
  };
  const m = this.raton(); let mx = 0, my = 0, qm = 0, vt = 0, va = 0; const canto = () => (this.quieto ? 0 : (1 - this.ez(va)) * Math.PI / 2);
  const avanza = (t) => {
    if (this.quieto) { cur = 1e6; } else if (t !== ut) { const d = Math.min(3, Math.max(.4, (t - ut) * 60)); ut = t; if (m.tx !== mx || m.ty !== my) { mx = m.tx; my = m.ty; qm = t; } else if (t - qm > .7) m.ta = 0; m.paso(); const rr = R.getBoundingClientRect(), vh = window.innerHeight; let h = -rr.top + vh * .8; if (rr.bottom <= vh + 4) h = H + 600; if (t < 1.4) h = Math.min(h, vh * .8 * this.sm(t / 1.4) + 20); if (!cur) cur = 0; cur += (h - cur) * (1 - Math.pow(.9, d)); if (Math.abs(h - cur) < .3) cur = h; }
    // el giro parte con el scroll y se completa solo: si la mano se detiene, la figura no queda a medio camino
    if (t !== vt) { const d = Math.min(.1, Math.max(0, t - vt)); vt = t; P.forEach((f) => { if (f.k !== 'f' || f.hero) return; let o = this.ez((cur - f.a - f.h * .1) / (f.h * .55 + (f.rama ? 200 : 300))); if (o > .12) o = 1; f.v = f.v === undefined ? o : f.v + (o - f.v) * (1 - Math.exp(-d / .34)); if (Math.abs(o - f.v) < .0008) f.v = o; });
      // la A baja como una línea y, cuando llega al suelo, se abre
      if (aA) va = this.cl(va + (cur > aA.y + aA.h * .72 ? d / 1.3 : -d / .8)); }
    const c = Math.cos(canto()); E.af.style.transform = 'scaleX(' + Math.max(aA ? GR / aA.w : .0045, c).toFixed(5) + ')'; E.af.style.visibility = this.quieto || va > 0 ? 'visible' : 'hidden';
  };
  // el ángulo de cada figura: llega de lado y queda de frente; ahí descansa, quieta y derecha. La de la portada da la vuelta cada tanto.
  const giro = (f, t) => {
    if (this.quieto) return f.th; let g = f.th + (f.de - f.th) * (1 - (f.v || 0));
    if (f.hero) { g = f.de * (1 - this.ez(t / 4.2)); const u = ((t - 5) % 16) / 16; if (t > 5 && u > .5) g += 1.5 * Math.pow(Math.sin(Math.PI * (u - .5) * 2), 2); }
    return g + (f.th ? .055 * Math.sin(t * .6 + f.i * 1.9) : 0) + m.a * .34 * Math.max(-1, Math.min(1, (m.x - f.x) / 620));
  };
  this.mosaico(E.fo, (x, W, y0, y1, t) => {
    avanza(t); x.lineCap = x.lineJoin = 'round'; const V = P.filter((p) => p.y1 + 60 >= y0 && p.y0 - 40 <= y1 && cur > p.a);
    const CO = V.map((p) => {
      const f = this.cl((cur - p.a) / (p.b - p.a)), lim = (p.ini && !this.quieto ? Math.max(f, this.sm(t / .9)) : p.hero && !this.quieto ? this.sm((t - .5) / 2.6) : f) * p.T, L = []; let ant = null;
      const pt = p.k === 'h' ? (q) => [q[0], q[1], 0, q[2]] : (() => { const g = giro(p, t), c = Math.cos(g), s = Math.sin(g), k = p.s, a = this.sm((Math.abs(s) - .02) / .86), d = g - Math.sign(g) * 1.3, C = Math.cos(d), D = Math.sin(d); return (q) => [p.x + (q.x * c + (q.mx * C + q.mz * D - q.x * c) * a) * k, p.y + (q.y + (q.my - q.y) * a) * k, 0, q.o]; })();
      for (const q of p.k === 'h' ? p.L : p.G) { const n = pt(q); if (n[3] > lim) { if (ant) { const u = (lim - ant[3]) / (n[3] - ant[3] || 1); L.push([ant[0] + (n[0] - ant[0]) * u, ant[1] + (n[1] - ant[1]) * u, n[2]]); } break; } L.push(n); ant = n; }
      return L;
    });
    // la sombra en el muro
    x.strokeStyle = 'rgba(17,17,19,.13)'; x.lineWidth = GR;
    CO.forEach((L) => { if (L.length < 2) return; x.beginPath(); L.forEach((p, i) => { const X = p[0] + so, Y = p[1] + so * 1.18; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); }); x.stroke(); });
    const lA = aA ? Math.min(aA.h, (cur - aA.y) * 1.4) : 0;
    if (lA > 0 && !va && !this.quieto) { x.beginPath(); x.moveTo(aA.x + so, aA.y + so * 1.18); x.lineTo(aA.x + so, aA.y + so * 1.18 + lA); x.stroke(); }
    else if (lA > 0) { const c = Math.max(.004, Math.cos(canto())), k = aA.w / 660, X = aA.x + so, Y = aA.y + so * 1.18; x.beginPath(); [[330, 0], [660, 700], [605, 700], [330, 116.7], [55, 700], [0, 700]].forEach(([u, v], i) => x[i ? 'lineTo' : 'moveTo'](X + (u - 330) * k * c, Y + v * k)); x.fillStyle = 'rgba(17,17,19,.1)'; x.fill(); }
    // el alambre: un solo grosor, de la primera a la última línea. Cada pieza se traza de una vez, para que los cruces no se carguen
    x.strokeStyle = '#111113'; x.lineWidth = GR;
    CO.forEach((L, i) => { if (L.length < 2) return; x.beginPath(); L.forEach((q, j) => (j ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]))); x.stroke(); if (V[i].ojo) { x.beginPath(); x.arc(L[0][0], L[0][1], 4.5, 0, 7); x.stroke(); } });
    if (lA > 0 && !va && !this.quieto) { x.strokeStyle = '#E0432B'; x.lineWidth = GR; x.beginPath(); x.moveTo(aA.x, aA.y); x.lineTo(aA.x, aA.y + lA); x.stroke(); }
    return true;
  });
  const lt = () => { this.medir(); this.rehacer(); }; if (document.fonts && document.fonts.addEventListener) { document.fonts.addEventListener('loadingdone', lt); this.stop.push(() => document.fonts.removeEventListener('loadingdone', lt)); }
  this.medir(); if (!this.quieto) { window.addEventListener('scroll', this.toca, { passive: true }); this.stop.push(() => window.removeEventListener('scroll', this.toca)); }
}
}`;
export default {css,html,js};
