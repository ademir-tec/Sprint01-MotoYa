# Guía rápida para exponer · MotoYa Sprint 02

## Equipo preparado para la exposición

1. Abre **ABRIR-EN-VISUAL-STUDIO-CODE.cmd** en esta carpeta. También puedes abrir **MotoYa-Pruebas.code-workspace** desde VS Code: Archivo > Abrir área de trabajo desde archivo.
2. Si VS Code pide confianza, acepta después de reconocer esta carpeta de tu proyecto.
3. Presiona **Ctrl + Shift + P**, escribe **Tasks: Run Task** (o **Tareas: Ejecutar tarea**) y elige una prueba numerada.
4. Los resultados aparecen en **Terminal**, dentro de VS Code. Espera a que termine antes de lanzar otra prueba. Ejecuta k6 al final; detiene la demo de Postman.
5. Para leer esta guía con formato, presiona **Ctrl + Shift + V** sobre este archivo.

Los accesos numerados pertenecen al equipo local de exposición y no se incluyen como instaladores portables en esta entrega. Para otro equipo, sigue [Reproducción](08-reproduccion.md). Usa las tareas del área de trabajo para ver los resultados dentro de Visual Studio Code. Postman y Swagger se abren en sus propias aplicaciones.

## Qué mostrar y qué decir · 5 a 7 minutos de explicación

**Inicio:** “MotoYa conecta a pasajeros con conductores de moto lineal en Ayacucho. En este sprint verifico las reglas del viaje, la seguridad, la integración y el comportamiento con carga.”

| Orden | Qué abres | Qué explicas con tus palabras |
| --- | --- | --- |
| 1 | Tarea 01 · Jest y cobertura | “Compruebo reglas de cotización, viaje y acceso. La ejecución registrada tiene 62 pruebas correctas. La cobertura indica cuánto código seleccionado ejecutaron las pruebas.” |
| 2 | Tarea 02 · Integración Firebase | “Aquí pruebo componentes trabajando juntos: API, autenticación y base de datos local. Verifico permisos, cotización, solicitud y cierre del viaje sin cobrar dos veces.” |
| 3 | Tarea 03 · Postman | “Muestro el recorrido del pasajero y del conductor. También envío datos incorrectos para comprobar que el servidor los rechaza.” En Postman abre la colección MotoYa · Sprint 02 · Pruebas en vivo y elige Run, una iteración. |
| 4 | Tarea 04 · Swagger | “Esta es la documentación de la API: describe las operaciones, los datos que reciben y sus respuestas. Sirve para conectar la app con el backend.” |
| 5 | Tarea 05 · k6 | “Simulo hasta 2000 usuarios virtuales consultando ofertas. Mido errores y tiempo de respuesta.” La prueba dura varios minutos; muestra la ejecución y luego el reporte. |
| 6 | Tarea 06 · Flutter y arquitectura | “Reviso el código de la app, sus pruebas y que las dependencias respeten las capas.” Esta tarea puede tardar; puedes mostrar su resultado al terminar. |

**Cierre:** “Las pruebas funcionales comprueban que el flujo responde como se espera. La carga también permite descubrir límites de rendimiento. Los resultados se guardan para compararlos.”

## Por qué aparece rojo

| Lo que ves | Qué significa | Qué dices |
| --- | --- | --- |
| Postman: HTTP 401, con PASS y Failed (0) | Se rechazó una petición sin sesión, tal como esperaba la prueba. | “El servidor protege la operación y exige iniciar sesión.” |
| Postman: HTTP 409, con PASS | Se rechazó un conflicto, por ejemplo reutilizar una cotización o cerrar dos veces un viaje. | “El servidor evita operaciones repetidas.” |
| Postman: Failed mayor que cero | Una comprobación no obtuvo lo esperado. | “Esta comprobación necesita revisión.” |
| Jest: porcentajes rojos en cobertura, aunque las pruebas pasen | Hay código o caminos que las pruebas no recorrieron. | “Las pruebas ejecutadas pasan, pero todavía hay caminos sin comprobar.” |
| k6: umbral rojo o código 99 | La prueba terminó y no alcanzó al menos una meta configurada. | “La meta de velocidad no se cumplió en este entorno.” |
| Integración: fail 1, código 1, EADDRINUSE | La ejecución falló porque el puerto estaba ocupado. | “Fue un conflicto al iniciar los servicios locales.” |
| Firestore: PERMISSION_DENIED seguido de prueba aprobada | Se intentó leer o escribir sin permiso para comprobar las reglas de seguridad. | “La base de datos bloqueó el acceso indebido; era el resultado esperado.” |
| Firebase: SIGINT al cerrar | Se solicitó detener los emuladores. | “Es el cierre de los servicios; el resultado se determina por pass, fail y código de salida.” |

Tu captura correspondía a un fallo real de inicio: el puerto 8799 estaba ocupado por la demo. La integración usa ahora el puerto 8899 para su proveedor simulado. Muestra siempre el resultado de la ejecución; los colores solos no indican si pasó.

## Cómo explicar las cifras

- **23 comprobaciones de Postman** no son 23 usuarios. La colección tiene 17 peticiones y una petición puede tener varias comprobaciones. La captura muestra una iteración, con 23 aprobadas y 0 fallidas.
- **HTTP 200** significa que una petición respondió correctamente. No significa que se conectaron 200 usuarios.
- **2000 usuarios virtuales** son sesiones simuladas por k6. La prueba sube la carga hasta ese número; no son personas ni 2000 teléfonos.
- **75,19 % de cobertura de líneas** es el valor registrado del conjunto de archivos backend seleccionado. No significa que toda la app tenga ese porcentaje ni que esté libre de errores.
- **p95** es el tiempo que no superó el 95 % de las peticiones de la muestra. El 5 % restante tardó más.
- **Carga registrada:** 69 866 consultas, 0 % de errores HTTP y p95 de **1,91 segundos**. La meta era menos de **1,5 segundos**, por eso la meta de velocidad **no se cumplió**. Una ejecución nueva puede dar otros tiempos.

## Preguntas de la maestra y respuestas cortas

**¿Qué backend tienes?** “Cloud Functions de Firebase con Node.js y TypeScript. Centraliza reglas, tarifas, permisos y estados del viaje.”

**¿Qué base de datos usas en estas pruebas?** “Cloud Firestore, una base NoSQL de documentos. Para la demostración uso su emulador local y cuentas de prueba.”

**¿Dónde se obtiene la distancia?** “La cotización del backend consulta un proveedor de rutas. En estas pruebas uso un proveedor local con una ruta fija para repetir el mismo caso. Eso prueba el flujo; no valida calles reales.”

**¿Por qué no se cobra dos veces?** “El cierre usa una transacción y valida el estado del viaje. Aunque lleguen dos peticiones, solo una debe descontar la comisión.”

**¿Pasó la prueba de 2000 usuarios?** “La ejecución registrada no tuvo errores HTTP, pero no cumplió la meta de velocidad. No afirmo que soporte toda la aplicación en producción: aquí se midieron consultas de ofertas en mi equipo.”

**¿Son pruebas del APK?** “Estas pruebas verifican el backend local y el código Flutter. La demostración en un teléfono es una verificación adicional.”

## Dónde quedan los resultados

- **Resultados/01-jest.log:** salida de Jest.
- **Cobertura/index.html:** abre con el navegador para ver cobertura.
- **Resultados/02-integracion.log:** salida de la última integración.
- **Resultados/evidencias/integracion-http.json:** mediciones HTTP de integración.
- **Resultados/evidencias/k6-2000.json** y **k6-2000.log:** mediciones de carga.
- **Resultados/evidencias/Postman-Sprint02.postman_test_run.json:** ejecución de Postman guardada previamente. Para guardar una nueva, expórtala desde Postman.
- **API/index.html:** documentación guardada para consultar; para probar la API en vivo usa la tarea 04.

Los registros numerados se reemplazan al repetir su tarea. Copia el archivo si necesitas conservar varias ejecuciones. Los reportes antiguos sirven de evidencia, pero no significan que la prueba esté corriendo en vivo. Lleva el proyecto completo y ensaya en este mismo equipo.
