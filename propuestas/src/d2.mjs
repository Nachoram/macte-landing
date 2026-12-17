import {C,logo,A,flecha,CTA,lead,etapas,etapasLead,cobro,c1,c2,faqs,nav,pie} from './base.mjs';
const css=`.r{background:#111113;color:#F3F1EC}.suave{color:#A5A3A0}
.hero{position:relative;height:940px;overflow:hidden;display:flex;flex-direction:column}.hero canvas{position:absolute;left:0;top:84px;width:100%;height:540px}.nav{position:relative;z-index:2}.btn{background:#F3F1EC;color:#111113}.btn:hover{background:#E6E3DA}
.ht{position:relative;margin-top:auto;padding:0 40px 56px;text-align:center}.ht h1{font-size:clamp(40px,6.1vw,104px);line-height:1}.ht h1 span{display:inline-block;transition:color .5s;color:#F3F1EC}.ht p{text-wrap:balance;max-width:36em;margin:26px auto 0;font-size:19px;line-height:1.55;color:#D9D6CE}.ht .btn{margin-top:28px}
.baja{display:block;width:44px;height:72px;margin:0 auto 130px}
.cen{text-align:center;max-width:1080px;margin:0 auto;padding:0 40px}.gr{font-weight:300;font-size:clamp(34px,4.4vw,68px);line-height:1.1;letter-spacing:-.03em;text-wrap:balance}
.obra{display:grid;grid-template-columns:1fr 1fr;gap:88px 24px;padding:76px 40px 0}.obra canvas{width:100%;height:auto;aspect-ratio:16/10}.obra h3{margin-top:26px}.obra article>p{margin-top:10px;max-width:34em;color:#D9D6CE}
.pasos{margin-top:30px}.pasos li{border-top:1px solid #39393b;padding:16px 0}.pasos b{font-weight:600}.pasos span{display:block;color:#C9C6BF;font-size:16px;max-width:38em}.obra .dec{max-width:none;border-top:1px solid #F3F1EC;padding-top:18px;margin-top:2px;color:#F3F1EC}.obra .dec b{font-weight:600}
.cifs{display:flex;gap:56px;margin-top:34px}.cifs b{display:block;font-weight:300;font-size:84px;line-height:1;letter-spacing:-.05em;white-space:nowrap}.cifs span{display:block;font-size:16px;color:#C9C6BF;margin-top:10px;max-width:15em}
.eta{margin-top:190px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;text-align:center}.eta li{padding:0 40px}.eta svg{width:100%;height:auto;margin-bottom:34px}.eta .v{font-weight:300;font-size:52px;letter-spacing:-.03em;line-height:1.1}.eta h3{margin-top:8px;font-size:20px}.eta p{margin:10px auto 0;color:#C9C6BF;max-width:24em;font-size:17px}
.cla{margin-top:190px;background:#F3F1EC;color:#111113;padding:170px 0 160px}.cla .gr span{color:#6B6A68}.pr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;padding:96px 40px 0;text-align:center}.pr p{margin:8px auto 0;max-width:20em}
.fq{padding:170px 40px 0}.fq h2{text-align:center}.fg{columns:2;column-gap:24px;margin-top:64px}.q{break-inside:avoid;border-top:1px solid #39393b}.q p{color:#D9D6CE}
.fin{padding:200px 40px 190px;text-align:center}.fin h2{font-weight:300;font-size:clamp(44px,7.2vw,124px);line-height:1;letter-spacing:-.045em;max-width:11em;margin:0 auto}.fin .btn{margin-top:52px}
.pie{padding:0 40px 44px}.pie .pg{border-top:1px solid #39393b;padding-top:48px}.pie .cp{margin-top:56px;color:#A5A3A0}
@media(max-width:860px){.hero{height:820px}.hero canvas{top:70px;height:360px}.ht{padding:0 20px 40px}.ht h1{font-size:50px}.ht h1 span{display:block}.ht p{font-size:17px}.baja{margin-bottom:80px}.cen{padding:0 20px}.obra{grid-template-columns:1fr;padding:48px 20px 0}.cifs{gap:32px}.cifs b{font-size:60px}.eta{grid-template-columns:1fr;gap:64px;margin-top:110px}.eta li{padding:0 20px}.cla{margin-top:110px;padding:90px 0}.pr{grid-template-columns:1fr;padding:56px 20px 0;gap:36px}.fq{padding:90px 20px 0}.fg{columns:1;margin-top:36px}.fin{padding:110px 20px}.pie{padding:0 20px 36px}}`;
// fotogramas fijos de la misma coreografía
let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
const ln=(x,y,a,l,c='#F3F1EC',w=2.6)=>{const dx=Math.cos(a)*l/2,dy=Math.sin(a)*l/2;return `M${(x-dx).toFixed(1)} ${(y-dy).toFixed(1)}L${(x+dx).toFixed(1)} ${(y+dy).toFixed(1)}`};
const marco=(d,c='#F3F1EC',w=2.4)=>`<svg viewBox="0 0 440 300" aria-hidden="true"><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"></path></svg>`;
let f1='',f2='',f3='';
for(let i=0;i<150;i++){const x=20+R()*200,o=x/220;f1+=ln(x,20+R()*260,(R()-.5)*3.1*(1-o*.55),9+R()*16)}
for(let d=0;d<2;d++)for(let r=0;r<17;r++){let x=246+d*92;const fin=x+70-(r%6===5?32:0);while(x<fin-6){const l=Math.min(fin-x,8+R()*18);f1+=ln(x+l/2,42+r*13.5,0,l);x+=l+5}}
for(let r=0;r<15;r++){let x=10+R()*30;while(x<425){const l=10+R()*34;f2+=ln(x+l/2,24+r*18,0,l);x+=l+8+R()*(r%3?16:70)}}
for(let r=0;r<56;r++){const y=(r+.5)/56*700,o=y*330/700,S=.386;for(const g of[-1,1]){const an=Math.min(55,o);for(let k=0;k<2;k++){f3+=ln(220+g*(o-(k+.5)*an/2)*S,15+y*S,0,an/2*S*.92)}}}
const html=`<div class="r" id="inicio">
<section class="hero"><canvas ref="{{ escena }}" role="img" aria-label="Cientos de trazos sueltos se ordenan en documentos, avanzan en líneas y forman la A de Macte"></canvas>
${nav(logo(C.hueso,C.bc))}
<div class="ht"><h1><span ref="{{ p0 }}">Ordena.</span> <span ref="{{ p1 }}">Automatiza.</span> <span ref="{{ p2 }}">Crece.</span></h1><p>${lead}</p><a class="btn" href="${CTA}">Conversemos ${flecha}</a></div></section>
<a class="baja" href="#casos" aria-label="Ver casos"><svg width="44" height="72" viewBox="0 0 44 72" fill="none" stroke="#F3F1EC" stroke-width="1.6" aria-hidden="true"><path d="M22 6v58M12 54l10 10 10-10"></path></svg></a>
<section id="casos"><div class="cen"><h2 class="gr">Dos procesos ya en marcha.</h2></div>
<div class="obra">
<article><canvas ref="{{ causas }}" role="img" aria-label="Cientos de causas en etapas distintas que se ponen al día"></canvas><h3>${c1.t}</h3><p>${c1.p}</p><ol class="pasos">${c1.pasos.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p class="dec"><b>Decide el abogado.</b> ${c1.d}</p></article>
<article><canvas ref="{{ tracto }}" role="img" aria-label="Una cadena de inscripciones recorrida hacia atrás hasta encontrar la que falta"></canvas><h3>${c2.t}</h3><p>${c2.p}</p><div class="cifs">${c2.r.map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div><ol class="pasos">${c2.pasos.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p class="dec"><b>Decide el abogado.</b> ${c2.d}</p></article>
</div></section>
<section id="como-trabajamos"><div class="cen" style="margin-top: 190px"><h2 class="gr">${etapasLead}</h2></div>
<ol class="eta" style="margin-top: 90px">${etapas.map((e,i)=>`<li>${[marco(f1),marco(f2),marco(f3,C.bc,3.2)][i]}<p class="v" style="color: #F3F1EC; max-width: none">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></section>
<section class="cla"><div class="cen"><p class="gr">${cobro[0]} <span class="sal">${cobro[1]}</span></p></div></section>
<section class="fq" id="preguntas"><h2>Preguntas</h2><div class="fg">${faqs.map(([q,a])=>`<details class="q"><summary><span>${q}</span><i class="mas" aria-hidden="true"></i></summary><p>${a}</p></details>`).join('')}</div></section>
<section class="fin"><h2>¿Qué se repite en tu equipo?</h2><a class="btn" href="${CTA}">Conversemos ${flecha}</a></section>
${pie(logo(C.hueso,C.bc))}
</div>`;
const js=`class Component extends DCLogic {
renderVals() {
  if (!this.el) { const e = this.el = {}; const r = (k) => (n) => { if (n) e[k] = n; }; this.rv = { escena: r('escena'), p0: r('p0'), p1: r('p1'), p2: r('p2'), causas: r('causas'), tracto: r('tracto') }; }
  return this.rv;
}
componentDidMount() {
  this.stop = []; const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const go = () => { this.stop.forEach((f) => f()); this.stop = []; this.escena(mq.matches); this.causas(mq.matches); this.tracto(mq.matches); };
  go(); mq.addEventListener('change', go); this.fin = () => mq.removeEventListener('change', go);
}
componentWillUnmount() { this.stop.forEach((f) => f()); if (this.fin) this.fin(); }
lienzo(c, draw, quieto) {
  const x = c.getContext('2d'); let W = 0, H = 0, raf = 0, ver = true, t0 = null;
  const med = () => { const d = Math.min(2, window.devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; c.width = Math.max(1, W * d); c.height = Math.max(1, H * d); x.setTransform(d, 0, 0, d, 0, 0); draw(x, W, H, quieto ? -1 : (t0 === null ? 0 : (performance.now() - t0) / 1000), true); };
  const loop = (t) => { if (t0 === null) t0 = t; if (ver && W) draw(x, W, H, (t - t0) / 1000, false); raf = requestAnimationFrame(loop); };
  const ro = new ResizeObserver(med); ro.observe(c); med();
  const io = new IntersectionObserver((e) => { ver = e[0].isIntersecting; }); io.observe(c);
  if (!quieto) raf = requestAnimationFrame(loop);
  this.stop.push(() => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); });
}
escena(quieto) {
  const c = this.el.escena, N = 624, rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const P = Array.from({ length: N }, (_, i) => ({ a: rnd(), b: rnd(), c: rnd(), d: rnd(), e: rnd() }));
  const pal = [this.el.p0, this.el.p1, this.el.p2]; let T = null; const m = { x: -999, y: -999 };
  const mv = (e) => { const r = c.getBoundingClientRect(), k = c.clientWidth / r.width; m.x = (e.clientX - r.left) * k; m.y = (e.clientY - r.top) * k; }, out = () => { m.x = -999; };
  c.parentNode.addEventListener('pointermove', mv); c.parentNode.addEventListener('pointerleave', out);
  this.stop.push(() => { c.parentNode.removeEventListener('pointermove', mv); c.parentNode.removeEventListener('pointerleave', out); });
  const armar = (W, H) => {
    const hA = Math.min(H * .92, W * .95), s = hA / 700, top = (H - hA) / 2, R = 104, nd = W < 700 ? 3 : 6, por = N / nd, lin = por / 4;
    const dw = Math.min(150, W * .9 / nd * .74), gap = dw * .42, x0 = W / 2 - (nd * dw + (nd - 1) * gap) / 2, dh = Math.min(H * .86, dw * 2.6), y0 = (H - dh) / 2;
    T = P.map((p, i) => {
      const r = Math.floor(i / 6), k = i % 6, yu = (r + .5) / R * 700, o = yu * 330 / 700, g = k < 3 ? -1 : 1, an = Math.min(55, o), q = (k % 3 + .5) * an / 3;
      const A = [W / 2 + g * (o - q) * s, top + yu * s, 0, an / 3 * s * .98];
      const j = (i * 211) % N, d = Math.floor(j / por), l = Math.floor((j % por) / 4), z = j % 4, corto = l % 7 === 6 ? .55 : 1, ww = dw / 4;
      const D = [x0 + d * (dw + gap) + (z + .5) * ww * corto, y0 + (l + .5) * dh / lin, 0, ww * corto * (.55 + p.c * .38)];
      const ln = i % 13, L = [p.a, H * .08 + (ln + .5) / 13 * H * .84, 0, 12 + p.c * 30, 46 + (ln * 37 % 60)];
      const K = [W * (.03 + p.a * .94), H * (.02 + p.b * .96), (p.c - .5) * 3.1, 9 + p.d * 24];
      return { A, K, D, L };
    });
  };
  const F = [['A', 2.4], ['K', 2.4], ['D', 3.4], ['L', 3.6]], tot = F.reduce((a, f) => a + f[1], 0), pos = (o, k, t, W) => k === 'L' ? [((o.L[0] * (W + 120) + t * o.L[4]) % (W + 120)) - 60, o.L[1], 0, o.L[3]] : o[k];
  const ez = (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; let pr = -2;
  const luz = (n) => { if (n === pr) return; pr = n; pal.forEach((w, i) => { if (w) w.style.color = n < 0 || n === i ? '#F3F1EC' : '#868482'; }); };
  this.lienzo(c, (x, W, H, t, nuevo) => {
    if (nuevo || !T) armar(W, H);
    x.clearRect(0, 0, W, H); x.lineWidth = Math.max(1.6, Math.min(H * .92, W * .95) / 104 * .60);
    let f = 0, u = 1, at = 99; if (t >= 0) { let r = t % tot; while (r > F[f][1]) { r -= F[f][1]; f++; } at = t < F[0][1] ? 99 : r; }
    luz(t < 0 ? -1 : [2, -2, 0, 1][f] === -2 ? 9 : [2, 9, 0, 1][f]);
    const a = F[(f + 3) % 4][0], b = F[f][0];
    for (let i = 0; i < N; i++) {
      const p = P[i], q = pos(T[i], b, t, W); let X = q[0], Y = q[1], an = q[2], l = q[3], rojo = b === 'A' ? 1 : 0;
      if (at < 2.1) { u = ez(Math.max(0, Math.min(1, (at - p.e * .7) / 1.3))); const o = pos(T[i], a, t, W); X = o[0] + (X - o[0]) * u; Y = o[1] + (Y - o[1]) * u; an = o[2] + (an - o[2]) * u; l = o[3] + (l - o[3]) * u; rojo = (a === 'A' ? 1 - u : 0) + (b === 'A' ? u : 0); }
      const dx = X - m.x, dy = Y - m.y, d = Math.hypot(dx, dy); if (d < 120) { const k = Math.pow(1 - d / 120, 2) * 46; X += dx / (d || 1) * k; Y += dy / (d || 1) * k; an += k * .03; }
      x.strokeStyle = 'rgb(' + Math.round(243 + 12 * rojo) + ',' + Math.round(241 - 135 * rojo) + ',' + Math.round(236 - 159 * rojo) + ')';
      const cx = Math.cos(an) * l / 2, cy = Math.sin(an) * l / 2; x.beginPath(); x.moveTo(X - cx, Y - cy); x.lineTo(X + cx, Y + cy); x.stroke();
    }
  }, quieto);
}
causas(quieto) {
  const al = (i, j, n) => { const s = Math.sin(i * 127.1 + j * 311.7 + n * 74.7) * 43758.5453; return .16 + .84 * Math.floor((s - Math.floor(s)) * 5) / 4; };
  this.lienzo(this.el.causas, (x, W, H, t) => {
    x.fillStyle = '#E6E3DA'; x.fillRect(0, 0, W, H); const C = 46, R = 9, mx = W * .06, cw = (W - 2 * mx) / C, rh = (H - 2 * mx) / R; x.fillStyle = '#111113';
    const per = 4.2, n = t < 0 ? 0 : Math.floor(t / per), u = t < 0 ? 1.4 : (t % per) / per * 1.5 - .1;
    for (let i = 0; i < C; i++) for (let j = 0; j < R; j++) { const k = Math.max(0, Math.min(1, (u - i / C) / .09)), e = k * k * (3 - 2 * k), a = al(i, j, n) * (1 - e) + al(i, j, n + 1) * e, w = cw * (.26 + .5 * Math.sin(Math.PI * k)), h = rh * .80 * a; x.fillRect(mx + i * cw + (cw - w) / 2, mx + (j + 1) * rh - h - rh * .1, w, h); }
  }, quieto);
}
tracto(quieto) {
  this.lienzo(this.el.tracto, (x, W, H, t) => {
    x.fillStyle = '#6B6A68'; x.fillRect(0, 0, W, H); const n = 7, per = 7, r = t < 0 ? 6 : t % per, g = W * .032, w = (W * .88 - g * (n - 1)) / n, h = w * 1.42, y = (H - h) / 2, fal = 2;
    for (let k = 0; k < n; k++) { const i = n - 1 - k, X = W * .06 + i * (w + g), listo = Math.max(0, Math.min(1, (r - .3 - k * .45 - (i < fal ? 1.5 : 0)) / .4)), esFal = i === fal, lle = esFal ? Math.max(0, Math.min(1, (r - 3.5) / .5)) : 1;
      x.globalAlpha = .28 + .72 * listo; const Y = y + (1 - listo) * 10;
      if (esFal && lle < 1) { x.strokeStyle = '#F3F1EC'; x.lineWidth = 1.5; x.setLineDash([6, 6]); x.strokeRect(X, Y, w, h); x.setLineDash([]); }
      if (lle > 0) { x.globalAlpha *= lle; x.fillStyle = '#F3F1EC'; x.fillRect(X, Y, w, h); x.fillStyle = '#111113'; for (let l = 0; l < 9; l++) x.fillRect(X + w * .14, Y + h * (.13 + l * .085), w * (l === 8 ? .34 : .72 - (l * 7 % 3) * .05), Math.max(1.4, h * .012)); }
      x.globalAlpha = .28 + .72 * listo; if (i > 0) { x.fillStyle = '#F3F1EC'; x.fillRect(X - g, y + h / 2 - .8, g * listo, 1.6); }
      x.globalAlpha = 1; }
  }, quieto);
}
}`;
export default {css,html,js};
