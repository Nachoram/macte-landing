// 2 · Trazo, la versión elegida: la línea va en el color de la A de principio a fin.
// Hereda los dibujos, los textos y el ritmo de s9 (Trazo negro): lo que se corrige allá llega acá. Este archivo solo tiene lo que cambia:
// · La línea es un poco más gruesa que la negra (1.8 en vez de 1.4): el bermellón es más claro y con el mismo grosor se ve débil.
// · Cinco uniones más suaves, porque en color los quiebres se notan más: la salida del enredo, la entrada a la onda,
//   el arranque y la cima de «Crece», y la entrada a la firma.
import trazo,{FIG,GEO} from './s9.mjs';
const css=trazo.css+`
.hilo path{stroke:#E0432B;stroke-width:1.8}`;
const pule={
 // sale de la última vuelta con el impulso que traía y cae a plomo
 enr0:FIG.enr,
 enr(){const p=this.enr0(),n=p.length-2,f=p[n-1];return p.slice(0,n).concat([[f[0]-40,f[1]+36],[f[0]-46,480]])},
 // la onda parte hacia abajo: la línea entra bajando y sigue de largo
 calma0:GEO.calma,
 calma(x0,x1,y,A0){return this.calma0(x0,x1,y,A0).map(p=>[p[0],2*y-p[1]])},
 cre0:FIG.cre,
 cre(){return [[0,200],[16,200],[30,196],[46,185]].concat(this.cre0().slice(2,-2),[[277,50],[308,24],[330,14]])},
 // la firma empieza con la pluma bajando
 fir0:FIG.fir,
 fir(){return [[0,98],[4,128],[18,147],[40,135],[58,111]].concat(this.fir0().slice(3))}
};
// en una clase, el último método con el mismo nombre es el que vale; el original queda a mano con un 0 al final
const metodos=Object.entries(pule).map(([k,f])=>k+f.toString().replace(/^\w+/,'')).join('\n');
// de la cima de «Crece» al borde derecho: una sola curva, que sigue la subida y termina a plomo
const a=/tr\(this\.cr\(\[z, \[z\[0\][^;]*\[rd, zy\]\]\), 'c'\);/, b="{ const q = cre.p[cre.p.length - 2], l = Math.hypot(z[0] - q[0], z[1] - q[1]), u = (rd - z[0]) * .62; tr([[z[0], z[1], z[0] + (z[0] - q[0]) / l * u, z[1] + (z[1] - q[1]) / l * u, rd, z[1] - (mov ? 4 : 10), rd, zy]], 'c'); }";
if(!a.test(trazo.js))throw new Error('cambió la unión de «Crece» en s9.mjs');
const js=trazo.js.replace(a,()=>b).replace(/\}\s*$/,()=>metodos+'\n}');
export default {...trazo,css,js};
