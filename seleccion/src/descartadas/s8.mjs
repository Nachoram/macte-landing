// 8 · Órbita: el trabajo del equipo flota desordenado y se asienta en órbitas sueltas alrededor de la A (idea de Ciudad, i2, sin filas ni formaciones)
// + la dirección de la luz de Primera luz (d6) para ordena, automatiza y crece, con planos de color plano.
import {C,logo,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapasLead,navS,etapasS,casosS,confS,botones,pieS,kitS} from './comun.mjs';
import {cab} from '../../propuestas/src/motor.mjs';
import {util} from '../../propuestas/src/comun.mjs';

const css=kitS+`.r{background:#F3F1EC;color:#111113}canvas{display:block;width:100%;height:100%}
.kk{font-size:14px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#6B6A68}
.hg{display:grid;grid-template-columns:5fr 7fr;align-items:center;gap:24px;padding:8px 40px 80px}.ht h1{margin-top:18px;font-size:clamp(48px,6.2vw,108px);line-height:.97;letter-spacing:-.058em}.ht h1 span{display:block}.ht>p:not(.kk){margin-top:28px;font-size:20px;line-height:1.5;max-width:24em}.ht .btn{margin-top:34px}.hg .cv{height:580px}
.ps{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin:0 40px;padding:96px 0 116px;border-top:1px solid #D9D5CA}.ps h2{font-weight:300;font-size:clamp(32px,3.4vw,54px);line-height:1.06;letter-spacing:-.035em}.ps .pb h2{color:#6B6A68}.ps p{margin-top:18px;max-width:27em}
.co{padding:0 40px 120px}.co>h2,.ca h2{font-weight:300;font-size:clamp(38px,4.6vw,76px);line-height:1.04;letter-spacing:-.045em;max-width:13em}.co .eta{margin-top:64px}.eta svg{width:100%;height:auto;margin-bottom:28px}
.ca{padding:0 40px 120px}.ca .cab{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;border-top:1px solid #D9D5CA;padding-top:72px}.ca .cab p{max-width:22em;color:#6B6A68}.ca .cs{margin-top:56px}.cs svg{width:100%;max-width:320px;height:auto;margin-bottom:22px}
.de{background:#E6E3DA;padding:110px 40px}.de .dt{display:grid;grid-template-columns:7fr 5fr;gap:40px;align-items:end}.de h2{font-weight:300;font-size:clamp(38px,4.6vw,76px);line-height:1.02;letter-spacing:-.045em}.de .dt p{font-size:20px;line-height:1.5}.de .conf{margin-top:72px}
.ct{padding:130px 40px 140px}.ct h2{font-weight:300;font-size:clamp(46px,7vw,128px);line-height:.95;letter-spacing:-.06em;max-width:11em}.ct p{margin-top:28px;font-size:20px;line-height:1.5;max-width:28em}.ct .bts{margin-top:36px}
.pie{background:#111113;color:#F3F1EC}.pie .ds,.pie .cp{color:#A5A3A0;opacity:1}
@media(max-width:860px){.hg{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:0 20px 72px}.hg .cv{order:-1;height:360px;margin:0 -20px}.ht h1{margin-top:14px;font-size:46px}.ht>p:not(.kk){margin-top:20px;font-size:17px}.ht .btn{margin-top:26px}
.ps{grid-template-columns:1fr;gap:48px;margin:0 20px;padding:72px 0 84px}.ps h2{font-size:32px}
.co{padding:0 20px 84px}.co>h2,.ca h2{font-size:38px}.co .eta{margin-top:44px}.ca{padding:0 20px 84px}.ca .cab{display:block;padding-top:56px}.ca .cab p{margin-top:16px}.ca .cs{margin-top:40px}
.de{padding:84px 20px}.de .dt{display:block}.de h2{font-size:38px}.de .dt p{margin-top:18px;font-size:18px}.de .conf{margin-top:48px}
.ct{padding:90px 20px 100px}.ct h2{font-size:50px}.ct p{font-size:17px}.ct .bts{margin-top:28px}}`;

// ---- tres salas con la luz desde la izquierda, el centro y la derecha (Primera luz), solo con planos de color plano ----
const NE='#111113',GR='#6B6A68',GC='#A5A3A0',LI='#D9D5CA',PA='#FBFAF7';
const pared=(d,h)=>{const yt=70*d,yb=280-90*d;return [120*d,yt+(yb-yt)*h]};           // pared izquierda: d hondo (0 frente, 1 fondo), h alto
const paredD=(d,h)=>{const [x,y]=pared(d,h);return [400-x,y]};
const techo=(u,d)=>[(1-d)*400*u+d*(120+160*u),70*d];                                      // u de izquierda a derecha
const suelo=(u,d)=>[(1-d)*400*u+d*(120+160*u),280-90*d];
const pol=(p,c)=>`<polygon points="${p.map(([a,b])=>a.toFixed(1)+','+b.toFixed(1)).join(' ')}" fill="${c}"></polygon>`;
const envol=pts=>{const p=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
 for(const q of p){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}
 for(const q of p.reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}
 return lo.slice(0,-1).concat(up.slice(0,-1))};
const SALAS=[
 // Ordena: entra por la izquierda, mancha chica
 {iz:GR,de:LI,abre:[pared(.36,.16),pared(.7,.16),pared(.7,.6),pared(.36,.6)],man:[suelo(.27,.7),suelo(.44,.7),suelo(.6,.32),suelo(.38,.32)]},
 // Automatiza: entra por el centro, desde arriba
 {iz:GR,de:GR,abre:[techo(.4,.32),techo(.6,.32),techo(.6,.68),techo(.4,.68)],man:[suelo(.37,.72),suelo(.63,.72),suelo(.65,.28),suelo(.35,.28)]},
 // Crece: entra por la derecha, la luz alcanza más suelo
 {iz:LI,de:GR,abre:[paredD(.3,.1),paredD(.72,.1),paredD(.72,.66),paredD(.3,.66)],man:[suelo(.46,.74),suelo(.74,.74),suelo(.64,.14),suelo(.2,.14)]}];
const sala=({iz,de,abre,man})=>`<svg viewBox="0 0 400 280" aria-hidden="true">${pol([[0,0],[400,0],[280,70],[120,70]],NE)}${pol([[0,280],[120,190],[280,190],[400,280]],NE)}${pol([[120,70],[280,70],[280,190],[120,190]],GC)}${pol([[0,0],[120,70],[120,190],[0,280]],iz)}${pol([[400,0],[280,70],[280,190],[400,280]],de)}${pol(envol(abre.concat(man)),LI)}${pol(man,PA)}${pol(abre,PA)}</svg>`;

// ---- casos: dibujos chicos y quietos ----
const hoja=(x,y,w,h,borde,lineas,extra='')=>{let l='';for(let i=0;i<lineas;i++){const yy=y+h*(.24+i*.18),ww=w*(i===lineas-1?.36:.6);l+=`M${(x+w*.2).toFixed(1)} ${yy.toFixed(1)}H${(x+w*.2+ww).toFixed(1)}`}return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FBFAF7" stroke="${borde}" stroke-width="1.4"${extra}></rect>${l?`<path d="${l}" stroke="${borde}" stroke-width="1.2"></path>`:''}`};
// estudios de títulos: la cadena de títulos, con uno que falta
const titulos=`<svg viewBox="0 0 320 110" aria-hidden="true"><path d="M22 55H298" stroke="#A5A3A0" stroke-width="1.5"></path>${[40,100,160,220,280].map((cx,i)=>i===2?`<rect x="${cx-18}" y="31" width="36" height="48" fill="#F3F1EC" stroke="#6B6A68" stroke-width="1.4" stroke-dasharray="4 4"></rect>`:hoja(cx-18,31,36,48,'#111113',3)).join('')}</svg>`;
// litigación masiva: muchas causas casi iguales, la de adelante preparada
const fraude=`<svg viewBox="0 0 320 110" aria-hidden="true">${Array.from({length:9},(_,j)=>hoja(24+j*24,22+(j%3)*3,42,58,j<8?'#A5A3A0':'#111113',j<8?0:4)).join('')}</svg>`;

const lg=logo(C.negro,C.b);
const html=`<div class="r" id="inicio">
<section class="hero">${navS(lg)}
<div class="hg"><div class="ht"><p class="kk">${kicker}</p><h1><span>Cada papel,</span> <span>en su lugar.</span></h1><p>${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div>
<div class="cv"><canvas ref="{{ orbita }}" role="img" aria-label="Hojas, correos y líneas de texto flotan desordenados y de a poco se asientan en órbitas suaves alrededor de la A de Macte"></canvas></div></div></section>
<section class="ps"><div class="pb"><h2>${problema.t}</h2><p>${problema.p}</p></div><div><h2>${solucion.t}</h2><p>${solucion.p}</p></div></section>
<section class="co" id="como-trabajamos"><h2>${etapasLead}</h2>${etapasS(i=>sala(SALAS[i]))}</section>
<section class="ca" id="casos"><div class="cab"><h2>${casos.t}</h2><p>${casos.p}</p></div>${casosS(i=>[titulos,fraude][i])}</section>
<section class="de"><div class="dt"><h2>${decide.t}</h2><p>${decide.p}</p></div>${confS()}</section>
<section class="ct" id="contacto"><h2>${contacto.t}</h2><p>${contacto.p}</p>${botones()}</section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
${cab(['orbita'],'this.orbita(q);')}
${util}
// una pieza del trabajo: hoja, correo o líneas de texto, en negro o gris
pieza(x, p, X, Y, r, k) {
  x.save(); x.translate(X, Y); x.rotate(r); x.scale(k, k); const tinta = p.g > .64 ? '#6B6A68' : '#111113'; x.strokeStyle = tinta; x.fillStyle = '#FBFAF7'; x.lineWidth = 1.2;
  if (p.k === 0) { const w = 22 + p.f * 12, h = w * 1.32; x.fillRect(-w / 2, -h / 2, w, h); x.strokeRect(-w / 2, -h / 2, w, h); x.lineWidth = 1; x.beginPath(); for (let l = 0; l < 4; l++) { const y = -h / 2 + h * (.24 + l * .17); x.moveTo(-w * .3, y); x.lineTo(-w * .3 + w * (l === 3 ? .34 : .6), y); } x.stroke(); }
  else if (p.k === 1) { const w = 30 + p.f * 10, h = w * .66; x.fillRect(-w / 2, -h / 2, w, h); x.strokeRect(-w / 2, -h / 2, w, h); x.beginPath(); x.moveTo(-w / 2, -h / 2); x.lineTo(0, h * .1); x.lineTo(w / 2, -h / 2); x.stroke(); }
  else { const w = 26 + p.f * 16; x.lineWidth = 1.8; x.beginPath(); [1, .8, .52].forEach((f, l) => { const y = (l - 1) * 7; x.moveTo(-w / 2, y); x.lineTo(-w / 2 + w * f, y); }); x.stroke(); }
  x.restore();
}
// órbitas elípticas sueltas: cada una con su tamaño, inclinación y velocidad; cada pieza con su fase y un leve desvío propio. Nunca filas ni formaciones
orbita(quieto) {
  const c = this.el.orbita, m = quieto ? { x: -9999, y: -9999 } : this.puntero(c), N = 40, INC = [-.14, .1, -.05, .16, -.09];
  const P = Array.from({ length: N }, (_, i) => ({ k: i % 3, a: this.az(i, 1), b: this.az(i, 2), c: this.az(i, 3), d: this.az(i, 4), e: this.az(i, 5), f: this.az(i, 6), g: this.az(i, 7), h: this.az(i, 8), ox: 0, oy: 0 }));
  this.lienzo(c, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); if (!W || !H) return;
    const mov = W < 620, n = mov ? 28 : N, cx = W / 2, cy = H / 2, hA = Math.min(H * .3, W * .25), R0 = hA * 1.05, R1 = Math.max(R0 * 1.25, Math.min(W * .45, H * .62)), bM = H * .4 - 24, T = t < 0 ? 26 : t, esc = mov ? .8 : 1, atras = [], frente = [], S = mov ? 4 : 5, O = [];
    for (let j = 0; j < S; j++) { const a = R0 + (R1 - R0) * (j + .5) / S; O.push({ a, b: Math.min(bM, a * (.5 + this.az(j, 11) * .14)), fi: INC[j], w: .12 * Math.pow(R0 / a, .9) * (.85 + this.az(j, 12) * .3) }); }
    for (let i = 0; i < n; i++) {
      const p = P[i], o = O[i % S], a = o.a + (p.a - .5) * (R1 - R0) / S * .55, b = o.b * a / o.a, fi = o.fi + (p.c - .5) * .08, w = o.w * (.9 + p.d * .2), th = p.e * 6.283 + T * w;
      const ex = a * Math.cos(th), ey = b * Math.sin(th), oX = cx + ex * Math.cos(fi) - ey * Math.sin(fi), oY = cy + ex * Math.sin(fi) + ey * Math.cos(fi), oR = (p.h - .5) * .5 + .08 * Math.sin(th + p.f * 6);
      // al comienzo flotan sueltas por todo el lienzo
      const dX = W * (.06 + .88 * p.f) + 22 * Math.sin(T * (.2 + p.a * .2) + p.b * 9), dY = H * (.08 + .84 * p.g) + 18 * Math.cos(T * (.16 + p.c * .2) + p.d * 9), dR = (p.c - .5) * 2.6 + T * (p.d - .5) * .25;
      const u = t < 0 ? 1 : this.sm((T - .9 - p.e * 2.6) / 4);
      let X = dX + (oX - dX) * u, Y = dY + (oY - dY) * u, r = dR + (oR - dR) * u;
      // el puntero las aparta un poco, sin sacarlas de su órbita
      const vx = X - m.x, vy = Y - m.y, d = Math.hypot(vx, vy), f = d < 120 ? Math.pow(1 - d / 120, 2) * 26 : 0;
      p.ox += ((f ? vx / d * f : 0) - p.ox) * .1; p.oy += ((f ? vy / d * f : 0) - p.oy) * .1; X += p.ox; Y += p.oy; r += p.ox * .006;
      const z = Math.sin(th) * u; (z < 0 ? atras : frente).push([p, X, Y, r, esc * (1 + .12 * z), z]);
    }
    // las órbitas se dibujan apenas, a medida que las piezas se asientan: la mitad de atrás pasa detrás de la A
    const gu = t < 0 ? 1 : this.sm((T - 3) / 4), aro = (a, b) => { x.globalAlpha = gu; x.strokeStyle = '#D9D5CA'; x.lineWidth = 1; for (const o of O) { x.beginPath(); x.ellipse(cx, cy, o.a, o.b, o.fi, a, b); x.stroke(); } x.globalAlpha = 1; };
    atras.sort((A, B) => A[5] - B[5]); frente.sort((A, B) => A[5] - B[5]);
    if (gu > 0) aro(Math.PI, Math.PI * 2);
    for (const q of atras) this.pieza(x, q[0], q[1], q[2], q[3], q[4]);
    const s = hA / 700; x.fillStyle = '#E0432B'; x.beginPath(); [[0, 700], [330, 0], [660, 700], [605, 700], [330, 116.7], [55, 700]].forEach((q, i) => { const X = cx + (q[0] - 330) * s, Y = cy - hA * .52 + q[1] * s; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.fill();
    if (gu > 0) aro(0, Math.PI);
    for (const q of frente) this.pieza(x, q[0], q[1], q[2], q[3], q[4]);
  }, quieto);
}
}`;
export default {css,html,js};
