# Macte: selección de landings

Seis landings siguen en carrera: **Hilo**, **Trazo** y **Cauce**, que quedaron de las rondas anteriores, y tres nuevas que continúan su línea: **A la par**, **Eco** y **Ángulo**. Todo parte de lo que se acordó en la reunión del 17 de diciembre de 2026 (Ignacio y Mauro). Las otras 26 propuestas no se borran: quedan como material gráfico. Todavía no hay una elegida.

El estándar es el de un estudio como Moving Brands o Dana Kipp Design: una sola idea por propuesta, llevada con rigor de la portada al pie, con oficio en cada detalle.

## Para verlas

- `index.html`: visor con tamaño de escritorio y de celular.
- El canvas de diseño «Macte · Landing, segunda selección» en claude.ai: una página por landing, con la versión de escritorio y la de celular lado a lado, y después las del material gráfico.

Las páginas funcionan sin servidor; con internet cargan Manrope.

## Las seis

Las tres primeras son las que quedaron el 28 de diciembre de 2026. Las otras tres siguen esa misma línea: un trazo delgado y continuo que baja por toda la página, parte en desorden y termina en la A.

| N.º | Nombre | Archivo | Título | La línea |
|---|---|---|---|---|
| 1 | Hilo | `src/s18.mjs` | Sigue el hilo. | Un hilo bermellón que subraya la palabra que importa en cada frase. Sin dibujos: la letra es la imagen. |
| 2 | Trazo | `src/s36.mjs` | Del enredo, una línea. | El origen de la familia. Un solo trazo bermellón que se dibuja al bajar: la pila de papeles, el ciclo, la casa, las hojas, la firma y la A. Los dibujos y el ritmo vienen de `s9.mjs`; `s36.mjs` pone el color, el grosor y cinco uniones más suaves. |
| 3 | Cauce | `src/s21.mjs` | Todo encuentra su cauce. | De noche. Muchas líneas enredadas bajan por un solo cauce, se abren en tres y en dos, y terminan en una. |
| 4 | A la par | `src/s33.mjs` | A la par de tu equipo. | Dos líneas: la negra es el equipo y la bermellón, el sistema. Se encuentran en la portada, bajan juntas y cada una traza un lado de la A. |
| 5 | Eco | `src/s34.mjs` | Que se repita solo. | De noche. Una línea bermellón va adelante y 24 la repiten con un poco de retraso (16 en celular). Repetida, la silueta de una carpeta se vuelve volumen. |
| 6 | Ángulo | `src/s35.mjs` | Desde otro ángulo. | Un móvil de alambre con su sombra. Cada figura es una línea en el espacio: de lado es un enredo y al girar se lee. Proyección propia en canvas, sin librería 3D. |

Lo que comparten está en `src/trazo-base.mjs`: la grilla, la letra y el motor de movimiento (`seguir`, `figura`, `latir` y, para una sola línea en toda la página, `recorrer`; para las que dibujan en canvas, `mosaico`, `cuadro`, `lineas`, `raton` y `fijar`). Reglas de la familia:

- La animación sigue a la lectura: avanza con el scroll, suavizada, y no se adelanta al texto.
- Nada se dibuja encima del texto chico.
- Una idea de línea por página. La A como gesto, una sola vez y al final.
- El bermellón se guarda para la A y para lo que dirige la atención.

## El material gráfico

Salen de la carrera pero no se borran. Las catorce primeras son de la familia Trazo; las otras doce, de la segunda vuelta.

| Nombre | Archivo | La idea |
|---|---|---|
| Trazo negro | `src/s9.mjs` | «Del enredo, una línea.» La primera Trazo, con la línea en negro y el color solo en la A final. De aquí hereda la versión elegida: no se puede borrar. |
| Horizonte | `src/s19.mjs` | «Del ruido a la calma.» Una línea horizontal de borde a borde: ruido, hojas, pulso, firma. La A se levanta del horizonte. |
| Pliegue | `src/s20.mjs` | «De una hoja, un sistema.» La línea dibuja papel que se pliega al bajar. La hoja doblada, de frente, es la A. Proyección propia en SVG, sin librería 3D. |
| Pluma | `src/s22.mjs` | «Con buena letra.» Caligrafía: la línea engorda al bajar y se afina al subir. Planas, sello, firma y la A en dos trazos. |
| Renglón | `src/s23.mjs` | «Entre líneas.» La página entera está rayada y las líneas se abren alrededor de cada texto. Con el mouse también se separan. |
| Cuerda | `src/s24.mjs` | «Afinado a tu equipo.» De noche. Catorce cuerdas, de gruesa a fina, cortadas para dejar pasar el texto. Sueltas en el problema, tensas después; vibran con el mouse. |
| Relieve | `src/s25.mjs` | «Conocer el terreno.» Un mapa de curvas de nivel, vivo, que rodea cada texto como una isla. Un camino punteado bermellón lo cruza de la portada al pie. |
| Molde | `src/s26.mjs` | «Cortado a tu medida.» La mesa de un sastre: moldes de papel, huincha de medir al costado, una chaqueta a medio hilvanar, puntadas y tijera. |
| Fiel | `src/s27.mjs` | «En su justa medida.» Una balanza reducida a una línea, planos y círculos. El fiel es la aguja que marca el equilibrio. La única que trabaja con masas y no con trazos. |
| Sello | `src/s28.mjs` | «Con sello propio.» Guilloché, el dibujo de seguridad de billetes, acciones y escrituras: rosetas, orlas y marcos. Toda la página va al centro, como un certificado. |
| Nudo | `src/s29.mjs` | «Se desata.» Una cuerda negra y gruesa con un nudo que se suelta al bajar. Los cruces pasan por encima y por debajo de verdad. |
| Signo | `src/s30.mjs` | «Punto y aparte.» Pantalla partida: a la izquierda, sobre negro, un signo de puntuación enorme que se transforma en el siguiente; a la derecha, el texto, tranquilo. |
| Mesa | `src/s31.mjs` | «Despejar la mesa.» Un escritorio visto de frente, en distintos momentos del día. La cubierta es la línea y todo se apoya en ella. La más cercana a Trazo por su ilustración. |
| Capas | `src/s32.mjs` | «Una cosa a la vez.» La página es una pila de hojas: cada una sube, cubre a la anterior y deja a la vista solo su canto. Letra enorme y dibujos hechos solo con rectas. |
| Telón | `src/s1.mjs` | Portada de Escenario: trazos sueltos que se ordenan en la A. Fondo negro. Los «libros» de Escenario en estudios de títulos y el cierre «se repite en tu equipo» de Pliego de día. |
| Prisma | `src/s2.mjs` | El prisma de Corriente: el desorden choca con la A y sale ordenado. Casos de Corriente y laberinto de cierre. |
| Al margen | `src/s3.mjs` | Subrayado sobre nuestro propio texto y los agentes de En vivo: cada A lee, redacta o revisa. |
| Hojas (3D) | `src/s6.mjs` | Cientos de hojas impresas giran en 3D en tiempo real alrededor de una A monolítica, con sombras reales. La cámara rodea la A y llega a ella antes de la solución. Tarjetas claras. |
| Cotas | `src/s10.mjs` | «A la medida» al pie de la letra: plano técnico con cotas que miden el proceso del equipo antes de construir. |
| Lente | `src/s11.mjs` | La lupa de la propuesta inmersiva Lupa: bajo el lente, el documento se vuelve datos con su fuente. |
| Armado | `src/s12.mjs` | El visitante marca qué se repite en su equipo y ve armarse el sistema que le construiríamos. |
| Manifiesto | `src/s13.mjs` | Tipográfica y sobria: una afirmación por pantalla, casos como clientes en una grilla, al estilo de un estudio de marca. |
| Punto | `src/s14.mjs` | «Punto por punto»: cada punto es un trámite. El orden de Trama, sin vértigo: los puntos se agrupan, pasan por la A y vuelven resueltos. |
| Corte | `src/s15.mjs` | Hoy y con tu sistema, lado a lado: el visitante arrastra el corte, y el corte es el trazo de la A. |
| Taller (3D) | `src/s16.mjs` | Software a la medida como oficio: piezas sueltas en 3D que, al bajar, se ensamblan en una obra precisa alrededor de la A. Fondo claro, sombras reales. |
| Umbral (3D) | `src/s17.mjs` | Las imágenes de Primera luz hechas 3D en tiempo real: la A como umbral de luz que se cruza al bajar, con sombras trazadas por rayos. |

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
node medir.mjs [página] # alturas en modo canvas (alturas-canvas.json) y miniaturas de portada (requiere Chrome)
node canvas.mjs         # project/: canvas.json, Main.dc.html y dos mesas por propuesta (escritorio y celular)
```

Las notas de cada página del canvas salen de `notas/<página>.txt`. La carpeta `project/` se sube tal cual al canvas.

Cada `src/sN.mjs` exporta `{css, html, js}`, igual que las propuestas de `../propuestas/src/`, y reutiliza su base (`base.mjs`, `motor.mjs`, `comun.mjs`, `comun2.mjs`). `src/comun.mjs` tiene los textos y las secciones comunes.

## Pendiente antes de llevar una al sitio

- Dominio y correo definitivos (hoy `contacto@lex-ai.cl`) y la herramienta real para agendar 30 minutos.
- Eslogan: Software Factory Legal o Legal Automation. Hoy dice «Software legal a la medida». Primero se define la estética, después el texto.
- Confirmar que «Pagas cuando el sistema ya funciona en tu equipo» calza con el cobro real.
- Elegir una de las seis, o qué partes de cada una se juntan.
- Los títulos de portada son borradores, distintos en cada una para poder compararlos.
