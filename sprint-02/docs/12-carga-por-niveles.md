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

## Resultados de la ejecución por niveles

[Abrir la ejecución real](https://github.com/ademir-tec/Sprint01-MotoYa/actions/runs/47275705991). Los cuatro niveles terminaron; los tres primeros cumplieron y el de 2000 usuarios incumplió las metas de errores y comprobaciones. Por eso el workflow completo terminó con código 99.

![Gráficos por nivel](../recursos/carga-por-niveles.png)

| Usuarios objetivo / observados | Peticiones estables | Errores totales | Errores estables | p95 HTTP estable | p95 total estable | Resultado |
| --- | --- | --- | --- | --- | --- | --- |
| 100 / 100 | 3 962 | 0,00 % | 0,00 % | 14,22 ms | 14,00 ms | Cumple |
| 500 / 500 | 19 734 | 0,00 % | 0,00 % | 35,48 ms | 36,00 ms | Cumple |
| 1000 / 1000 | 30 532 | 0,00 % | 0,00 % | 469,36 ms | 469,00 ms | Cumple |
| 2000 / 2000 | 32 137 | 7,40 % | 9,11 % | 956,03 ms | 10 001,00 ms | No cumple |

El tiempo total del cliente registra también esperas de conexión. En 2000 usuarios, su p95 fue de 10 001 ms frente a 956 ms del p95 HTTP. Esta separación permite ver demoras que el tiempo HTTP no incluye. Hubo 2928 timeouts entre 32 137 peticiones iniciadas en el tramo estable. El total de todas las fases tuvo 7,40 % de errores.

| Usuarios | CPU host máxima observada | CPU API respecto a un núcleo | Conexiones máximas observadas | RAM libre mínima | Timeouts estables |
| --- | --- | --- | --- | --- | --- |
| 100 | 20,83 % | 30,57 % | 100 | 13,92 GB | 0 |
| 500 | 82,18 % | 71,98 % | 500 | 13,65 GB | 0 |
| 1000 | 98,95 % | 105,79 % | 1000 | 13,29 GB | 0 |
| 2000 | 99,75 % | 108,74 % | 1226 | 12,88 GB | 2928 |

Los máximos de CPU y conexiones son máximos observados en muestras de cinco segundos, no un registro continuo. El runner tenía cuatro CPU. El host mostró picos cercanos al 100 % y no se activó la parada por falta de RAM. Esto es compatible con saturación de recursos del entorno compartido, pero no identifica por sí solo al componente responsable. La CPU de la API suma sus hilos y puede superar el 100 % de un núcleo.

**Conclusión:** entre los niveles ensayados, 1000 usuarios cumplió y 2000 no cumplió. No se midió el límite exacto entre ambos ni se certifica capacidad de producción. Los resultados corresponden a este método, duración y entorno; el backend no se optimizó entre esta prueba y la anterior.

[Reporte PDF](../recursos/carga-por-niveles.pdf) · [Reporte HTML](../recursos/carga-por-niveles.html) · [Evidencias originales](../evidencias/github-actions/niveles-47275705991/).
