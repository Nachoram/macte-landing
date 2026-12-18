// 10 · Punto. «Punto por punto»: cada punto es un trámite.
// Recupera el «Ordena» de Trama (los puntitos) y evita su vértigo: todo calmo, lento y legible.
// Portada: los puntos derivan sueltos (desorden), se agrupan por tipo (ordena), un caudal pasa por la A, el único elemento bermellón (automatiza),
// y se asientan resueltos en una forma que crece (crece). Cada sección usa los puntos de otra manera:
// etapas con una fase cada una, la carpeta con el punto que falta, cientos de causas con el mismo criterio, el punto que espera la revisión
// y, al final, puntos que crecen hasta volverse el fondo del contacto.
import {C,logo,APATH,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS,kitS} from './comun.mjs';

const fe=[
 'Puntos sueltos que se acomodan, de izquierda a derecha, en una trama ordenada',
 'Un punto recorre uno por uno los trámites pendientes y los va resolviendo; el camino queda trazado',
 'El mismo recuadro, las mismas horas, se llena con cada vez más casos: de 20 a 320'];
const fc=[
 'La carpeta de una propiedad: se lee del año más reciente al más antiguo, aparece la inscripción que falta y la cadena queda completa. Años de ejemplo.',
 'Cientos de puntos casi iguales, uno por causa, que se preparan uno a uno con el mismo criterio'];

const html=`<div class="r" id="inicio">
${navS(logo(C.negro,C.b))}
<section class="por"><div class="in ht"><h1>Punto por punto.</h1><div class="hl"><p class="k">${kicker}</p><p class="ld">${lead}</p></div></div>
<div class="cv"><canvas ref="{{ portada }}" role="img" aria-label="Cientos de puntos, uno por trámite, derivan sueltos, se agrupan por tipo, pasan por la A de Macte y se asientan resueltos en una forma que crece"></canvas></div></section>
<section class="ps"><div class="in"><div class="dos"><div class="pb"><p class="k">Hoy</p><h2>${problema.t}</h2><p>${problema.p}</p></div><div><p class="k">Lo que construimos</p><h2>${solucion.t}</h2><p>${solucion.p}</p></div></div></div></section>
<section class="et" id="como-trabajamos"><div class="in"><p class="k">Cómo trabajamos</p><h2 class="gr">${etapasLead}</h2>
<ol class="eta">${etapas.map((e,i)=>`<li><div class="fg"><canvas ref="{{ e${i} }}" role="img" aria-label="${fe[i]}"></canvas></div><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="in"><p class="k">Casos</p><h2 class="gr">${casos.t}</h2><p class="sub">${casos.p}</p>
<ul class="cs">${casos.l.map((c,i)=>`<li id="${c.id}"><div class="fg"><canvas ref="{{ ${i?'lit':'tit'} }}" role="img" aria-label="${fc[i]}"></canvas></div><p class="ley">Caso ${i+1}${c.k?` · ${c.k}`:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="de"><div class="in"><div class="dt"><div><p class="k">Decide el abogado</p><h2 class="gr">${decide.t}</h2></div><p>${decide.p}</p></div>
<div class="dfg"><canvas ref="{{ dec }}" role="img" aria-label="Trámites ya preparados se detienen ante la línea de revisión del abogado; el primero espera su revisión y nada pasa sin ella"></canvas></div>
<ul class="conf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<div class="gra" aria-hidden="true"><canvas ref="{{ grada }}"></canvas></div>
<section class="co" id="contacto"><div class="in"><h2>${contacto.t}</h2><p>${contacto.p}</p>${botones()}</div></section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const css=kitS+`
.r{background:#F3F1EC;color:#111113}canvas{display:block;width:100%;height:100%}
.r a:focus-visible{outline:2px solid #E0432B;outline-offset:4px}.co a:focus-visible,.pie a:focus-visible{outline-color:#FF6A4D}
.in{max-width:1280px;margin:0 auto;padding:0 40px}.nav{max-width:1280px;margin:0 auto}
.k{display:flex;align-items:center;gap:12px;font-size:13px;line-height:1.4;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}.k::before{content:"";flex:none;width:7px;height:7px;border-radius:50%;background:currentColor}
.gr{margin-top:24px;font-weight:300;font-size:clamp(44px,5.6vw,88px);line-height:1;letter-spacing:-.045em;max-width:12.5em;text-wrap:balance}
/* portada */
.por{padding:40px 0 0}.por h1{font-size:clamp(56px,8.8vw,140px);line-height:.96;letter-spacing:-.05em;margin-left:-.055em}
.hl{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start;margin-top:32px}.hl .k{grid-column:1/5;margin-top:5px}.hl .ld{grid-column:7/13;font-size:19px;line-height:1.5;max-width:27em}
.por .cv{height:520px;margin-top:24px}
/* problema y solución: lo pendiente en gris, lo resuelto en negro, como los puntos */
.ps{padding:152px 0}.ps .dos{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;border-top:1px solid #D9D5CA;padding-top:56px}
.ps .dos>div{grid-column:1/6}.ps .dos>div+div{grid-column:7/13}.ps h2{margin-top:24px;font-weight:300;font-size:clamp(34px,3.9vw,60px);line-height:1.04;letter-spacing:-.04em;text-wrap:balance}.ps p:not(.k){margin-top:24px;font-size:19px;line-height:1.5;max-width:27em}
.ps .pb h2,.ps .pb p:not(.k){color:#6B6A68}
/* cómo trabajamos: fondo piedra, todo el texto en negro */
.et{background:#E6E3DA;padding:152px 0}.et .k{color:#111113}
.eta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:80px}.eta .fg{aspect-ratio:4/3;background:#F3F1EC;margin-bottom:32px}
.eta .v{font-weight:300;font-size:44px;line-height:1.05;letter-spacing:-.035em}.eta h3{margin-top:16px;font-weight:400;font-size:19px;line-height:1.35}.eta p:not(.v){margin-top:6px;font-size:17px;line-height:1.5;max-width:22em}
/* casos */
.ca{padding:152px 0}.ca .sub{margin-top:24px;font-size:19px;line-height:1.5;color:#6B6A68;max-width:30em}
.cs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:80px}.cs .fg{height:400px;background:#E6E3DA;margin-bottom:32px}
.cs .ley{margin-bottom:8px;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}.cs h3{font-weight:400;font-size:26px;line-height:1.25;letter-spacing:-.015em}.cs h3+p{margin-top:8px;font-size:17px;line-height:1.5;max-width:30em}
/* decide el abogado */
.de{padding:0 0 96px}.de .in::before{content:"";display:block;border-top:1px solid #D9D5CA;margin-bottom:152px}.dt{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end}.dt>div{grid-column:1/8}.dt>p{grid-column:8/13;font-size:19px;line-height:1.5;max-width:24em}
.dfg{height:200px;margin-top:72px}.conf{margin-top:64px}.conf li{border-color:#111113;padding-top:20px}.conf b{font-weight:400;font-size:19px}.conf span{margin-top:6px;font-size:16px;color:#6B6A68}
/* puntos que llevan al contacto */
.gra{height:176px}
.co{background:#111113;color:#F3F1EC;padding:96px 0 168px}.co h2{font-weight:300;font-size:clamp(52px,8.4vw,136px);line-height:.98;letter-spacing:-.05em;max-width:9em;margin-left:-.05em}.co p{margin-top:40px;font-size:19px;line-height:1.5;color:#D9D5CA;max-width:28em}.co .bts{margin-top:48px}
.co .btn{background:#F3F1EC;color:#111113}.co .btn:hover{background:#E6E3DA}.co .sec{background:transparent;color:#F3F1EC;box-shadow:inset 0 0 0 1px #F3F1EC}.co .sec:hover{background:transparent;box-shadow:inset 0 0 0 2px #F3F1EC}
.pie{background:#111113;color:#F3F1EC}.pie .pg,.pie .cp{max-width:1200px;margin-left:auto;margin-right:auto}.pie .pg{border-top:1px solid #6B6A68;padding-top:56px}.pie .ds,.pie .cp{color:#A5A3A0;opacity:1}
@media(max-width:1100px){.hl .ld{grid-column:6/13}}
@media(max-width:860px){.in{padding:0 20px}
.por{padding-top:24px}.por h1{font-size:52px;line-height:.98}.hl{display:block;margin-top:24px}.hl .ld{margin-top:20px;font-size:18px}.por .cv{height:480px;margin-top:32px}
.ps{padding:88px 0}.ps .dos{display:block;padding-top:40px}.ps .dos>div+div{margin-top:56px}.ps h2{font-size:36px}.ps p:not(.k){font-size:18px}
.gr{font-size:42px}.et,.ca{padding:88px 0}.eta{grid-template-columns:1fr;gap:56px;margin-top:48px}.eta .fg{margin-bottom:24px}
.cs{grid-template-columns:1fr;gap:56px;margin-top:48px}.cs .fg{height:300px;margin-bottom:24px}.cs h3{font-size:24px}
.de{padding:0 0 64px}.de .in::before{margin-bottom:88px}.dt{display:block}.dt>p{margin-top:24px;font-size:18px}.dfg{height:180px;margin-top:40px}.conf{margin-top:48px}
.gra{height:128px}.co{padding:72px 0 96px}.co h2{font-size:50px}.co p{margin-top:28px;font-size:18px}.co .bts{margin-top:36px}}`;

const js=`class Component extends DCLogic {
renderVals() {
  if (!this.el) { const e = this.el = {}; const r = (k) => (n) => { if (n) e[k] = n; }; this.rv = { portada: r('portada'), e0: r('e0'), e1: r('e1'), e2: r('e2'), tit: r('tit'), lit: r('lit'), dec: r('dec'), grada: r('grada') }; }
  return this.rv;
}
componentDidMount() {
  this.stop = []; const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const go = () => { this.stop.forEach((f) => f()); this.stop = []; const q = mq.matches; this.portada(q); this.ordena(q); this.automatiza(q); this.crece(q); this.titulos(q); this.litiga(q); this.espera(q); this.grada(q); };
  go(); mq.addEventListener('change', go); this.fin = () => mq.removeEventListener('change', go);
}
componentWillUnmount() { this.stop.forEach((f) => f()); if (this.fin) this.fin(); }
// bucle de dibujo: nítido (devicePixelRatio hasta 2), pausa fuera de pantalla, redibuja al cargar la fuente y queda quieto (t = -1) con «reducir movimiento»
lienzo(c, draw, quieto) {
  if (!c) return; const x = c.getContext('2d'); let W = 0, H = 0, raf = 0, ver = true, t0 = null, vivo = true;
  const med = () => { if (!vivo) return; const d = Math.min(2, window.devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; c.width = Math.max(1, Math.round(W * d)); c.height = Math.max(1, Math.round(H * d)); x.setTransform(d, 0, 0, d, 0, 0); if (W && H) draw(x, W, H, quieto ? -1 : (t0 === null ? 0 : (performance.now() - t0) / 1000)); };
  const loop = (t) => { if (t0 === null) t0 = t; if (ver && W && H) draw(x, W, H, (t - t0) / 1000); raf = requestAnimationFrame(loop); };
  const ro = new ResizeObserver(med); ro.observe(c); med(); if (document.fonts) document.fonts.ready.then(med);
  const io = new IntersectionObserver((e) => { ver = e[0].isIntersecting; }); io.observe(c);
  if (!quieto) raf = requestAnimationFrame(loop);
  this.stop.push(() => { vivo = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); });
}
cl(v) { return Math.max(0, Math.min(1, v)); }
sm(v) { v = this.cl(v); return v * v * (3 - 2 * v); }
ss(v) { v = this.cl(v); return v * v * v * (v * (v * 6 - 15) + 10); }
az(i, j) { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); }
rng(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
rgb(a, b, u) { return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * u) + ',' + Math.round(a[1] + (b[1] - a[1]) * u) + ',' + Math.round(a[2] + (b[2] - a[2]) * u) + ')'; }
bz(b, t) { const u = 1 - t, a = u * u * u, c = 3 * u * u * t, d = 3 * u * t * t, e = t * t * t; return [a * b[0][0] + c * b[1][0] + d * b[2][0] + e * b[3][0], a * b[0][1] + c * b[1][1] + d * b[2][1] + e * b[3][1]]; }
punto(x, X, Y, r) { if (r <= 0) return; x.beginPath(); x.arc(X, Y, r, 0, 6.2832); x.fill(); }
aro(x, X, Y, r) { if (r <= 0) return; x.beginPath(); x.arc(X, Y, r, 0, 6.2832); x.stroke(); }
// ciclo con relevo: en el último tramo se dibujan a la vez el estado que se va y el que llega, para que nunca quede un cuadro vacío
bucle(t, CY, F, fijo, pinta) {
  if (t < 0) { pinta(fijo, 0, 1); return; }
  const n = Math.floor(t / CY), T = t - n * CY, k = this.sm((T - (CY - F)) / F);
  if (k > 0) { pinta(T, n, 1 - k); pinta(0, n + 1, k); } else pinta(T, n, 1);
}
// ---- portada: desorden → ordena → automatiza (la A) → crece, en un ciclo lento de 13 segundos ----
via(p, u, g) {
  if (u < p.q1) { const b = this.bz(p.b1, u / p.q1); return [b[0], b[1], 0]; }
  if (u < p.q2) { const v = (u - p.q1) / (p.q2 - p.q1); return [p.E[0] + (p.X[0] - p.E[0]) * v, p.E[1] + (p.X[1] - p.E[1]) * v, this.ss((v - g.a0) / (g.a1 - g.a0))]; }
  const b = this.bz(p.b3, (u - p.q2) / (1 - p.q2)); return [b[0], b[1], 1];
}
portada(quieto) {
  const c = this.el.portada; if (!c) return; const AP = new Path2D('${APATH}'); let G = null, kk = '';
  const TIP = [[17, 17, 19], [107, 106, 104], [165, 163, 160], [107, 106, 104]], HEX = ['#111113', '#6B6A68', '#A5A3A0', '#6B6A68'], RAD = [2.3, 3.0, 3.7, 3.1], NEG = [17, 17, 19], CY = 14.5, TAU = 4.6;
  const arma = (W, H) => {
    const mov = W < 700, g = { mov, N: mov ? 300 : W < 1100 ? 620 : 780, k: mov ? .82 : 1 }, rn = this.rng(7), P = [];
    if (!mov) {
      const hA = H * .78, sA = hA / 700, cx = W * .6, top = H * .08, yu = 532, yL = top + yu * sA, half = yu * 330 / 700 * sA, din = (yu - 116.7) * 275 / 583.3 * sA;
      Object.assign(g, { hA, sA, cx, top, E: [cx - half - 34, yL], X: [cx + half + 34, yL], dir: [1, 0], per: [0, 1], lane: 15, amp: 18 });
      g.a0 = (cx - din - g.E[0]) / (g.X[0] - g.E[0]); g.a1 = .5;
      const zx1 = cx - 330 * sA - 40; g.Z = [W * .03, H * .05, zx1, H * .95];
      const c0 = W * .05, c1 = cx - 330 * sA - 72; g.C = [[.1, .32], [.36, .72], [.6, .3], [.88, .64]].map(([u, v]) => [c0 + u * (c1 - c0), H * v]);
      const d0 = cx + 330 * sA + 40, d1 = W - 40; g.D = [(d0 + d1) / 2, top + hA, Math.min((d1 - d0) / 2, H * .6)];
    } else {
      const hA = H * .26, sA = hA / 700, cx = W / 2, top = H * .38;
      Object.assign(g, { hA, sA, cx, top, E: [cx, top - 28], X: [cx, top + hA + 22], dir: [0, 1], per: [1, 0], lane: 8, amp: 9 });
      g.a0 = (top + 116.7 * sA - g.E[1]) / (g.X[1] - g.E[1]); g.a1 = (top + 400 * sA - g.E[1]) / (g.X[1] - g.E[1]);
      g.Z = [W * .05, H * .02, W * .95, H * .34];
      g.C = [[.1, .3], [.38, .78], [.62, .24], [.9, .72]].map(([u, v]) => [W * (.08 + .84 * u), H * (.05 + .26 * v)]);
      g.D = [W / 2, H * .985, Math.min(W * .42, H * .18)];
    }
    // la forma que crece: una loma de puntos asentados, que se llena desde el centro de su base
    const [xD, yD, Rm] = g.D, d = Rm * Math.sqrt(Math.PI / (2 * .866 * g.N)) * .97, S = [], M = Math.ceil(Rm * 1.4 / d); g.rr = d * .34;
    for (let j = 0; j * d * .866 < Rm * 1.4; j++) { const y = yD - d * .5 - j * d * .866; for (let i = -M; i <= M; i++) { const X = xD + (i + (j & 1) * .5) * d; S.push([X, y, Math.hypot(X - xD, yD - y)]); } }
    S.sort((a, b) => a[2] - b[2]);
    const cs = d * .64, cnt = [0, 0, 0, 0];
    for (let i = 0; i < g.N; i++) { const k = i % 4; P.push({ k, j: cnt[k]++, h: [g.Z[0] + (rn() + rn() + rn()) / 3 * (g.Z[2] - g.Z[0]), g.Z[1] + (rn() + rn() + rn()) / 3 * (g.Z[3] - g.Z[1])], f: [rn() * 6.28, rn() * 6.28, .7 + rn() * .6, .7 + rn() * .6], g: 1.9 + rn() * .8, o: (rn() * 2 - 1) * g.lane }); }
    P.forEach((p) => { const C0 = g.C[p.k], r = cs * Math.sqrt(p.j + .5), a = p.j * 2.39996 + p.k * 1.7; p.c = [C0[0] + Math.cos(a) * r + (rn() - .5) * cs * .7, C0[1] + Math.sin(a) * r * .9 + (rn() - .5) * cs * .7]; p.e = Math.hypot(p.c[0] - g.E[0], p.c[1] - g.E[1]) + rn() * 40; });
    // cada cúmulo sale por su lado más cercano a la A y los cuatro confluyen en un solo caudal
    [0, 1, 2, 3].forEach((k) => { const L = P.filter((p) => p.k === k).sort((a, b) => a.e - b.e); L.forEach((p, i) => { p.o2 = (i + k * .25) / L.length; }); });
    P.slice().sort((a, b) => a.o2 - b.o2).forEach((p, r) => { p.r = r / g.N; p.d = 5.6 + p.r * 2.8; p.s = S[r]; });
    P.forEach((p) => {
      p.E = [g.E[0] + g.per[0] * p.o, g.E[1] + g.per[1] * p.o]; p.X = [g.X[0] + g.per[0] * p.o, g.X[1] + g.per[1] * p.o];
      const L1 = Math.hypot(p.E[0] - p.c[0], p.E[1] - p.c[1]), L2 = Math.hypot(p.X[0] - p.E[0], p.X[1] - p.E[1]), L3 = Math.hypot(p.s[0] - p.X[0], p.s[1] - p.X[1]), L = L1 + L2 + L3;
      p.b1 = [p.c, [p.c[0] + g.dir[0] * L1 * .45, p.c[1] + g.dir[1] * L1 * .45], [p.E[0] - g.dir[0] * L1 * .35, p.E[1] - g.dir[1] * L1 * .35], p.E];
      p.b3 = [p.X, [p.X[0] + g.dir[0] * L3 * .4, p.X[1] + g.dir[1] * L3 * .4], [p.s[0], p.s[1] - L3 * .45], p.s];
      p.q1 = L1 / L; p.q2 = (L1 + L2) / L;
    });
    g.P = P; return g;
  };
  this.lienzo(c, (x, W, H, t) => {
    const key = W + 'x' + H; if (key !== kk) { kk = key; G = arma(W, H); }
    const g = G, q = t < 0, tt = q ? 0 : t + .6, n = Math.floor(tt / CY), T = tt - n * CY; x.clearRect(0, 0, W, H);
    // la loma del ciclo anterior se entrega (se desvanece) mientras llega la tanda nueva
    if (!q && n > 0 && T < 1.6) { x.globalAlpha = 1 - this.sm(T / 1.6); x.fillStyle = '#111113'; x.beginPath(); for (const p of g.P) { x.moveTo(p.s[0] + g.rr, p.s[1]); x.arc(p.s[0], p.s[1], g.rr, 0, 6.2832); } x.fill(); }
    const ent = q ? 1 : n === 0 ? this.sm(t / 1.2) : this.sm(T / 1.6);
    for (const p of g.P) {
      let X, Y, rho = 0, al = ent;
      if (q) {
        if (p.r < .4) { X = p.s[0]; Y = p.s[1]; rho = 1; }
        else if (p.r < .62) [X, Y, rho] = this.via(p, .5 - .5 * Math.cos(Math.PI * (.62 - p.r) / .2), g);
        else { X = p.c[0]; Y = p.c[1]; }
      } else if (T < p.d) {
        const e = this.ss((T - p.g) / 1.9), w = T * .5, dx = p.h[0] + Math.sin(w * p.f[2] + p.f[0]) * g.amp, dy = p.h[1] + Math.cos(w * p.f[3] + p.f[1]) * g.amp;
        X = dx + (p.c[0] - dx) * e; Y = dy + (p.c[1] - dy) * e;
      } else {
        const v = (T - p.d) / TAU; al = 1;
        if (v >= 1) { X = p.s[0]; Y = p.s[1]; rho = 1; } else [X, Y, rho] = this.via(p, .5 - .5 * Math.cos(Math.PI * v), g);
      }
      const k = p.k, R0 = RAD[k] * g.k, r = R0 + (g.rr - R0) * rho; x.globalAlpha = al;
      if (k === 3 && rho < 1) { x.strokeStyle = rho > 0 ? this.rgb(TIP[3], NEG, rho) : HEX[3]; x.lineWidth = 1.2; this.aro(x, X, Y, r - .6); if (rho > 0) { x.fillStyle = '#111113'; this.punto(x, X, Y, r * rho); } }
      else { x.fillStyle = rho > 0 && rho < 1 ? this.rgb(TIP[k], NEG, rho) : rho >= 1 ? '#111113' : HEX[k]; this.punto(x, X, Y, r); }
    }
    x.globalAlpha = 1; x.save(); x.translate(g.cx - 330 * g.sA, g.top); x.scale(g.sA, g.sA); x.fillStyle = '#E0432B'; x.fill(AP); x.restore();
  }, quieto);
}
// ---- Ordena: el «Ordena» de Trama. Los puntos sueltos se acomodan en la trama, de izquierda a derecha ----
ordena(quieto) {
  this.lienzo(this.el.e0, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const q = W < 360 ? 15 : 17, h = q * .866, nx = Math.floor((W - q * 1.6) / q), ny = Math.floor((H - q * 1.4) / h), ox = (W - (nx - .5) * q) / 2, oy = (H - (ny - 1) * h) / 2;
    this.bucle(t, 10, .9, 7.6, (T, n, al) => {
      x.globalAlpha = al; x.fillStyle = '#111113'; x.beginPath();
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const X = ox + (i + (j & 1) * .5) * q, Y = oy + j * h, u = this.ss((T - .8 - i / nx * 3 - this.az(i, j + 40) * .6) / 1.7);
        const a = this.az(i + n * 13, j + 2) * 6.2832, d = q * (.5 + this.az(j + n * 7, i + 4) * 2.4), w = (1 - u) * 2.5;
        const sx = X + Math.cos(a) * d + Math.sin(T * .8 + i * .7) * w, sy = Y + Math.sin(a) * d * .7 + Math.cos(T * .7 + j) * w;
        const r = (1 - u) * (1 + this.az(i + 9, j + n * 3) * 2.4) + u * q * (.1 + .17 * i / Math.max(1, nx - 1)), px = sx + (X - sx) * u, py = sy + (Y - sy) * u;
        if (r > .2) { x.moveTo(px + r, py); x.arc(px, py, r, 0, 6.2832); }
      }
      x.fill(); x.globalAlpha = 1;
    });
  }, quieto);
}
// ---- Automatiza: un punto recorre, uno por uno, los trámites pendientes; cada uno queda resuelto y el camino trazado ----
automatiza(quieto) {
  const memo = {}; let kk = '';
  const arma = (W, H, sem) => {
    const rn = this.rng(97 + sem * 7919), M = W < 360 ? 11 : 13, px = 30, py = 26, P = [];
    for (let i = 0; i < M; i++) { let b = null, bd = -1; for (let k = 0; k < 24; k++) { const p = [px + rn() * (W - 2 * px), py + rn() * (H - 2 * py)]; let d = 1e9; for (const o of P) d = Math.min(d, Math.hypot(o[0] - p[0], o[1] - p[1])); if (d > bd) { bd = d; b = p; } } P.push(b); }
    let cur = P.reduce((a, b) => (b[0] < a[0] ? b : a)); const R = [cur], rest = P.filter((p) => p !== cur);
    while (rest.length) { let bi = 0, bd = 1e9; rest.forEach((p, i) => { const d = Math.hypot(p[0] - cur[0], p[1] - cur[1]); if (d < bd) { bd = d; bi = i; } }); cur = rest.splice(bi, 1)[0]; R.push(cur); }
    // 2-opt: deshace los cruces, para que el camino se lea limpio
    const ln = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), vuelta = (i, j) => { while (i < j) { const s = R[i]; R[i] = R[j]; R[j] = s; i++; j--; } };
    for (let it = 0, mejor = true; mejor && it < 60; it++) { mejor = false; for (let i = 0; i < R.length - 2; i++) for (let j = i + 2; j < R.length; j++) { const fin = j === R.length - 1, antes = ln(R[i], R[i + 1]) + (fin ? 0 : ln(R[j], R[j + 1])), despues = ln(R[i], R[j]) + (fin ? 0 : ln(R[i + 1], R[j + 1])); if (despues < antes - .01) { vuelta(i + 1, j); mejor = true; } } }
    return R;
  };
  this.lienzo(this.el.e1, (x, W, H, t) => {
    const key = W + 'x' + H; if (key !== kk) { kk = key; for (const k in memo) delete memo[k]; }
    x.clearRect(0, 0, W, H); const hd = .62, t0 = .7, rr = W < 360 ? 4.6 : 5.4;
    this.bucle(t, 10.5, .9, t0 + 8 * hd + .4, (T, n, al) => {
      const sem = n % 4, R = memo[sem] || (memo[sem] = arma(W, H, sem)), M = R.length, f = (T - t0) / hd; let ag = R[0], vis = 0;
      if (f >= 0) { const i = Math.floor(f) + 1; if (i >= M) { vis = M; ag = R[M - 1]; } else { const u = this.ss((f - (i - 1) - .3) / .7); vis = u >= 1 ? i + 1 : i; ag = [R[i - 1][0] + (R[i][0] - R[i - 1][0]) * u, R[i - 1][1] + (R[i][1] - R[i - 1][1]) * u]; } }
      x.globalAlpha = al * this.sm(T / .5 + (n > 0 ? 1 : 0));
      if (vis > 0) { x.strokeStyle = '#111113'; x.lineWidth = 1; x.beginPath(); x.moveTo(R[0][0], R[0][1]); for (let j = 1; j < vis; j++) x.lineTo(R[j][0], R[j][1]); x.lineTo(ag[0], ag[1]); x.stroke(); }
      R.forEach((p, j) => {
        const v = j < vis ? this.sm((T - (t0 + j * hd)) / .3) : 0;
        x.fillStyle = '#F3F1EC'; this.punto(x, p[0], p[1], rr + 1);
        if (v < 1) { x.strokeStyle = '#6B6A68'; x.lineWidth = 1.25; this.aro(x, p[0], p[1], rr - .6); }
        if (v > 0) { x.fillStyle = '#111113'; this.punto(x, p[0], p[1], rr * (.35 + .65 * v)); }
      });
      const fin = 1 - this.sm((T - (t0 + (M - 1) * hd) - .2) / .6); x.globalAlpha *= fin;
      x.fillStyle = '#111113'; this.punto(x, ag[0], ag[1], 2.4); x.strokeStyle = '#111113'; x.lineWidth = 1; this.aro(x, ag[0], ag[1], rr + 6);
      x.globalAlpha = 1;
    });
  }, quieto);
}
// ---- Crece: el mismo recuadro (las mismas horas) recibe cada vez más casos; cada uno ocupa menos ----
crece(quieto) {
  let B = null, kk = '';
  this.lienzo(this.el.e2, (x, W, H, t) => {
    const key = W + 'x' + H, pad = Math.round(Math.min(W, H) * .1), fw = W - 2 * pad, fh = H - 2 * pad;
    if (key !== kk) { kk = key; const rn = this.rng(53), m = 8; B = []; for (let i = 0; i < 320; i++) { let b = null, bd = -1; for (let k = 0; k < 14; k++) { const p = [pad + m + rn() * (fw - 2 * m), pad + m + rn() * (fh - 2 * m)]; let d = 1e9; for (const o of B) { const e = (o[0] - p[0]) * (o[0] - p[0]) + (o[1] - p[1]) * (o[1] - p[1]); if (e < d) d = e; } if (d > bd) { bd = d; b = p; } } B.push(b); } }
    x.clearRect(0, 0, W, H); x.strokeStyle = '#A5A3A0'; x.lineWidth = 1; x.strokeRect(pad + .5, pad + .5, fw - 1, fh - 1);
    this.bucle(t, 10, .9, 8, (T, n, al) => {
      const g = this.ss((T - .8) / 6.4), N = 20 * Math.pow(16, g), r = Math.min(15, .2 * Math.sqrt(fw * fh / N));
      x.globalAlpha = al; x.fillStyle = '#111113'; x.beginPath();
      for (let i = 0; i < Math.min(320, Math.ceil(N)); i++) { const rr = r * this.sm(N - i); if (rr < .25) continue; x.moveTo(B[i][0] + rr, B[i][1]); x.arc(B[i][0], B[i][1], rr, 0, 6.2832); }
      x.fill(); x.globalAlpha = 1;
    });
  }, quieto);
}
// ---- Estudios de títulos: la carpeta de una propiedad. Se lee del año más nuevo al más antiguo; el punto que falta aparece ----
titulos(quieto) {
  const A = ['1971', '1983', '1996', '2008', '2021'], NS = [2, 3, 2, 4, 3], FAL = 2, K = [[.8, 4.6], [1.4, 4], [2.4, 3], [3.4, 2], [5.6, 2], [6.5, 1], [7.4, 0], [8.1, -.6]], RT = [7.4, 6.5, 3.4, 2.4, 1.4];
  const gris = [165, 163, 160], neg = [17, 17, 19], med = [107, 106, 104], cla = [217, 213, 202];
  this.lienzo(this.el.tit, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const mov = W < 460, fx = W * .07, fy = H * .19, fw = W * .86, fh = H * .7, tab = fw * .28, th = mov ? 12 : 16, col = (i) => fx + fw * (i + .5) / 5, sp = mov ? 15 : 18, yl = fy + fh / 2 - sp * 1.6, rd = mov ? 5 : 6, rs = mov ? 3 : 3.5;
    x.fillStyle = '#FBFAF7'; x.strokeStyle = '#111113'; x.lineWidth = 1.25; x.beginPath(); x.moveTo(fx, fy + fh); x.lineTo(fx, fy - th); x.lineTo(fx + tab - th, fy - th); x.lineTo(fx + tab, fy); x.lineTo(fx + fw, fy); x.lineTo(fx + fw, fy + fh); x.closePath(); x.fill(); x.stroke();
    this.bucle(t, 11, .9, 9.6, (T, n, al) => {
      let b = K[0][1]; for (let k = 0; k < K.length - 1; k++) if (T >= K[k][0] && T < K[k + 1][0]) b = K[k][1] + (K[k + 1][1] - K[k][1]) * this.ss((T - K[k][0]) / (K[k + 1][0] - K[k][0])); if (T >= K[K.length - 1][0]) b = K[K.length - 1][1];
      const ba = this.sm((T - .6) / .5) * (1 - this.sm((T - 7.5) / .6)), bw = fw / 5 * .72, bx = fx + fw * (b + .5) / 5 - bw / 2;
      x.save(); x.beginPath(); x.rect(fx + 1, fy + 1, fw - 2, fh - 2); x.clip(); x.globalAlpha = al * ba; x.fillStyle = '#E6E3DA'; x.fillRect(bx, fy + 1, bw, fh - 2); x.restore();
      x.globalAlpha = al; const lee = (i) => this.sm((T - RT[i] + .2) / .5), fal = this.ss((T - 4.3) / .8);
      // la cadena de inscripciones: se corta donde falta una
      for (let i = 0; i < 4; i++) { const a = col(i) + rd + 3, e = col(i + 1) - rd - 3, u = Math.min(lee(i), lee(i + 1)), roto = i === FAL - 1 || i === FAL; x.strokeStyle = this.rgb(gris, neg, u); x.lineWidth = 1;
        if (roto && fal < 1) { x.setLineDash([3, 4]); x.globalAlpha = al * (1 - fal); x.beginPath(); x.moveTo(a, yl); x.lineTo(e, yl); x.stroke(); x.setLineDash([]); x.globalAlpha = al * fal; }
        x.beginPath(); x.moveTo(a, yl); x.lineTo(e, yl); x.stroke(); x.globalAlpha = al; }
      for (let i = 0; i < 5; i++) { const X = col(i), u = lee(i);
        for (let s = 0; s < NS[i]; s++) { x.fillStyle = this.rgb(cla, med, u); this.punto(x, X, yl + (s + 1) * sp + 6, rs); }
        if (i !== FAL) { x.fillStyle = this.rgb(gris, neg, u); this.punto(x, X, yl, rd); continue; }
        if (fal < 1) { x.strokeStyle = this.rgb(gris, med, u); x.lineWidth = 1.25; x.setLineDash([2.5, 3]); this.aro(x, X, yl, rd - .5); x.setLineDash([]); }
        const pu = this.cl((T - 3.5) / 1.1); if (pu > 0 && pu < 1) { x.strokeStyle = 'rgba(17,17,19,' + (.5 * (1 - pu)) + ')'; x.lineWidth = 1; this.aro(x, X, yl, rd + 4 + pu * 12); }
        if (fal > 0) { x.fillStyle = '#111113'; this.punto(x, X, yl, rd * fal); }
        if (t < 0) { x.strokeStyle = '#111113'; x.lineWidth = 1; this.aro(x, X, yl, rd + 6); } }
      x.globalAlpha = 1;
    });
    x.font = '400 ' + (mov ? 12 : 13) + 'px Manrope, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#6B6A68'; A.forEach((a, i) => x.fillText(a, col(i), yl - rd - (mov ? 12 : 16))); x.textAlign = 'left';
  }, quieto);
}
// ---- Litigación masiva: cientos de puntos casi iguales; cada uno se prepara con el mismo criterio ----
litiga(quieto) {
  const gris = [107, 106, 104], neg = [17, 17, 19];
  this.lienzo(this.el.lit, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const mov = W < 460, nc = mov ? 10 : 18, nr = mov ? 12 : 12, mx = mov ? 20 : 34, my = mov ? 22 : 30, cw = (W - 2 * mx) / nc, rh = (H - 2 * my) / nr, L = cw * .46;
    this.bucle(t, 10, .9, 8.6, (T, n, al) => {
      x.globalAlpha = al; x.strokeStyle = '#111113'; x.lineWidth = 1;
      for (let j = 0; j < nr; j++) for (let i = 0; i < nc; i++) {
        const cx = mx + i * cw + cw * .2, cy = my + (j + .5) * rh, u = this.ss((T - 1 - ((i / nc) * .62 + (j / nr) * .38) * 5.2) / .8), z = 1 - u;
        const X = cx + (this.az(i + n * 5, j) - .5) * 3.4 * z, Y = cy + (this.az(j + n * 3, i + 7) - .5) * 3.4 * z, r = (2 + this.az(i, j + n * 3) * 1.5) * z + 2.6 * u;
        x.fillStyle = u >= 1 ? '#111113' : this.rgb(gris, neg, u); this.punto(x, X, Y, r);
        if (u > 0) { x.beginPath(); x.moveTo(cx + 7, cy); x.lineTo(cx + 7 + L * u, cy); x.stroke(); }
      }
      x.globalAlpha = 1;
    });
  }, quieto);
}
// ---- Decide el abogado: los trámites preparados se detienen ante la revisión; el primero espera ----
espera(quieto) {
  this.lienzo(this.el.dec, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const mov = W < 600, y = Math.round(H * .56) + .5, xr = Math.round(W * (mov ? .8 : .72)) + .5, g0 = mov ? 24 : 34, X0 = xr - (mov ? 20 : 26), T = t < 0 ? 0 : t;
    x.strokeStyle = '#111113'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, y); x.lineTo(xr, y); x.stroke();
    x.strokeStyle = '#A5A3A0'; x.setLineDash([3, 4]); x.beginPath(); x.moveTo(xr, y); x.lineTo(W, y); x.stroke(); x.setLineDash([]);
    x.strokeStyle = '#111113'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(xr, y - H * .34); x.lineTo(xr, y + H * .34); x.stroke();
    if ('letterSpacing' in x) x.letterSpacing = '1.5px'; x.font = '600 ' + (mov ? 11 : 12) + 'px Manrope, sans-serif'; x.fillStyle = '#6B6A68'; x.textBaseline = 'alphabetic'; x.textAlign = mov ? 'right' : 'left'; x.fillText('REVISIÓN DEL ABOGADO', mov ? xr - 12 : xr + 16, y - H * .34 + 10); if ('letterSpacing' in x) x.letterSpacing = '0px';
    for (let k = 0, X = X0; X > 6; k++) { x.fillStyle = '#111113'; this.punto(x, X, y, mov ? 4 : 4.5); X -= g0 * (1 + k * .14); }
    const ph = (T % 3.6) / 3.6, rr = t < 0 ? 12 : 9 + 10 * this.ss(ph), a = t < 0 ? .5 : .55 * (1 - this.sm(ph));
    x.strokeStyle = 'rgba(17,17,19,' + a + ')'; x.lineWidth = 1; this.aro(x, X0, y, rr);
    x.font = '400 ' + (mov ? 13 : 14) + 'px Manrope, sans-serif'; x.fillStyle = '#6B6A68'; x.textAlign = 'right'; x.fillText('Espera tu revisión', X0 + 5, y + (mov ? 34 : 38)); x.textAlign = 'left';
  }, quieto);
}
// ---- hacia el contacto: los puntos crecen hasta volverse el fondo negro ----
grada(quieto) {
  this.lienzo(this.el.grada, (x, W, H, t) => {
    const q = W < 620 ? 14 : 18, h = q * .866, T = t < 0 ? 0 : t; x.clearRect(0, 0, W, H); x.fillStyle = '#111113'; x.beginPath();
    for (let j = 0; j <= H / h + 1; j++) for (let i = -1; i <= W / q + 1; i++) { const X = (i + (j & 1) / 2) * q, Y = j * h, v = Y / H, r = q * .62 * Math.pow(this.cl(v * 1.16 + .05 * Math.sin(X / W * 7 + T * .45) * (1 - v)), 1.25); if (r > .3) { x.moveTo(X + r, Y); x.arc(X, Y, r, 0, 6.2832); } }
    x.fill(); x.fillRect(0, H - 3, W, 3);
  }, quieto);
}
}`;
export default {css,html,js};
