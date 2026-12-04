# GitHub Actions: pruebas separadas del Sprint 02

Cada tipo de verificación aparece como un workflow independiente en el menú izquierdo de **Actions**. Así se puede ejecutar, revisar y descargar su evidencia por separado.

| Número | Workflow | Ejecución |
| --- | --- | --- |
| 01 | [Compilacion TypeScript](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-01-compilacion.yml) | Automática y manual |
| 02 | [Jest - reglas del negocio](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-02-jest.yml) | Automática y manual |
| 03 | [Cobertura del backend](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-03-cobertura.yml) | Automática y manual |
| 04 | [Pruebas unitarias previas](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-04-unitarias.yml) | Automática y manual |
| 05 | [Integracion y concurrencia](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-05-integracion.yml) | Automática y manual |
| 06 | [Carga k6 - 2000 usuarios](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-06-carga.yml) | Solo manual |

## Qué comprueba cada uno

1. **Compilación:** TypeScript comprueba tipos y genera el código del backend.
2. **Jest:** ejecuta las cinco suites de cotizaciones, viajes, rutas, REST y OpenAPI. La referencia anterior es de 62 pruebas.
3. **Cobertura:** repite las suites Jest instrumentando el código y produce los porcentajes y el reporte HTML. Las 62 pruebas no son casos adicionales a los del workflow 02.
4. **Unitarias previas:** ejecuta las 11 pruebas de utilidades y reglas incluidas previamente.
5. **Integración y concurrencia:** usa Java 21 y Auth, Firestore y Functions Emulator. Comprueba documentación, identidad, reglas y operaciones simultáneas; la referencia anterior es de cuatro pruebas.
6. **Carga k6:** prepara cuentas distintas, ejecuta una carga pequeña y sube hasta 2000 usuarios. Mantiene los umbrales y puede terminar con código 99 si no se cumplen.

Las primeras cinco verificaciones corren al modificar código de sprint-02/implementacion o su propio archivo YAML. Un cambio solo de documentación no repite las pruebas. También pueden lanzarse manualmente. Cada workflow usa un runner independiente e instala sus propias dependencias; las verificaciones no dependen de que otra haya terminado.

## Mostrar y repetir una prueba

1. Abrir [Actions](https://github.com/ademir-tec/Sprint01-MotoYa/actions).
2. Elegir en el menú izquierdo la prueba numerada que se quiere mostrar.
3. Abrir una ejecución y su trabajo para desplegar los pasos y registros.
4. Para repetirla, pulsar **Run workflow**, seleccionar main y confirmar.
5. Para descargar resultados, volver al resumen de esa ejecución y abrir su artefacto **sprint02-NOMBRE-ID**. Cada prueba conserva sus propios archivos durante 30 días.

Para k6 se elige directamente **06 - Carga k6 - 2000 usuarios** y se pulsa **Run workflow**; ya no hay que activar una casilla dentro del workflow anterior. No se ejecuta automáticamente con cada commit.

## Cómo interpretar el resultado

- Verde: esa verificación terminó sin error. No significa que se evaluó toda la aplicación.
- Rojo: revisar el paso y su registro. En k6, código 99 indica un umbral incumplido; no se oculta el fallo.
- Una ejecución omitida no cuenta como una prueba ejecutada.
- Los servicios Firebase corren como emuladores de demo-motoya; no se usan claves de producción, no hay despliegue y no se construye el APK.
- Las mediciones del runner de GitHub se conservan separadas de los resultados de la laptop.

Los archivos están en [.github/workflows](../../.github/workflows). La ejecución independiente permite revisar cada prueba sin navegar por un único trabajo agrupado. [Referencia de workflows de GitHub](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax).

## Ejecuciones separadas comprobadas

Las cinco verificaciones automáticas de esta configuración terminaron en **success**. Cada una tiene una ejecución y un artefacto independiente:

| Prueba | Resultado |
| --- | --- |
| [01 - Compilacion TypeScript - main](https://github.com/ademir-tec/Sprint01-MotoYa/actions/runs/47271496885) | Aprobada |
| [02 - Jest - reglas del negocio - main](https://github.com/ademir-tec/Sprint01-MotoYa/actions/runs/47271496916) | Aprobada |
| [03 - Cobertura del backend - main](https://github.com/ademir-tec/Sprint01-MotoYa/actions/runs/47271496992) | Aprobada |
| [04 - Pruebas unitarias previas - main](https://github.com/ademir-tec/Sprint01-MotoYa/actions/runs/47271497038) | Aprobada |
| [05 - Integracion y concurrencia - main](https://github.com/ademir-tec/Sprint01-MotoYa/actions/runs/47271497070) | Aprobada |

La carga k6 continúa como workflow manual y no se ejecutó en esta comprobación. Los identificadores, SHA y nombres de los artefactos están en [el registro de ejecuciones separadas](../evidencias/github-actions/ejecuciones-separadas.json).

## Ejecución independiente de la carga k6

[Abrir la prueba 6 en GitHub](https://github.com/ademir-tec/Sprint01-MotoYa/actions/runs/47271936832). Resultado del workflow: **failure**.

La carga **se completó** dentro del runner de GitHub. Los resultados son independientes de los obtenidos en la laptop.

| Medición | Resultado en GitHub |
| --- | --- |
| Usuarios virtuales máximos observados | 2 000 |
| Peticiones completadas | 53 524 |
| Peticiones por segundo, promedio | 442,75 |
| Peticiones fallidas | 2 264 |
| Errores HTTP | 4,2299 % |
| Comprobaciones correctas | 95,770 % |
| Tiempo promedio | 598,26 ms |
| Mediana / p50 | 457,83 ms |
| p95 | 853,55 ms |
| Código de k6 | 99 |

| Umbral | Resultado |
| --- | --- |
| p95 menor que 1500 ms | Cumplido |
| Errores HTTP menores que 1 % | No cumplido |
| Comprobaciones mayores que 99 % | No cumplido |

El registro de esta ejecución contiene peticiones con `request timeout`. El p95 puede cumplir su meta mientras la tasa de errores no la cumple; deben interpretarse juntos. No se atribuye una causa específica a los timeouts sin un diagnóstico adicional.

El p95 agrega todas las etapas del escenario; no es una medición aislada del tramo de 2000 usuarios. El generador, la API Express y los emuladores de Auth/Firestore comparten el runner: no se mide el autoescalado administrado de Cloud Functions. No se atribuyen las diferencias respecto a la laptop a una optimización del código sin un experimento comparable.

[Ver evidencia de esta ejecución](../evidencias/github-actions/k6-47271936832/). Las métricas locales previas conservan su fecha y no se reemplazan con estos resultados.

## Plan progresivo de 100, 500, 1000 y 2000 usuarios

El workflow 06 permite elegir **niveles** (predeterminado) u **original** al pulsar **Run workflow**. La ejecución progresiva completó los cuatro niveles y conservó un resumen y registros por nivel. Consulta [método y resultados detallados](12-carga-por-niveles.md). En ese ensayo, 100, 500 y 1000 cumplieron; 2000 incumplió las metas de errores y comprobaciones. [Abrir ejecución](https://github.com/ademir-tec/Sprint01-MotoYa/actions/runs/47275705991).

## Historial de la configuración anterior

La siguiente evidencia corresponde al workflow original agrupado, del 27 de noviembre. Se conserva como historial y no acredita por sí sola las ejecuciones de los nuevos workflows separados.

## Primera ejecución comprobada

**Resultado: SUCCESS.** [Abrir la ejecución real](https://github.com/ademir-tec/Sprint01-MotoYa/actions/runs/46060101716).

| Verificación en GitHub | Resultado |
| --- | --- |
| Entorno | Ubuntu, Node.js 22, Java 21 |
| TypeScript | Compilación completada |
| Jest | 62 pruebas aprobadas en cinco suites |
| Unitarias previas | 11 aprobadas, cero fallidas |
| Integración Firebase | Cuatro aprobadas, cero fallidas; incluye concurrencia |
| Cobertura de líneas del conjunto seleccionado | 75.19 % |
| Artefacto | `sprint02-backend-46060101716` generado |
| k6 en esta ejecución | Omitido: requiere la opción manual |

Las [evidencias descargadas de Actions](../evidencias/github-actions/) incluyen los logs, cobertura y mediciones HTTP. [Metadata de la ejecución](../evidencias/github-actions/ejecucion.json) conserva su URL, SHA y estado. No se confunden con los resultados locales de la carga k6.

El artefacto de GitHub se conserva 30 días; la copia de evidencias añadida al repositorio mantiene los registros seleccionados para consultar la entrega después.
