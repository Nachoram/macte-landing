// Base de la familia Trazo (Hilo, Horizonte, Pliegue, Cauce y Pluma).
// El espíritu que comparten: una línea fina que acompaña la lectura, avanza con el scroll, no apura y no distrae.
// Acá van la grilla, la letra y el motor de movimiento; cada landing pone su propia idea de línea.
import {cab2,util} from '../../propuestas/src/comun.mjs';
import {GEO,FIG} from './s9.mjs';
import {kitS} from './comun.mjs';
export {cab2,util,GEO,FIG};
export const metodos=o=>Object.values(o).map(f=>f.toString()).join('\n');

export const cssB=({f='#F3F1EC',t='#111113',g='#6B6A68',a='#E0432B',bh='#6B6A68'}={})=>kitS+`
.tz{background:${f};color:${t}}.tz>*{position:relative;z-index:1}
.tz a:focus-visible{outline:2px solid ${a};outline-offset:4px}
.tz .btn{background:${t};color:${f}}.tz .btn:hover{background:${bh}}.tz .btn.sec{background:transparent;color:inherit;box-shadow:inset 0 0 0 1px currentColor}.tz .btn.sec:hover{background:transparent;box-shadow:inset 0 0 0 2px currentColor}
.ct{width:min(1200px,calc(100% - 96px));margin:0 auto}
.nav{width:min(1200px,calc(100% - 96px));margin:0 auto;padding-left:0;padding-right:0}
.kz{font-size:13px;font-weight:600;line-height:1.4;letter-spacing:.12em;text-transform:uppercase;color:${g}}
.tz h1,.tz h2{font-weight:300;text-wrap:balance}.tz h2{font-size:clamp(40px,4.6vw,68px);line-height:1.02;letter-spacing:-.035em}
.bj{font-size:19px;line-height:1.5;max-width:27em}.gs{color:${g}}
.pie{width:min(1200px,calc(100% - 96px));margin:0 auto;padding:48px 0 40px}.pie .ds,.pie .cp{color:${g};opacity:1}
@media(max-width:860px){.ct,.nav,.pie{width:calc(100% - 48px)}.nav{padding-top:20px;padding-bottom:20px}.tz h2{font-size:38px;line-height:1.04}.bj{font-size:18px}.pie{padding:40px 0 32px}}`;

// ---- motor ----
// seguir(q): prepara el seguimiento del scroll. figura(n, fn, o): llama fn(p) con p de 0 a 1 mientras n cruza la ventana,
// siempre suavizado (la línea llega un poco después que la mano). o.intro: se dibuja sola al cargar, en ms.
// latir(n, fn): fn(t) en cada cuadro, solo si n está a la vista. Con «reducir movimiento», todo aparece terminado y quieto;
// en el canvas de diseño (ventana muy alta) todo aparece terminado y solo late lo que late.
export const motor=`seguir(q) {
  const lam = window.innerHeight > 2000, F = this.F = [], t0 = performance.now(); let raf = 0, rq = 0;
  this.quieto = q || lam; this.fijo = q;
  const meta = (f, ya) => {
    if (this.quieto) return 1;
    const r = f.n.getBoundingClientRect(), vh = window.innerHeight;
    if (f.meta) return f.meta();
    if (f.intro) return this.cl((ya - t0 - f.espera) / f.intro);
    if (r.top < vh && window.scrollY + vh >= document.documentElement.scrollHeight - 4) return 1;
    return this.cl((vh * f.a - r.top) / (r.height * f.h + vh * (f.a - f.b)));
  };
  const paso = (ya) => {
    raf = 0; let mas = false;
    for (const f of F) { const m = meta(f, ya); f.c = this.quieto || f.intro ? m : f.c + (m - f.c) * f.k; if (Math.abs(m - f.c) < .0006) f.c = m; if (f.c !== m || (f.intro && m < 1)) mas = true; if (f.c !== f.u) { f.u = f.c; f.fn(f.c); } }
    if (mas) this.pide();
  };
  this.pide = () => { if (!raf) raf = requestAnimationFrame(paso); };
  this.figura = (n, fn, o) => { if (!n) return; F.push(Object.assign({ n, fn, c: 0, u: -1, a: .92, b: .62, h: 1, k: .11, espera: 0 }, o || {})); };
  this.rehacer = () => { F.forEach((f) => { f.u = -1; }); this.pide(); };
  const ro = new ResizeObserver(() => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; if (this.medir) this.medir(); this.rehacer(); }); }); ro.observe(this.el.raiz);
  if (document.fonts) document.fonts.ready.then(() => { if (this.medir) this.medir(); this.rehacer(); });
  window.addEventListener('scroll', this.pide, { passive: true });
  this.stop.push(() => { cancelAnimationFrame(raf); cancelAnimationFrame(rq); ro.disconnect(); window.removeEventListener('scroll', this.pide); });
}
latir(n, fn) {
  let raf = 0, ver = false; const t0 = performance.now();
  if (this.fijo) { fn(0); return; }
  const loop = (t) => { raf = 0; fn((t - t0) / 1000); if (ver) raf = requestAnimationFrame(loop); };
  const io = new IntersectionObserver((e) => { ver = e[e.length - 1].isIntersecting; if (ver && !raf) raf = requestAnimationFrame(loop); }, { rootMargin: '80px' }); io.observe(n);
  this.stop.push(() => { ver = false; cancelAnimationFrame(raf); io.disconnect(); });
}
caja(n) { const R = this.el.raiz, r = R.getBoundingClientRect(), b = n.getBoundingClientRect(), k = R.clientWidth / (r.width || 1); return { x: (b.left - r.left) * k, y: (b.top - r.top) * k, w: b.width * k, h: b.height * k }; }`;

// recorrer(q): una sola línea para toda la página. this.recorrido() devuelve los tramos ({s: curvas, k: 'f' si es figura}) y la punta
// sigue la lectura: cada tramo se dibuja mientras la ventana pasa por él. E.raiz, E.hilo (svg), E.linea (path), E.af (la A que se rellena).
export const recorrer=`recorrer(q) {
  const E = this.el, R = E.raiz, P = E.linea, quieto = q || window.innerHeight > 2000;
  let Z = [], tot = 0, k = 1, cur = 0, raf = 0, rq = 0, ok = false; const t0 = performance.now(), INTRO = 2600;
  const armar = () => {
    const W = R.clientWidth, H = R.offsetHeight; if (!W) return;
    E.hilo.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    const T = this.recorrido(); let d = '', o = 0, b = -1;
    Z = T.map((t, i) => {
      const m = this.largo(t.s); t.s.forEach((g, j) => { if (!i && !j) d += 'M' + g[0].toFixed(1) + ' ' + g[1].toFixed(1); d += 'C' + g.slice(2).map((v) => v.toFixed(1)).join(' '); });
      const z = { L: m.L, o }; o += m.L;
      if (!i) { z.a = z.b = -1; } else { z.a = Math.max(b, Math.min(m.y0, m.y1)); z.b = Math.max(z.a + (t.k === 'f' ? Math.min(m.L * .26, 200) : 1), m.y1); }
      b = z.b; return z;
    });
    P.setAttribute('d', d); tot = o; k = (P.getTotalLength() || o) / o; ok = true; pide();
  };
  const meta = () => {
    const rr = R.getBoundingClientRect(), pen = -rr.top + window.innerHeight * .74; let h = 0;
    for (const z of Z) { if (pen >= z.b) { h = z.o + z.L; continue; } if (pen > z.a) h = z.o + z.L * (pen - z.a) / (z.b - z.a); break; }
    if (rr.bottom <= window.innerHeight + 4) h = tot;
    const ti = performance.now() - t0; if (ti < INTRO) h = Math.min(h, Z[0].L * this.sm(ti / INTRO));
    return [h, ti < INTRO];
  };
  const pinta = (h) => { P.style.visibility = h < .5 ? 'hidden' : 'visible'; P.style.strokeDasharray = (h * k).toFixed(1) + ' ' + ((tot + 40) * k).toFixed(1); if (E.af) E.af.classList.toggle('on', h >= tot - 2); };
  const paso = () => { raf = 0; if (!ok) return; const [h, intro] = meta(); cur += (h - cur) * .12; if (Math.abs(h - cur) < .5) cur = h; pinta(cur); if (intro || cur !== h) pide(); };
  const pide = () => { if (quieto) { if (ok) { P.style.strokeDasharray = 'none'; P.style.visibility = 'visible'; if (E.af) E.af.classList.add('on'); } return; } if (!raf) raf = requestAnimationFrame(paso); };
  const re = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; armar(); }); };
  const ro = new ResizeObserver(re); ro.observe(R); armar(); if (document.fonts) document.fonts.ready.then(re);
  if (!quieto) window.addEventListener('scroll', pide, { passive: true });
  this.stop.push(() => { ro.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(rq); window.removeEventListener('scroll', pide); });
}
// tramo suelto entre dos puntos: sale de P con dirección (dx, dy) y llega a Q con dirección (ex, ey)
lazo(P, dx, dy, Q, ex, ey, k1, k2) { const h = Math.hypot(Q[0] - P[0], Q[1] - P[1]), a = h * (k1 || .5), b = h * (k2 || k1 || .5); return [P[0], P[1], P[0] + dx * a, P[1] + dy * a, Q[0] - ex * b, Q[1] - ey * b, Q[0], Q[1]]; }`;


// ---- piezas para la segunda tanda (de Renglón a Capas) ----
// mosaico(M, dibuja): un fondo de línea del alto de toda la página, repartido en varios <canvas> que bajan con el texto.
// dibuja(x, W, y0, y1, t) recibe coordenadas de página y devuelve true si quiere otro cuadro. Solo trabaja lo que está a la vista.
// raton(): puntero suavizado en coordenadas de página ({x, y, a}); a va de 0 a 1. fijar(): modo con pantallas fijas (clase viv y --alto).
export const extra=`mosaico(M, dibuja) {
  const cs = [...M.children], n = cs.length, R = this.el.raiz, ver = new Set(), t0 = performance.now(); let W = 0, h = 0, d = 1, raf = 0;
  const uno = (i, t) => { const c = cs[i], x = c.getContext('2d'); if (c.width !== Math.round(W * d) || c.height !== Math.round(h * d)) { c.width = Math.round(W * d); c.height = Math.round(h * d); } x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, h + 1); x.translate(0, -i * h); return dibuja(x, W, i * h, (i + 1) * h, t); };
  const paso = (ya) => { raf = 0; let mas = false; if (!W) return; const t = this.fijo ? 0 : (ya - t0) / 1000; ver.forEach((i) => { if (uno(i, t)) mas = true; }); if (mas && !this.quieto) this.toca(); };
  this.toca = () => { if (!raf) raf = requestAnimationFrame(paso); };
  this.tejer = () => { W = R.clientWidth; h = Math.ceil(R.offsetHeight / n); d = Math.min(this.quieto ? 1.5 : 2, window.devicePixelRatio || 1); cs.forEach((c, i) => { c.style.top = i * h + 'px'; c.style.height = h + 'px'; }); this.toca(); };
  const io = new IntersectionObserver((l) => { l.forEach((e) => { const i = cs.indexOf(e.target); if (e.isIntersecting) ver.add(i); else { ver.delete(i); e.target.width = e.target.height = 1; } }); this.toca(); }, { rootMargin: '120px' }); cs.forEach((c) => io.observe(c));
  this.stop.push(() => { io.disconnect(); cancelAnimationFrame(raf); });
}
raton() {
  const m = { x: 0, y: 0, a: 0, tx: 0, ty: 0, ta: 0, paso: () => false }, R = this.el.raiz; if (this.quieto) return m;
  const mv = (e) => { if (e.pointerType === 'touch') return; const b = R.getBoundingClientRect(), k = R.clientWidth / (b.width || 1); m.tx = (e.clientX - b.left) * k; m.ty = (e.clientY - b.top) * k; if (m.a < .02) { m.x = m.tx; m.y = m.ty; } m.ta = 1; if (this.toca) this.toca(); if (m.al) m.al(); }, out = () => { m.ta = 0; if (this.toca) this.toca(); };
  m.paso = () => { m.x += (m.tx - m.x) * .1; m.y += (m.ty - m.y) * .1; m.a += (m.ta - m.a) * .07; return Math.abs(m.tx - m.x) + Math.abs(m.ty - m.y) > .4 || Math.abs(m.ta - m.a) > .004; };
  R.addEventListener('pointermove', mv, { passive: true }); R.addEventListener('pointerleave', out); this.stop.push(() => { R.removeEventListener('pointermove', mv); R.removeEventListener('pointerleave', out); });
  return m;
}
fijar() {
  const R = this.el.raiz; let w = 0, h = 0; if (this.quieto) { R.classList.remove('viv'); return; }
  const med = () => { const W = window.innerWidth, H = window.innerHeight; if (W === w && Math.abs(H - h) < 140) return; w = W; h = H; R.style.setProperty('--alto', H + 'px'); }; med(); R.classList.add('viv');
  window.addEventListener('resize', med); this.stop.push(() => { window.removeEventListener('resize', med); R.classList.remove('viv'); });
}
ez(u) { u = this.cl(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
mz(a, b, t) { return a + (b - a) * t; }
// ruido suave en dos dimensiones, de -1 a 1
ru(x, y) { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), z = (p, q) => this.az(p, q); return 2 * ((z(i, j) * (1 - a) + z(i + 1, j) * a) * (1 - b) + (z(i, j + 1) * (1 - a) + z(i + 1, j + 1) * a) * b) - 1; }`;
export const fondo=(n,ref='fo')=>`<div class="fo" ref="{{ ${ref} }}" aria-hidden="true">${'<canvas></canvas>'.repeat(n)}</div>`;
export const cssF=`.tz>.fo{position:absolute;inset:0;overflow:hidden;z-index:0;pointer-events:none}.fo canvas{position:absolute;left:0;width:100%;height:100%}`;
// cuadro(c, dib, o): un <canvas> suelto que se redibuja cuando cambia su avance; con o.vivo, en cada cuadro mientras se ve.
// dib(x, W, H, p, t). lineas(n): la caja de cada línea de texto de un titular, en coordenadas de página.
export const extra2=`cuadro(c, dib, o) {
  if (!c) return null; o = o || {}; const x = c.getContext('2d'); let W = 0, H = 0, d = 1, t = 0; const q = { p: this.quieto && !o.libre ? 1 : 0 };
  const med = () => { W = c.clientWidth; H = c.clientHeight; d = Math.min(2, window.devicePixelRatio || 1); c.width = Math.max(1, Math.round(W * d)); c.height = Math.max(1, Math.round(H * d)); };
  q.pinta = () => { if (!W) med(); if (!W) return; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); x.lineCap = x.lineJoin = 'round'; dib(x, W, H, q.p, t); };
  const ro = new ResizeObserver(() => { med(); q.pinta(); }); ro.observe(c); this.stop.push(() => ro.disconnect());
  this.figura(o.guia || c, (p) => { q.p = p; if (!o.vivo || this.fijo) q.pinta(); }, o); if (o.vivo && !this.fijo && !this.quieto) this.latir(c, (s) => { t = s; q.pinta(); }); else q.pinta();
  return q;
}
lineas(n) {
  const g = document.createRange(), f = parseFloat(getComputedStyle(n).fontSize), R = this.el.raiz, b = R.getBoundingClientRect(), k = R.clientWidth / (b.width || 1), L = []; g.selectNodeContents(n);
  [...g.getClientRects()].forEach((r) => { if (r.width < 2) return; const x0 = (r.left - b.left) * k, x1 = (r.right - b.left) * k, c = ((r.top + r.bottom) / 2 - b.top) * k, u = L.find((l) => Math.abs(l.c - c) < f * .4); if (u) { u.x0 = Math.min(u.x0, x0); u.x1 = Math.max(u.x1, x1); } else L.push({ x0, x1, c, f }); });
  return L;
}`;
