// Arma sitio/publico desde la landing elegida: node sitio/preparar.mjs <trazo-bermellon.html> [https://dominio]
import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
const [,,src,url='']=process.argv, out='sitio/publico', web='marca/03-web';
if(!src) throw Error('Falta la ruta de la landing');
mkdirSync(out,{recursive:true});
const t='Macte · Software con IA para equipos legales', d='Diseñamos el sistema con IA que tu equipo legal necesita: lee, ordena y redacta, con tu flujo, tus plantillas y tus reglas.';
const head=`<title>${t}</title>
<meta name="description" content="${d}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CL">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
${url?`<link rel="canonical" href="${url}/">\n<meta property="og:url" content="${url}/">\n`:''}<meta property="og:image" content="${url}/og-image-1200x630.png">
<meta name="twitter:card" content="summary_large_image">`;
let h=readFileSync(src,'utf8');
if((h.match(/<title>[^<]*<\/title>/g)||[]).length!==1) throw Error('Título no encontrado');
h=h.replace(/<title>[^<]*<\/title>/,()=>head);
const viejo='contacto@lex-ai.cl';
if(!h.includes(viejo)) throw Error('Correo no encontrado');
h=h.replaceAll(viejo,'contacto@macte.cl');
writeFileSync(out+'/index.html',h);
for(const f of ['favicon.svg','favicon.ico','apple-touch-icon.png','og-image-1200x630.png']) copyFileSync(`${web}/${f}`,`${out}/${f}`);
copyFileSync('sitio/firma/whatsapp.png',out+'/whatsapp.png');
process.argv[2]=out;
await import('./seo.mjs');
console.log('listo',out);
