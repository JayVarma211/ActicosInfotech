const fs=require("fs");
let s=fs.readFileSync("client/src/components/CompanyPages.tsx","utf8");
s=s.replace("About Us - Platform Demo","About Us - Project Consultation");
fs.writeFileSync("client/src/components/CompanyPages.tsx",s);
console.log("ok", s.includes("About Us - Platform Demo"));
