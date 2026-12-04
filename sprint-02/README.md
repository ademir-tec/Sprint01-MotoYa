# MotoYa | Sprint 02

[![Compilacion TypeScript](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-01-compilacion.yml/badge.svg?branch=main)](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-01-compilacion.yml)
[![Jest - reglas del negocio](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-02-jest.yml/badge.svg?branch=main)](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-02-jest.yml)
[![Cobertura del backend](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-03-cobertura.yml/badge.svg?branch=main)](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-03-cobertura.yml)
[![Pruebas unitarias previas](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-04-unitarias.yml/badge.svg?branch=main)](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-04-unitarias.yml)
[![Integracion y concurrencia](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-05-integracion.yml/badge.svg?branch=main)](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-05-integracion.yml)


[![Carga k6](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-06-carga.yml/badge.svg?branch=main)](https://github.com/ademir-tec/Sprint01-MotoYa/actions/workflows/sprint02-06-carga.yml)

## Implementación y validación de la arquitectura de software

| Dato | Información |
| --- | --- |
| Universidad | Universidad Nacional de San Cristóbal de Huamanga |
| Escuela | Ingeniería de Sistemas |
| Curso | Arquitectura de Software [IS-488] |
| Docente | Ing. Lizbeth Jaico Quispe |
| Estudiante | Ayala Arango, Alvaro Ademir |
| Proyecto | MotoYa: transporte en motolineal en Huamanga, Ayacucho |
| Entregable | Sprint 02: implementación y validación |
| Fecha de documentación | 27 de noviembre de 2026 |

En este sprint llevé a código el recorrido de cotización y viaje, manteniendo el estilo cliente-servidor y el enfoque de Arquitectura Limpia definidos en el [Sprint 01](../README.md). Evalué reglas del negocio, permisos, concurrencia, consistencia financiera y tiempos de respuesta con herramientas distintas según el objetivo.

## Medición progresiva por niveles

![Resultados progresivos](recursos/carga-por-niveles.png)

Los ensayos de **100, 500 y 1000 usuarios cumplieron las metas**. El de **2000 usuarios no cumplió**: registró 9,11 % de errores en el tramo estable y 7,40 % en el total. El p95 total del cliente llegó a 10 segundos. [Consultar el método, recursos y evidencia](docs/12-carga-por-niveles.md).

## Medición local anterior

![Resultado de la carga con k6](recursos/resultado-k6.png)

La carga local documentada alcanzó **2000 usuarios virtuales**, completó **69 866 consultas** y registró **0 % de errores HTTP**. El **p95 fue 1,91 segundos**, por encima de la meta de **1,5 segundos**. Por tanto, la meta de latencia **no se cumplió**. La prueba terminó con código 99 y su evidencia se conserva sin presentar el resultado como aprobado.

La prueba 6 también cuenta con una [ejecución independiente en GitHub](docs/11-github-actions.md#ejecución-independiente-de-la-carga-k6), con sus propias métricas y entorno.

## Índice de la entrega

| Bloque | Contenido |
| --- | --- |
| 01 | [Alcance y trazabilidad](docs/01-alcance-y-trazabilidad.md) |
| 02 | [Arquitectura, módulos, SOLID y patrones](docs/02-arquitectura-y-patrones.md) |
| 03 | [Especificaciones SDD y aceptación](docs/03-especificaciones-sdd.md) |
| 04 | [API, autenticación y permisos](docs/04-api-y-autenticacion.md) |
| 05 | [Base de datos, transacciones y caché](docs/05-base-datos-y-cache.md) |
| 06 | [Atributos de calidad y herramientas](docs/06-atributos-calidad.md) |
| 07 | [Resultados medidos y análisis](docs/07-resultados.md) |
| 08 | [Repetir las pruebas y abrir Swagger](docs/08-reproduccion.md) |
| 09 | [Hallazgos, incidentes y mejoras](docs/09-hallazgos-y-mejoras.md) |
| 10 | [Guía de exposición](docs/10-guia-exposicion.md) |
| 11 | [GitHub Actions: automatización y evidencias](docs/11-github-actions.md) |
| 12 | [Medición progresiva de carga por niveles](docs/12-carga-por-niveles.md) |
| Código | [Backend, pruebas y selección Flutter](implementacion/README.md) |
| API | [OpenAPI](api/openapi.json) y [colección Postman](api/MotoYa-Sprint02.postman_collection.json) |
| Cobertura | [Reporte HTML](recursos/cobertura/index.html) y [resumen JSON](evidencias/cobertura-resumen.json) |
| Evidencias | [Registros, JSON y fechas](evidencias/README.md) |
| Material | [Gráfico PNG](recursos/resultado-k6.png), [PDF](recursos/resultado-k6.pdf) y [HTML](recursos/resultado-k6.html) |

## Qué se implementó y comprobó

- Cotización obtenida por el servidor, con distancia del proveedor, recomendación, límites y vencimiento.
- Solicitud mediante `quoteId` propio y de un solo uso; los kilómetros del cliente no son la autoridad.
- Ofertas, elección del conductor, PIN, estados del viaje y cierre con transacciones.
- Ocho operaciones REST autenticadas, documentadas con OpenAPI/Swagger.
- Caché de rutas de 60 segundos y control de diez intentos de cotización por usuario y minuto.
- 62 pruebas Jest y cuatro de integración aprobadas; Postman con 23 comprobaciones correctas.
- Dos solicitudes simultáneas producen una sola creación; dos cierres simultáneos producen un solo descuento.

## Alcance de las mediciones

Las pruebas usan emuladores locales de Firebase y un proveedor de rutas fijo para integración. k6 monta la función HTTP exportada en un proceso Express local y consulta ofertas con cuentas distintas. No se mide el autoescalado de Cloud Functions, disponibilidad mensual, GPS bajo carga ni el recorrido completo en producción.

El código backend y sus pruebas se incluyen para revisión y reproducción. La selección Flutter no es un proyecto móvil independiente. No se publica un APK nuevo. GitHub Actions automatiza las verificaciones del backend; su estado y evidencias se consultan en [la guía de Actions](docs/11-github-actions.md).

GitHub permite leer Markdown, ver PNG y descargar PDF. Para usar Swagger o los reportes HTML se descarga la carpeta; las pruebas en vivo requieren iniciar los servicios como explica la guía.
