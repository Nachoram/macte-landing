// 10 · Fiel. Familia Trazo. Una sola recta de borde a borde: el brazo de una balanza. Arriba un plano, abajo otro, y el peso rueda sobre ella.
// Portada: el peso está cargado a un lado. Papeles: se amontonan y la recta cede. Solución: se reparten por tamaño y la recta queda a nivel.
// Etapas: ordenar por tamaño, el mismo peso que pasa siempre igual, más peso a los dos lados sin perder el nivel. Decide: un solo peso, al centro.
// Cierre: el fiel de la balanza, lo que la sostiene, es la A. Sin degradados ni sombras: dos planos, una recta y círculos.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cab2,util,motor,extra,extra2} from './trazo-base.mjs';

const css=cssB()+`
.tz{overflow-x:clip}.gx{font-size:clamp(48px,7.6vw,116px)!important;line-height:.96!important;letter-spacing:-.052em!important}
.g12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:end}.tira{display:block;width:100%}.nc{background:#111113;color:#F3F1EC;margin-top:-1px}.pd{background:#E6E3DA;margin-top:-1px}.pd .gs,.pd .kz{color:#57565a}.tz .nc a:focus-visible{outline-color:#FF6A4D}
.hr{position:relative;height:clamp(760px,60vw,900px)}.hr .ct{position:relative;z-index:1;padding-top:40px}.hr h1{font-size:clamp(76px,11.8vw,186px);line-height:.94;letter-spacing:-.064em;margin-left:-.05em}.hr .ld{margin-top:40px;font-size:20px;line-height:1.5;max-width:22em}.hr .btn{margin-top:32px}.hr .tira{position:absolute;left:0;bottom:0;top:-102px;height:calc(100% + 102px)}
.pb{padding:120px 0 0}.pb .gx{grid-column:1/10}.pb .bj{grid-column:10/13;padding-bottom:14px}.pb .tira{height:clamp(420px,40vw,600px);margin-top:0}
.so{padding:128px 0 0}.so .gx{grid-column:1/11}.so .bj{grid-column:1/7;margin-top:48px}.so .tira{height:clamp(300px,27vw,400px)}
.cm{padding:136px 0 168px}.cm .gx{font-size:clamp(46px,5.9vw,90px)!important}.et{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 48px;margin-top:72px}.et .tira{height:216px}.et .v{margin-top:36px;font-weight:300;font-size:clamp(44px,4.4vw,66px);line-height:1;letter-spacing:-.048em}.et h3{margin-top:14px;font-size:19px;font-weight:600}.et p:not(.v){margin-top:4px;font-size:17px;line-height:1.5;color:#57565a;max-width:20em}
.ca{padding:168px 0 184px}.ca .bj{margin-top:24px}.ca .cx{margin-top:120px;align-items:end}.ca .cx+.cx{margin-top:112px}.ca .cx .tira{grid-column:1/8;height:240px}.ca .cx:nth-child(even) .tira{grid-column:6/13}.ca .cx>div{grid-column:8/13;padding-left:24px}.ca .cx:nth-child(even)>div{grid-column:1/6;grid-row:1;padding:0}.ca h3{font-weight:300;font-size:clamp(32px,3.6vw,54px);line-height:1.04;letter-spacing:-.035em;margin-top:16px}.ca .cx p:last-child{margin-top:18px;max-width:24em}
.dc{padding:136px 0 0}.dc .gx{grid-column:1/11}.dc .tira{height:clamp(420px,40vw,580px);margin-top:-24px}.pc{background:#E6E3DA;padding:88px 0 0;margin-top:-1px}.pc .g12{align-items:start}.pc .bj{grid-column:1/6;font-size:24px;line-height:1.42;letter-spacing:-.01em}.cf{grid-column:7/13}.cf li{padding:20px 0;border-top:1px solid #111113;display:grid;grid-template-columns:1fr 1fr;gap:24px}.cf b{font-weight:600;font-size:18px}.cf span{font-size:16px;line-height:1.5;color:#57565a}
.co{background:#E6E3DA;padding:200px 0 0;margin-top:-1px}.co h2{grid-column:1/9;font-size:clamp(56px,8.6vw,132px)!important;line-height:.94!important;letter-spacing:-.056em!important}.co .ab{grid-column:9/13;padding-bottom:12px}.co .bj{font-size:18px}.co .bts{margin-top:28px}
.bz{position:relative;margin-top:72px;height:clamp(560px,48vw,720px)}.bz .tira{position:absolute;inset:0;height:100%}.bz svg{position:absolute;left:50%;bottom:0;height:68%;width:auto;transform:translateX(-50%)}
.fp{background:#111113;color:#F3F1EC;margin-top:-1px}.fp .pie .ds,.fp .pie .cp{color:#A5A3A0}
@media(max-width:860px){.tz h2 br{display:none}
.g12{display:block}.gx{font-size:50px!important}.hr{height:900px}.hr .ct{padding-top:32px}.hr h1{font-size:21.4vw}.hr .ld{font-size:18px;margin-top:32px}
.pb{padding-top:72px}.pb .bj,.so .bj{margin-top:28px;padding:0}.pb .tira{height:440px;margin-top:0}.so{padding-top:88px}.so .tira{height:220px}
.cm{padding:88px 0 104px}.et{display:block;margin-top:56px}.et li+li{margin-top:64px}.et .v{font-size:52px;margin-top:28px}
.ca{padding:104px 0 112px}.ca .cx,.ca .cx+.cx{margin-top:72px}.ca .cx .tira{height:180px}.ca .cx>div{padding:0;margin-top:32px}.ca h3{font-size:32px;margin-top:12px}.ca .cx p:last-child{margin-top:12px}
.dc{padding-top:88px}.dc .tira{height:380px;margin-top:0}.pc{padding-top:64px}.pc .bj{font-size:21px}.cf{margin-top:56px}.cf li{display:block}.cf span{display:block;margin-top:4px}
.co{padding-top:128px}.co h2{font-size:58px!important}.co .ab{margin-top:28px;padding:0}.bz{margin-top:56px;height:430px}.bz svg{height:62%}}`;

const tira=(r,l='')=>`<canvas class="tira" ref="{{ ${r} }}" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'}></canvas>`;
const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${navS(logo(C.negro,C.b))}
<section class="hr">${tira('cH')}<div class="ct"><h1>En su justa<br>medida.</h1><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></section>
<section class="pb nc"><div class="ct g12"><h2 class="gx">${problema.t}</h2><p class="bj">${problema.p}</p></div>${tira('cP','Pesos amontonados a un lado: la recta cede')}</section>
<section class="so"><div class="ct g12"><h2 class="gx">${solucion.t}</h2><p class="bj">${solucion.p}</p></div>${tira('cS','Los mismos pesos, repartidos por tamaño: la recta queda a nivel')}</section>
<section class="cm pd" id="como-trabajamos"><div class="ct"><h2 class="gx">${etapasLead}</h2><ol class="et">${etapas.map((e,i)=>`<li>${tira('cE'+i)}<p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><h2 class="gx">${casos.t}</h2><p class="bj gs">${casos.p}</p><div>${casos.l.map((c,i)=>`<div class="g12 cx" id="${c.id}">${tira('cC'+i,i?'Muchos pesos iguales, en filas parejas':'Una fila con un lugar vacío: llega el peso que faltaba')}<div><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></div></div>`).join('')}</div></div></section>
<section class="dc nc"><div class="ct g12"><h2 class="gx">Al final, <br>decide el abogado.</h2></div>${tira('cD','Un solo peso, quieto, justo al centro')}</section>
<section class="pc"><div class="ct g12"><p class="bj">${decide.p}</p><ul class="cf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct g12"><h2>${contacto.t}</h2><div class="ab"><p class="bj">${contacto.p}</p>${botones()}</div></div><div class="bz" ref="{{ bz }}">${tira('cB')}${A(C.b)}</div></section>
<div class="fp">${pieS(logo(C.hueso,C.bc))}</div>
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','cH','cP','cS','cE0','cE1','cE2','cC0','cC1','cD','bz','cB'],'this.balanza(q);')}
${util}
${motor}
${extra}
${extra2}
// plano de abajo con su borde inclinado; bola apoyada en el borde, a u píxeles del centro; ang en grados
plano(x, W, H, yc, ang, col) { const k = Math.tan(ang * Math.PI / 180) * W / 2; x.fillStyle = col; x.beginPath(); x.moveTo(-2, yc - k); x.lineTo(W + 2, yc + k); x.lineTo(W + 2, H + 2); x.lineTo(-2, H + 2); x.closePath(); x.fill(); }
bola(x, W, yc, ang, u, h, r, col) { if (r <= 0) return; const a = ang * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); x.fillStyle = col; x.beginPath(); x.arc(W / 2 + u * c + (h + r) * s, yc + u * s - (h + r) * c, r, 0, 7); x.fill(); }
// amontona: círculos de tamaños distintos que caen y se acomodan contra el borde izquierdo
monton(n, X, r0, r1, sem) {
  const L = []; for (let i = 0; i < n; i++) { const r = r0 + (r1 - r0) * Math.pow(this.az(i, sem), 1.7); let mj = null; for (let k = 0; k <= 90; k++) { const x = r + (X - r) * k / 90; let y = r; for (const o of L) { const d = Math.abs(o.x - x), s = o.r + r; if (d < s) y = Math.max(y, o.y + Math.sqrt(s * s - d * d)); } const v = y + x * .34 + this.az(i * 7 + k, sem) * r0 * .8; if (!mj || v < mj.v) mj = { x, y, r, v }; } L.push(mj); }
  return L;
}
balanza(q) {
  const E = this.el, N = '#111113', U = '#F3F1EC', D = '#E6E3DA'; this.seguir(q); const fin = this.quieto;
  const amo = (t, a) => Math.exp(-t * 1.15) * Math.cos(t * 2.3 + (a || 0));
  // portada: un peso grande carga la recta; al bajar rueda hacia el centro y la nivela
  let sal = 0; const H0 = this.cuadro(E.cH, (x, W, H, p, t) => {
    const mov = W <= 860, r = mov ? W * .23 : W * .115, en = fin ? 1 : this.ez(this.cl(t / 2.2)), os = fin ? 0 : amo(Math.max(0, t - 1.1)) * 1.6 * this.sm(t / 1.2), k = this.ez(sal), u = this.mz(this.mz(W * .5 + r * 1.6, W * (mov ? .2 : .29), en), 0, k * .8), a = this.mz(0, mov ? 13 : 7.2, en) * (1 - k * .85) + os, yc = H - (mov ? 150 : W * .083); this.plano(x, W, H, yc, a, N); this.bola(x, W, yc, a, u, 0, r, N);
  }, { vivo: 1 });
  if (!fin) this.figura(E.cH, (p) => { sal = p; }, { meta: () => this.cl(window.scrollY / 760), k: .08 });
  // papeles: caen y se amontonan; la recta cede
  let mP = [], wP = 0; this.cuadro(E.cP, (x, W, H, p) => {
    const mov = W <= 860, f = mov ? .62 : 1; if (wP !== W) { wP = W; mP = this.monton(mov ? 34 : 58, W * (mov ? .95 : .86), 11 * f, 60 * f, 3); }
    const a = -this.mz(0, mov ? 11 : 8, this.ez(p * 1.1)), yc = H - (mov ? 96 : W * .098); this.plano(x, W, H, yc, a, U);
    mP.forEach((o, i) => { const v = this.cl((p * 1.3 - i / mP.length * .95) / .35), c = 1 - Math.pow(1 - v, 3); if (v > 0) this.bola(x, W, yc, a, o.x - W / 2 / Math.cos(a * Math.PI / 180) + 2, o.y - o.r + (1 - c) * H * .7, o.r * this.sm(v * 3), U); });
  }, { a: .82, b: .34, k: .1 });
  // solución: se reparten, los grandes al centro, y la recta queda a nivel
  this.cuadro(E.cS, (x, W, H, p) => {
    const mov = W <= 860, n = mov ? 13 : 25, yc = H - 1, m = (n - 1) / 2, e = this.ez(p), a = -(1 - e) * 5, R = []; let s = 0; for (let i = 0; i < n; i++) { const r = (mov ? 5 : 9) + (mov ? 26 : 54) * Math.pow(1 - Math.abs(i - m) / (m + 1), 1.9); R.push(r); s += 2 * r; }
    const z = Math.min(1, (W * .86 - 5 * (n - 1)) / s); s = 0; R.forEach((r, i) => { R[i] = r * z; s += 2 * R[i]; }); const g = (W * .86 - s) / (n - 1); let u = -W * .43; this.plano(x, W, H, yc - (1 - e) * W * .05, a, D); R.forEach((r, i) => { const f = u + r; u += 2 * r + g; const o = -W * .5 + r + this.az(i, 5) * W * .5; this.bola(x, W, yc - (1 - e) * W * .05, a, this.mz(o, f, this.ez(this.cl(p * 1.25 - .25 * this.az(i, 8)))), 0, r, N); });
  }, { a: .95, b: .6 });
  const raya = (x, W, y, a) => { const k = Math.tan((a || 0) * Math.PI / 180) * W / 2; x.strokeStyle = N; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, y - k); x.lineTo(W, y + k); x.stroke(); };
  const Ro = [15, 44, 9, 28, 21, 36, 12]; this.cuadro(E.cE0, (x, W, H, p) => { const y = H - 14, k = W / 384, or = [...Ro].sort((a, b) => a - b), e = this.ez(p); raya(x, W, y, (1 - e) * 7); let u = 0; const X = {}; or.forEach((r) => { X[r] = u + r; u += 2 * r + 7; }); Ro.forEach((r, i) => this.bola(x, W, y, (1 - e) * 7, (this.mz(24 + i * 54 + this.az(i, 4) * 20, X[r], e) - 192) * k, (1 - e) * (40 + 70 * this.az(i, 9)), r * k, N)); }, { a: .88, b: .5 });
  this.cuadro(E.cE1, (x, W, H, p, t) => { const y = H - 14, r = 20 * W / 384, d = W / 5, o = fin ? d / 2 : (t * 34) % d; raya(x, W, y); x.save(); x.beginPath(); x.rect(0, 0, W, H); x.clip(); for (let i = -1; i < 6; i++) this.bola(x, W, y, 0, i * d + o - W / 2, 0, r, N); x.restore(); }, { vivo: 1 });
  this.cuadro(E.cE2, (x, W, H, p) => { const y = H - 14, k = W / 384, e = this.ez(p), r = this.mz(12, 82, e) * k; raya(x, W, y); this.bola(x, W, y, 0, -W / 2 + r + 2, 0, r, N); this.bola(x, W, y, 0, W / 2 - r - 2, 0, r, N); }, { a: .88, b: .45 });
  // títulos: falta uno y llega. Fraude: filas parejas
  this.cuadro(E.cC0, (x, W, H, p) => { const n = 7, r = W / n * .38, y = H - 2, d = (W - 2 * r - 2) / (n - 1), e = this.ez((p - .35) / .55); raya(x, W, y); for (let i = 0; i < n; i++) { const X = r + 1 + i * d; if (i !== 4) this.bola(x, W, y, 0, X - W / 2, 0, r, N); else { x.setLineDash([5, 6]); x.lineWidth = 1.5; x.strokeStyle = N; x.beginPath(); x.arc(X, y - r, r - 1, 0, 7); x.globalAlpha = 1 - e; x.stroke(); x.setLineDash([]); x.globalAlpha = this.cl(e * 4); this.bola(x, W, y, 0, X - W / 2, (1 - e) * (H - 2 * r), r, '#E0432B'); x.globalAlpha = 1; } } }, { a: .85, b: .45 });
  this.cuadro(E.cC1, (x, W, H, p) => { const f = 4, n = W < 500 ? 12 : 18, r = W / n * .34, d = (W - 2 * r - 2) / (n - 1), h = (H - 3) / f; for (let j = 0; j < f; j++) { const y = h * (j + 1); raya(x, W, y); for (let i = 0; i < n; i++) { const e = this.ez(p * 1.7 - (j * .12 + i / n * .5)); if (e > 0) this.bola(x, W, y, 0, r + 1 + i * d - W / 2 - (1 - e) * 60, 0, r * Math.min(1, e * 1.6), N); } } }, { a: .88, b: .45 });
  // decide: un peso entra, se pasa un poco y se queda al centro
  let tD = fin ? 99 : -1; const dD = this.cuadro(E.cD, (x, W, H, p, t) => { if (tD < 0 && p > .12) tD = t; const s = tD < 0 ? 0 : (fin ? 99 : t - tD), w = s > 12 ? 0 : amo(s, 0), mov = W <= 860, r = mov ? W * .27 : W * .118, yc = H - (mov ? 56 : 72), a = -w * 5; this.plano(x, W, H, yc, a, D); this.bola(x, W, yc, a, -w * W * .42, 0, r, U); }, { vivo: 1, a: .8, b: .5 });
  // cierre: la A sostiene la recta
  let tB = fin ? 99 : -1; this.cuadro(E.cB, (x, W, H, p, t) => { if (tB < 0 && p > .15) tB = t; const s = tB < 0 ? 0 : (fin ? 99 : t - tB), w = s > 12 ? 0 : amo(s, 0), mov = W <= 860, y = H * (mov ? .38 : .32) - 1.5, a = w * 4.5, r = mov ? 44 : W * .062, k = W * (mov ? .33 : .36); x.fillStyle = N; x.fillRect(-1, H - 1.5, W + 2, 3); x.save(); x.translate(W / 2, y); x.rotate(a * Math.PI / 180); x.fillRect(-W, -1.5, 2 * W, 3); x.restore(); this.bola(x, W, y - 1, a, -k, 0, r, N); this.bola(x, W, y - 1, a, k, 0, r, N); }, { vivo: 1, a: .85, b: .5 });
  this.pide();
}
}`;
export default {css,html,js};
