# Macte · kit de recursos gráficos

Versión 2.1 · 29 de diciembre de 2026. El manual completo está en `Macte-manual-de-marca.pdf`; sirve en pantalla y para imprimir (solo las capturas de las landings son imágenes). La versión 1 quedó en `anteriores/`.

## Decisiones de marca
- **Logo:** la palabra MACTE en Jost Light, mayúsculas, espaciado 0,34 em, con la A sin travesaño en bermellón. Usa siempre los archivos de esta carpeta: no lo reescribas con texto.
- **Textos:** Manrope Light (300) para portadas y títulos, Regular (400) para el cuerpo y SemiBold (600) para subtítulos, rótulos, botones y el descriptor.
- **La línea:** el recurso gráfico de la marca es Trazo en bermellón, la landing elegida: una sola línea continua, en el color de la A, que parte enredada, dibuja cosas del oficio y termina en la A. Sobre negro va en bermellón claro; en negro, solo para imprimir a una tinta.
- **Descriptor:** LEGAL AUTOMATION en Manrope SemiBold, mayúsculas, espaciado 0,2 em. Va al pie del sitio y donde haga falta explicar qué hacemos; arriba, el logo va solo.
- **Voz:** se nombra la IA desde la portada, se habla de tú («Al final decides tú») y se valora el proceso del cliente. No se dice «papeles» ni «cartolas». Los textos base están en el manual.

## Carpetas
- `01-logo/svg` y `01-logo/png`: logo con y sin descriptor. PNG transparente en 400, 800, 1600 y 3200 px de ancho.
  - `color`: para fondos claros. `negativo`: para fondos oscuros (la A en bermellón claro).
  - `negro`, `blanco` y `hueso`: monocromos.
  - `con-fondo`: con fondo y margen, para documentos o presentaciones.
- `01-logo/registro`: JPG de 1600 × 1600 px, fondo blanco, para inscribir la marca: logo a color, logo en negro y la A sola.
- `02-icono`: la A sola (transparente) y en baldosa negra o hueso para apps y perfiles en redes. 256, 512 y 1024 px. `macte-perfil-blanco-1024px.png` es la A sobre blanco para fotos de perfil redondas.
- `03-web`: favicon (.ico, .svg y PNG), apple-touch-icon, íconos Android, `site.webmanifest` e imagen para compartir en redes (1200×630, oscura y clara). `logo-google-workspace-320x132.png` es el logo para la consola de Google.
- `04-colores`: `colores.css` (variables CSS) y `paleta.json`.
- `05-tipografias`: archivos TTF y licencias OFL. Para la web conviene cargarlas desde Google Fonts.
- `06-trazos`: los ocho dibujos de línea y la A de contorno, en bermellón, bermellón claro, negro y hueso. Todo en SVG.
- `07-recursos`: lo rescatado de las otras landings para reuniones, presentaciones y eventos. Abre `07-recursos/index.html` para ver el catálogo.
- `08-editables`: logos e íconos en `.ai` (vectores) y `.psd` (por capas), y el manual en `.ai`. Son PDF compatibles con Illustrator; instala antes las fuentes de `05-tipografias`. `crear.mjs` los vuelve a generar desde los SVG.
  - `videos`: 31 animaciones en bucle, MP4 de 1920×1080 a 30 cuadros por segundo, sin sonido.
  - `interactivos`: las mismas piezas como página a pantalla completa. Funcionan sin internet, pero necesitan la carpeta `marca` completa.
  - `imagenes`: un cuadro de cada animación y las imágenes de Cumbre y Primera luz.
  - `fondos-reunion`: ocho fondos fijos con el logo.
  - Para rehacerlas: `node interactivos.mjs`, `node fondos.mjs`, `node exportar.mjs [pieza] [--tam=3840x1080]` y `node catalogo.mjs` (requiere Chrome y ffmpeg).
- `manual`: el código que genera el manual y los trazos. `node marca/manual/build.mjs pdf` lo vuelve a crear (requiere Node 22 y Chrome). `node marca/manual/capturas.mjs <trazo-bermellon.html>` rehace las capturas del sitio.
- `anteriores`: los dos PDF de la versión 1.

## Paleta
| Color | HEX | RGB | Uso |
|---|---|---|---|
| Hueso | #F3F1EC | 243, 241, 236 | Fondo principal; texto sobre negro |
| Negro | #111113 | 17, 17, 19 | Texto y botones; fondo de noche |
| Bermellón | #E0432B | 224, 67, 43 | Solo la A del logo y el trazo, sobre fondos claros |
| Bermellón claro | #FF6A4D | 255, 106, 77 | La A y el trazo, sobre negro |
| Piedra | #E6E3DA | 230, 227, 218 | Tarjetas y superficies |
| Gris | #6B6A68 | 107, 106, 104 | Descriptor y texto secundario sobre claro |
| Gris claro | #A5A3A0 | 165, 163, 160 | Descriptor y texto secundario sobre negro |

## Para el `<head>` del sitio
```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#111113">
<meta property="og:image" content="https://TU-DOMINIO/og-image-1200x630.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;600&display=swap" rel="stylesheet">
```
El dominio todavía no está definido: reemplaza TU-DOMINIO cuando se compre.

## Reglas rápidas
- Deja libre alrededor del logo el ancho de una A. Tamaño mínimo: 120 px de ancho en pantalla. Más chico, usa el ícono.
- El bermellón va solo en la A y en el trazo: nunca en fondos, textos ni botones. Sin degradados.
- No cambies colores, no estires, no rotes ni agregues travesaño a la A.
- El logo no va sobre bermellón en ninguna versión.

Tipografías: [Jost](https://fonts.google.com/specimen/Jost) · [Manrope](https://fonts.google.com/specimen/Manrope)
