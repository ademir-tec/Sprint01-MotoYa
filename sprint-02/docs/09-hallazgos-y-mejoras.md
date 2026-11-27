# Hallazgos, límites y mejoras

## Incidentes observados

| Situación | Causa observada | Acción tomada | Qué demuestra |
| --- | --- | --- | --- |
| Integración no inicia | Demo e integración intentaban usar 8799 | Proveedor de integración separado al 8899; nueva ejecución con cuatro pruebas aprobadas | Se corrigió un conflicto del entorno, no una regla del negocio |
| Primer intento de carga detenido | RAM libre de aproximadamente 0,49 GB | Parada bajo 1 GB, revisión previa de 2 GB y evidencias por intento | Ese intento quedó incompleto; no se usa para acreditar 2000 usuarios |
| Nueva carga completa, código 99 | p95 de 1,91 s frente a meta menor que 1,5 s | Conservar resultado y registrar necesidad de diagnóstico | El umbral de latencia no se cumplió; no se oculta cambiando colores o metas |
| Aviso de Java en VS Code | Importador Java/Gradle con versiones incompatibles | Ventana de exposición sin importar proyectos Java innecesarios | No sustituye una compilación Android ni altera los resultados de k6 |

El registro del intento interrumpido está en [incidentes](../evidencias/incidentes/carga-interrumpida-memoria.json). No se incorpora como resultado propio un resumen antiguo que pudiera haber quedado en el mismo directorio.

## Plan de mejora del rendimiento

1. Repetir el mismo escenario con condiciones similares y documentar hardware, versiones, memoria y procesos concurrentes.
2. Añadir mediciones por etapa y series temporales para separar 100, 500, 1000 y 2000 usuarios; el resumen actual no identifica el p95 de cada etapa.
3. Medir tiempos de autenticación, consultas Firestore y serialización para localizar el cuello de botella antes de optimizar.
4. Evaluar índices, tamaño de respuesta y frecuencia de consultas según los resultados. No almacenar saldos ni estados financieros en una caché de rutas.
5. Separar generador y backend en un entorno controlado, adaptando antes la restricción localhost del script. Repetir y comparar p95, errores y recursos.

Estas acciones son propuestas de mejora, no optimizaciones ya ejecutadas ni una prueba de que alguna de ellas explica por sí sola la latencia.

## Estado de CI/CD

Se incorporó un workflow activo en este repositorio académico para ejecutar Jest, cobertura, pruebas unitarias e integración con emuladores. La carga k6 se solicita manualmente. La configuración no despliega el sistema ni sustituye las mediciones locales publicadas. El resultado real de las ejecuciones se documenta en [GitHub Actions](11-github-actions.md).

## Otras verificaciones pendientes

- Rutas HTTPS reales, cobertura y restricciones para motocicletas.
- Compilación e instalación de un APK correspondiente a este Sprint; las pruebas Flutter no la sustituyen.
- Disponibilidad, accesibilidad, usabilidad, GPS y escrituras de viajes bajo carga.
- Auditoría de dependencias: el entorno de desarrollo reportó avisos npm; no se presentan como resueltos ni como una auditoría integral.
