# Macte · kit de recursos gráficos

Versión 1 · 17 de diciembre de 2026. El manual completo está en `Macte-manual-de-marca.pdf` (liviano) y en `Macte-manual-de-marca-alta-resolucion.pdf` (para imprimir).

## Decisiones de marca
- **Logo:** la palabra MACTE en Jost Light, mayúsculas, espaciado 0,34 em, con la A sin travesaño en bermellón. Usa siempre los archivos de esta carpeta: no lo reescribas con texto.
- **Textos:** Manrope Light (300) para titulares grandes, Regular (400) para el cuerpo y SemiBold (600) para títulos, botones y el descriptor.
- **Descriptor:** LEGAL AUTOMATION en Manrope SemiBold, mayúsculas, espaciado 0,2 em. Es opcional.

## Carpetas
- `01-logo/svg` y `01-logo/png`: logo con y sin descriptor. PNG transparente en 400, 800, 1600 y 3200 px de ancho.
  - `color`: para fondos claros. `negativo`: para fondos oscuros (la A en bermellón claro).
  - `negro`, `blanco` y `hueso`: monocromos.
  - `con-fondo`: con fondo y margen, para documentos o presentaciones.
- `02-icono`: la A sola (transparente) y en baldosa negra o hueso para apps y perfiles en redes. 256, 512 y 1024 px.
- `03-web`: favicon (.ico, .svg y PNG), apple-touch-icon, íconos Android, `site.webmanifest` e imagen para compartir en redes (1200×630, oscura y clara).
- `04-colores`: `colores.css` (variables CSS) y `paleta.json`.
- `05-tipografias`: archivos TTF y licencias OFL. Para la web conviene cargarlas desde Google Fonts.

## Paleta
| Color | HEX | RGB | Uso |
|---|---|---|---|
| Hueso | #F3F1EC | 243, 241, 236 | Fondo principal |
| Negro | #111113 | 17, 17, 19 | Texto y logotipo |
| Bermellón | #E0432B | 224, 67, 43 | Solo la A del logo, sobre fondos claros |
| Bermellón claro | #FF6A4D | 255, 106, 77 | La A sobre fondos oscuros |
| Piedra | #E6E3DA | 230, 227, 218 | Superficies secundarias |
| Gris | #6B6A68 | 107, 106, 104 | Descriptor y texto secundario sobre claro |
| Gris claro | #A5A3A0 | 165, 163, 160 | Descriptor sobre oscuro |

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
- El bermellón va solo en la A. No cambies colores, no estires, no rotes ni agregues travesaño a la A.
- Sobre bermellón, usa solo las versiones blanca o hueso.

Tipografías: [Jost](https://fonts.google.com/specimen/Jost) · [Manrope](https://fonts.google.com/specimen/Manrope)
