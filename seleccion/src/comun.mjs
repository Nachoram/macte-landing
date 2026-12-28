// Textos y secciones comunes de la selección (reunión del 17 de diciembre de 2026).
// Formato corto, el del borrador 3D de Mauro: problema, solución, cómo trabajamos, casos, decide el abogado, confianza, contacto.
// Cada propuesta pone su propio estilo encima de estas piezas; los textos no se tocan acá sin acordarlo.
import {C,logo,A,APATH,flecha,MAIL,TEL,etapas,etapasLead} from '../../propuestas/src/base.mjs';
import {conf} from '../../propuestas/src/comun2.mjs';
export {C,logo,A,APATH,flecha,MAIL,TEL,etapas,etapasLead,conf};

// El eslogan (Software Factory Legal o Legal Automation) sigue pendiente: por ahora un descriptor neutro.
export const kicker='Software legal a la medida';
export const lead='Construimos, a la medida de tu equipo legal, el software que ordena y prepara el trabajo que se repite.';

const msj='Hola, quiero conversar con Macte sobre un proceso de mi equipo legal.';
export const WA='https://wa.me/56973395820?text='+encodeURIComponent(msj);
// Falta el dominio definitivo y la herramienta para agendar: mientras tanto, un correo con asunto.
export const AGENDA=`mailto:${MAIL}?subject=${encodeURIComponent('Agendar 30 minutos')}&body=${encodeURIComponent(msj)}`;

export const problema={t:'Cada semana llegan cientos de papeles.',p:'Cartolas, resoluciones, certificados, contratos. Hoy tu equipo los lee uno por uno.'};
export const solucion={t:'Construimos el sistema que los ordena.',p:'Programamos, a la medida de tu equipo, el software que lee, cruza y prepara ese trabajo. Sobre tu flujo, tus modelos y tus reglas.'};
// Los casos se mencionan corto, como se muestran los clientes. Sin la cifra «de 8 horas a 30 minutos».
export const casos={t:'Ya lo hicimos para dos equipos.',p:'Son ejemplos de lo que construimos, no productos cerrados.',l:[
 {id:'titulos',t:'Estudios de títulos',p:'Lee la carpeta, detecta lo que falta y entrega el estudio listo para revisar. Hoy se adapta a otros estudios.'},
 {id:'fraude',t:'Litigación masiva por fraude bancario',k:'Ley 20.009',p:'Cientos de causas casi iguales, preparadas con el mismo criterio y al día.'}]};
export const decide={t:'Al final, decide el abogado.',p:'El sistema prepara el borrador e indica de dónde sale cada dato. Tu equipo revisa, corrige y firma.'};
export const contacto={t:'¿Qué se repite en tu equipo?',p:'Diagnóstico y construcción sin costo. Pagas cuando el sistema ya funciona en tu equipo.'};

// ---- piezas de HTML (clases neutras: cada propuesta las estiliza) ----
export const navS=(lg,btn='btn')=>`<header class="nav"><a href="#inicio" class="lk" aria-label="Macte, inicio">${lg}</a><nav class="links" aria-label="Principal"><a href="#como-trabajamos">Cómo trabajamos</a><a href="#casos">Casos</a><a href="#contacto">Contacto</a></nav><a class="${btn} nb" href="#contacto">Conversemos</a></header>`;
// fig(i) devuelve el dibujo de cada etapa (svg o <canvas ref=...>); vacío si la propuesta no dibuja.
export const etapasS=(fig=()=>'')=>`<ol class="eta">${etapas.map((e,i)=>`<li>${fig(i)}<p class="v">${e.v}</p><h3>${e.s}</h3><p>${e.t}</p></li>`).join('')}</ol>`;
export const casosS=(fig=()=>'')=>`<ul class="cs">${casos.l.map((c,i)=>`<li id="${c.id}">${fig(i)}<div>${c.k?`<p class="k">${c.k}</p>`:''}<h3>${c.t}</h3><p>${c.p}</p></div></li>`).join('')}</ul>`;
export const confS=()=>`<ul class="conf">${conf.map(([t,p])=>`<li><b>${t}</b><span>${p}</span></li>`).join('')}</ul>`;
export const botones=(cls1='btn',cls2='btn sec')=>`<div class="bts"><a class="${cls1}" href="${AGENDA}">Agenda 30 minutos ${flecha}</a><a class="${cls2}" href="${WA}">WhatsApp</a></div>`;
export const pieS=(lg)=>`<footer class="pie"><div class="pg"><div>${lg}<p class="ds">${kicker}</p></div><ul><li><a href="mailto:${MAIL}">${MAIL}</a></li><li><a href="${WA}">WhatsApp ${TEL}</a></li></ul><p>Hecho para abogados,<br>no para reemplazarlos.</p></div><p class="cp">© 2026 Macte · Chile</p></footer>`;

// CSS de base para las piezas de arriba; cada propuesta la sobrescribe a gusto.
export const kitS=`.btn{background:#111113;color:#F3F1EC}.btn:hover{background:#6B6A68}.sec{background:transparent;color:inherit;box-shadow:inset 0 0 0 1px currentColor}.sec:hover{background:rgba(127,127,127,.12)}
.bts{display:flex;flex-wrap:wrap;gap:12px}
.eta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px}.eta .v{font-weight:300;font-size:44px;line-height:1.1;letter-spacing:-.03em}.eta h3{margin-top:8px;font-size:20px}.eta p:not(.v){margin-top:8px;max-width:24em}
.cs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px}.cs h3{font-size:24px}.cs p{margin-top:8px;max-width:30em}.cs .k{margin:0 0 6px;font-size:14px;font-weight:600;letter-spacing:.08em;text-transform:uppercase}
.conf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.conf li{border-top:1px solid currentColor;padding-top:16px}.conf b{display:block;font-weight:600;font-size:20px}.conf span{display:block;margin-top:4px;font-size:16px}
.pie{padding:56px 40px 40px;font-size:16px}.pie .ds{margin-top:10px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;opacity:.7}.pie .cp{margin-top:48px;font-size:14px;opacity:.7}
@media(max-width:860px){.eta,.cs,.conf{grid-template-columns:1fr}.eta{gap:48px}.pie{padding:48px 20px 32px}}`;
