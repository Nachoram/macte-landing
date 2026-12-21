// 12 · Nudo. Familia Trazo. La línea toma cuerpo: una cuerda gruesa, negra, de borde a borde. Pocas formas y muy grandes.
// Portada: el nudo; al bajar se afloja. Papeles: una maraña de cuerdas finas. Solución: la cuerda, tirante. Etapas: el rollo en orden,
// la misma vuelta repetida, vueltas que crecen. Casos: el lazo que cierra una carpeta y una fila de cuerdas con el mismo nudo.
// Decide: un nudo simple que se suelta de un tirón. Cierre: la A. Los cruces (arriba y abajo) se calculan con la altura de cada punto.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,motor,extra,extra2} from './trazo-base.mjs';

const css=cssB()+`
.tz{overflow-x:clip}.gx{font-size:clamp(48px,6.9vw,104px)!important;line-height:.97!important;letter-spacing:-.05em!important}.so{color:#F3F1EC;background:#111113}
.g12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:end}.cu{display:block;width:100%}
.hr{padding:24px 0 0}.hr h1{font-size:clamp(84px,18.2vw,290px);line-height:.82;letter-spacing:-.07em;margin-left:-.055em;white-space:nowrap}.hr .cu{height:clamp(420px,41vw,620px);margin-top:8px;position:relative}.hr .g12{margin-top:8px}.hr .ld{grid-column:1/6;font-size:20px;line-height:1.5}.hr .bt{grid-column:9/13;justify-self:end}
.pb{padding:200px 0 0}.pb .gx{grid-column:1/9}.pb .bj{grid-column:9/13;padding-bottom:10px}.pb .cu{height:clamp(420px,42vw,620px);margin-top:24px}
.so{margin-top:120px;padding:168px 0 176px}.so .cu{height:200px;margin:72px 0}.so .bj{grid-column:7/13}
.cm{padding:184px 0 0}.et{margin-top:64px}.et li{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:center;padding:24px 0}.et .cu{grid-column:1/7;height:300px}.et .v{font-weight:300;font-size:clamp(64px,8.6vw,132px);line-height:.95;letter-spacing:-.058em;margin-left:-.04em}.et h3{font-size:19px;font-weight:600;margin-top:20px}.et .in p{margin-top:4px;font-size:17px;line-height:1.5;color:#6B6A68;max-width:24em}.et .tx{grid-column:7/13;padding-left:24px}
.et li:nth-child(even) .cu{grid-column:7/13}.et li:nth-child(even) .tx{grid-column:1/7;grid-row:1;padding:0}
.ca{padding:200px 0 0}.ca .bj{margin-top:24px}.dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:72px}.dos li{background:#E6E3DA;padding:0 40px 48px}.dos .cu{height:400px;margin:0 -40px;width:calc(100% + 80px)}.dos .kz{color:#57565a}.dos h3{font-weight:300;font-size:clamp(30px,3.2vw,48px);line-height:1.04;letter-spacing:-.035em;margin-top:16px}.dos li>p:last-child{margin-top:18px;max-width:25em}
.dc{padding:200px 0 0}.dc .gx{grid-column:1/9}.dc .bj{grid-column:9/13;padding-bottom:10px}.dc .cu{height:clamp(320px,28vw,420px);margin:40px 0 0}.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:56px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;color:#6B6A68;max-width:20em}
.co{padding:208px 0 168px}.co .tx{grid-column:1/9}.co h2{font-size:clamp(56px,8.4vw,128px)!important;line-height:.94!important;letter-spacing:-.056em!important}.co .bj{margin-top:40px;font-size:20px;max-width:23em}.co .bts{margin-top:36px}.aa{grid-column:9/13;justify-self:end;width:100%;max-width:360px;aspect-ratio:660/700}.aa svg{width:100%;height:100%}
@media(max-width:860px){.tz h2 br{display:none}
.g12,.et li{display:block}.gx{font-size:46px!important}.hr{padding-top:8px}.hr h1{font-size:28vw;white-space:normal;line-height:.84}.hr .cu{height:330px;margin-top:8px}.hr .g12{margin-top:20px}.hr .ld{font-size:18px}.hr .bt{margin-top:28px}
.pb{padding-top:128px}.pb .bj,.dc .bj{margin-top:24px;padding:0}.pb .cu{height:400px}.so{margin-top:72px;padding:104px 0 112px}.so .cu{height:130px;margin:48px 0}
.cm{padding-top:120px}.et{margin-top:32px}.et li{padding:0}.et li+li{margin-top:48px}.et .tx{padding:0}.et .cu{height:230px}.et .v{font-size:17vw;margin-top:16px}
.ca{padding-top:136px}.dos{display:block;margin-top:56px;margin-left:-24px;margin-right:-24px}.dos li{padding:0 24px 48px}.dos .cu{height:320px;margin:0 -24px;width:calc(100% + 48px)}.dos li+li{margin-top:16px}.dos h3{font-size:32px;margin-top:12px}
.dc{padding-top:128px}.dc .cu{height:250px}.cf{display:block;margin-top:40px}.cf li+li{margin-top:28px}
.co{padding:136px 0 96px}.co h2{font-size:58px!important}.co .bj{font-size:18px;margin-top:28px}.aa{width:210px;margin:88px auto 0}}`;

const cv=(r,l='')=>`<canvas class="cu" ref="{{ ${r} }}" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'}></canvas>`;
const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${navS(logo(C.negro,C.b))}
<section class="hr"><div class="ct"><h1>Se desata.</h1></div>${cv('cH')}<div class="ct g12"><p class="ld">${lead}</p><a class="btn bt" href="#contacto">Conversemos ${flecha}</a></div></section>
<section class="pb"><div class="ct g12"><h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p></div>${cv('cP','Una maraña de cuerdas')}</section>
<section class="so"><div class="ct"><h2 class="gx">Construimos el sistema <br>que los ordena.</h2></div>${cv('cS','La cuerda, tirante y recta')}<div class="ct g12"><p class="bj">${solucion.p}</p></div></section>
<section class="cm" id="como-trabajamos"><div class="ct"><h2 class="gx">Partimos de cómo <br>ya trabaja tu equipo.</h2><ol class="et">${etapas.map((e,i)=>`<li>${cv('cE'+i)}<div class="tx"><p class="v">${e.v}</p><div class="in"><h3>${e.s}</h3><p>${e.t}</p></div></div></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><h2 class="gx">Ya lo hicimos <br>para dos equipos.</h2><p class="bj gs">${casos.p}</p><ul class="dos">${casos.l.map((c,i)=>`<li id="${c.id}">${cv('cC'+i,i?'Muchas cuerdas con el mismo nudo a la misma altura':'Una carpeta cerrada con un lazo')}<p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="dc"><div class="ct g12"><h2 class="gx">Al final, <br>decide el abogado.</h2><p class="bj">${decide.p}</p></div>${cv('cD')}<div class="ct"><ul class="cf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct g12"><div class="tx"><h2>${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}</div><div class="aa">${A(C.b)}</div></div></section>
${pieS(logo(C.negro,C.b))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','cH','cP','cS','cE0','cE1','cE2','cC0','cC1','cD'],'this.cuerda(q);')}
${util}
${motor}
${extra}
${extra2}
// soga(x, P, w, col, bg, h): P = [[x, y, z]...]; se pinta por tramos, de atrás hacia adelante, con un borde h del color del fondo en los cruces
soga(x, P, w, col, bg, h) {
  const n = P.length, S = [], M = 4; h = h === undefined ? w * .3 : h; for (let i = 0; i < n - 1; i += M) { const j = Math.min(n - 1, i + M); let z = 0; for (let k = i; k <= j; k++) z += P[k][2] || 0; S.push([i, j, z / (j - i + 1)]); } S.sort((a, b) => a[2] - b[2]);
  const li = (a, b) => { x.beginPath(); x.moveTo(P[a][0], P[a][1]); for (let k = a + 1; k <= b; k++) x.lineTo(P[k][0], P[k][1]); x.stroke(); };
  x.lineJoin = 'round'; S.forEach(([a, b]) => { x.lineCap = 'butt'; x.strokeStyle = bg; x.lineWidth = w + 2 * h; if (h) li(Math.max(0, a - 1), Math.min(n - 1, b + 1)); x.lineCap = 'round'; x.strokeStyle = col; x.lineWidth = w; li(Math.max(0, a - M), Math.min(n - 1, b + M)); });
}
// reparte los puntos a la misma distancia y redondea los giros bruscos: una cuerda gruesa no hace esquinas
pareja(P, d, r) {
  const R = [P[0]]; let q = P[0]; for (let i = 1; i < P.length; i++) { let D = Math.hypot(P[i][0] - q[0], P[i][1] - q[1]); while (D >= d) { const f = d / D; q = [0, 1, 2].map((k) => q[k] + (P[i][k] - q[k]) * f); R.push(q); D = Math.hypot(P[i][0] - q[0], P[i][1] - q[1]); } }
  for (let v = 0; v < r; v++) { let a = R[0]; for (let i = 1; i < R.length - 1; i++) { const b = R[i]; R[i] = [(a[0] + 2 * b[0] + R[i + 1][0]) / 4, (a[1] + 2 * b[1] + R[i + 1][1]) / 4, b[2]]; a = b; } } return R;
}
// pasa una curva suave por los puntos [x, y, z], con m pasos entre uno y otro
curva(q, m) { const P = []; for (let i = 0; i < q.length - 1; i++) { const a = q[i - 1] || q[i], b = q[i], c = q[i + 1], d = q[i + 2] || c; for (let j = 0; j < m; j++) { const t = j / m, u = t * t, v = u * t; P.push([0, 1, 2].map((k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * v))); } } P.push(q[q.length - 1].slice()); return P; }
cuerda(q) {
  const E = this.el, N = '#111113', U = '#F3F1EC', D = '#E6E3DA', T = Math.PI * 2; this.seguir(q); const fin = this.quieto;
  // el nudo de la portada: un trébol abierto abajo, que es el nudo simple de siempre, con sus dos cabos; f = cuánto se soltó
  const nudo = (W, H, f, t, a, b, w) => {
    const cx = W / 2, cy = H * .5, n = 220, L = [], pt = (s) => [cx + a * (Math.sin(s) + 2 * Math.sin(2 * s)) + 5 * Math.sin(t * .5 + s), cy - b * (Math.cos(s) - 2 * Math.cos(2 * s)) + 4 * Math.sin(t * .42 + 2 * s), -Math.sin(3 * s)];
    const s0 = Math.PI + .56, s1 = 3 * Math.PI - .56, l = 40, y9 = cy + b * 2.62, cabo = (s, ds, sx) => { const P = pt(s), Q = pt(s + ds), m = Math.hypot(P[0] - Q[0], P[1] - Q[1]) || 1, dx = (P[0] - Q[0]) / m, dy = (P[1] - Q[1]) / m, k = b * .95, R = []; for (let i = 0; i < l; i++) { const u = 1 - i / l, v = 1 - u; R.push([v * v * v * P[0] + 3 * v * v * u * (P[0] + dx * k) + 3 * v * u * u * (P[0] + (sx - P[0]) * .3) + u * u * u * sx, v * v * v * P[1] + 3 * v * v * u * (P[1] + dy * k) + 3 * v * u * u * y9 + u * u * u * y9, -.2]); } return R; };
    cabo(s1, -.04, -w * 2).forEach((p) => L.push(p)); for (let i = 0; i <= n; i++) L.push(pt(s1 - (s1 - s0) * i / n)); cabo(s0, .04, W + w * 2).reverse().forEach((p) => L.push(p));
    const m = L.length - 1, e = this.ez(f); return L.map((p, i) => [this.mz(p[0], -w * 2 + (W + 4 * w) * i / m, e), this.mz(p[1], y9, e), p[2]]);
  };
  let suelta = 0; this.cuadro(E.cH, (x, W, H, p, t) => { const mov = W <= 860, w = mov ? 24 : W * .034, en = fin ? 1 : this.ez(t / 2.6), f = Math.max((1 - en) * .7, suelta * .62); this.soga(x, nudo(W, H, f, t, mov ? W * .135 : W * .096, H * (mov ? .155 : .168), w), w, N, U); }, { vivo: 1 });
  if (!fin) this.figura(E.cH, (p) => { suelta = p; }, { meta: () => this.cl((window.scrollY - 60) / 760), k: .09 });
  // papeles: varias cuerdas finas que se van enredando
  this.cuadro(E.cP, (x, W, H, p) => {
    const mov = W <= 860, w = mov ? 7 : 12, e = this.ez(p), P = [], K = mov ? 4 : 5, n = 420; for (let c = 0; c < K; c++) { const y0 = H * (.2 + .6 * c / (K - 1)); const L = []; for (let i = 0; i <= n; i++) { const u = i / n, v = Math.sin(Math.PI * u), am = v * v * e, a = u * T * (3.2 + c * .7) + c * 1.7, X = -30 + (W + 60) * u; const ra = 1 + .28 * Math.sin(a * .37 + c * 2); L.push([X + am * W * (mov ? .2 + .05 * c : .1 + .03 * c) * ra * Math.cos(a), y0 + am * (H * .34 * ra * Math.sin(a) + (H / 2 - y0) * .85), Math.sin(a * 1.7 + c * 2.1) + c * .01]); } this.pareja(L, 7, mov ? 14 : 26).forEach((p) => P.push({ c, p })); }
    const S = []; for (let k = 0; k < P.length - 1; k += 4) { const g = P.slice(k, k + 5).filter((o) => o.c === P[k].c); if (g.length > 1) S.push({ g, k, z: P[k].p[2] }); } S.sort((a, b) => a.z - b.z);
    const li = (l) => { x.beginPath(); l.forEach((o, i) => i ? x.lineTo(o.p[0], o.p[1]) : x.moveTo(o.p[0], o.p[1])); x.stroke(); };
    S.forEach((s) => { x.lineCap = 'butt'; x.strokeStyle = U; x.lineWidth = w * 1.8; li(P.slice(Math.max(0, s.k - 1), s.k + 6).filter((o) => o.c === s.g[0].c)); x.lineCap = 'round'; x.strokeStyle = N; x.lineWidth = w; li(P.slice(Math.max(0, s.k - 4), s.k + 9).filter((o) => o.c === s.g[0].c)); });
  }, { a: .9, b: .42 });
  // solución: vibra y queda tirante
  this.cuadro(E.cS, (x, W, H, p) => { const w = W <= 860 ? 24 : W * .034, e = 1 - this.ez(p), P = []; for (let i = 0; i <= 160; i++) { const u = i / 160; P.push([-w + (W + 2 * w) * u, H / 2 + e * (H / 2 - w) * Math.sin(u * T * 2.5 + 1) * Math.sin(Math.PI * u), 0]); } this.soga(x, P, w, U, N, 0); }, { a: .82, b: .42 });
  // ordena: el rollo, vuelta junto a vuelta, y su cabo que sale por la derecha
  this.cuadro(E.cE0, (x, W, H, p) => { const w = W < 400 ? 14 : 20, v = 5.25, R = H * .46, cx = R + 4, cy = H / 2, n = 420, e = this.ez(p), P = []; for (let i = 0; i <= n; i++) { const u = i / n, a = u * v * T + Math.PI / 2 - v * T, r = R * .1 + (R * .86 - w * .2) * u; P.push([cx + r * Math.cos(-a), cy + r * Math.sin(-a) * -1, 0]); } const l = P[n]; for (let i = 1; i <= 40; i++) P.push([l[0] + (W + 40 - l[0]) * i / 40, l[1], 0]); const m = Math.max(2, Math.round((P.length - 1) * e)); this.soga(x, P.slice(P.length - 1 - m), w, N, U, 0); }, { a: .88, b: .45 });
  // automatiza: la misma vuelta. crece: vueltas cada vez mayores
  const vueltas = (c, n, am) => this.cuadro(c, (x, W, H, p) => { const w = W < 400 ? 14 : 20, e = this.ez(p), P = [], N1 = n * 60, y0 = H - w / 2 - 6, d = (W + 2 * w) / n; for (let i = 0; i <= N1; i++) { const u = i / N1, a = u * n * T, g = this.ez(this.cl(e * 2 - u)), h = am(u) * (H - w - 12) * g, z = Math.min(1, am(u) * 1.1) * d * .6 * g; P.push([-w + (W + 2 * w) * u + z * Math.sin(a), y0 - h * (1 - Math.cos(a)) / 2, Math.sin(a)]); } this.soga(x, P, w, N, U, 5); }, { a: .88, b: .45 });
  vueltas(E.cE1, 5, () => .62); vueltas(E.cE2, 4, (u) => .24 + .74 * Math.pow(u, 1.2));
  // títulos: el lazo que cierra la carpeta
  this.cuadro(E.cC0, (x, W, H, p) => {
    const w = W < 420 ? 11 : 15, e = this.ez(p), cw = Math.min(W * .56, 330), ch = cw * .8, X = (W - cw) / 2, Y = (H - ch) / 2 + 10, cx = W / 2, cy = Y + ch * .5, k = cw / 330, f = this.cl(e * 1.2) * k; x.lineWidth = 1.6; x.strokeStyle = N; x.fillStyle = '#FBFAF7'; x.beginPath(); x.moveTo(X, Y + ch); x.lineTo(X, Y); x.lineTo(X + cw * .32, Y); x.lineTo(X + cw * .38, Y + 18 * k); x.lineTo(X + cw, Y + 18 * k); x.lineTo(X + cw, Y + ch); x.closePath(); x.fill(); x.stroke();
    this.soga(x, [[-20, cy, 0], [cx, cy, 0], [W + 20, cy, 0]], w, N, D, 0); this.soga(x, [[cx, Y + 18 * k, 0], [cx, cy, 0], [cx, Y + ch, 0]], w, N, D, 0);
    const o = (s) => this.curva([[0, 0], [34, -30], [96, -74], [128, -34], [84, 4], [0, 0]].map((v) => [cx + s * v[0] * f, cy + v[1] * f, 0]), 14), c = (s) => this.curva([[0, 0], [30, 40], [74, 78], [82, 122]].map((v) => [cx + s * v[0] * f, cy + v[1] * f, 0]), 14);
    [c(-1), c(1), o(-1), o(1)].forEach((l) => this.soga(x, l, w, N, '#FBFAF7', 4)); x.fillStyle = N; x.strokeStyle = '#FBFAF7'; x.lineWidth = 4; const s = w * 1.25; x.beginPath(); x.roundRect(cx - s, cy - s * .95, 2 * s, 1.9 * s, s * .7); x.stroke(); x.fill();
  }, { a: .88, b: .5 });
  // fraude: cuerdas iguales, con el mismo nudo
  this.cuadro(E.cC1, (x, W, H, p) => { const n = W < 420 ? 9 : 13, w = W < 420 ? 7 : 9, y0 = 72, d = W / n, y = H * .56, r = d * .27; for (let i = 0; i < n; i++) { const X = (i + .5) * d, e = this.ez(this.cl(p * 1.8 - i / n * .8)); if (e <= 0) continue; const f = r * e, P = this.curva([[X, y0, 0], [X, y - 46, 0], [X + f * .5, y - 22, 1], [X + f * 1.1, y + 2, 0], [X, y + 18, -1], [X - f * 1.1, y + 2, 0], [X - f * .5, y - 22, -1], [X, y - 8, 0], [X, y + 36, 1], [X, y + 36 + (H - 70 - y) * e, 0]], 12); this.soga(x, P, w, N, D, 2.5); } this.soga(x, [[-20, y0, 0], [W / 2, y0, 0], [W + 20, y0, 0]], w * 1.7, N, D, 0); }, { a: .88, b: .45 });
  // decide: un nudo simple que se suelta
  this.cuadro(E.cD, (x, W, H, p, t) => { const mov = W <= 860, w = mov ? 24 : W * .034, r = Math.min(W * .16, H * .36) * (fin ? 1 : this.mz(1, .7, this.ez(p))), P = [], n = 200, cy = H * .8, wo = fin ? 0 : 3 * Math.sin(t * .6); for (let i = 0; i <= n; i++) { const u = i / n, a = this.sm((u - .22) / .56) * T; P.push([-w * 2 + (W + 4 * w) * u + r * 1.5 * Math.sin(a), cy - r * (1 - Math.cos(a)) + wo * Math.sin(Math.PI * u), u < .5 ? -1 : 1]); } this.soga(x, P, w, N, U); }, { vivo: 1, a: .9, b: .4 });
  this.pide();
}
}`;
export default {css,html,js};
