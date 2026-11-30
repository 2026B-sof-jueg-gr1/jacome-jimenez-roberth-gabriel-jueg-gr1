import { asset } from './lib/asset';

export type ActNumber = 1 | 2 | 3;

export interface ActDefinition {
  id: ActNumber;
  roman: string;
  title: string;
  subtitle: string;
  anchor: string;
}

export interface NavItem {
  label: string;
  href: string;
  act: ActNumber;
}

export const SITE_CONTENT = {
  brand: {
    name: 'RING',
    tagline: 'Antes del fin del mundo solo quedaba el ring.',
    skipToContent: 'Saltar al contenido',
  },
  nav: {
    ariaLabel: 'Navegación principal',
    menuOpenLabel: 'Abrir menú',
    menuCloseLabel: 'Cerrar menú',
    ctaLabel: 'Lista de espera',
    ctaHref: '#cierre',
    audioOnLabel: 'Sonido ambiental activo',
    audioOffLabel: 'Activar sonido ambiental',
    audioSrc: asset('assets/audio/nickpanek-emo-thrash-metal-home.mp3'),
    items: [
      { label: 'El mundo', href: '#el-fin-del-mundo', act: 1 },
      { label: 'Ring', href: '#conoce-a-ring', act: 1 },
      { label: 'Movimiento', href: '#movimiento', act: 2 },
      { label: 'Bestiario', href: '#bestiario', act: 2 },
      { label: 'Futuro', href: '#futuro', act: 3 },
    ] satisfies NavItem[],
  },
  acts: [
    {
      id: 1,
      roman: 'I',
      title: 'Caída',
      subtitle: 'Cúpulas, ruinas y el inicio del misterio',
      anchor: '#hero',
    },
    {
      id: 2,
      roman: 'II',
      title: 'Investigación',
      subtitle: 'El exterior, el movimiento y las bestias',
      anchor: '#movimiento',
    },
    {
      id: 3,
      roman: 'III',
      title: 'Esperanza',
      subtitle: 'Lo que queda por proteger',
      anchor: '#futuro',
    },
  ] satisfies ActDefinition[],
  hero: {
    actLabel: 'Acto I · Caída',
    title: 'RING',
    tagline: 'Antes del fin del mundo solo quedaba el ring.',
    bubble: '¿Monstruos? ...Qué aburrido.',
    primaryCta: 'Descubre la historia',
    primaryHref: '#el-fin-del-mundo',
    secondaryCta: 'Lista de espera',
    secondaryHref: '#cierre',
    imageAlt:
      'Arte conceptual de Ring: silueta negra con ojos blancos afilados y extremidades con filo rojo brillante sobre ruinas industriales.',
    scrollHint: 'Desliza para descender',
  },
  gameCta: {
    title: '¿Estás listo para el RING?',
    buttonLabel: 'Jugar ahora',
    href: `${import.meta.env.BASE_URL}ring/`,
  },
  
  endOfWorld: {
    eyebrow: '02 · El fin del mundo',
    title: 'Lo que quedó bajo el cielo rojo',
    blocks: [
      {
        id: 'domes',
        text: 'En las ruinas de la civilización quedan cúpulas que protegen a los humanos restantes. El sol está a punto de explotar.',
      },
      {
        id: 'experiments',
        text: 'Algunos experimentaron para preservar a la humanidad. Otros crearon experimentos atroces para apoderarse de lo que quedaba.',
      },
      {
        id: 'creatures',
        text: 'Tras una serie de experimentos en seres humanos, el mundo fue invadido por criaturas que arrastran la civilización al abismo.',
      },
      {
        id: 'disappearances',
        text: 'Los supervivientes viven en comunidades aisladas dentro de cúpulas, en contacto por sistemas rudimentarios. Pero algunas comunidades comienzan a desaparecer sin dejar rastro.',
      },
    ],
    visualLabel: 'Señal solar crítica · Cúpulas en silencio',
  },
  meetRing: {
    eyebrow: '03 · Conoce a Ring',
    title: 'Sujeto de pruebas. Última línea.',
    cardTag: 'Archivo de sujeto // RING',
    summary: 'Un héroe que se enfrenta al apocalipsis...',
    traits: ['Rebelde', 'Atrevido', 'De corazón bondadoso'],
    imageAlt: 'Ficha de personaje de Ring con postura desafiante y filo carmesí.',
    sequenceTitle: 'En tres latidos',
    panels: [
      {
        step: '01',
        caption: 'Se estira... para acabar con el peligro.',
        tag: 'Alcance elástico',
      },
      {
        step: '02',
        caption: 'El monstruo cae entre ceniza y filo rojo.',
        tag: 'Impacto',
      },
      {
        step: '03',
        caption: '...porque, al final, solo quiere proteger lo que queda.',
        tag: 'Calma',
      },
    ],
  },
  conflict: {
    eyebrow: '04 · El conflicto',
    title: 'Protector sin lugar',
    statement:
      'Un ser creado mediante experimentos humanos intenta proteger a una humanidad que no lo ha terminado de aceptar por lo que se ha convertido.',
    objectiveLabel: 'Objetivo',
    objective:
      'Descubrir qué agrava la catástrofe, detener la amenaza y encontrar una oportunidad para salvar a la civilización.',
    teaserLabel: 'Registro fragmentado',
    teaser:
      'Mientras combate a las criaturas y descubre los secretos de las instalaciones científicas, Ring reconstruye su pasado... y descubre algo que cambiará el rumbo de la humanidad.',
  },
  theRing: {
    eyebrow: '05 · El ring',
    title: 'Fuera de las cúpulas',
    definition:
      'Ring es su nombre, y también como él llama a la zona donde pelea: un exterior hostil donde solo él y las bestias sobreviven fuera de las cúpulas.',
    voidLabel: 'Anomalía cartográfica // Vacío M',
    voidTitle: 'Vacío M',
    voidDescription:
      'Una zona que no contiene nada... o al menos eso es lo que siempre se creyó.',
    voidStatus: 'SEÑAL NULA · SIN REGISTRO',
  },
  movement: {
    eyebrow: '06 · Movimiento',
    title: 'Estirarse es sobrevivir',
    description:
      'Ring se desplaza y alcanza enemigos estirando sus brazos hasta agarrar estructuras y balancearse gracias a su elasticidad.',
    interactiveHint: 'Mueve el cursor o toca el área para estirar los brazos de Ring',
    resetHint: 'Toca cualquier estructura para balancearte',
  },
  bestiary: {
    eyebrow: '07 · Bestiario',
    title: 'Lo que habita fuera de las cúpulas',
    subtitle:
      'Tres niveles de amenaza rondan las ruinas. Ninguno tiene sentido del humor; por suerte, Ring sí.',
    tiers: [
      {
        level: 'Normal' as const,
        description: 'Se eliminan con la habilidad principal.',
      },
      {
        level: 'Fuerte' as const,
        description: 'Requieren más expertise; tienen habilidades especiales.',
      },
      {
        level: 'Titánico' as const,
        description: 'Jefes de cada comunidad investigada.',
      },
    ],
    entries: [
      {
        id: 'el-heladero',
        name: 'El Heladero',
        tier: 'Fuerte' as const,
        description: 'Congela a sus víctimas. No sirve conos, solo escarcha y silencio.',
        accent: '#38bdf8',
        placeholderNote: 'Arte final: silueta El Heladero',
      },
      {
        id: 'the-clown',
        name: 'The Clown',
        tier: 'Titánico' as const,
        description:
          'Su sátira y sadismo son dignos de una película de terror. El chiste siempre termina en rojo.',
        accent: '#e879f9',
        secondaryAccent: '#eab308',
        placeholderNote: 'Arte final: silueta The Clown',
      },
      {
        id: 'abracitos',
        name: 'Abracitos',
        tier: 'Fuerte' as const,
        description:
          'Tiene cientos de brazos y demasiadas ganas de no soltarte nunca.',
        accent: '#f97316',
        placeholderNote: 'Arte final: silueta Abracitos',
      },
      {
        id: 'el-guapo',
        name: 'El Guapo',
        tier: 'Titánico' as const,
        description: 'No existe ser más feo que este. Mirarlo ya cuenta como combate.',
        accent: '#e11d2e',
        placeholderNote: 'Arte final: silueta El Guapo',
      },
    ],
  },
  paintedWorld: {
    eyebrow: '08 · Un mundo pintado',
    title: 'Color entre las ruinas',
    description:
      'Más allá de la ceniza inicial, el mundo exterior se abre en cielos en remolino, soles desbordados y ciudades torcidas que contrastan con la silueta negra y carmesí de Ring.',
    pieces: [
      {
        id: 'soles-y-lunas',
        title: 'Soles y lunas gigantes',
        caption: 'Árboles de ramas retorcidas con espirales bajo astros en ebullición.',
        placeholderNote: 'Placeholder pictórico · Arte entorno 01',
      },
      {
        id: 'ciudades-torcidas',
        title: 'Ciudades torcidas',
        caption: 'Siluetas negras recortadas con ventanas amarillas y torres inclinadas.',
        placeholderNote: 'Placeholder pictórico · Arte entorno 02',
      },
      {
        id: 'cielos-en-remolino',
        title: 'Cielos en remolino',
        caption: 'Masas de agua ondulantes y pinceladas intensas de azul, naranja y oro.',
        placeholderNote: 'Placeholder pictórico · Arte entorno 03',
      },
    ],
  },
  future: {
    eyebrow: '09 · Futuro',
    title: 'Próximamente',
    description: 'Sistemas en exploración para expandir el viaje por el exterior.',
    statusLabel: 'En concepto',
    items: [
      {
        id: 'lan',
        title: 'Modo multijugador en LAN',
        description:
          'Explora y combate junto a otros supervivientes conectados en red local.',
      },
      {
        id: 'caballo',
        title: 'Montura para largas distancias',
        description:
          'Un caballo para recorrer el exterior entre cúpulas a mayor velocidad.',
      },
    ],
  },
  closing: {
    eyebrow: '10 · Lista de espera',
    quote: 'El planeta no tuvo salvación... pero tal vez la humanidad sí.',
    subtitle:
      'Únete para recibir noticias del desarrollo y ser de los primeros en entrar al ring.',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'tu@correo.com',
    submitLabel: 'Unirme a la lista',
    invalidEmailError: 'Ingresa un correo electrónico válido.',
    successTitle: 'Ya estás en la lista.',
    successMessage:
      'Guardamos tu lugar. Cuando el ring vuelva a abrirse, te avisaremos.',
    resetLabel: 'Registrar otro correo',
  },
  footer: {
    note: 'RING — Proyecto en desarrollo.',
    backToTop: 'Volver arriba',
    socials: [
      { label: 'X / Twitter', href: '#cierre' },
      { label: 'Discord', href: '#cierre' },
      { label: 'YouTube', href: '#cierre' },
    ],
  },
} as const;
