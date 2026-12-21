// 2 · Horizonte. Familia Trazo. La línea nunca deja de ser horizontal: cruza la pantalla de borde a borde en cada sección y cuenta el estado del trabajo.
// Portada: ruido a la izquierda, calma a la derecha; al bajar, la calma avanza. Papeles: del horizonte se levantan hojas, todas distintas.
// Solución: las mismas hojas, parejas. Etapas: el pulso se ordena, se repite igual y crece sin cambiar de ritmo.
// Casos: a la cadena de títulos le falta una pieza y se completa; cientos de causas iguales. Decide: sobre la línea en calma, una firma.
// Cierre: la A se levanta del horizonte y el suelo se vuelve negro.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,metodos,GEO,FIG,motor} from './trazo-base.mjs';

const css=cssB()+`
.tz{text-align:center}.tz .bj{margin-left:auto;margin-right:auto}
.hz{position:relative;width:100%}.hz>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.hz>svg path{fill:none;stroke:#111113;stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}.hz>svg path.ac{stroke:#E0432B;stroke-width:2}
.hr{padding:32px 0 128px}.hr h1{font-size:clamp(56px,9.6vw,148px);line-height:.94;letter-spacing:-.055em;margin-top:20px}.hr .hz{height:288px;margin-top:8px}.hr .ld{font-size:20px;line-height:1.5;max-width:25em;margin:24px auto 0}.hr .btn{margin-top:32px}
.gx{font-size:clamp(44px,6.4vw,96px)!important;line-height:.98!important;letter-spacing:-.045em!important;max-width:11em;margin-left:auto;margin-right:auto}
.pb{padding:96px 0 0}.pb .bj{margin-top:32px}.pb .hz{height:300px;margin-top:40px}
.so{padding:184px 0 0}.so .bj{margin-top:32px}.so .hz{height:200px;margin-top:56px}
.cm{padding:200px 0 0}.et{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:24px}.et .hz{height:260px}.et .v{margin-top:40px;font-weight:300;font-size:52px;line-height:1;letter-spacing:-.04em}.et h3{margin-top:16px;font-size:19px;font-weight:600}.et p:not(.v){margin:6px auto 0;padding:0 24px;max-width:22em;font-size:17px;line-height:1.5;color:#6B6A68}
.ca{padding:216px 0 0}.ca>.ct .bj{margin-top:24px}.dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:40px}.dos .hz{height:180px}.dos .kz{margin-top:40px}.dos h3{margin-top:12px;font-size:26px;font-weight:600;padding:0 24px}.dos li>p:last-child{margin:10px auto 0;max-width:26em;padding:0 24px}
.dc{padding:216px 0 0}.dc .bj{margin-top:32px}.dc .hz{height:300px;margin-top:40px}
.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:64px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin:4px auto 0;font-size:16px;color:#6B6A68;max-width:18em}
.co{padding:216px 0 0}.co .bj{margin-top:32px;font-size:20px}.co .bts{margin-top:40px;justify-content:center}.co .gx{font-size:clamp(52px,8.4vw,128px)!important}
.co .hz{height:560px;margin-top:40px}.aa{position:absolute;left:50%;bottom:0;width:396px;margin-left:-198px;aspect-ratio:660/700}.af{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.2s cubic-bezier(.2,.7,.2,1)}.af.on{opacity:1}
.sue{background:#111113;color:#F3F1EC;text-align:left}.sue .pie{padding-top:88px}.sue .pie .ds,.sue .pie .cp{color:#A5A3A0}.sue a:focus-visible{outline-color:#FF6A4D}
@media(max-width:860px){
.hr{padding:24px 0 88px}.hr h1{font-size:17vw}.hr .hz{height:220px}.hr .ld{font-size:18px}.gx{font-size:46px!important}
.pb{padding-top:56px}.pb .hz{height:230px}.so{padding-top:128px}.so .hz{height:150px;margin-top:40px}
.cm{padding-top:136px}.et{display:block}.et .hz{height:190px}.et li+li{margin-top:56px}.et .v{margin-top:28px;font-size:46px}
.ca{padding-top:144px}.dos{display:block;margin-top:24px}.dos .hz{height:150px}.dos .kz{margin-top:28px}.dos li+li{margin-top:40px}
.dc{padding-top:144px}.dc .hz{height:210px}.cf{display:block;margin-top:48px}.cf li+li{margin-top:28px}
.co{padding-top:144px}.co .gx{font-size:58px!important}.co .hz{height:380px}.aa{width:240px;margin-left:-120px}.sue .pie{padding-top:56px}}`;

const hz=(k,extra='',lbl='')=>`<div class="hz" ref="{{ b${k} }}" ${lbl?`role="img" aria-label="${lbl}"`:'aria-hidden="true"'}><svg ref="{{ s${k} }}" viewBox="0 0 1440 300" preserveAspectRatio="none"><path ref="{{ p${k} }}" d="M0 0"></path>${extra}</svg></div>`;
const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${navS(logo(C.negro,C.b))}
<section class="hr"><div class="ct"><p class="kz">${kicker}</p><h1>Del ruido<br>a la calma.</h1></div>${hz('H')}<div class="ct"><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></section>
<section class="pb"><div class="ct"><h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p></div>${hz('P','','Hojas de todos los tamaños se levantan de la línea')}</section>
<section class="so"><div class="ct"><h2 class="gx">${solucion.t}</h2><p class="bj">${solucion.p}</p></div>${hz('S','','Las mismas hojas, ahora parejas')}</section>
<section class="cm" id="como-trabajamos"><div class="ct"><h2>${etapasLead}</h2></div><ol class="et">${etapas.map((e,i)=>`<li>${hz('E'+i)}<p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></section>
<section class="ca" id="casos"><div class="ct"><h2>${casos.t}</h2><p class="bj gs">${casos.p}</p></div><ul class="dos">${casos.l.map((c,i)=>`<li id="${c.id}">${hz('C'+i,i?'':'<path class="ac" ref="{{ pz }}" d="M0 0"></path>',i?'Muchas causas iguales, una tras otra':'Una cadena de inscripciones a la que le falta una pieza, que se completa')}<p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></section>
<section class="dc"><div class="ct"><h2 class="gx">${decide.t}</h2><p class="bj">${decide.p}</p></div>${hz('F','','Una firma sobre la línea')}<div class="ct"><ul class="cf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct"><h2 class="gx">${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}</div><div class="hz" ref="{{ bA }}" aria-hidden="true"><svg ref="{{ sA }}" viewBox="0 0 1440 560" preserveAspectRatio="none"><path ref="{{ pA }}" d="M0 0"></path></svg><div class="aa" ref="{{ aa }}">${A(C.b,'af','ref="{{ af }}"').replace('fill="#E0432B">','fill="#E0432B" stroke="#E0432B" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke">')}</div></div></section>
<div class="sue">${pieS(logo(C.hueso,C.bc))}</div>
</div>`;

const ks=['H','P','S','E0','E1','E2','C0','C1','F','A'];
const js=`class Component extends DCLogic {
${cab2(['raiz',...ks.flatMap(k=>['b'+k,'s'+k,'p'+k]),'pz','aa','af'],'this.lineas(q);')}
${util}
${metodos(GEO)}
${metodos({fir:FIG.fir})}
${motor}
lineas(q) {
  const E = this.el, az = (i, j) => this.az(i, j), D = {}; this.seguir(q);
  // cada franja mide su caja; todo se dibuja en píxeles para que el grosor de la línea sea siempre el mismo
  this.medir = () => { ['H','P','S','E0','E1','E2','C0','C1','F','A'].forEach((k) => { const b = E['b' + k], w = b.clientWidth, h = b.clientHeight; D[k] = { w, h, m: E.raiz.clientWidth < 860 }; E['s' + k].setAttribute('viewBox', '0 0 ' + w + ' ' + h); }); };
  this.medir();
  const muestra = (k, y, paso) => { const d = D[k], n = Math.ceil(d.w / paso); let s = ''; for (let i = 0; i <= n; i++) { const x = Math.min(d.w, i * paso); s += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y(x).toFixed(1); } E['p' + k].setAttribute('d', s); };
  const ruido = (x, t) => (.46 * Math.sin(x * .121 + t * .8) + .36 * Math.sin(x * .213 - t * 1.1 + 1) + .3 * Math.sin(x * .047 + t * .5 + 2) + .2 * Math.sin(x * .291 + t * .9 + .5)) * (.6 + .4 * Math.sin(x * .017 + 1.2) * Math.sin(x * .0093 + t * .16));
  // portada: el ruido tiembla despacio y la calma avanza hacia la izquierda al bajar
  let pH = 0, tH = 0, enH = q || this.lam ? 1 : 0;
  const portada = () => { const d = D.H, c = .66 - pH * 1.05, A0 = d.h * .47, hasta = d.w * enH; muestra('H', (x) => { const u = x / d.w; return d.h * .5 - A0 * (1 - this.sm((u - c + .5) / .5)) * this.sm(u / .03 + .25) * ruido(x * (d.m ? 1.5 : 1), tH); }, 1.5); E.pH.style.strokeDasharray = enH < 1 ? '1' : 'none'; if (enH < 1) { E.pH.setAttribute('pathLength', '1'); E.pH.style.strokeDashoffset = (1 - enH).toFixed(4); } else E.pH.style.strokeDashoffset = '0'; };
  this.figura(E.bH, (p) => { enH = this.quieto ? 1 : this.sm(p); portada(); }, { intro: 2200, espera: 150 });
  if (!this.quieto) this.figura(E.bH, (p) => { pH = p; portada(); }, { meta: () => this.cl(window.scrollY / 640) });
  this.latir(E.bH, (t) => { tH = t; portada(); });
  // hojas sobre el horizonte: r = 0 cada una a su manera; r = 1 todas iguales. alto(i) de 0 a 1 las levanta
  const hojas = (k, alto, orden, H1, H0) => {
    const d = D[k], n = Math.round(d.w / (d.m ? 21 : 33)), y0 = d.h - 2, W = [], G = []; let s = 0;
    for (let i = 0; i < n; i++) { const a = 9 + az(i, 3) * 24, g = 3 + az(i, 7) * 20; W.push(a); G.push(g); s += a + g; }
    let x = 0, p = 'M0 ' + y0; const e = d.w / s, m = d.w / n;
    for (let i = 0; i < n; i++) {
      const r = orden(i / n), u = alto(i / n), x0 = x * e + (m * i + m * .25 - x * e) * r, w = W[i] * e + (m * .5 - W[i] * e) * r, h = (H0 * (.18 + .82 * Math.pow(az(i, 11), 1.25)) * (1 - r) + H1 * r) * u, l = (az(i, 5) - .5) * 20 * (1 - r) * u;
      p += 'L' + x0.toFixed(1) + ' ' + y0 + 'L' + (x0 + l).toFixed(1) + ' ' + (y0 - h).toFixed(1) + 'L' + (x0 + w + l).toFixed(1) + ' ' + (y0 - h + l * .25).toFixed(1) + 'L' + (x0 + w).toFixed(1) + ' ' + y0; x += W[i] + G[i];
    }
    E['p' + k].setAttribute('d', p + 'L' + d.w + ' ' + y0);
  };
  this.figura(E.bP, (p) => hojas('P', (u) => this.sm((p * 1.5 - u) / .5), () => 0, 0, D.P.h * .94), { a: .95, b: .8 });
  this.figura(E.bS, (p) => hojas('S', () => 1, (u) => this.sm((p * 1.6 - u) / .6), D.S.h * .46, D.S.h * .94), { a: .86, b: .56 });
  // etapas: un mismo pulso. Ordena: de irregular a parejo. Automatiza: siempre igual. Crece: más alto, al mismo ritmo
  const ola = (x, w, t) => (1 - Math.cos(x / w * Math.PI * 2 * 8 - t * .7)) / 2;
  const et = [(x, w, h, t) => { const m = this.sm((x / w - .12) / .72), z = this.cl(.42 + .62 * ruido(x * 1.1 + 40, t * .5)); return h * (.8 * z * (1 - m) + .2 * ola(x, w, t) * m); }, (x, w, h, t) => h * .2 * ola(x, w, t), (x, w, h, t) => h * (.2 + .7 * Math.pow(this.sm(x / w * .96), 1.3)) * ola(x, w, t)];
  et.forEach((f, i) => { const k = 'E' + i; let p = this.quieto ? 1 : 0, t = 0; const dib = () => { const d = D[k]; muestra(k, (x) => d.h - 2 - f(x, d.w, d.h, t) * this.sm((p * 1.4 - x / d.w * .4)), 3); }; this.figura(E['b' + k], (v) => { p = v; dib(); }, { a: .95, b: .74 }); this.latir(E['b' + k], (v) => { t = v; dib(); }); });
  // títulos: la cadena de inscripciones y la pieza que falta
  this.figura(E.bC0, (p) => {
    const d = D.C0, y = d.h - 2, n = 7, f = 4, m = d.w / (n + 1), w = m * .5, h = d.h * .3; let s = 'M0 ' + y;
    for (let i = 0; i < n; i++) { const x = m * (i + .75); if (i === f) { s += 'M' + (x + w) + ' ' + y; continue; } s += 'L' + x + ' ' + y + 'L' + x + ' ' + (y - h) + 'L' + (x + w) + ' ' + (y - h) + 'L' + (x + w) + ' ' + y; if (i === f - 1) s += 'L' + m * (f + .75) + ' ' + y; }
    E.pC0.setAttribute('d', s + 'L' + d.w + ' ' + y);
    const u = this.sm((p - .35) / .65), x = m * (f + .75), dy = -(1 - u) * d.h * .55; E.pz.setAttribute('d', 'M' + x + ' ' + (y + dy) + 'L' + x + ' ' + (y - h + dy) + 'L' + (x + w) + ' ' + (y - h + dy) + 'L' + (x + w) + ' ' + (y + dy)); E.pz.style.opacity = this.sm((p - .2) / .3);
  }, { a: .9, b: .6 });
  // fraude: muchas causas iguales
  this.figura(E.bC1, (p) => { const d = D.C1, y = d.h - 2, n = d.m ? 34 : 52, m = d.w / n, w = m * .46, h = d.h * .3; let s = 'M0 ' + y; for (let i = 0; i < n; i++) { const x = m * (i + .27), a = h * this.sm((p * 1.5 - i / n) / .5); s += 'L' + x.toFixed(1) + ' ' + y + 'L' + x.toFixed(1) + ' ' + (y - a).toFixed(1) + 'L' + (x + w).toFixed(1) + ' ' + (y - a).toFixed(1) + 'L' + (x + w).toFixed(1) + ' ' + y; } E.pC1.setAttribute('d', s + 'L' + d.w + ' ' + y); }, { a: .9, b: .6 });
  // decide: la línea en calma, la firma y otra vez la línea. Cierre: la A se levanta del horizonte
  const trazo = (P, seg) => { P.setAttribute('d', seg.map((g, i) => (i ? '' : 'M' + g[0].toFixed(1) + ' ' + g[1].toFixed(1)) + 'C' + g.slice(2).map((v) => v.toFixed(1)).join(' ')).join('')); P.setAttribute('pathLength', '1'); };
  const corre = (P, p) => { P.style.strokeDasharray = p >= 1 ? 'none' : p.toFixed(4) + ' 2'; P.style.visibility = p < .001 ? 'hidden' : 'visible'; };
  this.figura(E.bF, (p) => { const d = D.F, k = Math.min(d.w * .8, 620) / 480, x0 = (d.w - 480 * k) / 2, y0 = d.h - 2 - 152 * k * .98, F = this.fir().map((v) => [x0 + v[0] * k, y0 + v[1] * k]); const a = [[0, F[0][1]], [x0 * .5, F[0][1]]].concat(F, [[x0 + 480 * k + x0 * .35, F[F.length - 1][1]], [d.w, F[F.length - 1][1]]]); trazo(E.pF, this.cr(a)); corre(E.pF, p); }, { a: .84, b: .5 });
  this.figura(E.bA, (p) => { const d = D.A, w = E.aa.clientWidth, h = w * 700 / 660, x = (d.w - w) / 2, y = d.h - 1; trazo(E.pA, this.cr([[0, y, 1], [x, y, 1], [x + w / 2, y - h + 2.5, 1], [x + w, y, 1], [d.w, y, 1]])); corre(E.pA, p); E.af.classList.toggle('on', p > .93); }, { a: .84, b: .84 });
  this.pide();
}
}`;
export default {css,html,js};
