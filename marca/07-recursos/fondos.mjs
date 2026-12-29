// Fondos para reuniones virtuales (1920 × 1080): la imagen queda a los lados y el centro libre para la persona.
import fs from 'fs';import os from 'os';import path from 'path';import {execFileSync} from 'child_process';import {fileURLToPath,pathToFileURL} from 'url';
const AQ=path.dirname(fileURLToPath(import.meta.url)),RZ=path.join(AQ,'../..'),OUT=AQ+'/fondos-reunion',CHROME=process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe';
const u=p=>pathToFileURL(path.join(RZ,p)).href,LG=n=>u({claro:'marca/01-logo/svg/macte-logo-color.svg',oscuro:'marca/01-logo/svg/macte-logo-negativo.svg'}[n]);
// el trazo va más grueso que en la web para que resista la compresión de la cámara
const tz=(n,c)=>'data:image/svg+xml,'+encodeURIComponent(fs.readFileSync(`${RZ}/marca/06-trazos/macte-trazo-${n}-${c}.svg`,'utf8').replace(/stroke-width="[^"]*"/g,'stroke-width="4.5"'));
const F=[
 ['trazo-claro','#F3F1EC','claro',`<img src="${tz('a-contorno','bermellon')}" style="height:760px;left:1130px;top:200px">`],
 ['trazo-noche','#111113','oscuro',`<img src="${tz('a-contorno','bermellon-claro')}" style="height:760px;left:1130px;top:200px">`],
 ['trazo-hojas','#F3F1EC','claro',`<img src="${tz('hojas-litigacion','bermellon')}" style="width:560px;left:1310px;bottom:90px">`],
 ['trazo-firma-noche','#111113','oscuro',`<img src="${tz('firma','bermellon-claro')}" style="width:520px;left:1330px;bottom:110px">`],
 ['cumbre','#E9E7E0','claro',`<img src="${u('propuestas/img/hero.jpg')}" style="width:2200px;left:-90px;top:-150px">`],
 ['cumbre-noche','#111113','oscuro',`<img src="${u('propuestas/img/noche.jpg')}" style="width:3100px;left:0;top:-420px">`],
 ['sala-dia','#D8D2C4','claro',`<img src="${u('propuestas/img/manana.jpg')}" style="width:3000px;left:-20px;top:-500px">`],
 ['sala-noche','#0b0909','oscuro',`<img src="${u('propuestas/img/sala_noche.jpg')}" style="width:3000px;left:0;top:-500px">`],
];
fs.mkdirSync(OUT,{recursive:true});const T=fs.mkdtempSync(path.join(os.tmpdir(),'fondos-'));
for(const [n,bg,l,h] of F){fs.writeFileSync(T+'/f.html',`<body style="margin:0;background:${bg};overflow:hidden"><style>img{position:absolute}</style>${h}<img src="${LG(l)}" style="left:72px;top:64px;width:230px">`);
 execFileSync(CHROME,['--headless=new','--hide-scrollbars','--allow-file-access-from-files','--force-color-profile=srgb','--user-data-dir='+T+'/p','--window-size=1920,1080','--screenshot='+`${OUT}/macte-fondo-${n}.png`,pathToFileURL(T+'/f.html').href],{stdio:'ignore'});if(!fs.existsSync(`${OUT}/macte-fondo-${n}.png`))throw Error('no salió '+n);}
console.log(F.length+' fondos');
