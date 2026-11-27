# API REST, autenticación y permisos

El contrato usa OpenAPI 3.0.3. Swagger permite consultar las operaciones y enviar peticiones al backend local. La documentación puede abrirse sin sesión; los endpoints de negocio requieren autenticación.

## Operaciones

| Método | Ruta | Responsabilidad |
| --- | --- | --- |
| POST | `/api/v1/quotes` | Cotizar ruta y tarifa desde el servidor |
| POST | `/api/v1/requests` | Solicitar viaje con cotización válida de un solo uso |
| GET | `/api/v1/requests/{requestId}/offers` | Consultar hasta 50 ofertas de la solicitud propia |
| POST | `/api/v1/requests/{requestId}/offers` | Responder como conductor aprobado |
| POST | `/api/v1/requests/{requestId}/accept` | Elegir conductor y obtener el PIN privado del viaje |
| POST | `/api/v1/trips/{tripId}/arrived` | Marcar llegada a menos de 100 m del recojo |
| POST | `/api/v1/trips/{tripId}/start` | Iniciar con PIN; tres intentos erróneos bloquean el viaje |
| POST | `/api/v1/trips/{tripId}/finish` | Finalizar y cobrar la comisión una sola vez |

## Cómo se autentica

1. La app inicia sesión con Firebase Auth mediante verificación del celular.
2. Firebase entrega un ID token temporal. No es una clave de Google Maps ni un archivo de cuenta de servicio.
3. El cliente envía `Authorization: Bearer ID_TOKEN`.
4. El backend valida el token, obtiene el usuario y exige teléfono verificado. No acepta la identidad enviada libremente en el cuerpo.
5. El caso de uso verifica propiedad, rol y estado: ser un usuario autenticado no autoriza todas las operaciones.

El contrato declara `FirebaseToken` como esquema HTTP bearer y aplica su seguridad global a las ocho operaciones. En Swagger, pulsar **Authorize** y pegar solo el ID token, sin escribir `Bearer`. Swagger construye la cabecera. La autorización no se conserva al recargar.

En la demo, `GET /demo/session` devuelve sesiones de dos cuentas ficticias, pasajero y conductor. Para reproducir el recorrido con Swagger se cambia el token según el actor. Es una ayuda del host local en `127.0.0.1`, no un endpoint del backend de producción. La primera petición de Postman también prepara esas sesiones.

No existe un endpoint REST de login SMS dentro de este contrato: la app delega ese proceso a Firebase Auth. La API tampoco documenta como REST todas las operaciones del panel; varias conservan callable de Firebase. El documento cubre las ocho operaciones indicadas.

## Respuestas relevantes

| Código | Significado en las pruebas |
| --- | --- |
| 200 / 201 | Operación realizada o recurso creado |
| 400 | Datos inválidos |
| 401 | Token ausente, inválido o sin teléfono verificado |
| 403 / 404 | Acceso no permitido o recurso no disponible para ese actor |
| 409 | Estado incompatible, cotización usada o cierre repetido |
| 410 | Cotización o búsqueda vencida |
| 429 | Límite de cotizaciones excedido |
| 503 | Proveedor no disponible o fallo controlado de rutas |

Un 401 o 409 no representa una prueba fallida cuando el caso espera ese rechazo. Se revisa también la aserción y el resumen de pruebas.

## Abrir la documentación

- [Contrato JSON](../api/openapi.json).
- [Swagger guardado](../api/index.html): descargar la carpeta y abrir localmente; el envío de peticiones está desactivado en esa copia.
- [Colección Postman](../api/MotoYa-Sprint02.postman_collection.json): importar y ejecutar en orden sobre la demo.
- [Iniciar demo y Swagger en vivo](08-reproduccion.md).

GitHub muestra el código del HTML y no lo ejecuta como un sitio publicado. No se incluye un token real, contraseña, clave API ni archivo de cuenta de servicio.
