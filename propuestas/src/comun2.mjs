// piezas de la ronda basada en el focus group: confidencialidad a la vista, cobro aclarado, cifra con su cálculo
import {C,logo,TEL,CTA,faqs} from './base.mjs'; import {util} from './comun.mjs';
export const util3=util+`oir(n, e, f) { n.addEventListener(e, f); this.stop.push(() => n.removeEventListener(e, f)); }
visto(n, f) { const io = new IntersectionObserver((e) => { if (e.some((z) => z.isIntersecting)) { io.disconnect(); f(); } }, { rootMargin: '-18% 0px -18% 0px' }); io.observe(n); this.stop.push(() => io.disconnect()); }
en(ms, f) { const z = setTimeout(f, ms); this.stop.push(() => clearTimeout(z)); return z; }
todos(n, s) { return Array.from(n.querySelectorAll(s)); }
letraA(x, cx, y, h, c) { const s = h / 700; x.fillStyle = c; x.beginPath(); [[0, 0], [330, 700], [275, 700], [0, 116.7], [-275, 700], [-330, 700]].forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](cx + p[0] * s, y + p[1] * s)); x.closePath(); x.fill(); }
`;
export const conf=[['Servidor propio','Cada cliente tiene el suyo en AWS.'],['Sin entrenamiento','Tus documentos no entrenan modelos de IA.'],['Con registro','De qué leyó, quién revisó y cuándo se aprobó.']];
export const cobro2=['Evaluación y desarrollo, sin costo.','Pagas cuando ya funciona en tu equipo.'];
export const cifra={a:'8 horas',b:'30 minutos',t:'de revisión por estudio',c:'Con las mismas horas, 320 estudios al mes en vez de 20.'};
// la confidencialidad tiene sección propia: sale de las preguntas
export const faq2=(ab=0)=>faqs.filter(f=>!/confidencialidad/.test(f[0])).map(([q,a],i)=>`<details class="q"${i===ab?' open="open"':''}><summary><span>${q}</span><i class="mas" aria-hidden="true"></i></summary><p>${a}</p></details>`).join('\n');
export const pie2=(lg=logo(C.hueso,C.bc))=>`<footer class="pie"><div class="pg"><div>${lg}</div><ul><li><a href="mailto:contacto@lex-ai.cl">Escríbenos por correo</a></li><li><a href="${CTA}">WhatsApp ${TEL}</a></li><li><a href="#inicio">Plataforma</a></li></ul><p>Hecho para abogados,<br>no para reemplazarlos.</p></div><p class="cp">© 2026 Macte · Chile</p></footer>`;
// escrito de ejemplo completo: rol, carátula y otrosí desarrollado
export const esc={suma:'<b>EN LO PRINCIPAL:</b> Cumple lo ordenado. <b>OTROSÍ:</b> Acompaña documentos.',trib:'<b>S. J. L. en lo Civil</b>',
 autos:'La parte demandante, en autos caratulados “Banco Ejemplo con Soto”, <span style="white-space:nowrap">rol C-925-2026</span>, a US. respetuosamente digo:',
 que:'Que, dentro de plazo, cumplo lo ordenado por resolución de 14 de abril de 2026 y preciso que las operaciones desconocidas son cuatro transferencias de 3 de marzo, por un total de $2.480.000.',
 tanto:'<b>POR TANTO,</b> ruego a US. tener por cumplido lo ordenado.',
 otro:'<b>OTROSÍ:</b> Ruego a US. tener por acompañados, con citación: 1. Cartola de la cuenta, marzo de 2026. 2. Reclamo N.° 3381 y su respuesta.'};
export const anios=[['2021','Compraventa','Fojas 8.412, N.° 11.930'],['2008','Compraventa','Fojas 5.077, N.° 7.214'],['1996','','' ],['1983','Adjudicación','Fojas 1.866, N.° 2.305'],['1971','Compraventa','Fojas 940, N.° 1.122']];
