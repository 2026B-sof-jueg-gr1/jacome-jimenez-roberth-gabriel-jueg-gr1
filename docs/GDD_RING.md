# RING: Game Design Document (GDD)

**Materia:** Juegos Interactivos · **Examen:** GDD (trabajo individual) · **Versión:** 1.0 (MVP) · **Fecha:** 29 de noviembre de 2026

> Los valores numéricos de balance, los controles y el diseño de los niveles están marcados como **Propuesta**. Son valores iniciales para ajustar durante el desarrollo.

---

## 1. Portada y ficha técnica (High Concept)

> **Elevator Pitch:** RING es un juego de acción 2D con vista cenital donde un experimento humano de brazos elásticos recorre un mundo postapocalíptico, se columpia entre ruinas y derrota monstruos para proteger las últimas cúpulas de la humanidad, mientras reconstruye su propio pasado.

| Campo | Detalle |
|---|---|
| Título | RING |
| Tagline | Antes del fin del mundo solo quedaba el ring. |
| Integrantes y roles | Roberth: diseño de juego, programación, dirección de arte (con IA) y selección de audio (proyecto individual) |
| Género | Acción, aventura, ciencia ficción y misterio postapocalíptico |
| Plataforma | Web, en computadora de escritorio (navegador) |
| Público objetivo | Jóvenes de 13 años en adelante, aficionados a los juegos de lucha con destreza |
| Estilo visual | Ilustración 2D oscura de trazo rugoso, silueta negra con filos rojos, vista cenital |
| Motor | Phaser |
| Distribución | itch.io, sin monetización por ahora |

---

## 2. Pilares de diseño y experiencia (MDA)

### 2.1 Tres pilares de diseño

1. **Movimiento elástico.** Estirarse es la forma de moverse y de atacar: el jugador se columpia entre estructuras para cruzar el mapa y llegar rápido a sus enemigos.
2. **Enemigos que imponen respeto.** Los monstruos generan tensión y algo de miedo; la violencia se limita a lo necesario para expresar la derrota del enemigo.
3. **Destreza sobre fuerza bruta.** Esquivar, apuntar bien y administrar la energía importa más que golpear sin pensar.

### 2.2 Estética y emoción buscada (Aesthetics)

| Estética MDA | Qué debe sentir el jugador |
|---|---|
| Desafío (dominio) | Satisfacción al vencer a un enemigo que al principio intimidaba |
| Tensión | Respeto y algo de miedo al ver a un enemigo fuerte detectarlo |
| Fantasía | Ser un héroe rebelde con un cuerpo elástico fuera de lo común |
| Descubrimiento | Curiosidad por reconstruir el pasado de Ring y por las comunidades que desaparecen |

---

## 3. Core loop y mecánicas

### 3.1 Diagrama del core loop

```mermaid
flowchart LR
    A[Elegir misión en el mapa] --> B[Explorar y columpiarse]
    B --> C[Enfrentar enemigos]
    C --> D[Cumplir objetivo y ver puntaje D-S]
    D --> E[Gastar puntos en la cúpula]
    E --> A
```

- **Segundo a segundo:** moverse, apuntar con el ratón, engancharse a una estructura, llegar al enemigo, atacar y esquivar.
- **Minuto a minuto:** explorar el nivel, derrotar enemigos para llenar la energía, usar un ataque especial y cumplir el objetivo.
- **Sesión:** terminar un nivel, ver el puntaje, mejorar a Ring en la cúpula y salir a la siguiente misión.

### 3.2 Tabla de mecánicas principales

| Mecánica | Input | Regla (Propuesta) | Feedback al jugador |
|---|---|---|---|
| Movimiento | W, A, S, D | Ring se mueve en 8 direcciones con vista cenital | Animación de caminar y orientación hacia la mira |
| Apuntado | Ratón | Una estructura se puede enganchar solo si está dentro del rango de estiramiento | La estructura al alcance se resalta en rojo y la mira cambia |
| Estiramiento y columpio | Clic izquierdo | Ring lanza un brazo a la estructura apuntada y se impulsa hacia ella en arco; tiene un breve enfriamiento | Brazo que se estira, cambio de escala y sombra, sonido elástico |
| Ataque principal | Al llegar al objetivo o al atacar en contacto | Los brazos con filo dañan al enemigo; un enemigo normal cae en un par de impactos | Destello rojo, sacudida de pantalla leve y sonido de corte |
| Ataque giratorio | Barra espaciadora | Los dos brazos se estiran como cuchillas y giran 360°; cuesta energía | Estela circular roja y sonido de aspas |
| Patada por el suelo | Q | La patada viaja bajo el suelo y golpea al enemigo más cercano; cuesta energía | Grieta que avanza por el suelo y golpe en el objetivo |
| Esquiva | Shift | Impulso corto con invulnerabilidad breve y un enfriamiento | Desvanecimiento de la silueta y sonido de aire |
| Energía | Pasiva | Se recarga con el daño que Ring inflige y se gasta en ataques especiales | Barra de energía que se llena con brillo |
| Compra de mejoras | Clic en la cúpula | Los puntos obtenidos se canjean por habilidades o estadísticas | Menú de tienda y sonido de confirmación |

**Valores iniciales de balance (Propuesta):** vida 100, energía 100, ataque giratorio 40 de energía, patada 25 de energía, golpe de enemigo normal 10 de daño.

### 3.3 Condiciones de victoria y derrota

- **Victoria de nivel:** cumplir el objetivo de la misión. Se muestra una pantalla de éxito con puntaje D, C, B, A o S.
- **Victoria del MVP:** completar los tres niveles jugables.
- **Derrota:** la vida de Ring llega a cero.
- **Al fallar (Propuesta):** el nivel se reinicia desde el principio; el jugador conserva los puntos de niveles anteriores y pierde los ganados en el intento fallido.

**Cálculo del puntaje (Propuesta):** 40 % objetivos y enemigos derrotados, 30 % vida restante y 30 % tiempo.

| Puntaje | Rango |
|---|---|
| S | 90 a 100 |
| A | 75 a 89 |
| B | 60 a 74 |
| C | 40 a 59 |
| D | 0 a 39 |

---

## 4. Narrativa, mundo y personajes

### 4.1 Premisa y contexto

En las ruinas de la civilización humana quedan cúpulas que protegen a los últimos supervivientes. El sol está a punto de explotar. Algunos humanos hicieron experimentos para preservar a la humanidad, y otros crearon experimentos atroces para apoderarse de lo que quedaba. Tras esos experimentos en seres humanos, el mundo se vio invadido por criaturas.

Las comunidades viven aisladas dentro de las cúpulas, comunicándose con sistemas rudimentarios, y algunas empiezan a desaparecer sin dejar rastro. Ring, un experimento que conserva sus recuerdos, sale a investigar. La historia se cuenta con viñetas tipo historieta y con pistas de memoria que el jugador encuentra durante los niveles.

### 4.2 Personaje principal

| Campo | Detalle |
|---|---|
| Nombre y rol | Ring, un experimento humano y protagonista; también es el nombre que da a la zona donde pelea |
| Motivación | Proteger lo que queda, aunque la humanidad no lo haya terminado de aceptar por lo que se ha convertido |
| Personalidad | Rebelde, atrevido y de corazón bondadoso; sonríe frente a un monstruo gigante como si fuera a divertirse |
| Habilidades | Estiramiento y columpio, ataque giratorio, patada por el suelo |

### 4.3 Enemigos y comportamientos (Propuesta)

| Enemigo | Tipo | Patrón de comportamiento | Cómo se derrota |
|---|---|---|---|
| Criatura común | Normal | Patrulla una zona. Si detecta a Ring dentro de su radio, lo persigue y ataca cuerpo a cuerpo con una pausa entre golpes | Un par de ataques con la habilidad principal |
| El Heladero | Fuerte | Persigue a Ring y, tras una breve señal de aviso, lanza una ráfaga de hielo en línea recta que ralentiza al jugador | Ataques especiales y esquiva bien cronometrada |
| Jefe de comunidad | Titánico (fuera del MVP) | Jefe de cada comunidad investigada, con varias fases y habilidades especiales para derrotar al jugador | Uso de todas las habilidades y mucha destreza |

Otros enemigos previstos para versiones futuras: The Clown, Abracitos y El Guapo.

**Hostilidad:** depende del momento del juego y de la misión. Algunos enemigos solo atacan si detectan al jugador, y otros son hostiles desde el inicio.

**Estados de la IA:** patrulla, alerta, persecución, ataque y derrotado.

---

## 5. Diseño de niveles y progresión

### 5.1 Estructura y curva de dificultad

El mundo se recorre desde un **mapa** de misiones. Cada cúpula explorada tiene varios niveles hasta llegar a su jefe. El MVP incluye tres niveles.

| Nivel | Objetivo | Mecánica o reto nuevo | Enemigos |
|---|---|---|---|
| 1. Primer paso fuera de la cúpula | Llegar a la zona de salida y eliminar a los enemigos del camino | Movimiento, apuntado, estiramiento y ataque principal | Criaturas comunes |
| 2. Pista de memoria | Explorar y recuperar una pista del pasado de Ring | Uso de estructuras para cruzar obstáculos y aparición del primer enemigo fuerte | Criaturas comunes y un Heladero |
| 3. La guarida | Derrotar al enemigo fuerte y salir | Energía, ataques especiales y esquiva como condición para ganar | Criaturas comunes y El Heladero |

### 5.2 Boceto del Nivel 2 (greybox)

```
+------------------------------------+
|S....#.........A.........#.......M..|
|.....#...n.........n.....#..........|
|..A..#.........##........#....A.....|
|...............#..............n.....|
|###...###.........n.....###.....*...|
|.....................F..............|
|..A.........#####.........A.........|
|.....n.......#...#......n...........|
|####..##########......############..|
+------------------------------------+
```

| Símbolo | Significado |
|---|---|
| S | Inicio |
| M | Meta (regreso a la cúpula) |
| # | Ruinas y obstáculos |
| A | Estructura para engancharse (anclaje) |
| n | Criatura común |
| F | Enemigo fuerte (El Heladero) |
| * | Pista de memoria (coleccionable) |

**Ruta esperada:** el jugador avanza desde S usando las estructuras A para saltar los muros de ruinas, evita o derrota a las criaturas, recoge la pista de memoria (*), enfrenta al enemigo fuerte (F) en el centro y llega a la meta (M).

---

## 6. Dirección de arte, audio y UI/UX

### 6.1 Arte

- **Estilo:** ilustración 2D oscura de trazo rugoso y vista cenital. Las imágenes se generan con IA siguiendo una guía de estilo común para mantener coherencia.
- **Paleta principal:**

| Color | Código | Uso |
|---|---|---|
| Negro carbón | `#0A0708` | Fondos y silueta de Ring |
| Carmesí | `#E11D2E` | Filos, resaltados y alertas |
| Ceniza | `#8A8A8F` | Ruinas y terreno |
| Blanco hueso | `#F2EDE8` | Ojos de Ring, texto e interfaz |
| Dorado tenue | `#E0B04A` | Pistas de memoria y mejoras |

- **Moodboard (referencias):**

| Referencia | Para qué se usa |
|---|---|
| ![Concept art de Ring](assets/moodboard/01-ring-concept.jpg) Concept art de Ring | Diseño del personaje y atmósfera general |
| ![Entorno pictórico](assets/moodboard/02-entorno.jpg) Pintura de entorno con soles y árboles en remolino | Atmósfera de los escenarios |
| ![Figuras angulares](assets/moodboard/03-personajes.jpg) Figuras angulares y cubistas | Diseño de siluetas de los enemigos |

Las referencias son solo de estilo y atmósfera; no se copia arte ajeno. Las inspiraciones de tono son Attack on Titan, Demon Slayer y algo de All Tomorrows.

### 6.2 Audio

- **Música de fondo (BGM):** ambiental oscura con sintetizadores graves y percusión tensa en combate; melodía lenta y melancólica en el menú; música calmada en la cúpula; fanfarria breve en la pantalla de éxito.
- **Efectos de sonido (SFX):** estirar el brazo, enganchar una estructura, impacto, ataque giratorio, patada por el suelo, esquiva, alerta de enemigo, rugido, daño recibido, enemigo derrotado, comprar mejora, clic de botón, victoria y derrota.
- **Licencias:** todo el audio se descarga de sitios que verifican que no tenga derechos de autor, y se registra la fuente y la licencia de cada archivo.

### 6.3 UI y HUD

```
+----------------------------------------------------------+
| VIDA    [##########----]   ENERGIA [######------]  PTS 120 |
| Objetivo: recuperar la pista de memoria (0/1)              |
|                                                            |
|                     (area de juego)                        |
|                          + <- mira del raton               |
|                                                            |
| [Q] Patada   [Espacio] Giro   [Shift] Esquiva    [Esc] II  |
+----------------------------------------------------------+
```

| Pantalla | Contenido |
|---|---|
| Menú principal | Título, botón Jugar, créditos |
| Mapa | Misiones disponibles y cúpulas |
| Juego (HUD) | Vida, energía, puntos, objetivo, mira y resaltado de estructuras al alcance |
| Pausa | Reanudar, reiniciar nivel, salir al mapa |
| Resultado | Puntaje D a S, puntos ganados, continuar |
| Cúpula | Tienda de habilidades y mejoras |
| Fin del intento | Reintentar o volver al mapa |

---

## 7. Alcance técnico y plan de producción (MVP)

### 7.1 Motor y herramientas

| Área | Herramienta |
|---|---|
| Motor | Phaser (versión por confirmar), JavaScript o TypeScript |
| Física | Arcade Physics de Phaser |
| Resolución y rendimiento | 1280×720 con escalado; objetivo de 60 FPS y mínimo de 30 FPS estables (Propuesta) |
| Arte | Generación con IA y edición de imágenes (herramientas por confirmar) |
| Audio | Sitios de audio libre de derechos (fuentes por confirmar) |
| Repositorio | Git; el GDD se entrega en la carpeta `docs/` del repositorio |
| Distribución | Build web en ZIP para itch.io |

**Escenas de Phaser (Propuesta):** Boot y Preload, MainMenu, Comic, WorldMap, Level, Dome, Result y GameOver.

### 7.2 Matriz MoSCoW

| Categoría | Elementos |
|---|---|
| **Must have** (imprescindible en el prototipo) | Pantalla de inicio. Movimiento, apuntado, estiramiento y esquiva. Ataque principal. Vida y energía. Ataque giratorio. Enemigos normal y fuerte que se mueven y se pueden derrotar. Tres niveles jugables con misión. HUD básico. Pantalla de éxito con puntaje D a S |
| **Should have** (deseable) | Patada por el suelo. Puntos y cúpula con compras. Mapa del mundo. Viñetas de historia. Pistas de memoria. Pausa. Audio completo |
| **Won't have** (fuera del alcance por tiempo) | Modo multijugador en LAN. Caballo. Jefe titánico y más cúpulas. Habilidades adicionales. Guardado de progreso. Final de la historia. Monetización |

### 7.3 Riesgos y orden de implementación

| Riesgo | Mitigación |
|---|---|
| Poca experiencia con Phaser | Mantener el alcance pequeño y construir primero un prototipo mínimo |
| Columpio complejo en vista cenital | Empezar con un impulso simple y refinarlo después |
| Estilo inconsistente en arte generado con IA | Guía de estilo y paleta común |
| Fecha límite ajustada | Priorizar los elementos Must have |

**Orden sugerido:** movimiento, apuntado y estiramiento; combate contra el enemigo normal; pantalla de inicio y de resultado; niveles 2 y 3 con enemigo fuerte; elementos Should have; arte y audio finales.
