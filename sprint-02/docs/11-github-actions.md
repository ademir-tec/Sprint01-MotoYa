# GitHub Actions: pruebas automatizadas del Sprint 02

El flujo [MotoYa - Sprint 02](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02.yml) está definido en [sprint02.yml](../../.github/workflows/sprint02.yml).

## Ejecución automática

Los cambios del código de `sprint-02/implementacion` o del workflow en `main` disparan una verificación. También se verifica un pull request que modifique esas rutas. Un cambio exclusivo de documentación no repite todas las pruebas.

| Paso | Qué verifica |
| --- | --- |
| Node.js 22 y Java 21 | Preparación del runner de GitHub |
| npm ci | Instalación a partir del lockfile |
| Jest con cobertura | Compilación, cinco suites de negocio/rutas/API y cobertura seleccionada |
| Unitarias previas | Reglas y utilidades incluidas en el backend |
| Integración con Firebase local | Contrato, identidad, reglas, recorrido, solicitudes y cierres concurrentes |
| Artefacto | Logs, reporte HTML de cobertura y JSON generados en esa ejecución |

Usa `demo-motoya` y el correo ficticio del preparador. No requiere claves de producción ni inicio de sesión de Firebase. No despliega Functions ni crea un APK. El código Flutter seleccionado no compila aisladamente, por eso este workflow valida el backend completo incluido.

## Mostrarlo en clase

1. Abrir la pestaña **Actions** del repositorio.
2. Elegir **MotoYa - Sprint 02** y abrir una ejecución.
3. Abrir el trabajo **Backend - Jest, cobertura e integracion**.
4. Mostrar los pasos y los resúmenes reales de pruebas. Un paso verde indica que terminó sin error; no certifica toda la app.
5. Volver al resumen y descargar **sprint02-backend-ID** en **Artifacts**. Su reporte HTML se abre después de extraer el archivo.

Para repetir: **Run workflow**, rama `main` y confirmar. El workflow debe existir en la rama principal para poder lanzarlo manualmente; ese comportamiento está descrito en la [documentación de GitHub](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_dispatch).

## k6 opcional hasta 2000 usuarios

En **Run workflow**, marcar **Ejecutar tambien k6 hasta 2000 usuarios**. Primero se verifica el backend; si pasa, se prepara otro runner para la carga. El binario oficial de k6 2.4.0 para Linux se comprueba con SHA-256.

Los umbrales se mantienen: p95 menor que 1500 ms, errores HTTP menores que 1 % y comprobaciones mayores que 99 %. El código 99 provoca un fallo visible del paso cuando una meta no se cumple. Las evidencias se suben aunque falle ese umbral. No se usa `continue-on-error` para ocultarlo.

Un resultado del runner de GitHub es una medición diferente de la laptop: se conserva por separado y no reemplaza automáticamente los archivos históricos publicados en `sprint-02/evidencias`. No implica medir el autoescalado de Cloud Functions, porque siguen usándose servicios locales dentro del runner.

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
