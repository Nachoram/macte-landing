// Genera index.html, el catálogo de recursos. node catalogo.mjs
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {recursos} from './recursos.mjs';
const AQ=path.dirname(fileURLToPath(import.meta.url)),R=Object.fromEntries(recursos.map(r=>[r.id,r]));
// [id, nombre, qué muestra, propuesta de origen, destino acordado en la reunión (1) o propuesto en este catálogo (0), cuidado]
export const T={
'trama-automatiza':['Automatiza','Una onda de puntos que late desde el centro.','Trama',1,'Es la original, con fondo bermellón: solo para el escenario. Nunca con el logo encima.'],
'trama-automatiza-noche':['Automatiza, de noche','La misma onda sobre negro. Encandila menos y admite el logo al lado.','Trama',1],
'trama-a':['El punto dentro de la A','Los puntos forman la A. La imagen entra en uno solo y adentro hay un documento.','Trama',1],
'trama-ordena':['Ordena','Puntos revueltos que se alinean de izquierda a derecha.','Trama',1],
'trama-crece':['Crece','El volumen sube y la trama lo absorbe.','Trama',1],
'trama-causas':['Causas','Cada punto es una causa. Mientras más grande, más cerca está el plazo.','Trama',1],
'trama-anios':['El año que faltaba','Aparece el título que faltaba en la cadena. Los años son de ejemplo.','Trama',1],
'piezas-tablero':['Tablero de vuelo','Fichas que giran como el tablero de un aeropuerto.','Piezas',1,'Las fichas bermellón con A blanca pasaron a negro con A bermellón, para cumplir la regla del logo.'],
'trazo-figuras':['El trazo se dibuja','Los ocho dibujos de la marca, uno tras otro, hasta llegar a la A.','Trazo en bermellón',0],
'trazo-figuras-noche':['El trazo se dibuja, de noche','La misma secuencia sobre negro.','Trazo en bermellón',0],
'piezas-rompecabezas':['Rompecabezas','36 piezas se deslizan hasta formar la A.','Piezas',1,'La A armada queda en bermellón sobre negro. En la original era blanca sobre bermellón.'],
'piezas-cinta':['Cinta de A','Dos filas de fichas que avanzan en sentidos opuestos.','Piezas',1,'Es un patrón, no el logo: no lo uses como firma.'],
'escenario-orden':['Del desorden a la A','Trazos sueltos se ordenan en documentos, avanzan en líneas y forman la A. En la versión interactiva esquivan el cursor.','Escenario',0],
'corriente-prisma':['Prisma','El enredo entra por la izquierda, pasa por la A y sale en líneas.','Corriente',0],
'laberinto':['Laberinto','Se recorren todos los caminos y el que llega dibuja la A. En la versión interactiva, el cursor traza su propia salida.','Laberinto',0],
'horas-manecillas':['Manecillas','Relojes que cambian de figura hasta que todas las manecillas forman la A.','Horas',0],
'monolito':['Hojas en torno a la A','Hojas que giran en anillos alrededor de la A.','Monolito 3D',0,'Es 3D: sirve para presentar, no como identidad.'],
'subrayado':['Subrayado','Un muro de texto legal se lee línea por línea. Lo subrayado forma la A.','Subrayado',0],
'respaldo-escrito':['El escrito y sus fuentes','Cada dato del escrito se une con el documento de donde salió. En la versión interactiva se puede tocar cada dato.','Respaldo',1,'Datos de ejemplo.'],
'expediente-carpeta':['La carpeta se arma','Entran los documentos, se completa el índice y queda marcado el que falta.','Expediente',1,'Datos de ejemplo.'],
'expediente-banco':['El caso, paso a paso','Del índice del expediente al informe para el banco. En la versión interactiva cada paso se puede tocar.','Expediente',1,'Datos de ejemplo.'],
'lupa':['Lupa sobre el expediente','Bajo el lente aparecen los datos y se anotan en una lista. En la versión interactiva la lupa sigue al cursor.','Lupa',1,'Datos de ejemplo. También sirve para la ley 20.009.'],
'corriente-causas':['Las causas pasan el filtro','Llegan muchas causas, se alinean y pasan de a una.','Corriente',0],
'en-vivo-causas':['Cada A es un agente','Los agentes ordenan, redactan y revisan. Lo terminado espera la decisión del abogado.','En vivo',0,'Las fichas en espera pasaron de bermellón a piedra, para cumplir la regla del logo.'],
'reparo-lectura':['La lectura se detiene en la duda','Los datos corren hasta que dos no coinciden, y ahí decide una persona. En la versión interactiva decide quien presenta.','Reparo',0,'Datos de ejemplo.'],
'pliego-hojas':['Papeles que forman la A','Hojas sueltas que se pliegan y quedan en pie como la A.','Pliego',1,'Para la landing se descartaron las filas frente a la A. Úsala corta, como apertura.'],
'corriente-titulos':['El tramo que falta','La cadena de títulos hacia atrás: se detecta el vacío y se completa.','Corriente',0],
'en-vivo-titulos':['El agente trae el título','Un agente recorre los títulos, encuentra que falta uno y lo trae. Los años son de ejemplo.','En vivo',0],
'peso-balanza':['Balanza','Lo que pesaban 8 horas y lo que pesan 30 minutos.','Peso',0,'La cifra «8 horas a 30 minutos» se sacó de la landing. Confírmala antes de mostrarla.'],
'vidrio':['Vidrio','La A se ve quebrada tras un vidrio acanalado y se aclara.','Vidrio',1,'Experimento: usa degradados y la A blanca. Solo para un lanzamiento, nunca como identidad.'],
'pliego-de-dia':['La hoja en pie','Una hoja que se pliega y queda en pie como la A. Deja libre la izquierda para «¿Qué se repite en tu equipo?».','Pliego de día',0,'Fondo bermellón: es material de escenario. No le pongas el logo encima.'],
};
export const SEC=[
['reuniones','Reuniones virtuales','Fondos para Zoom, Meet o Teams. Si tu programa no acepta video de fondo, usa los fijos. En los fijos, el centro y la izquierda quedan libres para la persona.'],
['general','Presentaciones generales','Para abrir, separar partes o cerrar.'],
['ley','Presentación de la ley 20.009',''],
['titulos','Presentación de estudios de títulos',''],
['feria','Pantallas de La Feria','Van en 1920 × 1080; si la pantalla tiene otra medida, se exportan de nuevo con esa medida.'],
['lanzamientos','Lanzamientos','Piezas de una sola vez. Quedan fuera de las reglas de la marca a propósito.'],
['campanas','Campañas y levantamiento de capital','Fotografía de luces y reflejos, de Primera luz. Son imágenes generadas por computador: sirven de guía para hacer fotos propias.'],
];
const IM={general:[['cumbre-dia','Cumbre, de día'],['cumbre-noche','Cumbre, de noche: la imagen de cierre'],['cumbre-picos','Picos'],['cumbre-muchos','Muchas causas'],['cumbre-estratos','Estratos'],['cumbre-mapa','Curvas de nivel'],['cumbre-lineas','Relieve en líneas']],
campanas:[['primera-luz-manana','Mañana'],['primera-luz-noche','Noche'],['primera-luz-pasillo','Pasillo'],['primera-luz-puertas','Puertas'],['primera-luz-amanecer','Amanecer. La A va en blanco: solo como referencia de luz.']]};
const FO=[['trazo-claro','Trazo claro'],['trazo-noche','Trazo de noche'],['trazo-hojas','Hojas'],['trazo-firma-noche','Firma, de noche'],['cumbre','Cumbre'],['cumbre-noche','Cumbre de noche'],['sala-dia','Sala de día'],['sala-noche','Sala de noche']];
const LOGO=fs.readFileSync(AQ+'/../01-logo/svg/macte-logo-color.svg','utf8').replace(/<\?xml[^>]*>/,'');
const vid=id=>{const [n,q,o,a,c]=T[id];return `<article id="${id}"><video src="videos/${id}.mp4" poster="imagenes/${id}.jpg" muted loop playsinline preload="none" tabindex="0" aria-label="${n}: reproducir o pausar"></video><h3>${n}</h3><p>${q}</p>${c?`<p class="c">${/^(Las fichas|La A armada)/.test(c)?"<b>Cambio.</b> ":/^Datos/.test(c)?"":"<b>Cuidado.</b> "}${c}</p>`:''}<p class="o">De ${o}. ${a?'Uso acordado en la reunión.':'Uso propuesto.'}</p><p class="l"><a href="interactivos/${id}.html" target="_blank">Abrir a pantalla completa</a><a href="videos/${id}.mp4" download>Video</a><a href="imagenes/${id}.jpg" download>Imagen</a></p></article>`};
const img=(src,n)=>`<article><a href="${src}" target="_blank"><img src="${src}" alt="${n}" loading="lazy"></a><h3>${n.split(/[.:] /)[0]}</h3>${/[.:] /.test(n)?`<p>${n.split(/[.:] /).slice(1).join('. ').replace(/^./,m=>m.toUpperCase()).replace(/\.?$/,'.')}</p>`:''}<p class="l"><a href="${src}" download>Descargar</a></p></article>`;
for(const r of recursos)if(!T[r.id])throw Error('sin ficha: '+r.id);
const html=`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Macte · Recursos para reuniones y presentaciones</title><style>
${[[300,'Light'],[400,'Regular'],[600,'SemiBold']].map(([w,n])=>`@font-face{font-family:Manrope;font-weight:${w};src:url(../05-tipografias/Manrope-${n}.ttf)}`).join('')}
*{box-sizing:border-box;margin:0;min-width:0}html{scroll-behavior:smooth}body{font:400 17px/1.5 Manrope,Arial,sans-serif;background:#F3F1EC;color:#111113;padding:40px clamp(20px,4vw,72px) 100px}
header svg{width:150px;height:auto;display:block}h1{font-weight:300;font-size:clamp(40px,5.4vw,84px);line-height:1.02;letter-spacing:-.045em;margin:72px 0 24px;max-width:13em}header p{max-width:38em;font-size:19px}
nav{display:flex;flex-wrap:wrap;gap:8px 26px;margin:36px 0 0;padding:18px 0;border-top:1px solid #111113;border-bottom:1px solid #111113}a{color:inherit;text-underline-offset:4px;text-decoration-thickness:1px}nav a{text-decoration:none;font-weight:600;padding:6px 0}nav a:hover{text-decoration:underline}a:focus-visible,video:focus-visible{outline:2px solid #111113;outline-offset:3px}
section{padding-top:88px}h2{font-weight:300;font-size:clamp(32px,3.6vw,56px);line-height:1.06;letter-spacing:-.04em}section>p{max-width:42em;margin-top:14px;color:#6B6A68}h4{font-weight:600;font-size:20px;margin-top:52px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,400px),1fr));gap:44px 28px;margin-top:32px}video,.g img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#E6E3DA;outline:1px solid #D9D5CA;outline-offset:-1px;cursor:pointer}
h3{font-weight:600;font-size:20px;line-height:1.3;margin-top:16px}article p{margin-top:4px}.c{margin-top:10px}.o{color:#6B6A68;font-size:15px;margin-top:10px}.l{display:flex;flex-wrap:wrap;gap:4px 20px;margin-top:8px;font-size:16px}.l a{padding:6px 0}
</style></head><body><header>${LOGO}<h1>Recursos para reuniones y presentaciones</h1><p>Lo que se rescató de las propuestas de landing que no quedaron. Cada pieza está como video en bucle, como imagen y como página a pantalla completa. Toca un video para verlo.</p><nav aria-label="Usos">${SEC.map(([k,n])=>`<a href="#${k}">${n}</a>`).join('')}</nav></header>
<main>${SEC.map(([k,n,d])=>{const v=recursos.filter(r=>r.uso[r.uso.length-1]===k).map(r=>vid(r.id)).join('');return `<section id="${k}"><h2>${n}</h2>${d?`<p>${d}</p>`:''}${k==='reuniones'?`<h4>Fijos</h4><div class="g">${FO.map(([f,t])=>img(`fondos-reunion/macte-fondo-${f}.png`,t)).join('')}</div><h4>En video</h4>`:''}${v?`<div class="g">${v}</div>`:''}${IM[k]?`${v?'<h4>Imágenes de Cumbre</h4>':''}<div class="g">${IM[k].map(([f,t])=>img(`imagenes/${f}.jpg`,t)).join('')}</div>`:''}</section>`}).join('\n')}</main>
<script>document.querySelectorAll('video').forEach(v=>{const f=()=>{if(v.paused){document.querySelectorAll('video').forEach(o=>o!==v&&o.pause());v.play()}else v.pause()};v.onclick=f;v.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}})</script></body></html>`;
if(process.argv[1]===fileURLToPath(import.meta.url)){fs.writeFileSync(AQ+'/index.html',html);console.log('catálogo: '+recursos.length+' animaciones')}
