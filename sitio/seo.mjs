// Vista previa, iconos y etiquetas en fondo blanco: node sitio/seo.mjs <carpeta del sitio>
import {inflateSync,deflateSync,crc32} from 'node:zlib';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const out=process.argv[2]||'public',T='Macte · Software legal con IA',D='Lee, ordena y redacta con la forma de trabajar de tu equipo.',U='https://macte.cl/';
mkdirSync(out,{recursive:true});
const baja=async f=>{const r=await fetch('https://raw.githubusercontent.com/Nachoram/macte-landing/6a42b595bb24dbc0a614d5c2987b8c590033f628/marca/01-logo/png/'+f);if(!r.ok)throw Error(f+' '+r.status);return Buffer.from(await r.arrayBuffer())};
const lee=b=>{const w=b.readUInt32BE(16),h=b.readUInt32BE(20),t=[],s=w*4,o=Buffer.alloc(s*h);if(b[24]!==8||b[25]!==6||b[28])throw Error('formato');
for(let p=8;p<b.length;){const l=b.readUInt32BE(p);if(b.toString('latin1',p+4,p+8)==='IDAT')t.push(b.subarray(p+8,p+8+l));p+=12+l}
const d=inflateSync(Buffer.concat(t));
for(let y=0;y<h;y++)for(let x=0,f=d[y*(s+1)];x<s;x++){const i=y*s+x,A=x>3?o[i-4]:0,B=y?o[i-s]:0,C=x>3&&y?o[i-s-4]:0,q=A+B-C,a=Math.abs(q-A),e=Math.abs(q-B),c=Math.abs(q-C);o[i]=d[y*(s+1)+1+x]+[0,A,B,(A+B)>>1,a<=e&&a<=c?A:e<=c?B:C][f]}
return{w,h,o}};
const u=n=>{const v=Buffer.alloc(4);v.writeUInt32BE(n);return v},g=(n,v)=>{const m=Buffer.concat([Buffer.from(n),v]);return Buffer.concat([u(v.length),m,u(crc32(m))])};
// color(x,y) devuelve [r,g,b]
const png=(W,H,color)=>{const z=Buffer.alloc((W*3+1)*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)z.set(color(x,y),y*(W*3+1)+1+x*3);
return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),g('IHDR',Buffer.concat([u(W),u(H),Buffer.from([8,2,0,0,0])])),g('IDAT',deflateSync(z,{level:9})),g('IEND',Buffer.alloc(0))])};
const centra=(l,W,H)=>png(W,H,(x,y)=>{const a=x-((W-l.w)>>1),b=y-((H-l.h)>>1);if(a<0||b<0||a>=l.w||b>=l.h)return[255,255,255];const i=(b*l.w+a)*4,k=l.o[i+3]/255;return[0,1,2].map(c=>Math.round(l.o[i+c]*k+255*(1-k)))});
// La A del logo, en una caja de 1000
const P=[[0,700],[330,0],[660,700],[605,700],[330,116.7],[55,700]].map(([x,y])=>[236+x*.8,230+y*.8]);
const dentro=(x,y)=>{let r=false;for(let i=0,j=5;i<6;j=i++){const[a,b]=P[i],[c,d]=P[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};
const A=n=>png(n,n,(x,y)=>{let k=0;for(let i=0;i<64;i++)k+=dentro((x+(i%8+.5)/8)*1000/n,(y+((i>>3)+.5)/8)*1000/n);k/=64;return[224,67,43].map(c=>Math.round(c*k+255*(1-k)))});
const w=(f,b)=>writeFileSync(out+'/'+f,b);
w('logo-firma.png',centra(lee(await baja('macte-logo-color-400px.png')),424,96));
const v=centra(lee(await baja('macte-logo-color-800px.png')),2000,1050);w('vista-previa.png',v);w('og-image-1200x630.png',v);
w('apple-touch-icon.png',A(180));w('icono-192.png',A(192));
const c=A(48),k=Buffer.alloc(22);k.writeUInt16LE(1,2);k.writeUInt16LE(1,4);k[6]=k[7]=48;k.writeUInt16LE(1,10);k.writeUInt16LE(24,12);k.writeUInt32LE(c.length,14);k.writeUInt32LE(22,18);w('favicon.ico',Buffer.concat([k,c]));
w('favicon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect width="1000" height="1000" rx="180" fill="#fff"/><path d="M${P.map(p=>p.map(n=>+n.toFixed(1)).join(' ')).join('L')}Z" fill="#E0432B"/></svg>`);
w('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${U}sitemap.xml\n`);
w('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${U}</loc></url></urlset>\n`);
const head=`<title>${T}</title>
<meta name="description" content="${D}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/icono-192.png" type="image/png" sizes="192x192">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="canonical" href="${U}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Macte">
<meta property="og:locale" content="es_CL">
<meta property="og:title" content="${T}">
<meta property="og:description" content="${D}">
<meta property="og:url" content="${U}">
<meta property="og:image" content="${U}vista-previa.png">
<meta property="og:image:width" content="2000">
<meta property="og:image:height" content="1050">
<meta property="og:image:alt" content="Logo de Macte">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'Macte',url:U,logo:U+'icono-192.png',description:D,email:'contacto@macte.cl'})}</script>`;
const h=readFileSync(out+'/index.html','utf8'),n=h.replace(/<title>[\s\S]*?<meta name="twitter:card" content="summary_large_image">/,()=>head);
if(n===h)throw Error('Etiquetas no encontradas');
w('index.html',n);console.log('seo listo');
