// Mide la altura de cada página como se verá en el canvas (ventana de 2400 px de alto: modo canvas)
// y saca una miniatura de la portada a 1440 × 900 para la portada del canvas.
// Uso: node medir.mjs [pagina...]   (requiere Chrome; escribe alturas-canvas.json y miniaturas/<pagina>.jpg)
import {spawn} from 'child_process'; import fs from 'fs'; import path from 'path'; import os from 'os';
import {P} from './canvas.mjs';
const CH = 'C:/Program Files/Google/Chrome/Application/chrome.exe', port = 20000 + Math.floor(Math.random() * 20000);
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'medir-'));
const ch = spawn(CH, ['--headless=new', '--hide-scrollbars', '--no-first-run', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--window-size=1440,900', 'about:blank'], {stdio: 'ignore'});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tgt; for (let i = 0; i < 60 && !tgt; i++) { await sleep(200); try { tgt = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {} }
const ws = new WebSocket(tgt.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = {}, errs = [];
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) { pend[m.id](m); delete pend[m.id]; } if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({id: i, method, params})); });
await send('Runtime.enable'); await send('Page.enable');
const H = {};
const solo = process.argv.slice(2); fs.mkdirSync('miniaturas', {recursive: true});
const url = (pg) => 'file:///' + path.resolve(`${pg}.html`).replace(/\\/g, '/');
const alto = async () => (await send('Runtime.evaluate', {expression: 'document.documentElement.scrollHeight'})).result.result.value;
for (const [pg] of [['main'], ...P]) {
 if (solo.length && !solo.includes(pg)) continue;
 const f = pg === 'main' ? 'main-vista' : pg; if (!fs.existsSync(`${f}.html`)) continue;
 for (const w of pg === 'main' ? [1440] : [1440, 390]) {
  await send('Emulation.setDeviceMetricsOverride', {width: w, height: 2400, deviceScaleFactor: 1, mobile: false});
  await send('Page.navigate', {url: url(f)}); await sleep(3500);
  // con la letra de reemplazo las líneas cortan distinto: se espera a que cargue Manrope
  await send('Runtime.evaluate', {expression: "Promise.race([Promise.all(['300','400','600'].map((p) => document.fonts.load(p + ' 40px Manrope'))), new Promise((r) => setTimeout(r, 8000))]).then(() => 1)", awaitPromise: true}); await sleep(300);
  let h = await alto();
  if (h > 2400) { await send('Emulation.setDeviceMetricsOverride', {width: w, height: Math.min(h, 16000), deviceScaleFactor: 1, mobile: false}); await sleep(1500); h = await alto(); }
  H[`${pg}@${w}`] = h; console.log(pg, w, h);
 }
 if (pg !== 'main') {
  await send('Emulation.setDeviceMetricsOverride', {width: 1440, height: 900, deviceScaleFactor: 1, mobile: false});
  await send('Page.navigate', {url: url(f)}); await sleep(5000);
  const r = await send('Page.captureScreenshot', {format: 'jpeg', quality: 82});
  fs.writeFileSync(`miniaturas/${pg}.jpg`, Buffer.from(r.result.data, 'base64'));
 }
}
// solo suma lo medido acá, así varios procesos pueden medir páginas distintas a la vez
const antes = fs.existsSync('alturas-canvas.json') ? JSON.parse(fs.readFileSync('alturas-canvas.json', 'utf8')) : {};
fs.writeFileSync('alturas-canvas.json', JSON.stringify(Object.assign(antes, H), null, 1));
console.log('errores', JSON.stringify(errs)); ws.close(); ch.kill(); process.exit(0);
