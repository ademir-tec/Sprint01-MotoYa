# Repetir las pruebas y abrir Swagger

## Preparar el equipo

1. Clonar o descargar el repositorio completo; GitHub no ejecuta el backend desde la página web.
2. Instalar Node.js 22, Java compatible con Firebase Emulator y Firebase CLI 15.31.0. El equipo de medición usó Node 24.21.0 y JDK 24; esa diferencia queda registrada y no se presenta como una ejecución idéntica en Node 22.
3. Para k6, disponer del ejecutable de k6 2.4.0 y definir `K6_BINARY` con su ruta absoluta.
4. Guardar otros trabajos y cerrar programas pesados que no se necesiten. Mantener las pruebas aisladas y una a la vez.

Desde la raíz de este repositorio:

```powershell
cd sprint-02/implementacion/functions
npm ci
npm install --global firebase-tools@15.31.0
```

El proyecto por defecto es `demo-motoya`. El lanzador de integración prepara `.env.local` con `OWNER_EMAIL=owner@example.invalid` si el archivo no existe. Ese valor es ficticio para los emuladores; no se publica el archivo local ni se reemplaza una configuración existente. No hace falta iniciar sesión contra una cuenta de producción para estas pruebas con emuladores. No copiar claves privadas a la carpeta.

## Pruebas unitarias y cobertura

```powershell
npm run test:coverage
npm test
```

Confirmar el resumen de pruebas y abrir `coverage/sprint2/index.html`. Los reportes nuevos generados por el código quedan en `implementacion/docs/sprint-02/evidencias`; están ignorados por Git para no reemplazar accidentalmente la evidencia publicada.

## Integración y concurrencia

```powershell
npm run test:integration
```

El comando compila e inicia Auth, Firestore y Functions locales. El proveedor fijo usa el puerto 8899. Las cuatro pruebas verifican Swagger/OpenAPI, identidad, reglas y recorrido con operaciones concurrentes. Revisar `pass 4`, `fail 0` y código 0. Al terminar se cierran los emuladores. Si un puerto está ocupado, cerrar el proceso de prueba anterior identificado; no detener procesos desconocidos.

## Swagger en vivo y Postman

Desde `sprint-02/implementacion`:

```powershell
cd ..
node demostracion/run-demo.cjs
```

Si ya estás en `implementacion`, omite `cd ..`. Mantener esta terminal abierta. Se usan Auth 9299, Firestore 8180, API 8876 y proveedor fijo 8799.

1. Abrir `http://127.0.0.1:8876/docs`.
2. Obtener la sesión local con `GET http://127.0.0.1:8876/demo/session` o iniciar la colección Postman desde su primera petición.
3. En Swagger pulsar **Authorize** y pegar el token del pasajero o conductor según la operación. No anteponer `Bearer`.
4. Importar `sprint-02/api/MotoYa-Sprint02.postman_collection.json` en Postman. Ejecutar en orden, una iteración. La primera petición reinicia únicamente los datos de las cuentas ficticias de esa demo.
5. Confirmar 23 comprobaciones aprobadas y cero fallidas. Exportar la nueva ejecución si se necesita conservarla. Al terminar, detener la terminal con Ctrl+C.

`/demo/session` y `/demo/reset` son utilidades exclusivas del host localhost. No forman parte del contrato de producción. No publicar la sesión ni usar cuentas reales en la demostración.

## Carga con k6

Cerrar primero la demo persistente para liberar 9299, 8180 y 8876. Desde `implementacion/functions`:

```powershell
$env:K6_BINARY = 'C:\ruta\a\k6.exe'
npm run test:load
```

El lanzador comprueba la memoria disponible: exige 2 GB libres para iniciar y detiene la carga si durante las muestras quedan menos de 1 GB. El mínimo inicial no garantiza que alcance para toda la ejecución. Se preparan 2000 cuentas locales y se ejecuta primero una carga pequeña de diez usuarios.

Interpretación: código 0 = metas cumplidas; 99 = terminó, con uno o más umbrales incumplidos; 2 = comprobación de recursos o interrupción controlada en el proceso hijo. Firebase CLI puede envolver un fallo de su script y devolver otro código: revisar también el mensaje y `resourceAbort` del JSON, no solo el último número.

Cada intento nuevo se guarda en `implementacion/docs/sprint-02/evidencias/ejecuciones-k6/<fecha>/`. `k6-ultima-ejecucion.json` identifica el último intento; `complete` y `resourceAbort` permiten distinguirlo. Un intento interrumpido no acredita haber completado 2000 usuarios. Los archivos generales se actualizan solo desde una ejecución completa.

El script acepta únicamente localhost. Un generador remoto o un despliegue de prueba necesita adaptar y revisar el destino antes de ejecutarlo. No se ejecuta carga contra producción.

## Reportes publicados

La carpeta `sprint-02/evidencias` conserva los resultados de esta entrega. No cambia al ejecutar los comandos. Descargar `recursos` para abrir los HTML con sus archivos relativos o consultar directamente el PNG y el PDF desde GitHub.
