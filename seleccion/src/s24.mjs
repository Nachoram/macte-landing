// 7 · Cuerda. Familia Trazo, en noche. La página es un instrumento: catorce cuerdas, de la más gruesa a la más fina, y el texto es el puente.
// Las cuerdas llegan hasta cada línea de texto y siguen debajo. Se pulsan con el puntero (o solas, al llegar a cada sección) y vuelven al silencio.
// Papeles: están flojas, cada una por su lado. Solución: se tensan. Automatiza: el mismo arpegio se repite. Crece: entre cuerda y cuerda aparece otra.
// Cierre: las cuerdas terminan sobre los dos lados de la A.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cssF,fondo,cab2,util,motor,extra,extra2} from './trazo-base.mjs';

const css=cssB({f:'#111113',t:'#F3F1EC',g:'#A5A3A0',a:'#FF6A4D',bh:'#E6E3DA'})+cssF+`
.gx{font-size:clamp(48px,6.4vw,96px)!important;line-height:1!important;letter-spacing:-.045em!important}
.g12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px}.bj{max-width:23em}
.hr{padding:232px 0 0}.hr h1{font-size:clamp(76px,11.6vw,182px);line-height:.98;letter-spacing:-.06em;margin-left:-.05em}.hr .g12{margin-top:216px;align-items:end}.hr .ld{grid-column:1/6;font-size:20px;line-height:1.5}.hr .bt{grid-column:9/13;justify-self:end}
.pb{padding:344px 0 0}.pb .gx{grid-column:4/13}.pb .bj{grid-column:9/13;margin-top:120px}
.so{padding:400px 0 0}.so .gx{grid-column:1/11}.so .bj{grid-column:1/6;margin-top:112px}
.cm{padding:360px 0 0}.cm h2.gx{grid-column:4/13}.et{margin-top:200px}.et li{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:end}.et li+li{margin-top:248px}
.et .v{font-weight:300;font-size:clamp(72px,9vw,142px);line-height:.98;letter-spacing:-.055em;margin-left:-.04em}.et .v{grid-column:1/9}.et .tx{grid-column:9/13;padding-bottom:14px}.et h3{font-size:19px;font-weight:600}.et p:not(.v){margin-top:4px;font-size:17px;line-height:1.5;color:#A5A3A0;max-width:21em}
.ca{padding:360px 0 0}.ca .gx{grid-column:1/11}.ca .g12 .bj{grid-column:9/13;margin-top:88px}.dos{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;margin-top:200px;align-items:start}.dos li{grid-column:1/6}.dos li+li{grid-column:7/13;margin-top:176px}.dos h3{font-weight:300;font-size:clamp(30px,3.3vw,50px);line-height:1.06;letter-spacing:-.032em;margin-top:18px}.dos li>p:last-child{margin-top:20px;max-width:24em}
.dc{padding:344px 0 0}.dc .gx{grid-column:3/13}.dc .bj{grid-column:9/13;margin-top:112px}.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:216px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;color:#A5A3A0;max-width:18em}
.co{padding:344px 0 168px}.co h2{font-size:clamp(56px,8.3vw,128px)!important;line-height:.98!important;letter-spacing:-.052em!important;grid-column:1/13}.co .ab{grid-column:1/6;margin-top:136px;align-self:end}.co .bj{font-size:20px}.co .bts{margin-top:36px}
.aa{grid-column:8/13;justify-self:end;width:100%;max-width:440px;aspect-ratio:660/700;margin-top:200px}.aa svg{width:100%;height:100%}
@media(max-width:860px){.tz h2 br{display:none}
.g12,.et li,.dos{display:block}.gx{font-size:46px!important}.hr{padding:168px 0 0}.hr h1{font-size:18.6vw}.hr .g12{margin-top:120px}.hr .ld{font-size:18px}.hr .bt{margin-top:28px}
.pb{padding-top:232px}.pb .bj,.so .bj{margin-top:72px}.so{padding-top:256px}.cm{padding-top:232px}.et{margin-top:136px}.et li+li{margin-top:144px}.et .v{font-size:16.6vw}.et .tx{margin-top:64px;padding:0}
.ca{padding-top:232px}.ca .g12 .bj{margin-top:64px}.dos{margin-top:128px}.dos li+li{margin-top:128px}.dos h3{font-size:30px;margin-top:12px}.dos li>p:last-child{margin-top:12px}
.dc{padding-top:232px}.dc .bj{margin-top:72px}.cf{display:block;margin-top:136px}.cf li+li{margin-top:28px}
.co{padding:232px 0 96px}.co h2{font-size:56px!important}.co .ab{margin-top:72px}.co .bj{font-size:18px}.aa{width:230px;margin:152px auto 0}}`;

const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${fondo(10)}
${navS(logo(C.hueso,C.bc))}
<section class="hr"><div class="ct"><h1 data-l="1">Afinado<br>a tu equipo.</h1><div class="g12"><p class="ld" data-b="1">${lead}</p><a class="btn bt" data-b="1" href="#contacto">Conversemos ${flecha}</a></div></div></section>
<section class="pb" ref="{{ pb }}"><div class="ct g12"><h2 class="gx" data-l="1">${problema.t}</h2><p class="bj" data-b="1">${problema.p}</p></div></section>
<section class="so" ref="{{ so }}"><div class="ct g12"><h2 class="gx" data-l="1">${solucion.t}</h2><p class="bj" data-b="1">${solucion.p}</p></div></section>
<section class="cm" id="como-trabajamos"><div class="ct"><div class="g12"><h2 class="gx" data-l="1">${etapasLead}</h2></div><ol class="et">${etapas.map((e,i)=>`<li ref="{{ e${i} }}"><p class="v" data-l="1">${e.v}</p><div class="tx" data-b="1"><h3>${e.s}</h3><p>${e.t}</p></div></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><div class="g12"><h2 class="gx" data-l="1">${casos.t}</h2><p class="bj gs" data-b="1">${casos.p}</p></div><ul class="dos">${casos.l.map((c,i)=>`<li id="${c.id}" data-b="1"><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="dc" ref="{{ dc }}"><div class="ct"><div class="g12"><h2 class="gx" data-l="1">${decide.t}</h2><p class="bj" data-b="1">${decide.p}</p></div><ul class="cf">${conf.map(([t,p])=>`<li data-b="1"><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct g12"><h2 data-l="1">${contacto.t}</h2><div class="ab" data-b="1"><p class="bj">${contacto.p}</p>${botones()}</div><div class="aa" ref="{{ aa }}">${A(C.bc)}</div></div></section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','fo','pb','so','e0','e1','e2','dc','aa'],'this.cuerdas(q);')}
${util}
${motor}
${extra}
${extra2}
cuerdas(q) {
  const E = this.el, R = E.raiz; let N = 14, S = [], Z = {}, y9 = 0; this.seguir(q); const m = this.raton(), G = []; let ten = this.quieto ? 1 : 0, cre = ten;
  this.medir = () => {
    const W = R.clientWidth, mov = W <= 860, V = []; N = mov ? 8 : 14;
    R.querySelectorAll('[data-l]').forEach((n) => this.lineas(n).forEach((l) => V.push({ x0: l.x0 - (mov ? 12 : 22), x1: l.x1 + (mov ? 12 : 22), y0: l.c - l.f * .44 - (mov ? 8 : 14), y1: l.c + l.f * (mov ? .44 : .42) + (mov ? 4 : 6) })));
    R.querySelectorAll('[data-b]').forEach((n) => { const b = this.caja(n); V.push({ x0: b.x - (mov ? 20 : 28), x1: b.x + b.w + (mov ? 14 : 20), y0: b.y - 24, y1: b.y + b.h + 24 }); });
    const a = this.caja(E.aa), pb = this.caja(E.pb), so = this.caja(E.so), e1 = this.caja(E.e1), e2 = this.caja(E.e2), top = mov ? 92 : 112; y9 = a.y + a.h;
    Z = { s0: pb.y + (mov ? 10 : 30), s1: pb.y + (mov ? 130 : 230), s2: pb.y + pb.h + 20, s3: so.y + (mov ? 190 : 340), a0: e1.y - (mov ? 60 : 120), a1: e1.y + e1.h + (mov ? 60 : 120), c0: e2.y - (mov ? 90 : 170), c1: e2.y + e2.h + (mov ? 90 : 170) };
    const una = (x, g, i, y0, y1, ex) => {
      const c = V.filter((v) => x > v.x0 && x < v.x1).sort((p, r) => p.y0 - r.y0), t = []; let y = y0;
      c.forEach((v) => { if (v.y0 > y + 26) t.push([y, Math.min(v.y0, y1)]); y = Math.max(y, v.y1); }); if (y < y1 - 26) t.push([y, y1]); return { x, g, i, ex, t: t.filter((s) => s[1] > s[0]) };
    };
    S = []; for (let i = 0; i < N; i++) { const x = (i + .5) * W / N, r = 1 - i / (N - 1), g = .8 + (mov ? 3.6 : 5.6) * Math.pow(r, 2.1), u = Math.abs(x - a.x - a.w / 2) / (a.w / 2), fin = u < 1 ? a.y + a.h * u - 3 : y9; S.push(una(x, g, i, top, fin)); if (i < N - 1) S.push(una(x + W / N / 2, .8, i + .5, Z.c0, Z.c1, 1)); }
    this.tejer();
  };
  const pulsa = (i, y, f) => { G.push({ i, y, f, t: performance.now() }); if (G.length > 40) G.shift(); if (this.toca) this.toca(); };
  let ux = null; m.al = () => { if (ux !== null) S.forEach((s) => { if (!s.ex && (s.x - ux) * (s.x - m.tx) < 0) pulsa(s.i, m.ty, Math.min(1, .35 + Math.abs(m.tx - ux) / 60)); }); ux = m.tx; };
  const dib = (x, W, y0, y1, t) => {
    const ya = performance.now(); while (G.length && ya - G[0].t > 3200) G.shift(); let vive = G.length > 0;
    S.forEach((s) => {
      const k = s.ex ? cre : 1; if (!k) return; const gr = G.filter((g) => g.i === s.i), w = 9 + 1.05 * s.i;
      s.t.forEach(([a, b]) => {
        if (b < y0 || a > y1) return; const flo = b > Z.s0 && a < Z.s3, son = gr.filter((g) => g.y > a - 30 && g.y < b + 30); let am = 0;
        x.beginPath(); const u0 = Math.max(a, y0 - 12), u1 = Math.min(b, y1 + 12);
        if (!flo && !son.length) { x.moveTo(s.x, u0); x.lineTo(s.x, u1); }
        else for (let y = u0; ; y += 9) {
          const v = Math.min(y, u1); let dx = 0; const pin = Math.min(1, (v - a) / 70, (b - v) / 70), pn = pin <= 0 ? 0 : pin * (2 - pin);
          if (flo) { const z = this.sm((v - Z.s0) / (Z.s1 - Z.s0)) * (1 - ten * this.sm((v - Z.s2) / (Z.s3 - Z.s2))); if (z > 0) { dx += pn * z * (W * .058 * this.ru(s.i * 3.7 + 2, v / 330 + t * .05) + 20 * this.ru(s.i * 9.1, v / 120 - t * .07)); vive = true; } }
          son.forEach((g) => { const e = (ya - g.t) / 1000, A = g.f * (24 - s.g * 2) * Math.exp(-1.9 * e), l = 90 + 420 * e; dx += pn * A * Math.cos(e * w * 2.6) * Math.exp(-(v - g.y) * (v - g.y) / (l * l)); if (A > am) am = A; });
          if (v === u0) x.moveTo(s.x + dx, v); else x.lineTo(s.x + dx, v); if (v >= u1) break;
        }
        x.lineWidth = s.g; x.strokeStyle = '#F3F1EC'; x.globalAlpha = s.ex ? .7 * k : .92; x.stroke();
        if (am > .4) { x.strokeStyle = '#FF6A4D'; x.globalAlpha = Math.min(1, am / 9); x.stroke(); }
        x.globalAlpha = 1;
      });
    });
    return vive;
  };
  this.mosaico(E.fo, dib); this.medir();
  // al llegar, un arpegio suave; en Automatiza, el mismo arpegio cada tres segundos
  const arp = (y, f) => { if (this.quieto) return; for (let i = 0; i < N; i++) { const id = setTimeout(() => pulsa(i, y, f), i * 85); this.stop.push(() => clearTimeout(id)); } };
  if (!this.quieto) { const id = setTimeout(() => arp(260, .8), 500); this.stop.push(() => clearTimeout(id)); let ult = -9; this.latir(E.e1, (t) => { const b = E.e1.getBoundingClientRect(); if (t - ult > 3.4 && b.top < window.innerHeight * .8 && b.bottom > 0) { ult = t; arp(Z.a0 + 30, .5); arp(Z.a1 - 30, .5); } }); }
  this.figura(E.so, (p) => { ten = this.ez(p); this.toca(); }, { a: .7, b: .5, h: .2, k: .07 });
  this.figura(E.e2, (p) => { cre = this.ez(p); this.toca(); }, { a: .85, b: .55, h: .4 });
  this.pide();
}
}`;
export default {css,html,js};
