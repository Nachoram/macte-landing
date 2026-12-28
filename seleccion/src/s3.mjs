// 3 · Al margen. La página entera está diagramada como un escrito bien compuesto: secciones numeradas en el margen
// izquierdo (I., II., …, «Por tanto,») y, en el margen derecho, las notas. El visitante subraya frases de nuestro texto
// (botones accesibles con teclado) y al margen aparece lo que haríamos con ellas: «Se repite → lo programamos».
// Nunca queda vacío: cada bloque trae una frase subrayada de partida.
// La A aparece una sola vez como gesto: los tres agentes del escritorio en vivo (Probar y Corregir). Aparte, solo el logo.
// Etapas: la coreografía de En vivo (ordena, automatiza, crece) sin la A: la marca bermellón al margen es la señal de lo revisado.
// Casos: el tracto con la inscripción que falta marcada al margen, y el escrito de la Ley 20.009 que se arma solo al lado.
import {C,logo,flecha,kicker,lead,problema,solucion,casos,decide,contacto,etapas,etapasLead,conf,navS,botones,pieS} from './comun.mjs';
import {cab2} from '../../propuestas/src/comun.mjs';
import {util3} from '../../propuestas/src/comun2.mjs';

// el subrayado: un trazo de rotulador liso (sin degradado), apenas inclinado, que se dibuja de izquierda a derecha
const TRAZO=c=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 10' preserveAspectRatio='none'%3E%3Cpath d='M.6 1.6L100 .3L99.3 8.9L0 9.8Z' fill='%23${c}'/%3E%3C/svg%3E")`;
// notas al margen de cada frase que se puede marcar: [lo que vemos, lo que haríamos]
const NOTAS={
 h1:['Importa','lo revisa y lo firma tu equipo.'],
 h2:['Se repite','lo programamos.'],
 l1:['A la medida','partimos de cómo ya trabaja tu equipo.'],
 l2:['Foco','es lo primero que mapeamos.'],
 p1:['Volumen','lo lee y lo ordena el sistema.'],
 p2:['Uno por uno','lo prepara el sistema y tu equipo revisa.'],
 s1:['Lee, cruza, prepara','míralo en vivo más abajo.'],
 s2:['A tu medida','no es un producto cerrado.'],
 d1:['Fuente','queda registro de qué leyó y quién revisó.'],
 d2:['Decide','nada se presenta sin tu aprobación.'],
 co:['Se repite','lo programamos.']};
const INI=['h2','p2','d2','co']; // subrayadas de partida: ningún margen queda vacío
const on=n=>INI.includes(n);
const fr=(s,n)=>`<span class="fr${on(n)?' on':''}" data-n="${n}" role="button" tabindex="0" aria-pressed="${on(n)}">${s}</span>`;
const marca=(s,f,n)=>{if(!s.includes(f))throw new Error(`s3: no está «${f}» en «${s}»`);return s.replace(f,fr(f,n))};
const nota=n=>{const [k,t]=NOTAS[n];return `<p class="nota${on(n)?' on':''}" data-n="${n}" data-t="${k}: ${t}"><i class="ba" aria-hidden="true"></i><span class="nk">${k}</span><span class="vh">:</span><i class="fl" aria-hidden="true"> → </i>${t}</p>`};
const mg=(...ns)=>`<div class="mg">${ns.map(nota).join('')}</div>`;
const sinTags=s=>s.replace(/<[^>]+>/g,'');
const ld=marca(marca(lead,'a la medida de tu equipo legal,','l1'),'el trabajo que se repite.','l2');
if(sinTags(ld)!==lead)throw new Error('s3: el lead quedó distinto');
if(contacto.t!=='¿Qué se repite en tu equipo?')throw new Error('s3: cambió el título de contacto; revisa cómo se parte');
const casoT=casos.l.find(c=>c.id==='titulos'), casoF=casos.l.find(c=>c.id==='fraude');

const E='cubic-bezier(.2,.7,.2,1)';
const css=`.r{background:#F3F1EC;color:#111113;--P:max(40px,calc((100% - 1280px) / 2))}.r canvas{width:100%;height:100%}.r button{font:inherit;border:0;cursor:pointer}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.btn{background:#111113;color:#F3F1EC}.btn:hover{background:#6B6A68;color:#F3F1EC}.sec{background:transparent;color:#111113;box-shadow:inset 0 0 0 1px #111113}.sec:hover{background:#E6E3DA;color:#111113}.bts{display:flex;flex-wrap:wrap;gap:12px}
.r a:focus-visible,.r button:focus-visible,.fr:focus-visible{outline:2px solid #E0432B;outline-offset:3px}.pie a:focus-visible{outline-color:#FF6A4D}
.nav{padding:28px var(--P)}
.k,.lb,.mh,.nn,.nk{font-size:13px;font-weight:600;line-height:1.4;letter-spacing:.12em;text-transform:uppercase}.k,.lb,.mh,.nn{color:#6B6A68}
/* subrayado: capa bermellón (marca) sobre capa piedra (lo que se puede marcar, al pasar el cursor) */
.fr,.mk{--mh:30%;--mp:84%;background-image:${TRAZO('E0432B')},${TRAZO('D9D5CA')};background-repeat:no-repeat;background-position:0 var(--mp),0 var(--mp);background-size:0 var(--mh),0 var(--mh);-webkit-box-decoration-break:clone;box-decoration-break:clone;transition:background-size .9s ${E}}
.fr{cursor:pointer;border-radius:2px}.fr.on,.mk.on{background-size:100% var(--mh),0 var(--mh)}.fr.pend,.mk.pend{background-size:0 var(--mh),0 var(--mh);transition:none}
/* en el texto corrido el trazo baja y se afina: subraya sin tapar la letra */
.ld .fr,.tx p .fr{--mh:26%;--mp:91%}
@media(hover:hover){.fr:not(.on):hover{background-size:0 var(--mh),100% var(--mh);transition:background-size .5s ${E}}}
/* grilla de escrito: margen izquierdo (cols 1-2), texto (3-9), notas (10-12) y la línea del margen */
.sc{position:relative;padding:152px var(--P);border-top:1px solid #D9D5CA}
.ml::before{content:"";position:absolute;top:0;bottom:0;width:1px;background:#D9D5CA;left:calc(var(--P) + (100% - 2 * var(--P) - 352px) * .75 + 272px)}
.blk{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:32px}.blk+.blk{margin-top:128px}
.lb{grid-column:1/3;padding-top:14px;padding-right:8px}.tx{grid-column:3/10;min-width:0}.mg{grid-column:10/13;position:relative;min-height:1px}
.sc h2{font-weight:300;font-size:clamp(40px,4.4vw,64px);line-height:1.04;letter-spacing:-.04em;max-width:13em}.sc .tx>p{margin-top:24px;font-size:20px;line-height:1.5;max-width:29em}
/* notas al margen: la barra bermellón cae sobre la línea del margen, a la altura de lo subrayado */
.nota{position:absolute;left:0;right:0;top:var(--y,0px);max-width:17em;font-size:17px;line-height:1.45;opacity:0;transform:translateX(-8px);pointer-events:none;transition:opacity .7s ${E} .15s,transform .7s ${E} .15s,top .7s ${E}}
.nota.on{opacity:1;transform:none}.nota.pend{opacity:0;transform:translateX(-8px)}.nk{font-size:12px;color:#111113}.fl{font-style:normal;color:#E0432B}
.ba{position:absolute;left:-17px;top:var(--by,0px);width:2px;height:var(--bh,26px);background:#E0432B;transform:scaleY(0);transform-origin:50% 0;transition:transform .8s ${E}}.nota.on .ba{transform:none}.nota.pend .ba{transform:scaleY(0)}
.mh{position:absolute;left:0;top:0}.ph{position:absolute;left:0;top:var(--y,180px);max-width:15em;font-size:17px;line-height:1.45;color:#6B6A68;opacity:0;transition:opacity .7s ${E}}.vacio .ph{opacity:1}
/* portada */
.por{position:relative;padding:64px var(--P) 120px}.por .tx{grid-column:1/10}.por .b2{margin-top:40px}
.tit{margin-top:32px;font-size:clamp(56px,7.4vw,112px);line-height:1;letter-spacing:-.045em}.tit .ln{display:block}
.ld{font-size:22px;line-height:1.5;max-width:28em}.ac{display:flex;flex-wrap:wrap;align-items:center;gap:16px 32px;margin-top:40px}.pista{font-size:15px;line-height:1.45;color:#6B6A68;max-width:21em}
/* cómo trabajamos */
.eta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px;margin-top:104px}.eta li{border-top:1px solid #111113;padding-top:16px}.eta .cv{height:224px;margin-top:24px}
.eta .v{margin-top:32px;font-weight:300;font-size:44px;line-height:1;letter-spacing:-.04em}.eta h3{margin-top:16px;font-weight:400;font-size:19px;line-height:1.4;letter-spacing:0}.eta li>p:last-child{margin-top:4px;font-size:17px;line-height:1.5;color:#6B6A68;max-width:22em}
.vivo{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:32px;margin-top:136px;border-top:1px solid #111113;padding-top:16px}
.vt{grid-column:1/5;grid-row:1}.vc{grid-column:1/5;grid-row:2;align-self:end}.vt h3{margin-top:24px;font-weight:300;font-size:40px;line-height:1.05;letter-spacing:-.035em}.vt .tq{margin-top:20px;font-size:18px;line-height:1.5;max-width:21em}
.dice{font-size:17px;line-height:1.45;min-height:4.35em;display:flex;align-items:flex-end}.vc .bts{margin-top:20px}.vc .btn{min-width:132px;justify-content:center}
.vivo .cv{grid-column:5/13;grid-row:1/3;height:600px;background:#E6E3DA}
/* casos */
.caso{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:32px;margin-top:104px;border-top:1px solid #111113;padding-top:16px}.caso+.caso{margin-top:96px}
.caso .nn{grid-column:1/3}.caso .ct{grid-column:3/7;padding-top:40px}.caso .k{margin-bottom:16px}.caso h3{font-weight:300;font-size:36px;line-height:1.08;letter-spacing:-.03em}.caso .ct>p:last-child{margin-top:16px;font-size:18px;line-height:1.5;max-width:22em}
.caso .fg{grid-column:7/13;margin-top:40px}.ft{height:300px}.ff{height:460px}
/* decide y confianza */
.conf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:72px}.conf li{border-top:1px solid #111113;padding-top:16px}.conf b{display:block;margin-top:16px;font-weight:400;font-size:19px;line-height:1.35}.conf li>span:last-child{display:block;margin-top:4px;font-size:16px;line-height:1.5;color:#6B6A68}
/* contacto */
.co{position:relative;background:#E6E3DA;padding:152px var(--P) 160px}.co.ml::before{background:#A5A3A0}.co .lb{padding-top:20px}
.co h2{font-weight:300;font-size:clamp(52px,6.8vw,104px);line-height:1;letter-spacing:-.045em}.co h2 .ln{display:block}.co .tx>p{margin-top:32px;font-size:21px;line-height:1.5;max-width:24em}.co .bts{margin-top:40px}
.pie{background:#111113;color:#F3F1EC;padding:72px var(--P) 40px}.pie .ds{margin-top:12px;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#A5A3A0}.pie .cp{margin-top:56px;color:#A5A3A0}
@media(max-width:1100px){.lb{font-size:12px}.vt h3{font-size:34px}}
@media(max-width:860px){.nav{padding:20px}.por{padding:32px 20px 88px}.ml::before{display:none}.sc{padding:88px 20px}.co{padding:88px 20px 96px}.pie{padding:56px 20px 32px}
.blk{display:block}.blk+.blk{margin-top:72px}.por .b2{margin-top:28px}.lb{padding:0;margin-bottom:20px}.co .lb{padding:0}
.tit{margin-top:24px;font-size:46px;line-height:1.02;letter-spacing:-.04em}.ld{font-size:19px}.ac{margin-top:32px}
.sc h2{font-size:36px;line-height:1.08}.sc .tx>p{margin-top:20px;font-size:18px}
.mg{margin-top:24px}.mh,.ph{display:none}.nota{position:relative;top:auto;display:none;max-width:none;padding-left:16px;font-size:16px;opacity:1;transform:none}.nota.on,.nota.pend{display:block;opacity:1;transform:none}.nota.on~.nota.on{margin-top:12px}.ba{left:0;top:0;height:100%}
.eta{grid-template-columns:1fr;gap:64px;margin-top:56px}.eta .cv{height:200px}.eta .v{margin-top:24px;font-size:40px}
.vivo{display:block;margin-top:96px}.vt h3{font-size:32px}.vivo .cv{height:500px;margin-top:32px}.vc{margin-top:24px}.dice{min-height:2.9em}.vc .btn{flex:1}
.caso{display:block;margin-top:72px}.caso+.caso{margin-top:72px}.caso .ct{padding-top:20px}.caso h3{font-size:30px}.caso .fg{margin-top:32px}.ft{height:200px}.ff{height:400px}
.conf{grid-template-columns:1fr;gap:24px;margin-top:56px}.co h2{font-size:46px}.co .tx>p{font-size:19px}}`;

const html=`<div class="r" id="inicio">
${navS(logo(C.negro,C.b))}
<section class="por ml" ref="{{ portada }}">
<div class="blk"><div class="tx"><p class="k">${kicker}</p><h1 class="tit"><span class="ln">Tú marcas</span> <span class="ln">${fr('lo que importa.','h1')}</span> <span class="ln">${fr('Lo que se repite,','h2')}</span> <span class="ln">lo programamos.</span></h1></div>
<div class="mg"><p class="mh" aria-hidden="true">Al margen</p><p class="ph" aria-hidden="true">Marca una frase y aquí verás qué haríamos con ella.</p>${nota('h1')}${nota('h2')}</div></div>
<div class="blk b2"><div class="tx"><p class="ld">${ld}</p><div class="ac"><a class="btn" href="#contacto">Conversemos ${flecha}</a><p class="pista">Marca cualquier frase de esta página: al margen, lo que haríamos con ella.</p></div></div>${mg('l1','l2')}</div>
<p class="vh" aria-live="polite" ref="{{ voz }}"></p>
</section>
<section class="sc ml">
<div class="blk"><p class="lb">I. El problema</p><div class="tx"><h2>${marca(problema.t,'cientos de papeles.','p1')}</h2><p>${marca(problema.p,'Hoy tu equipo los lee uno por uno.','p2')}</p></div>${mg('p1','p2')}</div>
<div class="blk"><p class="lb">II. La solución</p><div class="tx"><h2>${solucion.t}</h2><p>${marca(marca(solucion.p,'lee, cruza y prepara','s1'),'Sobre tu flujo, tus modelos y tus reglas.','s2')}</p></div>${mg('s1','s2')}</div>
</section>
<section class="sc" id="como-trabajamos">
<div class="blk"><p class="lb">III. Cómo trabajamos</p><div class="tx"><h2>${etapasLead}</h2></div></div>
<ol class="eta">${etapas.map((e,i)=>`<li><p class="nn">${i+1}.</p><div class="cv"><canvas ref="{{ e${i} }}" aria-hidden="true"></canvas></div><p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol>
<div class="vivo"><div class="vt"><p class="k">En vivo</p><h3>Tres agentes, un escrito.</h3><p class="tq">Uno lee los antecedentes, otro redacta y otro revisa. Pide otro escrito o una corrección.</p></div>
<div class="vc"><p class="dice" ref="{{ dice }}" aria-live="polite">Los agentes preparan un escrito de ejemplo.</p><div class="bts"><button class="btn" type="button" ref="{{ si }}">Probar</button><button class="btn sec" type="button" ref="{{ no }}">Corregir</button></div></div>
<div class="cv"><canvas ref="{{ mesa }}" role="img" aria-label="Escritorio en vivo: tres agentes con forma de A preparan un escrito de ejemplo. Uno lee los antecedentes, otro redacta y otro revisa; cuando se pide una corrección, el que revisa subraya la línea, anota al margen de dónde sale el dato y el que redacta la corrige."></canvas></div></div>
</section>
<section class="sc" id="casos">
<div class="blk"><p class="lb">IV. Casos</p><div class="tx"><h2>${casos.t}</h2><p>${casos.p}</p></div></div>
<article class="caso" id="titulos"><p class="nn">1.</p><div class="ct"><h3>${casoT.t}</h3><p>${casoT.p}</p></div><div class="fg ft"><canvas ref="{{ tracto }}" role="img" aria-label="Cinco inscripciones de una carpeta de títulos, leídas de la más nueva a la más antigua. Falta la de 1996: queda marcada al margen, con la solicitud lista, y luego se agrega. Años y fojas de ejemplo."></canvas></div></article>
<article class="caso" id="fraude"><p class="nn">2.</p><div class="ct"><p class="k">${casoF.k}</p><h3>${casoF.t}</h3><p>${casoF.p}</p></div><div class="fg ff"><canvas ref="{{ fraude }}" role="img" aria-label="Al lado, una demanda por fraude bancario se arma sola: la suma, el tribunal, la comparecencia, los hechos y el petitorio; después se completan los datos de la causa, subrayados, y el escrito pasa a la pila. La siguiente causa es casi igual. Nombres y montos de ejemplo."></canvas></div></article>
</section>
<section class="sc ml">
<div class="blk"><p class="lb">V. Decide el abogado</p><div class="tx"><h2>${decide.t}</h2><p>${marca(marca(decide.p,'indica de dónde sale cada dato.','d1'),'Tu equipo revisa, corrige y firma.','d2')}</p>
<ul class="conf">${conf.map(([t,p],i)=>`<li><span class="nn">${i+1}.</span><b>${t}</b><span>${p}</span></li>`).join('')}</ul></div>${mg('d1','d2')}</div>
</section>
<section class="co ml" id="contacto"><div class="blk"><p class="lb">Por tanto,</p><div class="tx"><h2><span class="ln">¿Qué <span class="mk on" data-n="co">se repite</span></span> <span class="ln">en tu equipo?</span></h2><p>${contacto.p}</p>${botones()}</div>${mg('co')}</div></section>
${pieS(logo(C.hueso,C.bc))}
</div>`;

const js=`class Component extends DCLogic {
${cab2(['portada','voz','dice','si','no','mesa','e0','e1','e2','tracto','fraude'],'this.marcas(q); this.mesa(q); this.etapas(q); this.tracto(q); this.fraude(q);')}
${util3}
ez(v) { v = this.cl(v); return 1 - Math.pow(1 - v, 3); }
envuelve(x, s, w) { const L = []; let l = ''; s.split(' ').forEach((z) => { const t = l ? l + ' ' + z : z; if (l && x.measureText(t).width > w) { L.push(l); l = z; } else l = t; }); if (l) L.push(l); return L; }
caps(x, s, X, Y, f, c) { x.font = '600 ' + f + 'px Manrope, sans-serif'; x.fillStyle = c; if ('letterSpacing' in x) { x.letterSpacing = (f * .12).toFixed(2) + 'px'; x.fillText(s.toUpperCase(), X, Y); x.letterSpacing = '0px'; } else x.fillText(s.toUpperCase(), X, Y); }
// subrayado en canvas: el mismo trazo de rotulador que en el texto, bajo la línea base
trazo(x, X, Y, w, f, c) { if (w <= 0) return; const a = Y - f * .08, b = Y + f * .28; x.fillStyle = c; x.beginPath(); x.moveTo(X + w * .006, a + (b - a) * .16); x.lineTo(X + w, a + (b - a) * .03); x.lineTo(X + w * .993, a + (b - a) * .89); x.lineTo(X, b); x.closePath(); x.fill(); }
hoja(x, X, Y, w, h, p, s, barra, al) {
  x.fillStyle = '#FBFAF7'; x.fillRect(X, Y, w, h); x.strokeStyle = '#D9D5CA'; x.lineWidth = 1; x.strokeRect(X + .5, Y + .5, w - 1, h - 1);
  const n = 6, dy = h * .12, gr = Math.max(1.5, w * .022); x.fillStyle = '#A5A3A0'; const g = x.globalAlpha; x.globalAlpha = g * (al === undefined ? 1 : al);
  for (let i = 0; i < n; i++) { const q = this.cl(p * n - i), l = (i === n - 1 ? .5 : .78 + this.az(i, s) * .2) * w * .72; if (q > 0) x.fillRect(X + w * .14, Y + h * .18 + i * dy, l * q, gr); }
  x.globalAlpha = g; if (barra > 0) { x.fillStyle = '#E0432B'; x.fillRect(X - Math.max(4, w * .07), Y + h * .12, 2, h * .64 * barra); }
}
agente(x, cx, y, h, tag, f, lado) {
  this.letraA(x, cx, y, h, '#E0432B'); if (!tag) return;
  x.font = '600 ' + f + 'px Manrope, sans-serif'; x.textBaseline = 'middle';
  const w = x.measureText(tag).width + f * 1.5, hh = f * 2, W = x.canvas.clientWidth; let px = lado === 'b' ? cx - w / 2 : cx + h * .4, py = lado === 'b' ? y + h + 6 : y + h - hh;
  px = Math.max(2, Math.min(W - w - 2, px)); x.fillStyle = '#111113'; x.beginPath(); if (x.roundRect) x.roundRect(px, py, w, hh, hh / 2); else x.rect(px, py, w, hh); x.fill();
  x.fillStyle = '#F3F1EC'; x.fillText(tag, px + f * .75, py + hh / 2 + 1); x.textBaseline = 'alphabetic';
}
// ---- subrayado sobre nuestro texto, con su nota al margen ----
marcas(q) {
  const P = this.el.portada, R = P.closest('.r'), voz = this.el.voz, esc = matchMedia('(min-width: 861px)'), N = {}, F = {};
  this.todos(R, '[data-n]').forEach((n) => { if (n.classList.contains('nota')) N[n.dataset.n] = n; else F[n.dataset.n] = n; });
  const MG = this.todos(R, '.mg');
  const lay = () => {
    P.classList.toggle('vacio', !this.todos(P, '.nota.on').length);
    if (!esc.matches) return;
    MG.forEach((mg) => {
      const b = mg.getBoundingClientRect().top, L = [];
      this.todos(mg, '.nota').forEach((n) => { const f = F[n.dataset.n], rs = f ? f.getClientRects() : []; if (!rs.length) return; const lh = parseFloat(getComputedStyle(f).lineHeight) || rs[0].height, u = rs[rs.length - 1]; L.push({ n, a: rs[0].top + (rs[0].height - lh) / 2 - b, z: u.bottom - (u.height - lh) / 2 - b, lh }); });
      L.sort((u, v) => u.a - v.a); const mh = mg.querySelector('.mh'); let piso = mh ? mh.offsetHeight + 24 : -1e4;
      L.forEach((o) => { const y0 = o.a + Math.max(0, (o.lh - 25) * .42), y = o.n.classList.contains('on') ? Math.max(y0, piso) : y0; if (o.n.classList.contains('on')) piso = y + o.n.offsetHeight + 24; o.n.style.setProperty('--y', y.toFixed(1) + 'px'); const ins = Math.min(10, o.lh * .1); o.n.style.setProperty('--by', (o.a - y + ins).toFixed(1) + 'px'); o.n.style.setProperty('--bh', (o.z - o.a - ins * 2).toFixed(1) + 'px'); });
      const ph = mg.querySelector('.ph'); if (ph && L.length) ph.style.setProperty('--y', (L[0].a + Math.max(0, (L[0].lh - 25) * .42)).toFixed(1) + 'px');
    });
  };
  const pon = (k, v, dilo) => { const f = F[k], n = N[k]; if (!f || !n) return; f.classList.remove('pend'); n.classList.remove('pend'); f.classList.toggle('on', v); n.classList.toggle('on', v); if (f.hasAttribute('aria-pressed')) f.setAttribute('aria-pressed', String(v)); lay(); if (dilo) voz.textContent = v ? 'Marcaste: ' + f.textContent + ' Al margen: ' + n.dataset.t : 'Quitaste la marca de: ' + f.textContent; };
  this.todos(R, '.fr[data-n]').forEach((f) => { const tg = () => { this.toco = true; pon(f.dataset.n, !f.classList.contains('on'), true); }; this.oir(f, 'click', tg); this.oir(f, 'keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tg(); } }); });
  let raf = 0; const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(lay); }); ro.observe(R); this.stop.push(() => { ro.disconnect(); cancelAnimationFrame(raf); });
  this.oir(esc, 'change', lay); if (document.fonts) document.fonts.ready.then(lay); lay();
  if (q) return;
  // las frases marcadas de partida se subrayan al entrar en pantalla (la de la portada, al cargar); la nota aparece con ellas.
  // En el canvas de diseño (ventana más alta que 2000 px) no hay scroll: quedan subrayadas desde el inicio.
  if (innerHeight <= 2000) Object.keys(F).forEach((k) => { const f = F[k], n = N[k], va = () => { f.classList.remove('pend'); if (n) n.classList.remove('pend'); }; if (!f.classList.contains('on')) return; f.classList.add('pend'); if (n) n.classList.add('pend'); if (f.closest('.por')) this.en(600, va); else this.visto(f, () => this.en(300, va)); });
  // y en escritorio la portada muestra el gesto una vez más: subraya «lo que importa»
  if (esc.matches) this.en(2300, () => { if (!this.toco && F.h1 && !F.h1.classList.contains('on')) pon('h1', true, false); });
}
// ---- el escritorio en vivo: Lee, Redacta y Revisa sobre un escrito de ejemplo. Probar y Corregir ----
mesa(quieto) {
  const E = this.el, D = [
    { L: [['s', 'EN LO PRINCIPAL: Cumple lo ordenado.'], ['s', 'OTROSÍ: Acompaña documentos.'], ['t', 'S. J. L. en lo Civil'], ['p', 'La parte demandante, en autos rol'], ['p', 'C-925-2026, cumple lo ordenado por'], ['p', 'resolución de 14 de abril de 2026.'], ['t', 'POR TANTO,'], ['p', 'ruego a US. tenerlo por cumplido.'], ['t', 'OTROSÍ:'], ['p', '1. Cartola de la cuenta, marzo de 2026.'], ['p', '2. Reclamo N.° 3381 y su respuesta.']],
      C: [[5, 'resolución de 15 de abril de 2026.', 'Fecha según la resolución, fs. 12.', 0], [4, 'C-952-2026, cumple lo ordenado por', 'Rol según la carátula.', 0], [9, '1. Cartola de la cuenta, abril de 2026.', 'Mes según la cartola.', 1]], S: [['Resolución', 'fs. 12'], ['Cartola', 'abril de 2026']] },
    { L: [['s', 'EN LO PRINCIPAL: Téngase presente.'], ['s', 'OTROSÍ: Acompaña documento.'], ['t', 'S. J. L. en lo Civil'], ['p', 'La parte demandante, en autos rol'], ['p', 'C-1.207-2026, hace presente que el'], ['p', 'banco no ha restituido lo cobrado.'], ['t', 'POR TANTO,'], ['p', 'ruego a US. tenerlo presente.'], ['t', 'OTROSÍ:'], ['p', 'Certificado de saldo, mayo de 2026.']],
      C: [[4, 'C-1.270-2026, hace presente que el', 'Rol según la carátula.', 0], [8, 'OTROSÍ: Acompaña documentos.', 'Son dos documentos.', 1], [9, 'Certificado de saldo, junio de 2026.', 'Mes según el certificado.', 1]], S: [['Demanda', 'fs. 1'], ['Certificado', 'junio de 2026']] }];
  const st = { d: 0, f: 'arma', t0: 0, k: 0, pend: false, txt: [], notas: [], primera: true }, P = [0, 1, 2].map(() => ({ x: 0, y: 0, ok: false }));
  let ahora = 0, prev = null, dt = 0;
  const MS = { arma: 'Los agentes preparan un escrito de ejemplo.', lista: 'Listo para tu revisión. Prueba otro o pide una corrección.', corrige: 'Revisa subraya una línea y anota al margen de dónde sale el dato. Redacta la corrige.', sale: 'Va otro escrito.' };
  const di = (s) => { if (E.dice.textContent !== s) E.dice.textContent = s; };
  const pon = (f, m) => { st.f = f; st.t0 = ahora; di(m || MS[f]); };
  const nuevo = (d) => { st.d = d; st.txt = D[d].L.map((l) => l[1]); st.k = 0; st.notas = []; };
  const aplica = () => { const c = D[st.d].C[st.k]; st.txt[c[0]] = c[1]; st.notas.push(c); st.k++; };
  nuevo(0);
  const dibuja = () => { if (this.redMesa) this.redMesa(); };
  if (quieto) { aplica(); pon('lista', 'Escrito listo, con una corrección anotada al margen.'); } else pon('arma');
  this.oir(E.si, 'click', () => {
    if (quieto) { nuevo((st.d + 1) % D.length); pon('lista', 'Otro escrito, listo para tu revisión.'); dibuja(); return; }
    if (st.f === 'sale') return; if (st.f === 'corrige') aplica(); pon('sale');
  });
  this.oir(E.no, 'click', () => {
    if (quieto) { if (st.k >= D[st.d].C.length) nuevo((st.d + 1) % D.length); aplica(); pon('lista', 'Corregido. ' + st.notas[st.notas.length - 1][2]); dibuja(); return; }
    if (st.f === 'corrige' || st.f === 'sale') return;
    if (st.f === 'lista') { if (st.k < D[st.d].C.length) pon('corrige'); else { st.pend = true; pon('sale', 'Este escrito ya está corregido. Va otro y lo corregimos.'); } return; }
    st.pend = true; di('Corrige apenas termine el borrador.');
  });
  const tick = () => {
    const u = ahora - st.t0;
    if (st.f === 'arma' && u > 6.9) { st.primera = false; if (st.pend) { st.pend = false; pon('corrige'); } else pon('lista'); }
    else if (st.f === 'lista' && u > (st.k ? 7 : 4.2)) { if (!st.k) pon('corrige'); else pon('sale'); }
    else if (st.f === 'corrige' && u > 4.7) { aplica(); pon('lista', 'Corregido. ' + st.notas[st.notas.length - 1][2]); }
    else if (st.f === 'sale' && u > 1.3) { nuevo((st.d + 1) % D.length); pon('arma'); }
  };
  const draw = (x, W, H, t) => {
    if (t >= 0) { dt = prev === null ? 0 : Math.min(.1, Math.max(0, t - prev)); ahora += dt; prev = t; tick(); }
    const u = quieto ? 99 : ahora - st.t0, Dd = D[st.d], Lx = Dd.L, n = Lx.length, mov = W < 560;
    x.clearRect(0, 0, W, H); if (!W || !H) return;
    const la = mov ? Math.max(56, W * .16) : Math.max(112, W * .15), pw = mov ? Math.min(W - la - 14, (H - 128) / 1.38) : Math.min((W - la) * .52, (H - 72) / 1.38), ph = pw * 1.38, X0 = la, Y0 = mov ? 18 : (H - ph) / 2, nx = mov ? X0 : X0 + pw + 30, nw = mov ? pw : W - nx - 24, hA = mov ? 30 : 46, fa = mov ? 10 : 12, mx = pw * .1;
    let fs = pw * .036, mw = 0; const fnt = (i, z) => (Lx[i][0] === 'p' ? '400 ' : '600 ') + (z || fs) + 'px Manrope, sans-serif';
    Lx.forEach((l, i) => { x.font = fnt(i); mw = Math.max(mw, x.measureText(l[1]).width); }); Dd.C.forEach((c) => { x.font = fnt(c[0]); mw = Math.max(mw, x.measureText(c[1]).width); });
    fs *= Math.min(1, (pw - mx * 2) / mw); const lh = fs * 1.8, yl = (i) => Y0 + pw * .2 + (i + (i > 1 ? .7 : 0) + (i > 2 ? .5 : 0) + (i > 5 ? .5 : 0) + (i > 7 ? .5 : 0)) * lh;
    const xs = (i, s) => { x.font = fnt(i); return i === 2 ? X0 + (pw - x.measureText(s).width) / 2 : X0 + mx; };
    const pr = st.f === 'arma' ? this.cl((u - .4) / 5.9) * n : n, sale = st.f === 'sale' ? this.ez(this.cl((u - .05) / 1.1)) : 0, entra = st.f === 'arma' && !st.primera ? 1 - this.ez(this.cl(u / .9)) : 0;
    const cc = st.f === 'corrige' ? Dd.C[st.k] : null;
    // antecedentes que lee el agente Lee
    const cw = Math.min(nw, 200), chh = mov ? 0 : 54, cy = (j) => Y0 + ph - (2 - j) * (chh + 12) + 12 - chh;
    if (!mov && nw > 120) Dd.S.forEach((c, j) => { const Y = cy(j); x.fillStyle = '#FBFAF7'; x.fillRect(nx, Y, cw, chh); x.strokeStyle = '#D9D5CA'; x.lineWidth = 1; x.strokeRect(nx + .5, Y + .5, cw - 1, chh - 1); this.caps(x, 'Antecedente', nx + 14, Y + 21, 9, '#6B6A68'); x.font = '400 13px Manrope, sans-serif'; x.fillStyle = '#111113'; x.fillText(c[0] + ', ' + c[1], nx + 14, Y + 40); });
    // la pila de escritos que vienen
    x.lineWidth = 1; for (let i = 2; i >= 1; i--) { const a = X0 + i * 6, b = Y0 - i * 6; x.fillStyle = '#FBFAF7'; x.fillRect(a, b, pw, ph); x.strokeStyle = '#D9D5CA'; x.strokeRect(a + .5, b + .5, pw - 1, ph - 1); }
    x.save(); x.translate(0, entra * (H - Y0 + 12) - sale * (Y0 + ph + 12));
    x.fillStyle = '#FBFAF7'; x.fillRect(X0, Y0, pw, ph); x.strokeStyle = '#D9D5CA'; x.strokeRect(X0 + .5, Y0 + .5, pw - 1, ph - 1);
    x.textBaseline = 'alphabetic'; x.fillStyle = '#6B6A68'; x.font = '400 ' + Math.max(9, fs * .8) + 'px Manrope, sans-serif'; x.fillText('Ejemplo', X0 + mx, Y0 + pw * .09);
    let pluma = null;
    for (let i = 0; i < n; i++) {
      const q = this.cl(pr - i); if (q <= 0) continue; let s = st.txt[i]; const y = yl(i);
      if (cc && cc[0] === i) {
        const de = st.txt[i], a = cc[1]; let p = 0; while (p < de.length && de[p] === a[p]) p++;
        const del = this.cl((u - 2.5) / .5), typ = this.cl((u - 3.05) / .75), band = this.ez(this.cl((u - .75) / .8)) * (1 - this.cl((u - 4.1) / .5));
        s = typ > 0 ? a.slice(0, p + Math.round((a.length - p) * typ)) : de.slice(0, de.length - Math.round((de.length - p) * del));
        x.font = fnt(i); const X = xs(i, de), bw = Math.max(x.measureText(de).width, x.measureText(a).width);
        if (band > 0) { x.globalAlpha = band; this.trazo(x, X - 3, y, (bw + 6) * this.ez(this.cl((u - .75) / .8)), fs, '#E0432B'); x.globalAlpha = 1; }
        if (u > 2.1 && u < 4.1) pluma = [X + x.measureText(s).width, y];
      }
      x.font = fnt(i); x.fillStyle = '#111113'; x.fillText(s.slice(0, Math.round(s.length * Math.min(1, q * 1.05))), xs(i, s), y);
    }
    // notas al margen del escrito: lo que Revisa anotó y de dónde sale
    const ns = st.notas.slice(); if (cc && u > 1.25) ns.push(cc); ns.sort((a, b) => a[0] - b[0]); let piso = -1e4; const nf = Math.max(10, fs * .98);
    if (mov) { piso = Y0 + ph + 22; ns.reverse(); }
    ns.forEach((c) => { const al = c === cc ? this.ez(this.cl((u - 1.25) / .6)) : 1, yb = yl(c[0]), top = mov ? piso : yb - fs * 1.15; x.globalAlpha = al;
      x.font = '400 ' + nf + 'px Manrope, sans-serif'; const tl = this.envuelve(x, c[2], nw - 14), ty = Math.max(top, piso);
      x.fillStyle = '#E0432B'; x.fillRect(nx, top, 2, (mov ? nf * 1.4 * (tl.length + 1) : lh * .95) * (c === cc ? this.ez(this.cl((u - 1.1) / .6)) : 1)); this.caps(x, 'Revisa', nx + 12, ty + nf * .9, Math.max(8.5, nf * .74), '#6B6A68');
      x.font = '400 ' + nf + 'px Manrope, sans-serif'; x.fillStyle = '#111113'; tl.forEach((l, j) => x.fillText(l, nx + 12, ty + nf * .9 + (j + 1) * nf * 1.4)); piso = ty + nf * .9 + (tl.length + 1) * nf * 1.4; x.globalAlpha = 1; });
    x.restore();
    // agentes: Redacta, Revisa y Lee. En reposo esperan en el margen izquierdo del escrito
    const fila = (r) => { const i = Math.max(0, Math.min(n - 1, Math.floor(r))), qq = this.cl(r - i), s = st.txt[i]; x.font = fnt(i); return [xs(i, s) + x.measureText(s).width * Math.min(1, qq * 1.05), yl(i) - fs * .2 - hA]; };
    const quieta = (i) => [la * .5, Y0 + ph * (.06 + i * .29)], lee = (j) => mov ? [X0 + pw * (.62 + j * .16), Y0 + pw * .03] : [nx + cw * .78, cy(j) - hA - 4];
    let T;
    if (st.f === 'arma') T = [[...fila(Math.min(pr, n - .01)), 'r'], [X0 - hA * .62, yl(Math.floor(Math.max(0, pr - 2.2))) - hA * .86, 'b'], [...lee(Math.floor(ahora / 1.7) % 2), 'r']];
    else if (cc) { const yb = yl(cc[0]); T = [pluma ? [pluma[0], pluma[1] - fs * .2 - hA, 'r'] : [...quieta(0), 'b'], [X0 - hA * .62, yb - hA * .86, 'b'], [...lee(cc[3]), 'r']]; }
    else T = [[...quieta(0), 'b'], [...quieta(1), 'b'], [...quieta(2), 'b']];
    const k = quieto ? 1 : 1 - Math.exp(-dt * 7);
    ['Redacta', 'Revisa', 'Lee'].forEach((tag, i) => { const p = P[i], d = T[i]; if (!p.ok) { p.x = d[0]; p.y = d[1]; p.ok = true; } p.x += (d[0] - p.x) * k; p.y += (d[1] - p.y) * k; const bob = quieto ? 0 : Math.sin(ahora * 1.5 + i * 2.1) * 2.5; this.agente(x, p.x, p.y + bob, hA, tag, fa, d[2]); });
  };
  this.lienzo(E.mesa, draw, quieto); this.redMesa = () => draw(E.mesa.getContext('2d'), E.mesa.clientWidth, E.mesa.clientHeight, -1);
}
// ---- ordena, automatiza y crece: la coreografía de En vivo; lo revisado se marca al margen ----
etapas(quieto) {
  const E = this.el;
  this.lienzo(E.e0, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const T = t < 0 ? 9 : (t + .3) % 11.5, w = Math.min(W * .15, H * .3, 70), h = w * 1.3, g = w * .36, gx = (W - (3 * w + 2 * g)) / 2, gy = (H - (2 * h + g)) / 2;
    x.globalAlpha = t < 0 ? 1 : this.cl(T / .5) * (1 - this.cl((T - 10.7) / .7));
    for (let i = 0; i < 6; i++) { const u = t < 0 ? 1 : this.ez(this.cl((T - .6 - i * .75) / 1.2)), a0 = W * (.04 + this.az(i, 3) * .78), b0 = H * (.02 + this.az(i, 8) * .5), a1 = gx + (i % 3) * (w + g), b1 = gy + Math.floor(i / 3) * (h + g), a = a0 + (a1 - a0) * u, b = b0 + (b1 - b0) * u;
      x.save(); x.translate(a + w / 2, b + h / 2); x.rotate((this.az(i, 5) - .5) * 1.1 * (1 - u)); this.hoja(x, -w / 2, -h / 2, w, h, 1, i, i === 4 ? this.ez(this.cl((T - 6.4) / .9)) : 0); x.restore(); }
    x.globalAlpha = 1;
  }, quieto);
  this.lienzo(E.e1, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const tg = ['Lee', 'Redacta', 'Pide', 'Sigue'], w = Math.min((W - 60) / 4 * .72, H * .5, 66), h = w * 1.3, g = Math.min(w * .7, (W - 4 * w) / 5), gx = (W - (4 * w + 3 * g)) / 2, gy = (H - h - 28) / 2;
    for (let i = 0; i < 4; i++) { const c = t < 0 ? .8 : ((t * .19 + i * .26) % 1), p = this.cl(c / .66), bar = this.ez(this.cl((c - .68) / .08)), al = 1 - this.cl((c - .93) / .07), X = gx + i * (w + g);
      this.hoja(x, X, gy, w, h, p, i + 3, bar, al);
      if (p > 0 && p < 1) { const r = p * 6, l = Math.floor(r), L = (l === 5 ? .5 : .78 + this.az(l, i + 3) * .2) * w * .72; x.fillStyle = '#E0432B'; x.fillRect(X + w * .14 + L * (r - l) + 1, gy + h * .18 + l * h * .12 - h * .04, 1.5, h * .08 + 2); }
      x.textAlign = 'center'; this.caps(x, tg[i], X + w / 2, gy + h + 24, 10, '#6B6A68'); x.textAlign = 'left'; }
  }, quieto);
  this.lienzo(E.e2, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const T = t < 0 ? 8 : (t + .2) % 10.5, nx = W < 340 ? 5 : 7, ny = 3, w = Math.min(W / (nx * 1.5), H / (ny * 1.75)), h = w * 1.3, gx = (W - (nx * w + (nx - 1) * w * .5)) / 2, gy = (H - (ny * h + (ny - 1) * w * .4)) / 2;
    x.globalAlpha = t < 0 ? 1 : 1 - this.cl((T - 9.7) / .7);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const d = Math.hypot(i - (nx - 1) / 2, (j - 1) * 1.2), u = t < 0 ? 1 : this.ez(this.cl((T - .3 - d * .42) / .55)); if (u <= 0) continue;
      const s = w * (.6 + .4 * u), X = gx + i * w * 1.5 + (w - s) / 2, Y = gy + j * (h + w * .4) + (h - s * 1.3) / 2, ga = x.globalAlpha; x.globalAlpha = ga * u; this.hoja(x, X, Y, s, s * 1.3, t < 0 ? 1 : this.cl((T - .7 - d * .42) / .8), i + j * 7, t < 0 ? 1 : this.ez(this.cl((T - 1.7 - d * .42) / .5))); x.globalAlpha = ga; }
    x.globalAlpha = 1;
  }, quieto);
}
// ---- estudios de títulos: se leen de la más nueva a la más antigua; la que falta queda marcada al margen y se agrega ----
tracto(quieto) {
  const S = [['2021', 'Compraventa', 'Fs. 8.412 · N.° 11.930'], ['2008', 'Compraventa', 'Fs. 5.077 · N.° 7.214'], ['1996', 'Compraventa', 'Fs. 3.102 · N.° 4.418'], ['1983', 'Adjudicación', 'Fs. 1.866 · N.° 2.305'], ['1971', 'Compraventa', 'Fs. 940 · N.° 1.122']], F = 2, R = (i) => .5 + i * 1.05;
  this.lienzo(this.el.tracto, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); const T = t < 0 ? 10.5 : (t + .2) % 14, mov = W < 520, g = mov ? 10 : 18, w = (W - g * 4 - 10) / 5, h = Math.min(w * 1.32, H * (mov ? .62 : .64)), y = 4, x0 = 10;
    x.globalAlpha = t < 0 ? 1 : this.cl(T / .4) * (1 - this.cl((T - 13.2) / .7));
    const hoja = (i, X, Y) => { const s = S[i]; x.fillStyle = '#FBFAF7'; x.fillRect(X, Y, w, h); x.strokeStyle = '#D9D5CA'; x.lineWidth = 1; x.strokeRect(X + .5, Y + .5, w - 1, h - 1);
      x.fillStyle = '#111113'; x.font = '300 ' + w * .25 + 'px Manrope, sans-serif'; x.fillText(s[0], X + w * .1, Y + w * .32);
      let ly = Y + w * .48; if (w > 96) { this.caps(x, s[1], X + w * .1, Y + w * .48, Math.max(8, w * .068), '#6B6A68'); x.font = '400 ' + Math.max(9, w * .075) + 'px Manrope, sans-serif'; x.fillStyle = '#6B6A68'; x.fillText(s[2], X + w * .1, Y + w * .6); ly = Y + w * .76; }
      x.fillStyle = '#D9D5CA'; for (let k = 0; ly + k * w * .09 < Y + h - w * .1; k++) x.fillRect(X + w * .1, ly + k * w * .09, w * (k % 3 === 2 ? .5 : .78), Math.max(1.5, w * .014)); };
    for (let i = 0; i < 5; i++) { const X = x0 + i * (w + g), r = t < 0 ? 1 : this.cl((T - R(i)) / .85);
      if (i === F) { x.setLineDash([4, 5]); x.strokeStyle = '#6B6A68'; x.lineWidth = 1; x.strokeRect(X + .5, y + .5, w - 1, h - 1); x.setLineDash([]);
        x.fillStyle = '#E0432B'; x.fillRect(X - (mov ? 6 : 9), y + h * .08, 2, h * .84 * (t < 0 ? 1 : this.ez(this.cl((T - R(i) - .1) / .7))));
        const ins = t < 0 ? 1 : this.ez(this.cl((T - 7.3) / 1.2)); if (ins > 0) { x.save(); x.translate(0, -(1 - ins) * (h + 20)); x.globalAlpha *= this.cl(ins * 2); hoja(i, X, y); x.restore(); }
        continue; }
      hoja(i, X, y); x.font = '300 ' + w * .25 + 'px Manrope, sans-serif'; const yw = x.measureText(S[i][0]).width; if (r > 0 && r < 1) this.trazo(x, X + w * .1, y + w * .32, yw * this.ez(r / .6), w * .25 * .5, '#E0432B'); else if (r >= 1) { x.fillStyle = '#111113'; x.fillRect(X + w * .1, y + w * .32 + w * .05, yw, 1); } }
    // la nota al margen, bajo la fila
    const ny = y + h + (mov ? 26 : 40), f = mov ? 13 : 16, a1 = t < 0 ? 0 : this.cl((T - R(F) - .4) / .6) * (1 - this.cl((T - 8.4) / .4)), a2 = t < 0 ? 1 : this.cl((T - 8.8) / .6);
    [[a1, 'Falta 1996', 'queda lista la solicitud, con fojas, número y año.'], [a2, 'Faltaba 1996', 'ya está en la carpeta. El estudio, listo para revisar.']].forEach(([a, k, s]) => { if (a <= 0) return; const ga = x.globalAlpha; x.globalAlpha = ga * a; x.fillStyle = '#E0432B'; x.fillRect(x0, ny - f, 2, f * 2.8);
      x.font = '400 ' + f + 'px Manrope, sans-serif'; const L = this.envuelve(x, s, W - x0 - 40); this.caps(x, k, x0 + 16, ny, f * .78, '#111113'); x.font = '400 ' + f + 'px Manrope, sans-serif'; x.fillStyle = '#E0432B'; x.fillText('→', x0 + 16, ny + f * 1.45); x.fillStyle = '#111113'; L.forEach((l, j) => x.fillText(l, x0 + 16 + f * 1.4, ny + f * 1.45 * (j + 1))); x.globalAlpha = ga; });
    x.globalAlpha = 1;
  }, quieto);
}
// ---- Ley 20.009: al lado, el escrito se arma solo; los datos de la causa se completan subrayados y pasa a la pila ----
fraude(quieto) {
  const V = [['María Ejemplo Soto', '3 de marzo de 2026', 'Cuatro', '$2.480.000'], ['Jorge Ejemplo Rojas', '11 de marzo de 2026', 'Dos', '$890.000'], ['Ana Ejemplo Díaz', '19 de marzo de 2026', 'Tres', '$1.315.000']];
  const L = [['s', ['EN LO PRINCIPAL: Demanda.']], ['s', ['OTROSÍ: Acompaña documentos.']], ['t', ['S. J. L. en lo Civil']], ['p', [0, ', contra']], ['p', ['Banco Demo S.A., a US. digo:']], ['p', ['Que el ', 1, ' se hicieron']], ['p', [2, ' transferencias no reconocidas,']], ['p', ['por un total de ', 3, '.']], ['t', ['POR TANTO,']], ['p', ['ruego a US. acoger la demanda.']]], B = [0, 0, 1, 2, 2, 3, 3, 3, 4, 4], Pd = 8.4;
  this.lienzo(this.el.fraude, (x, W, H, t) => {
    x.clearRect(0, 0, W, H); if (!W || !H) return; const mov = W < 520, c = t < 0 ? 0 : Math.floor(t / Pd), T = t < 0 ? 99 : t % Pd;
    const pw = Math.min(mov ? W * .86 : W * .5, (H - 32) / 1.38), ph = pw * 1.38, X0 = mov ? (W - pw) / 2 : W - pw - 6, Y0 = (H - ph) / 2 + (mov ? 0 : 8), mx = pw * .1;
    let fs = pw * .04, mw = 0; const tx = (seg, v) => seg.map((z) => typeof z === 'number' ? v[z] : z).join(''), fnt = (k) => (k === 'p' ? '400 ' : '600 ') + fs + 'px Manrope, sans-serif';
    L.forEach((l) => { x.font = fnt(l[0]); V.forEach((v) => { mw = Math.max(mw, x.measureText(tx(l[1], v)).width); }); }); fs *= Math.min(1, (pw - mx * 2) / mw); const lh = fs * 1.85;
    // un escrito: se arma por bloques (suma, tribunal, comparecencia, hechos, petitorio) y luego se completan los datos de la causa
    const pagina = (X, Y, v, U) => {
      x.fillStyle = '#FBFAF7'; x.fillRect(X, Y, pw, ph); x.strokeStyle = '#D9D5CA'; x.lineWidth = 1; x.strokeRect(X + .5, Y + .5, pw - 1, ph - 1);
      x.fillStyle = '#6B6A68'; x.font = '400 ' + Math.max(9, fs * .8) + 'px Manrope, sans-serif'; x.fillText('Ejemplo', X + mx, Y + pw * .085);
      let vi = 0; const ga = x.globalAlpha, yl = (i) => Y + pw * .18 + (i + (i > 1 ? .7 : 0) + (i > 2 ? .5 : 0) + (i > 7 ? .5 : 0)) * lh;
      L.forEach((l, i) => { const bl = this.ez(this.cl((U - .5 - B[i] * .55) / .55)); if (bl <= 0) return; x.globalAlpha = ga * bl; const y = yl(i) + (1 - bl) * 10; x.font = fnt(l[0]);
        let Xc = i === 2 ? X + (pw - x.measureText(tx(l[1], v)).width) / 2 : X + mx;
        l[1].forEach((z) => { if (typeof z === 'number') { const a0 = 3.4 + (vi++) * .55, bd = this.ez(this.cl((U - a0) / .35)), ty = this.cl((U - a0 - .25) / .35), s = v[z], w = x.measureText(s).width;
            if (bd < 1) { x.fillStyle = '#D9D5CA'; x.fillRect(Xc, y + fs * .25, w, 1); } this.trazo(x, Xc - 2, y, (w + 4) * bd, fs, '#E0432B'); x.fillStyle = '#111113'; x.fillText(s.slice(0, Math.round(s.length * ty)), Xc, y); Xc += w; }
          else { x.fillStyle = '#111113'; x.fillText(z, Xc, y); Xc += x.measureText(z).width; } }); });
      x.globalAlpha = ga;
    };
    // la pila de causas listas, a la izquierda y bajo el escrito en curso; arriba, la última que se terminó
    const o = 2.4, bx = X0 - pw * .78, by = Y0 + 6, nn = Math.min(16, 7 + c + (t < 0 ? 2 : 0));
    if (!mov) { for (let i = 0; i < nn - 1; i++) { const a = bx - i * o, b = by - i * o; x.fillStyle = '#FBFAF7'; x.fillRect(a, b, pw, ph); x.strokeStyle = '#D9D5CA'; x.lineWidth = 1; x.strokeRect(a + .5, b + .5, pw - 1, ph - 1); }
      pagina(bx - (nn - 1) * o, by - (nn - 1) * o, V[(c + 2) % 3], 99); }
    // el escrito en curso: se arma solo y, terminado, pasa a la pila (en celular sale hacia la izquierda y entra el siguiente)
    const va = t < 0 ? 0 : this.ez(this.cl((T - 7.15) / 1.05)), ent = t < 0 ? 1 : this.ez(this.cl(T / .6));
    x.save(); x.globalAlpha = ent;
    if (mov) x.translate(-va * (X0 + pw + 20), (1 - ent) * 12); else x.translate((bx - nn * o - X0) * va, (by - nn * o - Y0) * va + (1 - ent) * 12);
    pagina(X0, Y0, V[c % 3], T); x.restore(); x.globalAlpha = 1;
  }, quieto);
}
}`;
export default {css,html,js};
