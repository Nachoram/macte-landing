// Genera una página por propuesta (<nombre>.html) y el visor (index.html). Uso: node build.mjs
import fs from 'fs'; import {CSS} from '../propuestas/src/base.mjs';
// Las seis de la familia Trazo que siguen en carrera; el resto queda completo, como material gráfico
const D=[['hilo','s18','1 · Hilo'],['trazo-bermellon','s36','2 · Trazo'],['cauce','s21','3 · Cauce'],['a-la-par','s33','4 · A la par','Nuevas'],['eco','s34','5 · Eco'],['angulo','s35','6 · Ángulo'],
 ['trazo','s9','Trazo negro','Material gráfico'],['horizonte','s19','Horizonte'],['pliegue','s20','Pliegue'],['pluma','s22','Pluma'],['renglon','s23','Renglón'],['cuerda','s24','Cuerda'],['relieve','s25','Relieve'],['molde','s26','Molde'],['fiel','s27','Fiel'],['sello','s28','Sello'],['nudo','s29','Nudo'],['signo','s30','Signo'],['mesa','s31','Mesa'],['capas','s32','Capas'],
 ['telon','s1','Telón'],['prisma','s2','Prisma'],['al-margen','s3','Al margen'],['hojas','s6','Hojas (3D)'],['cotas','s10','Cotas'],['lente','s11','Lente'],['armado','s12','Armado'],['manifiesto','s13','Manifiesto'],['punto','s14','Punto'],['corte','s15','Corte'],['taller','s16','Taller (3D)'],['umbral','s17','Umbral (3D)']];
const F='<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;600&display=swap">';
// dentro del visor los enlaces externos (correo, WhatsApp) no navegan; abiertas solas, sí
const guardia="if(window.top!==window.self)document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(a&&!a.getAttribute('href').startsWith('#'))e.preventDefault()},true);";
// node build.mjs s3 s4 → genera solo esas páginas (sin tocar el visor)
const solo=process.argv.slice(2), listas=[];
for(const [f,m,t,g] of D){
 if(solo.length&&!solo.includes(m))continue;
 if(!fs.existsSync(`src/${m}.mjs`)){console.log('falta',m);continue}
 let d; try{d=(await import(`./src/${m}.mjs`)).default}catch(e){console.log('ERROR en',m,e.message);continue}
 const js=d.js||'class Component extends DCLogic{renderVals(){return {}}}';
 try{new Function('DCLogic',js+';return Component')}catch(e){console.log('ERROR de sintaxis en el js de',m,e.message);continue}
 const b=d.html.replace(/ref="\{\{ (\w+) \}\}"/g,'data-ref="$1"');
 fs.writeFileSync(`${f}.html`,`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Macte · ${t}</title>${F}${d.three?'<script src="vendor/three.min.js"></script>':''}<style>${CSS}\n${d.css}</style></head><body>${b}<script>${guardia}class DCLogic{constructor(p){this.props=p||{};this.state={}}setState(){}};${js};{const k=new Component({}),v=k.renderVals();document.querySelectorAll('[data-ref]').forEach(e=>v[e.dataset.ref]&&v[e.dataset.ref](e));k.componentDidMount&&k.componentDidMount()}</script></body></html>`);
 listas.push([f,t,g]); console.log(f,b.length,d.css.length,js.length);
}
if(solo.length)process.exit(0);
const desc='Visor de las seis landings de Macte que siguen en carrera, Hilo, Trazo, Cauce, A la par, Eco y Ángulo, más las otras propuestas, que quedan como material gráfico. Se elige una arriba y se recorre completa, en tamaño de escritorio o de celular.';
fs.writeFileSync('index.html',`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Macte: selección de propuestas</title><meta name="claude:search" content="${desc}"><meta name="viewport" content="width=device-width, initial-scale=1">${F}
<style>*{box-sizing:border-box}html,body{margin:0;height:100%}body{display:flex;flex-direction:column;background:#E6E3DA;font:400 16px/1.3 Manrope,system-ui,sans-serif;color:#111113}
header{display:flex;gap:8px 20px;align-items:center;justify-content:space-between;background:#111113;color:#F3F1EC;padding:8px 12px}
nav{display:flex;gap:4px;overflow-x:auto;min-width:0;scrollbar-width:none}nav a{flex:none;color:#F3F1EC;text-decoration:none;min-height:44px;display:flex;align-items:center;padding:0 14px;border-radius:999px}nav a:hover{background:#2c2c2f}nav a[aria-current]{background:#F3F1EC;color:#111113;font-weight:600}
nav span{flex:none;align-self:center;margin-left:12px;padding:0 6px 0 16px;border-left:1px solid #57565a;color:#A5A3A0;font-size:14px}
.mo{display:flex;flex:none;border:1px solid #57565a;border-radius:999px;padding:2px}button{font:inherit;color:#F3F1EC;background:none;border:0;min-height:40px;padding:0 14px;border-radius:999px;cursor:pointer}button[aria-pressed=true]{background:#F3F1EC;color:#111113;font-weight:600}
:focus-visible{outline:2px solid #FF6A4D;outline-offset:2px}
main{flex:1;min-height:0;position:relative;overflow:hidden}iframe{position:absolute;top:0;left:0;border:0;transform-origin:0 0;background:#F3F1EC}
@media(max-width:760px){header{flex-wrap:wrap}nav{width:100%}.mo{width:100%}.mo button{flex:1}}</style></head><body>
<header><nav aria-label="Propuestas">${listas.map(([f,t,g])=>`${g?`<span>${g}</span>`:''}<a href="#${f}">${t}</a>`).join('')}</nav><div class="mo" role="group" aria-label="Tamaño"><button id="esc" type="button">Escritorio</button><button id="cel" type="button">Celular</button></div></header>
<main id="m"><iframe id="v" title="Propuesta"></iframe></main>
<script>{const $=i=>document.getElementById(i),v=$('v'),m=$('m'),L=[...document.querySelectorAll('nav a')],ids=L.map(a=>a.hash.slice(1));let cel=innerWidth<600,act='';
const med=()=>{const W=m.clientWidth,H=m.clientHeight,w=cel?Math.min(390,W):Math.max(1440,W),k=Math.min(1,W/w);v.style.width=w+'px';v.style.height=H/k+'px';v.style.transform='translateX('+Math.max(0,(W-w*k)/2)+'px) scale('+k+')';$('esc').setAttribute('aria-pressed',!cel);$('cel').setAttribute('aria-pressed',cel)};
const ir=()=>{const h=ids.includes(location.hash.slice(1))?location.hash.slice(1):ids[0];if(!h||h===act)return;act=h;v.src=h+'.html';L.forEach((a,i)=>{if(ids[i]===h){a.setAttribute('aria-current','page');v.title=a.textContent;a.scrollIntoView({block:'nearest',inline:'nearest'})}else a.removeAttribute('aria-current')})};
$('esc').onclick=()=>{cel=false;med()};$('cel').onclick=()=>{cel=true;med()};const ob=new ResizeObserver(med);ob.observe(m);addEventListener('hashchange',ir);med();ir()}</script></body></html>`);
