// 7 · Folio. Apertura negra de Reparo (propuestas/src/d21.mjs: sube el desorden, aparece la A y lo ordena)
// + los papeles que se pliegan y forman la A de Pliego (propuestas/src/d8.mjs), en chico, para estudios de títulos.
// Solo colores de la paleta: sin el bermellón oscuro de Reparo ni el blanco de Pliego. Nada de fondos bermellón.
import {C,logo,flecha,navS,etapasS,casosS,confS,botones,pieS,kitS,problema,solucion,casos,decide,contacto,kicker,lead,etapasLead} from './comun.mjs';
import {cab2} from '../../propuestas/src/comun.mjs';
import {util3} from '../../propuestas/src/comun2.mjs';

const css=kitS+`
.r{background:#F3F1EC;color:#111113}canvas{width:100%;height:100%}
.bl{background:#F3F1EC;color:#111113}.bl:hover{background:#E6E3DA}
.hero{background:#111113;color:#F3F1EC;height:920px;position:relative;overflow:hidden;display:flex;flex-direction:column}.hero .nav{width:100%}
.hh{padding:20px 40px 0}.kick{font-size:14px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#A5A3A0}
.hero h1{margin-top:18px;font-size:clamp(52px,7.4vw,136px);line-height:.96;letter-spacing:-.055em;margin-left:-.04em}.hero h1 span{display:block}
.ld{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;margin-top:30px}.ld p{font-size:20px;line-height:1.45;max-width:28em;color:#E6E3DA}
.rio{position:relative;flex:1;margin-top:30px;min-height:0}.rio canvas{position:absolute;inset:0}
.ps,.ct,.dc{padding:130px 40px 120px}.ps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px}
.ps h2,.ct h2,.cb h2,.dg h2{font-weight:300;letter-spacing:-.045em;line-height:1.02}.ps h2{font-size:clamp(36px,4.2vw,68px);max-width:11em}.ps p{margin-top:22px;font-size:20px;max-width:25em}
.ct{border-top:1px solid #111113}.ct h2,.cb h2,.dg h2{font-size:clamp(40px,5.4vw,96px);max-width:13em}.ct .eta{margin-top:72px}.eta li{border-top:1px solid #111113;padding-top:22px}.eta .v{font-size:clamp(40px,4vw,64px)}.eta p:not(.v){color:#6B6A68}
.cas{background:#E6E3DA;padding:120px 40px 130px}.cb{display:grid;grid-template-columns:7fr 5fr;gap:40px;align-items:end}.cb p{font-size:20px;max-width:22em}
.cas .cs{margin-top:64px}.cs .fg{aspect-ratio:2/1;background:#F3F1EC;margin-bottom:26px}.cs .k{color:#6B6A68}
.dg{display:grid;grid-template-columns:7fr 5fr;gap:40px;align-items:end}.dg p{font-size:20px;max-width:24em}.dc .conf{margin-top:96px}.conf li{border-color:#111113}.conf span{color:#6B6A68}
.fin{background:#111113;color:#F3F1EC;padding:140px 40px 120px}.fin h2{font-weight:300;font-size:clamp(52px,8.4vw,150px);line-height:.98;letter-spacing:-.055em;max-width:11em}.fin p{margin-top:28px;font-size:20px;max-width:30em;color:#E6E3DA}.fin .bts{margin-top:44px}
.pie{background:#111113;color:#F3F1EC;border-top:1px solid #6B6A68}
@media(max-width:860px){.hero{height:auto}.hh{padding:16px 20px 0}.hero h1{font-size:50px}.ld{display:block;margin-top:22px}.ld p{font-size:18px}.ld .btn{margin-top:20px}.rio{flex:none;height:440px;margin-top:28px}
.ps{grid-template-columns:1fr;gap:56px;padding:96px 20px 84px}.ps p{font-size:18px}.ct{padding:84px 20px 90px}.ct .eta{margin-top:44px}.cas{padding:84px 20px 90px}.cb{display:block}.cb p{margin-top:20px;font-size:18px}.cas .cs{margin-top:44px;gap:48px}.cs .fg{aspect-ratio:16/10}
.dc{padding:90px 20px 84px}.dg{display:block}.dg p{margin-top:20px;font-size:18px}.dc .conf{margin-top:56px}.fin{padding:96px 20px 84px}.fin h2{font-size:52px}.fin p{font-size:18px}}`;

const fig=i=>`<div class="fg">${['<canvas ref="{{ titulos }}" role="img" aria-label="Papeles sueltos que se ordenan y se pliegan hasta formar la A de Macte"></canvas>','<canvas ref="{{ fraude }}" role="img" aria-label="Una grilla de causas casi iguales que quedan preparadas con el mismo criterio"></canvas>'][i]}</div>`;

const html=`<div class="r" id="inicio">
<section class="hero">${navS(logo(C.hueso,C.bc),'btn bl')}
<div class="hh"><p class="kick">${kicker}</p><h1><span>Menos papeleo.</span> <span>Más criterio.</span></h1><div class="ld"><p>${lead}</p><a class="btn bl" href="#contacto">Conversemos ${flecha}</a></div></div>
<div class="rio"><canvas ref="{{ rio }}" role="img" aria-label="Datos sueltos de causas y escrituras suben desordenados; al cruzar la línea, la A de Macte los marca y quedan en orden"></canvas></div></section>
<section class="ps"><div><h2>${problema.t}</h2><p>${problema.p}</p></div><div><h2>${solucion.t}</h2><p>${solucion.p}</p></div></section>
<section class="ct" id="como-trabajamos"><h2>${etapasLead}</h2>${etapasS()}</section>
<section class="cas" id="casos"><div class="cb"><h2>${casos.t}</h2><p>${casos.p}</p></div>${casosS(fig)}</section>
<section class="dc"><div class="dg"><h2>${decide.t}</h2><p>${decide.p}</p></div>${confS()}</section>
<section class="fin" id="contacto"><h2>${contacto.t}</h2><p>${contacto.p}</p>${botones('btn bl','btn sec')}</section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['rio','titulos','fraude'],'this.rio(q); this.titulos(q); this.fraude(q);')}
${util3}
// portada (de Reparo): los datos suben desordenados; al cruzar la línea, la A los marca y quedan en columna
rio(q) {
  const P = ['Rol C-925-2026', 'Monto $2.480.000', 'Fojas 5.077', 'Número 7.214', 'Año 2008', 'Deslinde norte, 25 m', 'Compraventa', 'Vence el viernes', 'Notificada', 'Plazo de 5 días', 'Tribunal civil', 'Cartola de marzo', 'Reclamo 3381', 'Giro por $850.000', 'Hipoteca alzada', 'Rol de avalúo', 'Repertorio 3.902', 'Notaría 12', 'Deslinde sur, 25 m', 'Poder vigente', 'Certificado al día', 'Cuota del 50%', 'Adjudicación', 'Prohibición alzada', 'Fojas 1.866'];
  let pos = 0, ult = 0;
  this.lienzo(this.el.rio, (x, W, H, t) => {
    const mov = W < 620, p0 = mov ? 20 : 40, g = mov ? 16 : 28, n = mov ? 2 : 4, cw = (W - p0 * 2 - g * (n - 1)) / n, rh = mov ? 36 : 44, ly = Math.round(H * .42), ind = mov ? 20 : 26;
    if (t < 0) pos = rh * 2.6; else { pos += Math.min(.05, Math.max(0, t - ult)) * rh * 1.2; ult = t; }
    x.clearRect(0, 0, W, H); x.textBaseline = 'middle'; x.font = '400 ' + (mov ? 15 : 18) + 'px Manrope, sans-serif';
    const b0 = Math.floor(pos / rh), fr = pos - b0 * rh;
    x.fillStyle = '#6B6A68'; x.fillRect(p0, ly, W - p0 * 2, 1);
    for (let c = 0; c < n; c++) for (let r = -Math.ceil(ly / rh) - 2; r < (H - ly) / rh + 2; r++) {
      const k = b0 + r + 500, yc = ly + r * rh - fr + rh / 2, X = p0 + c * (cw + g); if (yc < -rh || yc > H + rh) continue;
      const dz = this.sm((yc - ly) / (rh * 3.4)), ka = this.sm((ly - yc) / (rh * .7)), al = Math.max(0, Math.min(1, yc / 44, (H - yc) / 44));
      const dx = (this.az(k, c * 3 + 1) - .5) * cw * .5 * dz, dy = (this.az(k, c * 3 + 2) - .5) * rh * .8 * dz, rot = (this.az(k, c * 3 + 3) - .5) * .5 * dz;
      x.globalAlpha = al; x.save(); x.translate(X + dx + ind * ka, yc + dy); x.rotate(rot);
      x.fillStyle = ka > 0 ? '#F3F1EC' : dz < .4 ? '#A5A3A0' : '#6B6A68'; x.fillText(P[(k * 7 + c * 11) % P.length], 0, 1); x.restore();
      if (ka > .04) { this.letraA(x, X + 7, yc - 6.5 * ka, 13 * ka, '#FF6A4D'); x.globalAlpha = al * .5; x.fillStyle = '#6B6A68'; x.fillRect(X, yc + rh / 2 - 1, cw, 1); }
    }
    x.globalAlpha = 1;
  }, q);
}
// de Pliego: hojas abiertas que se pliegan por la mitad; de frente, cada pliegue es la A de Macte
pliegos(c, o, quieto) {
  const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u], s = (a) => 'rgb(' + (a[0] | 0) + ',' + (a[1] | 0) + ',' + (a[2] | 0) + ')';
  const fon = hx(o.fondo), P = { plano: hx(o.plano), izq: hx(o.izq), der: hx(o.der), dentro: hx(o.dentro), cara: hx(o.cara), linea: hx(o.linea) };
  const az = (i, j, k) => { const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); }, L = 1, T = 64.8 * Math.PI / 180;
  this.lienzo(c, (x, W, H, t) => {
    const mov = W < 520, g = o.cam(W, H, mov), F = g.f, pie = g.pie ? g.alto * g.f / (H * g.pie - H * g.hor) : 0, ox = W * .5, oy = H * g.hor, ch = g.alto, D = 1.36;
    x.fillStyle = o.fondo; x.fillRect(0, 0, W, H);
    const pr = (X, Y, Z) => { const k = F / Math.max(.2, Z); return [ox + X * k, oy + (ch - Y) * k]; };
    const pol = (p, col) => { x.fillStyle = col; x.beginPath(); p.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); x.fill(); };
    for (let j = g.filas - 1; j >= 0; j--) {
      const z0 = pie + j * g.pz, lim = Math.ceil((W * .5) * (z0 + 1) / F / g.px) + 1, orden = [];
      for (let i = lim; i >= 1; i--) orden.push(-i, i); orden.push(0);
      for (const i of orden) {
        const X0 = i * g.px, r1 = az(i, j, 1), r2 = az(i, j, 2), r3 = az(i, j, 3), r4 = az(i, j, 4);
        const e = o.estado(i, j, t, { r1, r2, r3, r4, x: X0, z: z0 }), u = e.u, al = e.al;
        const niebla = Math.min(1, Math.max(0, (z0 - pie) / (g.filas * g.pz))), nb = Math.pow(niebla, g.nb || 1.5);
        const a = u * T, w = L * Math.cos(a), h = L * Math.sin(a), gi = (1 - al) * (r1 - .5) * 2.3, dx = (1 - al) * (r2 - .5) * 1.3, dz = (1 - al) * (r3 - .5) * 1.1, co = Math.cos(gi), se = Math.sin(gi), zc = z0 + D / 2;
        const pt = (lx, y, lz) => { const q = lz - D / 2; return pr(X0 + dx + lx * co - q * se, y, zc + dz + lx * se + q * co); };
        const fi = pt(-w, 0, 0), fa = pt(0, h, 0), fd = pt(w, 0, 0), bi = pt(-w, 0, D), ba = pt(0, h, D), bd = pt(w, 0, D);
        if (Math.max(fi[0], fd[0], bi[0], bd[0]) < -20 || Math.min(fi[0], fd[0], bi[0], bd[0]) > W + 20) continue;
        const v = P, cu = Math.min(1, u * 1.5), ci = s(mix(mix(v.plano, v.izq, cu), fon, nb)), cd = s(mix(mix(v.plano, v.der, cu), fon, nb));
        x.globalAlpha = o.sombra * (1 - nb); pol([pt(-w - .03 + u * .2, 0, -.07), pt(w + .07 + u * 1.1, 0, -.07), pt(w + .07 + u * 1.1, 0, D - .02), pt(-w + .06, 0, D - .02)], '#111113'); x.globalAlpha = 1;
        const pi = [fi, fa, ba, bi], pd = [fd, fa, ba, bd]; if (X0 > 0) { pol(pd, cd); pol(pi, ci); } else { pol(pi, ci); pol(pd, cd); }
        const tam = F / z0;
        if (u < .75 && tam > 20) { x.strokeStyle = s(mix(mix(v.linea, v.izq, cu), fon, nb)); x.lineWidth = Math.max(.7, tam * .013); x.beginPath(); for (const g2 of [-1, 1]) for (let l = 0; l < 8; l++) { const q = D * (.86 - l * .095), fin = l === 7 ? .5 : .88 - (az(i, j, l + 9) * .12), A = pt(g2 < 0 ? -w * .88 : w * .12, h * (g2 < 0 ? .12 : .88), q), B2 = pt(g2 < 0 ? -w * (1 - fin) : w * fin, h * (g2 < 0 ? fin : 1 - fin), q); x.moveTo(A[0], A[1]); x.lineTo(B2[0], B2[1]); } x.stroke(); }
        if (u > .04) {
          if (tam > 10) { x.save(); x.beginPath(); x.moveTo(fi[0], fi[1]); x.lineTo(fa[0], fa[1]); x.lineTo(fd[0], fd[1]); x.closePath(); x.clip(); const cin = s(mix(mix(v.plano, v.dentro, Math.min(1, u * 1.7)), fon, nb)); pol(pi, cin); pol(pd, cin); x.restore(); }
          const k = .16667; x.globalAlpha = Math.min(1, u * 2.4); pol([fi, fa, fd, pt(w * (1 - k), 0, 0), pt(0, h * (1 - k), 0), pt(-w * (1 - k), 0, 0)], s(mix(mix(v.plano, v.cara, cu), fon, nb * .9))); x.globalAlpha = 1;
        }
      }
    }
  }, quieto);
}
// estudios de títulos: los papeles sueltos se alinean, se pliegan en A, esperan y vuelven a abrirse (ciclo de 11 s)
titulos(q) {
  const sm = (v) => this.sm(v);
  this.pliegos(this.el.titulos, { fondo: '#F3F1EC', plano: '#FBFAF7', izq: '#FBFAF7', der: '#D9D5CA', dentro: '#6B6A68', cara: '#E0432B', linea: '#A5A3A0', sombra: .14,
    cam: (W, H, m) => ({ f: W * (m ? .9 : .62), hor: .16, alto: 4.6, pie: .95, pz: 2.0, px: 2.5, filas: m ? 7 : 8, nb: 1.4 }),
    estado: (i, j, t, d) => { const r = t < 0 ? 6.5 : (t + 1) % 11, w = Math.max(0, Math.min(2.2, (d.x + 12) * .07)) + j * .06 + d.r4 * .35;
      return { al: sm((r - .3 - w) / 1.1) * (1 - sm((r - 9.4 - w * .2) / .9)), u: sm((r - 2.6 - w) / 1.3) * (1 - sm((r - 8.6 - w * .2) / .9)) }; } }, q);
}
// fraude bancario: causas casi iguales que una pasada tranquila deja preparadas con el mismo criterio
fraude(q) {
  const B = [.64, .5, .64, .36];
  this.lienzo(this.el.fraude, (x, W, H, t) => {
    x.fillStyle = '#F3F1EC'; x.fillRect(0, 0, W, H);
    const mov = W < 520, nc = mov ? 8 : 12, m = W * .07, cw = (W - 2 * m) / (nc + (nc - 1) * .3), g = cw * .3, ch = cw * 1.32, nf = Math.max(1, Math.floor((H - 2 * m + g) / (ch + g)));
    const ox = (W - nc * cw - (nc - 1) * g) / 2, oy = (H - nf * ch - (nf - 1) * g) / 2, r = t < 0 ? 5 : t % 10, lh = Math.max(1, ch * .035);
    for (let j = 0; j < nf; j++) for (let i = 0; i < nc; i++) {
      const de = i / nc * 3 + j * .2, k = this.sm((r - .6 - de) / .7) * (1 - this.sm((r - 8.2 - de * .3) / 1.1)), X = ox + i * (cw + g), Y = oy + j * (ch + g);
      x.globalAlpha = k; x.fillStyle = '#FBFAF7'; x.fillRect(X, Y, cw, ch); x.globalAlpha = 1;
      x.strokeStyle = k > .5 ? '#111113' : '#A5A3A0'; x.lineWidth = 1; x.strokeRect(X + .5, Y + .5, cw - 1, ch - 1);
      for (let l = 0; l < 4; l++) {
        const a0 = this.az(i * 7 + j * 13, l), a = a0 < .22 ? 0 : .2 + this.az(i + j * 31, l + 5) * .6, len = a + (B[l] - a) * k, yy = Y + ch * (.22 + l * .17);
        x.globalAlpha = 1 - k; x.fillStyle = '#A5A3A0'; x.fillRect(X + cw * .18, yy, cw * a, lh); x.globalAlpha = k; x.fillStyle = '#111113'; x.fillRect(X + cw * .18, yy, cw * len, lh);
      }
      x.globalAlpha = 1;
    }
  }, q);
}
}`;

export default {css,html,js};
