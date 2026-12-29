// Capturas de la landing elegida para el manual, con el dibujo terminado (movimiento reducido).
// Uso, desde esta carpeta: node capturas.mjs <ruta a trazo-bermellon.html>
import fs from 'fs';import os from 'os';import path from 'path';import {spawn} from 'child_process';import {fileURLToPath} from 'url';
const src=path.resolve(process.argv[2]);process.chdir(path.dirname(fileURLToPath(import.meta.url)));
const d=fs.mkdtempSync(path.join(os.tmpdir(),'capturas-')),sl=m=>new Promise(r=>setTimeout(r,m));
const ch=spawn(process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--hide-scrollbars','--no-first-run','--remote-debugging-port=0','--user-data-dir='+d,'about:blank'],{stdio:'ignore'});
let port;for(let i=0;i<60&&!port;i++){await sl(200);try{port=fs.readFileSync(d+'/DevToolsActivePort','utf8').split('\n')[0]}catch{}}
await sl(500);const t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.type==='page');
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const q={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(q[m.id])q[m.id](m)};
const send=(method,params={})=>new Promise(r=>{q[++id]=r;ws.send(JSON.stringify({id,method,params}))});
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
for(const [n,w,h,k,todo] of [['portada-web',1440,900,1.4,0],['pagina-web',1440,900,1,1],['pagina-cel',390,844,2,1]]){
 await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:k,mobile:w<600});
 await send('Page.navigate',{url:'file:///'+src.replace(/\\/g,'/')});await sl(2500);
 const e=(await send('Runtime.evaluate',{returnByValue:true,expression:`({h:document.documentElement.scrollHeight,s:[...document.querySelectorAll('section,footer,.pie')].map(e=>[e.className||e.id||e.tagName,Math.round(e.getBoundingClientRect().top+scrollY)])})`})).result.result.value;
 const r=await send('Page.captureScreenshot',{format:'jpeg',quality:86,captureBeyondViewport:!!todo,clip:{x:0,y:0,width:w,height:todo?e.h:h,scale:1}});
 fs.writeFileSync(`img/${n}.jpg`,Buffer.from(r.result.data,'base64'));console.log(n,w,e.h,JSON.stringify(e.s))}
ws.close();ch.kill();process.exit(0);
