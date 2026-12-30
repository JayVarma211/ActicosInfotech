const fs=require('fs');
const h=fs.readFileSync('Acticos Infotech home page - Main.html','utf8');
const i1=h.indexOf('<script type="__bundler/template">');
const i2=h.indexOf('</script>',i1);
if(i1<0){console.log('no');process.exit();}
const raw=h.slice(i1+'<script type="__bundler/template">'.length,i2);
const t=JSON.parse(raw);
const texts=[];
const re=/>\\s*([^<>{}]{2,160})\\s*</g;
let x; while((x=re.exec(t))&&texts.length<260){const s=x[1].replace(/\\s+/g,' ').trim(); if(s && !s.includes('__bundler') && !/^[;:,.()|\\-]+$/.test(s) && s.length>2) texts.push(s);}
console.log(texts.join('\n'));
