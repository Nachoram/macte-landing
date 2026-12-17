import {cab} from './motor.mjs';
export const cab2=(r,a)=>cab(r,a).replace('ro.observe(c); med();','ro.observe(c); med(); if (document.fonts) document.fonts.ready.then(med);');
export const util=`cl(v) { return Math.max(0, Math.min(1, v)); }
sm(v) { v = this.cl(v); return v * v * (3 - 2 * v); }
az(i, j) { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); }
`;
export const pas=c=>`<ol class="pasos">${c.pasos.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p class="dec"><b>Decide el abogado.</b> ${c.d}</p>`;
export const cifs=c=>`<div class="cifs">${c.r.map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>`;
export const kit=`.btn{background:#111113;color:#F3F1EC}.btn:hover{background:#333336}.bl{background:#F3F1EC;color:#111113}.bl:hover{background:#fff}canvas{width:100%;height:100%}
.gr{font-weight:300;font-size:clamp(40px,6.2vw,120px);line-height:.99;letter-spacing:-.056em}.cab{display:grid;grid-template-columns:7fr 5fr;gap:40px;padding:130px 40px 64px}.cab h2{font-weight:300;font-size:clamp(44px,6.4vw,120px);line-height:.98;letter-spacing:-.055em}.cab p{font-size:24px;line-height:1.4}.ay{padding:20px 40px 0;font-size:16px}
.pasos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px 40px;padding:60px 40px 0}.pasos b{display:block;font-weight:600;font-size:20px;line-height:1.35}.pasos span{display:block;margin-top:6px;max-width:22em}.p4 .pasos{grid-template-columns:repeat(4,minmax(0,1fr))}.dec{padding:52px 40px 120px;font-size:22px}.dec b{font-weight:600}
.cifs{display:flex;gap:48px;margin-top:36px}.cifs b{display:block;font-weight:300;font-size:clamp(62px,7.6vw,138px);line-height:.95;letter-spacing:-.065em;white-space:nowrap}.cifs span{display:block;margin-top:12px;font-size:17px;line-height:1.45;max-width:12em}
.co{padding:140px 40px}.fq{background:#F3F1EC;padding:130px 40px;display:grid;grid-template-columns:5fr 7fr;gap:40px}.q{border-top:1px solid #111113}.q:last-child{border-bottom:1px solid #111113}
.fin h2{font-weight:300;font-size:clamp(50px,8.8vw,168px);line-height:.95;letter-spacing:-.065em;margin-left:-.04em}.fin .btn{min-height:64px;padding:0 36px;font-size:18px}
.pie{background:#111113;color:#F3F1EC;padding:60px 40px 40px}.pie .cp{margin-top:56px;color:#A5A3A0}
@media(max-width:860px){.gr{font-size:43px}.cab{display:block;padding:84px 20px 40px}.cab h2{font-size:48px}.cab p{margin-top:22px;font-size:20px}.ay{padding:16px 20px 0}.pasos,.p4 .pasos{grid-template-columns:1fr;gap:22px;padding:40px 20px 0}.dec{padding:36px 20px 80px;font-size:19px}.cifs{gap:28px}.cifs b{font-size:60px}.co{padding:84px 20px}.fq{display:block;padding:84px 20px}.fq>div{margin-top:28px}.fin h2{font-size:62px}.pie{padding:48px 20px 32px}}
`;
