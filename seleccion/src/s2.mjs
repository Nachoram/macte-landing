// 2 · Prisma. Una idea: entra disperso, sale listo.
// Portada: el prisma de Corriente (d9): los trazos enredados chocan con la A y salen ordenados. Es la única A protagonista.
// Etapas: lo que pasa dentro del prisma, sin la A: entra la mezcla con que trabaja tu equipo, se ordena, se arma y salen procesos terminados.
// Casos: los de Corriente, cortos. Títulos en tres tiempos (busca dónde falta, lo pide, lo automatiza); fraude, simple, tal como gustó.
// Cierre: un laberinto de verdad (paredes que nunca se cruzan) con la A escondida como un pasillo de paredes bermellón; en reposo se resuelve solo, con calma.
import {C,logo,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,navS,confS,botones,pieS,kitS} from './comun.mjs';
import {cab2,util} from '../../propuestas/src/comun.mjs';

// margen lateral que deja el contenido en un contenedor de 1280 px
const X='max(40px,calc(50% - 640px))';
const css=kitS+`.r{background:#111113;color:#F3F1EC}canvas{display:block;width:100%;height:100%}.r p{line-height:1.5}
.r a:focus-visible{outline:2px solid #FF6A4D;outline-offset:4px}
.osc .btn,.nav .btn{background:#F3F1EC;color:#111113}.osc .btn:hover,.nav .btn:hover{background:#E6E3DA}.osc .sec{background:transparent;color:#F3F1EC;box-shadow:inset 0 0 0 1px #F3F1EC}.osc .sec:hover{background:transparent;box-shadow:inset 0 0 0 2px #F3F1EC}
.kk{font-size:13px;font-weight:600;line-height:1.4;letter-spacing:.12em;text-transform:uppercase}
.nav{padding-left:${X};padding-right:${X}}
.t2{font-weight:300;font-size:clamp(40px,4.8vw,72px);line-height:1.02;letter-spacing:-.04em;max-width:13em}
.hero{display:flex;flex-direction:column}.hero .cv{height:440px}.ht{padding:32px ${X} 112px}.ht .kk{color:#A5A3A0}.ht h1{margin:16px 0 0 -.04em;font-size:clamp(52px,7.4vw,120px);line-height:.95;letter-spacing:-.045em}.ht h1 span{display:block}.ht .ba{display:flex;justify-content:space-between;align-items:flex-end;gap:48px;margin-top:40px}.ht .ba p{font-size:19px;max-width:30em}
.ps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:48px;margin:0 ${X};padding:112px 0 144px;border-top:1px solid #6B6A68}.ps h2{font-weight:300;font-size:clamp(32px,3.4vw,52px);line-height:1.04;letter-spacing:-.035em}.ps .pb h2{color:#A5A3A0}.ps p{margin-top:24px;max-width:26em;color:#A5A3A0}
.cl{background:#F3F1EC;color:#111113}.cl a:focus-visible{outline-color:#E0432B}
.cab{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:48px;align-items:end}.cab>h2{grid-column:span 2}.cab p{font-size:19px;color:#6B6A68;max-width:24em}
.co{padding:160px ${X} 144px}.fl{height:360px;margin-top:80px}.zl{display:none}
.co .eta{margin-top:40px;gap:48px}.co .eta li{border-top:1px solid #111113;padding-top:24px}.co .eta .v{font-size:44px;line-height:1;letter-spacing:-.035em}.co .eta h3{margin-top:16px;font-size:18px;font-weight:600}.co .eta p:not(.v){margin-top:8px;font-size:17px;color:#6B6A68;max-width:22em}
.ca{padding:0 ${X} 160px}.ca .cab{border-top:1px solid #D9D5CA;padding-top:120px}
.cs{margin-top:72px;gap:48px}.cs .fg{height:208px}.pz{display:flex;max-width:none;gap:16px;margin-top:24px;font-size:13px;font-weight:600;line-height:1.4;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}.pz>*{flex:1;padding-top:12px;border-top:2px solid #D9D5CA;transition:color .6s cubic-bezier(.2,.7,.2,1),border-color .6s cubic-bezier(.2,.7,.2,1)}.pz .on{color:#111113;border-top-color:#111113}
.cs .tx{margin-top:40px}.cs .k{margin:0;font-size:13px;letter-spacing:.12em;color:#6B6A68}.cs h3{margin-top:12px;font-size:24px;font-weight:600}.cs .tx>p:last-child{margin-top:8px;max-width:28em}
.de{background:#E6E3DA;color:#111113;padding:144px ${X}}.de a:focus-visible{outline-color:#E0432B}.de h2{font-weight:300;font-size:clamp(40px,4.8vw,72px);line-height:1.02;letter-spacing:-.04em}.de .cab p{color:#111113}.de .conf{margin-top:80px;gap:48px}.de .conf span{font-size:17px;text-wrap:pretty}
.ct{display:grid;grid-template-columns:5fr 7fr;gap:48px;align-items:center;padding:144px ${X}}.ct h2{font-weight:300;font-size:clamp(46px,5.4vw,88px);line-height:.98;letter-spacing:-.045em}.ct .ft>p{margin-top:28px;font-size:19px;max-width:22em;color:#A5A3A0}.ct .bts{margin-top:40px}.ct .cv{height:600px}
.pie{border-top:1px solid #6B6A68;padding:56px ${X} 40px}.pie .ds,.pie .cp{color:#A5A3A0;opacity:1}
@media(max-width:860px){.nav{padding-left:20px;padding-right:20px}.hero .cv{height:330px}.ht{padding:24px 20px 80px}.ht h1{font-size:48px;line-height:.98}.ht .ba{display:block;margin-top:24px}.ht .ba p{font-size:17px}.ht .btn{margin-top:28px}
.ps{grid-template-columns:1fr;gap:48px;margin:0 20px;padding:80px 0 96px}.ps h2{font-size:32px}.ps p{margin-top:16px}
.cab{display:block}.cab p{margin-top:20px;font-size:17px}.t2,.de h2{font-size:40px}
.co{padding:96px 20px}.fl{height:248px;margin-top:48px}.zl{display:grid;grid-template-columns:repeat(3,1fr);margin-top:12px;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}.zl span:nth-child(2){text-align:center}.zl span:last-child{text-align:right}.co .eta{margin-top:48px;gap:40px}
.ca{padding:0 20px 96px}.ca .cab{padding-top:96px}.cs{margin-top:48px;gap:72px}.cs .fg{height:160px}.pz{gap:8px;font-size:12px;letter-spacing:.08em}.pz>*{flex:1 1 auto}.bts .btn{flex:1 1 auto;justify-content:center}.cs .tx{margin-top:32px}.cs h3{font-size:22px}
.de{padding:96px 20px}.de .conf{margin-top:56px}
.ct{display:block;padding:96px 20px}.ct h2{font-size:44px}.ct .ft>p{font-size:17px}.ct .bts{margin-top:32px}.ct .cv{height:440px;margin-top:56px}
.pie{padding:48px 20px 32px}}`;

const lg=logo(C.hueso,C.bc);
// etapas con su propio marcado: un solo lienzo encima de las tres columnas, para que la mezcla entre por Ordena y salga por Crece
const etaS=`<div class="fl"><canvas ref="{{ flujo }}" role="img" aria-label="Por la izquierda entran trazos revueltos, la mezcla con que trabaja hoy un equipo. Se alinean en renglones, se arman como documentos y salen por la derecha como procesos terminados."></canvas></div><p class="zl" aria-hidden="true"><span>Ordena</span><span>Automatiza</span><span>Crece</span></p><ol class="eta" ref="{{ eta }}">${etapas.map(e=>`<li><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol>`;
// casos cortos: «ya construimos esto», una figura y un párrafo cada uno
const fig=[
 `<div class="fg"><canvas ref="{{ tit }}" role="img" aria-label="Una cadena de títulos recorrida hacia atrás: encuentra el tramo que falta, lo pide y lo completa"></canvas></div><ol class="pz" aria-hidden="true"><li ref="{{ b0 }}">Busca dónde falta</li><li ref="{{ b1 }}">Lo pide</li><li ref="{{ b2 }}">Lo automatiza</li></ol>`,
 `<div class="fg"><canvas ref="{{ fra }}" role="img" aria-label="Muchas causas llegan, se ordenan frente a un filtro y pasan una a una"></canvas></div><p class="pz" aria-hidden="true"><span>Cada línea, una causa</span></p>`];
const k=['01','02 · Ley 20.009'];
const casS=`<ul class="cs">${casos.l.map((c,i)=>`<li id="${c.id}">${fig[i]}<div class="tx"><p class="kk k">${k[i]}</p><h3>${c.t}</h3><p>${c.p}</p></div></li>`).join('')}</ul>`;

const html=`<div class="r" id="inicio">
<section class="hero osc">${navS(lg)}
<div class="cv"><canvas ref="{{ prisma }}" role="img" aria-label="Trazos enredados llegan desde la izquierda, chocan con la A de Macte y salen ordenados en líneas paralelas"></canvas></div>
<div class="ht"><p class="kk">${kicker}</p><h1><span>Entra disperso.</span> <span>Sale listo para revisar.</span></h1><div class="ba"><p>${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></div></section>
<section class="ps osc"><div class="pb"><h2>${problema.t}</h2><p>${problema.p}</p></div><div><h2>${solucion.t}</h2><p>${solucion.p}</p></div></section>
<section class="co cl" id="como-trabajamos"><div class="cab"><h2 class="t2">${etapasLead}</h2><p>Entra la mezcla con que hoy trabaja tu equipo. Salen procesos terminados, listos para revisar.</p></div>${etaS}</section>
<section class="ca cl" id="casos"><div class="cab"><h2 class="t2">${casos.t}</h2><p>${casos.p}</p></div>${casS}</section>
<section class="de"><div class="cab"><h2>${decide.t}</h2><p>${decide.p}</p></div>${confS()}</section>
<section class="ct osc" id="contacto"><div class="ft"><h2>${contacto.t}</h2><p>${contacto.p}</p>${botones()}</div><div class="cv"><canvas ref="{{ lab }}" role="img" aria-label="Un laberinto cerrado. Desde cualquier pasillo, un trazo recorre el camino sin cruzar paredes y llega a la A de Macte, escondida en el laberinto"></canvas></div></section>
${pieS(lg)}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['prisma','flujo','eta','tit','b0','b1','b2','fra','lab'],'this.lona = window.innerHeight > 2000; this.prisma(q); this.flujo(q); this.tracto(q); this.causas(q); this.lab(q);')}
${util}ez(u) { u = this.cl(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
mezcla(a, b, u) { const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return 'rgb(' + p.map((v, i) => Math.round(v + (q[i] - v) * u)).join(',') + ')'; }
// portada de Corriente: el desorden llega, choca con la A y sale ordenado. Sin degradados: gris antes del prisma, hueso después
prisma(quieto) {
  const c = this.el.prisma, m = quieto ? { x: -9999, y: -9999 } : this.puntero(c), N = 64, S = Array.from({ length: N }, (_, i) => ({ a: this.az(i, 1), b: this.az(i, 2), c: this.az(i, 3), d: this.az(i, 4), e: this.az(i, 5) }));
  this.lienzo(c, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); if (!W || !H) return;
    const T = t < 0 ? 3 : t + 3, mov = W < 620, hA = H * (mov ? .74 : .92), s = hA / 700, cx = W * .56, top = (H - hA) / 2, n = mov ? 34 : N, P = Math.round(Math.max(60, W / 13));
    x.lineCap = 'butt';
    for (let i = 0; i < n; i++) {
      const p = S[i], y0 = top + (i + .5) / n * hA, yu = (y0 - top) / s, xl = cx - yu * 330 / 700 * s, k = Math.floor(p.a * n), yd = H * (.04 + .92 * ((k + .5) / n)), pts = []; let cut = 0;
      for (let q = 0; q <= P; q++) {
        const u = q / P; let X = -60 + u * (W + 120); if (!cut && X >= xl) cut = q; const b = Math.max(0, Math.min(1, X / Math.max(1, xl))), e = b * b * b * (b * (b * 6 - 15) + 10), r = 1 - e;
        let Y = y0 * e + yd * r; const am = r * Math.min(1, r * 1.6);
        Y += am * H * (.20 * Math.sin(X * (.004 + p.b * .007) + p.c * 6.28 + T * (.25 + p.d * .4)) + .11 * Math.sin(X * (.013 + p.d * .014) + p.e * 6.28 - T * (.3 + p.a * .5)));
        X += am * 70 * Math.sin(X * .02 + p.b * 6.28 + T * .35); const dx = X - m.x, dy = Y - m.y, d = Math.hypot(dx, dy); if (d < 130) { const f = Math.pow(1 - d / 130, 2) * 34; Y += dy / (d || 1) * f; }
        pts.push(X, Y);
      }
      if (!cut) cut = P;
      const tr = (a, b) => { x.beginPath(); x.moveTo(pts[a * 2], pts[a * 2 + 1]); for (let q = a + 1; q <= b; q++) x.lineTo(pts[q * 2], pts[q * 2 + 1]); x.stroke(); };
      x.setLineDash([]); x.lineWidth = mov ? 1.1 : 1.4; x.strokeStyle = '#6B6A68'; tr(0, cut); x.strokeStyle = '#A5A3A0'; tr(cut, P);
      x.setLineDash([14 + p.c * 44, 60 + p.d * 170]); x.lineDashOffset = -(T * (60 + p.b * 70) + p.e * 400); x.lineWidth = mov ? 1.6 : 2.2; x.strokeStyle = '#A5A3A0'; tr(0, cut); x.strokeStyle = '#F3F1EC'; tr(cut, P); x.setLineDash([]);
    }
    x.fillStyle = '#FF6A4D'; x.beginPath(); [[0, 700], [330, 0], [660, 700], [605, 700], [330, 116.7], [55, 700]].forEach((q, i) => { const X = cx + (q[0] - 330) * s, Y = top + q[1] * s; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.fill();
  }, quieto);
}
// «Partimos de cómo ya trabaja tu equipo»: lo que pasa dentro del prisma. Cada documento entra como un puñado de trazos revueltos (la mezcla),
// en Ordena se alinean en renglones, en Automatiza se arman como documento y en Crece salen terminados. Siempre ordena, nunca desordena:
// la mezcla solo existe a la entrada y el flujo es continuo, sin reinicios.
flujo(quieto) {
  const c = this.el.flujo, Li = this.el.eta ? Array.from(this.el.eta.children) : [], LEN = [.66, .66, .58, .66, .38];
  this.lienzo(c, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); if (!W || !H) return;
    let z = [[0, W * .3], [W * .35, W * .65], [W * .7, W]];
    if (Li.length === 3) { const b = c.getBoundingClientRect(), r = Li.map((e) => e.getBoundingClientRect()); if (r[1].top < r[0].bottom - 1) z = r.map((q) => [q.left - b.left, q.right - b.left]); }
    const mov = W < 620, nl = mov ? 4 : 5, dw = mov ? 22 : 30, dh = mov ? 30 : 40, Sx0 = mov ? 66 : 96, v = mov ? 20 : 30, T = t < 0 ? 41 : t;
    const Lt = W + dw + 240, per = Math.max(2, Math.round(Lt / Sx0)), Sx = Lt / per, w0 = z[0][1] - z[0][0], w1 = z[1][1] - z[1][0], w2 = z[2][1] - z[2][0];
    x.lineCap = 'round';
    for (let k = 0; k < nl; k++) for (let i = 0; i < per; i++) {
      const id = k * 31 + i, X = ((i * Sx + this.az(id, 20) * (Sx - dw - 8) * .6 + k * Sx * .38 + v * T) % Lt) - dw - 120, cx = X + dw / 2, top = H * (k + .5) / nl + (this.az(k, 40) - .5) * 10 - dh / 2;
      if (X > W + 4 || X < -dw - 120) continue;
      const u1 = this.ez((cx - z[0][0] - w0 * .1) / (w0 * .78)), u2 = this.cl((cx - z[1][0] + 8) / (w1 * .86)), u3 = this.ez((cx - z[2][0] + 6) / (w2 * .22)), e = 1 - u1, yc = H * (.1 + this.az(id, 1) * .8);
      // Crece: sale terminado, en papel y firmado
      if (u3 > 0) { x.globalAlpha = u3; x.fillStyle = '#FBFAF7'; x.fillRect(X, top, dw, dh); x.globalAlpha = 1; }
      // Automatiza: el documento se arma alrededor de sus renglones
      if (u2 > 0) { const pe = 2 * (dw + dh); x.strokeStyle = '#111113'; x.lineWidth = 1 + .4 * u3; x.setLineDash([pe * this.sm(u2 * 1.25), pe]); x.lineDashOffset = 0; x.beginPath(); x.moveTo(X, top); x.lineTo(X + dw, top); x.lineTo(X + dw, top + dh); x.lineTo(X, top + dh); x.closePath(); x.stroke(); x.setLineDash([]); }
      // la mezcla: papeles y trazos que sobran; se van a medida que se ordena
      if (e > .01) { x.strokeStyle = '#A5A3A0'; x.lineWidth = 1.25; x.beginPath(); for (let j = 0; j < 4; j++) { const ax = cx + (this.az(id, j + 30) - .5) * (mov ? 60 : 96), ay = yc + (this.az(id + 3, j + 30) - .5) * (mov ? 56 : 88), an = this.az(j + 30, id) * 3.14 + T * .2 * (this.az(id, j) - .5), l = (mov ? 10 : 14) * (.6 + this.az(id, j + 40)) * e; x.moveTo(ax - Math.cos(an) * l / 2, ay - Math.sin(an) * l / 2); x.lineTo(ax + Math.cos(an) * l / 2, ay + Math.sin(an) * l / 2); } x.stroke(); }
      // Ordena y Automatiza: cada renglón llega revuelto a su lugar y después se escribe, uno tras otro
      for (let j = 0; j < 5; j++) {
        const ox = X + dw * (.17 + LEN[j] / 2), oy = top + dh * (.22 + j * .14), l1 = dw * LEN[j], es = this.sm(u2 * 6.5 - j - .6);
        const ax = cx + (this.az(id, j + 3) - .5) * (mov ? 48 : 80), ay = yc + (this.az(id + 7, j) - .5) * (mov ? 44 : 70) + Math.sin(T * .7 + id + j) * 3 * e, an = ((this.az(j, id) - .5) * 3.2 + Math.sin(T * .5 + id * 1.7 + j) * .25) * e, l = l1 * (1 + (this.az(id, j + 9) - .4) * e);
        const X1 = ax + (ox - ax) * u1, Y1 = ay + (oy - ay) * u1, dx = Math.cos(an) * l / 2, dy = Math.sin(an) * l / 2;
        x.strokeStyle = es > 0 ? this.mezcla('#6B6A68', '#111113', es) : '#6B6A68'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(X1 - dx, Y1 - dy); x.lineTo(X1 + dx, Y1 + dy); x.stroke();
      }
      if (u3 > 0) { x.strokeStyle = '#111113'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(X + dw * .55, top + dh * .9); x.lineTo(X + dw * (.55 + .28 * u3), top + dh * .9); x.stroke(); }
    }
  }, quieto);
}
// estudios de títulos: busca dónde falta (recorre la cadena hacia atrás), lo pide (la solicitud sale y vuelve) y lo automatiza (completa el tramo)
tracto(quieto) {
  const B = [this.el.b0, this.el.b1, this.el.b2]; let fase = -2;
  const marca = (n) => { if (n === fase) return; fase = n; B.forEach((e, i) => { if (e) e.classList.toggle('on', n === 9 || n === i); }); };
  this.lienzo(this.el.tit, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); if (!W || !H) return;
    const per = 11, r = t < 0 ? 9 : t % per, g = Math.max(4, H * .036), lw = Math.max(1.2, g * .26), M = W * .97, x0 = W * .03, px = (u) => x0 + u * (M - x0), py = (v) => H * (.1 + v * .82);
    const ram = [[[1, .5], [.74, .5], [.63, .26], [.34, .26], [.22, .12], [0, .12]], [[1, .5], [.72, .5], [.60, .74], [.44, .74], [.32, .60], [0, .60]], [[.44, .74], [.32, .88], [0, .88]]], nod = [[.88, .5], [.575, .26], [.10, .12], [.50, .74], [.16, .60], [.14, .88]];
    const sx = 1 - this.ez((r - .4) / 4), ha = px(.37), hb = px(.515), yy = py(.26), ve = this.ez((r - 1.9) / .5), sube = this.ez((r - 4.5) / .8), baja = this.ez((r - 5.4) / 1), lle = this.ez((r - 6.6) / .9), fue = t < 0 ? 0 : this.ez((r - 10) / .9);
    marca(t < 0 ? 9 : r < .4 || r >= 10 ? -1 : r < 4.4 ? 0 : r < 6.6 ? 1 : 2);
    x.lineJoin = 'round'; x.lineCap = 'butt';
    const camino = (R) => { x.beginPath(); x.moveTo(px(R[0][0]), py(R[0][1])); for (let i = 1; i < R.length; i++) { const a = R[i - 1], b = R[i]; if (a[1] === b[1]) x.lineTo(px(b[0]), py(b[1])); else { const mx = (px(a[0]) + px(b[0])) / 2; x.bezierCurveTo(mx, py(a[1]), mx, py(b[1]), px(b[0]), py(b[1])); } } x.stroke(); };
    const cadena = (c) => { for (let k = -1; k <= 1; k++) { x.save(); x.translate(0, k * g * .9); x.strokeStyle = c; x.lineWidth = lw; ram.forEach(camino); x.restore(); } x.fillStyle = '#F3F1EC'; x.fillRect(ha, yy - g * 1.9, hb - ha, g * 3.8); nod.forEach((q) => { const X = px(q[0]), Y = py(q[1]); x.fillStyle = '#F3F1EC'; x.fillRect(X - 4, Y - g * 1.8, 8, g * 3.6); x.fillStyle = c; x.fillRect(X - 1.25, Y - g * 2.1, 2.5, g * 4.2); }); };
    // la carpeta completa, sin leer; lo leído queda en negro (de lo más nuevo, a la derecha, a lo más antiguo)
    cadena('#D9D5CA');
    x.save(); x.beginPath(); x.rect(px(sx), 0, W, H); x.clip(); x.globalAlpha = 1 - fue; cadena('#111113'); x.restore();
    if (sx > .001 && sx < .999) { x.fillStyle = '#111113'; x.fillRect(Math.round(px(sx)), 0, 1, H); }
    x.globalAlpha = 1 - fue;
    // lo pide: la solicitud sale del tramo que falta y vuelve con el documento
    const cxg = (ha + hb) / 2;
    if (sube > 0 && lle < 1) { x.globalAlpha = (1 - lle) * (1 - fue); x.strokeStyle = '#6B6A68'; x.lineWidth = 1; x.setLineDash([3, 4]); x.beginPath(); x.moveTo(cxg + .5, yy - g * 1.9); x.lineTo(cxg + .5, yy - g * 1.9 - (yy - g * 1.9) * sube); x.stroke(); x.setLineDash([]); }
    if (baja > 0 && lle < 1) { const dw = g * 2.4, dh = g * 3, Y = -dh + (yy - dh / 2 + dh) * baja; x.globalAlpha = (1 - lle) * (1 - fue); x.fillStyle = '#FBFAF7'; x.fillRect(cxg - dw / 2, Y, dw, dh); x.strokeStyle = '#111113'; x.lineWidth = 1; x.strokeRect(cxg - dw / 2 + .5, Y + .5, dw - 1, dh - 1); x.fillStyle = '#111113'; for (let l = 0; l < 3; l++) x.fillRect(cxg - dw * .3, Y + dh * (.28 + l * .2), dw * (l === 2 ? .35 : .6), 1); }
    // lo automatiza: el tramo se completa
    if (lle > 0) { x.globalAlpha = 1 - fue; x.fillStyle = '#111113'; for (let k = -1; k <= 1; k++) { const w = (hb - ha + 2) * lle; x.fillRect(hb + 1 - w, yy + k * g * .9 - lw / 2, w, lw); } }
    // dónde falta: el único bermellón de la figura, porque es donde hay que mirar
    if (ve > 0 && lle < 1) { x.globalAlpha = ve * (1 - lle) * (1 - fue); x.strokeStyle = '#E0432B'; x.lineWidth = 1.5; x.setLineDash([5, 4]); x.strokeRect(ha + 6.5, yy - g * 1.9 + .5, hb - ha - 13, g * 3.8 - 1); x.setLineDash([]); }
    x.globalAlpha = 1;
  }, quieto);
}
// litigación masiva (Corriente): llega mucho, se ordena frente al filtro y pasa. Tal como gustó: simple
causas(quieto) {
  this.lienzo(this.el.fra, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); if (!W || !H) return; const n = W < 420 ? 10 : 13, T = t < 0 ? 4 : t + 4, gx = W * .68, al = H / n, gr = Math.max(2, al * .34), per = 9;
    for (let i = 0; i < n; i++) { const y = (i + .5) * al; x.fillStyle = '#D9D5CA'; x.fillRect(0, y - .5, W, 1);
      for (let k = 0; k < 3; k++) { const f = (T / per + this.az(i, k) * .55 + k / 3) % 1, L = W * (.05 + this.az(i, k + 5) * .1); let X; if (f < .55) X = -L + (gx - 8) * this.sm(f / .55); else if (f < .74) X = gx - 8 - L; else X = gx - 8 - L + (W - gx + L + 20) * Math.pow((f - .74) / .26, 1.6);
        const ok = this.sm((f - .72) / .05), e = f > .50 && f < .74; x.fillStyle = ok > .5 ? '#111113' : e ? '#6B6A68' : '#A5A3A0'; x.fillRect(X, y - gr / 2, L, gr); } }
    x.fillStyle = '#111113'; x.fillRect(gx, 0, 2, H);
  }, quieto);
}
// laberinto de celdas hexagonales con los ángulos de la A (dy/dx = 700/330). Es un árbol: entre dos celdas hay un solo camino.
// La A es un pasillo sellado de paredes bermellón, abierto solo al pie de cada pierna; todo el laberinto desemboca ahí.
red(W, H, q, mov) {
  const h = q * 1.0606, a = (h * h / 2 - q * q / 8) / h, b = (q * q / 4 + h * h) / (2 * h);
  const nx = Math.max(6, Math.floor((W - 4) / q - .5)), ny = Math.max(6, Math.floor((H - 4 - 2 * b) / h) + 1), ox = (W - (nx - .5) * q) / 2, oy = (H - (ny - 1) * h) / 2, n = nx * ny, P = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) P.push([ox + (i + (j & 1) / 2) * q, oy + j * h]);
  const nb = (k, d) => { const i = k % nx, j = (k - i) / nx, o = j & 1, z = [[i + 1, j], [i + o, j - 1], [i - 1 + o, j - 1], [i - 1, j], [i - 1 + o, j + 1], [i + o, j + 1]][d]; return z[0] < 0 || z[0] >= nx || z[1] < 0 || z[1] >= ny ? -1 : z[1] * nx + z[0]; };
  let sol = null;
  for (let f = mov ? 5 : 7; f >= 3 && !sol; f--) {
    const ja = Math.max(1, Math.round((H * .5 - f * h * .55 - oy) / h)), ia = Math.round((W * (mov ? .5 : .56) - ox) / q - (ja & 1) / 2), ap = ja * nx + ia;
    if (ia < 1 || ia >= nx - 1) continue;
    let p = ap, s = ap, bien = true; const iz = [], de = [];
    for (let k = 0; k < f && bien; k++) { p = nb(p, 4); s = nb(s, 5); if (p < 0 || s < 0) bien = false; else { iz.push(p); de.push(s); } }
    if (!bien) continue;
    const A = iz.slice().reverse().concat([ap], de);
    if (A.some((k) => [0, 1, 2, 3, 4, 5].some((d) => nb(k, d) < 0)) || nb(iz[f - 1], 4) < 0 || nb(de[f - 1], 5) < 0) continue;
    sol = A;
  }
  const enA = new Uint8Array(n), inT = new Uint8Array(n), pad = new Int32Array(n).fill(-1), hijo = new Uint8Array(n), con = new Set(), une = (u, v) => con.add(u < v ? u * n + v : v * n + u);
  let s = 11; const az = () => (s = (s * 16807) % 2147483647) / 2147483647, act = [];
  if (sol) {
    sol.forEach((k, i) => { enA[k] = 1; inT[k] = 1; pad[k] = k; if (i) une(sol[i - 1], k); });
    [[sol[0], 4], [sol[sol.length - 1], 5]].forEach(([pie, d]) => { const v = nb(pie, d); inT[v] = 1; pad[v] = pie; une(v, pie); act.push(v); });
  } else { inT[0] = 1; pad[0] = 0; enA[0] = 1; act.push(0); }
  while (act.length) { const ti = az() < .72 ? act.length - 1 : Math.floor(az() * act.length), k = act[ti], L = []; for (let d = 0; d < 6; d++) { const v = nb(k, d); if (v >= 0 && !inT[v]) L.push(v); } if (!L.length) { act.splice(ti, 1); continue; } const v = L[Math.floor(az() * L.length)]; inT[v] = 1; pad[v] = k; hijo[k] = 1; une(v, k); act.push(v); }
  const aA = (k) => { const r = [k]; let g = 0; while (!enA[k] && g++ < 9999) { k = pad[k]; r.push(k); } return r; };
  const hojas = []; for (let k = 0; k < n; k++) if (inT[k] && !enA[k] && !hijo[k]) hojas.push(k);
  const V = [[q / 2, -a], [0, -b], [-q / 2, -a], [-q / 2, a], [0, b], [q / 2, a]];
  return { P, n, nx, ny, q, h, nb, con, enA, aA, hojas, az, V, sol: sol || [] };
}
// las paredes se dibujan una vez, en un lienzo fuera de pantalla que no se inserta en la página
placa(W, H, N, mov) {
  const c = document.createElement('canvas'), d = Math.min(2, window.devicePixelRatio || 1); c.width = Math.max(1, Math.round(W * d)); c.height = Math.max(1, Math.round(H * d)); const x = c.getContext('2d'); x.scale(d, d);
  const gris = new Path2D(), roja = new Path2D();
  for (let k = 0; k < N.n; k++) for (let dd = 0; dd < 6; dd++) {
    const v = N.nb(k, dd); if (v >= 0 && v < k) continue; if (v >= 0 && N.con.has(k < v ? k * N.n + v : v * N.n + k)) continue;
    const A = N.V[(dd + 5) % 6], B = N.V[dd], p = N.P[k], o = N.enA[k] || (v >= 0 && N.enA[v]) ? roja : gris; o.moveTo(p[0] + A[0], p[1] + A[1]); o.lineTo(p[0] + B[0], p[1] + B[1]);
  }
  x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = mov ? 1.25 : 1.5; x.strokeStyle = '#6B6A68'; x.stroke(gris); x.strokeStyle = '#FF6A4D'; x.stroke(roja);
  return c;
}
// recorrido suave: de centro a centro de celda pasando por el medio de cada abertura; las curvas quedan dentro de las celdas, así que nunca tocan una pared.
// Termina en la puerta de la A, sin entrar: la A no se pinta de otro color.
muestra(N, r) {
  const P = N.P, o = [P[r[0]].slice()], mid = (u, v) => [(P[u][0] + P[v][0]) / 2, (P[u][1] + P[v][1]) / 2];
  if (r.length > 1) { let m0 = mid(r[0], r[1]); o.push(m0); for (let i = 1; i < r.length - 1; i++) { const c = P[r[i]], m1 = mid(r[i], r[i + 1]); for (let s = 1; s <= 6; s++) { const u = s / 6, v = 1 - u; o.push([v * v * m0[0] + 2 * v * u * c[0] + u * u * m1[0], v * v * m0[1] + 2 * v * u * c[1] + u * u * m1[1]]); } m0 = m1; } }
  const L = [0]; for (let i = 1; i < o.length; i++) L.push(L[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1]));
  return { o, L, tot: L[L.length - 1] };
}
traza(x, M, s, al, mov) {
  if (!M || M.o.length < 2 || al <= 0) return; const { o, L } = M; s = Math.max(0, Math.min(M.tot, s)); x.globalAlpha = al; x.strokeStyle = '#F3F1EC'; x.fillStyle = '#F3F1EC'; x.lineWidth = mov ? 1.5 : 2;
  x.beginPath(); x.moveTo(o[0][0], o[0][1]); let i = 1; for (; i < o.length && L[i] <= s; i++) x.lineTo(o[i][0], o[i][1]); let p = o[i - 1]; if (i < o.length) { const f = (s - L[i - 1]) / ((L[i] - L[i - 1]) || 1); p = [o[i - 1][0] + (o[i][0] - o[i - 1][0]) * f, o[i - 1][1] + (o[i][1] - o[i - 1][1]) * f]; x.lineTo(p[0], p[1]); } x.stroke();
  x.lineWidth = 1.5; x.beginPath(); x.arc(o[0][0], o[0][1], mov ? 3 : 4, 0, 7); x.stroke(); x.beginPath(); x.arc(p[0], p[1], mov ? 2.2 : 2.8, 0, 7); x.fill(); x.globalAlpha = 1;
}
lab(quieto) {
  const c = this.el.lab, m = quieto ? { x: -9999, y: -9999 } : this.puntero(c); let N = null, I = null, kk = '', G = [], ini = [], ciclo = 1, mov = false;
  let lx = -1, ly = -1, ult = -99, pc = -1, PR = null, tp = 0, ka = 1, kp = 0, tA = null;
  this.lienzo(c, (x, W, H, t) => {
    if (!W || !H) return; const id = W + 'x' + H;
    if (id !== kk) { kk = id; mov = W < 620; const q = mov ? 25 : W < 700 ? 30 : 36; N = this.red(W, H, q, mov); I = this.placa(W, H, N, mov);
      // recorridos automáticos: desde hojas lejanas, ni muy cortos ni eternos, en orden al azar
      G = N.hojas.map((k) => N.aA(k)).filter((r) => r.length >= (mov ? 10 : 14) && r.length <= (mov ? 30 : 42)).map((r) => this.muestra(N, r));
      if (!G.length) G = N.hojas.map((k) => N.aA(k)).sort((a, b) => b.length - a.length).slice(0, 6).map((r) => this.muestra(N, r));
      for (let i = G.length - 1; i > 0; i--) { const j = Math.floor(N.az() * (i + 1)), s = G[i]; G[i] = G[j]; G[j] = s; } G = G.slice(0, 18);
      ini = []; ciclo = 0; for (const M of G) { ini.push(ciclo); ciclo += M.tot / (N.q * 2.6) + 2.8; } ciclo = Math.max(1, ciclo); pc = -1; }
    x.clearRect(0, 0, W, H); x.drawImage(I, 0, 0, W, H); if (!G.length) return;
    x.lineCap = 'round'; x.lineJoin = 'round';
    if (t < 0) { this.traza(x, G[0], G[0].tot, 1, mov); return; }
    const dt = tA === null ? 0 : Math.min(.1, t - tA); tA = t;
    // el visitante: desde la celda bajo el cursor hasta la A. Si deja el cursor quieto, el laberinto vuelve a resolverse solo
    if (m.x !== lx || m.y !== ly) { lx = m.x; ly = m.y; if (m.x > -999) ult = t; }
    const yo = m.x > -999 && t - ult < 4;
    if (yo) { let b = -1, d = 1e9; for (let k = 0; k < N.n; k++) { const e = Math.hypot(N.P[k][0] - m.x, N.P[k][1] - m.y); if (e < d) { d = e; b = k; } } if (b !== pc) { pc = b; const r = N.aA(b); PR = r.length > 1 ? this.muestra(N, r) : null; tp = t; } }
    ka += ((yo ? 0 : 1) - ka) * Math.min(1, dt * 3); kp += ((yo ? 1 : 0) - kp) * Math.min(1, dt * 4);
    // en reposo: un recorrido a la vez, a paso tranquilo; el anterior se apaga mientras empieza el siguiente
    if (ka > .01) { const tt = t % ciclo; let i = 0; while (i < G.length - 1 && ini[i + 1] <= tt) i++; const M = G[i], d = M.tot / (N.q * 2.6), u = this.sm((tt - ini[i]) / d), pv = G[(i + G.length - 1) % G.length], fp = 1 - this.sm((tt - ini[i]) / 1.4);
      if (fp > 0 && (i > 0 || t > ciclo)) this.traza(x, pv, pv.tot, fp * ka, mov); this.traza(x, M, M.tot * u, ka, mov); }
    if (kp > .01 && PR) this.traza(x, PR, (t - tp) * N.q * 9, kp, mov);
  }, quieto);
}
}`;
export default {css,html,js};
