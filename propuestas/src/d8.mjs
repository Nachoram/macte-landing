import {C,logo,flecha,CTA,lead,etapas,etapasLead,cobro,c1,c2,faqHtml,nav,pie} from './base.mjs';
import {cab} from './motor.mjs';
const css=`.r{background:#111113;color:#F3F1EC}.btn{background:#F3F1EC;color:#111113}.btn:hover{background:#E6E3DA}canvas{display:block;width:100%;height:100%}
.hero{position:relative;height:880px;overflow:hidden}.hero>.cv{position:absolute;left:0;right:0;bottom:0;height:620px}.hero .nav{position:relative}.ht{position:relative;display:grid;grid-template-columns:8fr 4fr;gap:40px;align-items:end;padding:52px 40px 0}.ht h1{font-size:clamp(48px,7.5vw,136px);line-height:.95;letter-spacing:-.058em}.ht p{font-size:18px;max-width:24em}.ht .btn{margin-top:26px}
.gr{font-weight:300;font-size:clamp(36px,5vw,88px);line-height:1.05;letter-spacing:-.042em;max-width:14em}.ab{padding:110px 40px 70px}
.ba{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);min-height:440px}.ba .d{padding:36px 40px 44px;display:flex;flex-direction:column}.ba .v{font-weight:300;font-size:clamp(64px,7.5vw,136px);line-height:.9;letter-spacing:-.06em}.ba h3{margin-top:auto;padding-top:60px;font-size:22px}.ba .d p:last-child{margin-top:8px;font-size:18px;max-width:24em}.ba .cv{position:relative;min-height:440px}.ba .cv canvas{position:absolute;inset:0}
.caso{display:flow-root}.caso .lz{height:500px}.caso.cl .t{align-items:start}.caso .t{display:grid;grid-template-columns:7fr 5fr;gap:40px;padding:100px 40px 44px;align-items:end}.caso h2{font-weight:300;font-size:clamp(44px,6.1vw,108px);line-height:.96;letter-spacing:-.052em}.caso .t p{font-size:18px;line-height:1.6}
.pasos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px 40px;padding:52px 40px 0}.pasos b{display:block;font-weight:600;font-size:20px;line-height:1.35}.pasos span{display:block;margin-top:6px;font-size:17px;max-width:22em;color:#C9C6BF}.dec{margin:48px 40px 100px;padding-top:22px;border-top:1px solid #F3F1EC;font-size:20px}.dec b{font-weight:600}
.cl{background:#F3F1EC;color:#111113}.cl .dec{border-color:#111113}.cl .pasos{grid-template-columns:repeat(4,minmax(0,1fr))}.cl .pasos span{color:#47464a}.cifs{display:flex;gap:40px;margin-top:40px}.cifs b{display:block;font-weight:300;font-size:clamp(64px,7.4vw,124px);line-height:1;letter-spacing:-.06em;white-space:nowrap}.cifs span{display:block;margin-top:10px;font-size:17px;max-width:13em}
.co{background:#E0432B;color:#111113;padding:110px 40px 100px}.co .gr{color:#F3F1EC}.pr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px;margin-top:64px}.pr li{border-top:1px solid #111113;padding-top:20px}.pr p{margin-top:6px;max-width:22em}
.fq{background:#F3F1EC;color:#111113;padding:110px 40px 110px;display:grid;grid-template-columns:5fr 7fr;gap:40px}.q{border-top:1px solid #c9c5bb}.q:last-child{border-bottom:1px solid #c9c5bb}
.fin{position:relative;height:690px;overflow:hidden}.fin .cv{position:absolute;left:0;right:0;bottom:0;height:420px}.fin .tx{position:relative;padding:90px 40px 0}.fin h2{font-weight:300;font-size:clamp(44px,6.6vw,118px);line-height:.97;letter-spacing:-.055em;max-width:12em}.fin .btn{margin-top:40px}
.pie{padding:60px 40px 44px}.pie .cp{margin-top:56px;color:#A5A3A0}
@media(max-width:860px){.hero{height:860px}.hero>.cv{height:420px}.ht{display:block;padding:30px 20px 0}.ht h1{font-size:54px}.ht p{margin-top:22px;font-size:17px}.ht .btn{margin-top:22px}.ab{padding:90px 20px 50px}.ba{display:flex;flex-direction:column}.ba .d{padding:30px 20px 10px}.ba h3{padding-top:26px}.ba .cv{min-height:340px}.caso .t{display:block;padding:80px 20px 40px}.caso .t p{margin-top:22px;font-size:17px}.caso .lz{height:380px}.pasos,.cl .pasos{grid-template-columns:1fr;gap:26px;padding:44px 20px 0}.dec{margin:44px 20px 80px;font-size:18px}.cifs b{font-size:60px}.cifs{gap:28px}.co{padding:90px 20px}.pr{grid-template-columns:1fr;gap:28px;margin-top:48px}.fq{display:block;padding:90px 20px}.fq>div{margin-top:28px}.fin{height:760px}.fin .cv{height:360px}.fin .tx{padding:90px 20px 0}.pie{padding:40px 20px 36px}}`;
const pas=c=>`<ol class="pasos">${c.pasos.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p class="dec"><b>Decide el abogado.</b> ${c.d}</p>`;
const B=[['#E6E3DA','#111113','#111113'],['#E0432B','#F3F1EC','#111113'],['#111113','#F3F1EC','#D9D6CE']];
const html=`<div class="r" id="inicio">
<section class="hero"><div class="cv"><canvas ref="{{ campo }}" role="img" aria-label="Un campo de hojas abiertas que se ordenan, se pliegan por la mitad y se ponen de pie formando la A de Macte"></canvas></div>
${nav(logo(C.hueso,C.bc))}
<div class="ht"><h1>Del papel suelto al caso bien armado.</h1><div><p>${lead}</p><a class="btn" href="${CTA}">Conversemos ${flecha}</a></div></div></section>
<section id="como-trabajamos"><div class="ab"><h2 class="gr">${etapasLead}</h2></div>
${etapas.map((e,i)=>`<article class="ba" style="background: ${B[i][0]}; color: ${B[i][1]}"><div class="d"><p class="v">${e.v}</p><h3 style="color: ${B[i][2]}">${e.s}</h3><p style="color: ${B[i][2]}">${e.t}</p></div><div class="cv"><canvas ref="{{ e${i} }}" aria-hidden="true"></canvas></div></article>`).join('\n')}</section>
<section id="casos"><article class="caso"><div class="t"><h2>${c1.t}</h2><p>${c1.p}</p></div><div class="lz"><canvas ref="{{ causas }}" role="img" aria-label="Cientos de causas plegadas y en pie; las de color hueso esperan la decisión del abogado"></canvas></div>${pas(c1)}</article>
<article class="caso cl"><div class="t"><div><h2>${c2.t}</h2><div class="cifs">${c2.r.map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div></div><p>${c2.p}</p></div><div class="lz"><canvas ref="{{ tracto }}" role="img" aria-label="Una fila de títulos que retrocede en el tiempo; al encontrar uno que falta, lo completa"></canvas></div>${pas(c2)}</article></section>
<section class="co"><p class="gr">${cobro.join(' ')}</p></section>
<section class="fq" id="preguntas"><h2>Preguntas</h2><div>${faqHtml()}</div></section>
<section class="fin"><div class="cv"><canvas ref="{{ final }}" aria-hidden="true"></canvas></div><div class="tx"><h2>¿Qué se repite en tu equipo?</h2><a class="btn" href="${CTA}">Conversemos ${flecha}</a></div></section>
${pie(logo(C.hueso,C.bc))}
</div>`;
const js=`class Component extends DCLogic {
${cab(['campo','e0','e1','e2','causas','tracto','final'],'this.escenas(q);')}
pliegos(c, o, quieto) {
  const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u], s = (a) => 'rgb(' + (a[0] | 0) + ',' + (a[1] | 0) + ',' + (a[2] | 0) + ')';
  const fon = hx(o.fondo), P = { plano: hx(o.plano), izq: hx(o.izq), der: hx(o.der), dentro: hx(o.dentro), cara: hx(o.cara), linea: hx(o.linea) };
  const az = (i, j, k) => { const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); }, L = 1, T = 64.8 * Math.PI / 180, m = o.puntero ? this.puntero(c) : null;
  this.lienzo(c, (x, W, H, t) => {
    const mov = W < 620, g = o.cam(W, H, mov), F = g.f, pie = g.pie ? g.alto * g.f / (H * g.pie - H * g.hor) : 0, ox = W * (g.ox === undefined ? .5 : g.ox), oy = H * g.hor, ch = g.alto, D = o.fondoHoja || 1.36;
    x.clearRect(0, 0, W, H); if (o.pinta) { x.fillStyle = o.fondo; x.fillRect(0, 0, W, H); }
    const pr = (X, Y, Z) => { const k = F / Math.max(.2, Z); return [ox + X * k, oy + (ch - Y) * k]; };
    const pol = (p, col) => { x.fillStyle = col; x.beginPath(); p.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); x.fill(); };
    let mx = null, mz = 0; if (m && m.x > -999 && m.y > oy + 8) { mz = ch * F / (m.y - oy); mx = (m.x - ox) * mz / F; }
    for (let j = g.filas - 1; j >= 0; j--) {
      const z0 = (pie || g.z) + j * g.pz, lim = Math.ceil((W * Math.max(ox / W, 1 - ox / W)) * (z0 + 1) / F / g.px) + 1, n = Math.min(lim, g.max || 99), orden = [];
      for (let i = n; i >= 1; i--) orden.push(-i, i); orden.push(0);
      for (const i of orden) {
        if (g.solo && !g.solo(i, j)) continue;
        const X0 = i * g.px + (g.des || 0) + j * (g.inc || 0), r1 = az(i, j, 1), r2 = az(i, j, 2), r3 = az(i, j, 3), r4 = az(i, j, 4);
        let e = o.estado(i, j, t, { r1, r2, r3, r4, x: X0, z: z0 }); let u = e.u, al = e.al;
        if (mx !== null) { const d = Math.hypot(X0 - mx, (z0 + D / 2 - mz) * .8), k = Math.max(0, 1 - d / 3.4), kk = k * k * (3 - 2 * k); u = Math.max(u, kk); al = Math.max(al, Math.min(1, kk * 2)); }
        if (e.nada) continue;
        const niebla = Math.min(1, Math.max(0, (z0 - (pie || g.z)) / (g.filas * g.pz))), nb = Math.pow(niebla, g.nb || 1.5) * (g.nm === undefined ? 1 : g.nm);
        const a = u * T, w = L * Math.cos(a), h = L * Math.sin(a), gi = (1 - al) * (r1 - .5) * 2.3, dx = (1 - al) * (r2 - .5) * 1.3, dz = (1 - al) * (r3 - .5) * 1.1, co = Math.cos(gi), se = Math.sin(gi), zc = z0 + D / 2;
        const pt = (lx, y, lz) => { const q = lz - D / 2; return pr(X0 + dx + lx * co - q * se, y, zc + dz + lx * se + q * co); };
        const fi = pt(-w, 0, 0), fa = pt(0, h, 0), fd = pt(w, 0, 0), bi = pt(-w, 0, D), ba = pt(0, h, D), bd = pt(w, 0, D);
        if (Math.max(fi[0], fd[0], bi[0], bd[0]) < -20 || Math.min(fi[0], fd[0], bi[0], bd[0]) > W + 20) continue;
        const v = e.esp ? Object.assign({}, P, o.espera) : P, cu = Math.min(1, u * 1.5), ci = s(mix(mix(v.plano, v.izq, cu), fon, nb)), cd = s(mix(mix(v.plano, v.der, cu), fon, nb));
        if (o.sombra) { x.globalAlpha = o.sombra * (1 - nb); pol([pt(-w - .03 + u * .2, 0, -.07), pt(w + .07 + u * 1.1, 0, -.07), pt(w + .07 + u * 1.1, 0, D - .02), pt(-w + .06, 0, D - .02)], o.sombraCol || '#111113'); x.globalAlpha = 1; }
        const pi = [fi, fa, ba, bi], pd = [fd, fa, ba, bd]; if (X0 > 0) { pol(pd, cd); pol(pi, ci); } else { pol(pi, ci); pol(pd, cd); }
        const tam = F / z0;
        if (u < .75 && tam > 26) { x.strokeStyle = s(mix(mix(v.linea, v.izq, cu), fon, nb)); x.lineWidth = Math.max(.7, tam * .013); x.beginPath(); for (const g2 of [-1, 1]) for (let l = 0; l < 8; l++) { const q = D * (.86 - l * .095), fin = l === 7 ? .5 : .88 - (az(i, j, l + 9) * .12), A = pt(g2 < 0 ? -w * .88 : w * .12, h * (g2 < 0 ? .12 : .88), q), B2 = pt(g2 < 0 ? -w * (1 - fin) : w * fin, h * (g2 < 0 ? fin : 1 - fin), q); x.moveTo(A[0], A[1]); x.lineTo(B2[0], B2[1]); } x.stroke(); }
        if (u > .04) {
          if (tam > 12) { x.save(); x.beginPath(); x.moveTo(fi[0], fi[1]); x.lineTo(fa[0], fa[1]); x.lineTo(fd[0], fd[1]); x.closePath(); x.clip(); const cin = s(mix(mix(v.plano, v.dentro, Math.min(1, u * 1.7)), fon, nb)); pol(pi, cin); pol(pd, cin); x.restore(); }
          const k = .16667; x.globalAlpha = Math.min(1, u * 2.4); pol([fi, fa, fd, pt(w * (1 - k), 0, 0), pt(0, h * (1 - k), 0), pt(-w * (1 - k), 0, 0)], s(mix(mix(v.plano, v.cara, cu), fon, nb * .9))); x.globalAlpha = 1;
        }
      }
    }
  }, quieto);
}
escenas(q) {
  const cl = (v) => Math.max(0, Math.min(1, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); }, e = this.el;
  const rojo = { fondo: '#111113', plano: '#EDEAE3', izq: '#E0432B', der: '#A93221', dentro: '#3A130D', cara: '#FF6A4D', linea: '#8E8B86' };
  const ola = (x, z, t, r) => { const p = .5 + .95 * Math.sin((t < 0 ? 1.2 : t * .62 + 1.2) - x * .20 - z * .23 + r * .35); return { al: sm((p + .45) / .62), u: sm((p - .22) / .62) }; };
  this.pliegos(e.campo, Object.assign({}, rojo, { puntero: !q, cam: (W, H, m) => m ? { f: W * 1.25, hor: .05, alto: 3.1, pie: .97, pz: 2.0, px: 2.35, filas: 9 } : { f: W * .62, hor: .10, alto: 3.0, pie: .97, pz: 1.95, px: 2.35, filas: 12 }, estado: (i, j, t, d) => ola(d.x, d.z, t, d.r4) }), q);
  this.pliegos(e.e0, { fondo: '#E6E3DA', plano: '#FBFAF7', izq: '#FBFAF7', der: '#FBFAF7', dentro: '#FBFAF7', cara: '#FBFAF7', linea: '#8E8B86', sombra: .16, cam: (W, H, m) => ({ f: W * (m ? 1.5 : 1.15), hor: -.62, alto: 7.4, z: 5.2, pz: 1.62, px: 2.22, filas: 9, nb: 3, nm: .75 }), estado: (i, j, t, d) => { const r = t < 0 ? 4.2 : (t + .8) % 9, en = sm((r - .6 - (d.x + 6) * .18 - d.r4 * .5) / 1.3), sa = sm((r - 7.4) / 1.3); return { u: 0, al: en * (1 - sa) }; } }, q);
  this.pliegos(e.e1, { fondo: '#E0432B', plano: '#F3F1EC', izq: '#F3F1EC', der: '#CFC7BC', dentro: '#8A2415', cara: '#FFFFFF', linea: '#A5A3A0', sombra: .20, sombraCol: '#5E1C10', cam: (W, H, m) => ({ f: W * (m ? 1.5 : 1.12), hor: -.02, alto: 4.0, z: 5.0, pz: 2.0, px: 2.3, filas: 9, nb: 2.6, nm: .7 }), estado: (i, j, t) => { const n = 46, r = t < 0 ? 5 : (t + 3) % 11, k = (8 - j) * 5 + (i + 2), en = sm((r - .4 - k / n * 5.6) / .8), sa = sm((r - 9.4) / 1.2); return { al: 1, u: en * (1 - sa) }; } }, q);
  this.pliegos(e.e2, Object.assign({}, rojo, { plano: '#1E1D1F', linea: '#1E1D1F', cam: (W, H, m) => ({ f: W * (m ? 1.35 : .98), hor: -.05, alto: 5.2, z: 6.4, pz: 1.9, px: 2.05, filas: 14, nb: 1.5 }), estado: (i, j, t, d) => { const r = t < 0 ? 5 : (t + 2.4) % 10, ds = Math.hypot(d.x, (d.z - 9) * .9), en = sm((r * 2.6 - ds + .9) / 1.8), sa = sm((r - 8.6) / 1.2); return { al: 1, u: en * (1 - sa) }; } }), q);
  this.pliegos(e.causas, Object.assign({}, rojo, { puntero: false, espera: { izq: [243, 241, 236], der: [165, 163, 160], cara: [255, 255, 255], dentro: [58, 56, 54] }, cam: (W, H, m) => ({ f: W * (m ? 1.25 : .60), hor: .02, alto: 5.4, pie: .95, pz: 1.95, px: 2.0, filas: 22, nb: 1.2 }), estado: (i, j, t, d) => { const per = 5, k = t < 0 ? 0 : Math.floor(t / per + d.r1), f = t < 0 ? .5 : (t / per + d.r1) % 1, v = Math.sin(i * 12.9 + j * 78.2 + k * 37.7) * 43758.5, es = (v - Math.floor(v)) < .09, b = es ? Math.min(sm(f * 6), sm((1 - f) * 6)) : 1; return { al: 1, u: es ? .12 + .88 * b : 1, esp: es }; } }), q);
  this.pliegos(e.tracto, { fondo: '#F3F1EC', plano: '#E6E3DA', izq: '#2A2A2D', der: '#111113', dentro: '#6B6A68', cara: '#111113', linea: '#A5A3A0', sombra: .12, espera: { plano: [230, 227, 218], izq: [224, 67, 43], der: [169, 50, 33], cara: [224, 67, 43], dentro: [110, 34, 22] }, fondoHoja: .5, cam: (W, H, m) => m ? { f: W * 1.02, hor: .10, alto: 2.2, pie: .93, pz: 1.5, px: 99, des: .84, inc: -.72, max: 0, filas: 9, nb: 2.2, nm: .5 } : { f: W * .66, hor: .02, alto: 2.15, pie: .93, pz: .92, px: 99, des: 1.9, inc: -.82, max: 0, filas: 12, nb: 2.2, nm: .45 }, estado: (i, j, t) => { const r = t < 0 ? 7 : (t + 3.4) % 9, fal = 3, sale = 1 - sm((r - 8.2) / .8); const u = j === fal ? sm((r - 5.2) / .9) : sm((r - .3 - j * .36) / .7); return { al: 1, u: u * sale, esp: j === fal }; } }, q);
  this.pliegos(e.final, Object.assign({}, rojo, { puntero: !q, cam: (W, H, m) => ({ f: W * (m ? 1.25 : .62), hor: .06, alto: 2.4, pie: .96, pz: 1.95, px: 2.1, filas: 13 }), estado: (i, j, t, d) => ({ al: 1, u: 1 }) }), q);
}
}`;
export default {css,html,js};
