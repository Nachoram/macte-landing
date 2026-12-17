import {C,logo,flecha,CTA,lead,etapas,etapasLead,cobro,c1,c2,faqHtml,nav,pie} from './base.mjs';
import {cab} from './motor.mjs';
const css=`.r{background:#E0432B;color:#111113}.btn{background:#111113;color:#F3F1EC}.btn:hover{background:#333336}canvas{display:block;width:100%;height:100%}
.hero{position:relative;height:880px;overflow:hidden;background:#E0432B}.hero>.cv{position:absolute;inset:0;-webkit-mask-image:linear-gradient(180deg,transparent 70px,#000 190px);mask-image:linear-gradient(180deg,transparent 70px,#000 190px)}.hero .nav{position:relative;font-weight:600}.ht{position:absolute;left:40px;top:150px;width:min(62vw,1000px)}.ht h1{font-size:clamp(50px,8vw,150px);line-height:.95;letter-spacing:-.062em;color:#F3F1EC;margin-left:-.04em}.ht h1 span{display:block}.hb{position:absolute;left:40px;bottom:44px;width:25em}.hb p{font-size:20px;line-height:1.4;font-weight:600}.hb .btn{margin-top:24px}
.gr{font-weight:300;font-size:clamp(38px,5.4vw,104px);line-height:1.02;letter-spacing:-.048em;max-width:13em}
.et{background:#F3F1EC;padding:120px 0 0}.et>.gr{margin:0 40px;box-sizing:content-box}.tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:80px}.tr .cv{height:500px}.tr .d{padding:34px 40px 100px}.tr .v{font-weight:300;font-size:clamp(46px,5vw,90px);letter-spacing:-.052em;line-height:1}.tr h3{margin-top:18px;font-size:22px}.tr .d p:last-child{margin-top:6px;font-size:18px;max-width:24em}
.c1{background:#E6E3DA}.c1 .cv{height:560px;-webkit-mask-image:linear-gradient(180deg,transparent,#000 110px);mask-image:linear-gradient(180deg,transparent,#000 110px)}.cab{display:grid;grid-template-columns:7fr 5fr;gap:40px;padding:110px 40px 64px}.cab h2{font-weight:300;font-size:clamp(44px,6.4vw,120px);line-height:.96;letter-spacing:-.055em}.cab p{font-size:24px;line-height:1.4}.pasos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:34px 40px;padding:56px 40px 0}.pasos li{border-top:1px solid currentColor;padding-top:16px}.pasos b{display:block;font-weight:600;font-size:20px;line-height:1.35}.pasos span{display:block;margin-top:6px;font-size:18px;line-height:1.5;max-width:22em}.dec{padding:52px 40px 110px;font-size:22px;line-height:1.45;max-width:44em}.dec b{font-weight:600}
.c2{background:#111113;color:#F3F1EC}.c2 .cv{height:360px}.c2 .pasos{grid-template-columns:repeat(4,minmax(0,1fr))}.c2 .pasos span{color:#C9C6BF}.cifs{display:flex;gap:48px;margin-top:38px}.cifs b{display:block;font-weight:300;font-size:clamp(64px,8vw,144px);line-height:.95;letter-spacing:-.065em;white-space:nowrap}.cifs span{display:block;margin-top:12px;font-size:17px;line-height:1.45;max-width:13em}
.co{background:#F3F1EC;padding:120px 40px 110px}.co .gr{max-width:none}.co .gr span{color:#C93A23}.pr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px;margin-top:70px}.pr li{border-top:1px solid #111113;padding-top:18px}.pr p{margin-top:6px;max-width:22em}
.fq{background:#F3F1EC;padding:0 40px 120px;display:grid;grid-template-columns:5fr 7fr;gap:40px}.q{border-top:1px solid #111113}.q:last-child{border-bottom:1px solid #111113}
.fin{position:relative;height:760px;overflow:hidden;background:#E0432B}.fin .cv{position:absolute;inset:0}.fin h2{position:relative;font-weight:300;font-size:clamp(46px,6.6vw,124px);line-height:.96;letter-spacing:-.058em;color:#F3F1EC;padding:100px 40px 0;max-width:8.6em}.fin .btn{position:absolute;left:40px;bottom:56px;min-height:64px;padding:0 36px;font-size:18px}
.pie{background:#111113;color:#F3F1EC;padding:60px 40px 40px}.pie .cp{margin-top:56px;color:#A5A3A0}
@media(max-width:1180px){.hb{width:19em}}
@media(max-width:860px){.hero{height:930px}.hero>.cv{top:auto;height:540px;-webkit-mask-image:linear-gradient(180deg,transparent,#000 90px);mask-image:linear-gradient(180deg,transparent,#000 90px)}.ht{position:relative;left:auto;top:auto;width:auto;padding:20px 20px 0}.ht h1{font-size:57px}.hb{position:relative;left:auto;bottom:auto;width:auto;padding:22px 20px 0}.hb p{font-size:18px}.et{padding-top:84px}.et>.gr{margin:0 20px}.gr{font-size:42px}.tr{grid-template-columns:1fr;margin-top:44px}.tr .cv{height:340px}.tr .d{padding:26px 20px 52px}.cab{display:block;padding:84px 20px 10px}.cab p{margin-top:22px;font-size:20px}.cab h2{font-size:48px}.c1 .cv{height:380px}.c2 .cv{height:260px}.pasos,.c2 .pasos{grid-template-columns:1fr;gap:22px;padding:36px 20px 0}.dec{padding:36px 20px 80px;font-size:19px}.cifs{gap:28px;margin-top:28px}.cifs b{font-size:60px}.co{padding:84px 20px 70px}.pr{grid-template-columns:1fr;gap:26px;margin-top:44px}.fq{display:block;padding:0 20px 80px}.fq>div{margin-top:28px}.fin{height:760px}.fin .cv{top:auto;height:420px}.fin h2{padding:80px 20px 0;font-size:54px}.fin .btn{position:relative;left:20px;bottom:auto;margin-top:30px}.pie{padding:48px 20px 32px}}`;
const pas=c=>`<ol class="pasos">${c.pasos.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p class="dec"><b>Decide el abogado.</b> ${c.d}</p>`;
const html=`<div class="r" id="inicio">
<section class="hero"><div class="cv"><canvas ref="{{ campo }}" role="img" aria-label="Hojas blancas avanzan en diagonal sobre un campo bermellón; se pliegan solas, quedan de pie como la A de Macte y proyectan sombra"></canvas></div>
${nav(logo(C.hueso,C.hueso))}
<div class="ht"><h1><span>El papeleo</span> <span>se arma solo.</span> <span>Tú decides.</span></h1></div><div class="hb"><p>${lead}</p><a class="btn" href="${CTA}">Conversemos ${flecha}</a></div></section>
<section class="et" id="como-trabajamos"><h2 class="gr">${etapasLead}</h2>
<ol class="tr">${etapas.map((e,i)=>`<li><div class="cv"><canvas ref="{{ e${i} }}" aria-hidden="true"></canvas></div><div class="d"><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></div></li>`).join('')}</ol></section>
<section id="casos"><article class="c1"><div class="cab"><h2>${c1.t}</h2><p>${c1.p}</p></div><div class="cv"><canvas ref="{{ causas }}" role="img" aria-label="Filas de causas avanzan hasta una línea; esperan ahí la decisión del abogado y la cruzan convertidas en bermellón"></canvas></div>${pas(c1)}</article>
<article class="c2"><div class="cab"><div><h2>${c2.t}</h2><div class="cifs">${c2.r.map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div></div><p>${c2.p}</p></div><div class="cv"><canvas ref="{{ tracto }}" role="img" aria-label="Un papel plegado en acordeón se abre hacia atrás, título por título; falta uno y se completa en bermellón"></canvas></div>${pas(c2)}</article></section>
<section class="co"><p class="gr">${cobro[0]} <span class="sal">${cobro[1]}</span></p></section>
<section class="fq" id="preguntas"><h2>Preguntas</h2><div>${faqHtml()}</div></section>
<section class="fin"><div class="cv"><canvas ref="{{ final }}" aria-hidden="true"></canvas></div><h2>¿Qué se repite en tu equipo?</h2><a class="btn" href="${CTA}">Conversemos ${flecha}</a></section>
${pie(logo(C.hueso,C.bc))}
</div>`;
const js=`class Component extends DCLogic {
${cab(['campo','e0','e1','e2','causas','tracto','final'],'this.campo(q); this.etapas(q); this.causas(q); this.tracto(q); this.final(q);')}
cl(v) { return Math.max(0, Math.min(1, v)); }
sm(v) { v = this.cl(v); return v * v * (3 - 2 * v); }
az(i, j) { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); }
mix(a, b, u) { const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return 'rgb(' + p.map((v, i) => Math.round(v + (q[i] - v) * u)).join(',') + ')'; }
// proyección caballera: el frente queda siempre recto, la A no se deforma
vista(x, e, ox, oy) { return { x, e, kx: .52, ky: .44, p: (X, Y, Z) => [ox + (X + Z * .52) * e, oy - (Y + Z * .44) * e] }; }
pol(x, p, c) { if (c) x.fillStyle = c; x.beginPath(); p.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); x.fill(); }
sombra(v, X, Z, u, D, sol, c) { const a = u * 1.131, w = Math.cos(a), h = Math.sin(a), s = [-h * sol[0], h * sol[1]], P = (a1, z) => v.p(X + a1, 0, Z + z); v.x.fillStyle = c; this.pol(v.x, [P(-w, 0), P(s[0], s[1]), P(s[0], D + s[1]), P(-w, D)]); this.pol(v.x, [P(w, 0), P(s[0], s[1]), P(s[0], D + s[1]), P(w, D)]); this.pol(v.x, [P(-w, -.03), P(w + .02, -.03), P(w + .02, D), P(-w, D)]); }
hoja(v, X, Z, u, D, k, lin) {
  const x = v.x, a = u * 1.131, w = Math.cos(a), h = Math.sin(a), P = (a1, y, z) => v.p(X + a1, y, Z + z), q = Math.min(1, u * 1.6), af = w * v.ky > h * v.kx;
  this.pol(x, [P(-w, 0, 0), P(0, h, 0), P(0, h, D), P(-w, 0, D)], af ? this.mix(k.plano, k.sombra, q * .8) : k.dentro);
  this.pol(x, [P(w, 0, 0), P(0, h, 0), P(0, h, D), P(w, 0, D)], this.mix(k.plano, k.lado, q));
  if (lin !== 0) { x.strokeStyle = this.mix(k.texto, k.textoLado || k.lado, q); x.lineWidth = Math.max(.8, v.e * .013); x.beginPath(); const n = 8; for (const g of [-1, 1]) { if (g < 0 && !af) continue; for (let l = 0; l < n; l++) { const z = D * (.86 - l * .72 / (n - 1)), f = l === n - 1 ? .5 : .86 - this.az(l, g + 3) * .14, m = lin === undefined ? 1 : this.cl(lin * 2 * n - (g < 0 ? l : l + n)); if (m <= 0) continue; const i0 = g < 0 ? .88 : .12, i1 = g < 0 ? .88 - (f - .12) * m : .12 + (f - .12) * m, A = P(g * w * i0, h * (1 - i0), z), B = P(g * w * i1, h * (1 - i1), z); x.moveTo(A[0], A[1]); x.lineTo(B[0], B[1]); } } x.stroke(); }
  if (u > .03) { const r = .16667; x.globalAlpha *= Math.min(1, u * 3); this.pol(x, [P(-w, 0, 0), P(0, h, 0), P(w, 0, 0), P(w * (1 - r), 0, 0), P(0, h * (1 - r), 0), P(-w * (1 - r), 0, 0)], k.cara); x.globalAlpha = 1; }
}
papel() { return { plano: '#F3F1EC', lado: '#EBCFC2', sombra: '#E2B9A9', dentro: '#8A2415', cara: '#FFFFFF', texto: '#8E8B86', textoLado: '#D9B2A2' }; }
campo(quieto) {
  const c = this.el.campo, m = quieto ? { x: -9999, y: -9999 } : this.puntero(c), K = this.papel();
  this.lienzo(c, (x, W, H, t) => {
    const mov = W < 620, e = mov ? W * .215 : Math.max(104, W * .098), D = 1.36, pz = 2.15, px = 2.75, v = this.vista(x, e, mov ? W * .02 : W * .40, H + e * .3), T = t < 0 ? 6 : t + 6, av = T * .22, nz = Math.ceil(H / (e * .44) / pz) + 3, nx = Math.ceil(W / (e * px)) + 2, L = [];
    x.fillStyle = '#E0432B'; x.fillRect(0, 0, W, H); const sol = [1.75 + .5 * Math.sin(T * .12), .75 + .25 * Math.cos(T * .12)];
    for (let i = mov ? -5 : 0; i < nx; i++) for (let j = -2; j < nz; j++) { const f = av + this.az(i, 2) * .9, k = Math.floor(f), Z = (j + (f - k)) * pz, X = i * px, id = j - k, g = Z / (H / (e * .44)); let u = this.sm((g - .20 - this.az(i, id) * .14) / .24); const q = v.p(X, .3, Z + D / 2), d = Math.hypot(q[0] - m.x, q[1] - m.y); u = Math.max(u, this.sm(1 - d / (e * 1.9))); if (q[0] < -e * 2 || q[0] > W + e * 2.4) continue; L.push([X, Z, u]); }
    L.sort((a, b) => b[1] - a[1] || a[0] - b[0]); L.forEach((s) => this.sombra(v, s[0], s[1], s[2], D, sol, '#B42F1B')); L.forEach((s) => this.hoja(v, s[0], s[1], s[2], D, K));
  }, quieto);
}
etapas(quieto) {
  const K = this.papel(), B = (c, f, pinta) => this.lienzo(c, (x, W, H, t) => { x.fillStyle = f; x.fillRect(0, 0, W, H); pinta(x, W, H, t); }, quieto);
  B(this.el.e0, '#E6E3DA', (x, W, H, t) => { const e = Math.min(W * .30, H * .34), D = 1.5, v = this.vista(x, e, W * .5 - D * .26 * e, H * .5 + D * .22 * e), r = t < 0 ? 6 : (t + 1.5) % 8, lin = this.cl((r - .3) / 3.4) * (1 - this.sm((r - 7.3) / .6)), pl = this.sm((r - 4) / .9) * (1 - this.sm((r - 7.3) / .6)), k = Object.assign({}, K, { plano: '#FFFFFF' });
    this.sombra(v, 0, 0, .05, D, [1, .6], '#CFCABD'); this.hoja(v, 0, 0, 0, D, k, Math.max(.001, lin)); const a = v.p(0, 0, 0), b = v.p(0, 0, D); x.strokeStyle = '#E0432B'; x.lineWidth = 2.4; x.setLineDash([9, 8]); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(a[0] + (b[0] - a[0]) * pl, a[1] + (b[1] - a[1]) * pl); if (pl > 0) x.stroke(); x.setLineDash([]); });
  B(this.el.e1, '#FF6A4D', (x, W, H, t) => { const e = Math.min(W * .34, H * .40), D = 1.5, v = this.vista(x, e, W * .5 - D * .26 * e, H * .70), r = t < 0 ? 4 : (t + 1.6) % 7, u = this.sm((r - .6) / 1.5) * (1 - this.sm((r - 5.4) / 1.2)); this.sombra(v, 0, 0, u, D, [1.3, .6], '#D04A30'); this.hoja(v, 0, 0, u, D, Object.assign({}, K, { dentro: '#A5321F' })); });
  B(this.el.e2, '#111113', (x, W, H, t) => { const e = Math.min(W * .22, H * .25), D = 1.0, v = this.vista(x, e, W * .26, H * .88), r = t < 0 ? 5 : (t + 3) % 8, k = { plano: '#E0432B', lado: '#B83521', sombra: '#8A2415', dentro: '#3A130D', cara: '#FF6A4D', texto: '#B83521', textoLado: '#A02D1A' }, L = []; for (let j = 5; j >= 0; j--) for (let i = -3; i < 4; i++) { const d = Math.abs(i) + j, u = this.sm((r - .2 - d * .42) / .7) * (1 - this.sm((r - 7.1) / .8)); if (u > .01) L.push([i * 1.78, j * 2.0, u]); } L.forEach((s) => this.hoja(v, s[0], s[1], s[2], D, k, 0)); });
}
causas(quieto) {
  const K = Object.assign({}, this.papel(), { plano: '#FFFFFF', lado: '#DAD5C9', sombra: '#C9C3B5', dentro: '#6B6A68', textoLado: '#B9B3A6' }), R = { plano: '#E0432B', lado: '#B83521', sombra: '#A02D1A', dentro: '#5E1C10', cara: '#FF6A4D', texto: '#B83521' };
  this.lienzo(this.el.causas, (x, W, H, t) => {
    const mov = W < 620, e = mov ? W * .15 : Math.max(56, W * .050), D = 1.05, pz = 2.45, px = 3.0, v = this.vista(x, e, 0, H + e * .5), alto = H / (e * .44), kg = Math.round(alto * .58 / pz), T = t < 0 ? 3 : t + 3, per = 2.8, L = []; x.fillStyle = '#E6E3DA'; x.fillRect(0, 0, W, H);
    const zg = kg * pz - .34, ga = v.p(-60, 0, zg)[1]; const i0 = Math.floor(-(alto * .55) / px) - 2, i1 = Math.ceil(W / (e * px)) + 1, nz = Math.ceil(alto / pz) + 2;
    for (let i = i0; i <= i1; i++) { const f = T / per + this.az(i, 5), n = Math.floor(f), p = this.sm((f - n) / .34); for (let j = -2; j < nz; j++) { const z = j + p, Z = z * pz, u = this.sm((z - kg + 2.9) / 1.7), q = v.p(i * px, 0, Z); if (q[0] < -e * 2.6 || q[0] > W + e * 2) continue; L.push([i * px, Z, u, this.sm((z - kg + .75) / .5)]); } }
    L.sort((a, b) => b[1] - a[1] || a[0] - b[0]); L.forEach((s) => this.sombra(v, s[0], s[1], s[2], D, [1.5, .6], '#BCB5A4')); let lista = false; const linea = () => { x.fillStyle = '#111113'; x.fillRect(0, ga - 1.5, W, 3); lista = true; };
    L.forEach((s) => { if (!lista && s[1] < zg) linea(); this.hoja(v, s[0], s[1], s[2], D, s[3] > .5 ? R : K, mov ? 0 : undefined); });
  }, quieto);
}
tracto(quieto) {
  this.lienzo(this.el.tracto, (x, W, H, t) => {
    const n = W < 620 ? 7 : 11, D = .62, T0 = 1.131, paso = 2 * Math.cos(T0), e = Math.min(H * .58, W * .94 / (n * paso + D * .52)), v = this.vista(x, e, 0, H * .80), fal = W < 620 ? 2 : 4, r = t < 0 ? 8 : (t + 3.4) % 11, ab = 1 - this.sm((r - 10) / .9), lle = this.sm((r - 6) / 1) * ab;
    x.fillStyle = '#111113'; x.fillRect(0, 0, W, H); const A = []; let X = W * .97 / e - D * .52;
    for (let i = 0; i < n; i++) { const o = this.sm((r - .2 - i * .42) / 1.1) * ab, a = T0 + (1 - o) * (1.5 - T0), w = Math.cos(a), h = Math.sin(a); A.push({ c: X - w, w, h, i }); X -= 2 * w; }
    const k1 = { lado: '#CFC9BD', dentro: '#4A4846', cara: '#FFFFFF' }, k2 = { lado: '#B83521', dentro: '#3A130D', cara: '#FF6A4D' };
    A.reverse().forEach((s) => { const P = (a1, y, z) => v.p(s.c + a1, y, z), f = s.i === fal, k = f ? k2 : k1, fr = [P(-s.w, 0, 0), P(0, s.h, 0), P(s.w, 0, 0), P(s.w * .8333, 0, 0), P(0, s.h * .8333, 0), P(-s.w * .8333, 0, 0)];
      if (f && lle < 1) { x.strokeStyle = '#FF6A4D'; x.lineWidth = 1.6; x.setLineDash([6, 6]); x.beginPath(); fr.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); x.stroke(); x.setLineDash([]); }
      if (f) x.globalAlpha = lle; if (!f || lle > 0) { this.pol(x, [P(-s.w, 0, 0), P(0, s.h, 0), P(0, s.h, D), P(-s.w, 0, D)], k.dentro); this.pol(x, [P(s.w, 0, 0), P(0, s.h, 0), P(0, s.h, D), P(s.w, 0, D)], k.lado); this.pol(x, fr, k.cara); } x.globalAlpha = 1; });
  }, quieto);
}
final(quieto) {
  const K = this.papel();
  this.lienzo(this.el.final, (x, W, H, t) => { const mov = W < 620, e = mov ? W * .46 : Math.min(W * .27, H * .62), D = 1.36, v = this.vista(x, e, mov ? W * .42 : W * .70, H * .84), r = t < 0 ? 5 : (t + 2) % 12, u = this.sm((r - .5) / 1.8) * (1 - this.sm((r - 10) / 1.4)), T = t < 0 ? 2 : t; x.fillStyle = '#E0432B'; x.fillRect(0, 0, W, H); this.sombra(v, 0, 0, u, D, [1.7 + .4 * Math.sin(T * .2), .7], '#B42F1B'); this.hoja(v, 0, 0, u, D, K); }, quieto);
}
}`;
export default {css,html,js};
