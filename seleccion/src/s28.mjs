// 11 · Sello. Familia Trazo. El grabado de seguridad de los títulos, las notarías y los billetes: líneas finísimas que solo salen bien si cada una
// está en su lugar. Página centrada, como un título. Portada: círculos quietos que florecen en una roseta alrededor del titular.
// Papeles: la trama se descalza. Solución: calza. Etapas: una trama pareja, un mismo lazo repetido, una que crece. Casos: dos títulos con su orla.
// Decide: la firma y el sello. Cierre: la A al centro de la roseta. Una orla corre por los dos bordes de toda la página.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cssF,fondo,cab2,util,motor,extra,extra2,GEO,FIG,metodos} from './trazo-base.mjs';

const css=cssB({f:'#FBFAF7'})+cssF+`
.tz{overflow-x:clip;text-align:center}.gx{font-size:clamp(46px,6.2vw,94px)!important;line-height:.99!important;letter-spacing:-.045em!important;margin:0 auto}.bj{margin:28px auto 0}
.nav{width:min(1200px,calc(100% - 208px))}.pie{text-align:left;width:min(1200px,calc(100% - 208px))}
.ro{display:block;width:100%;height:100%}
.hr{position:relative;padding:8px 0 0}.hr .rz{width:min(1060px,86vw);aspect-ratio:1;margin:0 auto;position:relative}.hr h1{position:absolute;left:0;right:0;top:50%;transform:translateY(-54%);font-size:clamp(56px,7.6vw,122px);line-height:.92;letter-spacing:-.058em}.hr .ld{margin:40px auto 0;font-size:20px;line-height:1.5;max-width:25em}.hr .btn{margin-top:32px}
.pb{padding:216px 0 128px}.fr{display:block;width:100%;height:220px}.pb .fr{margin-top:88px}
.so{margin:0 104px;background:#111113;color:#F3F1EC;padding:120px 0 152px;position:relative}.so .fr{margin:0 0 88px}.so .bj{max-width:29em}
.cm{padding:184px 0 0}.et{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 40px;margin-top:88px}.et .me{width:min(300px,100%);aspect-ratio:1;margin:0 auto}.et .v{margin-top:36px;font-weight:300;font-size:clamp(44px,4.4vw,66px);line-height:1;letter-spacing:-.048em}.et h3{margin-top:14px;font-size:19px;font-weight:600}.et p:not(.v){margin:4px auto 0;font-size:17px;line-height:1.5;color:#6B6A68;max-width:20em}
.ca{padding:216px 0 0}.ca .bj{margin-top:20px}.dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px;margin-top:88px}.dos li{position:relative;padding:104px 72px;min-height:470px;display:flex;flex-direction:column;justify-content:center;background:#F3F1EC}.dos canvas{position:absolute;inset:0;width:100%;height:100%}.dos h3{font-weight:300;font-size:clamp(32px,3.4vw,50px);line-height:1.04;letter-spacing:-.035em;margin-top:20px}.dos li>p:last-child{margin:20px auto 0;max-width:22em;font-size:17px;line-height:1.5}.dos p,.dos h3{position:relative}
.dc{padding:216px 0 0}.fm{position:relative;width:min(760px,100%);height:300px;margin:56px auto 0}.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:120px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin:4px auto 0;font-size:16px;color:#6B6A68;max-width:18em}
.co{padding:200px 0 136px}.co h2{font-size:clamp(52px,7.6vw,116px)!important;line-height:.96!important;letter-spacing:-.052em!important}.co .bj{font-size:20px;max-width:24em}.co .bts{margin-top:36px;justify-content:center}.co .rz{position:relative;width:min(720px,72vw);aspect-ratio:1;margin:72px auto 0}.co .rz svg{position:absolute;left:50%;top:48%;width:31%;height:auto;transform:translate(-50%,-50%)}
@media(max-width:860px){.tz h2 br{display:none}
.nav,.pie{width:calc(100% - 80px)}.ct{width:calc(100% - 80px)}.nav .nb{padding:0 16px;font-size:15px}.gx{font-size:41px!important}.bj{margin-top:20px}
.hr .rz{width:122vw;margin-left:-11vw}.hr h1{font-size:15vw}.hr .ld{font-size:18px;margin-top:8px;width:calc(100% - 80px)}
.pb{padding:128px 0 80px}.fr{height:150px}.pb .fr{margin-top:56px}.so{margin:0 32px;padding:72px 0 96px}.so .fr{margin-bottom:56px}.so .ct{width:calc(100% - 40px)}.so .gx{font-size:36px!important}
.cm{padding-top:120px}.et{display:block;margin-top:56px}.et li+li{margin-top:72px}.et .me{width:260px}.et .v{font-size:50px;margin-top:24px}
.ca{padding-top:136px}.dos{display:block;margin-top:56px}.dos li{padding:80px 36px;min-height:400px}.dos li+li{margin-top:24px}.dos h3{font-size:30px}
.dc{padding-top:136px}.fm{height:190px}.cf{display:block;margin-top:72px}.cf li+li{margin-top:28px}
.co{padding:136px 0 72px}.co h2{font-size:48px!important}.co .bj{font-size:18px}.co .rz{width:calc(100% + 32px);margin:56px 0 0 -16px}}`;

const cv=(r,cls,l='')=>`<canvas class="${cls}" ref="{{ ${r} }}" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'}></canvas>`;
const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${fondo(8)}
${navS(logo(C.negro,C.b))}
<section class="hr"><div class="rz">${cv('cH','ro')}<h1>Con sello<br>propio.</h1></div><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></section>
<section class="pb"><div class="ct"><h2 class="gx">Cada semana llegan <br>cientos de papeles.</h2><p class="bj">${problema.p}</p></div>${cv('cP','fr')}</section>
<section class="so">${cv('cS','fr')}<div class="ct"><h2 class="gx">Construimos el sistema <br>que los ordena.</h2><p class="bj">${solucion.p}</p></div></section>
<section class="cm" id="como-trabajamos"><div class="ct"><h2 class="gx">Partimos de cómo <br>ya trabaja tu equipo.</h2><ol class="et">${etapas.map((e,i)=>`<li><div class="me">${cv('cE'+i,'ro')}</div><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><h2 class="gx">Ya lo hicimos <br>para dos equipos.</h2><p class="bj gs">${casos.p}</p><ul class="dos">${casos.l.map((c,i)=>`<li id="${c.id}">${cv('cC'+i,'')}<p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="dc"><div class="ct"><h2 class="gx">Al final, <br>decide el abogado.</h2><p class="bj">${decide.p}</p><div class="fm">${cv('cF','ro','Una firma y, al lado, un sello')}</div><ul class="cf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct"><h2>${contacto.t.replace('repite en','repite <br>en')}</h2><p class="bj">${contacto.p}</p>${botones()}<div class="rz">${cv('cA','ro')}${A(C.b)}</div></div></section>
${pieS(logo(C.negro,C.b))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','fo','cH','cP','cS','cE0','cE1','cE2','cC0','cC1','cF','cA'],'this.grabado(q);')}
${util}
${metodos(GEO)}
${metodos({fir:FIG.fir})}
${motor}
${extra}
${extra2}
// un anillo de líneas trenzadas: K curvas iguales, cada una un poco más adelante. n = ondas, A = alto, m y B = una segunda onda más larga
anillo(x, cx, cy, R, A, n, K, g, m, B, rd, s) {
  const T = Math.PI * 2, N = Math.max(160, Math.round(n * 13)); for (let k = 0; k < K; k++) { const f = k / K * T; for (let i = 0; i <= N; i++) { const a = i / N * T; let r = R + A * Math.sin(n * a + f) * (m ? .62 + .38 * Math.cos(m * a) : 1) + (B ? B * Math.cos(m * a) : 0); if (rd) r += rd * Math.sin(a * (2 + k % 3) + k * 2 + s) * .5 + rd * .5 * Math.sin(a * 5 + k * 3.1 - s); const X = cx + r * Math.cos(a + g), Y = cy + r * Math.sin(a + g); if (i) x.lineTo(X, Y); else x.moveTo(X, Y); } }
}
// una franja recta con la misma trama
franja(x, x0, x1, y, A, la, K, f, des, s) { for (let k = 0; k < K; k++) { const h = k / K * Math.PI * 2; for (let X = x0; X <= x1 + 3; X += 4) { const e = .58 + .42 * Math.cos(X / la * .5); let v = y + A * e * Math.sin(X / la + h + f) + A * .34 * Math.sin(X / la * 2.5 - h + f); if (des) v += des * (A * 1.5 * this.ru(X / 130 + k * 3.1, k * 1.7 + s) + A * .55 * this.ru(X / 31, k * 5.3 - s)); if (X === x0) x.moveTo(X, v); else x.lineTo(X, v); } } }
grabado(q) {
  const E = this.el, T = '#111113', tr = (x, c, w) => { x.strokeStyle = c; x.lineWidth = w; x.stroke(); }, fin = this.quieto = q || window.innerHeight > 2000; this.seguir(q);
  // la orla de los bordes
  let H = 0; this.medir = () => { H = E.raiz.offsetHeight; this.tejer(); }; const t0 = performance.now(); let baja = fin ? 1 : 0;
  this.mosaico(E.fo, (x, W, y0, y1) => { const mov = W <= 860, X = mov ? 16 : 52, A = mov ? 6 : 19, la = mov ? 9 : 22, y9 = Math.min(y1, H * baja); x.beginPath(); if (y9 > y0) [X, W - X].forEach((c, l) => { for (let k = 0; k < 6; k++) { const h = k / 6 * Math.PI * 2; for (let y = y0 - 4; y <= y9 + 4; y += 3) { const v = c + (l ? -1 : 1) * A * ((.6 + .4 * Math.cos(y / la * .5)) * Math.sin(y / la + h) + .3 * Math.sin(y / la * 2.5 - h)); if (y === y0 - 4) x.moveTo(v, y); else x.lineTo(v, y); } } [mov ? 11 : 34, mov ? -11 : -34].forEach((o) => { x.moveTo(c + o, y0 - 2); x.lineTo(c + o, y9 + 2); }); }); tr(x, T, .75); return false; });
  this.figura(E.raiz, (p) => { baja = p; this.toca(); }, { k: .09, meta: () => { const v = window.innerHeight, y = window.scrollY; if (y + v >= document.documentElement.scrollHeight - 4) return 1; return this.cl((y + v * 1.02) / H) * this.sm((performance.now() - t0) / 2400 + .01); } });
  if (!fin) this.latir(E.cH, (t) => { if (t < 3) this.pide(); });
  // portada: círculos que florecen; al bajar, la roseta gira
  let gi = 0; const roseta = (x, W, e, g, hueco) => { const c = W / 2, R = W / 2 * .97, a = R * .1 * e; x.beginPath(); this.anillo(x, c, c, R * .885, a, 48, 10, g, 12, R * .012 * e); tr(x, T, .8); x.beginPath(); this.anillo(x, c, c, R * .69, a * .92, 30, 9, -g * 1.4, 10, R * .016 * e); tr(x, T, .8); if (hueco) { x.beginPath(); this.anillo(x, c, c, R * .53, a * .62, 24, 8, g * 1.8, 6, R * .01 * e); tr(x, T, .8); } };
  this.cuadro(E.cH, (x, W, h, p, t) => { const e = fin ? 1 : this.ez((t - .2) / 2.8); roseta(x, W, e, t * .012 + gi * .5 + (1 - e) * .35, W > 560); }, { vivo: 1 });
  if (!fin) this.figura(E.cH, (p) => { gi = p; }, { meta: () => this.cl(window.scrollY / 900) });
  // papeles y solución: la misma franja, descalzada y calzada
  this.cuadro(E.cP, (x, W, h, p, t) => { const m = W > 860 ? 104 : 32; x.beginPath(); this.franja(x, m, W - m, h / 2, h * .185, W > 860 ? 46 : 24, 7, 0, this.ez(p), t * .09); tr(x, T, .9); }, { vivo: 1, a: .92, b: .5 });
  this.cuadro(E.cS, (x, W, h, p, t) => { x.beginPath(); this.franja(x, 0, W, h / 2, h * .32, W > 860 ? 46 : 24, 12, t * .1, 1 - this.ez(p), 0); tr(x, '#F3F1EC', .9); }, { vivo: 1, a: .8, b: .42 });
  const M = (c, f) => this.cuadro(c, (x, W, h, p, t) => { x.beginPath(); f(x, W / 2, W / 2 * .96, this.ez(p), t); tr(x, T, .85); }, { vivo: 1, a: .9, b: .55 });
  M(E.cE0, (x, c, R, e, t) => { for (let i = 0; i < 9; i++) this.anillo(x, c, c, R * (.2 + i * .097), R * .036 * e, 12, 2, t * .03, 0, 0, (1 - e) * R * .16, i * 3); });
  M(E.cE1, (x, c, R, e, t) => { const n = 24, k = Math.max(1, Math.round(n * e)); for (let i = 0; i < k; i++) { const a = i / n * Math.PI * 2 - Math.PI / 2 + t * .04, X = c + Math.cos(a) * R * .54, Y = c + Math.sin(a) * R * .54; x.moveTo(X + R * .44, Y); x.arc(X, Y, R * .44, 0, 7); } });
  M(E.cE2, (x, c, R, e, t) => { const T2 = Math.PI * 2; for (let k = 0; k < 7; k++) for (let i = 0; i <= 900; i++) { const u = i / 900, a = u * T2 * 3.5 + t * .04 - 1, r = R * u * .84 * (.25 + .75 * e) + R * .15 * u * e * Math.sin(a * 9 + k / 7 * T2); if (i) x.lineTo(c + r * Math.cos(a), c + r * Math.sin(a)); else x.moveTo(c, c); } });
  // casos: la orla de cada título se teje alrededor. pt(s) = punto y normal del marco a s píxeles del comienzo
  const orla = (c, n) => this.cuadro(c, (x, W, h, p) => {
    const m = W < 420 ? 20 : 30, r = 26, w = W - 2 * m, l = h - 2 * m, qa = Math.PI * r / 2, L = 2 * (w + l - 4 * r) + 4 * qa, ond = Math.round(L / (n ? 21 : 34)), e = this.ez(p), fi = L * e;
    const LA = [[w - 2 * r, m + r, m, 1, 0], [l - 2 * r, W - m, m + r, 0, 1], [w - 2 * r, W - m - r, h - m, -1, 0], [l - 2 * r, m, h - m - r, 0, -1]], CC = [[W - m - r, m + r, -Math.PI / 2], [W - m - r, h - m - r, 0], [m + r, h - m - r, Math.PI / 2], [m + r, m + r, Math.PI]];
    const pt = (s) => { for (let i = 0; i < 4; i++) { const g = LA[i]; if (s <= g[0]) return [g[1] + g[3] * s, g[2] + g[4] * s, g[4], -g[3]]; s -= g[0]; if (s <= qa) { const a = CC[i][2] + s / r; return [CC[i][0] + r * Math.cos(a), CC[i][1] + r * Math.sin(a), Math.cos(a), Math.sin(a)]; } s -= qa; } return [m + r, m, 0, -1]; };
    const K = n ? 4 : 7, A = W < 420 ? 8 : 12, T2 = Math.PI * 2; x.beginPath(); for (let k = 0; k < K; k++) for (let s = 0; s <= fi; s += 3) { const v = pt(s), d = A * Math.sin(s / L * ond * T2 + k / K * T2) * (n ? 1 : .6 + .4 * Math.cos(s / L * Math.round(ond / 3) * T2)); if (s) x.lineTo(v[0] + v[2] * d, v[1] + v[3] * d); else x.moveTo(v[0] + v[2] * d, v[1] + v[3] * d); }
    tr(x, T, .85); x.beginPath(); x.rect(m + 22, m + 22, w - 44, l - 44); x.globalAlpha = e; tr(x, T, .75); x.globalAlpha = 1;
  }, { a: .92, b: .5 });
  orla(E.cC0, 0); orla(E.cC1, 1);
  // decide: la firma, y el sello que se estampa al lado
  const S = []; this.cr(this.fir()).forEach((g) => { for (let j = 0; j < 10; j++) { const v = j / 10, w = 1 - v; S.push([w * w * w * g[0] + 3 * w * w * v * g[2] + 3 * w * v * v * g[4] + v * v * v * g[6], w * w * w * g[1] + 3 * w * w * v * g[3] + 3 * w * v * v * g[5] + v * v * v * g[7]]); } });
  this.cuadro(E.cF, (x, W, h, p) => { const s = Math.min(1.28, W / 520), r = h * .43, cx = W - r - (W > 600 ? 40 : 0), e = this.ez((p - .55) / .45); x.beginPath(); x.moveTo(0, h * .86); x.lineTo(W, h * .86); tr(x, T, 1); if (e > 0) { x.globalAlpha = e; x.beginPath(); const z = 1.12 - .12 * e; this.anillo(x, cx, h * .5, r * .8 * z, r * .15, 30, 8, 0, 10, 0); this.anillo(x, cx, h * .5, r * .46 * z, r * .12, 18, 6, 0, 6, 0); tr(x, T, .8); x.globalAlpha = 1; } const k = Math.floor(S.length * this.sm(p / .7)); x.beginPath(); for (let i = 0; i < k; i++) { const X = W * .04 + S[i][0] * s, Y = h * .86 - 164 * s + S[i][1] * s; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); } tr(x, T, 2.2); }, { a: .86, b: .5 });
  this.cuadro(E.cA, (x, W, h, p, t) => { roseta(x, W, this.ez(p), t * .012, W > 420); }, { vivo: 1, a: .95, b: .5 });
  this.pide();
}
}`;
export default {css,html,js};
