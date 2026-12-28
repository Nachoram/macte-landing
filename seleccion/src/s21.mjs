// 4 · Cauce. Familia Trazo, en noche. Muchas líneas llegan de todos lados, se enredan y encuentran su cauce: bajan juntas al lado del texto.
// Se abren en tres para las etapas y en dos para los casos; al final queda una sola línea, la decisión, que se abre en los dos lados de la A.
// Las líneas están quietas: lo que avanza es el frente, con un degradado, y por ellas bajan unos pocos puntos muy lentos.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,metodos,GEO,motor} from './trazo-base.mjs';

const N=24;
const css=cssB({f:'#111113',t:'#F3F1EC',g:'#A5A3A0',a:'#FF6A4D',bh:'#E6E3DA'})+`
.tz{overflow-x:clip}.tz>.rio{position:absolute;left:0;right:0;top:0;height:0;overflow:hidden;z-index:0;pointer-events:none}
.rio svg{position:absolute;left:0;top:0;width:100%}.rio path{fill:none;stroke:#F3F1EC;stroke-opacity:.5;stroke-width:1.1;stroke-linecap:round}.rio path.ac{stroke:#FF6A4D;stroke-opacity:1;stroke-width:2.2}
.fr{position:absolute;left:0;right:0;bottom:0;height:200px;background:linear-gradient(rgba(17,17,19,0),#111113)}
.go{position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:#F3F1EC;opacity:0}
.gx{font-size:clamp(44px,5.4vw,82px)!important;line-height:1!important;letter-spacing:-.042em!important}
.g12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px}
.hr{padding:104px 0 0}.hr h1{font-size:clamp(60px,7.9vw,122px);line-height:.95;letter-spacing:-.052em;margin:24px 0 0 -.04em}.hr .ld{margin-top:40px;font-size:20px;line-height:1.5;max-width:23em}.hr .btn{margin-top:36px}
.pb{padding:248px 0 0}.pb .gx,.pb .bj{grid-column:1/8}.bj{margin-top:28px}
.so{padding:312px 0 0}.so .gx,.so .bj,.cm .gx,.ca .gx,.ca .g12 .bj{grid-column:6/13}
.cm{padding:232px 0 0}.et{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 32px;margin-top:220px}.et li{padding-left:104px;min-height:320px}.et .v{font-weight:300;font-size:46px;line-height:1;letter-spacing:-.04em}.et h3{margin-top:20px;font-size:19px;font-weight:600}.et p:not(.v){margin-top:6px;font-size:17px;line-height:1.5;color:#A5A3A0}
.ca{padding:240px 0 0}.ca .g12 .bj{margin-top:20px}.dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 32px;margin-top:220px}.dos li{padding-left:152px;min-height:340px}.dos h3{margin-top:14px;font-size:30px;font-weight:300;line-height:1.12;letter-spacing:-.02em}.dos li>p:last-child{margin-top:16px;max-width:22em;font-size:18px;line-height:1.5}
.dc{padding:256px 0 0}.dc .iz{grid-column:1/6}.dc .de{grid-column:8/13}.dc .de .bj{margin-top:10px}.cf{margin-top:56px}.cf li+li{margin-top:24px}.cf b{display:block;font-weight:600;font-size:18px}.cf span{display:block;margin-top:2px;font-size:16px;color:#A5A3A0}
.co{padding:264px 0 120px}.co .g12{align-items:center}.co .tx{grid-column:1/8}.co h2{font-size:clamp(52px,6.9vw,104px)!important;line-height:.97!important;letter-spacing:-.05em!important}.co .bj{font-size:20px;max-width:24em}.co .bts{margin-top:40px}
.aa{grid-column:9/13;justify-self:end;position:relative;width:100%;max-width:372px;aspect-ratio:660/700}.af{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.2s cubic-bezier(.2,.7,.2,1)}.af.on{opacity:1}
@media(max-width:860px){
.g12{display:block}.gx{font-size:38px!important;line-height:1.04!important}.hr{padding:32px 0 0}.hr h1{font-size:15.4vw}.hr .ld{font-size:18px;margin-top:28px}.hr .btn{margin-top:28px}
.pb,.so,.cm,.ca,.dc,.co .tx{padding-left:0}.pb .ct,.so .ct,.cm .ct,.ca .ct,.dc .ct{padding-left:72px}.pb{padding-top:300px}.bj{margin-top:20px}.so{padding-top:240px}
.cm{padding-top:128px}.et{display:block;margin-top:56px}.et li{padding-left:0;min-height:0}.et li+li{margin-top:56px}.et .v{font-size:42px}
.ca{padding-top:136px}.ca .gx{font-size:34px!important}.dos{display:block;margin-top:56px}.dos li{padding-left:0;min-height:0}.dos li+li{margin-top:56px}.dos h3{font-size:26px}
.dc{padding-top:136px}.dc .de .bj{margin-top:20px}.cf{margin-top:40px}
.co{padding:136px 0 72px}.co .tx{padding-left:72px}.co h2{font-size:46px!important}.co .bj{font-size:18px}.aa{width:240px;margin:136px auto 0}}`;

const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
<div class="rio" ref="{{ rio }}" aria-hidden="true"><svg ref="{{ lin }}" viewBox="0 0 1440 6000">${'<path d="M0 0"></path>'.repeat(N)}<path class="ac" ref="{{ pz }}" d="M0 0"></path></svg><div ref="{{ gotas }}">${'<i class="go"></i>'.repeat(9)}</div><div class="fr" ref="{{ fr }}"></div></div>
${navS(logo(C.hueso,C.bc))}
<section class="hr" ref="{{ hr }}"><div class="ct"><p class="kz">${kicker}</p><h1>Todo encuentra<br>su cauce.</h1><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></section>
<section class="pb"><div class="ct g12" ref="{{ pb }}"><h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p></div></section>
<section class="so"><div class="ct g12" ref="{{ so }}"><h2 class="gx">${solucion.t}</h2><p class="bj">${solucion.p}</p></div></section>
<section class="cm" id="como-trabajamos"><div class="ct"><div class="g12" ref="{{ ch }}"><h2 class="gx">${etapasLead}</h2></div><ol class="et">${etapas.map((e,i)=>`<li ref="{{ e${i} }}"><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><div class="g12" ref="{{ ah }}"><h2 class="gx">${casos.t}</h2><p class="bj gs">${casos.p}</p></div><ul class="dos">${casos.l.map((c,i)=>`<li id="${c.id}" ref="{{ c${i} }}"><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="dc"><div class="ct g12" ref="{{ dc }}"><div class="iz"><h2 class="gx">${decide.t}</h2></div><div class="de"><p class="bj">${decide.p}</p><ul class="cf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></div></section>
<section class="co" id="contacto"><div class="ct g12"><div class="tx" ref="{{ tx }}"><h2>${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}</div><div class="aa" ref="{{ aa }}" aria-hidden="true">${A(C.bc,'af','ref="{{ af }}"').replace('fill="#FF6A4D">','fill="#FF6A4D" stroke="#FF6A4D" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke">')}</div></div></section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','rio','lin','pz','gotas','fr','hr','pb','so','ch','e0','e1','e2','ah','c0','c1','dc','tx','aa','af'],'this.cauce(q);')}
${util}
${metodos(GEO)}
${motor}
cauce(q) {
  const E = this.el, az = (i, j) => this.az(i, j), P = [...E.lin.querySelectorAll('path:not(.ac)')], G = [...E.gotas.children]; let L = [], H = 0, n = 0, fin = 0; this.seguir(q);
  this.medir = () => {
    const R = E.raiz, W = R.clientWidth, mov = W <= 860, b = (k) => this.caja(E[k]); n = mov ? 14 : ${N}; H = R.offsetHeight;
    E.lin.setAttribute('viewBox', '0 0 ' + W + ' ' + H); E.lin.style.height = H + 'px';
    const hr = b('hr'), pb = b('pb'), so = b('so'), ch = b('ch'), e = [b('e0'), b('e1'), b('e2')], ah = b('ah'), c = [b('c0'), b('c1')], dc = b('dc'), tx = b('tx'), a = b('aa');
    const x0 = so.x, S = L = Array.from({ length: n }, () => []), pon = (y, f) => S.forEach((l, i) => l.push([f(i), y]));
    const haz = (i, d) => x0 + i * d, rev = (i, j, u, v) => W * (u + (v - u) * az(i, j)); let corte = null;
    if (!mov) {
      // llegan por la derecha, a distintas alturas, y se enredan
      S.forEach((l, i) => l.push([W + 12, 130 + (hr.h - 130) * (.04 + .8 * az(i, 1)), 1]));
      pon(hr.y + hr.h + 30, (i) => rev(i, 2, .63, .985)); pon(pb.y + pb.h * .28, (i) => rev(i, 3, .62, .97)); pon(pb.y + pb.h * .98, (i) => rev(i, 4, .6, .96));
      // un solo cauce, parejo
      pon(so.y - 20, (i) => haz(i, 9)); pon(ch.y + ch.h + 6, (i) => haz(i, 9));
      // tres etapas: se ordena, va parejo, se abre
      const m = n / 3, g = (i) => Math.floor(i / m), j = (i) => i % m, eh = e[0].h;
      pon(e[0].y + 4, (i) => e[g(i)].x + (g(i) ? j(i) * 7 : az(i, 7) * 70)); pon(e[0].y + eh * .34, (i) => e[g(i)].x + (g(i) === 0 ? az(i, 8) * 66 : j(i) * 7)); pon(e[0].y + eh - 40, (i) => e[g(i)].x + j(i) * (g(i) === 2 ? 10.5 : 7));
      pon(ah.y - 16, (i) => haz(i, 9)); pon(ah.y + ah.h + 6, (i) => haz(i, 9));
      // dos casos
      const h2 = n / 2, k = (i) => i < h2 ? 0 : 1; pon(c[0].y + 4, (i) => c[k(i)].x + (i % h2) * 9); pon(c[0].y + c[0].h - 30, (i) => c[k(i)].x + (i % h2) * 9);
      corte = { i: 7, y0: c[0].y + 96, y1: c[0].y + 196 };
      // una sola línea, y los dos lados de la A
      pon(dc.y - 30, () => W / 2); pon(dc.y + dc.h + 40, () => W / 2);
    } else {
      const y = hr.y + hr.h; S.forEach((l, i) => l.push([W + 12, y + 20 + 150 * az(i, 1), 1]));
      pon(y + 190, (i) => rev(i, 2, .1, .92)); pon(pb.y - 6, (i) => x0 + az(i, 3) * 44); for (let s = 1; s < 5; s++) pon(pb.y + pb.h * s / 4, (i) => x0 + az(i, 3 + s) * 44); pon(pb.y + pb.h + 116, (i) => rev(i, 9, .08, .9));
      pon(so.y - 10, (i) => haz(i, 3.2)); pon(e[0].y - 40, (i) => haz(i, 3.2)); pon(e[0].y + 4, (i) => x0 + az(i, 11) * 44); pon(e[0].y + e[0].h * .5, (i) => x0 + az(i, 12) * 42); pon(e[0].y + e[0].h, (i) => haz(i, 3.2)); pon(e[2].y, (i) => haz(i, 2.2)); pon(e[2].y + e[2].h, (i) => haz(i, 3.7));
      pon(ah.y, (i) => haz(i, 3.2)); pon(c[1].y + c[1].h, (i) => haz(i, 3.2)); corte = { i: 7, y0: c[0].y + 44, y1: c[0].y + 124 };
      pon(dc.y - 16, () => x0 + 20); pon(tx.y + tx.h + 8, () => x0 + 20);
    }
    const ka = a.w / 660, ax = a.x + 330 * ka, m2 = n / 2;
    S.forEach((l, i) => { const izq = i < m2, u = (izq ? m2 - 1 - i : i - m2) / (m2 - 1); l.push([ax, a.y + 1 + 112 * ka * u]); l.push([izq ? a.x + 55 * ka * u : a.x + a.w - 55 * ka * u, a.y + a.h - 1, 2]); });
    fin = a.y + a.h;
    P.forEach((p, i) => {
      if (i >= n) { p.setAttribute('d', 'M0 0'); return; }
      let d = ''; S[i].forEach((v, s, l) => {
        const x = v[0].toFixed(1), y = v[1].toFixed(1); if (!s) { d = 'M' + x + ' ' + y; return; } const u = l[s - 1], dy = (v[1] - u[1]) / 2;
        if (v[2] === 2) d += 'L' + x + ' ' + y;
        else if (u[2] === 1) d += 'C' + (u[0] + (v[0] - u[0]) * .62).toFixed(1) + ' ' + u[1].toFixed(1) + ' ' + x + ' ' + (v[1] - (v[1] - u[1]) * .62).toFixed(1) + ' ' + x + ' ' + y;
        else if (corte && corte.i === i && u[1] < corte.y0 && v[1] > corte.y1 && Math.abs(u[0] - v[0]) < 1) { d += 'L' + x + ' ' + corte.y0.toFixed(1) + 'M' + x + ' ' + corte.y1.toFixed(1) + 'L' + x + ' ' + y; E.pz.setAttribute('d', 'M' + x + ' ' + corte.y0.toFixed(1) + 'V' + corte.y1.toFixed(1)); }
        else d += 'C' + u[0].toFixed(1) + ' ' + (u[1] + dy).toFixed(1) + ' ' + x + ' ' + (v[1] - dy).toFixed(1) + ' ' + x + ' ' + y;
      }); p.setAttribute('d', d);
    });
  };
  this.medir();
  // el frente: baja con la lectura, un poco después
  const t0 = performance.now(); let frente = 0;
  this.figura(E.raiz, (p) => { frente = p * H; E.rio.style.height = p >= 1 ? '100%' : (p * 100).toFixed(3) + '%'; E.fr.style.opacity = p > .97 ? ((1 - p) / .03).toFixed(3) : 1; E.af.classList.toggle('on', p >= 1 || frente > fin + 60); }, { k: .09, meta: () => { const vh = window.innerHeight, y = window.scrollY; if (y + vh >= document.documentElement.scrollHeight - 4) return 1; return this.cl((y + vh * 1.06) / H) * this.sm((performance.now() - t0 + 60) / 2600); } });
  // puntos que bajan por el cauce, siempre a la misma velocidad
  const equis = (l, y) => { for (let s = 1; s < l.length; s++) { const u = l[s - 1], v = l[s]; if (y > v[1]) continue; if (y < u[1] || u[2] === 1) return null; if (v[2] === 2) return u[0] + (v[0] - u[0]) * (y - u[1]) / (v[1] - u[1]); let a = 0, b = 1; const r = (y - u[1]) / (v[1] - u[1]); for (let k = 0; k < 14; k++) { const t = (a + b) / 2; if (1.5 * t * (1 - t) * (1 - t) + 1.5 * t * t * (1 - t) + t * t * t < r) a = t; else b = t; } return u[0] + (v[0] - u[0]) * (3 * a * a - 2 * a * a * a); } return null; };
  this.latir(E.raiz, (t) => { if (t < 3) this.pide(); if (this.fijo) return; G.forEach((g, i) => { const D = H * .94, y = (i / G.length * D + t * 72) % D, vta = Math.floor((i / G.length * D + t * 72) / D), x = L.length ? equis(L[(i * 5 + vta * 3 + 2) % n], y) : null; if (x === null) { g.style.opacity = 0; return; } g.style.opacity = .95; g.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; }); });
  this.pide();
}
}`;
export default {css,html,js};
