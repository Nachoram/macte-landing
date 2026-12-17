const MCTE='M163 176L409 649L655 176L715 730L770 730L689 3L409 541L129 3L48 730L103 730ZM2261 380C2261 320 2273.7 267.3 2299 222C2324.3 176.7 2358.3 141.2 2401 115.5C2443.7 89.8 2491.3 77 2544 77C2576.7 77 2606.7 80.7 2634 88C2661.3 95.3 2686.3 106.2 2709 120.5C2731.7 134.8 2751.7 152 2769 172L2769 99C2739.7 73 2707.7 53.5 2673 40.5C2638.3 27.5 2595.3 21 2544 21C2495.3 21 2450.2 29.8 2408.5 47.5C2366.8 65.2 2330.7 90 2300 122C2269.3 154 2245.3 192 2228 236C2210.7 280 2202 328 2202 380C2202 432 2210.7 480 2228 524C2245.3 568 2269.3 606 2300 638C2330.7 670 2366.8 694.8 2408.5 712.5C2450.2 730.2 2495.3 739 2544 739C2595.3 739 2638.3 732.5 2673 719.5C2707.7 706.5 2739.7 687 2769 661L2769 587C2751.7 607 2731.8 624.3 2709.5 639C2687.2 653.7 2662.3 664.7 2635 672C2607.7 679.3 2577.3 683 2544 683C2491.3 683 2443.7 670 2401 644C2358.3 618 2324.3 582.3 2299 537C2273.7 491.7 2261 439.3 2261 380ZM3167 82L3351 82L3351 730L3406 730L3406 82L3590 82L3590 30L3167 30ZM4057 730L4404 730L4404 678L4057 678ZM4057 82L4404 82L4404 30L4057 30ZM4057 372L4384 372L4384 320L4057 320ZM4028 30L4028 730L4083 730L4083 30Z';
export const C={hueso:'#F3F1EC',negro:'#111113',b:'#E0432B',bc:'#FF6A4D',piedra:'#E6E3DA',gris:'#6B6A68',grisc:'#A5A3A0'};
export const logo=(c,a,cls='logo')=>`<svg class="${cls}" viewBox="48 3 4356 736" role="img" aria-label="Macte"><path d="${MCTE}" fill="${c}"></path><path d="M1158 730L1488 30L1818 730L1763 730L1488 146.7L1213 730Z" fill="${a}"></path></svg>`;
export const APATH='M0 700L330 0L660 700L605 700L330 116.7L55 700Z';
export const A=(fill,cls='',extra='')=>`<svg class="${cls}" viewBox="0 0 660 700" aria-hidden="true" ${extra}><path d="${APATH}" fill="${fill}"></path></svg>`;
export const flecha=`<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5"></path></svg>`;
export const CTA='https://wa.me/56973395820?text=Hola%2C%20quiero%20conversar%20un%20proceso%20de%20mi%20equipo%20legal';
export const MAIL='contacto@lex-ai.cl', TEL='+56 9 7339 5820';
export const lead='Agentes de IA a la medida de tu equipo legal, para el trabajo que se repite.';
export const etapas=[
 {v:'Ordena',s:'Mapeamos tu proceso',t:'Qué llega, quién lo hace y dónde se traba.'},
 {v:'Automatiza',s:'Construimos los agentes',t:'Leen el correo, redactan borradores, piden documentos y hacen seguimiento.'},
 {v:'Crece',s:'Más casos, las mismas horas',t:'El trabajo llega preparado. Tu equipo revisa, aprueba y envía.'}];
export const etapasLead='Partimos de cómo ya trabaja tu equipo.';
export const cobro=['Evaluación y desarrollo, sin costo.','Pagas cuando funciona.'];
export const c1={t:'Litigación masiva por fraude bancario',ley:'Ley 20.009',corto:'Cientos de causas casi iguales, con plazos distintos.',
 p:'Cientos de causas casi iguales, con plazos distintos. Un dato mal copiado puede costar una.',
 pasos:[['Ordena el expediente','Partes, montos, fechas y tribunal, en un índice al día.'],['Redacta la presentación inicial','Medida prejudicial y demanda, sobre el modelo del estudio.'],['Revisa contra los documentos','Corrige cada escrito y fundamenta cada cambio.'],['Mueve la causa','Escritos de trámite y pliego de posiciones.'],['Analiza la sentencia','Evalúa si procede apelar.'],['Informa al banco','Solo con lo que consta en el expediente.']],
 d:'Nada se presenta ni se apela sin su aprobación.',r:'En uso con un cliente.'};
export const c2={t:'Estudios de títulos',corto:'De 8 a 12 horas por estudio, buena parte en trabajo mecánico.',
 p:'De 8 a 12 horas por estudio, buena parte en trabajo mecánico. Y un error de transcripción no avisa.',
 pasos:[['Recibe y reconoce','Cerca de 60 tipos de documento.'],['Detecta lo que falta','Deja lista la solicitud, con fojas, número y año.'],['Reconstruye la historia','Inscripciones, gravámenes y prohibiciones, en orden.'],['Entrega el estudio','Editable, con alertas donde hay dudas.']],
 d:'Revisa, corrige y firma.',r:[['30 min','La revisión tomaba 8 horas'],['16×','De 20 a 320 estudios al mes por abogado']]};
export const faqs=[
['¿Reemplaza al abogado?','No. Prepara el trabajo; tu equipo revisa y aprueba todo lo que sale.'],
['¿Qué procesos sirven?','Los que se repiten: litigación masiva, estudios de títulos, cobranza, seguimiento de plazos.'],
['¿Es preciso al 100%?','No. Marca con alertas lo dudoso y deja registro de qué leyó, quién revisó y cuándo se aprobó.'],
['¿Y la confidencialidad?','Cada cliente tiene su propio servidor en AWS. Tus documentos no entrenan modelos de IA.'],
['¿Cómo empezamos?','Nos cuentas un proceso. Lo mapeamos y te proponemos por dónde partir y en qué plazo. Después lo mantenemos nosotros.']];
export const faqHtml=(abierta=0)=>faqs.map(([q,a],i)=>`<details class="q"${i===abierta?' open="open"':''}><summary><span>${q}</span><i class="mas" aria-hidden="true"></i></summary><p>${a}</p></details>`).join('\n');
export const nav=(lg,btn='btn')=>`<header class="nav"><a href="#inicio" class="lk" aria-label="Macte, inicio">${lg}</a><nav class="links" aria-label="Principal"><a href="#como-trabajamos">Cómo trabajamos</a><a href="#casos">Casos</a><a href="#preguntas">Preguntas</a></nav><a class="${btn} nb" href="${CTA}">Conversemos</a></header>`;
export const pie=(lg)=>`<footer class="pie"><div class="pg"><div>${lg}</div><ul><li><a href="mailto:${MAIL}">${MAIL}</a></li><li><a href="${CTA}">WhatsApp ${TEL}</a></li><li><a href="#inicio">Plataforma</a></li></ul><p>Hecho para abogados,<br>no para reemplazarlos.</p></div><p class="cp">© 2026 Macte · Chile</p></footer>`;
export const CSS=`body{margin:0}a{color:inherit}a:hover{color:inherit}
.r{font-family:Manrope,system-ui,sans-serif;font-size:18px;line-height:1.6;font-weight:400;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative}
:where(.r) *{box-sizing:border-box}:where(.r) h1,:where(.r) h2,:where(.r) h3,:where(.r) p,:where(.r) ol,:where(.r) ul{margin:0;padding:0}:where(.r) ol,:where(.r) ul{list-style:none}:where(.r) img,:where(.r) svg,:where(.r) canvas{display:block}
:where(.r) h1{font-weight:300;letter-spacing:-.035em;line-height:1.05}:where(.r) h2{font-weight:600;font-size:44px;line-height:1.1;letter-spacing:-.02em;text-wrap:balance}:where(.r) h3{font-weight:600;font-size:26px;line-height:1.3;letter-spacing:-.01em;text-wrap:balance}
:where(.r) p,:where(.r) li span,:where(.r) div>span{text-wrap:balance}.sal{display:block}:where(.r) a:focus-visible,:where(.r) summary:focus-visible{outline:2px solid currentColor;outline-offset:4px}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 28px;border-radius:999px;font-weight:600;font-size:16px;text-decoration:none;white-space:nowrap;transition:background .25s,color .25s}
.nav{display:flex;align-items:center;justify-content:space-between;gap:32px;padding:28px 40px;font-size:16px}.logo{width:150px;height:auto}.links{display:flex;gap:36px;margin-left:auto}.links a{text-decoration:none;padding:10px 0}.links a:hover{text-decoration:underline;text-underline-offset:6px}.nb{min-height:46px;padding:0 22px}
.q summary{display:flex;justify-content:space-between;align-items:center;gap:24px;cursor:pointer;list-style:none;font-weight:600;font-size:20px;line-height:1.35;padding:22px 0;min-height:44px}.q summary::-webkit-details-marker{display:none}.q p{padding:0 56px 28px 0;max-width:62ch}
.mas{position:relative;width:18px;height:18px;flex:none}.mas::before,.mas::after{content:"";position:absolute;background:currentColor;left:0;top:8px;width:18px;height:1.5px;transition:transform .3s}.mas::after{transform:rotate(90deg)}.q[open] .mas::after{transform:rotate(0)}
.pg{display:grid;grid-template-columns:1fr auto auto;gap:40px 96px;align-items:start;font-size:16px}.pg ul{display:grid;margin-top:-9px}.pg li a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none}.pg li a:hover{text-decoration:underline;text-underline-offset:5px}.cp{font-size:14px}
@media(max-width:860px){.links{display:none}.nav{padding:20px}.logo{width:128px}:where(.r) h2{font-size:34px}:where(.r) h3{font-size:22px}.r{font-size:17px}.pg{grid-template-columns:1fr;gap:28px}.q summary{font-size:18px}.q p{padding-right:24px}}
@media(prefers-reduced-motion:reduce){.r *{animation:none!important;transition:none!important}}`;
