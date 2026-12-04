# Resultados medidos y análisis

Fecha de la carga principal: **27/11/2026 a las 13:26, hora de Lima**. Los resultados corresponden a ejecuciones locales. Cada evidencia conserva su fecha: las verificaciones de Jest, Flutter, Postman, integración y k6 no se presentan como una única ejecución simultánea.

## Resumen

| Verificación | Resultado registrado | Evidencia |
| --- | --- | --- |
| TypeScript | Compilación completada | [Salida Jest](../evidencias/jest.log), que incluye `tsc` |
| Jest | 62 pruebas aprobadas, cinco suites | [Registro](../evidencias/jest.log) |
| Integración con emuladores | Cuatro pruebas aprobadas, cero fallidas | [Registro](../evidencias/integracion.log) |
| Postman | 17 peticiones, 23 comprobaciones aprobadas, 0 fallidas | [Exportación](../evidencias/postman/Postman-Sprint02.postman_test_run.json) |
| Flutter completo | 207 pruebas aprobadas, resultado previo del proyecto móvil | Requiere el proyecto Flutter completo; no hay registro completo independiente incluido |
| Flutter Analyze | Sin observaciones en la verificación previa | No se confunde con una compilación o prueba del APK |
| Arquitectura | Control previo aprobado en 242 bibliotecas | Script y fuentes completas en el proyecto original |
| k6 pequeño | 10 usuarios, código 0 | [JSON](../evidencias/k6/k6-smoke-10.json) |
| k6 principal | 2000 usuarios máximos; código 99 | [JSON](../evidencias/k6/k6-2000.json) |

Los resultados históricos de Flutter y del control de arquitectura se identifican como tales; las evidencias crudas publicadas corresponden principalmente al backend, Postman y k6. La primera ejecución de [GitHub Actions](https://github.com/ademir-tec/Sprint01-MotoYa/actions/runs/46060101716) terminó correctamente; sus registros se conservan por separado. La carga k6 no se ejecutó en ese workflow automático.

## Cobertura del backend seleccionado

| Métrica | Porcentaje |
| --- | --- |
| Líneas | 75,19 % |
| Sentencias | 75,00 % |
| Funciones | 75,75 % |
| Ramas | 59,07 % |

[Abrir reporte HTML de cobertura](../recursos/cobertura/index.html) después de descargar la carpeta.

El conjunto incluye cotizaciones, viajes de aplicación y dominio, rutas HTTP y router REST. No es la cobertura de toda la app ni de todo el backend. Las cotizaciones, el adaptador de rutas y el router alcanzaron 100 % de líneas en este conjunto. [Resumen de cobertura](../evidencias/cobertura-resumen.json).

## Carga progresiva con k6

![Resultados de carga](../recursos/resultado-k6.png)

| Medida | Prueba pequeña | Carga principal |
| --- | --- | --- |
| Usuarios máximos observados | 10 | 2000 |
| Peticiones | 105 | 69 866 |
| Peticiones por segundo, promedio | 6,56 | 577,93 |
| Errores HTTP | 0,00 % | 0,00 % |
| Comprobaciones correctas | 100,00 % | 100,00 % |
| Tiempo promedio | 26,24 ms | 407,14 ms |
| Mediana / p50 | 24,83 ms | 168,46 ms |
| p90 | 38,47 ms | 1 210,45 ms |
| p95 | 40,33 ms | 1 906,76 ms |
| Tiempo máximo | 41,89 ms | 3 148,00 ms |
| Meta p95 menor que 1500 ms | Cumplida | **No cumplida** |
| Código de salida | 0 | 99 |

**Interpretación:** la ejecución principal se completó y no hubo errores HTTP ni comprobaciones fallidas. Sin embargo, el p95 fue **1,91 segundos**, superior a 1,5 segundos. Por eso la meta de latencia no se alcanzó. El p95 describe el conjunto de peticiones de todas las etapas; no es el promedio ni el p95 aislado del tramo de 2000 usuarios.

Cada usuario virtual consultó ofertas de su propia solicitud con una cuenta distinta. Se completaron 69 866 consultas; no se trata de 2000 peticiones por segundo ni de 2000 teléfonos. La demanda subió por etapas hasta 2000 y se sostuvo veinte segundos antes de bajar.

La RAM libre mínima observada fue 1,09 GB y el RSS máximo observado del proceso API fue 621,29 MB. Son muestras, no un perfil completo. No se activó la parada por memoria en esta ejecución. [Entorno y muestras](../evidencias/k6/k6-entorno.json).

## Integración HTTP y concurrencia

La muestra de integración registró **39 peticiones**, p50 de **86,64 ms** y p95 de **4 955,64 ms**. No es la misma medición que k6: incluye operaciones heterogéneas y arranques de trabajadores de Functions local. [Detalle](../evidencias/integracion-http.json).

- Dos solicitudes con la misma cotización: una respuesta 201 y una 409.
- Dos cierres simultáneos: una respuesta 200 y una 409; un movimiento y saldo 9,30 tras descontar 0,70 de un saldo inicial de 10.
- El proveedor de integración respondió una ruta fija de 2,1 km y 420 segundos. No valida calles reales ni restricciones para motos.
- Los rechazos 401, 404 y 409 fueron respuestas esperadas en los casos negativos; las comprobaciones aprobaron.

## Conclusión de la evaluación

El flujo funcional y los controles evaluados respondieron como se esperaba en las pruebas locales. La meta de latencia de la carga principal quedó pendiente. Estos datos orientan el diagnóstico y una nueva medición; no certifican disponibilidad mensual, autoescalado, seguridad completa ni el recorrido móvil completo en producción.

## Comprobación de la copia publicada

La carpeta independiente se instaló con `npm ci` y se verificó nuevamente: compilación TypeScript, 62 pruebas Jest, 11 unitarias previas y cuatro de integración aprobadas. El resultado de esta comprobación está [registrado por separado](../evidencias/reproduccion/verificacion.json), junto con [sus tiempos HTTP](../evidencias/reproduccion/integracion-http.json). No sustituye la carga k6 ni sus fechas.

## Verificación automatizada en GitHub Actions

La ejecución [46060101716](https://github.com/ademir-tec/Sprint01-MotoYa/actions/runs/46060101716) terminó en **success** con Node 22 y Java 21: compilación, 62 pruebas Jest, 11 unitarias y cuatro de integración aprobadas. Las [evidencias de CI](../evidencias/github-actions/) provienen del artefacto generado por GitHub. El trabajo opcional de k6 aparece omitido; los 2000 usuarios y el p95 de 1,91 s corresponden a la laptop y conservan su propia fecha.

## Prueba 6 ejecutada en GitHub

Se ejecutó de forma independiente el workflow manual de carga. Su resultado y métricas se consultan en [GitHub Actions](11-github-actions.md#ejecución-independiente-de-la-carga-k6) y en [los archivos originales](../evidencias/github-actions/k6-47271936832/). No se mezclan con la muestra local del 27 de noviembre.

## Medición progresiva con resultados por nivel

Se completaron ensayos separados de 100, 500, 1000 y 2000 usuarios, conservando datos de todas las fases y del tramo estable. Los tres primeros cumplieron; 2000 no cumplió. [Consultar la tabla, gráficos y recursos](12-carga-por-niveles.md). No se reemplazan ni se mezclan los registros de ensayos anteriores.
