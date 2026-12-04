# Medición progresiva por niveles

El workflow 06 permite elegir el plan **niveles** para ejecutar 100, 500, 1000 y 2000 usuarios en procesos k6 separados, en ese orden. La API y los emuladores se mantienen en el mismo runner, por lo que es una prueba secuencial con backend caliente, no cuatro entornos nuevos.

Cada nivel sube desde cero durante 20 segundos, sostiene el objetivo 40 segundos y baja durante 10 segundos. Hay una pausa de 10 segundos entre niveles. Se ejecuta antes una prueba pequeña de diez usuarios; si falla o se detecta falta de memoria, no se fuerza la carga mayor.

## Qué se compara

- Todas las fases: peticiones, errores, comprobaciones y p95 HTTP, conservando las metas originales.
- Tramo estable: peticiones iniciadas entre los segundos 20 y 60, con sus propios errores, comprobaciones y p95.
- Tiempo total observado por el cliente, incluyendo esperas de conexión; se publica como diagnóstico y no reemplaza al p95 HTTP.
- Timeouts en el tramo estable, CPU total del host, CPU del proceso API respecto a un núcleo, conexiones activas, RAM libre, RSS de la API y retraso máximo del bucle de eventos.

Se mantienen p95 HTTP menor que 1500 ms, errores HTTP menores que 1 % y comprobaciones mayores que 99 %, para el total y para el tramo estable. La muestra estable debe contener peticiones. Un umbral incumplido conserva el código 99; se completan los niveles restantes para comparar, salvo una interrupción técnica o por recursos.

Los valores de CPU, conexiones y memoria se muestrean cada cinco segundos. No son un perfil exhaustivo ni permiten atribuir por sí solos la saturación a Firestore o al backend. El máximo de conexiones es el máximo observado en las muestras.

## Repetir

En **Actions → 06 - Carga k6 - 2000 usuarios → Run workflow**, elegir **niveles**. El plan **original** conserva la subida anterior con un único resumen global.

Los artefactos incluyen un JSON y un log por nivel, **k6-niveles.json** como tabla comparable y **k6-entorno.json** con la telemetría. El resumen del workflow muestra la tabla aunque algún umbral falle.

La nueva separación de fases y la duración de cada nivel cambian el método frente a los ensayos anteriores. No se atribuyen diferencias a una optimización del código: el backend no se optimizó para esta medición.
