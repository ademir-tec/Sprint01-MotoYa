const fs=require('node:fs');
const path=require('node:path');
// Configuración ficticia para demo-motoya; no cambia un archivo local existente.
const file=path.join(__dirname,'../.env.local');
if(!fs.existsSync(file))fs.writeFileSync(file,'OWNER_EMAIL=owner@example.invalid\n',{flag:'wx'});
