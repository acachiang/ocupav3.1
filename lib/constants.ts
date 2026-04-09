import type {
  NavLink,
  Pillar,
  Testimonial,
  TimelineItem,
  SupportTier,
  ThermometerOption,
  AllyPlaceholder,
} from '@/types'

export const NAV_LINKS: NavLink[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: '¿Qué es Ocupa?', href: '#que-es' },
  { label: 'Participa', href: '#participa' },
  { label: 'Ruta 2027', href: '#ruta-2027' },
  { label: 'Dona', href: '#dona' },
]

export const SITE_META = {
  brand: 'OCUPA',
  tagline: 'Mejores Ciudadanos, Mejores Gobiernos',
  subtitle:
    'El lugar donde nos unimos y organizamos para trabajar juntos por mejorar nuestra comunidad, regresando el poder de decisión a las personas.',
  ctaPrimary: 'Quiero participar',
  ctaSecondary: 'Conoce el plan',
  joinCta: 'ÚNETE AHORA',
}

export const COUNTER_DATA = {
  current: 47000,
  label: 'Somos una comunidad de',
  goal: 'Meta 2027: 2,500 ciudadanos organizados en células activas.',
}

export const PILLARS: Pillar[] = [
  {
    id: 1,
    category: 'Cívico',
    categoryType: 'civic',
    title: 'Capacitación',
    description:
      'Formamos ciudadanos expertos en procesos y derechos. Conocimiento que se convierte en poder real de participación.',
    icon: 'GraduationCap',
  },
  {
    id: 2,
    category: 'Político',
    categoryType: 'political',
    title: 'Exigencia',
    description:
      'Elevamos peticiones formales y damos seguimiento. Presencia institucional con método y documentación.',
    icon: 'FileText',
  },
  {
    id: 3,
    category: 'Político',
    categoryType: 'political',
    title: 'Manifestación',
    description:
      'Presencia en calle y redes. Visibilidad organizada con mensaje claro, coordinado y de alto impacto.',
    icon: 'Megaphone',
  },
  {
    id: 4,
    category: 'Social',
    categoryType: 'social',
    title: 'Voluntariado',
    description:
      'Acciones directas que mejoran la ciudad. Resultados tangibles que construyen comunidad y confianza.',
    icon: 'HandHeart',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      'Yo estaba cansado de solo quejarme. Aquí encontré una ruta concreta de participación y personas que realmente actúan.',
    author: 'Carlos M.',
    role: 'Coordinador de Célula',
  },
  {
    id: 2,
    quote:
      'Acciones pequeñas suman a una causa mayor. Lo que antes me parecía imposible, ahora lo veo como parte de un plan.',
    author: 'Daniela R.',
    role: 'Voluntaria Juvenil',
  },
]

export const INFO_SECTION = {
  title: 'Información para actuar con claridad',
  subtitle:
    'Conoce mejor los temas que importan, entiende el contexto y encuentra rutas concretas de participación.',
  cta: 'Ver materiales',
}

export const THERMOMETER_OPTIONS: ThermometerOption[] = [
  { id: 'seguridad', label: 'Seguridad', votes: 3840 },
  { id: 'infraestructura', label: 'Infraestructura', votes: 2210 },
  { id: 'corrupcion', label: 'Corrupción', votes: 5120 },
  { id: 'servicios', label: 'Servicios públicos', votes: 1930 },
]

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    year: '2025',
    title: 'Formación de Células',
    description:
      'Creación y consolidación de células ciudadanas en los 8 distritos de Mexicali. Base organizativa sólida.',
  },
  {
    year: '2026',
    title: 'Capacitación y Vigilancia',
    description:
      'Programa intensivo de formación cívica. Observadores electorales capacitados y redes de verificación activas.',
  },
  {
    year: '2027',
    title: 'Blindaje Total de Casillas',
    description:
      'Cobertura completa en casillas electorales. Ciudadanos organizados y preparados para defender el voto.',
  },
]

export const SUPPORT_TIERS: SupportTier[] = [
  {
    id: 'tiempo',
    title: 'Tiempo',
    description:
      'Participa como voluntario en actividades, brigadas y organización de células ciudadanas.',
    cta: 'Aportar tiempo',
    href: '#participa',
  },
  {
    id: 'talento',
    title: 'Talento',
    description:
      'Aporta conocimientos profesionales, ideas y experiencia en diseño, legal, comunicación o tecnología.',
    cta: 'Compartir talento',
    href: '#participa',
  },
  {
    id: 'tesoro',
    title: 'Tesoro',
    description:
      'Apoya económicamente para fortalecer la operación, el alcance y la capacitación ciudadana.',
    cta: 'Donar ahora',
    href: '#dona',
  },
]

export const ALLIES: AllyPlaceholder[] = [
  { id: 1, name: 'Organización 1' },
  { id: 2, name: 'Organización 2' },
  { id: 3, name: 'Organización 3' },
  { id: 4, name: 'Organización 4' },
  { id: 5, name: 'Organización 5' },
  { id: 6, name: 'Organización 6' },
]

export const FOOTER_LINKS: Record<string, NavLink[]> = {
  Organización: [
    { label: '¿Qué es Ocupa?', href: '#que-es' },
    { label: 'Ruta 2027', href: '#ruta-2027' },
    { label: 'Nuestros pilares', href: '#pilares' },
  ],
  Participación: [
    { label: 'Únete ahora', href: '#participa' },
    { label: 'Voluntariado', href: '#participa' },
    { label: 'Donar', href: '#dona' },
  ],
  Legal: [
    { label: 'Aviso de Privacidad', href: '#privacidad' },
    { label: 'Términos y Condiciones', href: '#terminos' },
    { label: 'Transparencia', href: '#transparencia' },
  ],
  Contacto: [
    { label: 'contacto@ocupa.mx', href: 'mailto:contacto@ocupa.mx' },
    { label: 'Mexicali, B.C.', href: '#' },
  ],
}

export const SOCIAL_LINKS = [
  { platform: 'Instagram', href: '#', handle: '@ocupa.mx' },
  { platform: 'Facebook', href: '#', handle: 'OCUPA México' },
  { platform: 'X (Twitter)', href: '#', handle: '@ocupa_mx' },
  { platform: 'TikTok', href: '#', handle: '@ocupa.mx' },
]
