# El Ajetreo — primera versión de la web

Web estática responsive para presentar el menú y preparar pedidos que se envían por WhatsApp.
Está hecha con HTML, CSS y JavaScript puro, sin instalación de dependencias.

## Cómo verla en tu computadora

1. Descarga y descomprime la carpeta del proyecto.
2. Abre `index.html` con Chrome, Edge o Firefox.
3. Para editar el diseño, abre `styles.css`.
4. Para cambiar los productos, abre `app.js` y busca el arreglo `products`.

## Configuración obligatoria de WhatsApp

Abre `app.js` y busca esta línea al principio:

```js
const WHATSAPP_NUMBER = "";
```

Introduce el número del negocio con el código de país, solo dígitos, sin `+`, espacios ni guiones.
Por ejemplo, el formato sería `5351234567` (número ficticio de ejemplo; sustitúyelo por el real).

## Precios

Los precios aparecen como **Consultar** porque todavía no se han definido los precios de venta.
No se han inventado importes. Cuando estén calculados, se puede ampliar cada producto con su precio y mostrarlo en las tarjetas y en el resumen.

## Qué incluye esta versión

- Diseño urbano en grafito, amarillo mostaza y tonos kraft.
- Adaptación a móviles, tabletas y computadoras.
- Filtros por categoría y buscador.
- Productos basados en el menú del documento de El Ajetreo.
- Selección de formatos o presentaciones.
- Carrito/resumen de pedido con cantidades editables.
- Campo de zona/dirección y notas.
- Mensaje de pedido preparado para WhatsApp.

## Antes de publicar

- Configurar el número real de WhatsApp.
- Añadir precios definitivos y disponibilidad.
- Sustituir los emojis/ilustraciones provisionales por fotografías reales de los productos.
- Confirmar ciudad, zonas, horarios y condiciones de entrega.
- Revisar el menú y las presentaciones finales.
- Comprobar los requisitos aplicables para operar y vender alimentos en la localidad.

Esta es una primera versión visual y funcional del catálogo. No procesa pagos ni administra pedidos en una base de datos; la confirmación final ocurre en WhatsApp.


## Portada horizontal nueva

La portada ahora tiene tres bloques independientes: el logotipo a la izquierda, el texto y el botón en el centro, y una fotografía gastronómica a la derecha.

- `assets/images/logo-el-ajetreo-hero.webp`: logotipo con transparencia (800 px de ancho) para la columna izquierda.
- `assets/images/hero-food.webp`: fotografía ilustrativa para la columna derecha. Sustitúyela por una fotografía real del negocio cuando la tengas, conservando el mismo nombre de archivo.
- En `index.html`, busca `<section class="hero" id="inicio">` para cambiar los textos, el botón o las imágenes.
- En `styles.css`, busca `PORTADA HORIZONTAL — EL AJETREO` para modificar las tres columnas, tamaños, colores y adaptación a móviles.

La barra de anuncio y la navegación superior se mantienen. En pantallas pequeñas, los tres bloques se apilan verticalmente para que el contenido siga siendo legible.


## Optimización

- Imágenes convertidas a WebP: el logotipo pasó de 547 KB a ~97 KB y la fotografía de 203 KB a ~105 KB.
- Eliminado `logo-el-ajetreo.png` (650 KB), que ya no se usaba en ninguna parte.
- Eliminado el CSS de la portada antigua (bolsa ilustrada, stickers, snacks, franja inferior).
- `width`/`height` de las imágenes ajustados a su proporción real para evitar saltos de diseño.
