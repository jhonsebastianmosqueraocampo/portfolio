// status: 'done' | 'in-progress'
export const projects = [
  {
    id: 'mimis',
    title: 'Mimis',
    subtitle: 'Visualización de contenido futbolístico',
    status: 'done',
    stack: ['React Native', 'Node.js', 'Express', 'MongoDB'],
    description:
      'App móvil para la visualización de contenido futbolístico, diseñada y desarrollada por mí de extremo a extremo: interfaz de usuario, consumo de datos/API y experiencia de navegación. Definí la arquitectura y el flujo completo de la aplicación, además de las pruebas manuales de las funcionalidades clave como parte de cada entrega.',
    highlights: ['App móvil completa', 'Arquitectura y flujo propios', 'Consumo de API', 'Contenido futbolístico'],
    note: 'Próximamente en Play Store',
    links: { repo: 'https://github.com/jhonsebastianmosqueraocampo', demo: null },
  },
  {
    id: 'gestion-procesos',
    title: 'Gestión de Procesos Institucionales',
    subtitle: 'Plataforma web propia',
    status: 'done',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    description:
      'Plataforma web para la gestión de procesos institucionales, cubriendo el modelado de datos, la lógica de negocio y la interfaz de usuario. Implementé los flujos de administración y seguimiento de procesos, validando cada entrega mediante pruebas manuales y automatizadas.',
    highlights: ['Modelado de datos', 'Flujos de administración', 'Seguimiento de procesos'],
    links: { repo: 'https://github.com/jhonsebastianmosqueraocampo', demo: 'https://proceedings-eight.vercel.app/' },
  },
  {
    id: 'catalogo-carros',
    title: 'Catálogo de Carros',
    subtitle: 'Catálogo con carrito de compras y tests E2E',
    status: 'done',
    stack: ['React', 'Material UI', 'React Router', 'Cypress'],
    description:
      'Catálogo de vehículos con filtros por marca, precio y tipo, fichas técnicas detalladas, galería de imágenes por modelo y carrito de compras con checkout simulado. Cubierto con una suite de 19 pruebas E2E en Cypress (catálogo, filtros, detalle y flujo completo de carrito/checkout).',
    highlights: ['Filtros avanzados', 'Fichas técnicas', 'Carrito de compras', '19 tests E2E con Cypress'],
    links: { repo: 'https://github.com/jhonsebastianmosqueraocampo/catalogo-carros', demo: 'https://catalogo-carros-indol.vercel.app/' },
  },
  {
    id: 'jira-clone',
    title: 'Clon de Jira',
    subtitle: 'Tablero ágil con backlog',
    status: 'done',
    stack: ['React', 'Material UI', 'dnd-kit', 'React Router'],
    description:
      'Herramienta de gestión ágil con tablero Kanban (drag & drop), backlog de historias, sprints y detalle de tareas con estados y prioridades. Persiste el estado en localStorage.',
    highlights: ['Tablero Kanban', 'Backlog', 'Sprints'],
    links: { repo: 'https://github.com/jhonsebastianmosqueraocampo/jira-clone', demo: 'https://jira-clone-psi-weld.vercel.app/' },
  },
  {
    id: 'geolocalizacion',
    title: 'Geolocalización',
    subtitle: 'Ubicación en tiempo real sobre mapa',
    status: 'done',
    stack: ['React', 'Material UI', 'Leaflet', 'Geolocation API'],
    description:
      'App que solicita la ubicación del navegador, la muestra en un mapa interactivo (Leaflet/OpenStreetMap) y resuelve la dirección legible mediante geocodificación inversa. Incluye seguimiento en tiempo real y manejo de permisos denegados.',
    highlights: ['Geolocation API', 'Mapa interactivo', 'Geocodificación inversa'],
    links: { repo: 'https://github.com/jhonsebastianmosqueraocampo/geolocalizacion', demo: 'https://geolocalizacion-sooty.vercel.app/' },
  },
  {
    id: 'disney-clone',
    title: 'Disney+ Clone',
    subtitle: 'App de streaming con catálogo y filtros',
    status: 'done',
    stack: ['React', 'Material UI'],
    description:
      'Clon de una app de streaming con hero destacado, carruseles por franquicia, un catálogo de más de 35 títulos con filtros por nombre, tipo y género, modal de detalle y "Mi Lista" persistida en localStorage.',
    highlights: ['Carruseles por categoría', 'Filtros combinados', 'Mi Lista', 'Catálogo extenso'],
    links: { repo: 'https://github.com/jhonsebastianmosqueraocampo/disney-clone', demo: 'https://disney-clone-gold.vercel.app/' },
  },
]
