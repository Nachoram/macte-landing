// Genera el canvas de diseño «Macte · Landing, segunda selección»: project/canvas.json, la portada (Main.dc.html)
// y dos mesas de trabajo por propuesta (escritorio y celular). Uso: node canvas.mjs
// Las alturas salen de alturas-canvas.json (las mide medir.mjs). THREE_URL es el asset de Three.js subido al canvas.
import fs from 'fs'; import {CSS, logo} from '../propuestas/src/base.mjs';
const THREE_URL = '/_blob/c82225203c0a8ea88a6ccf08772baec4';
export const P = [
 // [página, módulo, n.º, nombre, archivo, origen, técnica, idea]
 ['telon','s1',1,'Telón','Telon','Rescatada','2D','Trazos sueltos que se ordenan en la A. La portada de Escenario, intacta.'],
 ['prisma','s2',2,'Prisma','Prisma','Rescatada','2D','El desorden choca con la A y sale ordenado. Cierra con el laberinto.'],
 ['al-margen','s3',3,'Al margen','AlMargen','Rescatada','2D','Nuestro propio texto, para subrayar. Los agentes leen, redactan y revisan en vivo.'],
 ['hojas','s6',4,'Hojas','Hojas','Rescatada','3D','Hojas en 3D que giran en torno a la A, con tarjetas claras encima.'],
 ['trazo','s9',5,'Trazo','Trazo','Nueva','2D','Un solo trazo recorre la página: del enredo a la firma del abogado.'],
 ['cotas','s10',6,'Cotas','Cotas','Nueva','2D','«A la medida», al pie de la letra: un plano que mide tu proceso antes de construir.'],
 ['lente','s11',7,'Lente','Lente','Nueva','2D','Bajo el lente, el documento se vuelve datos, cada uno con su fuente.'],
 ['armado','s12',8,'Armado','Armado','Nueva','2D','Marcas qué se repite en tu equipo y ves armarse tu sistema.'],
 ['manifiesto','s13',9,'Manifiesto','Manifiesto','Nueva','2D','Una afirmación por pantalla, con la sobriedad de un estudio de marca.'],
 ['punto','s14',10,'Punto','Punto','Nueva','2D','Cada punto, un trámite: se agrupan, pasan por la A y vuelven resueltos.'],
 ['corte','s15',11,'Corte','Corte','Nueva','2D','Antes y después, separados por el ángulo exacto de la A.'],
 ['taller','s16',12,'Taller','Taller','Nueva','3D','Piezas sueltas que se ensamblan en una obra precisa alrededor de la A.'],
 ['umbral','s17',13,'Umbral','Umbral','Nueva','3D','La A como umbral de luz que se cruza, con render trazado por rayos en vivo.'],
];
const F = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;600&display=swap">';
const doc = (t, head, css, body, js, w, h) => `<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${t}</title>\n<script src="./support.js"></script>\n${head}</head>\n<body>\n<x-dc>\n<helmet>\n${F}\n<style>\n${css}\n</style>\n</helmet>\n${body}\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>\n${js}\n</script>\n</body>\n</html>\n`;

if (process.argv[1] && process.argv[1].endsWith('canvas.mjs')) {
 const H = fs.existsSync('alturas-canvas.json') ? JSON.parse(fs.readFileSync('alturas-canvas.json', 'utf8')) : {};
 const solo = process.argv.slice(2);
 fs.mkdirSync('project', {recursive: true});
 const listas = [];
 for (const [pg, m, n, nom, f, , tec] of P) {
  if (solo.includes('--portada') || !fs.existsSync(`src/${m}.mjs`)) { if (!solo.includes('--portada')) console.log('falta', m); continue; }
  listas.push(pg);
  if (solo.length && !solo.includes(m)) continue;
  const d = (await import(`./src/${m}.mjs`)).default;
  const js = d.js || 'class Component extends DCLogic{renderVals(){return {}}}';
  const head = d.three ? `<script src="${THREE_URL}"></script>\n` : '';
  const css = CSS + '\n' + d.css;
  if (/\{\{(?! \w+ \}\})/.test(d.html)) console.log('OJO: {{ suelto en', m);
  const t = `Macte · ${n} · ${nom}${tec === '3D' ? ' (3D)' : ''}`;
  fs.writeFileSync(`project/${f}.dc.html`, doc(t, head, css, d.html, js, 1440, H[`${pg}@1440`] || 6000));
  fs.writeFileSync(`project/${f}-movil.dc.html`, doc(t + ' · celular', head, css, d.html, js, 390, H[`${pg}@390`] || 9000));
  console.log(f, d.html.length + css.length + js.length);
 }
 // ---- portada: índice de las trece, al estilo de una entrega de estudio ----
 const MIN = fs.existsSync('miniaturas.json') ? JSON.parse(fs.readFileSync('miniaturas.json', 'utf8')) : {};
 const tiles = P.map(([pg, , n, nom, f, ori, tec, idea]) => `<a class="t" href="${f}.dc.html"><div class="im" aria-hidden="true">${MIN[pg] ? `<img src="${MIN[pg]}" alt="">` : `<span class="nn">${String(n).padStart(2, '0')}</span>`}</div><div class="tx"><p class="mt"><span>${ori}</span><span>${tec}</span></p><h3>${nom}</h3><p>${idea}</p></div></a>`).join('\n');
 const mainCss = `*{box-sizing:border-box;margin:0;padding:0}body{background:#F3F1EC;color:#111113;font:400 17px/1.5 Manrope,system-ui,sans-serif}
.w{max-width:1280px;margin:0 auto;padding:0 48px}.logo{height:22px;width:auto;display:block}
.top{display:flex;justify-content:space-between;align-items:center;padding:40px 0;border-bottom:1px solid #D9D5CA;font-size:14px;color:#6B6A68;gap:16px;flex-wrap:wrap}
.hero{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;padding:120px 0 104px}
.hero h1{grid-column:1/10;font-weight:300;font-size:104px;line-height:.98;letter-spacing:-.045em}
.hero .ld{grid-column:1/7;margin-top:40px;font-size:19px;max-width:34em}.hero .ix{grid-column:9/13;margin-top:40px;align-self:end;font-size:14px;color:#6B6A68;border-top:1px solid #111113;padding-top:16px}
.k{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
.gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:56px 32px;padding-bottom:144px}
.t{display:block;color:inherit;text-decoration:none}.t:focus-visible{outline:2px solid #E0432B;outline-offset:6px}
.im{aspect-ratio:16/10;background:#E6E3DA;position:relative;overflow:hidden}.im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top}
.nn{position:absolute;left:24px;bottom:12px;font-weight:300;font-size:120px;line-height:1;letter-spacing:-.05em;color:#111113}
.t .mt{display:flex;gap:16px;margin-top:20px;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#6B6A68}
.t h3{margin-top:8px;font-weight:600;font-size:24px;letter-spacing:-.01em}.t .tx>p:last-child{margin-top:6px;color:#111113;max-width:28em}
.rg{background:#111113;color:#F3F1EC;padding:120px 0}.rg h2{font-weight:300;font-size:56px;line-height:1.02;letter-spacing:-.035em;max-width:14em}
.rg ul{list-style:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:32px;margin-top:72px}.rg li{border-top:1px solid #6B6A68;padding-top:20px}.rg b{display:block;font-weight:600;font-size:18px}.rg li span{display:block;margin-top:8px;color:#A5A3A0;font-size:16px}
.pe{padding:72px 0 88px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px}.pe h2{grid-column:1/5;font-weight:300;font-size:32px;letter-spacing:-.02em;line-height:1.1}.pe ul{grid-column:6/13;list-style:none}.pe li{padding:14px 0;border-top:1px solid #D9D5CA}
@media(max-width:860px){.w{padding:0 20px}.hero{padding:72px 0 64px}.hero h1,.hero .ld,.hero .ix{grid-column:1/-1}.hero h1{font-size:52px}.gr{grid-template-columns:1fr;gap:48px}.rg{padding:80px 0}.rg h2{font-size:40px}.rg ul{grid-template-columns:1fr}.pe h2,.pe ul{grid-column:1/-1}.nn{font-size:88px}}`;
 const mainBody = `<div>
<div class="w"><header class="top">${logo('#111113', '#E0432B')}<span>Landing · Segunda selección · 18 de diciembre de 2026</span></header>
<section class="hero"><h1>Trece direcciones para la landing de Macte.</h1><p class="ld">Cuatro vienen de la primera vuelta y se pulieron con lo que dijo la reunión del 17 de diciembre. Nueve son nuevas, dos de ellas en 3D. Cada una es una sola idea, llevada de la portada al pie.</p><p class="ix">Cada propuesta tiene su página en este canvas, con escritorio y celular lado a lado. Toca una para recorrerla.</p></section>
<p class="k" style="padding-bottom:32px">Las trece</p>
<div class="gr">
${tiles}
</div></div>
<section class="rg"><div class="w"><h2>Lo que cumplen todas, según la reunión.</h2><ul>
<li><b>Marca</b><span>La A siempre en bermellón y fija. El logo completo arriba. Solo la paleta, sin degradados.</span></li>
<li><b>Mensaje</b><span>Desarrollo a la medida, no un producto. Para el abogado senior que lee dos frases y decide.</span></li>
<li><b>Movimiento</b><span>Cada animación dice algo: ordena, automatiza, crece. La A como gesto, una sola vez.</span></li>
<li><b>3D</b><span>En tiempo real, con sombras y tarjetas claras. Nada en filas ni en formación.</span></li>
</ul></div></section>
<div class="w"><section class="pe"><h2>Pendiente antes de llevar una al sitio</h2><ul>
<li>Dominio y correo definitivos, y la herramienta real para agendar 30 minutos.</li>
<li>Eslogan: Software Factory Legal o Legal Automation. Primero la estética, después el texto.</li>
<li>Confirmar que «Pagas cuando el sistema ya funciona en tu equipo» calza con el cobro real.</li>
<li>Si va el 3D: opiniones externas y una prueba en equipos de gama baja.</li>
</ul></section></div>
</div>`;
 fs.writeFileSync('project/Main.dc.html', doc('Macte · Landing, segunda selección', '', mainCss, mainBody, 'class Component extends DCLogic{renderVals(){return {}}}', 1440, H['main@1440'] || 3400));
 fs.writeFileSync('main-vista.html', `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${F}<style>${mainCss}</style></head><body>${mainBody}</body></html>`);
 // ---- índice del canvas ----
 const ix = fs.existsSync('project/canvas.json') ? JSON.parse(fs.readFileSync('project/canvas.json', 'utf8')) : {v: 3, createdOnFiles: {v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z')}};
 ix.title = 'Macte · Landing, segunda selección';
 ix.launch = {view: 'canvas', page: 'portada'};
 ix.pages = [{id: 'portada', name: 'Portada'}];
 ix.boards = {'Main.dc.html': {x: 0, y: 0, w: 1440, h: H['main@1440'] || 3400, title: 'Portada', page: 'portada', expand: 'fill', is_interactive: true}};
 ix.order = ['Main.dc.html'];
 ix.notes = ix.notes || {};
 for (const [pg, m, n, nom, f, ori, tec, idea] of P) {
  if (!listas.includes(pg)) continue;
  const id = pg.replace(/[^A-Za-z0-9_-]/g, '');
  ix.pages.push({id, name: `${n} · ${nom}${tec === '3D' ? ' (3D)' : ''}`});
  ix.boards[`${f}.dc.html`] = {x: 0, y: 0, w: 1440, h: H[`${pg}@1440`] || 6000, title: `${n} · ${nom} · escritorio`, page: id, expand: 'fill', is_interactive: true};
  ix.boards[`${f}-movil.dc.html`] = {x: 1520, y: 0, w: 390, h: H[`${pg}@390`] || 9000, title: `${n} · ${nom} · celular`, page: id, is_interactive: true};
  ix.order.push(`${f}.dc.html`, `${f}-movil.dc.html`);
  ix.notes[`t_${id}`] = {x: 0, y: -320, text: `${n} · ${nom}${tec === '3D' ? ' (3D)' : ''}`, kind: 'title1', maxW: 1910, page: id};
  const nota = fs.existsSync(`notas/${pg}.txt`) ? fs.readFileSync(`notas/${pg}.txt`, 'utf8').trim() : `${ori} · ${tec}\n\n${idea}`;
  ix.notes[`n_${id}`] = {x: 1990, y: 0, w: 380, text: nota, size: 'm', fill: ori === 'Rescatada' ? 'orange' : 'gray', page: id};
 }
 ix.designSystems = ix.designSystems || [];
 fs.writeFileSync('project/canvas.json', JSON.stringify(ix, null, 2));
 console.log('canvas.json', Object.keys(ix.boards).length, 'mesas,', ix.pages.length, 'páginas');
}
