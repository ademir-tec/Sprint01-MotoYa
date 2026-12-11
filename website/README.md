# MotoYa: web con escenas de scroll

Web promocional con GSAP, ScrollTrigger, Lenis y Vite. Incluye grabaciones reales de la app en el emulador Android. Conserva el teléfono derecho y la proporción original de los videos.

## Ver y editar

Necesitas Node.js compatible con la versión de Vite instalada en `package-lock.json` (el proyecto se verificó con Node.js 24).

```powershell
npm ci
npm run dev
```

Abre http://127.0.0.1:8892. Las modificaciones se muestran con recarga automática.

## Publicar en Vercel

1. Sube esta carpeta a GitHub con `package.json` y `package-lock.json`. No subas `node_modules`.
2. En https://vercel.com/new importa el repositorio.
3. Si usas el repositorio completo MotoYa, elige `website` como **Root Directory**.
4. Selecciona **Vite**. El comando de compilación es `npm run build` y la carpeta de salida es `dist`.
5. Pulsa **Deploy** y revisa la URL que te entregue Vercel.

`vercel.json` contiene la configuración. No necesitas claves de Google Maps ni Firebase. La web reproduce grabaciones y no crea solicitudes de viaje.

## Qué hace cada animación

- **Portada:** ScrollTrigger fija la escena, retira el título y desplaza el teléfono hacia una nueva composición. El teléfono no gira.
- **Cómo funciona:** el avance del scroll controla la posición del video. Destino, oferta y conductor aparecen en secuencia. Los botones permiten saltar a una etapa.
- **Texto:** las palabras se iluminan con el desplazamiento.
- **Detalles:** la oferta cambia en una demostración y aparecen las opciones de pago.
- **Ayacucho:** el desplazamiento dibuja el recorrido vectorial de fondo.
- **Movimiento reducido:** el control de la cabecera desactiva las escenas fijadas y muestra el contenido en orden. También respeta la preferencia del dispositivo.

El video muestra viajes simulados. Los nombres, tiempos y precios son de demostración. «Próximamente en Google Play» es un aviso, sin fecha de publicación inventada ni enlace a una ficha inexistente.

## Archivos

- `index.html`: textos, secciones y estructura accesible.
- `src/styles.css`: diseño adaptable y marco Android.
- `src/main.js`: secuencias GSAP, integración Lenis y sincronización del video.
- `public/assets`: videos, portadas, logo y fuente Manrope con su licencia.

Para generar la versión de producción y comprobarla:

```powershell
npm run build
npm run preview
```

Documentación: [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [Lenis](https://github.com/darkroomengineering/lenis), [Vite](https://vite.dev/guide/), [Vercel](https://vercel.com/docs/deployments).
