// 8 · Relieve. Familia Trazo. Un mapa: las curvas de nivel rodean cada texto como el agua a una isla y el camino se marca a medida que se lee.
// Papeles: terreno quebrado. Solución: el terreno se suaviza. Etapas: una cumbre pareja, la misma cumbre repetida, una más alta.
// Decide: la cima. Cierre: las curvas toman la forma de la A y la rodean. Las curvas se calculan en vivo (cuadros marchantes) y respiran muy lento.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cssF,fondo,cab2,util,motor,extra,extra2,GEO,metodos} from './trazo-base.mjs';

const css=cssB({f:'#E6E3DA'})+cssF+`
.gx{font-size:clamp(46px,5.9vw,90px)!important;line-height:.99!important;letter-spacing:-.045em!important}.gs{color:#57565a}.kz,.pie .ds,.pie .cp{color:#57565a!important}
.ru{position:absolute;left:0;top:0;width:100%;height:0;overflow:hidden;z-index:0!important;pointer-events:none}.ru svg{position:absolute;left:0;top:0;width:100%}.ru path{fill:none;stroke:#E0432B;stroke-width:3;stroke-linecap:round;stroke-dasharray:.1 10}.ru circle{fill:#E6E3DA;stroke:#E0432B;stroke-width:2.5}
.ab{width:fit-content;max-width:100%}.bj{margin-top:28px}
.hr{padding:96px 0 0;min-height:780px}.hr h1{font-size:clamp(68px,9.6vw,150px);line-height:.93;letter-spacing:-.058em;margin-left:-.045em}.hr .ld{margin-top:36px;font-size:20px;line-height:1.5;max-width:23em}.hr .btn{margin-top:36px}
.pb{padding:176px 0 0}.pb .ab{margin-left:auto}
.so{padding:376px 0 0}
.cm{padding:328px 0 0}.cm .hh{margin-left:auto}.et{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 72px;margin-top:408px}.et .v{font-weight:300;font-size:clamp(44px,4.4vw,66px);line-height:1;letter-spacing:-.045em}.et h3{margin-top:16px;font-size:19px;font-weight:600}.et p:not(.v){margin-top:4px;font-size:17px;line-height:1.5;max-width:19em}
.ca{padding:296px 0 0}.ca .bj{margin-top:20px}.dos li{width:fit-content;max-width:100%}.dos{margin-top:176px}.dos li:nth-child(2){margin:120px 0 0 auto}.dos h3{font-weight:300;font-size:clamp(32px,3.6vw,54px);line-height:1.04;letter-spacing:-.035em;margin-top:16px}.dos li>p:last-child{margin-top:18px;max-width:25em}
.dc{padding:480px 0 0}.dc .ab{margin:0 auto}.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:72px;margin-top:216px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;max-width:18em}
.co{padding:328px 0 216px}.co .ct{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;align-items:end}.co .ab{grid-column:1/8}.co h2{font-size:clamp(52px,6.9vw,104px)!important;line-height:.96!important;letter-spacing:-.05em!important}.co .bj{font-size:20px;max-width:23em}.co .bts{margin-top:36px}
.aa{grid-column:9/13;justify-self:end;margin-right:48px;width:100%;max-width:300px;aspect-ratio:660/700}.aa svg{width:100%;height:100%;opacity:0;transition:opacity 1.2s cubic-bezier(.2,.7,.2,1)}.aa svg.on{opacity:1}
@media(max-width:860px){.tz h2 br{display:none}
.gx{font-size:44px!important}.hr{padding:64px 0 0;min-height:900px}.hr h1{font-size:18vw}.hr .ld{font-size:18px;margin-top:28px}.hr .btn{margin-top:28px}.bj{margin-top:20px}
.pb{padding-top:40px}.so{padding-top:264px}.cm{padding-top:232px}.et{display:block;margin-top:312px}.et li+li{margin-top:312px}.et .v{font-size:52px}
.ca{padding-top:232px}.dos{margin-top:128px}.dos li:nth-child(2){margin-top:112px}.dos h3{font-size:32px}.dc{padding-top:392px}.cf{display:block;margin-top:128px}.cf li+li{margin-top:32px}
.co{padding:232px 0 136px}.co .ct{display:block}.co h2{font-size:54px!important}.co .bj{font-size:18px}.aa{width:190px;margin:184px auto 0}}`;

const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${fondo(9)}
<div class="ru" ref="{{ ru }}" aria-hidden="true"><svg ref="{{ sv }}" viewBox="0 0 1440 6000"><path ref="{{ pa }}" d="M0 0"></path>${'<circle r="0"></circle>'.repeat(8)}</svg></div>
${navS(logo(C.negro,C.b))}
<section class="hr" ref="{{ hr }}"><div class="ct"><div class="ab" ref="{{ h }}"><h1>Conocer<br>el terreno.</h1><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></div></section>
<section class="pb"><div class="ct"><div class="ab" ref="{{ p }}"><h2 class="gx">Cada semana llegan <br>cientos de papeles.</h2><p class="bj">${problema.p}</p></div></div></section>
<section class="so"><div class="ct"><div class="ab" ref="{{ s }}"><h2 class="gx">Construimos el sistema <br>que los ordena.</h2><p class="bj">${solucion.p}</p></div></div></section>
<section class="cm" id="como-trabajamos"><div class="ct"><div class="ab hh" ref="{{ c }}"><h2 class="gx">Partimos de cómo <br>ya trabaja tu equipo.</h2></div><ol class="et">${etapas.map((e,i)=>`<li ref="{{ e${i} }}"><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><div class="ab" ref="{{ ch }}"><h2 class="gx">Ya lo hicimos <br>para dos equipos.</h2><p class="bj gs">${casos.p}</p></div><ul class="dos">${casos.l.map((c,i)=>`<li id="${c.id}" ref="{{ k${i} }}"><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t.replace('masiva por','masiva<br>por')}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="dc"><div class="ct"><div class="ab" ref="{{ d }}"><h2 class="gx">Al final, <br>decide el abogado.</h2><p class="bj">${decide.p}</p></div><ul class="cf" ref="{{ cf }}">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct"><div class="ab" ref="{{ co }}"><h2>${contacto.t.replace('repite en','repite <br>en')}</h2><p class="bj">${contacto.p}</p>${botones()}</div><div class="aa" ref="{{ aa }}">${A(C.b,'af','ref="{{ af }}"')}</div></div></section>
${pieS(logo(C.negro,C.b)).replace('class="pie"','class="pie" ref="{{ pie }}"')}
</div>`;

const T=['h','p','s','c','e0','e1','e2','ch','k0','k1','d','cf','co'];
const js=`class Component extends DCLogic {
${cab2(['raiz','fo','ru','sv','pa','hr','aa','af','pie',...T],'this.mapa(q);')}
${util}
${metodos(GEO)}
${motor}
${extra}
${extra2}
mapa(q) {
  const E = this.el, R = E.raiz, TB = new Float32Array(65536); for (let i = 0; i < 65536; i++) TB[i] = this.az(i % 256, i >> 8) * 2 - 1; this.seguir(q);
  const no = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), p = i & 255, r = (i + 1) & 255, s = (j & 255) << 8, w = ((j + 1) & 255) << 8; return (TB[p + s] * (1 - a) + TB[r + s] * a) * (1 - b) + (TB[p + w] * (1 - a) + TB[r + w] * a) * b; };
  let B = [], C = [], O = null, Z = {}, H = 0; const m = this.raton(); let suave = this.quieto ? 1 : 0;
  this.medir = () => {
    const W = R.clientWidth, mov = W <= 860, b = (k) => this.caja(E[k]), px = mov ? 26 : 44, py = mov ? 26 : 40; H = R.offsetHeight;
    B = ${JSON.stringify([...T,'pie'])}.map((k) => { const r = b(k); return { x0: r.x - px, x1: r.x + r.w + px, y0: r.y - py, y1: r.y + r.h + py }; }); const pi = B[B.length - 1]; pi.x0 = -99; pi.x1 = W + 99; pi.y1 += 400; B.push({ x0: -99, x1: W + 99, y0: -200, y1: mov ? 74 : 92 });
    const h = b('h'), p = b('p'), s = b('s'), e = [b('e0'), b('e1'), b('e2')], d = b('d'), a = b('aa'), k = b('k0'), c = b('c');
    // cumbres: [x, y, radio x, radio y, alto]
    C = mov ? [[W * .66, h.y + h.h + 230, 210, 190, 1.15], [W * .2, s.y - 130, 150, 110, .5], ...e.map((r, i) => i === 1 ? null : [W * (i ? .56 : .5), r.y - 158, i ? 200 : 128, i ? 150 : 118, i ? 1.25 : .8]).filter(Boolean), [e[1].x + 50, e[1].y - 158, 48, 62, .78], [e[1].x + 171, e[1].y - 158, 48, 62, .78], [e[1].x + 292, e[1].y - 158, 48, 62, .78], [W * .5, d.y - 200, 170, 150, 1.1]]
      : [[W * .79, h.y + h.h * .56, 400, 330, 1.35], [W * .9, s.y + 60, 300, 260, .7], [W * .14, c.y - 20, 300, 260, .6], [e[0].x + 150, e[0].y - 208, 165, 150, .85], [e[1].x + 20, e[1].y - 200, 64, 72, .74], [e[1].x + 170, e[1].y - 200, 64, 72, .74], [e[1].x + 320, e[1].y - 200, 64, 72, .74], [e[2].x + 170, e[2].y - 236, 250, 205, 1.5], [W * .78, k.y + 60, 300, 230, .7], [W * .2, k.y + k.h + 280, 260, 210, .6], [W * .5, d.y - 250, 330, 200, 1.3]];
    O = { x: a.x + a.w / 2, y: a.y, w: a.w / 2, h: a.h }; Z = { q0: h.y + h.h * .9, q1: p.y, q2: p.y + p.h, q3: s.y - 40, a0: a.y - (mov ? 170 : 330) };
    // el camino: rodea los textos por el lado libre y pasa por las cumbres
    const I = (x, y) => [x, y], cl = b('cf'), co = b('co'), k1 = b('k1'), L = mov ? [I(W + 20, h.y + h.h + 60), C[0], I(W * .1, p.y - 40), I(W * .035, p.y + p.h * .5), I(W * .4, p.y + p.h + 110), I(W * .965, s.y + s.h * .5), I(W * .6, s.y + s.h + 120), I(W * .035, c.y + 60), [C[2][0], C[2][1]], I(W * .965, e[0].y + 80), [C[5][0], C[5][1]], I(W * .035, e[1].y + 90), [C[3][0], C[3][1]], I(W * .965, e[2].y + 80), I(W * .4, k.y - 60), I(W * .965, k1.y), [C[7][0], C[7][1]], I(W * .035, d.y + d.h * .5), I(W * .6, cl.y - 64), I(W * .965, cl.y + 120), I(W * .965, co.y + 60), I(O.x, O.y - 34)]
      : [I(W + 30, h.y - 50), C[0], I(W * .62, p.y - 96), I(W * .2, p.y + p.h * .4), I(W * .42, p.y + p.h + 130), I(W * .78, s.y - 60), I(W * .82, s.y + s.h * .7), I(W * .4, s.y + s.h + 170), I(W * .22, c.y + c.h * .8), [C[3][0], C[3][1]], [C[5][0], C[5][1]], [C[7][0], C[7][1]], I(W * .955, e[2].y + 60), I(W * .7, b('ch').y + 40), I(W * .62, k.y + k.h * .5), I(W * .4, k1.y + 60), I(W * .2, k1.y + k1.h + 40), [C[10][0], C[10][1]], I(W * .87, d.y + d.h * .4), I(W * .8, cl.y - 90), I(W * .955, cl.y + 60), I(W * .8, co.y - 150), I(O.x, O.y - 40)];
    const s2 = this.cr(L), hitos = mov ? [1, 8, 10, 12, 16] : [1, 9, 10, 11, 17]; E.sv.setAttribute('viewBox', '0 0 ' + W + ' ' + H); E.sv.style.height = H + 'px';
    // el camino pasa por debajo de los textos: ahí se corta
    let dd = '', ab = false; s2.forEach((g) => { for (let j = 0; j < 40; j++) { const u = j / 40, v = 1 - u, X = v * v * v * g[0] + 3 * v * v * u * g[2] + 3 * v * u * u * g[4] + u * u * u * g[6], Y = v * v * v * g[1] + 3 * v * v * u * g[3] + 3 * v * u * u * g[5] + u * u * u * g[7], d9 = B.some((r) => X > r.x0 + px - 14 && X < r.x1 - px + 14 && Y > r.y0 + py - 14 && Y < r.y1 - py + 14); if (d9) { ab = false; continue; } dd += (ab ? 'L' : 'M') + X.toFixed(1) + ' ' + Y.toFixed(1); ab = true; } }); E.pa.setAttribute('d', dd); [...E.sv.querySelectorAll('circle')].forEach((n, i) => { const v = hitos[i] === undefined ? null : L[hitos[i]]; n.setAttribute('r', v ? 7 : 0); if (v) { n.setAttribute('cx', v[0]); n.setAttribute('cy', v[1]); } });
    this.tejer();
  };
  const alto = (x, y, t, b, c, mz) => {
    const q = y > Z.q0 && y < Z.q3 ? this.sm((y - Z.q0) / (Z.q1 - Z.q0)) * (1 - suave * this.sm((y - Z.q2) / (Z.q3 - Z.q2))) : 0;
    let f = .42 * no(x / 390 + t * .012, y / 330 + 7) + .16 * no(x / 170 + 31, y / 150 - t * .016); if (q > 0) f += q * (.62 * no(x / 105 + 5, y / 82 + t * .02) + .3 * no(x / 48, y / 42 + 11));
    for (const k of c) { const u = (x - k[0]) / k[2], v = (y - k[1]) / k[3], r = u * u + v * v; if (r < 5) f += k[4] * Math.exp(-1.35 * r); }
    if (mz > .01) { const u = x - m.x, v = y - m.y, r = (u * u + v * v) / 19000; if (r < 5) f += .5 * mz * Math.exp(-r); }
    if (O && y > Z.a0) { const w = this.sm((y - Z.a0) / 220), u = Math.abs(x - O.x), v = y - O.y, l = Math.hypot(O.w, O.h), nx = O.h / l, ny = -O.w / l; let ds = Math.max(u * nx + v * ny, v - O.h); if (v < 0 && u * O.w + v * O.h < 0) ds = Math.hypot(u, v); else if (v > O.h && u > O.w) ds = Math.hypot(u - O.w, v - O.h); const k = w * Math.exp(-Math.max(0, ds) / 210); f = f * (1 - k) + (1.45 - ds / 150) * k; }
    for (const r of b) { const dx = Math.max(r.x0 - x, 0, x - r.x1), dy = Math.max(r.y0 - y, 0, y - r.y1); if (dx > 100 || dy > 100) continue; const s = this.sm(1 - Math.hypot(dx, dy) / 96); f = f * (1 - s) - .03 * s; }
    return f;
  };
  const dib = (x, W, y0, y1, t) => {
    const mv = m.paso(), P = W <= 860 ? 8 : 10, nx = Math.ceil(W / P) + 1, ny = Math.ceil((y1 - y0) / P) + 1, b = B.filter((r) => r.y1 + 100 > y0 && r.y0 - 100 < y1), c = C.filter((k) => k[1] + k[3] * 2.3 > y0 && k[1] - k[3] * 2.3 < y1), F = new Float32Array(nx * ny), D = .088;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[j * nx + i] = alto(i * P, y0 + j * P, t, b, c, m.a) / D;
    const A1 = new Path2D(), A2 = new Path2D();
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const o = j * nx + i, a = F[o], e = F[o + 1], g = F[o + nx + 1], h = F[o + nx], lo = Math.min(a, e, g, h), hi = Math.max(a, e, g, h); if (Math.floor(lo) === Math.floor(hi)) continue; const X = i * P, Y = y0 + j * P;
      for (let l = Math.floor(lo) + 1; l <= hi; l++) {
        const z = []; if ((a < l) !== (e < l)) z.push(X + P * (l - a) / (e - a), Y); if ((e < l) !== (g < l)) z.push(X + P, Y + P * (l - e) / (g - e)); if ((h < l) !== (g < l)) z.push(X + P * (l - h) / (g - h), Y + P); if ((a < l) !== (h < l)) z.push(X, Y + P * (l - a) / (h - a));
        const p = l % 5 === 0 ? A2 : A1; for (let u = 0; u + 3 < z.length; u += 4) { p.moveTo(z[u], z[u + 1]); p.lineTo(z[u + 2], z[u + 3]); }
      }
    }
    x.lineCap = 'round'; x.strokeStyle = 'rgba(17,17,19,.5)'; x.lineWidth = .9; x.stroke(A1); x.strokeStyle = 'rgba(17,17,19,.92)'; x.lineWidth = 1.5; x.stroke(A2); return true;
  };
  this.mosaico(E.fo, dib); this.medir(); const t0 = performance.now();
  this.figura(R, (p) => { E.ru.style.height = p >= 1 ? '100%' : (p * 100).toFixed(3) + '%'; }, { k: .08, meta: () => { const y = window.scrollY, v = window.innerHeight; if (y + v >= document.documentElement.scrollHeight - 4) return 1; return this.cl((y + v * .72) / H) * this.sm((performance.now() - t0) / 2200 + .02); } });
  if (!this.quieto) this.latir(E.hr, (t) => { if (t < 3) this.pide(); });
  this.figura(E.s, (p) => { suave = this.ez(p); }, { a: 1.05, b: .6, h: .1, k: .07 });
  this.figura(E.aa, (p) => E.af.classList.toggle('on', p > .55), { a: .95, b: .6 });
  this.pide();
}
}`;
export default {css,html,js};
