# MotoYa · Guía ampliada de las seis verificaciones

[Descargar la guía en PDF](../recursos/guia-ampliada-6-pruebas.pdf)

Guion para explicar las seis verificaciones del backend en GitHub Actions. Datos registrados hasta el 4 de diciembre de 2026.

## Presentación inicial

“En este sprint evalué el backend de MotoYa con seis verificaciones separadas. Cada una responde una pregunta diferente: si el código compila, si respeta las reglas, cuánto código se probó, si conserva funciones previas, si sus partes trabajan juntas y cómo responde bajo carga.”

Son seis workflows, no seis casos individuales. Cobertura reutiliza los 62 casos Jest. El alcance es el backend y la API; no se comprueba el APK completo.

## 01. Compilación TypeScript

**Abre y muestra:** Actions → 01 - Compilacion TypeScript → paso de compilación.

### Texto para explicar

“Primero compruebo que el código del backend pueda compilar. Está escrito en TypeScript, que permite indicar qué tipo de datos espera cada parte. La compilación revisa esos tipos y genera el JavaScript que ejecuta Node.js.”

“Por ejemplo, si una función espera una cantidad numérica y otra parte le entrega un dato incompatible, TypeScript puede advertirlo. Eso ayuda a detectar errores antes de ejecutar el sistema. También revisa referencias y otras inconsistencias del código que está dentro de la configuración de compilación.”

“El resultado registrado fue aprobado. Esto indica que esa versión pudo compilarse. Para saber si calcula correctamente una tarifa o evita un cobro duplicado necesito las siguientes pruebas, porque compilar no comprueba todas las reglas del negocio.”

**Idea que debes recordar:** Compilación responde: ¿el código del backend pasa la revisión de TypeScript y genera JavaScript?

## 02. Jest: reglas del negocio

**Abre y muestra:** Actions → 02 - Jest - reglas del negocio → resumen de suites y pruebas.

### Texto para explicar

“Después ejecuto casos automatizados con Jest. En cada caso preparo una situación, llamo a la función y comparo el resultado con lo esperado. Incluyo situaciones válidas y situaciones que el servidor debe rechazar.”

“En MotoYa compruebo cotizaciones, viajes, rutas, operaciones REST y el contrato OpenAPI. Por ejemplo, la distancia de la cotización debe venir del proveedor consultado por el servidor. Si el cliente envía kilómetros manipulados, esos datos no deben decidir la tarifa. También pruebo cotizaciones ajenas, vencidas o ya utilizadas.”

“La referencia registrada es de 62 pruebas aprobadas en cinco suites o grupos de casos. En varias se usan datos en memoria y respuestas controladas para repetir el caso. Por eso después hago integración con las librerías de Firebase y los emuladores. Que Jest pase significa que los casos evaluados respondieron como se esperaba, no que se haya probado toda situación posible.”

**Idea que debes recordar:** Jest responde: ¿las reglas y respuestas evaluadas hacen lo que definí?

## 03. Cobertura del backend

**Abre y muestra:** Actions → 03 - Cobertura del backend → porcentajes y archivo HTML descargable.

### Texto para explicar

“La cobertura permite saber qué partes del código seleccionado se ejecutaron mientras corrían las pruebas. Aquí vuelvo a ejecutar las mismas pruebas Jest, pero agrego medición. No cuento esos casos como otras 62 pruebas diferentes.”

“El resultado registrado fue 75,19 % de cobertura de líneas: se recorrieron 388 de 516 líneas consideradas ejecutables en el conjunto seleccionado. Ese conjunto incluye cotizaciones, viajes, el adaptador de rutas y el router REST. No representa todos los archivos del backend ni el código de toda la app.”

“También reviso las ramas, cuya cobertura fue 59,07 %. Una rama es un camino posible: por ejemplo, que una cotización esté vigente o que haya vencido. Pasar por una línea con una condición no garantiza haber comprobado ambos caminos. Por eso conviene revisar los casos límite y las partes que quedaron sin recorrer.”

“Para mostrarlo, abro el reporte de cobertura y señalo los archivos y sus porcentajes. Un porcentaje rojo puede indicar una parte poco cubierta aunque las pruebas ejecutadas pasen. La cobertura ayuda a encontrar huecos; no significa que la app esté 75,19 % terminada ni que ese porcentaje mida su calidad completa.”

**Idea que debes recordar:** Cobertura responde: ¿qué parte del código seleccionado recorrieron las pruebas y qué quedó pendiente?

## 04. Pruebas unitarias previas

**Abre y muestra:** Actions → 04 - Pruebas unitarias previas → resumen de 11 pruebas.

### Texto para explicar

“Este grupo conserva pruebas que ya existían antes de ampliar el sprint. Las mantengo para comprobar que los cambios nuevos no rompan comportamientos anteriores. Esa comprobación se conoce como detectar regresiones.”

“En el proyecto revisan reglas de nombres, alias y avatares; decisiones sobre notificaciones; y funciones de códigos de verificación en dos pasos. Por ejemplo, se comprueba qué información hace que una notificación de llegada tenga sonido y qué cambios no deben producirlo.”

“La ejecución registrada tuvo 11 pruebas aprobadas. Son comprobaciones de funciones concretas, ejecutadas con el ejecutor de pruebas de Node.js. Validar cómo se prepara una notificación no demuestra que llegó una notificación real al celular. Del mismo modo, comprobar la función de un código de dos pasos no equivale a recibir un SMS real.”

“Jest también contiene pruebas unitarias. Los nombres de los workflows separan los conjuntos y las herramientas utilizados por este proyecto; no significan que Jest y las pruebas unitarias sean conceptos opuestos.”

**Idea que debes recordar:** Unitarias previas responde: ¿los comportamientos existentes siguen funcionando después de los cambios?

## 05. Integración y concurrencia

**Abre y muestra:** Actions → 05 - Integracion y concurrencia → recorrido y resumen de cuatro pruebas.

### Texto para explicar

“En integración compruebo que las partes del backend trabajen juntas. Uso las librerías de Firebase conectadas a emuladores de Authentication, Firestore y Functions. Los emuladores son versiones locales de prueba de esos servicios. Esto permite revisar peticiones reales al backend local y documentos guardados sin trabajar sobre cuentas de producción.”

“Las cuatro pruebas principales revisan la documentación Swagger y OpenAPI, la identidad del usuario, las reglas de acceso de Firestore y el recorrido del viaje. La ejecución registrada terminó con cuatro pruebas aprobadas y cero fallidas. Cada prueba puede contener varias peticiones y comprobaciones.”

“Una parte importante es la concurrencia: dos operaciones se solapan en el tiempo. Si dos peticiones intentan usar la misma cotización, solo una debe crear la solicitud. En la prueba se espera una respuesta 201 y otra 409. El 409 es un conflicto esperado y ayuda a comprobar que la cotización no se consumió dos veces.”

“También envío dos cierres simultáneos del mismo viaje. Compruebo que solo uno finalice y descuente la comisión. El ejemplo parte de un saldo de S/ 10,00 y descuenta S/ 0,70: el saldo final debe ser S/ 9,30, con un solo movimiento. El otro cierre recibe 409. La transacción agrupa los cambios y vuelve a comprobar el estado ante conflictos.”

“Además se rechazan peticiones sin sesión y accesos indebidos. Un 401 o un PERMISSION_DENIED puede ser el resultado correcto cuando el caso precisamente intenta entrar sin permiso. Para decidir si la prueba pasó reviso su resultado completo y sus aserciones, no solo el color de una respuesta.”

**Idea que debes recordar:** Integración responde: ¿las partes colaboran correctamente y evitan efectos duplicados cuando llegan operaciones simultáneas?

**¿Cómo lo relaciono con Swagger?**
“Swagger me sirve para mostrar las operaciones y enviar peticiones. La prueba de concurrencia se ejecuta automáticamente para lanzar las operaciones simultáneas y revisar el estado final. Probar cada botón de Swagger uno después de otro no comprueba esa misma concurrencia.”

**¿Por qué no copio tokens en la demo?**
“El host local prepara cuentas ficticias de pasajero y conductor automáticamente. El backend mantiene sus controles de sesión y permisos. Ese modo de demostración no prueba el envío de SMS reales.”

**¿La ruta de prueba representa calles reales?**
“Para repetir los casos de integración uso un proveedor con una ruta fija de prueba. Eso valida la comunicación y las reglas de la cotización; no valida el recorrido real ni las restricciones para motos.”

## 06. k6: de 100 a 2000 usuarios

**Abre y muestra:** Actions → 06 - Carga k6 → plan niveles, resumen y gráfico por niveles.

### Texto para explicar

“Con k6 evalúo cómo cambia la respuesta cuando muchas sesiones consultan ofertas. Los usuarios son virtuales y tienen cuentas de prueba distintas. En este escenario cada uno consulta las ofertas de su propia solicitud; no estoy midiendo todos los usos de la app, GPS y escrituras de viajes al mismo tiempo.”

“Ejecuté cuatro niveles: 100, 500, 1000 y 2000. Cada uno tiene 20 segundos de subida, 40 segundos estables y 10 segundos de bajada. Comparo tanto el ensayo completo como las peticiones iniciadas en el tramo estable. Los procesos k6 son separados, pero el backend y los emuladores se mantienen en el mismo runner.”

“Las metas son p95 HTTP menor que 1500 milisegundos, errores HTTP menores que 1 % y comprobaciones correctas mayores que 99 %. Los niveles de 100, 500 y 1000 cumplieron. Con 2000 hubo 9,11 % de errores en el tramo estable y 7,40 % en todas las fases. Los registros muestran timeouts, es decir, peticiones que agotaron su tiempo de espera.”

**Idea que debes recordar:** k6 responde: ¿cómo se comporta este escenario bajo carga y en qué nivel observado deja de cumplir las metas?

| Usuarios | Errores estables | p95 total del cliente | Resultado |
| --- | --- | --- | --- |
| 100 | 0,00 % | 14 ms | Cumple |
| 500 | 0,00 % | 36 ms | Cumple |
| 1000 | 0,00 % | 469 ms | Cumple |
| 2000 | 9,11 % | 10001 ms | No cumple |

**¿Qué significa p95 y por qué puede verse rápido con errores?**
“El p95 es el valor que no superó el 95 % de las mediciones de ese tipo. El tiempo HTTP no incluye la espera inicial de conexiones. Por eso agregué el tiempo total observado por el cliente: con 2000 usuarios, el p95 HTTP estable fue 956 ms y el total llegó a 10 segundos. Reviso tiempos y errores juntos.”

**¿Qué concluyo sin exagerar?**
“Entre los niveles ensayados, 1000 cumplió y 2000 no cumplió. El runner compartido mostró picos de CPU cercanos al 100 %, compatibles con saturación del entorno. Aún falta identificar el componente responsable y medir el límite entre ambos niveles. Estos datos no certifican capacidad en producción.”

**Cierre:** “Las seis verificaciones permiten revisar aspectos distintos del sistema. Las primeras cinco comprobaron código y comportamiento funcional. La carga identificó una mejora pendiente bajo 2000 usuarios. Conservo las evidencias, analizo la causa y puedo repetir el mismo escenario después de una mejora.”
