// Genera el canvas de diseño «Macte · Landing, segunda selección»: project/canvas.json, la portada (Main.dc.html)
// y, por cada landing y por cada pieza de material gráfico, dos mesas de trabajo por propuesta (escritorio y celular). Uso: node canvas.mjs
// Las alturas salen de alturas-canvas.json (las mide medir.mjs). THREE_URL es el asset de Three.js subido al canvas.
import fs from 'fs'; import {CSS, logo} from '../propuestas/src/base.mjs';
const THREE_URL = '/_blob/c82225203c0a8ea88a6ccf08772baec4';
export const P = [
 // [página, módulo, n.º (solo las landings), nombre, archivo, grupo, técnica, idea]
 ['hilo','s18',1,'Hilo','Hilo','Landing','2D','Un hilo que se sigue leyendo: subraya la palabra que importa y no necesita dibujos.'],
 ['trazo-bermellon','s36',2,'Trazo','TrazoBermellon','Landing','2D','Un solo trazo bermellón recorre la página, del enredo a la firma del abogado.'],
 ['cauce','s21',3,'Cauce','Cauce','Landing','2D','Muchas líneas llegan enredadas y bajan juntas por un solo cauce. La versión de noche.'],
 ['a-la-par','s33',4,'A la par','ALaPar','Landing','2D','Dos líneas: tu equipo y el sistema. Se encuentran arriba, bajan juntas y entre las dos dibujan la A.'],
 ['eco','s34',5,'Eco','Eco','Landing','2D','Una línea va adelante y veinticuatro la repiten, igual y un poco después. De noche.'],
 ['angulo','s35',6,'Ángulo','Angulo','Landing','2D','Un alambre que de lado es un enredo. Al girar, se lee: una hoja, un sobre, una casa.'],
 ['trazo','s9',0,'Trazo negro','Trazo','Material','2D','La primera Trazo, con la línea en negro. El color aparece recién al final, en la A.'],
 ['horizonte','s19',0,'Horizonte','Horizonte','Material','2D','Una línea de borde a borde que pasa del ruido a la calma. La A se levanta del horizonte.'],
 ['pliegue','s20',0,'Pliegue','Pliegue','Material','2D','Una hoja que se dobla mientras lees. Doblada y vista de frente, es la A.'],
 ['pluma','s22',0,'Pluma','Pluma','Material','2D','La línea con mano: caligrafía que se carga al bajar y se afina al subir, hasta la firma.'],
 ['renglon','s23',0,'Renglón','Renglon','Material','2D','La página entera está rayada, y las líneas se abren para dejar pasar cada texto.'],
 ['cuerda','s24',0,'Cuerda','Cuerda','Material','2D','Catorce cuerdas de gruesa a fina, sobre negro. Sueltas al principio, afinadas al final.'],
 ['relieve','s25',0,'Relieve','Relieve','Material','2D','Un mapa de curvas de nivel que se mueve despacio y rodea cada texto como una isla.'],
 ['molde','s26',0,'Molde','Molde','Material','2D','La mesa del sastre: moldes, huincha, puntadas y tijera. Lo hecho a la medida, literal.'],
 ['fiel','s27',0,'Fiel','Fiel','Material','2D','Una balanza reducida a lo mínimo: una línea, planos y círculos que buscan el equilibrio.'],
 ['sello','s28',0,'Sello','Sello','Material','2D','El dibujo de los billetes y las escrituras: rosetas y orlas que nadie puede copiar.'],
 ['nudo','s29',0,'Nudo','Nudo','Material','2D','Una cuerda gruesa con un nudo que se suelta mientras bajas. La más gráfica.'],
 ['signo','s30',0,'Signo','Signo','Material','2D','Pantalla partida. A la izquierda, un signo de puntuación enorme que se transforma en el siguiente.'],
 ['mesa','s31',0,'Mesa','Mesa','Material','2D','Un escritorio visto de frente, de la mañana a la noche. La cubierta es la línea.'],
 ['capas','s32',0,'Capas','Capas','Material','2D','Hojas a pantalla completa que se apilan una sobre otra. Letra enorme, solo rectas.'],
 ['telon','s1',0,'Telón','Telon','Material','2D','Trazos sueltos que se ordenan en la A.'],
 ['prisma','s2',0,'Prisma','Prisma','Material','2D','El desorden choca con la A y sale ordenado.'],
 ['al-margen','s3',0,'Al margen','AlMargen','Material','2D','Nuestro propio texto, subrayado, y los agentes en vivo.'],
 ['hojas','s6',0,'Hojas','Hojas','Material','3D','Hojas en 3D que giran en torno a la A.'],
 ['cotas','s10',0,'Cotas','Cotas','Material','2D','Un plano que mide tu proceso antes de construir.'],
 ['lente','s11',0,'Lente','Lente','Material','2D','Bajo el lente, el documento se vuelve datos.'],
 ['armado','s12',0,'Armado','Armado','Material','2D','Marcas qué se repite y ves armarse tu sistema.'],
 ['manifiesto','s13',0,'Manifiesto','Manifiesto','Material','2D','Una afirmación por pantalla.'],
 ['punto','s14',0,'Punto','Punto','Material','2D','Cada punto, un trámite que vuelve resuelto.'],
 ['corte','s15',0,'Corte','Corte','Material','2D','Antes y después, separados por el ángulo de la A.'],
 ['taller','s16',0,'Taller','Taller','Material','3D','Piezas sueltas que se ensamblan en una obra precisa.'],
 ['umbral','s17',0,'Umbral','Umbral','Material','3D','La A como umbral de luz que se cruza.'],
];
export const rotulo = ([, , n, nom, , grupo, tec]) => `${n || grupo} · ${nom}${tec === '3D' ? ' (3D)' : ''}`;
const F = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;600&display=swap">';
const doc = (t, head, css, body, js, w, h) => `<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${t}</title>\n<script src="./support.js"></script>\n${head}</head>\n<body>\n<x-dc>\n<helmet>\n${F}\n<style>\n${css}\n</style>\n</helmet>\n${body}\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>\n${js}\n</script>\n</body>\n</html>\n`;

if (process.argv[1] && process.argv[1].endsWith('canvas.mjs')) {
 const H = fs.existsSync('alturas-canvas.json') ? JSON.parse(fs.readFileSync('alturas-canvas.json', 'utf8')) : {};
 const solo = process.argv.slice(2);
 fs.mkdirSync('project', {recursive: true});
 const listas = [];
 for (const p of P) {
  const [pg, m, , , f] = p;
  if (solo.includes('--portada') || !fs.existsSync(`src/${m}.mjs`)) { if (!solo.includes('--portada')) console.log('falta', m); continue; }
  listas.push(pg);
  if (solo.length && !solo.includes(m)) continue;
  const d = (await import(`./src/${m}.mjs`)).default;
  const js = d.js || 'class Component extends DCLogic{renderVals(){return {}}}';
  const head = d.three ? `<script src="${THREE_URL}"></script>\n` : '';
  const css = CSS + '\n' + d.css;
  if (/\{\{(?! \w+ \}\})/.test(d.html)) console.log('OJO: {{ suelto en', m);
  const t = `Macte · ${rotulo(p)}`;
  fs.writeFileSync(`project/${f}.dc.html`, doc(t, head, css, d.html, js, 1440, H[`${pg}@1440`] || 6000));
  fs.writeFileSync(`project/${f}-movil.dc.html`, doc(t + ' · celular', head, css, d.html, js, 390, H[`${pg}@390`] || 9000));
  console.log(f, d.html.length + css.length + js.length);
 }
 // ---- portada: las tres nuevas, las tres que quedaron y el material gráfico ----
 const MIN = fs.existsSync('miniaturas.json') ? JSON.parse(fs.readFileSync('miniaturas.json', 'utf8')) : {};
 const tapa = (pg, n) => MIN[pg] ? `<img src="${MIN[pg]}" alt="">` : (n ? `<span class="nn">${n}</span>` : '');
 const tiles = (cual) => P.filter(cual).map(([pg, , n, nom, f, , , idea]) => `<a class="t" href="${f}.dc.html"><div class="im" aria-hidden="true">${tapa(pg, n)}</div><div class="tx"><p class="mt">${n}</p><h3>${nom}</h3><p>${idea}</p></div></a>`).join('\n');
 const material = P.filter((p) => p[5] === 'Material').map(([pg, , , nom, f, , tec, idea]) => `<a class="t" href="${f}.dc.html"><div class="im" aria-hidden="true">${tapa(pg)}</div><h3>${nom}${tec === '3D' ? ' (3D)' : ''}</h3><p>${idea}</p></a>`).join('\n');
 const mainCss = `*{box-sizing:border-box;margin:0;padding:0}body{background:#F3F1EC;color:#111113;font:400 17px/1.5 Manrope,system-ui,sans-serif}
.w{max-width:1280px;margin:0 auto;padding:0 48px}.logo{height:22px;width:auto;display:block}
.top{display:flex;justify-content:space-between;align-items:center;padding:40px 0;border-bottom:1px solid #D9D5CA;font-size:14px;color:#6B6A68;gap:16px;flex-wrap:wrap}
.hero{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;padding:120px 0 104px}
.hero h1{grid-column:1/10;font-weight:300;font-size:104px;line-height:.98;letter-spacing:-.045em}
.hero .ld{grid-column:1/7;margin-top:40px;font-size:19px;max-width:34em}.hero .ix{grid-column:9/13;margin-top:40px;align-self:end;font-size:14px;color:#6B6A68;border-top:1px solid #111113;padding-top:16px}
.k{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
.sb{font-weight:300;font-size:40px;line-height:1.05;letter-spacing:-.03em;padding:20px 0 40px;border-top:1px solid #111113}.gr.g3{grid-template-columns:repeat(3,minmax(0,1fr));gap:56px 24px}.g3 .t h3{font-size:20px}
.gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:72px 32px;padding-bottom:144px}
.mg{padding:120px 0 128px}.mg h2{font-weight:300;font-size:56px;line-height:1.02;letter-spacing:-.035em}.mg>p{margin-top:16px;max-width:34em;color:#6B6A68}.mg .ch{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:40px 24px;margin-top:56px}.mg .t h3{margin-top:14px;font-size:17px}.mg .t p{margin-top:2px;font-size:15px;line-height:1.4;color:#6B6A68}
.t{display:block;color:inherit;text-decoration:none}.t:focus-visible{outline:2px solid #E0432B;outline-offset:6px}
.im{aspect-ratio:16/10;background:#E6E3DA;position:relative;overflow:hidden}.im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top}
.nn{position:absolute;left:24px;bottom:12px;font-weight:300;font-size:120px;line-height:1;letter-spacing:-.05em;color:#111113}
.t .mt{margin-top:20px;font-size:14px;font-weight:600;color:#6B6A68}
.t h3{margin-top:2px;font-weight:600;font-size:26px;letter-spacing:-.01em}.t .tx>p:last-child{margin-top:6px;color:#111113;max-width:28em}
.rg{background:#111113;color:#F3F1EC;padding:120px 0}.rg h2{font-weight:300;font-size:56px;line-height:1.02;letter-spacing:-.035em;max-width:14em}
.rg ul{list-style:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:32px;margin-top:72px}.rg li{border-top:1px solid #6B6A68;padding-top:20px}.rg b{display:block;font-weight:600;font-size:18px}.rg li span{display:block;margin-top:8px;color:#A5A3A0;font-size:16px}
.pe{padding:72px 0 88px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:24px}.pe h2{grid-column:1/5;font-weight:300;font-size:32px;letter-spacing:-.02em;line-height:1.1}.pe ul{grid-column:6/13;list-style:none}.pe li{padding:14px 0;border-top:1px solid #D9D5CA}
@media(max-width:860px){.w{padding:0 20px}.hero{padding:72px 0 64px}.hero h1,.hero .ld,.hero .ix{grid-column:1/-1}.hero h1{font-size:52px}.gr,.gr.g3{grid-template-columns:1fr;gap:48px}.mg{padding:80px 0}.mg h2{font-size:40px}.mg .ch{grid-template-columns:repeat(2,minmax(0,1fr))}.rg{padding:80px 0}.rg h2{font-size:40px}.rg ul{grid-template-columns:1fr}.pe h2,.pe ul{grid-column:1/-1}.nn{font-size:88px}}`;
 const mainBody = `<div>
<div class="w"><header class="top">${logo('#111113', '#E0432B')}<span>Landing · Familia Trazo · 28 de diciembre de 2026</span></header>
<section class="hero"><h1>Seis landings,<br>una sola línea.</h1><p class="ld">Quedaron Hilo, Trazo y Cauce. Las tres hacen lo mismo: una línea continua baja contigo desde la portada, parte en desorden y termina en la A. A la par, Eco y Ángulo siguen por ahí, cada una con otra manera de contar cómo se ordena el trabajo.</p><p class="ix">Cada landing tiene su página en este canvas, con escritorio y celular lado a lado. Toca una para recorrerla. Las demás propuestas siguen acá, completas, como material gráfico.</p></section>
<h2 class="sb">Las tres nuevas</h2>
<div class="gr g3">
${tiles((p) => p[2] > 3)}
</div>
<h2 class="sb">Las tres que quedaron</h2>
<div class="gr g3">
${tiles((p) => p[2] && p[2] < 4)}
</div></div>
<section class="rg"><div class="w"><h2>Lo que comparten las seis.</h2><ul>
<li><b>Fluida</b><span>El movimiento sigue a la lectura: avanza al bajar, llega un poco después y nunca apura.</span></li>
<li><b>Acompaña</b><span>La línea señala lo que se está diciendo. Ordena, automatiza, crece: se entiende sin explicarlo.</span></li>
<li><b>Simple</b><span>Una sola idea por página, una letra, mucho aire. El bermellón se guarda para lo que importa.</span></li>
<li><b>No distrae</b><span>Nada pasa por encima del texto chico. La A aparece como gesto una sola vez, al final.</span></li>
</ul></div></section>
<div class="w"><section class="mg"><h2>Material gráfico.</h2><p>Las otras veintiséis salen de la carrera, pero quedan enteras y a mano: sus dibujos, escenas y animaciones sirven para redes, presentaciones o piezas sueltas.</p><div class="ch">
${material}
</div></section></div>
<div class="w"><section class="pe"><h2>Pendiente antes de llevar una al sitio</h2><ul>
<li>Dominio y correo definitivos, y la herramienta real para agendar 30 minutos.</li>
<li>Eslogan: Software Factory Legal o Legal Automation. Primero la estética, después el texto.</li>
<li>Confirmar que «Pagas cuando el sistema ya funciona en tu equipo» calza con el cobro real.</li>
<li>Elegir una de las seis, o qué partes de cada una se juntan.</li>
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
 for (const p of P) {
  const [pg, , , , f, grupo, tec, idea] = p, rot = rotulo(p);
  if (!listas.includes(pg)) continue;
  const id = pg.replace(/[^A-Za-z0-9_-]/g, '');
  ix.pages.push({id, name: rot});
  ix.boards[`${f}.dc.html`] = {x: 0, y: 0, w: 1440, h: H[`${pg}@1440`] || 6000, title: `${rot} · escritorio`, page: id, expand: 'fill', is_interactive: true};
  ix.boards[`${f}-movil.dc.html`] = {x: 1520, y: 0, w: 390, h: Math.min(8000, H[`${pg}@390`] || 8000), title: `${rot} · celular`, page: id, is_interactive: true};
  ix.order.push(`${f}.dc.html`, `${f}-movil.dc.html`);
  ix.notes[`t_${id}`] = {x: 0, y: -320, text: rot, kind: 'title1', maxW: 1910, page: id};
  const nota = fs.existsSync(`notas/${pg}.txt`) ? fs.readFileSync(`notas/${pg}.txt`, 'utf8').trim() : `${grupo} · ${tec}\n\n${idea}`;
  ix.notes[`n_${id}`] = {x: 1990, y: 0, w: 380, text: nota, size: 'm', fill: grupo === 'Landing' ? 'orange' : 'gray', page: id};
 }
 // lo que alguien haya agregado a mano en el canvas (formas, notas) se conserva
 if (ix.noteOrder) ix.noteOrder = [...new Set([...ix.noteOrder, ...Object.keys(ix.notes)])];
 ix.designSystems = ix.designSystems || [];
 fs.writeFileSync('project/canvas.json', JSON.stringify(ix, null, 2));
 console.log('canvas.json', Object.keys(ix.boards).length, 'mesas,', ix.pages.length, 'páginas');
}
