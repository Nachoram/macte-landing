import fs from 'fs'; import {CSS} from './src/base.mjs';
const ids=JSON.parse(fs.existsSync('ids.json')?fs.readFileSync('ids.json','utf8'):'{}');
const D=[['Main','d1','Cumbre'],['Escenario','d2','Escenario'],['Mosaico','d5','Mosaico'],['PrimeraLuz','d6','Primera luz'],['Capas','d7','Capas'],['Pliego','d8','Pliego'],['Corriente','d9','Corriente'],['Piezas','d10','Piezas'],['PliegoDia','d11','Pliego de día'],['Subrayado','d12','Subrayado'],['Vidrio','d13','Vidrio'],['EnVivo','d14','En vivo'],['Horas','d15','Horas'],['Trama','d16','Trama'],['Laberinto','d17','Laberinto'],['Peso','d18','Peso'],['Otrosi','d19','Otrosí'],['Respaldo','d20','Respaldo'],['Reparo','d21','Reparo'],['Semana','d22','Semana'],['Expediente','d23','Expediente']];
const F='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;600&display=swap">';
const H=JSON.parse(fs.existsSync('alturas.json')?fs.readFileSync('alturas.json','utf8'):'{}');
for(const [f,m,t] of D){ if(!fs.existsSync(`src/${m}.mjs`))continue; const d=(await import(`./src/${m}.mjs`)).default;
 const css=CSS+'\n'+d.css, body=d.html, js=d.js||'class Component extends DCLogic{renderVals(){return {}}}', h=H[f]||6000;
 const b=body.replace(/%%(\w+)%%/g,(_,k)=>ids[k]||'FALTA_'+k);
 fs.writeFileSync(`project/${f}.dc.html`,`<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Macte · ${t}</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n${F}\n<style>\n${css}\n</style>\n</helmet>\n${b}\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":${h}}}'>\n${js}\n</script>\n</body>\n</html>\n`);
 const p=body.replace(/%%(\w+)%%/g,(_,k)=>`../img/${k}.jpg`).replace(/ref="\{\{ (\w+) \}\}"/g,'data-ref="$1"');
 fs.writeFileSync(`preview/${f}.html`,`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${t}</title>${F}<style>${css}</style></head><body>${p}<script>class DCLogic{constructor(p){this.props=p||{};this.state={}}setState(){}};${js};const k=new Component({});const v=k.renderVals();document.querySelectorAll('[data-ref]').forEach(e=>v[e.dataset.ref](e));k.componentDidMount&&k.componentDidMount()</script></body></html>`);
 console.log(f,b.length,css.length);
}
