// 1 · Telón. Fondo negro: todo está hecho de los mismos trazos sueltos de Escenario.
// Portada: la coreografía de Escenario (d2) tal cual: trazos sueltos → documentos → líneas → A bermellón. Es la única A de la página.
// Etapas: una sola línea de trabajo, animada, cruza las tres columnas: trazos sueltos → documentos → el agente los rehace en limpio → se apilan en columnas que crecen.
// Casos: los «libros» de Escenario, en negro y cortos, como se muestra lo que ya construimos: la fila de hojas (títulos) y la repisa de causas (fraude).
// Cierre: los relojes de Horas (d15) pasados a trazo: cada uno corre a su ritmo, se ponen de acuerdo y retroceden juntos. «Tus horas, de vuelta.»
import {C,logo,flecha,etapas,etapasLead,kitS,navS,confS,botones,pieS,problema,solucion,casos,decide,contacto,lead} from './comun.mjs';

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
.ct{padding:168px ${X} 0}.eta{margin-top:96px;gap:0;text-align:left}.eta li+li{border-left:1px solid rgba(243,241,236,.14)}.eta canvas{width:100%;height:auto;aspect-ratio:22/15}.eta .tx{padding:40px 32px 0}.eta .n{display:block;margin-bottom:24px;font-size:13px;font-weight:600;letter-spacing:.12em;color:#A5A3A0}.eta .v{font-size:52px;line-height:1;letter-spacing:-.035em}.eta h3{margin-top:16px;font-size:18px;font-weight:600}.eta p:not(.v){margin:8px 0 0;color:#A5A3A0;max-width:22em;font-size:17px}
.ca{padding:168px ${X} 0}.ca .sub{margin:24px auto 0;max-width:30em;color:#A5A3A0}
.lib{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:48px;margin-top:88px}.lib canvas{width:100%;height:auto;aspect-ratio:2/1}.lib .tx{margin-top:32px;padding-top:24px;border-top:1px solid #6B6A68}.lib h3{margin-top:12px;font-size:24px;font-weight:600}.lib .tx>p:last-child{margin-top:8px;max-width:28em;color:#A5A3A0}
.dc{margin-top:168px;background:#F3F1EC;color:#111113;padding:160px ${X} 144px}.dc .cen{padding:0}.dc .cen>p{margin:24px auto 0;max-width:30em;font-size:19px;color:#6B6A68}.dc .conf{max-width:1200px;margin:96px auto 0;gap:48px}.dc .conf li{border-top-color:#111113}.dc .conf span{font-size:17px;color:#6B6A68;text-wrap:pretty}
.fin{display:grid;grid-template-columns:5fr 7fr;gap:48px;align-items:center;padding:160px ${X}}.fin .k{margin-bottom:24px}.fin h2{font-weight:300;font-size:clamp(46px,5.4vw,92px);line-height:.98;letter-spacing:-.045em}.fin .ft>p:not(.k){margin-top:28px;font-size:19px;color:#A5A3A0;max-width:22em}.fin .bts{margin-top:40px}.fin .cv{height:576px}.fin canvas{width:100%;height:100%}
.pie{padding:0 ${X} 44px}.pie .pg{border-top:1px solid #6B6A68;padding-top:48px}.pie .ds,.pie .cp{color:#A5A3A0;opacity:1}
@media(max-width:860px){.nav{padding-left:20px;padding-right:20px}.hero{height:840px}.hero canvas{top:70px;height:360px}.ht{padding:0 20px 48px}.ht h1{font-size:48px;line-height:1.02}.ht h1 span{display:block}.ht .l{font-size:17px}
.cen{padding:0 20px}.gr{font-size:36px;line-height:1.08}.ps{padding-top:96px}.dos{grid-template-columns:1fr;gap:16px;margin-top:32px}
.ct{padding:96px 20px 0}.eta{margin-top:56px;gap:56px}.eta li+li{border-left:0;border-top:1px solid rgba(243,241,236,.14);padding-top:40px}.eta .tx{padding:28px 0 0}.eta .v{font-size:44px}
.ca{padding:96px 20px 0}.lib{grid-template-columns:1fr;gap:64px;margin-top:48px}.lib .tx{margin-top:24px;padding-top:20px}.lib h3{font-size:22px}
.dc{margin-top:96px;padding:88px 20px 80px}.dc .cen>p{font-size:18px}.dc .conf{margin-top:56px}
.fin{display:block;padding:96px 20px 88px}.fin h2{font-size:48px;line-height:1.02}.fin .ft>p:not(.k){font-size:17px}.fin .bts{margin-top:32px}.fin .bts .btn{flex:1 1 auto;justify-content:center}.fin .cv{height:368px;margin-top:56px}
.pie{padding:0 20px 36px}}`;

// Etapas: tres lienzos, tres tramos de la misma línea de trabajo
const fig=[['e0','Trazos sueltos llegan y se ordenan en documentos sobre una línea'],['e1','Un agente lee cada documento de arriba abajo y lo deja redactado en limpio'],['e2','Las hojas listas, cada una con su visto bueno, se apilan en columnas que crecen y se envían en tandas']].map(([r,l])=>'<canvas ref="{{ '+r+' }}" role="img" aria-label="'+l+'"></canvas>');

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
<section class="ct" id="como-trabajamos"><div class="cen"><h2 class="gr">${etapasLead}</h2></div><ol class="eta">${etapas.map((e,i)=>`<li>${fig[i]}<div class="tx"><span class="n">0${i+1}</span><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></div></li>`).join("")}</ol></section>
<section class="ca" id="casos"><div class="cen"><h2 class="gr">${casos.t}</h2><p class="sub">${casos.p}</p></div>${libS}</section>
<section class="dc"><div class="cen"><h2 class="gr">${decide.t}</h2><p>${decide.p}</p></div>${confS()}</section>
<section class="fin" id="contacto"><div class="ft"><p class="k">Tus horas, de vuelta</p><h2>${contacto.t}</h2><p>${contacto.p}</p>${botones()}</div><div class="cv"><canvas ref="{{ final }}" role="img" aria-label="Un muro de relojes: cada uno corre a su ritmo, se ponen de acuerdo y retroceden juntos unas horas"></canvas></div></section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
renderVals() {
  if (!this.el) { const e = this.el = {}; const r = (k) => (n) => { if (n) e[k] = n; }; this.rv = { escena: r('escena'), p0: r('p0'), p1: r('p1'), p2: r('p2'), tracto: r('tracto'), causas: r('causas'), final: r('final'), e0: r('e0'), e1: r('e1'), e2: r('e2') }; }
  return this.rv;
}
componentDidMount() {
  this.stop = []; const mq = matchMedia('(prefers-reduced-motion: reduce)');
  // modo canvas: la ventana mide lo que la página entera; nada depende del scroll, todo corre solo en bucle
  this.lona = window.innerHeight > 2000;
  const go = () => { this.stop.forEach((f) => f()); this.stop = []; const q = mq.matches; this.escena(q); this.linea(q); this.tracto(q); this.causas(q); this.relojes(q); };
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
// Etapas: una sola línea de trabajo cruza las tres columnas; cada lienzo dibuja su tramo (440 × 300 unidades).
// Ordena: los trazos entran sueltos por la izquierda y se acomodan, renglón a renglón, en un documento.
// Automatiza: el agente lee cada documento de arriba abajo y los mismos trazos se rehacen en limpio, ya como hoja.
// Crece: las hojas listas se apilan en columnas que suben (2, 3, 4, 5), cada una con su visto bueno; la tanda completa se envía.
linea(quieto) {
  const cs = [this.el.e0, this.el.e1, this.el.e2]; if (!cs[0] || !cs[1] || !cs[2]) return;
  const V = 110, ES = 124, Y = 128, AG = 220, LD = 1.1, FH = .65, ALZ = 50, CX = [122, 210, 298, 386], SL = [];
  [2, 3, 4, 5].forEach((h, c) => { for (let j = 0; j < h; j++) SL.push([c, j]); });
  const CAP = SL.length, t0 = performance.now(), memo = new Map(), az = (i, j) => this.az(i, j), md = (a, n) => ((a % n) + n) % n;
  const m = quieto ? { x: -9999, y: -9999 } : this.puntero(cs[0]);
  let G = 0, TQ = -1;
  // la separación entre columnas cuenta como tramo oculto; en celular (columnas apiladas) no hay
  const medir = () => { const a = cs[0].getBoundingClientRect(), b = cs[1].getBoundingClientRect(); const g = Math.abs(a.top - b.top) < 4 && a.width > 0 ? Math.max(0, (b.left - a.right) * 440 / a.width) : 0; if (g !== G) { G = g; TQ = -1; } };
  const OX = (z) => z * (440 + G), XA = () => OX(2) + 24, tA = (i) => (XA() + ES * i) / V;
  // cada documento es una lista de trazos con dos formas: suelto (como llega) y en limpio (como lo deja el agente)
  const doc = (i) => {
    let d = memo.get(i); if (d) return d; if (memo.size > 160) memo.clear();
    const S = [];
    for (let r = 0; r < 8; r++) {
      let x = -32, j = 0; const fin = 32 - (r === 7 ? 24 : az(i, r) * 12);
      while (x < fin - 3) {
        const l = Math.min(fin - x, 4 + az(i * 7 + r, j) * 11), k = S.length, at = 50 + r * 30 + az(i, k + 40) * 70;
        S.push({ x: x + l / 2, y: -33 + r * 9.5 + (az(k, i) - .5) * 1.8, l, a: (az(r + 3, i * 5 + j) - .5) * .2, r, at, cx: 14 + az(i * 31 + k, 5) * 296, cy: 18 + az(i * 17 + k, 9) * 264, ca: (az(k, i + 70) - .5) * 3.1, cl: 9 + az(k + 11, i) * 22, ph: az(i, k) * 6.3 });
        x += l + 3.5; j++;
      }
    }
    // en limpio: un título grueso, seis renglones justificados y un último renglón corto que deja lugar al visto bueno
    const N = S.length, base = Math.floor((N - 3) / 6), extra = (N - 3) % 6, filas = [{ y: -33, w: 34, n: 1, g: 3.6 }];
    for (let r = 0; r < 6; r++) filas.push({ y: -20 + r * 9, w: 64, n: base + (r < extra ? 1 : 0), g: 2.1 });
    filas.push({ y: 35, w: 30, n: 2, g: 2.1 });
    let k = 0;
    filas.forEach((f, fi) => {
      const L = []; let s = 0; for (let j = 0; j < f.n; j++) { const l = f.n === 1 ? 1 : 3 + az(i * 3 + fi, j + 20) * 8; L.push(l); s += l; }
      const e = (f.w - 3.5 * (f.n - 1)) / s; let x = -32;
      for (const l of L) { const o = S[k++]; o.X = x + l * e / 2; o.Y = f.y; o.L = l * e; o.g = f.g; x += l * e + 3.5; }
    });
    d = { S }; memo.set(i, d); return d;
  };
  const seg = (x, cx, cy, a, l) => { const dx = Math.cos(a) * l / 2, dy = Math.sin(a) * l / 2; x.moveTo(cx - dx, cy - dy); x.lineTo(cx + dx, cy + dy); };
  const hoja = (x, X, Yc, al, ol) => { x.fillStyle = '#111113'; x.fillRect(X - 38, Yc - 42, 76, 86); if (ol > 0) { x.strokeStyle = 'rgba(243,241,236,' + ol * al + ')'; x.lineWidth = 1; x.strokeRect(X - 38, Yc - 42, 76, 86); } };
  const crudo = (x, d, X, Yc) => { x.strokeStyle = 'rgba(243,241,236,.7)'; x.lineWidth = 2.1; x.beginPath(); for (const s of d.S) seg(x, X + s.x, Yc + s.y, s.a, s.l); x.stroke(); };
  const limpio = (x, d, X, Yc, al, vb) => {
    x.strokeStyle = 'rgba(243,241,236,' + al + ')';
    for (const g of [3.6, 2.1]) { x.lineWidth = g; x.beginPath(); for (const s of d.S) if (s.g === g) { x.moveTo(X + s.X - s.L / 2, Yc + s.Y); x.lineTo(X + s.X + s.L / 2, Yc + s.Y); } x.stroke(); }
    if (vb > 0) { const L1 = 5.66, L2 = 13.45, h = vb * (L1 + L2); x.beginPath(); x.moveTo(X + 14, Yc + 35); if (h <= L1) { const u = h / L1; x.lineTo(X + 14 + 4 * u, Yc + 35 + 4 * u); } else { const u = (h - L1) / L2; x.lineTo(X + 18, Yc + 39); x.lineTo(X + 18 + 9 * u, Yc + 39 - 10 * u); } x.stroke(); }
  };
  // cuadro quieto (movimiento reducido): un documento a medio leer y la tanda a medio apilar
  const tq = () => { if (TQ < 0) { TQ = (OX(1) + AG) / V; for (let n = 0; n < 80; n++) { const T = (OX(1) + AG + ES * n - 4) / V; if (md(Math.floor((V * T - XA()) / ES), CAP) === 8) { TQ = T; break; } } } return TQ; };
  const dib = (z) => (x, W, H, t, nuevo) => {
    if (nuevo) medir();
    const T = t < 0 ? tq() : (performance.now() - t0) / 1000, VT = V * T, ox = OX(z), k = W / 440;
    x.clearRect(0, 0, W, H); x.save(); x.scale(k, k); x.lineCap = 'butt';
    x.strokeStyle = 'rgba(243,241,236,.22)'; x.lineWidth = 1; x.beginPath(); x.moveTo(z === 0 ? 12 : 0, Y); x.lineTo(z === 2 ? 60 : 440, Y); if (z === 2) { x.moveTo(60, Y - 6); x.lineTo(60, Y + 6); } x.stroke();
    if (z < 2) {
      const xmin = z === 0 ? -320 : ox - 50, xmax = ox + 490;
      let cerca = 99;
      for (let i = Math.ceil((VT - xmax) / ES); i <= Math.floor((VT - xmin) / ES); i++) {
        const X = VT - ES * i, d = doc(i), lx = X - ox;
        if (z === 0) {
          x.lineWidth = 2.1;
          const mx = m.x / k, my = m.y / k;
          for (const s of d.S) {
            const u = (X - s.at) / 64;
            if (u >= 1) { x.strokeStyle = 'rgba(243,241,236,.7)'; x.beginPath(); seg(x, X + s.x, Y + s.y, s.a, s.l); x.stroke(); continue; }
            const f = this.cl((X - s.at + 300) / 300); if (f <= 0) continue;
            // suelto: aparece y deriva hacia la derecha mientras espera su turno; el puntero lo aparta
            let cx = s.cx - 46 * (1 - f) + Math.sin(T * .5 + s.ph) * 4, cy = s.cy + Math.cos(T * .43 + s.ph) * 5, ca = s.ca + Math.sin(T * .3 + s.ph) * .3;
            const dx = cx - mx, dy = cy - my, dd = Math.hypot(dx, dy); if (dd < 64) { const p = Math.pow(1 - dd / 64, 2) * 30; cx += dx / (dd || 1) * p; cy += dy / (dd || 1) * p; ca += p * .03; }
            const e = u <= 0 ? 0 : this.ez(u);
            x.strokeStyle = 'rgba(243,241,236,' + this.cl(f / .25) * (.4 + .3 * e) + ')'; x.beginPath(); seg(x, cx + (X + s.x - cx) * e, cy + (Y + s.y - cy) * e, ca + (s.a - ca) * e, s.cl + (s.l - s.cl) * e); x.stroke();
          }
        } else {
          const dx = lx - AG; if (Math.abs(dx + 8) < Math.abs(cerca + 8)) cerca = dx;
          const ph = this.sm((dx + 10) / 50);
          if (ph > 0) hoja(x, lx, Y, 1, .3 * ph);
          if (dx < -44) crudo(x, d, lx, Y);
          else if (dx > 36) limpio(x, d, lx, Y, 1, 0);
          else for (const s of d.S) { // el agente lo lee de arriba abajo: cada renglón se rehace al pasar
            const p = this.sm((dx + 44 - s.r * 5) / 34), a = .7 + .3 * p;
            x.strokeStyle = 'rgba(243,241,236,' + a + ')'; x.lineWidth = 2.1 + (s.g - 2.1) * p; x.beginPath(); seg(x, lx + s.x + (s.X - s.x) * p, Y + s.y + (s.Y - s.y) * p, s.a * (1 - p), s.l + (s.L - s.l) * p); x.stroke();
          }
        }
      }
      if (z === 1) { // el agente: un cabezal que se enciende y lee el documento que pasa
        const p = 1 - Math.min(1, Math.abs(cerca + 4) / 46);
        x.strokeStyle = 'rgba(243,241,236,' + (.35 + .65 * p) + ')'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(AG, Y - 62); x.lineTo(AG, Y + 62); x.moveTo(AG - 7, Y - 62); x.lineTo(AG + 7, Y - 62); x.moveTo(AG - 7, Y + 62); x.lineTo(AG + 7, Y + 62); x.stroke();
        if (p > 0) { const sy = Y - 33 + 66.5 * this.cl((cerca + 30) / 40); x.strokeStyle = 'rgba(243,241,236,' + p + ')'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(AG - 46, sy); x.lineTo(AG + 46, sy); x.stroke(); }
      }
    } else {
      const iA = Math.floor((VT - XA()) / ES), bA = Math.floor(iA / CAP), imax = Math.floor((VT - ox + 50) / ES);
      for (let i = (bA - 1) * CAP; i <= imax; i++) {
        const X = VT - ES * i, d = doc(i);
        if (X < XA()) { hoja(x, X - ox, Y, 1, .3); limpio(x, d, X - ox, Y, 1, 0); continue; }
        const ta = tA(i), u = this.cl((T - ta) / LD); if (t < 0 && u < 1) continue;
        const b = Math.floor(i / CAP), sl = SL[md(i, CAP)], tx = CX[sl[0]], ty = 240 - 24 * sl[1];
        // vuela por encima de las columnas ya armadas (con la velocidad que traía) y baja a posarse sobre su pila
        const w = Math.min(1, u / FH), w2 = w * w, w3 = w2 * w, yh = Y - ALZ * this.sm(w / .3);
        let px = (2 * w3 - 3 * w2 + 1) * 24 + (w3 - 2 * w2 + w) * V * LD * FH + (3 * w2 - 2 * w3) * tx, py = u < FH ? yh : yh + (ty - yh) * this.sm((u - FH) / (1 - FH)), al = 1;
        const v = this.cl((T - tA(b * CAP + CAP - 1) - LD - .35) / .6); if (v >= 1) continue;
        if (v > 0) { const e = this.ez(v); py -= 30 * e; al = 1 - e; }
        hoja(x, px, py, al, .3 + .1 * u); limpio(x, d, px, py, al, t < 0 ? 1 : this.cl((T - ta - LD - .05) / .35));
      }
    }
    x.restore();
  };
  cs.forEach((c, z) => this.lienzo(c, dib(z), quieto));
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
