const {spawnSync}=require('node:child_process');
const path=require('node:path');
const project=path.resolve(__dirname,'..');
const result=spawnSync('firebase --config firebase.loadtest.json emulators:exec --project demo-motoya --only auth,firestore "node demostracion/demo-server.cjs"',{cwd:project,shell:true,stdio:'inherit',env:{...process.env,JAVA_TOOL_OPTIONS:'-Xmx1024m'}});
process.exitCode=result.status??1;
