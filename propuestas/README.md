# Macte: propuestas de landing

Código de las 21 propuestas de página de inicio para Macte (diciembre de 2026), más la variante en color de Cumbre (1B). Son prototipos en HTML estático: todavía no están adaptados al frontend del repositorio.

## Para verlas

Abre `visor/index.html` en el navegador (doble clic). Arriba eliges la propuesta y si la ves en tamaño de escritorio o de celular.

- Funciona sin servidor. Con internet carga la fuente Manrope; sin internet usa la fuente del sistema.
- En el visor, los enlaces externos (WhatsApp, correo) están desactivados a propósito.
- `preview/<Nombre>.html` abre una propuesta sola, a pantalla completa, sin el visor.

## Las propuestas

| N.º | Nombre | Fuente | Archivo del canvas |
|---|---|---|---|
| 1 | Cumbre | `src/d1.mjs` | `Main.dc.html` |
| 1B | Cumbre en color (solo en el visor) | `src/d1.mjs` | |
| 2 | Escenario | `src/d2.mjs` | `Escenario.dc.html` |
| 5 | Mosaico | `src/d5.mjs` | `Mosaico.dc.html` |
| 6 | Primera luz | `src/d6.mjs` | `PrimeraLuz.dc.html` |
| 7 | Capas | `src/d7.mjs` | `Capas.dc.html` |
| 8 | Pliego | `src/d8.mjs` | `Pliego.dc.html` |
| 9 | Corriente | `src/d9.mjs` | `Corriente.dc.html` |
| 10 | Piezas | `src/d10.mjs` | `Piezas.dc.html` |
| 11 | Pliego de día | `src/d11.mjs` | `PliegoDia.dc.html` |
| 12 | Subrayado | `src/d12.mjs` | `Subrayado.dc.html` |
| 13 | Vidrio | `src/d13.mjs` | `Vidrio.dc.html` |
| 14 | En vivo | `src/d14.mjs` | `EnVivo.dc.html` |
| 15 | Horas | `src/d15.mjs` | `Horas.dc.html` |
| 16 | Trama | `src/d16.mjs` | `Trama.dc.html` |
| 17 | Laberinto | `src/d17.mjs` | `Laberinto.dc.html` |
| 18 | Peso | `src/d18.mjs` | `Peso.dc.html` |
| 19 | Otrosí | `src/d19.mjs` | `Otrosi.dc.html` |
| 20 | Respaldo | `src/d20.mjs` | `Respaldo.dc.html` |
| 21 | Reparo | `src/d21.mjs` | `Reparo.dc.html` |
| 22 | Semana | `src/d22.mjs` | `Semana.dc.html` |
| 23 | Expediente | `src/d23.mjs` | `Expediente.dc.html` |

Las 3 y 4 se descartaron. En el focus group con agentes ganó la 14 (En vivo), seguida de la 9, la 12, la 11 y la 8. Las 19 a 23 se hicieron después, a partir de lo que dijo el panel, y el panel todavía no las evalúa.

## Qué hay en cada carpeta

- `src/`: el código de cada propuesta. Cada `dN.mjs` exporta `{css, html, js}`. `base.mjs` tiene lo que comparten todas: colores y CSS común, logo, menú, textos (etapas, casos, preguntas, forma de pago) y pie. `comun.mjs` y `comun2.mjs` tienen piezas que comparten grupos de propuestas (utilidades de animación, cifras, confidencialidad, escrito de ejemplo). `motor.mjs` tiene el bucle de animación de las propuestas con movimiento.
- `img/`: las imágenes que usan las propuestas.
- `visor/`: el visor y una página por propuesta, todo autocontenido (genera `visor.mjs`).
- `preview/`: cada propuesta sola (genera `build.mjs`).
- `project/`: los archivos tal como están en el canvas de Claude (`*.dc.html` y `canvas.json`). Necesitan el motor del canvas y sus imágenes apuntan al canvas (`/_blob/...`), así que fuera de él no se ven completos. Para mirar, usa el visor.
- `herramientas/imagenes/`: los scripts de Python que dibujaron las imágenes (relieve de los Andes, luz, papel, puertas). No hacen falta para ver ni para editar las propuestas.

## Para editar y volver a generar

Requiere Node 18 o superior; no hay dependencias que instalar. Desde esta carpeta:

```
node build.mjs
node visor.mjs
```

`build.mjs` escribe `project/*.dc.html` y `preview/*.html`; `visor.mjs` escribe `visor/`. Edita `src/dN.mjs` y vuelve a correr los dos. `alturas.json` guarda el alto de cada página en el canvas e `ids.json` la ubicación de cada imagen dentro del canvas.

Las imágenes se regeneran con Python 3, Pillow y NumPy, corriendo cada script desde esta carpeta (por ejemplo `python herramientas/imagenes/terreno.py`). `terreno.py` calcula primero un relieve (`img/H.npy`, unos 12 MB, no viene en el zip) y eso toma unos minutos.

## Antes de llevar una propuesta al sitio

- Los datos de los escritos, causas, fichas y estudios son de ejemplo e inventados; cada uno está marcado como ejemplo.
- "Pagas cuando ya funciona en tu equipo" es una redacción nueva: hay que confirmar que calza con el cobro real.
- "De 8 horas a 30 minutos" necesita la fuente de la medición.
- El correo de contacto todavía es `contacto@lex-ai.cl`; el WhatsApp es el mismo de la landing actual (`src/components/landing/landing-content.ts`).
- El código está pensado para revisar diseños. Para producción hay que pasarlo al frontend del repositorio, con su SEO, analítica y formulario.
