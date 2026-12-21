# Macte · landing

Propuestas de página de inicio para Macte y sus recursos de marca. Va en un repositorio aparte para no mezclar la landing nueva con el proyecto del producto. Ninguna propuesta está elegida ni en producción.

## Para verlas

En línea: https://nachoram.github.io/macte-landing/

O descarga el repositorio y abre `index.html` en el navegador. Desde ahí llegas a los dos visores:

- `seleccion/index.html`: las 15 landings hechas a partir de Trazo: Hilo, Horizonte, Pliegue, Cauce y Pluma, y las diez nuevas, Renglón, Cuerda, Relieve, Molde, Fiel, Sello, Nudo, Signo, Mesa y Capas. También están Trazo y las otras 12 propuestas de la segunda vuelta, que quedan como material gráfico.
- `propuestas/visor/index.html`: las 21 propuestas, en tamaño de escritorio o de celular.
- `inmersivas/index.html`: las 5 propuestas inmersivas (3D y WebGL).

Funcionan sin servidor. Con internet cargan la fuente Manrope; las inmersivas 1 y 2 también necesitan internet para Three.js.

## Carpetas

| Carpeta | Qué tiene |
|---|---|
| [`seleccion/`](seleccion/) | Las 15 landings de la familia Trazo y, como material gráfico, las otras propuestas de la segunda vuelta, con las reglas de marca que se acordaron en la reunión del 17 de diciembre. Su README explica la idea de cada una. |
| [`propuestas/`](propuestas/) | Las 21 propuestas: código fuente, visor, imágenes, archivos del canvas y los scripts que dibujaron las imágenes. Su README explica cómo editarlas y volver a generarlas. |
| [`inmersivas/`](inmersivas/) | 5 propuestas autocontenidas, un HTML cada una: Monolito, Ciudad, Tinta, Producto y Lupa. |
| [`marca/`](marca/) | Kit de marca: logo, ícono, favicons e imágenes para redes, colores, tipografías y el manual de marca en PDF. |

## Estado

- En el focus group con agentes ganó la propuesta 14 (En vivo). Las propuestas 19 a 23 y las 5 inmersivas todavía no pasan por el panel.
- Los datos de causas, escritos y estudios que aparecen en las páginas son de ejemplo.
- Faltan por definir el dominio y el correo de contacto, la redacción final de la forma de pago y la fuente de la cifra "de 8 horas a 30 minutos".
- Son prototipos en HTML estático. La elegida hay que pasarla al sitio definitivo, con su SEO, analítica y formulario.

## Uso

El repositorio no trae licencia: el código, el logo y el manual no se ofrecen para reutilizar. Las tipografías Jost y Manrope tienen licencia SIL Open Font License; el texto de cada una está en `marca/05-tipografias/`.
