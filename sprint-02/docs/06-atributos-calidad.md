# Escenarios de calidad y medición

Los siguientes objetivos guían la verificación del recorrido del Sprint 02. La columna de evidencia distingue las comprobaciones automatizadas de las mediciones que requieren una ejecución específica.

| ID / atributo | Estímulo y entorno | Respuesta esperada / medida | Herramienta | Evidencia |
| --- | --- | --- | --- | --- |
| EC-01 Seguridad | Un cliente sin token llama a la API. | Rechazar con 401 antes de ejecutar el caso de uso. Ninguna solicitud creada. | Jest + Auth/Functions locales; Postman como exploración manual | `rest.test.cjs` e integración HTTP |
| EC-02 Integridad | Un APK envía `km: 0.01` o usa una cotización de otro pasajero. | Ignorar km del cliente; 404 para cotización ajena; conservar distancia del proveedor. | Jest y Firestore local | `quotes.test.cjs`, integración HTTP |
| EC-03 Concurrencia | Dos solicitudes usan una misma cotización al mismo tiempo. | Una creación 201, un conflicto 409 y un documento de solicitud. | Jest + Firestore/Functions locales | Integración HTTP; doble en memoria como apoyo |
| EC-04 Consistencia financiera | Dos cierres llegan simultáneamente para el mismo viaje. | Un descuento y un movimiento. El segundo cierre recibe 409. | Jest + Firestore local | `trips.test.cjs`, integración HTTP |
| EC-05 Resiliencia | El proveedor falla o no responde. | Timeout máximo configurado de 8 s; error controlado; sin cotización utilizable ni precio estimado en modo real. | Jest con adaptador HTTP y pruebas Flutter | `routing.test.cjs`, `server_quote_test.dart`. No equivale a una medición de interrupción de producción. |
| EC-06 Eficiencia | Se solicita la misma ruta dentro de 60 s. | Una consulta al proveedor mientras la entrada sigue vigente; repetir tras vencimiento. | Jest con reloj controlado y contador de llamadas | `routing.test.cjs` |
| EC-07 Mantenibilidad | Un cambio introduce dependencias externas en dominio/aplicación. | El control de arquitectura falla; compilación y pruebas detectan regresiones. | Python, TypeScript, Flutter Analyze y Jest | Control en el proyecto original; [CI backend ejecutado y aprobado](11-github-actions.md) |
| EC-08 Rendimiento | Usuarios consultan sus ofertas en entorno local con datos y token válidos. | Meta k6: p95 < 1.500 ms; fallos HTTP < 1%; comprobaciones > 99%. | k6, JSON y monitor de memoria | Ejecutado: p95 1.906,76 ms, errores 0 %, comprobaciones 100 %. Meta de latencia incumplida. |
| EC-09 Escalabilidad | Carga progresiva hasta 2.000 usuarios virtuales con cuentas distintas. | Observar degradación y recursos sin extrapolar capacidad de producción. | k6 + Auth/Firestore locales y host de la función HTTP | Máximo observado: 2.000 VU; 69.866 consultas. Entorno Express local, sin autoescalado de Cloud Functions administrado. |
| EC-10 Control de uso | Un usuario supera diez cotizaciones en un minuto. | Rechazar el siguiente intento con 429 sin consultar rutas. Restablecer cuota al cambiar de minuto. | Jest + contador persistente | `quotes.test.cjs` |

## Cómo presentar las evidencias

- Concurrencia e integridad financiera: ejecutar `npm run test:integration` y revisar los dos intentos simultáneos en [la prueba HTTP](../implementacion/functions/test/integration/http.test.cjs).
- Seguridad, caché, límites y fallos de rutas: ejecutar `npm run test:coverage`.
- Rendimiento: consultar [el gráfico](../recursos/resultado-k6.png), [los resultados](07-resultados.md) y el JSON de k6.
- La prueba de lecturas con 2000 usuarios no reemplaza la prueba de cierres concurrentes.
- Disponibilidad mensual, accesibilidad, usabilidad, GPS bajo carga y autoescalado administrado no se midieron en esta entrega.

Las instrucciones completas están en [reproducción](08-reproduccion.md). Los nombres de código de la tabla se resuelven dentro de `../implementacion/functions/`. El control Python y las pruebas Flutter completas se ejecutaron en el proyecto móvil original y no se presentan como ejecutables desde la selección Flutter de esta carpeta.
