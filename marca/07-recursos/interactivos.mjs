// Genera interactivos/<id>.html: la página de origen con una sola pieza visible, a pantalla completa.
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {recursos} from './recursos.mjs';
const AQ=path.dirname(fileURLToPath(import.meta.url)),RZ=path.join(AQ,'../..'),OUT=AQ+'/interactivos';
const FF=[[300,'Light'],[400,'Regular'],[600,'SemiBold']].map(([w,n])=>`@font-face{font-family:Manrope;font-weight:${w};src:url(../../05-tipografias/Manrope-${n}.ttf)}`).join('');
const DOM={ // piezas que son HTML y no lienzo: tamaño y posición en una pantalla de 1920 × 1080, escaladas al ancho
'respaldo-escrito':'.mesa{width:1380px!important;grid-template-columns:minmax(0,1fr) 430px!important;column-gap:170px!important;padding:0!important}.ld,.ld *{display:none!important}.hoja{padding:52px 64px 60px!important;font-size:21px!important}',
'expediente-banco':'.exp{width:1300px!important;margin:0!important}.pl article{font-size:22px!important}',
};
const CENTRO=(sel,x)=>`<script>{const e=document.querySelector('${sel}'),f=()=>{const k=Math.min(innerWidth/1920,innerHeight/1080)*${x.id==='respaldo-escrito'?1.16:1.27};e.style.setProperty('position','fixed','important');e.style.left='50%';e.style.top='50%';e.style.transform='translate(-50%,-50%) scale('+k+')'};f();addEventListener('resize',f)}</script>`;
const trazo=(id)=>{const no=id.endsWith('noche'),col=no?'bermellon-claro':'bermellon',O=['enredo','pila','archivo-ordena','bucle-automatiza','cumbre-crece','hojas-litigacion','casa-carpeta-titulos','firma','a-contorno'];
 const sv=O.map(n=>fs.readFileSync(`${RZ}/marca/06-trazos/macte-trazo-${n}-${col}.svg`,'utf8').replace(/ vector-effect="[^"]*"/g,'').replace(/stroke-width="[^"]*"/g,'stroke-width="0"').trim());
 return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Macte · ${id}</title><style>html,body{margin:0;height:100%;overflow:hidden;background:${no?'#111113':'#F3F1EC'}}svg{position:fixed;left:50%;top:50%;width:46vw;height:56vh;transform:translate(-50%,-50%);overflow:visible;opacity:0}</style></head><body>${sv.join('\n')}
<script>{const S=[...document.querySelectorAll('svg')],D=2,L=[];const med=()=>S.forEach((s,i)=>{const vb=s.viewBox.baseVal,k=Math.min(s.clientWidth/vb.width,s.clientHeight/vb.height)||1;L[i]=[...s.querySelectorAll('path')].map(p=>{const l=p.getTotalLength();p.style.strokeWidth=Math.max(2,innerWidth*.0021)/k;p.style.strokeDasharray=l;return [p,l]})});med();addEventListener('resize',med);
const e=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,q=matchMedia('(prefers-reduced-motion: reduce)').matches;let t0=null;
const f=t=>{if(t0===null)t0=t;const T=q?8*D+1.2:((t-t0)/1000)%(S.length*D),n=Math.floor(T/D),u=T%D/D;S.forEach((s,i)=>{s.style.opacity=i===n?1:0});const en=e(Math.min(1,u/.55)),sa=e(Math.max(0,(u-.72)/.28)),Q=L[n],tot=Q.reduce((a,b)=>a+b[1],0);let ac=0;Q.forEach(([p,l])=>{const a=Math.max(0,Math.min(1,(sa*tot-ac)/l)),b=Math.max(0,Math.min(1,(en*tot-ac)/l));p.style.strokeDasharray='0 '+a*l+' '+Math.max(0,(b-a)*l)+' '+(l*2);p.style.visibility=b-a<.0005?'hidden':'visible';ac+=l});if(!q)requestAnimationFrame(f)};requestAnimationFrame(f)}</script></body></html>`};
fs.mkdirSync(OUT+'/lib',{recursive:true});
for(const x of recursos){
 let h;if(!x.f)h=trazo(x.id);else{
  h=fs.readFileSync(path.join(RZ,x.f),'utf8');const sel=x.s||`[data-ref="${x.r}"]`;if(x.r&&!h.includes(`data-ref="${x.r}"`))throw Error(x.id+': no existe el lienzo '+x.r);
  for(const [a,b] of x.rep||[]){if(!h.includes(a))throw Error(x.id+': no encontré «'+a.slice(0,60)+'»');h=h.split(a).join(b)}
  h=h.replace(/<title>[^<]*<\/title>/,`<title>Macte · ${x.id}</title>`).replace(/<link[^>]*(preconnect|fonts.googleapis)[^>]*>/g,'').replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','lib/three.min.js');
  const centro=!!DOM[x.id],full=`position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;max-width:none!important;max-height:none!important;margin:0!important;aspect-ratio:auto!important;z-index:2147483000`;
  const st=`<style>${FF}html,body{margin:0;height:100%;overflow:hidden!important;background:${x.bg}!important}body *{visibility:hidden}${sel}{visibility:visible}${x.dom?`${sel} *{visibility:inherit}`:''}${centro?DOM[x.id]:`${sel}{${full};${x.css||''}}`}${x.extra||''}</style>`;
  h=h.replace('</head>',st+'</head>');if(centro)h=h.replace('</body>',CENTRO(sel,x)+'</body>');
 }
 fs.writeFileSync(`${OUT}/${x.id}.html`,h);
}
console.log(recursos.length+' interactivos');
