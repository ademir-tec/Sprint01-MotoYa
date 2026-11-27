# Alcance e implementación del Sprint 02

En este sprint implementé y evalué el recorrido de cotización, solicitud, oferta, asignación, PIN y cierre de viaje. La validación se centra en el backend y en las reglas críticas de dinero, propiedad y estados. La app móvil y el panel pertenecen al sistema; no todas sus operaciones forman parte de las ocho operaciones REST de esta entrega.

## Relación con el entregable

| Actividad | Desarrollo presentado | Evidencia |
| --- | --- | --- |
| Implementar el estilo arquitectónico | Clientes Flutter, backend Cloud Functions, documentos Firestore | [Arquitectura](02-arquitectura-y-patrones.md), código del backend |
| Aplicar el enfoque | Dominio y aplicación independientes de Firebase; adaptadores y composición | Capas en `implementacion/functions/src` |
| Especificaciones SDD | Historias, entradas, salidas, criterios y tareas | [SDD](03-especificaciones-sdd.md) |
| Endpoints REST con OpenAPI | Ocho operaciones con token y reglas por actor | [API](04-api-y-autenticacion.md), contrato y Swagger |
| Base de datos y caché | Transacciones Firestore y caché de rutas | [Datos](05-base-datos-y-cache.md) |
| SOLID y patrones | Puertos, adaptadores, decorador, composición y transacciones | [Diseño](02-arquitectura-y-patrones.md) |
| Jest y cobertura | 62 pruebas en cinco suites; cobertura del conjunto seleccionado | [Resultados](07-resultados.md) y JSON |
| Escenarios de calidad | Seguridad, integridad, concurrencia, resiliencia y rendimiento | [Matriz](06-atributos-calidad.md) |
| Carga hasta 2000 usuarios | Cuentas distintas y consultas de ofertas propias | Resumen, log, entorno y gráfico de k6 |
| CI/CD recomendado | Flujo de verificación diseñado en el proyecto original | [Alcance del CI](09-hallazgos-y-mejoras.md); no se afirma una ejecución de Actions |

## Contenido del código

`implementacion/functions` contiene el backend TypeScript, pruebas y herramientas. `implementacion/demostracion` prepara una demo con cuentas ficticias y emuladores. `implementacion/flutter-seleccion` muestra los archivos relacionados con la cotización y una prueba Flutter; requiere el proyecto móvil completo para compilar. No contiene un APK nuevo ni todo el panel administrativo.

La versión presentada se verifica localmente. No se incluye un despliegue de producción, un proveedor real con cobertura validada para motos ni una auditoría integral de seguridad.
