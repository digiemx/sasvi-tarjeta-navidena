// Arma comparar.html con los dos correos incrustados: funciona al abrirlo con doble clic (file://)
const fs=require('fs'),p=require('path');const R=p.join(__dirname,'..');
const A=fs.readFileSync(p.join(R,'tarjeta-navidena-sasvi-para-copiar.html'),'utf8');
const B=fs.readFileSync(p.join(R,'version-b/tarjeta-navidena-sasvi-b-para-copiar.html'),'utf8');
let s=fs.readFileSync(p.join(__dirname,'comparar-plantilla.html'),'utf8');
s=s.replace('/*DATOS*/','const HTML='+JSON.stringify({a:A,b:B}).replace(/<\//g,'<\\/')+';');
fs.writeFileSync(p.join(R,'tarjetas-navidenas-email-SASVI.html'),s);console.log('ok',s.length);
