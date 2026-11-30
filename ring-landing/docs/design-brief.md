# RING: Design Brief (landing page)

> Léelo junto con `lore.md` y `spoilers.md`. Este documento define cómo se ve y se siente la landing.

## 1. Objetivo de la página

Sumergir al visitante en el mundo y la historia de RING. **No es una página de funciones ni de ventas**: es una experiencia narrativa de scroll vertical, en español, que termina con una invitación a unirse a la lista de espera.

## 2. Stack

- Vite + React + TypeScript
- Tailwind CSS
- Framer Motion (animaciones por scroll)
- Textos en `src/content.ts` (sin hardcodear narrativa en componentes)
- Responsive mobile-first, contraste AA, respetar `prefers-reduced-motion`
- Rendimiento: imágenes lazy, animar solo `transform` y `opacity`

## 3. Estructura narrativa (orden de secciones)

1. **Hero:** título RING, tagline, burbuja de Ring, CTA.
2. **El fin del mundo:** narrativa por bloques (cúpulas, experimentos, criaturas, comunidades que desaparecen).
3. **Conoce a Ring:** ficha de personaje y mini-secuencia de 3 viñetas.
4. **El conflicto:** protector no aceptado, misterio sobre su pasado (sin spoilers).
5. **El ring:** el nombre de la zona, quién sobrevive fuera, insinuación del Vacío M.
6. **Movimiento:** demo interactiva de estirarse y balancearse.
7. **Bestiario:** tres niveles de amenaza y cuatro ejemplos.
8. **Un mundo pintado:** galería de atmósfera.
9. **Futuro:** LAN y caballo, estado "En concepto".
10. **Cierre emocional + lista de espera.**

## 4. Dirección de arte

### Personaje (referencia: `public/assets/characters/ring-concept.jpg`)

- Silueta de stickman negro, ojos blancos afilados con expresión desafiante.
- Extremidades largas tipo cuchilla con filo rojo brillante.
- Trazo rugoso, resplandor carmesí, estilo ilustración oscura.
- Entorno del concept: ruinas de ciudad, torres industriales, un tubo de cultivo rojo con un experimento humano dentro, humo y atmósfera roja.

### Sistema de color por actos

La paleta cambia suavemente según el progreso del scroll (variables CSS).

| Acto | Secciones | Paleta |
|---|---|---|
| I. Caída | 1 a 5 | Negro `#0a0708`, carmesí `#e11d2e`, ceniza `#8a8a8f` |
| II. Investigación | 6 a 8 | Fondos pictóricos intensos con remolinos: azul profundo, naranja, amarillo y rojo. Ring permanece negro/rojo para contrastar |
| III. Esperanza | 9 y 10 | Cálidos y luminosos: amarillo girasol, fucsia y turquesa de acuarela |

### Inspiración de entorno (carpeta `reference/`)

- Pinturas coloridas con soles o lunas gigantes sobre árboles de ramas retorcidas, con espirales y puntos de luz.
- Ciudades torcidas, de siluetas negras con ventanas amarillas.
- Cielos en remolino y masas de agua ondulantes.

### Inspiración de personajes (carpeta `reference/`)

- Figuras angulares y cubistas, formas geométricas fragmentadas, personajes tipo arlequín o payaso. Útil para el tono del bestiario.

### Inspiración del final (carpeta `reference/`)

- Girasol en remolino y flores de acuarela con transparencias. Útil para el Acto III.

> Las imágenes de `reference/` son **solo referencia de estilo y atmósfera**. No incluirlas en la página final ni copiarlas; usar placeholders con gradientes y texturas hasta tener arte propio.

## 5. Tipografía

- **Títulos:** display angular tipo cuchilla (p. ej. Bebas Neue u Oswald).
- **Diálogos de Ring:** manuscrita (p. ej. Caveat), **solo** para sus frases, en burbujas como en el concept art.
- **Cuerpo:** sans legible, tamaño cómodo en móvil.

## 6. Tono de voz

- Narrador sobrio y cinematográfico en las secciones de lore.
- Ring: irónico, atrevido, de humor negro, con ternura al final de la frase.
- Bestiario: oscuro, con humor macabro.
- Nunca dramatizar de más: el misterio se insinúa, no se explica.

## 7. Componentes clave

- `DialogBubble`: burbuja manuscrita para las frases de Ring.
- `Reveal`: aparición por scroll.
- `ActProvider`: gestiona la transición de paleta por actos.
- `ThreatBadge`: indicador de nivel de amenaza (Normal, Fuerte, Titánico).
- `StretchDemo`: canvas o SVG con brazos elásticos que siguen el cursor o el toque.

## 8. Micro-interacciones y pulido

- Partículas de ceniza en el Acto I.
- Cursor personalizado con trazo rojo.
- Hover con destello carmesí en botones.
- Indicador lateral de progreso por actos.
- Audio ambiental opcional: apagado por defecto, sin autoplay.

## 9. Accesibilidad y SEO

- Alt text descriptivo, foco visible, navegación por teclado.
- Title, description y Open Graph con el concept art del personaje.
- Favicon con la silueta de Ring.

## 10. Reglas

- No copiar personajes ni arte de Attack on Titan, Demon Slayer, All Tomorrows ni de las pinturas de referencia.
- No inventar lore nuevo. Si falta información, dejar un placeholder claro y avisarme.
- Entregar al final una lista de assets que debo reemplazar con arte final.
