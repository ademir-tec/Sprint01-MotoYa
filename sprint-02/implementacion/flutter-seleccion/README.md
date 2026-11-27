# Integración Flutter de la cotización

Estos archivos muestran la conexión entre el pasajero, el caso de uso y la cotización del backend, junto con su prueba de regresión. Son una selección del proyecto móvil, no un proyecto Flutter compilable por separado. El backend completo de esta entrega está en `../functions`.

La app real recibe ruta, distancia y límites del servidor, mantiene `quoteId` al solicitar y limpia el estado si falla la consulta. El modo demo y la navegación del conductor se mantienen separados de la cotización real. La evidencia histórica de 207 pruebas corresponde al proyecto Flutter completo, no solo a estos archivos.
