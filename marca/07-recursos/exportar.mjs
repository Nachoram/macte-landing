// Exporta los interactivos a video, cuadro por cuadro, con un reloj falso: el resultado es siempre el mismo.
// Sin GPU a propósito: con GPU la captura llega a tardar 1,4 s por cuadro (GPU=1 la activa).
// node exportar.mjs [ids…] [--prueba=carpeta] [--tam=1920x1080] [--salida=carpeta]   Requiere Chrome y ffmpeg.
import fs from 'fs';import os from 'os';import path from 'path';import {spawn,spawnSync} from 'child_process';import {fileURLToPath,pathToFileURL} from 'url';import {recursos} from './recursos.mjs';
const AQ=path.dirname(fileURLToPath(import.meta.url)),A=process.argv.slice(2),op=(n,d)=>(A.find(a=>a.startsWith('--'+n+'='))||'').split('=')[1]||d;
const ids=A.filter(a=>!a.startsWith('--')),prueba=op('prueba'),[W,Hh]=op('tam','1920x1080').split('x').map(Number),SAL=op('salida',AQ+'/videos'),IMG=op('imagenes',AQ+'/imagenes'),FPS=30,X=.7; // X: fundido que cierra el bucle
const L=recursos.filter(r=>!ids.length||ids.includes(r.id)),sl=ms=>new Promise(r=>setTimeout(r,ms));
const CHROME=process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',dir=fs.mkdtempSync(path.join(os.tmpdir(),'macte-'));
const ch=spawn(CHROME,['--headless=new','--hide-scrollbars','--no-first-run',...(process.env.GPU?['--use-angle=d3d11','--enable-gpu']:['--disable-gpu']),'--allow-file-access-from-files','--force-color-profile=srgb','--remote-debugging-port=0','--user-data-dir='+dir,'about:blank'],{stdio:'ignore'});
let port,t;for(let i=0;i<100&&!t;i++){await sl(150);try{port=fs.readFileSync(dir+'/DevToolsActivePort','utf8').split('\n')[0];t=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.type==='page')}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const q={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(q[m.id]){q[m.id](m);delete q[m.id]}else if(m.method==='Runtime.exceptionThrown')console.log('  error:',(m.params.exceptionDetails.exception?.description||'').slice(0,200))};
const send=(method,params={})=>new Promise(r=>{q[++n]=r;ws.send(JSON.stringify({id:n,method,params}))});
const ev=async x=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result?.result?.value;
await send('Page.enable');await send('Runtime.enable');
await send('Page.addScriptToEvaluateOnNewDocument',{source:`(()=>{let T=0,id=1,s=7;const R=new Map(),Z=new Map(),D0=1766966400000,raf=window.requestAnimationFrame.bind(window);
performance.now=()=>T;Date.now=()=>D0+T;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;
window.requestAnimationFrame=f=>{R.set(id,f);return id++};window.cancelAnimationFrame=i=>R.delete(i);
window.setTimeout=(f,m=0,...a)=>{Z.set(id,{f,t:T+m,a});return id++};window.setInterval=(f,m=0,...a)=>{Z.set(id,{f,t:T+m,m:Math.max(1,m),a});return id++};window.clearTimeout=window.clearInterval=i=>Z.delete(i);
const AN=new Map();const anim=()=>{for(const a of document.getAnimations()){if(!AN.has(a)){AN.set(a,T);a.pause()}const dt=T-AN.get(a),e=a.effect.getComputedTiming().endTime;if(dt>=e){a.finish()}else a.currentTime=dt}};
window.__paso=ms=>{T+=ms;for(const [i,z] of [...Z])if(z.t<=T&&Z.has(i)){if(z.m)z.t+=z.m;else Z.delete(i);z.f(...z.a)}const L=[...R.values()];R.clear();for(const f of L)f(T);anim();return new Promise(r=>raf(()=>r(T)))}})()`});
const dt=1000/FPS,foto=async(f='jpeg',c=95)=>{for(let k=0;k<4;k++){const m=await send('Page.captureScreenshot',f==='png'?{format:f}:{format:f,quality:c,optimizeForSpeed:true});if(m.result?.data)return Buffer.from(m.result.data,'base64');console.log('  reintento:',m.error?.message);await sl(300)}throw Error('sin captura')};
fs.mkdirSync(prueba||SAL,{recursive:true});if(!prueba)fs.mkdirSync(IMG,{recursive:true});
for(const r of L){const z0=Date.now(),z=r.z||1,cl=(r.clic||[]).map(c=>[Math.round(c[0]*FPS),c[1]]);let nf=0;
 await send('Emulation.setDeviceMetricsOverride',{width:Math.round(W/z),height:Math.round(Hh/z),deviceScaleFactor:z,mobile:false});
 const paso=async()=>{const c=cl.find(c=>c[0]===nf);nf++;if(c)await ev(`document.querySelector('${c[1]}').click()`);await ev(`__paso(${dt})`)};
 await send('Page.navigate',{url:pathToFileURL(`${AQ}/interactivos/${r.id}.html`).href});await sl(900);await ev('document.fonts.ready.then(()=>1)');for(let i=0;i<4;i++){await ev('__paso(0)');await sl(60)}
 const av=async s=>{for(let i=0;i<Math.round(s*FPS);i++)await paso()};
 await av(r.t0);
 if(prueba){for(let k=0;k<6;k++){fs.writeFileSync(`${prueba}/${r.id}-${k}.jpg`,await foto('jpeg',80));await av(r.d/6)}console.log(r.id,Date.now()-z0+' ms');continue}
 // d + X segundos; el tramo final se funde con el comienzo para que el bucle no salte
 const out=`${SAL}/${r.id}.mp4`,N=Math.round(r.d*FPS),K=Math.round(X*FPS);
 const cab=dir+'/cab',ff2=a=>{const p=spawnSync('ffmpeg',['-v','error','-y',...a],{stdio:['ignore','inherit','inherit']});if(p.status)throw Error(r.id+': ffmpeg')};fs.rmSync(cab,{recursive:true,force:true});fs.mkdirSync(cab);
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-threads','4','-crf','23','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']}),fin=new Promise(k=>ff.on('close',k));
 const mete=async b=>{if(!ff.stdin.write(b))await new Promise(k=>ff.stdin.once('drain',k))},nn=i=>String(i).padStart(3,'0');
 for(let i=0;i<N+K;i++){await paso();const b=await foto();if(i===Math.round(r.p*FPS))fs.writeFileSync(`${IMG}/${r.id}.jpg`,b);if(i<K)fs.writeFileSync(`${cab}/a${nn(i)}.jpg`,b);else if(i>=N)fs.writeFileSync(`${cab}/z${nn(i-N)}.jpg`,b);else await mete(b)}
 ff2(['-i',cab+'/z%03d.jpg','-i',cab+'/a%03d.jpg','-filter_complex',`[0:v][1:v]blend=all_expr='A+(B-A)*(N+1)/${K+1}'`,'-q:v','1',cab+'/m%03d.jpg']);
 for(let i=1;i<=K;i++)await mete(fs.readFileSync(`${cab}/m${nn(i)}.jpg`));
 ff.stdin.end();const c=await fin;console.log(r.id,c?'FALLÓ':'ok',(fs.statSync(out).size/1e6).toFixed(1)+' MB',((Date.now()-z0)/1000).toFixed(0)+' s');
}
ch.kill();process.exit(0);
