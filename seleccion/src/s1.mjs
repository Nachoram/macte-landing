// 1 · Telón. Fondo negro: todo está hecho de los mismos trazos sueltos de Escenario.
// Portada: la coreografía de Escenario (d2) tal cual: trazos sueltos → documentos → líneas → A bermellón. Es la única A de la página.
// Etapas: fotogramas fijos de esa misma coreografía; Crece ya no forma la A: son muchos más documentos en el mismo marco.
// Casos: los «libros» de Escenario, en negro y cortos, como se muestra lo que ya construimos: la fila de hojas (títulos) y la repisa de causas (fraude).
// Cierre: los relojes de Horas (d15) pasados a trazo: cada uno corre a su ritmo, se ponen de acuerdo y retroceden juntos. «Tus horas, de vuelta.»
import {C,logo,flecha,etapasLead,kitS,navS,etapasS,confS,botones,pieS,problema,solucion,casos,decide,contacto,lead} from './comun.mjs';

// margen lateral que deja el contenido en un contenedor de 1280 px
const X='max(40px,calc(50% - 640px))';
const css=kitS+`
.r{background:#111113;color:#F3F1EC}canvas{display:block}.r p{line-height:1.5}
.r a:focus-visible{outline:2px solid #FF6A4D;outline-offset:4px}
.btn{background:#F3F1EC;color:#111113}.btn:hover{background:#E6E3DA}.btn.sec{background:transparent;color:#F3F1EC;box-shadow:inset 0 0 0 1px #F3F1EC}.btn.sec:hover{background:transparent;box-shadow:inset 0 0 0 2px #F3F1EC}
.nav{position:relative;z-index:2;padding-left:${X};padding-right:${X}}
.k{font-size:13px;font-weight:600;line-height:1.4;letter-spacing:.12em;text-transform:uppercase;color:#A5A3A0}
.hero{position:relative;height:940px;overflow:hidden;display:flex;flex-direction:column}.hero canvas{position:absolute;left:0;top:84px;width:100%;height:540px}
.ht{position:relative;margin-top:auto;padding:0 40px 56px;text-align:center}.ht h1{font-size:clamp(40px,6.1vw,104px);line-height:1;letter-spacing:-.04em}.ht h1 span{display:inline-block;transition:color .7s cubic-bezier(.2,.7,.2,1);color:#F3F1EC}.ht .l{max-width:31em;margin:24px auto 0;font-size:19px;color:#A5A3A0}.ht .btn{margin-top:32px}
.cen{max-width:1040px;margin:0 auto;padding:0 40px;text-align:center}.gr{font-weight:300;font-size:clamp(34px,4.4vw,64px);line-height:1.04;letter-spacing:-.035em;text-wrap:balance}
.ps{padding:168px 0 0}.ps .gr .su{color:#A5A3A0}.dos{display:grid;grid-template-columns:1fr 1fr;gap:48px;max-width:840px;margin:56px auto 0;text-align:left;color:#A5A3A0}
.ct{padding:168px ${X} 0}.eta{margin-top:96px;gap:48px;text-align:center}.eta svg{width:100%;height:auto;margin-bottom:40px}.eta .v{font-size:52px;line-height:1;letter-spacing:-.035em}.eta h3{margin-top:16px;font-size:18px;font-weight:600}.eta p:not(.v){margin:8px auto 0;color:#A5A3A0;max-width:22em;font-size:17px}
.ca{padding:168px ${X} 0}.ca .sub{margin:24px auto 0;max-width:30em;color:#A5A3A0}
.lib{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:48px;margin-top:88px}.lib canvas{width:100%;height:auto;aspect-ratio:2/1}.lib .tx{margin-top:32px;padding-top:24px;border-top:1px solid #6B6A68}.lib h3{margin-top:12px;font-size:24px;font-weight:600}.lib .tx>p:last-child{margin-top:8px;max-width:28em;color:#A5A3A0}
.dc{margin-top:168px;background:#F3F1EC;color:#111113;padding:160px ${X} 144px}.dc .cen{padding:0}.dc .cen>p{margin:24px auto 0;max-width:30em;font-size:19px;color:#6B6A68}.dc .conf{max-width:1200px;margin:96px auto 0;gap:48px}.dc .conf li{border-top-color:#111113}.dc .conf span{font-size:17px;color:#6B6A68;text-wrap:pretty}
.fin{display:grid;grid-template-columns:5fr 7fr;gap:48px;align-items:center;padding:160px ${X}}.fin .k{margin-bottom:24px}.fin h2{font-weight:300;font-size:clamp(46px,5.4vw,92px);line-height:.98;letter-spacing:-.045em}.fin .ft>p:not(.k){margin-top:28px;font-size:19px;color:#A5A3A0;max-width:22em}.fin .bts{margin-top:40px}.fin .cv{height:576px}.fin canvas{width:100%;height:100%}
.pie{padding:0 ${X} 44px}.pie .pg{border-top:1px solid #6B6A68;padding-top:48px}.pie .ds,.pie .cp{color:#A5A3A0;opacity:1}
@media(max-width:860px){.nav{padding-left:20px;padding-right:20px}.hero{height:840px}.hero canvas{top:70px;height:360px}.ht{padding:0 20px 48px}.ht h1{font-size:48px;line-height:1.02}.ht h1 span{display:block}.ht .l{font-size:17px}
.cen{padding:0 20px}.gr{font-size:36px;line-height:1.08}.ps{padding-top:96px}.dos{grid-template-columns:1fr;gap:16px;margin-top:32px}
.ct{padding:96px 20px 0}.eta{margin-top:56px;gap:64px}.eta svg{margin-bottom:28px}.eta .v{font-size:44px}
.ca{padding:96px 20px 0}.lib{grid-template-columns:1fr;gap:64px;margin-top:48px}.lib .tx{margin-top:24px;padding-top:20px}.lib h3{font-size:22px}
.dc{margin-top:96px;padding:88px 20px 80px}.dc .cen>p{font-size:18px}.dc .conf{margin-top:56px}
.fin{display:block;padding:96px 20px 88px}.fin h2{font-size:48px;line-height:1.02}.fin .ft>p:not(.k){font-size:17px}.fin .bts{margin-top:32px}.fin .bts .btn{flex:1 1 auto;justify-content:center}.fin .cv{height:368px;margin-top:56px}
.pie{padding:0 20px 36px}}`;

// fotogramas fijos de la misma coreografía de la portada (copiados de Escenario)
let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;
const ln=(x,y,a,l)=>{const dx=Math.cos(a)*l/2,dy=Math.sin(a)*l/2;return `M${(x-dx).toFixed(1)} ${(y-dy).toFixed(1)}L${(x+dx).toFixed(1)} ${(y+dy).toFixed(1)}`};
const marco=d=>`<svg viewBox="0 0 440 300" aria-hidden="true"><path d="${d}" stroke="#F3F1EC" stroke-width="2.4" fill="none"></path></svg>`;
// renglón de un documento, hecho de palabras (trazos cortos)
const renglon=(x,y,fin,min,var_)=>{let d='';while(x<fin-6){const l=Math.min(fin-x,min+R()*var_);d+=ln(x+l/2,y,0,l);x+=l+5}return d};
let f1='',f2='',f3='';
// Ordena: trazos sueltos que, a la derecha, ya son dos documentos
for(let i=0;i<150;i++){const x=20+R()*200,o=x/220;f1+=ln(x,20+R()*260,(R()-.5)*3.1*(1-o*.55),9+R()*16)}
for(let d=0;d<2;d++)for(let r=0;r<17;r++){const x=246+d*92;f1+=renglon(x,42+r*13.5,x+70-(r%6===5?32:0),8,18)}
// Automatiza: las líneas que avanzan solas
for(let r=0;r<15;r++){let x=10+R()*30;while(x<425){const l=10+R()*34;f2+=ln(x+l/2,24+r*18,0,l);x+=l+8+R()*(r%3?16:70)}}
// Crece: los mismos documentos, muchos más en el mismo marco (sin la A: la A se forma solo en la portada)
for(let d=0;d<10;d++){const c=d%5,f=Math.floor(d/5),x=35+c*78,y=40+f*124,nl=[8,9,7,9,8,9,8,7,9,8][d];for(let r=0;r<nl;r++)f3+=renglon(x,y+r*12.5,x+58-(r===nl-1?24:r%4===3?14:0),9,16)}
const fig=[marco(f1),marco(f2),marco(f3)];

// Casos: los «libros» de Escenario. Cortos, como se muestra lo que ya está construido.
const lib=[
 {c:'<canvas ref="{{ tracto }}" role="img" aria-label="Una fila de hojas se revisa de la más nueva a la más antigua; falta una y se completa"></canvas>',k:'01'},
 {c:'<canvas ref="{{ causas }}" role="img" aria-label="Repisas con cientos de causas; una pasada las pone al día"></canvas>',k:'02 · Ley 20.009'}];
const libS=`<ul class="lib">${casos.l.map((c,i)=>`<li id="${c.id}">${lib[i].c}<div class="tx"><p class="k">${lib[i].k}</p><h3>${c.t}</h3><p>${c.p}</p></div></li>`).join('')}</ul>`;

const html=`<div class="r" id="inicio">
<section class="hero"><canvas ref="{{ escena }}" role="img" aria-label="Cientos de trazos sueltos se ordenan en documentos, avanzan en líneas y forman la A de Macte"></canvas>
${navS(logo(C.hueso,C.bc))}
<div class="ht"><h1><span ref="{{ p0 }}">Ordena.</span> <span ref="{{ p1 }}">Automatiza.</span> <span ref="{{ p2 }}">Crece.</span></h1><p class="l">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></section>
<section class="ps"><div class="cen"><h2 class="gr"><span class="su">${problema.t}</span> ${solucion.t}</h2><div class="dos"><p>${problema.p}</p><p>${solucion.p}</p></div></div></section>
<section class="ct" id="como-trabajamos"><div class="cen"><h2 class="gr">${etapasLead}</h2></div>${etapasS(i=>fig[i])}</section>
<section class="ca" id="casos"><div class="cen"><h2 class="gr">${casos.t}</h2><p class="sub">${casos.p}</p></div>${libS}</section>
<section class="dc"><div class="cen"><h2 class="gr">${decide.t}</h2><p>${decide.p}</p></div>${confS()}</section>
<section class="fin" id="contacto"><div class="ft"><p class="k">Tus horas, de vuelta</p><h2>${contacto.t}</h2><p>${contacto.p}</p>${botones()}</div><div class="cv"><canvas ref="{{ final }}" role="img" aria-label="Un muro de relojes: cada uno corre a su ritmo, se ponen de acuerdo y retroceden juntos unas horas"></canvas></div></section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
renderVals() {
  if (!this.el) { const e = this.el = {}; const r = (k) => (n) => { if (n) e[k] = n; }; this.rv = { escena: r('escena'), p0: r('p0'), p1: r('p1'), p2: r('p2'), tracto: r('tracto'), causas: r('causas'), final: r('final') }; }
  return this.rv;
}
componentDidMount() {
  this.stop = []; const mq = matchMedia('(prefers-reduced-motion: reduce)');
  // modo canvas: la ventana mide lo que la página entera; nada depende del scroll, todo corre solo en bucle
  this.lona = window.innerHeight > 2000;
  const go = () => { this.stop.forEach((f) => f()); this.stop = []; const q = mq.matches; this.escena(q); this.tracto(q); this.causas(q); this.relojes(q); };
  go(); mq.addEventListener('change', go); this.fin = () => mq.removeEventListener('change', go);
}
componentWillUnmount() { this.stop.forEach((f) => f()); if (this.fin) this.fin(); }
// bucle de Escenario: avisa con "nuevo" cuando cambia el tamaño, pausa fuera de pantalla y dibuja quieto (t = -1) si se pide reducir movimiento
lienzo(c, draw, quieto) {
  const x = c.getContext('2d'); let W = 0, H = 0, raf = 0, ver = true, t0 = null;
  const med = () => { const d = Math.min(2, window.devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; c.width = Math.max(1, Math.round(W * d)); c.height = Math.max(1, Math.round(H * d)); x.setTransform(d, 0, 0, d, 0, 0); draw(x, W, H, quieto ? -1 : (t0 === null ? 0 : (performance.now() - t0) / 1000), true); };
  const loop = (t) => { if (t0 === null) t0 = t; if (ver && W) draw(x, W, H, (t - t0) / 1000, false); raf = requestAnimationFrame(loop); };
  const ro = new ResizeObserver(med); ro.observe(c); med();
  const io = new IntersectionObserver((e) => { ver = e[0].isIntersecting; }); io.observe(c);
  if (!quieto) raf = requestAnimationFrame(loop);
  this.stop.push(() => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); });
}
puntero(c) {
  const m = { x: -9999, y: -9999 }, z = c.parentNode;
  const mv = (e) => { const r = c.getBoundingClientRect(), k = c.clientWidth / (r.width || 1); m.x = (e.clientX - r.left) * k; m.y = (e.clientY - r.top) * k; }, out = () => { m.x = -9999; m.y = -9999; };
  z.addEventListener('pointermove', mv); z.addEventListener('pointerleave', out);
  this.stop.push(() => { z.removeEventListener('pointermove', mv); z.removeEventListener('pointerleave', out); });
  return m;
}
cl(v) { return Math.max(0, Math.min(1, v)); }
sm(v) { v = this.cl(v); return v * v * (3 - 2 * v); }
ez(u) { u = this.cl(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
az(i, j) { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); }
escena(quieto) {
  const c = this.el.escena, N = 624, rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const P = Array.from({ length: N }, (_, i) => ({ a: rnd(), b: rnd(), c: rnd(), d: rnd(), e: rnd() }));
  const pal = [this.el.p0, this.el.p1, this.el.p2]; let T = null; const m = quieto ? { x: -9999, y: -9999 } : this.puntero(c);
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
  let pr = -2;
  // la palabra de la etapa en curso se enciende; las otras quedan en gris claro (contraste AA sobre negro)
  const luz = (n) => { if (n === pr) return; pr = n; pal.forEach((w, i) => { if (w) w.style.color = n < 0 || n === i ? '#F3F1EC' : '#A5A3A0'; }); };
  this.lienzo(c, (x, W, H, t, nuevo) => {
    if (nuevo || !T) armar(W, H);
    x.clearRect(0, 0, W, H); x.lineWidth = Math.max(1.6, Math.min(H * .92, W * .95) / 104 * .60);
    let f = 0, u = 1, at = 99; if (t >= 0) { let r = t % tot; while (r > F[f][1]) { r -= F[f][1]; f++; } at = t < F[0][1] ? 99 : r; }
    luz(t < 0 ? -1 : [2, 9, 0, 1][f]);
    const a = F[(f + 3) % 4][0], b = F[f][0];
    for (let i = 0; i < N; i++) {
      const p = P[i], q = pos(T[i], b, t, W); let X = q[0], Y = q[1], an = q[2], l = q[3], rojo = b === 'A' ? 1 : 0;
      if (at < 2.1) { u = this.ez(Math.max(0, Math.min(1, (at - p.e * .7) / 1.3))); const o = pos(T[i], a, t, W); X = o[0] + (X - o[0]) * u; Y = o[1] + (Y - o[1]) * u; an = o[2] + (an - o[2]) * u; l = o[3] + (l - o[3]) * u; rojo = (a === 'A' ? 1 - u : 0) + (b === 'A' ? u : 0); }
      const dx = X - m.x, dy = Y - m.y, d = Math.hypot(dx, dy); if (d < 120) { const k = Math.pow(1 - d / 120, 2) * 46; X += dx / (d || 1) * k; Y += dy / (d || 1) * k; an += k * .03; }
      x.strokeStyle = 'rgb(' + Math.round(243 + 12 * rojo) + ',' + Math.round(241 - 135 * rojo) + ',' + Math.round(236 - 159 * rojo) + ')';
      const cx = Math.cos(an) * l / 2, cy = Math.sin(an) * l / 2; x.beginPath(); x.moveTo(X - cx, Y - cy); x.lineTo(X + cx, Y + cy); x.stroke();
    }
  }, quieto);
}
// estudio de títulos: la fila de hojas de Escenario; se revisa de la más nueva a la más antigua, falta una, se pide y se completa
tracto(quieto) {
  this.lienzo(this.el.tracto, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); if (!W || !H) return;
    const n = 5, per = 8, r = t < 0 ? 6.4 : t % per, sale = t < 0 ? 0 : this.ez((r - 7.1) / .8), g = Math.round(W * .03), w = Math.min((W * .9 - g * (n - 1)) / n, H * .66 / 1.38), h = w * 1.38, y = Math.round((H - h) / 2), x0 = (W - n * w - (n - 1) * g) / 2, fal = Math.floor(n * .3), tf = .5 + (n - 1 - fal) * .5;
    x.lineCap = 'butt';
    for (let k = 0; k < n; k++) {
      const i = n - 1 - k, X = x0 + i * (w + g), listo = this.ez((r - .5 - k * .5 - (i < fal ? 1.6 : 0)) / .5) * (1 - sale), esFal = i === fal, lle = esFal ? this.ez((r - tf - .9) / .6) * (1 - sale) : 1, Y = y + (1 - listo) * 8, al = .26 + .74 * listo;
      if (esFal && lle < 1) { x.globalAlpha = .26 + .74 * this.cl((r - tf) / .3) * (1 - sale); x.strokeStyle = '#F3F1EC'; x.lineWidth = 1; x.setLineDash([4, 4]); x.strokeRect(X + .5, y + .5, w - 1, h - 1); x.setLineDash([]); }
      if (lle > 0) { x.globalAlpha = al * lle; x.fillStyle = '#F3F1EC'; x.fillRect(X, Y, w, h); x.fillStyle = '#111113'; for (let l = 0; l < 9; l++) x.fillRect(X + w * .14, Y + h * (.13 + l * .085), w * (l === 8 ? .34 : .72 - (l * 7 % 3) * .05), Math.max(1.2, h * .011)); }
      x.globalAlpha = al; if (i > 0) { x.fillStyle = '#F3F1EC'; x.fillRect(X - g, y + h / 2 - .5, g * listo, 1); }
      x.globalAlpha = 1;
    }
  }, quieto);
}
// fraude bancario: la repisa de causas de Escenario, en negro; una pasada lenta las pone al día
causas(quieto) {
  const al = (i, j, n) => { const s = Math.sin(i * 127.1 + j * 311.7 + n * 74.7) * 43758.5453; return .2 + .8 * Math.floor((s - Math.floor(s)) * 5) / 4; };
  this.lienzo(this.el.causas, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); if (!W || !H) return;
    const mx = Math.round(W * .05), my = Math.round(H * .1), Cn = Math.max(16, Math.round((W - 2 * mx) / 14)), Rn = W < 420 ? 4 : 5, cw = (W - 2 * mx) / Cn, rh = (H - 2 * my) / Rn;
    const per = 6.4, n = t < 0 ? 0 : Math.floor(t / per), u = t < 0 ? 1.4 : (t % per) / per * 1.5 - .1;
    x.fillStyle = '#6B6A68'; for (let j = 0; j < Rn; j++) x.fillRect(mx, Math.round(my + (j + 1) * rh), W - 2 * mx, 1);
    x.fillStyle = '#F3F1EC';
    for (let i = 0; i < Cn; i++) for (let j = 0; j < Rn; j++) { const k = this.cl((u - i / Cn) / .09), e = k * k * (3 - 2 * k), a = al(i, j, n) * (1 - e) + al(i, j, n + 1) * e, w = cw * (.3 + .36 * Math.sin(Math.PI * k)), h = rh * .74 * a, b = Math.round(my + (j + 1) * rh); x.fillRect(mx + i * cw + (cw - w) / 2, b - h, w, h); }
  }, quieto);
}
// cierre: los relojes de Horas, a trazo. Cada uno corre a su ritmo (lo que se repite), se ponen de acuerdo de izquierda a derecha,
// retroceden juntos tres horas y quedan andando en calma. Nunca forman la A: de las 9 a las 11 y, cada dos minutos, otra vez dos horas atrás.
relojes(quieto) {
  const c = this.el.final, m = quieto ? { x: -9999, y: -9999 } : this.puntero(c), P = Math.PI, D = P * 2; let t0 = null;
  const vuelta = (v) => Math.atan2(Math.sin(v), Math.cos(v));
  const hora = (T) => { if (T < 6.6) return 12; if (T < 10) return 12 - 3 * this.ez((T - 6.6) / 3.4); const k = (T - 10) % 124; if (k < 120) return 9 + (Math.floor(k) + this.sm((k % 1) / .3)) / 60; return 11 - 2 * this.ez((k - 120) / 4); };
  this.lienzo(c, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); if (!W || !H) return;
    if (t >= 0 && t0 === null) t0 = t; const T = t < 0 ? 1e4 : t - t0;
    const mov = W < 620, nc = mov ? 4 : 6, q = Math.min(W / nc, 156), nr = Math.max(1, Math.floor(H / q)), ox = (W - nc * q) / 2, oy = (H - nr * q) / 2, r = q * .37;
    const hu = quieto ? 9 : hora(T), am = hu * D, ah = hu / 12 * D, L = [];
    for (let j = 0; j < nr; j++) for (let i = 0; i < nc; i++) {
      const cx = ox + (i + .5) * q, cy = oy + (j + .5) * q, a = this.az(i, j) * D, b = this.az(j + 3, i) * D, w = .7 + this.az(i + 5, j) * 1.5, ts = 2 + i / Math.max(1, nc - 1) * 2 + this.az(i, j + 9) * .6, d = 1.8;
      let A1 = am, A2 = ah;
      if (T < ts + d) {
        const u = this.cl((T - ts) / d), Te = T < ts ? T : ts + d * (u - u * u * u + u * u * u * u / 2), mr = a + w * (ts + d * .5), hr = b + w * .3 * (ts + d * .5);
        let cm = ((am - mr) % D + D) % D, ch = ((ah - hr) % D + D) % D; if (cm > P * 1.5) cm -= D; if (ch > P * 1.5) ch -= D;
        const e = this.sm(u); A1 = a + w * Te + cm * e; A2 = b + w * .3 * Te + ch * e;
      }
      const dd = Math.hypot(cx - m.x, cy - m.y), f = this.sm(1.4 - dd / (q * 1.5));
      if (f > 0) { const z = Math.atan2(m.x - cx, cy - m.y); A1 += vuelta(z - A1) * f; A2 += vuelta(z + P - A2) * f; }
      L.push([cx, cy, A1, A2]);
    }
    x.lineCap = 'round'; x.strokeStyle = '#6B6A68'; x.lineWidth = 1; x.beginPath();
    for (const [cx, cy] of L) { x.moveTo(cx + r, cy); x.arc(cx, cy, r, 0, D); for (let k = 0; k < 4; k++) { const s = Math.sin(k * P / 2), o = Math.cos(k * P / 2); x.moveTo(cx + s * r * .84, cy - o * r * .84); x.lineTo(cx + s * r, cy - o * r); } }
    x.stroke(); x.strokeStyle = '#F3F1EC';
    x.lineWidth = 1.5; x.beginPath(); for (const [cx, cy, A1] of L) { x.moveTo(cx, cy); x.lineTo(cx + Math.sin(A1) * r * .8, cy - Math.cos(A1) * r * .8); } x.stroke();
    x.lineWidth = 2.2; x.beginPath(); for (const [cx, cy, , A2] of L) { x.moveTo(cx, cy); x.lineTo(cx + Math.sin(A2) * r * .5, cy - Math.cos(A2) * r * .5); } x.stroke();
    x.fillStyle = '#F3F1EC'; x.beginPath(); for (const [cx, cy] of L) { x.moveTo(cx + 2, cy); x.arc(cx, cy, 2, 0, D); } x.fill();
  }, quieto);
}
}`;
export default {css,html,js};
