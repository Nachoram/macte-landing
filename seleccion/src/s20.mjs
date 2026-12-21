// 3 · Pliegue. Familia Trazo. Todo parte de una hoja: la línea dibuja papel y el papel se pliega mientras se lee.
// Portada: una hoja escrita empieza a doblarse. Papeles: caen y se amontonan. Solución: de una hoja plegada sale la bandeja que los ordena.
// Etapas: la resma se empareja, el mismo pliegue se repite, el pliegue crece. Casos: una carpeta que se completa y un fuelle de causas iguales.
// Decide: la firma sobre la hoja. Cierre: la hoja doblada, vista de frente, es la A (sus dos lados abren justo el ángulo de la marca).
// Las hojas son polígonos en tres dimensiones proyectados a mano sobre <path> que ya están en el HTML: sin librerías.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,metodos,GEO,FIG,motor} from './trazo-base.mjs';

const css=cssB()+`
.fg{width:100%;position:relative}.fg>svg{display:block;width:100%;height:auto;overflow:visible}.fg>svg path{fill:#FBFAF7;stroke:#111113;stroke-width:1.4;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}.fg>svg path.li{fill:none}
.tz{overflow-x:clip}
.gx{font-size:clamp(44px,5.4vw,82px)!important;line-height:1!important;letter-spacing:-.042em!important}
.hr{padding:24px 0 96px}.hrg{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;align-items:center}.hrg>div:first-child{grid-column:1/8;grid-row:1;position:relative;z-index:1}.hrg .fg{grid-column:6/13;grid-row:1;margin-right:-56px;width:auto}
.hr h1{font-size:clamp(60px,8.3vw,128px);line-height:.94;letter-spacing:-.055em;margin:20px 0 0 -.04em}.hr .ld{margin-top:32px;font-size:20px;line-height:1.5;max-width:23em}.hr .btn{margin-top:36px}
.pa{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;align-items:center}.pa .bj{margin-top:28px}
.pb{padding:120px 0 0}.pb .fg{grid-column:1/7}.pb .pa>div:last-child{grid-column:8/13}
.so{padding:144px 0 0}.so .pa>div:first-child{grid-column:1/7}.so .fg{grid-column:7/13}
.cm{padding:184px 0 0}.et{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 48px;margin-top:56px}.et .v{margin-top:24px;font-weight:300;font-size:48px;line-height:1;letter-spacing:-.04em}.et h3{margin-top:14px;font-size:19px;font-weight:600}.et p:not(.v){margin-top:6px;font-size:17px;line-height:1.5;color:#6B6A68;max-width:20em}
.ca{padding:200px 0 0}.ca .bj{margin-top:20px}.dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 72px;margin-top:40px}.dos .kz{margin-top:16px}.dos h3{margin-top:10px;font-size:26px;font-weight:600}.dos li>p:last-child{margin-top:8px;max-width:26em}
.dc{padding:200px 0 0}.dc .fg{grid-column:1/8;margin-left:-40px;width:auto}.dc .pa>div:last-child{grid-column:8/13}
.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:88px}.cf li{border-top:1px solid #111113;padding-top:20px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;color:#6B6A68;max-width:20em}
.co{padding:184px 0 152px}.co .pa>div:first-child{grid-column:1/7}.co h2{font-size:clamp(52px,6.9vw,104px)!important;line-height:.97!important;letter-spacing:-.05em!important}.co .bj{font-size:20px;max-width:24em}.co .bts{margin-top:40px}.co .fg{grid-column:7/13}
.fg>svg.af{position:absolute;left:24.6154%;top:9.5238%;width:50.7692%;height:auto;opacity:0;transition:opacity 1s cubic-bezier(.2,.7,.2,1)}.fg>svg.af.on{opacity:1}.fg>svg.af path{fill:#E0432B;stroke:#E0432B;stroke-width:1.6}
@media(max-width:860px){
.gx{font-size:44px!important}.hr{padding:20px 0 64px}.hrg,.pa{display:block}.hr h1{font-size:15.6vw}.hr .ld{font-size:18px;margin-top:24px}.hr .btn{margin-top:28px}.hrg .fg{margin:24px -24px 0}
.pb{padding-top:64px}.pb .fg{margin-bottom:32px}.so{padding-top:120px}.so .fg{margin-top:32px}
.cm{padding-top:128px}.et{display:block;margin-top:32px}.et li+li{margin-top:56px}.et .fg{max-width:320px}.et .v{margin-top:12px;font-size:44px}
.ca{padding-top:136px}.dos{display:block}.dos li+li{margin-top:56px}
.dc{padding-top:136px}.dc .fg{margin:0 -16px 24px}.cf{display:block;margin-top:64px}.cf li+li{margin-top:28px}
.co{padding:128px 0 88px}.co h2{font-size:56px!important}.co .bj{font-size:18px}.co .fg{margin-top:56px}}`;

// medidas del cuadro de cada figura [ancho, alto, cuántos polígonos como máximo, líneas sueltas]
const M={H:[760,600,2,0],P:[600,480,12,0],S:[600,480,12,0],E0:[380,280,9,0],E1:[380,280,10,0],E2:[380,280,8,0],C0:[560,340,9,0],C1:[560,340,14,0],F:[720,480,1,1],A:[650,525,2,0]};
const fg=(k,lbl='',ex='')=>`<div class="fg" ref="{{ b${k} }}" ${lbl?`role="img" aria-label="${lbl}"`:'aria-hidden="true"'}><svg ref="{{ s${k} }}" viewBox="0 0 ${M[k][0]} ${M[k][1]}">${'<path d="M0 0"></path>'.repeat(M[k][2])}${'<path class="li" d="M0 0"></path>'.repeat(M[k][3])}</svg>${ex}</div>`;
const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${navS(logo(C.negro,C.b))}
<section class="hr"><div class="ct hrg"><div><p class="kz">${kicker}</p><h1>De una hoja,<br>un sistema.</h1><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div>${fg('H')}</div></section>
<section class="pb"><div class="ct pa">${fg('P','Hojas que caen y se amontonan')}<div><h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p></div></div></section>
<section class="so"><div class="ct pa"><div><h2 class="gx">${solucion.t}</h2><p class="bj">${solucion.p}</p></div>${fg('S','Una hoja se pliega en una bandeja y las demás quedan ordenadas adentro')}</div></section>
<section class="cm" id="como-trabajamos"><div class="ct"><h2 class="gx">${etapasLead}</h2><ol class="et">${etapas.map((e,i)=>`<li>${fg('E'+i)}<p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><h2 class="gx">${casos.t}</h2><p class="bj gs">${casos.p}</p><ul class="dos">${casos.l.map((c,i)=>`<li id="${c.id}">${fg('C'+i,i?'Un fuelle de papel con muchas caras iguales':'Una carpeta abierta a la que llega la hoja que faltaba')}<p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="dc"><div class="ct"><div class="pa">${fg('F','Una hoja que se firma')}<div><h2 class="gx">${decide.t}</h2><p class="bj">${decide.p}</p></div></div><ul class="cf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct pa"><div><h2>${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}</div>${fg('A','',A(C.b,'af','ref="{{ af }}"'))}</div></section>
${pieS(logo(C.negro,C.b))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz',...Object.keys(M).flatMap(k=>['b'+k,'s'+k]),'af'],'this.papel(q);')}
${util}
${metodos(GEO)}
${metodos({fir:FIG.fir})}
${motor}
ez(u) { u = this.cl(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
// proyección: x a la derecha, y hacia arriba, z hacia quien mira. c = {g: giro, i: inclinación, s: escala, x, y: centro, f: distancia}
pro(p, c) {
  const cg = Math.cos(c.g), sg = Math.sin(c.g), ci = Math.cos(c.i), si = Math.sin(c.i), x = p[0] * cg + p[2] * sg, z = -p[0] * sg + p[2] * cg, y = p[1] * ci - z * si, w = p[1] * si + z * ci, k = c.f ? c.f / (c.f - w) : 1;
  return [c.x + x * k * c.s, c.y - y * k * c.s, w];
}
// dibuja las caras de atrás hacia adelante. Los renglones solo se ven por el derecho del papel
pinta(svg, caras, c) {
  const P = svg.querySelectorAll('path:not(.li)'), L = caras.map((f) => { const v = f.v.map((p) => this.pro(p, c)); return { f, v, z: f.o !== undefined ? f.o : v.reduce((a, p) => a + p[2], 0) / v.length }; }).sort((a, b) => a.z - b.z), n = (v) => v.toFixed(1);
  P.forEach((el, i) => {
    const q = L[i]; if (!q) { el.setAttribute('d', 'M0 0'); el.style.visibility = 'hidden'; return; }
    let d = 'M' + q.v.map((p) => n(p[0]) + ' ' + n(p[1])).join('L') + 'Z', a = 0; q.v.forEach((p, j) => { const r = q.v[(j + 1) % q.v.length]; a += p[0] * r[1] - r[0] * p[1]; });
    if (a > 0 || q.f.dos) (q.f.l || []).forEach((s) => { const A = this.pro(s[0], c), B = this.pro(s[1], c); d += 'M' + n(A[0]) + ' ' + n(A[1]) + 'L' + n(B[0]) + ' ' + n(B[1]); });
    el.setAttribute('d', d); el.style.visibility = 'visible'; el.style.opacity = q.f.op === undefined ? 1 : q.f.op;
  });
}
// hoja plana sobre la mesa: centro, giro, ancho (x) y fondo (z); m = semilla de los renglones
hoja(x, y, z, r, w, h, m, n) {
  const c = Math.cos(r), s = Math.sin(r), t = (a, b) => [x + a * c - b * s, y, z + a * s + b * c], l = []; n = n === undefined ? 7 : n;
  for (let i = 0; i < n; i++) { const v = -h * .36 + h * .72 * i / Math.max(1, n - 1), f = i === 0 ? .1 : (i === n - 1 ? .02 : .36 - .1 * this.az(m, i)); l.push([t(-w * .38, v), t(w * f, v)]); }
  return { v: [t(-w / 2, -h / 2), t(w / 2, -h / 2), t(w / 2, h / 2), t(-w / 2, h / 2)], l };
}
// hoja doblada al medio: b = ángulo de cada lado con la vertical (90° = plana). Devuelve sus dos lados
doble(x, z, L, H, b, m, n) {
  const sb = Math.sin(b), cb = Math.cos(b), t = (s, u, v) => [x + s * u * sb, (L - u) * cb, z + v], C = []; n = n === undefined ? 5 : n;
  [-1, 1].forEach((s) => { const l = []; for (let i = 0; i < n; i++) { const u = L * (.16 + .7 * i / Math.max(1, n - 1)), e = (s < 0 && i === n - 1) ? .02 : ((s > 0 && i === n - 1) ? .04 : .36 - .12 * this.az(m + s, i)); l.push([t(s, u, H * .38), t(s, u, -H * e)]); } C.push({ v: s < 0 ? [t(s, L, -H / 2), t(s, 0, -H / 2), t(s, 0, H / 2), t(s, L, H / 2)] : [t(s, 0, -H / 2), t(s, L, -H / 2), t(s, L, H / 2), t(s, 0, H / 2)], l }); });
  return C;
}
papel(q) {
  const E = this.el, G = Math.PI / 180, ALFA = Math.atan(330 / 700), az = (i, j) => this.az(i, j), mz = (a, b, t) => a + (b - a) * t; this.seguir(q);
  // portada: la hoja se empieza a doblar al llegar y sigue al bajar; se mece apenas
  let pe = this.quieto ? 1 : 0, pb = 0, t = 0;
  const portada = () => { const b = mz(90, 60, this.ez(pe)) - 26 * pb; this.pinta(E.sH, this.doble(0, 0, .86, 1.22, b * G, 3, 7), { g: (-38 + 3.2 * Math.sin(t * .45) + 16 * pb) * G, i: (33 + 1.6 * Math.sin(t * .33 + 1) - 8 * pb) * G, s: 330, x: 372, y: 330 + 60 * Math.cos(b * G), f: 6.5 }); };
  this.figura(E.bH, (p) => { pe = p; portada(); }, { intro: 2600, espera: 300 });
  if (!this.quieto) this.figura(E.bH, (p) => { pb = p; portada(); }, { meta: () => this.cl(window.scrollY / 700) });
  this.latir(E.bH, (v) => { t = v; portada(); });
  // papeles: caen de a uno y se amontonan
  this.figura(E.bP, (p) => { const n = 12, F = []; for (let i = 0; i < n; i++) { const u = this.ez((p * 1.35 - i / n * .95) / .4); if (u <= 0) continue; const f = this.hoja((az(i, 1) - .5) * .34, .042 * i + (1 - u) * 1.5, (az(i, 2) - .5) * .3, (az(i, 3) - .5) * .95 + (1 - u) * .5, .98, 1.32, i, 8); f.o = i; f.op = Math.min(1, u * 2); F.push(f); } this.pinta(E.sP, F, { g: (-34 - 10 * (1 - p)) * G, i: 34 * G, s: 262, x: 300, y: 292, f: 7 }); }, { a: .96, b: .74 });
  // solución: una hoja se pliega en bandeja y las demás bajan parejas
  this.figura(E.bS, (p) => {
    const w = .62, d = .8, h = .36, e = this.ez(p / .55) * 80 * G, c = Math.cos(e) * h, s = Math.sin(e) * h, F = [{ v: [[-w, 0, -d], [w, 0, -d], [w, 0, d], [-w, 0, d]], o: 0 },
      { v: [[-w, 0, -d], [w, 0, -d], [w, s, -d - c], [-w, s, -d - c]], o: 1 }, { v: [[-w, 0, -d], [-w, 0, d], [-w - c, s, d], [-w - c, s, -d]], o: 2 }, { v: [[w, 0, -d], [w, 0, d], [w + c, s, d], [w + c, s, -d]], o: 20 }, { v: [[-w, 0, d], [w, 0, d], [w, s, d + c], [-w, s, d + c]], o: 21 }];
    for (let i = 0; i < 7; i++) { const u = this.ez((p - .42 - i * .055) / .24); if (u <= 0) continue; const f = this.hoja(0, .03 + i * .036 + (1 - u) * 1.3, 0, 0, 1.06, 1.42, 20 + i, 8); f.o = 5 + i; f.op = Math.min(1, u * 2.4); F.push(f); }
    this.pinta(E.sS, F, { g: (-36 + 12 * (1 - p)) * G, i: 36 * G, s: 236, x: 300, y: 268, f: 7 });
  }, { a: .94, b: .66 });
  // etapas
  this.figura(E.bE0, (p) => { const F = [], u = this.ez(p); for (let i = 0; i < 9; i++) { const f = this.hoja((az(i, 21) - .5) * .5 * (1 - u), .045 * i, (az(i, 22) - .5) * .4 * (1 - u), (az(i, 23) - .5) * 1.1 * (1 - u), .92, 1.24, 40 + i, 7); f.o = i; F.push(f); } this.pinta(E.sE0, F, { g: -36 * G, i: 34 * G, s: 156, x: 186, y: 176, f: 7 }); }, { a: .92, b: .62 });
  this.figura(E.bE1, (p) => { const F = []; for (let i = 0; i < 5; i++) { const u = this.ez((p * 1.7 - i * .17) / .7); this.doble((i - 2) * .66, 0, .5, .78, mz(90, ALFA / G + 12, u) * G, 50 + i, 4).forEach((f, j) => { f.o = i * 2 + j; F.push(f); }); } this.pinta(E.sE1, F, { g: -30 * G, i: 27 * G, s: 112, x: 184, y: 214, f: 9 }); }, { a: .92, b: .6 });
  this.figura(E.bE2, (p) => { const F = []; let x = -1.28; for (let i = 0; i < 4; i++) { const k = .34 + i * .235, u = this.ez((p * 1.6 - i * .2) / .8), L = k * mz(.4, 1, u); x += k * .46; this.doble(x, 0, L * 1.12, k * .8, (ALFA / G + 5) * G, 60 + i, 3 + i).forEach((f, j) => { f.o = i * 2 + j; F.push(f); }); x += k * .46 + .1; } this.pinta(E.sE2, F, { g: -30 * G, i: 20 * G, s: 118, x: 166, y: 214, f: 9 }); }, { a: .92, b: .6 });
  // títulos: la carpeta se entreabre y llega la hoja que faltaba. Fraude: el fuelle se despliega
  this.figura(E.bC0, (p) => {
    const L = 1.02, H = 1.36, a = mz(178, 128, this.ez(p / .6)) * G, F = [{ v: [[0, 0, -H / 2], [L * Math.cos(a), L * Math.sin(a), -H / 2], [L * Math.cos(a), L * Math.sin(a), H / 2], [0, 0, H / 2]], o: 0 }, { v: [[0, 0, -H / 2], [L, 0, -H / 2], [L, 0, -H * .3], [L + .1, 0, -H * .26], [L + .1, 0, -H * .02], [L, 0, H * .02], [L, 0, H / 2], [0, 0, H / 2]], o: 1 }];
    for (let i = 0; i < 5; i++) { const u = i < 4 ? 1 : this.ez((p - .4) / .6), f = this.hoja(L / 2, .03 + i * .03 + (1 - u) * 1.05, 0, (1 - u) * .5, .88, 1.2, 70 + i, 7); f.o = 2 + i; f.op = Math.min(1, u * 3); if (u > 0) F.push(f); }
    this.pinta(E.sC0, F, { g: -30 * G, i: 36 * G, s: 172, x: 272, y: 218, f: 7 });
  }, { a: .92, b: .6 });
  this.figura(E.bC1, (p) => { const n = 14, F = [], c = .34, a = mz(80, 47, this.ez(p)) * G, dx = c * Math.cos(a), dz = c * Math.sin(a), H = .82; for (let i = 0; i < n; i++) { const x0 = (i - n / 2) * dx, x1 = x0 + dx, z0 = i % 2 ? dz / 2 : -dz / 2, z1 = -z0, l = [], P = (u, y) => [mz(x0, x1, u), y, mz(z0, z1, u)]; for (let j = 0; j < 7; j++) { const y = H * (.84 - j * .115); l.push([P(.18, y), P(j === 0 ? .55 : (j === 6 ? .46 : .82), y)]); } F.push({ v: [P(0, H), P(1, H), P(1, 0), P(0, 0)], l, dos: 1 }); } this.pinta(E.sC1, F, { g: -24 * G, i: 22 * G, s: 158, x: 282, y: 232, f: 7 }); }, { a: .92, b: .6 });
  // decide: la firma se traza sobre la hoja
  const fir = this.cr(this.fir()), pts = []; fir.forEach((g) => { for (let j = 0; j < 8; j++) { const v = j / 8, w = 1 - v; pts.push([w * w * w * g[0] + 3 * w * w * v * g[2] + 3 * w * v * v * g[4] + v * v * v * g[6], w * w * w * g[1] + 3 * w * w * v * g[3] + 3 * w * v * v * g[5] + v * v * v * g[7]]); } });
  const LI = E.sF.querySelector('path.li');
  this.figura(E.bF, (p) => { const c = { g: mz(-14, -30, this.ez(p)) * G, i: 40 * G, s: 296, x: 352, y: 236, f: 6 }, f = this.hoja(0, 0, 0, 0, 1.24, 1.62, 90, 9), k = Math.floor(pts.length * this.sm((p - .25) / .75)); f.l = f.l.slice(0, 6).concat([[[-.47, 0, .62], [.47, 0, .62]]]); this.pinta(E.sF, [f], c); LI.setAttribute('d', k < 2 ? 'M0 0' : 'M' + pts.slice(0, k).map((v) => { const r = this.pro([-.42 + v[0] / 480 * .86, .002, .3 + v[1] / 480 * .86], c); return r[0].toFixed(1) + ' ' + r[1].toFixed(1); }).join('L')); LI.style.strokeWidth = '2.2'; }, { a: .86, b: .6 });
  // cierre: la hoja se dobla, gira hasta quedar de frente y es la A. 330 × 700 de la marca = medio ancho × alto
  this.figura(E.bA, (p) => { const u = this.ez(p / .92), alto = 350, L = Math.hypot(1, 330 / 700), s = alto, b = mz(84 * G, ALFA, this.ez(p / .7)); this.pinta(E.sA, this.doble(0, 0, L, 1.5, b, 5, 7), { g: mz(-44, 0, u) * G, i: mz(30, 0, u) * G, s: s * mz(.8, 1, u), x: 325, y: mz(330, 400, u), f: mz(6, 4000, Math.pow(u, 6)) }); E.sA.style.opacity = 1; E.af.classList.toggle('on', p > .97); }, { a: .9, b: .82 });
  this.pide();
}
}`;
export default {css,html,js};
