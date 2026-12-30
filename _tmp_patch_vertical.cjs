const fs=require("fs");
let s=fs.readFileSync("client/src/components/VerticalDetailPage.tsx","utf8");
const o=s; const n=t=>t.replace(/\r\n/g,"\n"); const d=(o,t)=>o.includes("\r\n")?t.replace(/\n/g,"\r\n"):t; s=n(s);
s=s.replace("Service {vertical.index} • Platform Practice","Service {vertical.index}");
s=s.replace(/Platform Practice/g,"Service");
fs.writeFileSync("client/src/components/VerticalDetailPage.tsx", d(o,s));
console.log("ok");
