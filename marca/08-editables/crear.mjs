// Genera los .ai y .psd de los logos desde los SVG del kit.
// Uso: node marca/08-editables/crear.mjs <carpeta node_modules con ag-psd y sharp>
import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const aqui=path.dirname(fileURLToPath(import.meta.url)),marca=path.join(aqui,'..');
const req=createRequire(path.resolve(process.argv[2],'x.js'));const {writePsdBuffer,initializeCanvas}=req('ag-psd');initializeCanvas(()=>{throw Error('sin canvas')},(width,height)=>({width,height,data:new Uint8ClampedArray(width*height*4)}));const sharp=req('sharp');
const n=v=>+v.toFixed(4);
const leer=f=>{const s=fs.readFileSync(f,'utf8'),vb=s.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
 const formas=[...s.matchAll(/<(rect|path)\b([^>]*)>/g)].map(([,t,a])=>{const g=k=>a.match(new RegExp('(?:^|\\s)'+k+'="([^"]*)"'))?.[1];
  const tr=g('transform')?.match(/translate\(([\d.-]+) ([\d.-]+)\) scale\(([\d.]+)\)/)?.slice(1).map(Number)??[0,0,1];
  return {fill:g('fill'),tr,d:t==='rect'?`M0 0 L${g('width')} 0 L${g('width')} ${g('height')} L0 ${g('height')} Z`:g('d'),rect:t==='rect'}});
 return {nombre:path.basename(f,'.svg'),vb,formas}};
const trazo=({d,tr:[tx,ty,k]})=>{const t=d.match(/[A-Za-z]|-?[\d.]+/g);let i=0,c,x=0,y=0,o='';const p=()=>[+t[i++]*k+tx,+t[i++]*k+ty],w=a=>a.map(n).join(' ');
 while(i<t.length){if(/[A-Za-z]/.test(t[i]))c=t[i++];
  if(c==='M'){[x,y]=p();o+=w([x,y])+' m\n';c='L'}else if(c==='L'){[x,y]=p();o+=w([x,y])+' l\n'}
  else if(c==='C'){const a=p(),b=p(),e=p();o+=w([...a,...b,...e])+' c\n';[x,y]=e}
  else if(c==='Q'){const q=p(),e=p();o+=w([x+2/3*(q[0]-x),y+2/3*(q[1]-y),e[0]+2/3*(q[0]-e[0]),e[1]+2/3*(q[1]-e[1]),...e])+' c\n';[x,y]=e}
  else if(c==='Z')o+='h\n';else throw Error('orden SVG no prevista: '+c)}return o};
const rgb=h=>[1,3,5].map(i=>n(parseInt(h.slice(i,i+2),16)/255)).join(' ');
const pdf=(logos,fondo)=>{const obs=[null,null];const kids=[];
 for(const L of logos){const [x,y,w,h]=L.vb,k=1000/w,m=fondo?80:0,W=n(1000+2*m),H=n(h*k+2*m);
  let c='';if(fondo)c+=`q ${rgb(claro(L)?'#111113':'#FFFFFF')} rg 0 0 ${W} ${H} re f Q\n`;
  c+=`q ${n(k)} 0 0 ${n(-k)} ${n(m-x*k)} ${n(H-m+y*k)} cm\n`+L.formas.map(f=>`q ${rgb(f.fill)} rg\n${trazo(f)}f\nQ\n`).join('')+'Q\n';
  const id=obs.length+1;obs.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<<>>/Contents ${id+1} 0 R>>`,`<</Length ${c.length}>>\nstream\n${c}endstream`);kids.push(`${id} 0 R`)}
 obs[0]='<</Type/Catalog/Pages 2 0 R>>';obs[1]=`<</Type/Pages/Count ${kids.length}/Kids[${kids.join(' ')}]>>`;
 let o='%PDF-1.5\n%\xE2\xE3\xCF\xD3\n';const pos=obs.map((b,i)=>{const p=o.length;o+=`${i+1} 0 obj\n${b}\nendobj\n`;return p});
 const xr=o.length;o+=`xref\n0 ${obs.length+1}\n0000000000 65535 f \n`+pos.map(p=>String(p).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${obs.length+1}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF\n`;
 return Buffer.from(o,'latin1')};
const claro=L=>/blanco|hueso|negativo/.test(L.nombre)&&!/app/.test(L.nombre);
const pixeles=async(L,fs_,W,H)=>{const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${L.vb.join(' ')}" width="${W}" height="${H}">${fs_.map(f=>`<path transform="translate(${f.tr[0]} ${f.tr[1]}) scale(${f.tr[2]})" d="${f.d}" fill="${f.fill}"/>`).join('')}</svg>`;
 const {data}=await sharp(Buffer.from(s)).resize(W,H,{fit:'fill'}).ensureAlpha().raw().toBuffer({resolveWithObject:true});return {width:W,height:H,data:new Uint8ClampedArray(data)}};
const plano=(W,H,h)=>{const d=new Uint8ClampedArray(W*H*4),c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));for(let i=0;i<d.length;i+=4){d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255}return {width:W,height:H,data:d}};
const svgs=['01-logo/svg','02-icono/svg'].flatMap(d=>fs.readdirSync(path.join(marca,d)).filter(f=>f.endsWith('.svg')).map(f=>leer(path.join(marca,d,f))));
for(const d of ['ai','psd'])fs.mkdirSync(path.join(aqui,d),{recursive:true});
for(const L of svgs){
 fs.writeFileSync(path.join(aqui,'ai',L.nombre+'.ai'),pdf([L]));
 const icono=/icono/.test(L.nombre),W=icono?2048:4000,H=Math.round(W*L.vb[3]/L.vb[2]),v=L.formas.filter(f=>!f.rect),r=L.formas.find(f=>f.rect);
 const capas=[{name:r?'Fondo':'Fondo de referencia',hidden:!r,imageData:plano(W,H,r?r.fill:claro(L)?'#111113':'#FFFFFF')}];
 const nombres=icono?['A']:['MCTE','A','Legal Automation'];if(v.length>nombres.length)throw Error('formas de más en '+L.nombre);
 for(let i=0;i<v.length;i++)capas.push({name:nombres[i],imageData:await pixeles(L,[v[i]],W,H)});
 fs.writeFileSync(path.join(aqui,'psd',L.nombre+'.psd'),writePsdBuffer({width:W,height:H,imageResources:{resolutionInfo:{horizontalResolution:300,horizontalResolutionUnit:'PPI',widthUnit:'Inches',verticalResolution:300,verticalResolutionUnit:'PPI',heightUnit:'Inches'}},imageData:await pixeles(L,L.formas,W,H),children:capas},{trimImageData:true}));
}
fs.writeFileSync(path.join(aqui,'macte-logos-todos.ai'),pdf(svgs,true));
fs.copyFileSync(path.join(marca,'Macte-manual-de-marca.pdf'),path.join(aqui,'Macte-manual-de-marca.ai'));
console.log(svgs.length,'logos');
