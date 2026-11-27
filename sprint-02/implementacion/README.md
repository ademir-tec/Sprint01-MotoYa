# Código de la entrega

El backend conserva las capas `domain`, `application`, `infrastructure` y `presentation`. La composición inyecta adaptadores en los casos de uso. Las operaciones REST y callable comparten reglas; no son dos implementaciones independientes del dinero.

- [Dominio](functions/src/domain): reglas, valores y contratos de almacenamiento.
- [Aplicación](functions/src/application): cotizaciones, solicitudes y ciclo del viaje.
- [Infraestructura](functions/src/infrastructure): Firestore y proveedor HTTP de rutas.
- [Presentación](functions/src/presentation): router, funciones y composición.
- [Pruebas Sprint 02](functions/test/sprint2): Jest de negocio, rutas, REST y contrato.
- [Integración](functions/test/integration/http.test.cjs): concurrencia y recorrido real sobre emuladores.
- [Carga](functions/tools/quality): k6, preparación de cuentas y control de recursos.
- [Selección Flutter](flutter-seleccion/README.md): integración de la cotización en el pasajero; no compila aisladamente.
- [Reproducción paso a paso](../docs/08-reproduccion.md).

No se incluyen `node_modules`, claves, `.env`, archivos de cuentas de servicio, tokens, APK ni cachés. La demo usa exclusivamente cuentas ficticias de `demo-motoya`.

Los números de ejemplo de comentarios y fixtures se anonimizaron para publicación; no son teléfonos de usuarios. El patrón de descubrimiento de Jest se adaptó a rutas Windows y conserva las mismas cinco suites.
