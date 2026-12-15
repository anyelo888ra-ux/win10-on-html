# win10-on-html — Windows 10 Web Edition

Un escritorio inspirado en Windows 10, construido con HTML, CSS y JavaScript nativos. Funciona desde el navegador y conserva la interfaz original del proyecto.

## Funciones

- Escritorio con wallpaper, accesos directos y reloj en tiempo real.
- Menú contextual de clic derecho original, con «Actualizar» y sus opciones conservadas.
- Menú Inicio y ventanas flotantes que se pueden mover.
- Bloc de notas con guardado automático en el almacenamiento local del navegador.
- **Microsoft Edge Web**: ventana de navegador con barra de direcciones, navegación integrada y opción para abrir páginas en una pestaña externa.
- **Microsoft Store**: catálogo de aplicaciones web que se pueden instalar en el menú Inicio. Las instalaciones se guardan localmente en el navegador; no son instaladores de Windows.
- **Calculadora** funcional.
- **Configuración** con fondos alternativos del escritorio.
- **Paint Web** para dibujar con mouse o pantalla táctil.
- Favicon SVG propio.

## Nota sobre el navegador

Algunos sitios impiden que sus páginas se muestren dentro de un `iframe` por políticas de seguridad. Cuando eso ocurra, usa el botón de abrir en pestaña externa del navegador integrado. Esta simulación no reemplaza un navegador Chromium completo.

## Datos locales

Las preferencias, aplicaciones instaladas y texto del Bloc de notas se guardan en `localStorage` del navegador. Borrar los datos del sitio puede eliminar esa información.

## Tecnologías

- HTML5
- CSS3
- JavaScript Vanilla
- SVG
- Canvas 2D
