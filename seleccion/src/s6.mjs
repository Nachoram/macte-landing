// 4 · Hojas (3D). Cientos de hojas de papel en 3D, en tiempo real, alrededor de una A monolítica en bermellón.
// La cámara gira en torno a la A a lo largo del relato y llega a ella justo antes de la solución; las hojas pasan
// del desorden a una órbita suelta y se asientan en pilas orgánicas. El texto va en tarjetas claras, como hojas.
// Modo canvas (ventana de más de 2000 px): escenario de alto fijo que orbita solo y tarjetas ordenadas debajo.
import {C,logo,flecha,navS,etapasS,casosS,confS,botones,pieS,kitS,problema,solucion,casos,decide,contacto,kicker,etapasLead,APATH} from './comun.mjs';

// ---- versión quieta (sin WebGL o sin JS): la misma escena en SVG plano, generada al construir ----
const qta=(()=>{
  let s=11; const r=()=>(s=(s*16807)%2147483647)/2147483647, f=(n)=>n.toFixed(1);
  const lineas=(v)=>{let o='',y=12;for(let i=0;i<(v===1?13:11);i++){const w=v===1?34:(i%4===3?10+r()*16:30+r()*4);o+=`<rect x="7" y="${f(y)}" width="${f(w)}" height="1.4" fill="#A5A3A0"/>`;y+=v===1?3.3:3.9}return o};
  const sym=[0,1,2].map(v=>`<symbol id="h6h${v}" viewBox="0 0 48 62"><rect x=".5" y=".5" width="47" height="61" fill="#FBFAF7" stroke="#D9D5CA"/><rect x="7" y="6" width="${v===2?22:15}" height="2" fill="#6B6A68"/>${lineas(v)}</symbol>`).join('');
  const hoja=(x,y,rot,k,ky=1,sk=0)=>`<use href="#h6h${Math.floor(r()*3)}" width="48" height="62" transform="translate(${f(x)} ${f(y)}) scale(${f(k)} ${(k*ky).toFixed(2)}) skewX(${f(sk)}) rotate(${f(rot)}) translate(-24 -31)"/>`;
  const cx=1010,cy=800,atras=[],frente=[];
  // pilas sobre el suelo, en elipse alrededor de la A (atrás y adelante)
  for(let i=0;i<11;i++){const a=i*2.39996+.5,rr=.55+.45*Math.sqrt((i+.5)/11),x=cx+Math.cos(a)*560*rr,y=cy+Math.sin(a)*130*rr;if(Math.abs(x-cx)<300&&y>cy)continue;
    let p='';const n=5+Math.floor(r()*6),g=r()*180;for(let j=0;j<n;j++)p+=hoja(x+(r()-.5)*5,y-j*2.6,g+(r()-.5)*24,1.15,.36);(y<cy?atras:frente).push(p)}
  // órbita suelta alrededor de la A
  for(let i=0;i<30;i++){const a=i/30*Math.PI*2+r()*.18,x=cx+Math.cos(a)*(430+r()*80),y=520+Math.sin(a)*(110+r()*40)+(r()-.5)*70;(Math.sin(a)<0?atras:frente).push(hoja(x,y,(r()-.5)*40,.8+r()*.4,.92,(r()-.5)*24))}
  // las que todavía llegan, arriba
  for(let i=0;i<16;i++)atras.push(hoja(600+r()*840,70+r()*230,r()*360,.55+r()*.35,1,(r()-.5)*30));
  const k=540/700,ax=cx-330*k,ay=cy-540;
  return `<svg class="qta" viewBox="0 0 1440 960" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><defs>${sym}</defs><ellipse cx="${cx}" cy="${cy}" rx="620" ry="160" fill="#F3F1EC" opacity=".04"/>${atras.join('')}<path d="${APATH}" fill="#E0432B" transform="translate(${f(ax+12)} ${f(ay-8)}) scale(${k.toFixed(4)})"/><path d="${APATH}" fill="#FF6A4D" transform="translate(${f(ax)} ${f(ay)}) scale(${k.toFixed(4)})"/>${frente.join('')}</svg>`;
})();

const abajo=`<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 2v10M3 8l4 4 4-4"></path></svg>`;

const css=kitS+`
.r{background:#111113;color:#F3F1EC}
.nav{position:relative;z-index:6;background:#111113;padding:20px max(40px,calc(50% - 640px));box-shadow:0 1px 0 rgba(243,241,236,.08)}
.nav .btn{background:#F3F1EC;color:#111113}.nav .btn:hover{background:#E6E3DA}
.r a:focus-visible{outline:2px solid #FF6A4D;outline-offset:3px}.r .t a:focus-visible{outline-color:#E0432B}
.ini{position:relative;height:clamp(600px,66vw,960px)}
.esc{position:absolute;top:0;left:0;width:100%;height:100%;overflow:hidden;background:#111113}
.gl{display:none;width:100%;height:100%}.qta{display:block;width:100%;height:100%}.on .gl{display:block}.on .qta{display:none}
.ini .w{position:absolute;left:0;right:0;bottom:64px;z-index:1;padding:0 max(40px,calc(50% - 640px));pointer-events:none}.ini .t{pointer-events:auto;max-width:640px}
.pausa{display:none}
.t{position:relative;background:#FBFAF7;color:#111113;border-radius:4px;padding:40px 40px 44px;box-shadow:0 1px 1px rgba(0,0,0,.28),0 3px 8px rgba(0,0,0,.2),0 30px 60px -24px rgba(0,0,0,.75)}
.t .k{margin-bottom:20px;font-size:13px;line-height:1.4;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6B6A68}
.t h1{font-weight:300;font-size:clamp(52px,5.2vw,80px);line-height:.98;letter-spacing:-.045em;max-width:9em}
.t h2{font-weight:300;font-size:clamp(40px,3.6vw,54px);line-height:1.02;letter-spacing:-.04em}
.t>p:not(.k){margin-top:20px;font-size:18px;line-height:1.5;max-width:30em}
.t>p.baja{display:none;align-items:center;gap:10px;margin-top:28px;font-size:14px;color:#6B6A68}
.t .eta{margin-top:32px;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.t .eta li{border-top:1px solid #D9D5CA;padding-top:16px}
.t .eta .v{font-weight:300;font-size:30px;line-height:1.1;letter-spacing:-.03em}.t .eta h3{margin-top:8px;font-weight:400;font-size:18px;line-height:1.35;letter-spacing:0}.t .eta p:not(.v){margin-top:4px;font-size:17px;line-height:1.45;color:#6B6A68}
.t .cs{margin-top:28px;gap:24px}.t .cs li{border-top:1px solid #D9D5CA;padding-top:18px}.t .cs .k{margin:0 0 6px;font-size:12px}.t .cs h3{font-weight:400;font-size:22px;line-height:1.3;letter-spacing:-.01em}.t .cs p{margin-top:6px;font-size:17px;line-height:1.45;color:#6B6A68}
.t .cf{margin-top:32px;padding-top:20px;border-top:1px solid #D9D5CA}.t .cf .k{margin-bottom:14px}
.t .conf{grid-template-columns:1fr;gap:14px}.t .conf li{border:0;padding:0}.t .conf b{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#111113}.t .conf span{margin-top:2px;font-size:17px;line-height:1.45;color:#6B6A68}
.t .bts{margin-top:32px}.t .btn{background:#111113;color:#F3F1EC}.t .btn:hover{background:#6B6A68}.t .sec{background:transparent;color:#111113;box-shadow:inset 0 0 0 1px #111113}.t .sec:hover{background:#E6E3DA}
.cap{position:relative;z-index:1;max-width:1360px;margin:0 auto;padding:96px 40px 144px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px}
.ch{display:flex}.ch>.t{flex:1}
.c-sol{grid-column:1/6}.c-eta{grid-column:6/13}.c-cas{grid-column:1/7}.c-dec{grid-column:7/13}.c-fin{grid-column:1/13}
.c-cas .cs{grid-template-columns:repeat(2,minmax(0,1fr))}.c-dec .conf{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.c-fin .t{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end;padding:64px 56px 60px}.c-fin .k{grid-column:1/-1}.c-fin h2{grid-column:1/8;font-size:clamp(48px,6vw,88px);line-height:.98;letter-spacing:-.045em}.c-fin .lado{grid-column:8/13}.c-fin .lado p{font-size:18px;line-height:1.5}
.pie{position:relative;z-index:1;background:#111113;border-top:1px solid rgba(243,241,236,.1);padding:56px max(40px,calc(50% - 640px)) 40px}.pie .ds,.pie .cp{opacity:1;color:#A5A3A0}
.rel .nav{position:fixed;top:0;left:0;right:0}
.rel .ini{height:var(--h)}.rel .esc{position:fixed;z-index:0}.rel .ini .w{bottom:56px}.rel .t>p.baja{display:flex}
.rel .pausa{display:block;height:calc(var(--h) * .9)}
.rel .cap{display:block;max-width:none;padding:0}
.rel .ch{position:relative;min-height:calc(var(--h) * 1.15);align-items:center;padding:112px max(40px,calc(50% - 640px)) 64px}.rel .ch>.t{flex:none;width:100%;max-width:560px}.rel .der{justify-content:flex-end}
.rel .c-eta>.t{max-width:620px}.rel .c-eta .eta{grid-template-columns:1fr;gap:0}.rel .c-eta .eta li{display:grid;grid-template-columns:168px 1fr;column-gap:16px;padding:16px 0 18px}.rel .c-eta .eta .v{grid-row:1/3}.rel .c-eta .eta h3{margin-top:2px}
.rel .c-cas .cs,.rel .c-dec .conf{grid-template-columns:1fr}.rel .c-dec .conf{gap:14px}
.rel .c-fin>.t{display:block;max-width:820px;padding:56px 56px 60px}.rel .c-fin .lado{margin-top:24px}
.anim .rv{opacity:0;transform:translateY(28px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}.anim .rv.in{opacity:1;transform:none}
@media(max-width:1100px) and (min-width:861px){.c-sol,.c-cas{grid-column:1/7}.c-eta,.c-dec{grid-column:7/13}.c-cas .cs,.c-eta .eta,.c-dec .conf{grid-template-columns:1fr}}
@media(max-width:860px){.nav{padding:14px 20px}
.ini{height:auto}.esc{position:relative;height:clamp(440px,130vw,560px)}.ini .w{position:relative;bottom:auto;margin-top:-72px;padding:0 16px}
.t{padding:28px 24px 32px}.t .k{margin-bottom:16px}.t h1{font-size:44px;line-height:1}.t h2{font-size:36px}.t>p:not(.k){margin-top:16px;font-size:17px}
.t .eta,.c-cas .cs,.c-dec .conf{grid-template-columns:1fr;gap:0}.c-dec .conf{gap:14px}.t .eta li{padding:14px 0 16px}.t .eta .v{font-size:28px}.t .cs{gap:0}.t .cs li{padding:16px 0 14px}.t .cs li:last-child{padding-bottom:0}
.cap{grid-template-columns:1fr;gap:16px;padding:16px 16px 96px}.c-sol,.c-eta,.c-cas,.c-dec,.c-fin{grid-column:1/-1}
.c-fin .t,.rel .c-fin>.t{display:block;padding:32px 24px 36px}.c-fin h2{font-size:44px}.c-fin .lado{margin-top:16px}
.pie{padding:48px 20px 32px}
.rel .ini{height:var(--h)}.rel .esc{height:100%}.rel .ini .w{position:absolute;bottom:12px;margin:0;padding:0 12px}
.rel .ch{align-items:flex-end;padding:96px 12px 16px}.rel .ch>.t,.rel .c-eta>.t{max-width:none}.rel .c-eta .eta li{display:block}}`;

const html=`<div class="r" id="inicio">
${navS(logo(C.hueso,C.bc))}
<main>
<section class="ini" ref="{{ ini }}">
<div class="esc" ref="{{ esc }}"><canvas class="gl" ref="{{ gl }}" aria-hidden="true"></canvas>${qta}</div>
<div class="w"><div class="t rv"><p class="k">${kicker}</p><h1>${problema.t}</h1><p>${problema.p}</p><p class="baja" aria-hidden="true">${abajo}Baja para avanzar</p></div></div>
</section>
<div class="pausa" ref="{{ pausa }}" aria-hidden="true"></div>
<div class="cap">
<section class="ch c-sol der"><div class="t rv"><p class="k">Lo que hacemos</p><h2>${solucion.t}</h2><p>${solucion.p}</p></div></section>
<section class="ch c-eta" id="como-trabajamos"><div class="t rv"><p class="k">Cómo trabajamos</p><h2>${etapasLead}</h2>${etapasS()}</div></section>
<section class="ch c-cas der" id="casos"><div class="t rv"><p class="k">Casos</p><h2>${casos.t}</h2><p>${casos.p}</p>${casosS()}</div></section>
<section class="ch c-dec"><div class="t rv"><p class="k">El abogado decide</p><h2>${decide.t}</h2><p>${decide.p}</p><div class="cf"><p class="k">Confidencialidad</p>${confS()}</div></div></section>
<section class="ch c-fin" id="contacto"><div class="t rv"><p class="k">Conversemos</p><h2>${contacto.t}</h2><div class="lado"><p>${contacto.p}</p>${botones('btn','btn sec')}</div></div></section>
</div>
</main>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
renderVals() {
  if (!this.el) { const e = this.el = {}; const r = (k) => (n) => { if (n) e[k] = n; }; this.rv = { gl: r('gl'), esc: r('esc'), ini: r('ini'), pausa: r('pausa') }; }
  return this.rv;
}
componentDidMount() {
  this.stop = []; const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const go = this.go = () => { this.stop.forEach((f) => f()); this.stop = []; this.arranca(mq.matches); };
  // en el canvas de diseño Three puede llegar después del montaje: se espera hasta 5 s
  const ya = () => { if (window.THREE || (this.esp = (this.esp || 0) + 1) > 50) go(); else this.tt = setTimeout(ya, 100); }; ya(); mq.addEventListener('change', go); this.fin = () => { clearTimeout(this.tt); mq.removeEventListener('change', go); };
}
componentWillUnmount() {
  this.stop.forEach((f) => f()); this.stop = []; if (this.fin) this.fin();
  if (this.R) { this.R.dispose(); this.R.forceContextLoss(); this.R = null; }
}
// modo relato (ventana normal, con scroll) o modo bloque (canvas de diseño: ventana de más de 2000 px)
arranca(q) {
  const raiz = this.el.ini.closest('.r'), rel = window.innerHeight <= 2000, T = window.THREE;
  raiz.classList.toggle('rel', rel); raiz.style.setProperty('--h', window.innerHeight + 'px');
  this.textos(raiz, rel && !q);
  if (!this.R && T && this.hayGL()) { try { this.R = new T.WebGLRenderer({ canvas: this.el.gl, antialias: true, powerPreference: 'high-performance' }); } catch (e) { this.R = null; } }
  if (!this.R) { raiz.classList.remove('on'); this.vigila(raiz, rel, null); return; }
  raiz.classList.add('on');
  this.escena(q, raiz, rel, T, this.R);
}
// prueba WebGL en un lienzo aparte (no se inserta) para no arrancar Three sin soporte: queda la versión quieta en SVG
hayGL() {
  try { const tc = document.createElement('canvas'), cx = tc.getContext('webgl2') || tc.getContext('webgl'); if (!cx) return false; const lc = cx.getExtension('WEBGL_lose_context'); if (lc) lc.loseContext(); return true; } catch (e) { return false; }
}
// sin WebGL igual se ajusta el alto de los capítulos y se vuelve a decidir el modo si cambia la ventana
vigila(raiz, rel, cb) {
  let w0 = window.innerWidth, h0 = window.innerHeight;
  const onR = () => {
    const W = window.innerWidth, H = window.innerHeight;
    if ((H <= 2000) !== rel) { this.go(); return; }
    if (W !== w0 || Math.abs(H - h0) > 150) { w0 = W; h0 = H; raiz.style.setProperty('--h', H + 'px'); }
    if (cb) cb();
  };
  addEventListener('resize', onR); this.stop.push(() => removeEventListener('resize', onR));
}
textos(raiz, anim) {
  const rv = Array.from(raiz.querySelectorAll('.rv'));
  if (!anim || !('IntersectionObserver' in window)) { raiz.classList.remove('anim'); return; }
  raiz.classList.add('anim');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  rv.forEach((n) => io.observe(n));
  this.stop.push(() => { io.disconnect(); raiz.classList.remove('anim'); rv.forEach((n) => n.classList.remove('in')); });
}
// hoja de papel impresa: renglones hechos de palabras, encabezados, tablas, timbre y firma (v: 0 escrito, 1 cartola, 2 certificado, 3 contrato, 4 la que firma el abogado)
papel(T, R, w, h, v) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'), k = w / 384; let sd = 7 + v * 131;
  const az = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  const NE = '#111113', GR = '#6B6A68', GC = '#A5A3A0', LI = '#D9D5CA', PI = '#E6E3DA';
  const m = 40 * k, an = w - 2 * m, lh = Math.max(1.4, 2.5 * k), pa = 8.4 * k;
  x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
  const ln = (x0, y, ancho, col, g) => { x.fillStyle = col; const gg = lh * (g || 1); let p = x0; const f = x0 + ancho; while (p < f - 4 * k) { const pw = Math.min(f - p, (5 + az() * 24) * k); x.fillRect(p, y, pw, gg); p += pw + 3.4 * k; } };
  const der = (xf, y, ancho, col, g) => { x.fillStyle = col; x.fillRect(xf - ancho, y, ancho, lh * (g || 1)); };
  const par = (y, n, sang, x0, ancho) => { x0 = x0 || m; ancho = ancho || an; for (let i = 0; i < n; i++) { const s = i === 0 && sang ? 20 * k : 0; ln(x0 + s, y, i === n - 1 ? ancho * (.2 + az() * .5) : ancho - s, GR); y += pa; } return y + pa * .7; };
  const firma = (sx, sy, s) => { x.strokeStyle = NE; x.lineWidth = Math.max(1.2, 1.8 * k * s); x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(sx, sy);
    x.bezierCurveTo(sx + 14 * k * s, sy - 30 * k * s, sx + 26 * k * s, sy - 26 * k * s, sx + 22 * k * s, sy + 2 * k * s); x.bezierCurveTo(sx + 22 * k * s, sy - 18 * k * s, sx + 52 * k * s, sy - 30 * k * s, sx + 46 * k * s, sy);
    x.bezierCurveTo(sx + 66 * k * s, sy - 14 * k * s, sx + 84 * k * s, sy - 10 * k * s, sx + 104 * k * s, sy - 8 * k * s); x.stroke(); };
  let y = 44 * k;
  if (v === 0 || v === 4) {
    ln(m, y, an * .36, NE); y += pa; ln(m, y, an * .3, GR); y += pa; ln(m, y, an * .26, GR);
    x.strokeStyle = GC; x.lineWidth = Math.max(1, 1.2 * k); x.strokeRect(m + an * .64, 38 * k, an * .36, 30 * k); ln(m + an * .68, 47 * k, an * .26, GR); ln(m + an * .68, 56 * k, an * .16, NE);
    y += pa * 2.8; ln(m + an * .22, y, an * .56, NE, 1.6); y += pa * 2.4;
    const np = v === 4 ? 4 : 5; for (let j = 0; j < np; j++) y = par(y, 3 + Math.floor(az() * 4), true);
    if (v === 4) { const fy = h * .86; firma(w * .56, fy - 10 * k, 1.1); x.fillStyle = GR; x.fillRect(w * .5, fy, w * .36, Math.max(1, k)); ln(w * .55, fy + 8 * k, w * .26, GR); }
  } else if (v === 1) {
    ln(m, y, an * .3, NE, 1.8); ln(m + an * .62, y, an * .38, GR); y += pa * 1.2; ln(m, y, an * .22, GR); ln(m + an * .62, y, an * .3, GR); y += pa; ln(m + an * .62, y, an * .34, GR);
    y += pa * 2.2; x.fillStyle = PI; x.fillRect(m - 6 * k, y - 6 * k, an + 12 * k, 16 * k); x.fillStyle = GR; x.fillRect(m, y, an * .1, lh); x.fillRect(m + an * .2, y, an * .2, lh); der(m + an, y, an * .12, GR); y += pa * 2;
    for (let f = 0; f < 22 && y < h * .88; f++) { x.fillStyle = GR; x.fillRect(m, y, an * .12, lh); ln(m + an * .2, y, an * (.24 + az() * .28), GR); der(m + an, y, an * (.08 + az() * .1), f % 3 ? GR : NE); y += pa * 1.1; x.fillStyle = LI; x.fillRect(m, y - 3 * k, an, Math.max(1, .8 * k)); }
    y += pa * .6; x.fillStyle = NE; x.fillRect(m, y, an, Math.max(1, 1.4 * k)); y += pa; ln(m, y, an * .2, NE); der(m + an, y, an * .18, NE, 1.4);
  } else if (v === 2) {
    ln(m + an * .3, y, an * .4, GR); y += pa * 2.2; ln(m + an * .14, y, an * .72, NE, 1.7); y += pa * 1.4; ln(m + an * .28, y, an * .44, NE, 1.7); y += pa * 2.6;
    for (let j = 0; j < 3; j++) y = par(y, 4 + Math.floor(az() * 3), false, m + an * .04, an * .92);
    const cx = m + an * .24, cy = h * .82, r = 34 * k; x.strokeStyle = GC; x.lineWidth = Math.max(1, 1.3 * k); x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.arc(cx, cy, r * .74, 0, Math.PI * 2); x.stroke();
    for (let a = 0; a < 28; a++) { const t0 = a / 28 * Math.PI * 2; x.beginPath(); x.arc(cx, cy, r * .87, t0, t0 + .14); x.stroke(); }
    x.fillStyle = GC; x.fillRect(cx - r * .4, cy - lh, r * .8, lh * 2);
    firma(w * .54, h * .82, 1); x.fillStyle = GR; x.fillRect(w * .5, h * .85, w * .34, Math.max(1, k)); ln(w * .54, h * .85 + 8 * k, w * .24, GR);
  } else {
    ln(m + an * .26, y, an * .48, NE, 1.6); y += pa * 1.5; ln(m + an * .34, y, an * .32, GR); y += pa * 2.4;
    for (let j = 0; j < 6 && y < h * .74; j++) { x.fillStyle = NE; x.fillRect(m, y, an * .16, lh); ln(m + an * .2, y, an * .8, GR); y += pa; y = par(y, 1 + Math.floor(az() * 3), false); }
    const fy = h * .88; x.fillStyle = GR; x.fillRect(m, fy, an * .38, Math.max(1, k)); x.fillRect(m + an * .62, fy, an * .38, Math.max(1, k)); ln(m + an * .06, fy + 8 * k, an * .26, GR); ln(m + an * .68, fy + 8 * k, an * .26, GR);
  }
  // canto de la hoja: una línea fina define el borde cuando se apilan
  x.strokeStyle = LI; x.lineWidth = Math.max(1, 1.6 * k); x.strokeRect(.5 * k, .5 * k, w - k, h - k);
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); return t;
}
escena(q, raiz, rel, T, R) {
  const cv = this.el.gl, esc = this.el.esc, pausa = this.el.pausa;
  // capas según el equipo: render por software, celular, pocos núcleos o escritorio
  const gl = R.getContext(); let nom = '';
  try { nom = String(gl.getParameter(gl.RENDERER) || ''); if (/webkit|mozilla/i.test(nom)) { const ex = gl.getExtension('WEBGL_debug_renderer_info'); if (ex) nom = String(gl.getParameter(ex.UNMASKED_RENDERER_WEBGL) || ''); } } catch (e) {}
  const lento = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(nom), mov = window.innerWidth < 700, poco = (navigator.hardwareConcurrency || 8) <= 4;
  const N = lento ? 240 : mov ? 420 : poco ? 600 : 900, K = lento || mov ? 13 : poco ? 16 : 19, sm = lento || mov || poco ? 1024 : 2048;
  R.setPixelRatio(Math.min(lento ? 1 : 1.5, window.devicePixelRatio || 1));
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.NoToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
  const lin = (h) => new T.Color(h).convertSRGBToLinear(), PI2 = Math.PI * 2, D2R = Math.PI / 180;
  const S = new T.Scene(); S.background = new T.Color('#111113'); S.fog = new T.Fog(new T.Color('#111113'), 20, 60);
  const cam = new T.PerspectiveCamera(40, 1, .1, 240);
  // luz: foco alto con sombra suave, cielo hueso de relleno y un contraluz piedra; lo más iluminado queda en el color del papel
  const hemi = new T.HemisphereLight(lin('#F3F1EC'), lin('#111113'), .2), key = new T.SpotLight(0xffffff, .82, 0, .7, .8, 1), rim = new T.DirectionalLight(lin('#E6E3DA'), .16);
  key.position.set(9, 26, 13); rim.position.set(-12, 7, -14); S.add(hemi, key, key.target, rim);
  key.castShadow = true; key.shadow.mapSize.set(sm, sm); key.shadow.camera.near = 16; key.shadow.camera.far = 52; key.shadow.bias = -.00025; key.shadow.normalBias = .02; key.shadow.radius = sm > 1024 ? 4 : 2.5;
  // suelo gris piedra oscuro: recibe el foco y las sombras, y se funde con el fondo a lo lejos
  const suelo = new T.Mesh(new T.PlaneGeometry(260, 260), new T.MeshStandardMaterial({ color: lin('#6B6A68').multiplyScalar(.42), roughness: .92, metalness: 0 }));
  suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; S.add(suelo);
  // la A: cara en bermellón de marca exacto (fija, sin luz ni niebla), cantos y bisel con luz real
  const sh = new T.Shape(); [[0, 700], [330, 0], [660, 700], [605, 700], [330, 116.7], [55, 700]].forEach((p, i) => { const X = (p[0] - 330) * .0105, Y = (700 - p[1]) * .0105; if (i) sh.lineTo(X, Y); else sh.moveTo(X, Y); }); sh.closePath();
  const ag = new T.ExtrudeGeometry(sh, { depth: 1.1, bevelEnabled: true, bevelThickness: .05, bevelSize: .045, bevelSegments: 3, curveSegments: 1 }); ag.translate(0, .045, -.55);
  const caraA = new T.MeshBasicMaterial({ color: lin('#FF6A4D'), fog: false, toneMapped: false }), ladoA = new T.MeshStandardMaterial({ color: lin('#E0432B'), roughness: .48, metalness: 0, fog: false });
  const Am = new T.Mesh(ag, [caraA, ladoA]); Am.castShadow = true; Am.receiveShadow = true; S.add(Am);
  // hojas con curvatura: el papel se arquea en el aire y queda casi plano en la pila (también en la sombra)
  const UC = { value: .02 };
  const curva = (m, ins) => { const V = ins ? 'aCurl' : 'uCurl';
    m.onBeforeCompile = (s) => { if (!ins) s.uniforms.uCurl = UC;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\\n' + (ins ? 'attribute float aCurl;' : 'uniform float uCurl;'))
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(vec3(-8.3333 * ' + V + ' * position.x, 0.0, 1.0));')
        .replace('#include <begin_vertex>', 'vec3 transformed = vec3(position); transformed.z += ' + V + ' * (position.x * position.x * 4.1667 - 0.08);');
      // el papel es delgado: deja pasar parte de la luz que le llega por detrás (contraluz)
      s.fragmentShader = s.fragmentShader.replace('( gl_FrontFacing ) ? vLightFront : vLightBack;', '( gl_FrontFacing ) ? vLightFront + 0.34 * vLightBack : vLightBack + 0.34 * vLightFront;'); };
    m.customProgramCacheKey = () => 'h6' + V + m.type; return m; };
  const tw = mov || lento ? 256 : 384, th = Math.round(tw * 1.2917), tex = [0, 1, 2, 3].map((v) => this.papel(T, R, tw, th, v)), texU = this.papel(T, R, tw * 2, th * 2, 4);
  const geo = new T.PlaneGeometry(.48, .62, 8, 1), IM = [], CU = [], mats = [];
  for (let v = 0; v < 4; v++) {
    const n = Math.ceil((N - v) / 4), g = geo.clone(), a = new T.InstancedBufferAttribute(new Float32Array(n), 1); a.setUsage(T.DynamicDrawUsage); g.setAttribute('aCurl', a); CU.push(a);
    const mt = curva(new T.MeshLambertMaterial({ map: tex[v], side: T.DoubleSide }), 1); mats.push(mt);
    const o = new T.InstancedMesh(g, mt, n); o.customDepthMaterial = curva(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), 1);
    o.instanceMatrix.setUsage(T.DynamicDrawUsage); o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; S.add(o); IM.push(o);
  }
  const az = (n) => { const s = Math.sin(n * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); };
  // pilas sueltas repartidas en espiral (ángulo áureo) alrededor de la A; sin filas, sin formación
  const pil = [];
  for (let k = 0; k < K; k++) {
    let a = k * 2.39996 + .6 + (az(k + 3.1) - .5) * .3; const rr = 4.6 + 6.2 * Math.sqrt((k + .5) / K) + (az(k + 7.7) - .5) * .6;
    if (Math.abs(Math.cos(a) * rr) < 2.4 && Math.sin(a) * rr > 1) a += .55;
    pil.push({ x: Math.cos(a) * rr, z: Math.sin(a) * rr, g: az(k + 1.3) * Math.PI });
  }
  const lev = Math.ceil(N / K), H = [];
  for (let i = 0; i < N; i++) {
    const z = (j) => az(i * 17 + j * 1.618), k = i % K, nv = Math.floor(i / K), p = pil[k], ji = .02 + .06 * nv / lev;
    const px = p.x + (z(7) - .5) * ji * 2, pz = p.z + (z(8) - .5) * ji * 2, a = z(1) * PI2, rc = 4.8 + z(2) * 10.5, rr = 4.7 + Math.pow(z(12), .8) * 5.4;
    H.push({ c: [Math.cos(a) * rc, .8 + z(3) * 9.5, Math.sin(a) * rc], cr: [z(4) * 6, z(5) * 6, z(6) * 6], sp: .12 + z(9) * .3, ph: z(10) * PI2, cu: (z(15) - .5) * 1.1,
      ra: z(11) * PI2, rr, ry: .8 + z(13) * 4.8, w: 2.2 / Math.sqrt(rr), pt: 1.0 + z(16) * .42, rl: (z(17) - .5) * .4, s: z(18),
      pa: Math.atan2(pz, px), pr: Math.hypot(px, pz), py: .006 + nv * .0135, pg: p.g + (z(14) - .5) * .4 + (z(19) > .93 ? (z(20) - .5) * 1.2 : 0), nv: nv / Math.max(1, lev - 1) });
  }
  // sombra de contacto bajo cada pila y bajo los pies de la A (oclusión, como en un render trazado)
  const bc = document.createElement('canvas'); bc.width = bc.height = 64; const bx = bc.getContext('2d'), gr = bx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(0,0,0,.5)'); gr.addColorStop(.5, 'rgba(0,0,0,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); bx.fillStyle = gr; bx.fillRect(0, 0, 64, 64);
  const btex = new T.CanvasTexture(bc), bm = new T.MeshBasicMaterial({ map: btex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const blobs = new T.InstancedMesh(new T.PlaneGeometry(1, 1), bm, K + 2); blobs.frustumCulled = false; S.add(blobs);
  // la cámara: [azimut°, elevación°, distancia, altura de la mirada, corrimiento horizontal] por capítulo; gira casi una vuelta completa
  // 0 portada (desorden) · 1 llega a la A, de frente · 2 solución · 3 cómo trabajamos · 4 casos · 5 decide el abogado · 6 contacto
  const KF = [[208, 13, 24, 3.4, .2], [360, 5, 14.6, 3.7, 0], [394, 22, 18, 3.0, -.2], [403, 34, 21, 1.8, .2], [500, 11, 17, 2.6, -.22], [534, 7, 15.5, 3.0, .2], [560, 40, 22, 1.4, .26]];
  const t5 = (KF[5][0] - 9) * D2R, LEER = new T.Vector3(Math.sin(t5) * 4.6, 2.3, Math.cos(t5) * 4.6), QL = new T.Quaternion().setFromEuler(new T.Euler(-.1, KF[5][0] * D2R, 0, 'YXZ'));
  // la hoja que decide: la de arriba de la pila más cercana a donde se lee
  let kf = 0; pil.forEach((p, k) => { if (Math.hypot(p.x - LEER.x, p.z - LEER.z) < Math.hypot(pil[kf].x - LEER.x, pil[kf].z - LEER.z)) kf = k; });
  let UNO = kf + K * (lev - 1); while (UNO >= N) UNO -= K;
  const oneM = curva(new T.MeshLambertMaterial({ map: texU, emissive: 0xffffff, emissiveMap: texU, emissiveIntensity: 0, side: T.DoubleSide }), 0);
  const one = new T.Mesh(geo, oneM); one.customDepthMaterial = curva(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), 0); one.castShadow = true; one.receiveShadow = true; S.add(one);
  const V = new T.Vector3(), Qa = new T.Quaternion(), Qb = new T.Quaternion(), Qc = new T.Quaternion(), E = new T.Euler(), M = new T.Matrix4(), SC = new T.Vector3(), EX = new T.Vector3(1, 0, 0), CL = new T.Vector3(), Qo = new T.Quaternion(), Vo = new T.Vector3();
  const cl = (v) => v < 0 ? 0 : v > 1 ? 1 : v, seg = (p, a, b) => cl((p - a) / (b - a)), ez = (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, lerp = (a, b, u) => a + (b - a) * u;
  // pose de una hoja: desorden → órbita suelta alrededor de la A → espiral que se asienta en su pila
  let cu = 0; const G0 = 2.4;
  const pose = (h, t, k1, k2, gi, alto) => {
    const anw = h.ra + h.w * gi;
    if (k2 <= 0) {
      const cx = h.c[0] + Math.sin(t * h.sp + h.ph) * 1.1, cy = h.c[1] + alto + Math.sin(t * h.sp * 1.3 + h.ph) * .7, cz = h.c[2] + Math.cos(t * h.sp + h.ph) * 1.1;
      V.set(lerp(cx, Math.cos(anw) * h.rr, k1), lerp(cy, h.ry + Math.sin(anw * 2 + h.ph) * .22, k1), lerp(cz, Math.sin(anw) * h.rr, k1));
      E.set(h.cr[0] + t * h.sp * .8, h.cr[1] + t * h.sp * .6, h.cr[2], 'XYZ'); Qa.setFromEuler(E); E.set(-h.pt, Math.PI / 2 - anw, h.rl, 'YXZ'); Qb.setFromEuler(E); Qa.slerp(Qb, k1);
      cu = lerp(h.cu, h.cu * .45, k1);
    } else {
      const an0 = h.ra + h.w * G0; let d = h.pa - an0; d -= Math.floor(d / PI2) * PI2;
      const an = an0 + d * k2 + (anw - an0) * (1 - k2), rad = lerp(h.rr, h.pr, k2);
      V.set(Math.cos(an) * rad, lerp(h.ry + Math.sin(anw * 2 + h.ph) * .22, h.py, k2), Math.sin(an) * rad);
      E.set(-h.pt, Math.PI / 2 - an, h.rl, 'YXZ'); Qa.setFromEuler(E); E.set(-Math.PI / 2, h.pg, 0, 'YXZ'); Qb.setFromEuler(E); Qa.slerp(Qb, k2);
      const fl = 4 * k2 * (1 - k2); if (fl > 0) { Qc.setFromAxisAngle(EX, Math.sin(t * 1.3 + h.ph) * .4 * fl); Qa.multiply(Qc); }
      cu = lerp(h.cu * .45, h.cu > 0 ? .025 : -.025, k2);
    }
  };
  let P = 0, TP = 0, t = 0, raf = 0, ult = 0, vivo = true, perd = false, mx = 0, my = 0, tx = 0, ty = 0, ancho = true, retrato = false, W = 1, Hh = 1, anc = [0, 1, 2, 3, 4, 5, 6];
  // quieta: con «reducir movimiento» o en el canvas de diseño se muestra la historia completa en una sola toma
  const mezcla = q || !rel;
  const camara = (c, tt) => {
    let th, ph, d, ty0, sx, sy = 0, sm = .08;
    if (mezcla) { th = -30 + tt * 3; ph = 16; d = 19.5; ty0 = 3.1; sx = ancho ? .18 : 0; }
    else { const f = Math.min(KF.length - 1.0001, Math.max(0, c)), i = Math.floor(f), u = ez(f - i), a = KF[i], b = KF[i + 1]; th = lerp(a[0], b[0], u); ph = lerp(a[1], b[1], u); d = lerp(a[2], b[2], u); ty0 = lerp(a[3], b[3], u); sx = lerp(a[4], b[4], u); sm = lerp(i ? .03 : .2, .03, i ? u : u * u); }
    th += mx * 2.5; ph -= my * 1.5;
    // en celular la A sube sobre la tarjeta de portada y después queda al centro: cada capítulo se ve antes de que pase su tarjeta
    if (retrato) { d *= Math.max(1, .78 / cam.aspect); sx = 0; sy = sm; } else if (rel) sy = -43 / Hh;
    const rt = th * D2R, rp = ph * D2R;
    cam.position.set(Math.sin(rt) * Math.cos(rp) * d, ty0 + Math.sin(rp) * d, Math.cos(rt) * Math.cos(rp) * d); CL.set(0, ty0, 0); cam.lookAt(CL);
    cam.setViewOffset(W, Hh, -sx * W, sy * Hh, W, Hh);
    S.fog.near = d * .9 + 4; S.fog.far = d * 2.4 + 16;
  };
  const dibuja = () => {
    const tt = q ? 0 : t, c = P; camara(c, tt);
    const k1r = seg(c, .55, 1.9), gi = mezcla ? tt * .07 : c * 1.1 + tt * .06, k2r = seg(c, 2, 3.55), kd = mezcla ? 0 : seg(c, 4.3, 4.95) * (1 - seg(c, 5.35, 5.95));
    const cp = cam.position;
    for (let i = 0; i < N; i++) {
      const h = H[i]; let k1, k2;
      if (mezcla) { k1 = h.nv > .84 ? 0 : 1; k2 = h.nv < .55 ? 1 : 0; } else { k1 = ez(cl(k1r * 1.5 - h.s * .5)); k2 = ez(cl(k2r * 1.6 - h.nv * .6)); }
      pose(h, tt, k1, k2, gi, mezcla ? 2.4 * (1 - k1) : 0);
      // ninguna hoja tapa el lente: las que pasan muy cerca de la cámara se achican
      const dx = V.x - cp.x, dy = V.y - cp.y, dz = V.z - cp.z, dd = dx * dx + dy * dy + dz * dz; let s = dd < 30 ? cl((dd - 6) / 24) : 1;
      if (i === UNO) { Vo.copy(V); Qo.copy(Qa); UC.value = cu; s = 0; }
      SC.set(s, s, s); M.compose(V, Qa, SC); const v = i % 4, j = (i / 4) | 0; IM[v].setMatrixAt(j, M); CU[v].array[j] = cu;
    }
    IM.forEach((o, v) => { o.instanceMatrix.needsUpdate = true; CU[v].needsUpdate = true; });
    // al final, una hoja sube frente a la A y queda nítida, como las tarjetas; el resto baja un poco la voz
    one.position.copy(Vo); one.quaternion.copy(Qo);
    if (kd > 0) { Qb.copy(QL); if (!q) { Qc.setFromAxisAngle(EX, Math.sin(t * .5) * .03); Qb.multiply(Qc); } one.position.lerp(LEER, ez(kd)); one.quaternion.slerp(Qb, ez(kd)); UC.value = lerp(UC.value, .05, kd); }
    one.scale.setScalar(1 + 2.1 * ez(kd)); oneM.emissiveIntensity = kd; oneM.color.setScalar(1 - kd); mats.forEach((m) => m.color.setScalar(1 - .32 * kd));
    // sombras de contacto: crecen a medida que la pila se forma
    const sb = mezcla ? 1 : ez(cl(k2r * 1.6));
    for (let k = 0; k < K; k++) { const p = pil[k], b = (.2 + .8 * sb) * 1.35; E.set(-Math.PI / 2, 0, p.g, 'XYZ'); Qa.setFromEuler(E); V.set(p.x, .004, p.z); SC.set(b, b, 1); M.compose(V, Qa, SC); blobs.setMatrixAt(k, M); }
    for (let k = 0; k < 2; k++) { E.set(-Math.PI / 2, 0, 0, 'XYZ'); Qa.setFromEuler(E); V.set(k ? 3.18 : -3.18, .004, 0); SC.set(1.5, 2.1, 1); M.compose(V, Qa, SC); blobs.setMatrixAt(K + k, M); }
    blobs.instanceMatrix.needsUpdate = true;
    R.render(S, cam);
  };
  // capítulo según el scroll: cada tarjeta marca un punto de la órbita (en escritorio, con la tarjeta centrada; en celular, cuando la tarjeta asoma)
  const anclas = () => {
    if (!rel) return;
    const h0 = window.innerHeight, y0 = window.scrollY, ls = [pausa].concat(Array.from(raiz.querySelectorAll('.cap .t'))), tope = Math.max(0, document.documentElement.scrollHeight - h0);
    anc = [0];
    ls.forEach((n, j) => { const b = n.getBoundingClientRect(), top = b.top + y0, h = b.height; let a;
      if (j === 0) a = top + h / 2 - h0 / 2; else if (ancho) a = top + h / 2 - (h0 + 80) / 2; else a = top - h0 + 150;
      anc.push(Math.max(anc[anc.length - 1] + 1, Math.min(tope, a))); });
  };
  const cDe = (y) => { if (y <= anc[0]) return 0; for (let j = 1; j < anc.length; j++) if (y < anc[j]) return j - 1 + (y - anc[j - 1]) / (anc[j] - anc[j - 1]); return anc.length - 1; };
  const prog = () => { TP = mezcla ? 0 : cDe(window.scrollY); };
  const med = () => {
    W = Math.max(1, esc.clientWidth || window.innerWidth); Hh = Math.max(1, esc.clientHeight || window.innerHeight);
    R.setSize(W, Hh, false); cam.aspect = W / Hh; retrato = cam.aspect < 1; ancho = window.innerWidth >= 860; cam.fov = retrato ? 40 + (1 - cam.aspect) * 16 : 40;
  };
  const paso = (now) => { raf = 0; const dt = ult ? Math.min(.1, (now - ult) / 1000) : .016; ult = now; t += dt; P += (TP - P) * (1 - Math.exp(-dt * 3.2)); mx += (tx - mx) * Math.min(1, dt * 3); my += (ty - my) * Math.min(1, dt * 3); dibuja(); if (vivo && !perd) raf = requestAnimationFrame(paso); };
  const una = () => { if (!raf && !perd) raf = requestAnimationFrame(() => { raf = 0; dibuja(); }); };
  const arranque = () => { if (q) una(); else if (!raf && vivo && !perd) { ult = 0; raf = requestAnimationFrame(paso); } };
  const onS = () => prog();
  const onP = (e) => { if (!ancho) { tx = ty = 0; return; } tx = e.clientX / window.innerWidth * 2 - 1; ty = e.clientY / window.innerHeight * 2 - 1; };
  // si el navegador pierde el contexto WebGL, se pausa y se retoma sobre el mismo lienzo
  const perdido = (e) => { e.preventDefault(); perd = true; cancelAnimationFrame(raf); raf = 0; };
  const vuelto = () => { perd = false; med(); arranque(); };
  this.vigila(raiz, rel, () => { med(); anclas(); prog(); if (q) una(); });
  if (rel && !q) { addEventListener('scroll', onS, { passive: true }); addEventListener('pointermove', onP, { passive: true }); }
  cv.addEventListener('webglcontextlost', perdido); cv.addEventListener('webglcontextrestored', vuelto);
  // pausa cuando el escenario no está en pantalla
  const io = new IntersectionObserver((es) => { vivo = es[es.length - 1].isIntersecting; if (vivo) arranque(); else { cancelAnimationFrame(raf); raf = 0; } });
  io.observe(rel ? raiz : esc);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (this.R === R) { anclas(); prog(); } });
  med(); anclas(); prog(); P = TP; dibuja(); arranque();
  this.stop.push(() => {
    cancelAnimationFrame(raf); raf = 0; vivo = false; io.disconnect();
    removeEventListener('scroll', onS); removeEventListener('pointermove', onP); cv.removeEventListener('webglcontextlost', perdido); cv.removeEventListener('webglcontextrestored', vuelto);
    S.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); geo.dispose();
    mats.concat([oneM, caraA, ladoA, suelo.material, bm], IM.map((o) => o.customDepthMaterial), [one.customDepthMaterial]).forEach((m) => m.dispose());
    tex.concat([texU, btex]).forEach((x) => x.dispose()); R.renderLists.dispose();
  });
}
}`;

export default {css,html,js,three:true};
