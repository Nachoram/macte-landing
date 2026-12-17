// base común de las propuestas en movimiento: refs, reinicio si cambia "reducir movimiento" y bucle de lienzo
export const cab=(refs,arranque)=>`renderVals() {
  if (!this.el) { const e = this.el = {}; const r = (k) => (n) => { if (n) e[k] = n; }; this.rv = { ${refs.map(k=>`${k}: r('${k}')`).join(', ')} }; }
  return this.rv;
}
componentDidMount() {
  this.stop = []; const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const go = () => { this.stop.forEach((f) => f()); this.stop = []; const q = mq.matches; ${arranque} };
  go(); mq.addEventListener('change', go); this.fin = () => mq.removeEventListener('change', go);
}
componentWillUnmount() { this.stop.forEach((f) => f()); if (this.fin) this.fin(); }
lienzo(c, draw, quieto) {
  const x = c.getContext('2d'); let W = 0, H = 0, raf = 0, ver = true, t0 = null;
  const med = () => { const d = Math.min(1.75, window.devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; c.width = Math.max(1, W * d); c.height = Math.max(1, H * d); x.setTransform(d, 0, 0, d, 0, 0); draw(x, W, H, quieto ? -1 : (t0 === null ? 0 : (performance.now() - t0) / 1000)); };
  const loop = (t) => { if (t0 === null) t0 = t; if (ver && W) draw(x, W, H, (t - t0) / 1000); raf = requestAnimationFrame(loop); };
  const ro = new ResizeObserver(med); ro.observe(c); med();
  const io = new IntersectionObserver((e) => { ver = e[0].isIntersecting; }); io.observe(c);
  if (!quieto) raf = requestAnimationFrame(loop);
  this.stop.push(() => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); });
}
puntero(c) {
  const m = { x: -9999, y: -9999 }, z = c.parentNode;
  const mv = (e) => { const r = c.getBoundingClientRect(), k = c.clientWidth / r.width; m.x = (e.clientX - r.left) * k; m.y = (e.clientY - r.top) * k; }, out = () => { m.x = -9999; };
  z.addEventListener('pointermove', mv); z.addEventListener('pointerleave', out);
  this.stop.push(() => { z.removeEventListener('pointermove', mv); z.removeEventListener('pointerleave', out); });
  return m;
}`;
