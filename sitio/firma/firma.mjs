// Genera la firma de correo: node sitio/firma/firma.mjs "Nombre Apellido" "Cargo"
import fs from 'node:fs';
const [n='',c='']=process.argv.slice(2),e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const f='font-family:Arial,Helvetica,sans-serif;',N='color:#111113;',G='color:#6B6A68;',a=(h,t)=>`<a href="${h}" style="${N}text-decoration:none">${t}</a>`;
const firma=`<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate"><tr>
<td style="vertical-align:middle;padding:0 26px 0 0"><a href="https://macte.cl" style="text-decoration:none"><img src="https://macte.cl/logo-firma.png" width="115" height="26" alt="Macte" style="display:block;border:0"></a><div style="${f}${G}font-size:11px;line-height:16px;padding:2px 0 0 3px">Legal Automation</div></td>
<td style="vertical-align:middle;border-left:1.4px solid #E0432B;padding:1px 0 1px 26px;${f}${N}font-size:13px;line-height:20px;white-space:nowrap">${n?`<div style="font-size:15px">${e(n)}</div>`:''}${c?`<div style="${G}">${e(c)}</div>`:''}${n||c?'<div style="font-size:7px;line-height:7px">&nbsp;</div>':''}<div>${a('mailto:contacto@macte.cl','contacto@macte.cl')}</div><div>${a('https://wa.me/56973395820','<img src="https://macte.cl/whatsapp.png" width="14" height="14" alt="WhatsApp" style="border:0;vertical-align:-2px">&nbsp;+56 9 7339 5820')}</div><div><a href="https://macte.cl/" style="${N}text-decoration:underline">macte.cl</a></div></td>
</tr></table>`;
fs.writeFileSync(new URL('./firma.html',import.meta.url),`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Firma de correo Macte</title><body style="margin:0;padding:16px;background:#fff">\n${firma}\n</body></html>\n`);
