// Catálogo de recursos rescatados: de dónde sale cada uno, cómo se aísla y para qué sirve.
// f: página de origen · r: lienzo (data-ref) · s: selector si no es un lienzo · bg: fondo · rep: cambios de código [antes, después]
// p: segundo del cuadro que se guarda como imagen
// z: aumento de la pieza en el video · clic: [segundo, botón] que se aprieta solo · extra: más CSS
// t0: segundo en que parte el video · d: duración · css: ajustes
const P='propuestas/visor/',I='inmersivas/';
const H='#F3F1EC',N='#111113',S='#E6E3DA';
const sinBermellon=[["[P.b, P.h]","[P.n, P.c]"]];
export const recursos=[
// La Feria
{id:'trama-automatiza',z:1.5,f:P+'trama.html',r:'e1',bg:'#E0432B',t0:2,d:9.667,p:3,uso:['feria']},
{id:'trama-automatiza-noche',z:1.5,f:P+'trama.html',r:'e1',bg:N,rep:[["x.fillStyle = '#E0432B'; x.fillRect(0, 0, W, H); const T = t < 0 ? 2","x.fillStyle = '#111113'; x.fillRect(0, 0, W, H); const T = t < 0 ? 2"],["pts(x, L, '#111113'); }, quieto);","pts(x, L, '#FF6A4D'); }, quieto);"]],t0:2,d:9.667,p:0,uso:['feria']},
{id:'trama-a',z:1.5,f:P+'trama.html',r:'zoom',bg:H,t0:0,d:14,p:2,uso:['feria']},
{id:'trama-ordena',z:1.5,f:P+'trama.html',r:'e0',bg:H,t0:0,d:10,p:4,uso:['feria']},
{id:'trama-crece',z:1.5,f:P+'trama.html',r:'e2',bg:H,t0:0,d:10,p:5,uso:['feria']},
{id:'trama-causas',z:1.5,f:P+'trama.html',r:'causas',bg:N,t0:2,d:10,p:2,uso:['feria']},
{id:'trama-anios',z:1.5,f:P+'trama.html',r:'anios',bg:S,t0:0,d:12,p:6,uso:['feria']},
// reuniones
{id:'piezas-tablero',f:P+'piezas.html',r:'tablero',bg:N,rep:sinBermellon,t0:2,d:12,p:1,uso:['reuniones']},
{id:'trazo-figuras',f:null,bg:H,t0:0,d:18,p:17.3,uso:['reuniones']},
{id:'trazo-figuras-noche',f:null,bg:N,t0:0,d:18,p:17.3,uso:['reuniones']},
// presentaciones generales
{id:'piezas-rompecabezas',f:P+'piezas.html',r:'rompe',bg:N,css:'width:100vh!important;height:100vh!important;left:calc(50vw - 50vh)!important;right:auto!important',rep:[["[[P.b, P.h], [P.n, P.c], [P.h, P.b], [P.p, P.n], [P.n, P.h], [P.b, P.h], [P.p, P.b]]","[[P.h, P.n], [P.n, P.c], [P.h, P.b], [P.p, P.n], [P.n, P.h], [P.n, P.c], [P.p, P.b]]"],["this.col(pr[0], P.b, w)","this.col(pr[0], P.n, w)"],["this.col(pr[1], P.h, w)","this.col(pr[1], P.c, w)"]],t0:0,d:14.9,p:5.5,uso:['general']},
{id:'piezas-cinta',f:P+'piezas.html',r:'cinta',bg:N,rep:sinBermellon,t0:0,d:13.2,p:1.6,uso:['general']},
{id:'escenario-orden',f:P+'escenario.html',r:'escena',bg:N,t0:0,d:16,p:1.5,uso:['general']},
{id:'corriente-prisma',f:P+'corriente.html',r:'paso',bg:N,t0:3,d:12,p:2,uso:['general']},
{id:'laberinto',f:P+'laberinto.html',r:'lab',bg:N,rep:[['[-99, B[1] - 4, mov ? W + 99 : B[2] - 60, H + 99]','[-99, -99, -98, -98]'],['mov ? 92 : 112','mov ? 92 : 44'],['cx - B[2] - 4, W - cx - 12','cx, W - cx'],['W * (W < 1150 ? .72 : .685)','W * .5']],t0:0,d:13,p:7,uso:['general']},
{id:'horas-manecillas',f:P+'horas.html',r:'campo',bg:S,rep:[['if (cx + q / 2 > R[0] && cx - q / 2 < R[2] && cy + q / 2 > R[1] && cy - q / 2 < R[3]) continue; ',''],['Math.floor((H - (mov ? 84 : 102)) / q)','Math.ceil(H / q)']],z:1.25,t0:0,d:20.5,p:3.6,uso:['general']},
{id:'monolito',f:I+'i1.html',s:'#gl',bg:'#0d0d0f',three:1,rep:[["P+= (TP-P)*.06","P=.12"],["[cp,lk]=camAt(P)","[cp,lk]=[[4,14,14],[0,2.7,0]]"],["k1=ease(seg(P,.12,.36)),k2=ease(seg(P,.4,.66))","k1=1,k2=0"]],t0:1,d:12,p:3,uso:['general']},
{id:'subrayado',f:P+'subrayado.html',r:'muro',bg:H,t0:0,d:14,p:6,uso:['general']},
// ley 20.009
{id:'respaldo-escrito',f:P+'respaldo.html',s:'.mesa',bg:H,dom:1,t0:0,d:18,p:10,uso:['ley']},
{id:'expediente-carpeta',f:P+'expediente.html',r:'carpeta',bg:S,rep:[["X = mov ? 20 : W - 40 - w","X = mov ? 20 : (W - w) / 2"],["Math.min(W * .37, 600)","Math.min(W * .5, H * .86)"]],t0:0,d:13.5,p:10,uso:['ley']},
{id:'expediente-banco',f:P+'expediente.html',s:'.exp',bg:N,dom:1,t0:0,d:25.2,p:7,uso:['ley']},
{id:'lupa',f:I+'i5.html',s:'#wall',bg:H,dom:1,z:1.5,extra:'.over{display:none!important}',t0:1,d:16,p:8,uso:['ley','titulos']},
{id:'corriente-causas',z:1.5,f:P+'corriente.html',r:'causas',bg:N,t0:3,d:12,p:3,uso:['ley']},
{id:'en-vivo-causas',f:P+'en-vivo.html',r:'causas',bg:H,z:1.5,css:'top:40px!important',rep:[["li ? '#E0432B' : '#FFFFFF'","li ? '#D9D5CA' : '#FFFFFF'"],["h * .40, '#F3F1EC')","h * .40, li ? '#E0432B' : '#FF6A4D')"]],t0:0,d:14,p:5,uso:['ley']},
{id:'reparo-lectura',f:P+'reparo.html',s:'.rio',bg:N,dom:1,z:1.5,clic:[[6,'.card .op button']],t0:0,d:11,p:4.5,uso:['ley','titulos']},
// títulos
{id:'pliego-hojas',f:P+'pliego.html',r:'campo',bg:N,t0:0,d:14,p:2.3,uso:['titulos']},
{id:'corriente-titulos',z:1.5,f:P+'corriente.html',r:'tracto',bg:H,t0:0,d:12,p:5.5,uso:['titulos']},
{id:'en-vivo-titulos',f:P+'en-vivo.html',r:'tracto',bg:N,z:1.25,css:'top:22vh!important;height:66vh!important',t0:0,d:14,p:6,uso:['titulos']},
{id:'peso-balanza',f:P+'peso.html',r:'balanza',bg:S,t0:0,d:11,p:6,uso:['titulos']},
// lanzamientos
{id:'vidrio',f:P+'vidrio.html',r:'campo',bg:N,t0:2,d:14,p:2.3,uso:['lanzamientos']},
{id:'pliego-de-dia',f:P+'pliego-de-dia.html',r:'final',bg:'#E0432B',t0:0,d:12,p:6,uso:['lanzamientos']},
];
