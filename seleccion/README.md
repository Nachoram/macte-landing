# Macte: selección de propuestas (segunda vuelta)

Propuestas de landing armadas con lo que se rescató en la reunión del 17 de diciembre de 2026 (Ignacio y Mauro). En la primera vuelta hubo 8; de esas se quedan **Telón, Prisma, Al margen y Hojas**, pulidas, y se suman **9 nuevas**, dos de ellas en 3D. Ninguna está elegida.

El estándar es el de un estudio como Moving Brands o Dana Kipp Design: una sola idea por propuesta, llevada con rigor de la portada al pie, con oficio en cada detalle.

## Para verlas

- `index.html`: visor con tamaño de escritorio y de celular.
- El canvas de diseño «Macte · Landing, segunda selección» en claude.ai: una página por propuesta, con la versión de escritorio y la de celular lado a lado.

Las páginas funcionan sin servidor; con internet cargan Manrope.

## Las trece

| N.º | Nombre | Archivo | La idea |
|---|---|---|---|
| 1 | Telón | `src/s1.mjs` | Portada de Escenario: trazos sueltos que se ordenan en la A. Fondo negro. Los «libros» de Escenario en estudios de títulos y el cierre «se repite en tu equipo» de Pliego de día. |
| 2 | Prisma | `src/s2.mjs` | El prisma de Corriente: el desorden choca con la A y sale ordenado. Casos de Corriente y laberinto de cierre. |
| 3 | Al margen | `src/s3.mjs` | Subrayado sobre nuestro propio texto y los agentes de En vivo: cada A lee, redacta o revisa. |
| 4 | Hojas (3D) | `src/s6.mjs` | Cientos de hojas impresas giran en 3D en tiempo real alrededor de una A monolítica, con sombras reales. La cámara rodea la A y llega a ella antes de la solución. Tarjetas claras. |
| 5 | Trazo | `src/s9.mjs` | Ilustración a trazo continuo que se dibuja sola: la mesa de un equipo legal, el flujo y la A. La otra tendencia que nombró Ignacio frente al 3D. |
| 6 | Cotas | `src/s10.mjs` | «A la medida» al pie de la letra: plano técnico con cotas que miden el proceso del equipo antes de construir. |
| 7 | Lente | `src/s11.mjs` | La lupa de la propuesta inmersiva Lupa: bajo el lente, el documento se vuelve datos con su fuente. |
| 8 | Armado | `src/s12.mjs` | El visitante marca qué se repite en su equipo y ve armarse el sistema que le construiríamos. |
| 9 | Manifiesto | `src/s13.mjs` | Tipográfica y sobria: una afirmación por pantalla, casos como clientes en una grilla, al estilo de un estudio de marca. |
| 10 | Punto | `src/s14.mjs` | «Punto por punto»: cada punto es un trámite. El orden de Trama, sin vértigo: los puntos se agrupan, pasan por la A y vuelven resueltos. |
| 11 | Corte | `src/s15.mjs` | Hoy y con tu sistema, lado a lado: el visitante arrastra el corte, y el corte es el trazo de la A. |
| 12 | Taller (3D) | `src/s16.mjs` | Software a la medida como oficio: piezas sueltas en 3D que, al bajar, se ensamblan en una obra precisa alrededor de la A. Fondo claro, sombras reales. |
| 13 | Umbral (3D) | `src/s17.mjs` | Las imágenes de Primera luz hechas 3D en tiempo real: la A como umbral de luz que se cruza al bajar, con sombras trazadas por rayos. |

En `src/descartadas/` quedan En lo principal, Manecillas, Folio y Órbita, de la primera vuelta. No se generan.

## Reglas que cumplen todas

Salen de la reunión. El detalle está en el informe «Landing Macte: decisiones estéticas y gráficas».

**Marca**
- La A del logo siempre en bermellón y fija: logo negro con A `#E0432B` sobre claro, o logo hueso con A `#FF6A4D` sobre oscuro. Nunca la A en blanco, nunca el logo sobre fondo bermellón y nunca una A que cambia de color.
- El primer logo que se ve es el completo, arriba, en tamaño normal. No repetir el logo ni el isotipo de más.
- El logo va siempre como SVG (`logo()` y `A()` de `../propuestas/src/base.mjs`). Nunca se arman letras del logo con otra tipografía: en la reunión eso se vio «forzado».
- Solo colores de la paleta: hueso `#F3F1EC`, negro `#111113`, bermellón `#E0432B`, bermellón claro `#FF6A4D`, piedra `#E6E3DA`, gris `#6B6A68`, gris claro `#A5A3A0` (más `#FBFAF7` para papel y `#D9D5CA` para líneas). El bermellón va en la A y en lo que dirige la atención; nunca de fondo. Sin degradados, sin celeste, sin blancos inventados.
- Tipografías: Jost Light solo en el logo (SVG) y Manrope 300/400/600 en todo lo demás.

**Mensaje**
- Vende desarrollo a la medida, no un producto cerrado, un chat ni un «robotito judicial». Lo que se vende es «construimos lo que tu equipo necesita».
- Público: abogado senior y conservador, de 50 años, que escanea un par de frases y decide. Debe sentir que sabemos lo que hacemos. Nada para el junior, nada infantil, teatral o que asuste.
- Orden ejecutivo: el problema, que lo construimos, que ya funciona en dos equipos, que al final decide el abogado, y conversemos. Los casos se nombran como se nombra a un cliente: una frase y listo.
- Textos de `src/comun.mjs`. Sin la cifra «de 8 horas a 30 minutos».

**Animación**
- Cada animación dice algo: desorden → orden → automatiza → crece. «Partimos de cómo ya trabaja tu equipo» ordena, nunca desordena.
- Moderada: nada que maree. Un recurso no se repite en toda la página ni se vuelve la misma animación todo el rato.
- Sin recuadros que cambian de color al pasar el cursor y sin switches decorativos.
- Respeta «reducir movimiento» (fotograma final quieto) y pausa lo que no está en pantalla.

**3D**
- En tiempo real y por capas, nunca un video. Con sombras y color de la paleta; presencia, no algo etéreo.
- Nada en filas ni en formación frente a la A: en la reunión eso se vio «dictador». Formas sueltas, orgánicas; girar en torno a la A sí gustó.
- Tarjetas claras para el texto encima del 3D.
- Cuidado con equipos de gama baja: menos elementos en celular, resolución acotada y una versión quieta si no hay WebGL.

**Estructura**
Portada → problema y solución → «Partimos de cómo ya trabaja tu equipo» (ordena, automatiza, crece) → casos cortos → decide el abogado → confianza (servidor propio, sin entrenamiento, con registro) → contacto (agenda 30 minutos y WhatsApp) → pie.

## El oficio (lo que haría un estudio)

- Una idea por propuesta, sostenida hasta el pie: la portada, las etapas, los casos y el cierre hablan el mismo idioma visual. En la reunión se valoró justo eso en Horas.
- El movimiento nace de la geometría de la A: sus dos trazos, su vértice y su ángulo.
- Grilla de 12 columnas, ritmo vertical en múltiplos de 8, mucho aire. Pocos tamaños de letra por sección; titulares grandes y livianos (Manrope 300) con interletra negativa.
- Curvas de movimiento suaves (`cubic-bezier(.2,.7,.2,1)`), 60 cuadros por segundo, estados de foco visibles y contraste AA.
- Funciona igual de bien a 390 px de ancho: no es una versión achicada.

## Para que funcionen en el canvas de diseño

Cada página también se publica como mesa de trabajo en el canvas, así que:
- Todo lo visible está en el HTML desde el inicio. El script solo dibuja en `canvas`, cambia clases, atributos, estilos o `textContent` de nodos que ya existen. Nada de `innerHTML`, `appendChild`, `insertAdjacentHTML`, `replaceWith` ni nodos creados para la página (un `canvas` fuera de pantalla para texturas sí).
- Alturas en `px` o `vw`, nunca en `vh`: en el canvas la ventana mide lo que mide la página entera.
- Lo que avanza con el scroll también tiene que verse bien sin scroll (en el canvas no hay scroll): con la ventana más alta que 2000 px, la propuesta muestra su estado final o se anima sola.
- Sin scripts externos ni recursos de otros dominios, salvo Manrope de Google Fonts. Three.js (r128, licencia MIT) va local en `vendor/three.min.js`; las propuestas que lo usan exportan `three: true` y el build lo enlaza.
- Nada de `{{` en el texto.

## Para editar y volver a generar

Requiere Node 18 o superior, sin dependencias. Desde esta carpeta:

```
node build.mjs          # todas, más el visor
node build.mjs s9 s10   # solo esas
```

Para el canvas de diseño:

```
node medir.mjs          # alturas en modo canvas (alturas-canvas.json) y miniaturas de portada (requiere Chrome)
node canvas.mjs         # project/: canvas.json, Main.dc.html y dos mesas por propuesta (escritorio y celular)
```

Las notas de cada página del canvas salen de `notas/<página>.txt`. La carpeta `project/` se sube tal cual al canvas.

Cada `src/sN.mjs` exporta `{css, html, js}`, igual que las propuestas de `../propuestas/src/`, y reutiliza su base (`base.mjs`, `motor.mjs`, `comun.mjs`, `comun2.mjs`). `src/comun.mjs` tiene los textos y las secciones comunes.

## Pendiente antes de llevar una al sitio

- Dominio y correo definitivos (hoy `contacto@lex-ai.cl`) y la herramienta real para agendar 30 minutos.
- Eslogan: Software Factory Legal o Legal Automation. Hoy dice «Software legal a la medida». Primero se define la estética, después el texto.
- Confirmar que «Pagas cuando el sistema ya funciona en tu equipo» calza con el cobro real.
- Decidir si se usa 3D, con opiniones externas y una prueba en equipos de gama baja.
- Los títulos de portada son borradores, distintos en cada una para poder compararlos.
