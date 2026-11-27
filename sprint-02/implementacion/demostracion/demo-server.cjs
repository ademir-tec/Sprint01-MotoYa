const path=require('node:path');
const fs=require('node:fs');
const http=require('node:http');
const {createRequire}=require('node:module');
const project=path.resolve(__dirname,'..');
const localRequire=createRequire(path.join(project,'functions/package.json'));
const {initializeApp,deleteApp}=localRequire('firebase-admin/app');
const {getFirestore}=localRequire('firebase-admin/firestore');
const {getAuth}=localRequire('firebase-admin/auth');
const express=localRequire('express');
const pickup={lat:-13.1588,lng:-74.2243,name:'Plaza Mayor',detail:'Huamanga'};
const destination={lat:-13.1497,lng:-74.2135,name:'Terminal',detail:'Huamanga'};
const passengerId='live-demo-ana',driverId='live-demo-luis';
let providerCalls=0,apiServer,routeServer,seedApp;

function polyline(points){let last=[0,0],text='';for(const p of points)p.forEach((value,index)=>{const n=Math.round(value*1e6);let delta=n-last[index];last[index]=n;let code=delta<0?~(delta<<1):delta<<1;while(code>=32){text+=String.fromCharCode((32|(code&31))+63);code>>=5;}text+=String.fromCharCode(code+63);});return text;}
async function main(){
 if(process.env.GCLOUD_PROJECT!=='demo-motoya'||process.env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8180'||process.env.FIREBASE_AUTH_EMULATOR_HOST!=='127.0.0.1:9299')throw Error('Solo se permite el entorno local aislado');
 process.env.FUNCTIONS_EMULATOR='true';process.env.ROUTING_URL='http://127.0.0.1:8799';
 seedApp=initializeApp({projectId:'demo-motoya'},'presentation-demo');
 const db=getFirestore(seedApp),auth=getAuth(seedApp);
 async function identity(uid,phoneNumber){
  try{await auth.getUser(uid);}catch(error){if(error.code!=='auth/user-not-found')throw error;await auth.createUser({uid,phoneNumber});}
  const token=await auth.createCustomToken(uid);
  const response=await fetch('http://127.0.0.1:9299/identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=local-only',{
   method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,returnSecureToken:true})});
  const data=await response.json();if(!data.idToken)throw Error('No se pudo iniciar la sesión de prueba');return data.idToken;
 }
 async function session(){const [passenger_token,driver_token]=await Promise.all([
  identity(passengerId,'+51900000011'),identity(driverId,'+51900000012')]);
  return {local_demo:true,base_url:'http://127.0.0.1:8876',passenger_token,driver_token,
   driver_id:driverId,pickup_lat:pickup.lat,pickup_lng:pickup.lng,destination_lat:destination.lat,destination_lng:destination.lng};
 }
 async function reset(){
  for(const collection of ['quotes','requests','trips']){
   const snapshot=await db.collection(collection).where('passengerId','==',passengerId).get();
   for(const doc of snapshot.docs)await db.recursiveDelete(doc.ref);
  }
  const moves=await db.collection('walletMoves').where('driverId','==',driverId).get();
  for(const doc of moves.docs)await doc.ref.delete();
  await db.doc('quoteLimits/'+passengerId).delete();
  await db.doc('users/'+passengerId).set({name:'Ana Demo',status:'active'});
  await db.doc('users/'+driverId).set({name:'Luis Demo',status:'active'});
  await db.doc('drivers/'+driverId).set({name:'Luis Demo',status:'approved',balance:10,plate:'1234-AB',rank:'Bronce',trips:1,brand:'Honda',model:'CB190R',color:'Rojo'});
  const {defaultPricing}=localRequire(path.join(project,'functions/lib/domain/pricing.js'));
  await db.doc('config/pricing').set(defaultPricing);
  return session();
 }
 routeServer=http.createServer((req,res)=>{providerCalls++;res.setHeader('Content-Type','application/json');res.end(JSON.stringify({code:'Ok',routes:[{distance:2100,duration:420,geometry:polyline([[pickup.lat,pickup.lng],[destination.lat,destination.lng]])}]}));});
 await new Promise(resolve=>routeServer.listen(8799,'127.0.0.1',resolve));
 await reset();
 const {api}=localRequire(path.join(project,'functions/lib/presentation/firebase_endpoints.js'));
 const host=express();host.disable('x-powered-by');host.use(express.json({limit:'100kb'}));
 // Preparation endpoints are available only in this localhost demonstration host.
 // They are not exported or added to the project's production API.
 const safe=fn=>async(req,res,next)=>{try{await fn(req,res);}catch(error){next(error);}};
 host.post('/demo/reset',safe(async(req,res)=>{res.set('Cache-Control','no-store');res.json(await reset());}));
 host.get('/demo/session',safe(async(req,res)=>{res.set('Cache-Control','no-store');res.json(await session());}));
 host.get('/demo/status',safe(async(req,res)=>{
  const driver=await db.doc('drivers/'+driverId).get();
  res.json({local_demo:true,providerCalls,balance:driver.get('balance'),passengerId,driverId});
 }));
 host.get('/demo',(req,res)=>res.type('html').send(`<!doctype html><html lang="es"><meta charset="utf-8"><title>MotoYa · pruebas locales</title><style>body{font:18px system-ui;max-width:820px;margin:60px auto;padding:24px;color:#15171c}a{color:#d9480f}li{margin:16px 0}code{background:#f3f5f7;padding:4px;border-radius:4px}</style><h1>MotoYa · demostración local</h1><p>API del backend con Auth y Firestore locales. El proveedor de rutas devuelve una ruta fija de prueba.</p><ol><li>Importa <b>MotoYa-Sprint02.postman_collection.json</b> en Postman.</li><li>Ejecuta las peticiones en orden. La primera reinicia los datos sintéticos y prepara las sesiones.</li><li>Revisa <a href="/docs">Swagger</a> y <a href="/demo/status">el estado de saldo y llamadas al proveedor</a>.</li><li>Para autorizar Swagger, copia solo el valor del token desde <a href="/demo/session">las sesiones locales</a>. <code>passenger_token</code> es pasajero; <code>driver_token</code> es conductor.</li></ol><p>Este host local no publica ni cambia el backend de producción. No demuestra el funcionamiento del APK contra este proyecto.</p></html>`));
 host.use(api);
 host.use((error,req,res,next)=>{console.error('Error en preparación de demo:',error.message);res.status(500).json({error:'No se pudo preparar la demostración local'});});
 apiServer=await new Promise(resolve=>{const current=host.listen(8876,'127.0.0.1',()=>resolve(current));});
 console.log('DEMO LISTA: http://127.0.0.1:8876/demo');
 console.log('Swagger: http://127.0.0.1:8876/docs');
 if(process.env.DEMO_VERIFY==='true'){
  await require('./verify-collection.cjs').verify();
  await shutdown();process.exit(0);
 }
}
async function shutdown(){
 if(apiServer)await new Promise(resolve=>apiServer.close(resolve));
 if(routeServer)await new Promise(resolve=>routeServer.close(resolve));
 if(seedApp)await deleteApp(seedApp);
}
process.on('SIGINT',()=>{shutdown().finally(()=>process.exit(0));});
main().catch(async error=>{console.error(error.message);await shutdown();process.exit(1);});
