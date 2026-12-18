// 5 · Manecillas. Fondo hueso.
// Portada: el muro de relojes de Horas (d15): cada reloj a su ritmo, se coordinan y las manecillas forman la A, en bermellón.
// Etapas: los relojes de Horas, con el bermellón en las manecillas y sin fondos bermellón; Ordena cierra el vértice de la A.
// Casos: una fila de relojes que retrocede inscripción por inscripción (títulos) y un reloj por causa de Horas, tranquilo (fraude).
// Fuera: el logo blanco sobre bermellón, las secciones bermellón y la cuenta «de 8 horas a 30 minutos».
import {C,logo,flecha,etapasLead,kitS,navS,etapasS,casosS,confS,botones,pieS,problema,solucion,casos,decide,contacto,lead,kicker} from './comun.mjs';
import {cab2,util} from '../../propuestas/src/comun.mjs';

const css=kitS+`
.r{background:#F3F1EC;color:#111113}canvas{display:block;width:100%;height:100%}
.hero{position:relative;height:940px;overflow:hidden}.hero>.cv{position:absolute;inset:0}.hero .nav{position:relative}
.ht{position:absolute;left:40px;top:150px;width:min(60vw,900px)}.ht .k{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#6B6A68;margin-bottom:20px}.ht h1{font-size:clamp(58px,9.4vw,180px);line-height:.95;letter-spacing:-.066em;margin-left:-.05em}.ht h1 span{display:block}.hb{display:flex;align-items:center;gap:32px;margin-top:40px;padding-bottom:14px}.hb p{font-size:20px;line-height:1.4;max-width:20em}
.gr{font-weight:300;font-size:clamp(40px,5.6vw,104px);line-height:.99;letter-spacing:-.056em;max-width:12em}
.ps{display:grid;grid-template-columns:1fr 1fr;gap:40px;padding:130px 40px 0}.ps>div{border-top:1px solid #111113;padding-top:26px}.ps h2{font-weight:300;font-size:clamp(32px,3.5vw,56px);line-height:1.04;letter-spacing:-.04em}.ps p{margin-top:18px;font-size:19px;max-width:28em;color:#6B6A68}
.et{padding:160px 40px 0}.eta{margin-top:80px}.eta .cv{width:100%;max-width:340px;aspect-ratio:1;height:auto;margin-bottom:34px}.eta .v{font-size:clamp(44px,4.6vw,84px);line-height:1;letter-spacing:-.052em}.eta h3{margin-top:16px;font-size:21px}
.ca{padding:160px 40px 0}.ca .sub{margin-top:24px;font-size:20px;max-width:30em;color:#6B6A68}.cs{margin-top:72px}.cs .cv{height:220px;margin-bottom:28px}
.dc{margin-top:160px;background:#111113;color:#F3F1EC;padding:140px 40px 130px}.dc>p{margin-top:28px;font-size:22px;line-height:1.45;max-width:32em;color:#D9D5CA}.dc .conf{margin-top:96px}.dc .conf span{color:#A5A3A0}
.fin{padding:150px 40px 160px}.fin h2{font-weight:300;font-size:clamp(50px,8.8vw,168px);line-height:.95;letter-spacing:-.065em;margin-left:-.04em}.fin>p{margin-top:32px;font-size:22px;line-height:1.45;max-width:26em}.fin .bts{margin-top:44px}.fin .btn{min-height:60px;padding:0 32px;font-size:17px}
.pie{background:#111113;color:#F3F1EC;padding:60px 40px 40px}.pie .cp{color:#A5A3A0;opacity:1}
@media(max-width:860px){.hero{height:900px}.ht{left:20px;right:20px;width:auto;top:104px}.ht h1{font-size:68px}.hb{display:block;margin-top:24px}.hb p{font-size:18px}.hb .btn{margin-top:22px}
.gr{font-size:43px}.ps{grid-template-columns:1fr;gap:48px;padding:84px 20px 0}.ps h2{font-size:34px}.ps p{font-size:17px}
.et{padding:100px 20px 0}.eta{margin-top:48px}.eta .cv{max-width:300px}.eta .v{font-size:54px}
.ca{padding:100px 20px 0}.ca .sub{font-size:18px}.cs{margin-top:48px;gap:56px}.cs .cv{height:180px;margin-bottom:22px}
.dc{margin-top:110px;padding:90px 20px 84px}.dc>p{font-size:19px}.dc .conf{margin-top:56px}
.fin{padding:100px 20px 110px}.fin h2{font-size:58px}.fin>p{font-size:19px}.fin .bts{margin-top:32px}
.pie{padding:48px 20px 32px}}`;

const fig=i=>`<div class="cv"><canvas ref="{{ e${i} }}" aria-hidden="true"></canvas></div>`;
const caso=[
 '<div class="cv"><canvas ref="{{ titulos }}" role="img" aria-label="Una fila de relojes retrocede en el tiempo, inscripción por inscripción; falta uno y se completa con las manecillas en la A bermellón"></canvas></div>',
 '<div class="cv"><canvas ref="{{ causas }}" role="img" aria-label="Muchos relojes, uno por causa; los que juntan las manecillas en la A bermellón están listos para la revisión del abogado"></canvas></div>'];

const html=`<div class="r" id="inicio">
<section class="hero"><div class="cv"><canvas ref="{{ campo }}" role="img" aria-label="Un muro de relojes, cada uno a su propio ritmo, que se coordinan hasta que todas las manecillas forman la A de Macte en bermellón"></canvas></div>${navS(logo(C.negro,C.b))}
<div class="ht" ref="{{ txt }}"><p class="k">${kicker}</p><h1><span>Tus horas,</span> <span>de vuelta.</span></h1><div class="hb"><p>${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></div></section>
<section class="ps"><div><h2>${problema.t}</h2><p>${problema.p}</p></div><div><h2>${solucion.t}</h2><p>${solucion.p}</p></div></section>
<section class="et" id="como-trabajamos"><h2 class="gr">${etapasLead}</h2>${etapasS(fig)}</section>
<section class="ca" id="casos"><h2 class="gr">${casos.t}</h2><p class="sub">${casos.p}</p>${casosS(i=>caso[i])}</section>
<section class="dc"><h2 class="gr">${decide.t}</h2><p>${decide.p}</p>${confS()}</section>
<section class="fin" id="contacto"><h2>${contacto.t}</h2><p>${contacto.p}</p>${botones()}</section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['campo','txt','e0','e1','e2','titulos','causas'],'this.campo(q); this.etapas(q); this.titulos(q); this.causas(q);')}
${util}
// ángulos desde las 12, en sentido del reloj; LA = las dos piernas de la A
get LA() { return [Math.PI - .4407, Math.PI + .4407]; }
uneA(x, cx, cy, r, a, b) { const p = (z) => [cx + Math.sin(z) * r, cy - Math.cos(z) * r], A = p(a), B = p(b); x.moveTo(A[0], A[1]); x.lineTo(cx, cy); x.lineTo(B[0], B[1]); }
gira(p, q, u) { const D = Math.PI * 2, m = (v) => ((v % D) + D) % D; return [p[0] + m(q[0] - p[0]) * u, p[1] - m(p[1] - q[1]) * u]; }
discos(x, L, rr, c) { x.fillStyle = c; x.beginPath(); for (const [cx, cy] of L) { x.moveTo(cx + rr, cy); x.arc(cx, cy, rr, 0, 7); } x.fill(); }
// portada de Horas: fondo hueso, esferas piedra; solo las manecillas que forman la A van en bermellón
campo(quieto) {
  const c = this.el.campo, m = quieto ? { x: -9999, y: -9999 } : this.puntero(c), P = Math.PI, LA = this.LA;
  const S = [(i, j) => [this.az(i, j) * 6.28, this.az(j + 7, i) * 6.28], (i, j) => [[P / 2, P], [P, P * 1.5], [0, P / 2], [P * 1.5, 0]][(i & 1) + (j & 1) * 2], (i, j) => { const a = (i + j) * .42; return [a, a + P]; }, () => [P / 2, P * 1.5], () => LA];
  this.lienzo(c, (x, W, H, t) => {
    const mov = W < 620, n = mov ? 7 : W < 1150 ? 14 : 20, q = W / n, ny = Math.floor((H - (mov ? 84 : 102)) / q), e = this.el.txt, R = [e.offsetLeft - 8, e.offsetTop - 8, e.offsetLeft + e.offsetWidth + 8, e.offsetTop + e.offsetHeight + 8], ho = 1.5, tr = 2.6, pe = ho + tr, T = t < 0 ? pe * 4 + 1 : t + pe * 3 + .9, k = Math.floor(T / pe), w = T - k * pe, a0 = k % 5, a1 = (k + 1) % 5, r = q * .41; x.fillStyle = '#F3F1EC'; x.fillRect(0, 0, W, H); const L = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < n; i++) { const cx = (i + .5) * q, cy = H - (j + .5) * q; if (cx + q / 2 > R[0] && cx - q / 2 < R[2] && cy + q / 2 > R[1] && cy - q / 2 < R[3]) continue; L.push([i, j, cx, cy]); }
    x.fillStyle = '#E6E3DA'; x.beginPath(); for (const [, , cx, cy] of L) { x.moveTo(cx + q * .46, cy); x.arc(cx, cy, q * .46, 0, 7); } x.fill(); x.lineWidth = Math.max(3, q * .088); x.lineJoin = 'miter'; x.miterLimit = 10;
    const g = [[], []]; for (const [i, j, cx, cy] of L) { const de = Math.hypot(i - n * .72, j - ny * .4) / n, u = this.sm((w - ho - de * 1.1) / 1.5); let [a, b] = this.gira(S[a0](i, j), S[a1](i, j), u); const d = Math.hypot(cx - m.x, cy - m.y), f = this.sm(1.25 - d / (q * 3)); if (f > 0) { const z = Math.atan2(cx - m.x, m.y - cy) + P / 2; const c2 = (v, o) => v + Math.atan2(Math.sin(o - v), Math.cos(o - v)) * f; a = c2(a, z); b = c2(b, z + P); } const esA = (a1 === 4 ? u : a0 === 4 ? 1 - u : 0) * (1 - f); g[esA > .9 ? 1 : 0].push([cx, cy - esA * q * .17, a, b]); }
    g.forEach((l, z) => { x.strokeStyle = z ? '#E0432B' : '#111113'; x.beginPath(); for (const [cx, cy, a, b] of l) this.uneA(x, cx, cy, r, a, b); x.stroke(); });
  }, quieto);
}
etapas(quieto) {
  const E = this.el, LA = this.LA, P = Math.PI, disco = (x, W, H, c) => { x.clearRect(0, 0, W, H); x.fillStyle = c; x.beginPath(); x.arc(W / 2, H / 2, W / 2, 0, 7); x.fill(); x.lineJoin = 'miter'; x.miterLimit = 10; };
  // Ordena: manecillas sueltas se juntan en las dos piernas y cierran el vértice de la A, en bermellón
  this.lienzo(E.e0, (x, W, H, t) => {
    disco(x, W, H, '#E6E3DA'); const T = t < 0 ? 6 : (t + 2) % 9, n = 14, u = this.sm((T - 1.6) / 2.4) * (1 - this.sm((T - 8) / 1)), un = this.sm((u - .88) / .12), cy = H * .5 - W * .15 * u, r = W * .36;
    x.lineWidth = W * (.006 + .036 * Math.pow(u, 6));
    if (un < 1) { x.globalAlpha = 1 - un; x.strokeStyle = '#111113'; x.beginPath(); for (let i = 0; i < n; i++) { const a = LA[i % 2] + (this.az(i, 2) - .5) * 5.6 * (1 - u) + Math.sin((T + i) * 1.3) * .12 * (1 - u); x.moveTo(W / 2, cy); x.lineTo(W / 2 + Math.sin(a) * r, cy - Math.cos(a) * r); } x.stroke(); }
    if (un > 0) { x.globalAlpha = un; x.strokeStyle = '#E0432B'; x.beginPath(); this.uneA(x, W / 2, cy, r, LA[0], LA[1]); x.stroke(); }
    x.globalAlpha = 1;
  }, quieto);
  // Automatiza: el reloj anda solo; las horas que pasa quedan marcadas
  this.lienzo(E.e1, (x, W, H, t) => {
    disco(x, W, H, '#111113'); const T = t < 0 ? 4.4 : t, a = T * .9, v = ((a % (P * 2)) + P * 2) % (P * 2);
    for (let i = 0; i < 12; i++) { const z = (i + 1) * P / 6; x.fillStyle = z <= v + .001 ? '#F3F1EC' : '#6B6A68'; x.beginPath(); x.arc(W / 2 + Math.sin(z) * W * .42, H / 2 - Math.cos(z) * W * .42, W * .011, 0, 7); x.fill(); }
    x.strokeStyle = '#FF6A4D'; x.lineWidth = W * .042; x.beginPath(); this.uneA(x, W / 2, H / 2, W * .34, a, a / 12 + P * .8); x.stroke();
  }, quieto);
  // Crece: el mismo reloj se multiplica y todos marcan la A
  this.lienzo(E.e2, (x, W, H, t) => {
    disco(x, W, H, '#E6E3DA'); const T = t < 0 ? 6 : (t + 2.4) % 10, v = [1, 3, 5], sal = this.sm((T - 9.3) / .6), f = T < 1.8 ? 0 : T < 3.6 ? 1 : 2, pr = [0, 1.8, 3.6][f], u = this.sm((T - pr) / .8), n = v[f], q = W * .86 / n;
    x.strokeStyle = '#E0432B'; x.lineWidth = q * .085; x.beginPath();
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const cx = W * .07 + (i + .5) * q, cy = H * .07 + (j + .5) * q; if (Math.hypot(cx - W / 2, cy - H / 2) > W * .5 - q * .42) continue; const z = (1 - u) * P * 1.2 + sal * 3; this.uneA(x, cx, cy - q * .18, q * .42, LA[0] - z, LA[1] + z); }
    x.stroke();
  }, quieto);
}
// estudio de títulos: una fila de relojes retrocede, inscripción por inscripción; falta uno y se completa con la A
titulos(quieto) {
  const P = Math.PI, LA = this.LA, D = P * 2;
  this.lienzo(this.el.titulos, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const n = 7, fal = 2, g = W * .035, q = Math.min((W * .96 - g * (n - 1)) / n, H * .8), x0 = (W - n * q - (n - 1) * g) / 2, cy = H / 2, r = t < 0 ? 7 : (t + .6) % 10, ab = 1 - this.sm((r - 9.1) / .7), rr = q * .46;
    x.fillStyle = '#D9D5CA'; x.fillRect(x0 + q / 2, cy - .75, (n - 1) * (q + g), 1.5); x.lineJoin = 'miter'; x.miterLimit = 10;
    for (let k = 0; k < n; k++) {
      const i = n - 1 - k, cx = x0 + i * (q + g) + q / 2, f = i === fal, ap = (f ? this.sm((r - 3.3) / .7) : this.sm((r - .3 - k * .45 - (i < fal ? 1.8 : 0)) / .6)) * ab;
      if (f && ap < 1) { x.globalAlpha = this.sm((r - 2.1) / .4) * ab; x.strokeStyle = '#6B6A68'; x.lineWidth = 1.5; x.setLineDash([5, 5]); x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.stroke(); x.setLineDash([]); }
      if (ap <= 0) { x.globalAlpha = 1; continue; }
      x.globalAlpha = ap; this.discos(x, [[cx, cy]], rr, '#E6E3DA');
      const re = (1 - ap) * D * 1.25, h = f ? LA[0] : this.az(i, 4) * D, mi = f ? LA[1] : this.az(i, 9) * D;
      x.strokeStyle = f ? '#E0432B' : '#111113'; x.lineWidth = q * .085; x.beginPath(); this.uneA(x, cx, cy - (f ? q * .15 * ap : 0), q * .38, h + re / 12, mi + re); x.stroke(); x.globalAlpha = 1;
    }
  }, quieto);
}
// fraude bancario: un reloj por causa, cada uno a su ritmo; los que juntan la A en bermellón esperan la revisión
causas(quieto) {
  const LA = this.LA;
  this.lienzo(this.el.causas, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const n = W < 500 ? 9 : 15, q = W / n, ny = Math.max(1, Math.floor(H / q)), oy = (H - ny * q) / 2, T = t < 0 ? 12 : t + 12, L = [], G = [[], []];
    for (let j = 0; j < ny; j++) for (let i = 0; i < n; i++) {
      const pe = 15 + this.az(i, j) * 12, v = (T / pe + this.az(j, i + 3)) % 1, cx = (i + .5) * q, cy = oy + (j + .5) * q, w = T * (.3 + this.az(i, j + 2) * .4) + this.az(i + 5, j) * 6.28, u = this.sm((v - .8) / .05) * (1 - this.sm((v - .95) / .05)), p = u > 0 ? this.gira([w / 12 + i, w], LA, u) : [w / 12 + i, w];
      L.push([cx, cy]); G[u > .9 ? 1 : 0].push([cx, cy - u * q * .14, p[0], p[1]]);
    }
    this.discos(x, L, q * .43, '#E6E3DA'); x.lineJoin = 'miter'; x.miterLimit = 10; x.lineWidth = Math.max(1.6, q * .075);
    G.forEach((l, z) => { x.strokeStyle = z ? '#E0432B' : '#111113'; x.beginPath(); for (const [a, b, y, k] of l) this.uneA(x, a, b, q * .34, y, k); x.stroke(); });
  }, quieto);
}
}`;
export default {css,html,js};
