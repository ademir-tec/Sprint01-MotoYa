# Estilo arquitectónico: cliente-servidor organizado en capas

MotoYa utiliza el estilo **cliente-servidor**. La app móvil y el panel web son clientes que envían solicitudes al backend. Firebase Cloud Functions ejecuta las operaciones del servidor con infraestructura administrada, bajo un modelo **serverless**.

![Estilo cliente-servidor de MotoYa](../../img/estilo-cliente-servidor-en-capas.png)

[Ver imagen completa](../../img/estilo-cliente-servidor-en-capas.png) · [Versión SVG](../../img/estilo-cliente-servidor-en-capas.svg)

| Parte | Responsabilidad |
|---|---|
| App móvil | Capturar GPS, elegir puntos, solicitar cotización, mostrar mapa y coordinar el viaje. |
| Panel web | Ejecutar consultas y comandos administrativos según rol. |
| Backend | Validar identidad y permisos, obtener recorrido y kilómetros, calcular tarifa y controlar operaciones críticas. |
| Firestore | Conservar cotizaciones, perfiles, solicitudes, viajes y movimientos. |
| Servicios administrados | Auth identifica; Storage conserva archivos; FCM permite notificar. |
| Proveedor de rutas | Responder al backend con recorrido, distancia y duración. |

La clave de consultas de rutas reside en Secret Manager y solo el backend autorizado la utiliza. La app muestra el mapa con su SDK y una clave restringida a la aplicación y a las API necesarias. El servidor acepta la oferta del pasajero dentro de los límites permitidos y usa su propia cotización como base.

App y panel también utilizan Auth y accesos directos permitidos a Firestore. El gráfico resume relaciones principales; no exige que toda lectura pase por Cloud Functions. Mercado Pago pertenece al flujo de recargas del conductor. El pago del viaje es directo entre pasajero y conductor.

## Capas del servidor

| Capa lógica | Responsabilidad | Ejemplo en MotoYa |
|---|---|---|
| Entrada / presentación | Recibir solicitudes y validar identidad, permisos y formato. | Recibir origen y destino para una cotización. |
| Lógica de negocio | Coordinar los casos de uso y aplicar reglas. | Obtener el recorrido mediante un contrato, calcular tarifa y autorizar asignación. |
| Acceso a datos y servicios | Implementar contratos usando SDK y APIs externos. | Consultar rutas y guardar la cotización en Firestore. |

Las cuatro columnas funcionales son **Cuentas y perfiles**, **Viajes y tarifas**, **Conductores y saldo** y **Administración**. Cada una distribuye sus responsabilidades entre las capas. Firestore y Storage aparecen debajo como servicios de persistencia, separados de los adaptadores que acceden a ellos.

Las flechas expresan llamadas en ejecución. La lógica de negocio utiliza contratos internos; los adaptadores implementan esos contratos. En Arquitectura Limpia, el código de aplicación no importa las implementaciones externas. Dentro de la fila de negocio se distinguen los casos de uso de aplicación y las reglas de dominio.

## Diferencia entre estilo y enfoque

El **estilo** explica cómo se comunican las aplicaciones y los servicios. El **enfoque de Arquitectura Limpia** explica las responsabilidades y dependencias dentro de su código. Esta vista combina la comunicación cliente-servidor con una organización lógica en capas, como en la referencia académica. El [gráfico del enfoque](enfoque-arquitectonico.md) detalla la separación de aplicación y dominio y la regla de dependencias de Arquitectura Limpia.

**Para exponer:** «La app y el panel son clientes. El backend valida las operaciones, consulta la ruta y calcula la tarifa. Firebase administra la infraestructura. El servidor organiza su trabajo en entrada, lógica de negocio y acceso a datos. Esta comunicación es cliente-servidor; la organización interna del código utiliza Arquitectura Limpia».

---

[Volver al índice](../../README.md)
