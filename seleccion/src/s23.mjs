// 6 · Renglón. Familia Trazo. La página entera es una hoja de renglones y el texto se abre paso entre ellos.
// Los renglones se separan para dejar entrar cada frase y se juntan después: leer es ir abriendo espacio.
// Papeles: los renglones se tuercen, cada uno por su lado. Solución: quedan parejos. Automatiza: una misma onda se repite en todos.
// Cierre: los renglones se levantan como una carpa y debajo aparece la A. El puntero los separa apenas, como un dedo sobre el papel.
import {C,logo,A,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cssB,cssF,fondo,cab2,util,motor,extra} from './trazo-base.mjs';

const K=['h','p','s','c','e0','e1','e2','ch','cs','d','cf','co'];
const css=cssB()+cssF+`
.ab{width:fit-content;max-width:100%}.gx{font-size:clamp(48px,6.6vw,100px)!important;line-height:.98!important;letter-spacing:-.045em!important}
.nav{background:none}.hr{padding:148px 0 0}.hr h1{font-size:clamp(76px,17vw,262px);line-height:.86;padding-top:.06em;letter-spacing:-.062em;margin-left:-.05em;white-space:nowrap}
.hd{display:flex;justify-content:space-between;align-items:flex-end;gap:48px;margin-top:56px}.hd .ld{font-size:20px;line-height:1.5;max-width:25em}
.pb{padding:408px 0 0}.pb .ab{margin-left:auto}.pb .bj,.so .bj{margin-top:32px}
.so{padding:416px 0 0}
.cm{padding:344px 0 0}.cm .hh{margin-left:auto}.et{margin-top:232px}.et li+li{margin-top:224px}.et .ab{display:grid;grid-template-columns:auto 21em;gap:0 56px;align-items:end}.et li:nth-child(2) .ab{margin-left:auto}
.et .v{font-weight:300;font-size:clamp(80px,10.4vw,164px);line-height:.92;letter-spacing:-.058em;margin-left:-.04em}.et li:nth-child(3) .v{font-size:clamp(100px,15vw,232px)}.et h3{font-size:19px;font-weight:600}.et p:not(.v){margin-top:4px;font-size:17px;line-height:1.5;color:#6B6A68}
.ca{padding:320px 0 0}.ca .bj{margin-top:20px}.dos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 96px;margin-top:200px}.dos h3{font-weight:300;font-size:clamp(30px,3.1vw,46px);line-height:1.06;letter-spacing:-.032em;margin-top:18px}.dos li>p:last-child{margin-top:20px;max-width:25em}
.dc{padding:336px 0 0}.dc .ab{margin-left:auto}.dc .bj{margin-top:32px}.cf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:216px}.cf b{display:block;font-weight:600;font-size:19px}.cf span{display:block;margin-top:4px;font-size:16px;color:#6B6A68;max-width:20em}
.co{padding:424px 0 184px;position:relative}.co h2{font-size:clamp(52px,6.9vw,104px)!important;line-height:.96!important;letter-spacing:-.05em!important;max-width:6.6em}.co .bj{margin-top:32px;font-size:20px;max-width:23em}.co .bts{margin-top:36px}
.aa{position:absolute;right:0;bottom:0;width:252px;aspect-ratio:660/700;margin-right:clamp(0px,4vw,72px)}.aa svg{width:100%;height:100%}.co .ct{position:relative}
@media(max-width:860px){.tz h2 br{display:none}
.gx{font-size:46px!important}.hr{padding:104px 0 0}.hr h1{font-size:25.5vw;white-space:normal;line-height:.88}.hd{display:block;margin-top:36px}.hd .ld{font-size:18px}.hd .btn{margin-top:28px}
.pb{padding-top:248px}.so{padding-top:248px}.pb .bj,.so .bj{margin-top:24px}.cm{padding-top:216px}.et{margin-top:152px}.et li+li{margin-top:144px}.et .ab{display:block}.et .v{font-size:16.6vw}.et li:nth-child(3) .v{font-size:26vw}.et h3{margin-top:20px}
.ca{padding-top:216px}.dos{display:block;margin-top:128px}.dos li+li{margin-top:56px}.dos h3{font-size:30px;margin-top:12px}.dos li>p:last-child{margin-top:12px}
.dc{padding-top:216px}.cf{display:block;margin-top:144px}.cf li+li{margin-top:24px}
.co{padding:232px 0 96px}.co h2{font-size:54px!important}.co .bj{font-size:18px}.aa{position:relative;width:186px;margin:248px auto 0}}`;

const html=`<div class="r tz" id="inicio" ref="{{ raiz }}">
${fondo(9)}
${navS(logo(C.negro,C.b))}
<section class="hr"><div class="ct"><div ref="{{ h }}"><h1>Entre líneas.</h1><div class="hd"><p class="ld">${lead}</p><a class="btn" href="#contacto">Conversemos ${flecha}</a></div></div></div></section>
<section class="pb"><div class="ct"><div class="ab" ref="{{ p }}"><h2 class="gx">Cada semana llegan <br>cientos de papeles.</h2><p class="bj">${problema.p}</p></div></div></section>
<section class="so"><div class="ct"><div class="ab" ref="{{ s }}"><h2 class="gx">Construimos el sistema <br>que los ordena.</h2><p class="bj">${solucion.p}</p></div></div></section>
<section class="cm" id="como-trabajamos"><div class="ct"><div class="ab hh" ref="{{ c }}"><h2>Partimos de cómo <br>ya trabaja tu equipo.</h2></div><ol class="et">${etapas.map((e,i)=>`<li><div class="ab" ref="{{ e${i} }}"><p class="v">${e.v}</p><div><h3>${e.s}</h3><p>${e.t}</p></div></div></li>`).join('')}</ol></div></section>
<section class="ca" id="casos"><div class="ct"><div class="ab" ref="{{ ch }}"><h2 class="gx">Ya lo hicimos <br>para dos equipos.</h2><p class="bj gs">${casos.p}</p></div><ul class="dos" ref="{{ cs }}">${casos.l.map((c,i)=>`<li id="${c.id}"><p class="kz">Caso 0${i+1}${c.k?' · '+c.k:''}</p><h3>${c.t}</h3><p>${c.p}</p></li>`).join('')}</ul></div></section>
<section class="dc"><div class="ct"><div class="ab" ref="{{ d }}"><h2 class="gx">Al final, <br>decide el abogado.</h2><p class="bj">${decide.p}</p></div><ul class="cf" ref="{{ cf }}">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div></section>
<section class="co" id="contacto"><div class="ct"><div class="ab" ref="{{ co }}"><h2>${contacto.t}</h2><p class="bj">${contacto.p}</p>${botones()}</div><div class="aa" ref="{{ aa }}">${A(C.b)}</div></div></section>
${pieS(logo(C.negro,C.b)).replace('class="pie"','class="pie" ref="{{ pie }}"')}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['raiz','fo','aa','pie',...K],'this.renglones(q);')}
${util}
${motor}
${extra}
renglones(q) {
  const E = this.el, K = ${JSON.stringify(K)}; let B = [], T = null, S = 14, Z = {}; this.seguir(q);
  const ap = K.map(() => this.quieto ? 1 : 0), m = this.raton(); let ta = this.quieto ? 1 : 0;
  this.medir = () => {
    const W = E.raiz.clientWidth, mov = W <= 860; S = mov ? 11 : 13;
    B = K.concat('pie').map((k, i) => { const b = this.caja(E[k]); return { i, cx: b.x + b.w / 2, hx: b.w / 2 + (mov ? 30 : 34), y0: b.y - (mov ? 22 : 30), y1: b.y + b.h + (mov ? 22 : 30), F: mov ? 210 : 330, k }; });
    B[B.length - 1].hx = W; B[B.length - 1].y1 += 400;
    B.forEach((b, i) => { const a = B[i - 1], c = B[i + 1]; b.cy = (b.y0 + b.y1) / 2; b.hy = (b.y1 - b.y0) / 2; b.ma = Math.min(170, a ? (b.y0 - a.y1) / 2 : 170); b.mb = Math.min(170, c ? (c.y0 - b.y1) / 2 : 170); });
    const a = this.caja(E.aa); T = { cx: a.x + a.w / 2, w: a.w / 2 * 1.06 + 9, h: a.h * 1.06 + 9, y: a.y + a.h + 1, M: mov ? 130 : 190 };
    const p = B[1], s = B[2], e1 = B[5]; Z = { d0: p.y0 - (mov ? 210 : 330), d1: p.y0, d2: p.y1, d3: s.y0 - (mov ? 90 : 130), o0: e1.y0 - 104, o1: e1.y1 + 104 };
    this.tejer();
  };
  const dib = (x, W, y0, y1, t) => {
    const mas = m.paso(), mov = W <= 860, X = mov ? 7 : 10, b = B.filter((o) => o.y1 + 260 > y0 && o.y0 - 260 < y1), fin = B[B.length - 1].y0; let vive = false;
    const dentro = B.some((o) => Math.abs(m.x - o.cx) < o.hx + 60 && m.y > o.y0 - 60 && m.y < o.y1 + 60), ma = dentro ? 0 : m.a;
    x.lineWidth = 1; x.strokeStyle = 'rgba(17,17,19,.52)'; x.beginPath();
    for (let j = Math.floor((y0 - 700) / S); j <= Math.ceil((y1 + 700) / S); j++) {
      const Y = j * S; if (Y < 104 || Y > fin + 260) continue;
      const rd = Y > Z.d0 && Y < Z.d3 ? this.sm((Y - Z.d0) / (Z.d1 - Z.d0)) * (1 - this.sm((Y - Z.d2) / (Z.d3 - Z.d2))) : 0, on = Y > Z.o0 && Y < Z.o1 ? this.sm((Y - Z.o0) / 60) * this.sm((Z.o1 - Y) / 60) : 0; if (rd || on) vive = true;
      // solo cuentan los textos cercanos a esta línea; si no hay ninguno y está en calma, es una recta
      const bj = b.filter((o) => (Y < o.cy ? o.cy - Y - o.ma : Y - o.cy - o.mb) < o.hy + 46), tj = T && ta && Y < T.y && T.y - Y < T.h + T.M + 46;
      if (!bj.length && !rd && !on && !tj && ma <= .01) { if (Y > y0 - 4 && Y < y1 + 4) { x.moveTo(-X, Y); x.lineTo(W + X, Y); } continue; }
      const pts = []; let mn = 1e9, mx = -1e9;
      for (let i = -1; i * X <= W + X; i++) {
        const px = i * X; let y = Y;
        if (rd) y += rd * (24 * this.ru(px / 170 + j * .21, j * .34 + t * .07) + 17 * this.ru(px / 58 + 9, j * 1.7 + t * .05));
        if (on) y += on * 6.5 * Math.sin(px / (mov ? 9 : 14) - t * .9);
        for (const o of bj) {
          const p = ap[o.i] === undefined ? 1 : ap[o.i]; if (!p) continue; const c = Math.max(0, 1 - Math.max(0, Math.abs(px - o.cx) - o.hx) / o.F); if (!c) continue;
          const H = o.hy * this.sm(c) * p, up = Y < o.cy, R = o.hy + (up ? o.ma : o.mb), d = up ? o.cy - y : y - o.cy; if (d >= R || H < .3) continue;
          const u = Math.max(0, d) / R, n = H + (R - H) * Math.pow(u, R / (R - H)); y = up ? o.cy - n : o.cy + n;
        }
        if (tj) { const H = T.h * Math.max(0, 1 - Math.abs(px - T.cx) / T.w) * ta, R = T.h + T.M, d = T.y - y; if (H > .3 && d < R) y = T.y - (H + (R - H) * Math.pow(Math.max(0, d) / R, R / (R - H))); }
        if (ma > .01) { const dx = px - m.x, d = y - m.y; if (Math.abs(dx) < 300 && Math.abs(d) < 200) y += 26 * ma * Math.exp(-dx * dx / 13000) * (d / 42) * Math.exp(.5 - d * d / 3528); }
        pts.push(px, y); if (y < mn) mn = y; if (y > mx) mx = y;
      }
      if (mx < y0 - 4 || mn > y1 + 4) continue; x.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]);
    }
    x.stroke(); return mas || vive;
  };
  this.mosaico(E.fo, dib); this.medir();
  K.forEach((k, i) => this.figura(E[k], (p) => { ap[i] = this.ez(p); E[k].style.opacity = this.sm((p - .3) / .55).toFixed(3); this.toca(); }, i ? { a: .96, b: .66, h: .25, k: .09 } : { intro: 2200, espera: 200 }));
  this.figura(E.aa, (p) => { ta = this.ez(p); E.aa.style.transform = 'scaleY(' + Math.max(.001, ta).toFixed(4) + ')'; this.toca(); }, { a: .98, b: .72, h: .9, k: .08 }); E.aa.style.transformOrigin = '50% 100%';
  this.pide();
}
}`;
export default {css,html,js};
