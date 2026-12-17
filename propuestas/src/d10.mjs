import {C,logo,APATH,flecha,CTA,lead,etapas,etapasLead,cobro,c1,c2,faqHtml,nav,pie} from './base.mjs';
import {cab} from './motor.mjs';
const a=(x,y,h,f)=>`<path d="${APATH}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(h/700).toFixed(4)})" fill="${f}"></path>`;
// 320 estudios al mes: los primeros 20 (antes) en negro, el resto en bermellón
let g320='';for(let j=0;j<10;j++)for(let i=0;i<32;i++)g320+=a(i*30+3,j*42+6,25,j===0&&i<20?C.negro:C.b);
// 8 horas en bloques de media hora: queda uno
let m16='';for(let i=0;i<16;i++)m16+=`<rect x="${i*40}" y="0" width="34" height="84" fill="${i===0?C.bc:'#333336'}"></rect>`;
const css=`.r{background:#F3F1EC;color:#111113}.btn{background:#F3F1EC;color:#111113}.btn:hover{background:#E6E3DA}.nav .btn{background:#111113;color:#F3F1EC}.nav .btn:hover{background:#333336}canvas{display:block;width:100%;height:100%}
.h h1 span{display:block}.h{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.h .iz{display:grid;grid-template-rows:2fr 1fr}.h .ti{background:#E0432B;color:#F3F1EC;padding:0 40px 34px;display:flex;align-items:flex-end}.h h1{font-size:clamp(50px,8.3vw,176px);line-height:1.02;letter-spacing:-.062em;margin-left:-.04em}.h .ab{display:grid;grid-template-columns:1fr 1fr}.h .ab>div{padding:30px 32px 30px 40px}.h .ab p{font-size:17px;line-height:1.5}.h .ab .bt{background:#111113;display:flex;align-items:flex-end;padding:30px 28px}.h .pz{position:relative;aspect-ratio:1;cursor:crosshair}.h .pz canvas{position:absolute;inset:0}
.m{display:grid;grid-template-columns:repeat(12,minmax(0,1fr))}.t{padding:38px 40px 44px;display:flex;flex-direction:column}.hu{background:#F3F1EC;color:#111113}.ne{background:#111113;color:#F3F1EC}.pi{background:#E6E3DA;color:#111113}.be{background:#E0432B;color:#F3F1EC}.s12{grid-column:span 12}.s8{grid-column:span 8}.s7{grid-column:span 7}.s6{grid-column:span 6}.s5{grid-column:span 5}.s4{grid-column:span 4}.s3{grid-column:span 3}
.gr{font-weight:300;font-size:clamp(38px,5.7vw,112px);line-height:1;letter-spacing:-.05em}.baj{margin-top:auto}.cu{aspect-ratio:1;position:relative}.cu canvas{position:absolute;inset:0}
.v{font-weight:300;font-size:clamp(44px,4.5vw,84px);line-height:1;letter-spacing:-.05em}.et h3{margin-top:16px;font-size:22px}.et p:last-child{margin-top:6px;font-size:17px;max-width:25em}
.bo{height:480px;background:#111113}.pb{font-size:20px;line-height:1.55}.dec{margin-top:34px;padding-top:20px;border-top:1px solid currentColor;font-size:18px}.dec b,.fl b{font-weight:600}.fl{min-height:236px;transition:background .35s,color .35s}.fl:hover{background:#111113;color:#F3F1EC}.fl b{font-size:21px;line-height:1.3}.fl span{margin-top:auto;padding-top:28px;font-size:17px;line-height:1.5}
.cif{font-weight:300;font-size:clamp(96px,14.6vw,290px);line-height:.86;letter-spacing:-.075em;white-space:nowrap;margin-left:-.04em}.cl{font-size:22px;line-height:1.35;font-weight:600;margin-top:24px;max-width:17em}.ba{width:100%;height:auto;margin-top:auto;padding-top:40px}.tr{justify-content:center;padding:40px}.tr svg{width:100%;height:auto}
.fqs{padding:110px 0 110px}.fqs h2{padding:0 40px 32px}.fqs .li{padding:0 40px}.q{border-top:1px solid #111113}.q:last-child{border-bottom:1px solid #111113}
.fin{padding:100px 40px 70px}.fin h2{font-weight:300;font-size:clamp(46px,8.3vw,166px);line-height:.94;letter-spacing:-.06em}.fin .btn{align-self:flex-start;margin-top:60px;min-height:64px;padding:0 36px;font-size:18px}.cin{height:240px;background:#111113}
.pie{background:#111113;color:#F3F1EC;padding:60px 40px 40px}.pie .cp{margin-top:56px;color:#A5A3A0}
@media(max-width:1180px){.h .iz{grid-template-rows:1fr auto}.h .ab{grid-template-columns:1fr}.h .ab>div,.h .ab .bt{padding:20px 40px}.h .ab p{font-size:16px}.h .ti{padding-bottom:24px}}
@media(max-width:860px){.h,.m{display:block}.m .t{min-height:0!important}.m .s4 .baj{margin-top:0}#como-trabajamos{display:flex;flex-direction:column}.k0{order:1}.k1{order:2}.k2{order:3}.h .iz{display:block}.h .ti{padding:34px 20px 30px}.h h1{font-size:60px}.h .ab{display:block}.h .ab>div{padding:26px 20px}.h .ab .bt{padding:22px 20px}.t{padding:28px 20px 32px}.gr{font-size:42px}.bo{height:300px}.fl{min-height:0}.fl span{padding-top:8px}.pb{font-size:18px}.baj{margin-top:34px}.cif{font-size:30vw}.cl{font-size:19px}.tr{padding:26px 20px}.fqs{padding:80px 0}.fqs h2{padding:0 20px 26px}.fqs .li{padding:0 20px}.fin{padding:80px 20px 44px}.fin h2{font-size:54px}.fin .btn{margin-top:40px}.cin{height:130px}.pie{padding:48px 20px 32px}}`;
const PA=['pi','hu','ne'];
const html=`<div class="r" id="inicio">
${nav(logo(C.negro,C.b))}
<section class="h"><div class="iz"><div class="ti"><h1><span>Cada pieza</span> <span>en su lugar.</span></h1></div><div class="ab"><div class="pi"><p>${lead}</p></div><div class="bt"><a class="btn" href="${CTA}">Conversemos ${flecha}</a></div></div></div>
<div class="pz"><canvas ref="{{ rompe }}" role="img" aria-label="Un rompecabezas de 36 piezas que se deslizan hasta formar la A de Macte"></canvas></div></section>
<section class="m" id="como-trabajamos"><div class="t hu s12" style="padding-top: 96px; padding-bottom: 72px"><h2 class="gr" style="max-width: 13em">${etapasLead}</h2></div>
${['ordena','automatiza','crece'].map((k,i)=>`<div class="cu s4 k${i}"><canvas ref="{{ ${k} }}" aria-hidden="true"></canvas></div>`).join('')}
${etapas.map((e,i)=>`<article class="t et s4 k${i} ${PA[i]}"><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></article>`).join('')}</section>
<section class="m" id="casos"><div class="bo s12"><canvas ref="{{ tablero }}" role="img" aria-label="Un tablero de causas que cambian de estado; las bermellón esperan la decisión del abogado"></canvas></div>
<article class="t be s7" style="min-height: 420px"><h2 class="gr">${c1.t}</h2></article><div class="t hu s5"><p class="pb">${c1.p}</p><p class="dec"><b>Decide el abogado.</b> ${c1.d}</p></div>
${c1.pasos.map(([h,t],i)=>`<div class="t fl s4 ${[0,2,4].includes(i)?'pi':'hu'}"><b>${h}</b><span>${t}</span></div>`).join('')}
<article class="t hu s6" style="min-height: 600px"><h2 class="gr">${c2.t}</h2><div class="baj"><p class="pb">${c2.p}</p><p class="dec"><b>Decide el abogado.</b> ${c2.d}</p></div></article>
<div class="t ne s6"><p class="cif">${c2.r[0][0]}</p><p class="cl">${c2.r[0][1]}</p><svg class="ba" viewBox="0 0 634 84" role="img" aria-label="Ocho horas divididas en dieciséis bloques de media hora; queda uno">${m16}</svg></div>
<div class="t be s5" style="min-height: 440px"><p class="cif">${c2.r[1][0]}</p><p class="cl baj">${c2.r[1][1]}</p></div>
<div class="t pi s7 tr"><svg viewBox="0 0 960 426" role="img" aria-label="320 marcas, una por estudio al mes; las primeras 20, en negro, son las de antes">${g320}</svg></div>
${c2.pasos.map(([h,t],i)=>`<div class="t fl s3 ${i%2?'pi':'hu'}"><b>${h}</b><span>${t}</span></div>`).join('')}</section>
<section class="m"><div class="t ne s12" style="padding-top: 90px; padding-bottom: 80px"><p class="gr" style="max-width: none">${cobro[0]} <span class="sal" style="color: #FF6A4D">${cobro[1]}</span></p></div></section>
<section class="m hu fqs" id="preguntas" style="border-top: 1px solid #111113"><h2 class="s4">Preguntas</h2><div class="s8 li">${faqHtml()}</div></section>
<section class="t be fin"><h2>¿Qué se repite en tu equipo?</h2><a class="btn" href="${CTA}">Conversemos ${flecha}</a></section>
<div class="cin"><canvas ref="{{ cinta }}" aria-hidden="true"></canvas></div>
${pie(logo(C.hueso,C.bc))}
</div>`;
const js=`class Component extends DCLogic {
${cab(['rompe','ordena','automatiza','crece','tablero','cinta'],'this.A = new Path2D("'+APATH+'"); this.rompe(q); this.etapas(q); this.tablero(q); this.cinta(q);')}
pal() { return { h: [243, 241, 236], n: [17, 17, 19], b: [224, 67, 43], c: [255, 106, 77], p: [230, 227, 218], g: [107, 106, 104], o: [42, 42, 45] }; }
col(a, b, u) { return 'rgb(' + [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * u)).join(',') + ')'; }
az(i, j, k) { const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); }
sm(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
aa(x, X, Y, h, f) { x.save(); x.translate(X, Y); x.scale(h / 700, h / 700); x.fillStyle = f; x.fill(this.A); x.restore(); }
rompe(quieto) {
  const c = this.el.rompe, m = quieto ? { x: -9999, y: -9999 } : this.puntero(c), N = 6, P = this.pal(), PR = [[P.b, P.h], [P.n, P.c], [P.h, P.b], [P.p, P.n], [P.n, P.h], [P.b, P.h], [P.p, P.b]];
  // giros de filas y columnas: se revuelve con estos y se resuelve con los inversos
  const G = [['f', 1, 2], ['c', 4, -1], ['f', 4, -2], ['c', 1, 2], ['f', 2, 3], ['c', 3, 1], ['f', 5, -1], ['c', 2, -2], ['f', 3, 1], ['c', 5, 2]], md = (v) => ((v % N) + N) % N;
  const E = [Array.from({ length: N * N }, (_, i) => i)]; G.forEach((g) => { const a = E[E.length - 1], b = a.slice(); for (let k = 0; k < N; k++) { if (g[0] === 'f') b[g[1] * N + md(k + g[2])] = a[g[1] * N + k]; else b[md(k + g[2]) * N + g[1]] = a[k * N + g[1]]; } E.push(b); });
  const tint = Array.from({ length: N * N }, (_, i) => PR[(i * 5 + Math.floor(i / N) * 3) % PR.length]), d = .74, n = G.length, t1 = n * d, t2 = t1 + 4.4, t3 = t2 + n * .24, tot = t3 + .7;
  const ez = (u) => u < .5 ? 8 * u * u * u * u : 1 - Math.pow(-2 * u + 2, 4) / 2;
  this.lienzo(c, (x, W, H, t) => {
    const s = W / N, hA = W * .90, ax = (W - hA * 660 / 700) / 2, ay = (W - hA) / 2; let r = t < 0 ? t1 + 2 : (t + 5 * d) % tot, k, u = 0, g = null, dir = 1, uni = 0;
    if (r < t1) { k = n - Math.floor(r / d); u = ez(Math.min(1, (r % d) / (d * .86))); g = G[k - 1]; dir = -1; } else if (r < t2) { k = 0; uni = r - t1; } else if (r < t3) { k = Math.floor((r - t2) / .24); u = ez(((r - t2) % .24) / .24); g = G[k]; } else k = n;
    const S = E[k], mi = Math.floor(m.x / s), mj = Math.floor(m.y / s);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const id = S[j * N + i], ci = id % N, cj = Math.floor(id / N); let X = i * s, Y = j * s; const copias = [[0, 0]];
      if (g && u > 0) { const q = g[2] * dir * u * s; if (g[0] === 'f' && g[1] === j) { X += q; copias.push([-W, 0], [W, 0]); } if (g[0] === 'c' && g[1] === i) { Y += q; copias.push([0, -W], [0, W]); } }
      let w = 0; if (uni) w = this.sm((uni - .15 - (ci + cj) * .07) / .5) * (1 - this.sm((uni - 3.7 + (ci + cj) * .03) / .5)); if (t < 0) w = 1;
      const en = i === mi && j === mj, pr = en ? [P.n, P.c] : tint[id], f1 = en ? 'rgb(17,17,19)' : this.col(pr[0], P.b, w), f2 = en ? '#FF6A4D' : this.col(pr[1], P.h, w);
      copias.forEach((o) => { const px = X + o[0], py = Y + o[1]; if (px > W || py > H || px + s < 0 || py + s < 0) return; x.save(); x.beginPath(); x.rect(px, py, s + .6, s + .6); x.clip(); x.fillStyle = f1; x.fillRect(px, py, s + 1, s + 1); this.aa(x, px - ci * s + ax, py - cj * s + ay, hA, f2); x.restore(); });
    }
  }, quieto);
}
etapas(quieto) {
  const P = this.pal();
  this.lienzo(this.el.ordena, (x, W, H, t) => { x.fillStyle = '#111113'; x.fillRect(0, 0, W, H); const n = 6, s = W / n, r = t < 0 ? 5 : (t + 1.4) % 9; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const o = this.sm((r - 1 - (i + j) * .18) / .9) * (1 - this.sm((r - 7.6 - this.az(i, j, 4) * .4) / .9)), k = 1 - o, h = s * (.62 + k * (this.az(i, j, 1) - .5) * .9), X = (i + .5) * s + k * (this.az(i, j, 2) - .5) * s * 2.2, Y = (j + .5) * s + k * (this.az(i, j, 3) - .5) * s * 2.2; this.aa(x, X - h * .4714, Y - h / 2, h, this.col(P.g, P.h, o)); } }, quieto);
  this.lienzo(this.el.automatiza, (x, W, H, t) => { x.fillStyle = '#E0432B'; x.fillRect(0, 0, W, H); const n = 12, s = W / n, v = 34, r = t < 0 ? 90 : (t * v + 40) % (n * n * 1.9); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i, o = this.sm((r - k) / 5) * (1 - this.sm((r - n * n * 1.35 - i * 2 - j * 2) / 8)), h = s * (.22 + .46 * o); this.aa(x, (i + .5) * s - h * .4714, (j + .5) * s - h / 2, h, '#F3F1EC'); } }, quieto);
  this.lienzo(this.el.crece, (x, W, H, t) => { x.fillStyle = '#F3F1EC'; x.fillRect(0, 0, W, H); const d = 1.5, r = t < 0 ? 2.4 * d : (t + 1.1) % (d * 6), k = Math.min(4, Math.floor(r / d)), u = k >= 4 ? 0 : this.sm(((r % d) / d - .45) / .5), vu = this.sm((r - d * 5.35) / (d * .6));
    const dib = (n, al, esc) => { if (al <= 0) return; const s = W / n; x.globalAlpha = al; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const h = s * .74 * esc; this.aa(x, (i + .5) * s - h * .4714, (j + .5) * s - h / 2, h, '#E0432B'); } x.globalAlpha = 1; };
    if (vu > 0) { dib(16, 1 - vu, 1); dib(1, vu, .8 + .2 * vu); return; }
    const n = Math.pow(2, k), s = W / n; if (u === 0) { dib(n, 1, 1); return; }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) for (let q = 0; q < 4; q++) { const h0 = s * .74, h1 = s / 2 * .74, h = h0 + (h1 - h0) * u, cx = (i + .5) * s + (q % 2 ? 1 : -1) * s / 4 * u, cy = (j + .5) * s + (q > 1 ? 1 : -1) * s / 4 * u; this.aa(x, cx - h * .4714, cy - h / 2, h, '#E0432B'); }
  }, quieto);
}
tablero(quieto) {
  const P = this.pal(), ES = [[P.o, P.g], [P.o, P.g], [P.p, P.n], [P.p, P.n], [P.h, P.n], [P.n, P.h], [P.b, P.h]];
  this.lienzo(this.el.tablero, (x, W, H, t) => {
    const f = W < 620 ? 6 : 6, s = H / f, n = Math.ceil(W / s), w = W / n, T = t < 0 ? 0 : t; x.fillStyle = '#111113'; x.fillRect(0, 0, W, H);
    for (let j = 0; j < f; j++) for (let i = 0; i < n; i++) { const per = 4.5 + this.az(i, j, 1) * 5, q = T / per + this.az(i, j, 2), k = Math.floor(q), u = Math.min(1, (q - k) * per / .55), es = (z) => ES[Math.floor(this.az(i, j, 10 + z) * ES.length)], e = u < .5 && t >= 0 ? es(k - 1) : es(k), sy = t < 0 ? 1 : Math.abs(Math.cos(Math.PI * u)), cy = (j + .5) * s;
      x.save(); x.translate(0, cy); x.scale(1, Math.max(.02, sy)); x.translate(0, -cy); x.fillStyle = this.col(e[0], e[0], 0); x.fillRect(i * w + 1.5, j * s + 1.5, w - 3, s - 3); const h = s * .5; this.aa(x, (i + .5) * w - h * .4714, cy - h / 2, h, this.col(e[1], e[1], 0)); x.restore(); }
    x.fillStyle = '#111113'; for (let j = 0; j < f; j++) x.fillRect(0, (j + .5) * s - .6, W, 1.2);
  }, quieto);
}
cinta(quieto) {
  const P = this.pal(), PR = [[P.b, P.h], [P.h, P.b], [P.n, P.c], [P.p, P.n], [P.n, P.h], [P.h, P.n]];
  this.lienzo(this.el.cinta, (x, W, H, t) => { const f = 2, s = H / f, n = Math.ceil(W / s) + 2, T = t < 0 ? 1 : t; x.fillStyle = '#111113'; x.fillRect(0, 0, W, H);
    for (let j = 0; j < f; j++) { const dir = j ? -1 : 1, paso = T / 2.2 + j * .5, e = Math.floor(paso), u = this.sm((paso - e) / .42), q = dir * (e + u), b = Math.floor(q); for (let i = -1; i < n; i++) { const id = i - b, X = (i + q - b) * s, pr = PR[(((id * 5 + j * 2) % PR.length) + PR.length) % PR.length], h = s * .66; x.fillStyle = this.col(pr[0], pr[0], 0); x.fillRect(X, j * s, s + .6, s + .6); this.aa(x, X + s / 2 - h * .4714, j * s + s / 2 - h / 2, h, this.col(pr[1], pr[1], 0)); } }
  }, quieto);
}
}`;
export default {css,html,js};
