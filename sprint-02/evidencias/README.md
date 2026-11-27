# Evidencias de la entrega

Los JSON son datos de las ejecuciones, no resultados inventados a partir de metas. Los logs conservan mensajes de las herramientas; se normalizaron rutas personales y se retiraron posibles tokens. Los identificadores utilizados corresponden a cuentas ficticias de emuladores.

| Archivo | Para qué sirve |
| --- | --- |
| `jest.log` | Comprobar cinco suites y 62 pruebas |
| `cobertura-resumen.json` | Revisar numeradores y porcentajes del conjunto seleccionado |
| `integracion.log` | Comprobar cuatro pruebas sobre servicios locales |
| `integracion-http.json` | Códigos HTTP y tiempos por petición, sin tokens ni PIN |
| `postman/` | Exportación de la ejecución de 17 peticiones y 23 comprobaciones |
| `k6/k6-2000.json` | Resumen cuantitativo de la carga completa publicada |
| `k6/k6-2000.log` | Salida de k6 y el umbral incumplido |
| `k6/k6-entorno.json` | Fecha, entorno, memoria, códigos y estado de las ejecuciones |
| `k6/k6-smoke-10.*` | Comprobación previa con diez usuarios |
| `reproduccion/` | Comprobación independiente de que la carpeta publicada instala, compila y pasa sus pruebas backend |
| `github-actions/` | Logs, métricas y estado de la primera ejecución real aprobada en GitHub |
| `incidentes/` | Intento detenido por memoria; no es la carga completa |
| `manifest-sha256.json` | Huella de los archivos de evidencia para comprobar su integridad |

Una ejecución completa puede no aprobar todos sus umbrales. Código 99 de k6 significa que se completó pero al menos una meta falló. El informe explica cuál. Las fechas de cada archivo permiten distinguir las ejecuciones.
