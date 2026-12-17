import {C,logo,flecha,CTA,lead,etapas,etapasLead,cobro,c1,c2,faqHtml,nav,pie} from './base.mjs';
import {cab} from './motor.mjs';
const css=`.r{background:#111113;color:#F3F1EC}.btn{background:#F3F1EC;color:#111113}.btn:hover{background:#E6E3DA}canvas{display:block;width:100%;height:100%}
.hero{position:relative;display:flex;flex-direction:column;min-height:880px}.hero .nav{position:relative;z-index:1}.hero .cv{height:430px}.ht{padding:22px 40px 64px}.ht h1{font-size:clamp(50px,7.6vw,146px);line-height:.94;letter-spacing:-.062em}.ht h1 span{display:block}.ht .ba{display:flex;justify-content:space-between;align-items:center;gap:40px;margin-top:34px}.ht p{font-size:19px;max-width:34em}
.et{background:#FF6A4D;color:#111113;padding:110px 0 100px;position:relative}.gr{font-weight:300;font-size:clamp(36px,5vw,88px);line-height:1.05;letter-spacing:-.042em;max-width:14em}.et .gr{padding:0 40px;box-sizing:content-box}.et .cv{height:400px;margin:50px 0 36px}.tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px;padding:0 40px}.tr .v{font-weight:300;font-size:clamp(48px,5.6vw,96px);letter-spacing:-.052em;line-height:1}.tr h3{margin-top:22px}.tr li p:last-child{margin-top:6px;max-width:22em}
.caso{display:grid;grid-template-columns:5fr 7fr;gap:40px;padding:110px 40px 110px}.caso .iz{position:sticky;top:60px;align-self:start}.caso h2{font-weight:300;font-size:clamp(42px,5vw,88px);line-height:.98;letter-spacing:-.048em}.caso .iz p{margin-top:28px;font-size:18px;line-height:1.6;max-width:25em}.caso .lz{height:500px;margin-right:-40px}
.pasos{margin-top:48px}.pasos li{display:grid;grid-template-columns:1fr 1fr;gap:40px;border-top:1px solid #3a3a3c;padding:19px 0}.pasos b{font-weight:600;font-size:20px;line-height:1.35}.pasos span{font-size:17px;color:#C9C6BF}.dec{border-top:1px solid currentColor;padding-top:22px;font-size:20px}.dec b{font-weight:600}
.cl{background:#F3F1EC;color:#111113}.cl .pasos li{border-color:#c9c5bb}.cl .pasos span{color:#47464a}.cifs{display:flex;gap:40px;margin-top:44px}.cifs b{display:block;font-weight:300;font-size:clamp(60px,6.6vw,112px);line-height:1;letter-spacing:-.06em;white-space:nowrap}.cifs span{display:block;margin-top:10px;font-size:17px;max-width:13em}
.co{padding:110px 40px 110px}.co .gr span{color:#FF6A4D}.pr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px;margin-top:70px}.pr li{border-top:1px solid #F3F1EC;padding-top:20px}.pr p{margin-top:6px;max-width:22em;color:#D9D6CE}
.fq{background:#F3F1EC;color:#111113;padding:110px 40px 110px;display:grid;grid-template-columns:5fr 7fr;gap:40px}.q{border-top:1px solid #c9c5bb}.q:last-child{border-bottom:1px solid #c9c5bb}
.fin{padding:110px 0 0}.fin h2{font-weight:300;font-size:clamp(46px,7.4vw,134px);line-height:.96;letter-spacing:-.058em;max-width:11em;margin:0 40px}.fin .btn{margin:48px 40px 0;min-height:64px;padding:0 36px;font-size:18px}.fin .cv{height:420px;margin-top:70px}
.pie{padding:70px 40px 44px}.pie .cp{margin-top:56px;color:#A5A3A0}
@media(max-width:860px){.hero{min-height:0}.hero .cv{height:330px}.ht{padding:20px 20px 60px}.ht h1{font-size:52px;line-height:.98}.ht .ba{display:block;margin-top:26px}.ht p{font-size:17px}.ht .btn{margin-top:24px}.et{padding:90px 0}.et .gr{padding:0 20px;box-sizing:border-box}.et .cv{height:260px;margin:40px 0 30px}.tr{grid-template-columns:1fr;gap:40px;padding:0 20px}.caso{display:block;padding:90px 20px}.caso .iz{position:static}.caso .lz{height:340px;margin:40px -20px 0}.caso .iz p{font-size:17px}.pasos{margin-top:36px}.pasos li{display:block;padding:16px 0}.pasos span{display:block;margin-top:4px}.dec{font-size:18px}.cifs b{font-size:60px}.cifs{gap:28px}.co{padding:90px 20px}.pr{grid-template-columns:1fr;gap:28px;margin-top:48px}.fq{display:block;padding:90px 20px}.fq>div{margin-top:28px}.fin{padding-top:90px}.fin h2{margin:0 20px}.fin .btn{margin:34px 20px 0}.fin .cv{height:260px;margin-top:50px}.pie{padding:50px 20px 36px}}`;
const pas=c=>`<ol class="pasos">${c.pasos.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p class="dec"><b>Decide el abogado.</b> ${c.d}</p>`;
const html=`<div class="r" id="inicio">
<section class="hero">${nav(logo(C.hueso,C.bc))}
<div class="cv"><canvas ref="{{ paso }}" role="img" aria-label="Trazos enredados entran por la izquierda, cruzan la A de Macte y salen como líneas paralelas"></canvas></div>
<div class="ht"><h1><span>Entra disperso.</span> <span>Sale listo para revisar.</span></h1><div class="ba"><p>${lead}</p><a class="btn" href="${CTA}">Conversemos ${flecha}</a></div></div></section>
<section class="et" id="como-trabajamos"><h2 class="gr">${etapasLead}</h2><div class="cv"><canvas ref="{{ etapas }}" role="img" aria-label="Un enredo de líneas se ordena, avanza en paralelo y se multiplica"></canvas></div>
<ol class="tr">${etapas.map(e=>`<li><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol></section>
<section id="casos"><article class="caso"><div class="iz"><h2>${c1.t}</h2><p>${c1.p}</p></div><div><div class="lz"><canvas ref="{{ causas }}" role="img" aria-label="Muchas causas avanzan en paralelo, se detienen ante la decisión del abogado y siguen"></canvas></div>${pas(c1)}</div></article>
<article class="caso cl"><div class="iz"><h2>${c2.t}</h2><p>${c2.p}</p><div class="cifs">${c2.r.map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div></div><div><div class="lz"><canvas ref="{{ tracto }}" role="img" aria-label="Un hilo retrocede de título en título, se bifurca, encuentra un tramo que falta y lo completa"></canvas></div>${pas(c2)}</div></article></section>
<section class="co"><p class="gr">${cobro[0]} <span class="sal">${cobro[1]}</span></p></section>
<section class="fq" id="preguntas"><h2>Preguntas</h2><div>${faqHtml()}</div></section>
<section class="fin"><h2>¿Qué se repite en tu equipo?</h2><a class="btn" href="${CTA}">Conversemos ${flecha}</a><div class="cv"><canvas ref="{{ final }}" aria-hidden="true"></canvas></div></section>
${pie(logo(C.hueso,C.bc))}
</div>`;
const js=`class Component extends DCLogic {
${cab(['paso','etapas','causas','tracto','final'],"this.paso(this.el.paso, q, .56); this.etapas(q); this.causas(q); this.tracto(q); this.paso(this.el.final, q, .80);")}
az(i, k) { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }
paso(c, quieto, cx0) {
  const m = quieto ? { x: -9999, y: -9999 } : this.puntero(c), az = this.az, N = 64, S = Array.from({ length: N }, (_, i) => ({ a: az(i, 1), b: az(i, 2), c: az(i, 3), d: az(i, 4), e: az(i, 5) }));
  this.lienzo(c, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const T = t < 0 ? 3 : t + 3, mov = W < 620, hA = H * (mov ? .74 : .92), s = hA / 700, cx = W * (mov ? (cx0 < .7 ? .52 : .7) : cx0), top = (H - hA) / 2, n = mov ? 34 : N, orden = [];
    for (let i = 0; i < n; i++) orden.push(i);
    const g1 = x.createLinearGradient(0, 0, W, 0), pA = Math.max(0, (cx - hA * .48) / W), pB = Math.min(.98, (cx + hA * .06) / W); g1.addColorStop(0, 'rgba(243,241,236,0)'); g1.addColorStop(Math.min(pA * .35, .5), 'rgba(243,241,236,.16)'); g1.addColorStop(pA, 'rgba(243,241,236,.75)'); g1.addColorStop(pB, '#FF6A4D'); g1.addColorStop(1, '#FF6A4D');
    const g2 = x.createLinearGradient(0, 0, W, 0); g2.addColorStop(0, '#F3F1EC'); g2.addColorStop(pA, '#F3F1EC'); g2.addColorStop(pB, '#FFD9CC'); g2.addColorStop(1, '#FFD9CC');
    const P = Math.round(Math.max(60, W / 13));
    for (const i of orden) {
      const p = S[i], y0 = top + (i + .5) / n * hA, yu = (y0 - top) / s, xl = cx - yu * 330 / 700 * s, k = Math.floor(p.a * n), yd = H * (.04 + .92 * ((k + .5) / n)), pts = [];
      for (let q = 0; q <= P; q++) {
        const u = q / P; let X = -60 + u * (W + 120); const b = Math.max(0, Math.min(1, X / Math.max(1, xl))), e = b * b * b * (b * (b * 6 - 15) + 10), r = 1 - e;
        let Y = y0 * e + yd * r; const am = r * Math.min(1, r * 1.6);
        Y += am * H * (.20 * Math.sin(X * (.004 + p.b * .007) + p.c * 6.28 + T * (.25 + p.d * .4)) + .11 * Math.sin(X * (.013 + p.d * .014) + p.e * 6.28 - T * (.3 + p.a * .5)));
        X += am * 70 * Math.sin(X * .02 + p.b * 6.28 + T * .35); const dx = X - m.x, dy = Y - m.y, d = Math.hypot(dx, dy); if (d < 130) { const f = Math.pow(1 - d / 130, 2) * 34; Y += dy / (d || 1) * f; }
        pts.push(X, Y);
      }
      const tr = () => { x.beginPath(); x.moveTo(pts[0], pts[1]); for (let q = 2; q < pts.length; q += 2) x.lineTo(pts[q], pts[q + 1]); x.stroke(); };
      x.lineCap = 'butt'; x.setLineDash([]); x.strokeStyle = g1; x.lineWidth = mov ? 1.2 : 1.5; tr();
      const l = 14 + p.c * 44, h = 60 + p.d * 170; x.setLineDash([l, h]); x.lineDashOffset = -(T * (60 + p.b * 70) + p.e * 400); x.strokeStyle = g2; x.lineWidth = mov ? 1.6 : 2.2; tr(); x.setLineDash([]);
    }
    x.fillStyle = '#111113'; const an = (a, b) => { x.beginPath(); a.forEach((q, i) => { const X = cx + (q[0] - 330) * b, Y = top + q[1] * s; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.fill(); };
    x.fillStyle = '#FF6A4D'; an([[0, 700], [330, 0], [660, 700], [605, 700], [330, 116.7], [55, 700]], s);
  }, quieto);
}
etapas(quieto) {
  const az = this.az, N = 18;
  this.lienzo(this.el.etapas, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const T = t < 0 ? 2 : t + 2, P = Math.round(Math.max(90, W / 9)), x1 = W * .36, x2 = W * .68, hh = H * .30;
    x.lineWidth = W < 620 ? 1.4 : 2.2; x.strokeStyle = '#111113'; const sm = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * v * (v * (v * 6 - 15) + 10); };
    const gb = x.createLinearGradient(W * .64, 0, W * .80, 0); gb.addColorStop(0, 'rgba(243,241,236,0)'); gb.addColorStop(1, 'rgba(243,241,236,1)');
    for (let i = 0; i < N; i++) {
      const y0 = H / 2 + ((i + .5) / N - .5) * hh, a = az(i, 1), b = az(i, 2), c = az(i, 3), d = az(i, 4);
      for (let k = -1; k <= 1; k++) { x.strokeStyle = k ? gb : '#111113'; x.beginPath(); const i0 = k ? Math.floor(P * .64) : 0;
        for (let q = i0; q <= P; q++) { const u = q / P; let X = -50 + u * (W + 100); const r = 1 - sm(X / x1), ab = sm((X - x2) / (W * .24)), yf = H / 2 + ((i * 3 + 1 + k + .5) / (N * 3) - .5) * H * .94;
          let Y = y0 + (yf - y0) * ab + r * H * (.36 * Math.sin(X * (.005 + a * .010) + b * 6.28 + T * (.2 + c * .35)) + .16 * Math.sin(X * (.017 + c * .02) + d * 6.28 - T * .4)) * (.35 + .65 * Math.min(1, r * 2)); X += r * 60 * Math.sin(X * .022 + d * 6.28 + T * .3);
          q === i0 ? x.moveTo(X, Y) : x.lineTo(X, Y); } x.stroke(); }
    }
    const w = W * .012; x.fillStyle = '#F3F1EC'; for (let i = 0; i < N; i++) { const y0 = H / 2 + ((i + .5) / N - .5) * hh, v = .07 + az(i, 7) * .05, p = (az(i, 8) + T * v) % 1, X = x1 + p * (x2 - x1 - w); x.fillRect(X, y0 - 2.6, w * 1.6, 5.2); }
  }, quieto);
}
causas(quieto) {
  const az = this.az;
  this.lienzo(this.el.causas, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const n = W < 620 ? 22 : 34, T = t < 0 ? 4 : t + 4, gx = W * .68, al = H / n, gr = Math.max(2, al * .30), per = 9;
    const sm = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
    for (let i = 0; i < n; i++) { const y = (i + .5) * al; x.fillStyle = '#2A2A2D'; x.fillRect(0, y - .5, W, 1);
      for (let k = 0; k < 3; k++) { const f = (T / per + az(i, k) * .55 + k / 3) % 1, L = W * (.06 + az(i, k + 5) * .12); let X; if (f < .55) X = -L + (gx - 10) * sm(f / .55); else if (f < .74) X = gx - 10 - L; else X = gx - 10 - L + (W - gx + L + 20) * Math.pow((f - .74) / .26, 1.6);
        const ok = sm((f - .72) / .05), e = f > .50 && f < .74; x.fillStyle = ok > .5 ? '#FF6A4D' : e ? '#F3F1EC' : '#8A8884'; x.fillRect(X, y - gr / 2, L, gr); } }
    x.fillStyle = '#F3F1EC'; x.fillRect(gx, 0, 2, H);
  }, quieto);
}
tracto(quieto) {
  this.lienzo(this.el.tracto, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const per = 10, r = t < 0 ? 8 : (t + 3.2) % per, cl = (v) => Math.max(0, Math.min(1, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); }, g = Math.max(9, H * .030), M = W * .97, x0 = W * .05;
    const ram = [[[1, .5], [.74, .5], [.63, .26], [.34, .26], [.22, .12], [0, .12]], [[1, .5], [.72, .5], [.60, .74], [.44, .74], [.32, .60], [0, .60]], [[.44, .74], [.32, .88], [0, .88]]], nod = [[.88, .5], [.575, .26], [.10, .12], [.50, .74], [.16, .60], [.14, .88]], hue = [.36, .50];
    const av = 1 - sm((r - .2) / 4.2), lle = sm((r - 5.4) / .9), fue = 1 - sm((r - 9.3) / .7), px = (u) => x0 + u * (M - x0), py = (v) => v * H;
    x.save(); x.beginPath(); x.rect(px(av) - 4, 0, W, H); x.clip(); x.globalAlpha = fue; x.lineJoin = 'round'; x.lineCap = 'butt';
    const camino = (R) => { x.beginPath(); x.moveTo(px(R[0][0]), py(R[0][1])); for (let i = 1; i < R.length; i++) { const a = R[i - 1], b = R[i]; if (a[1] === b[1]) x.lineTo(px(b[0]), py(b[1])); else { const mx = (px(a[0]) + px(b[0])) / 2; x.bezierCurveTo(mx, py(a[1]), mx, py(b[1]), px(b[0]), py(b[1])); } } x.stroke(); };
    for (let k = -2; k <= 2; k++) { x.save(); x.translate(0, k * g * .82); x.strokeStyle = '#111113'; x.lineWidth = Math.max(1.6, g * .20); ram.forEach(camino); x.restore(); }
    const ha = px(.37), hb = px(.515), yy = py(.26); x.fillStyle = '#F3F1EC'; x.fillRect(ha, yy - g * 2.3, hb - ha, g * 4.6);
    if (lle < 1) { x.strokeStyle = '#E0432B'; x.lineWidth = 2; x.setLineDash([7, 7]); x.strokeRect(ha + 8, yy - g * 2.3, hb - ha - 16, g * 4.6); x.setLineDash([]); }
    if (lle > 0) { x.fillStyle = '#E0432B'; for (let k = -2; k <= 2; k++) { const w = (hb - ha + 2) * lle, e = Math.max(3, g * .42); x.fillRect(hb + 1 - w, yy + k * g * .82 - e / 2, w, e); } }
    nod.forEach((q) => { const X = px(q[0]), Y = py(q[1]); x.fillStyle = '#F3F1EC'; x.fillRect(X - 5, Y - g * 2.6, 10, g * 5.2); x.fillStyle = '#111113'; x.fillRect(X - 1.5, Y - g * 2.9, 3, g * 5.8); });
    x.restore();
  }, quieto);
}
}`;
export default {css,html,js};
