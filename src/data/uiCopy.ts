import type { ExperienceItem, LocalizedText, StackCategory } from '../types/portfolio'

export const experienceTimeline: ExperienceItem[] = [
  {
    period: { es: 'Jun 2023 – Actualidad', en: 'Jun 2023 – Present' },
    role: {
      es: 'Desarrollador de Software Independiente',
      en: 'Independent Software Developer',
    },
    company: 'Remoto · Proyectos a medida y productos SaaS',
    type: 'software',
    summary: {
      es: 'Diseño, desarrollo end-to-end y mantenimiento de 6 sistemas activos en producción (MDC, FeliApp POS, FeliApp, DocuMed, Wholesale Stock & Order Suite y NanApp).',
      en: 'End-to-end design, development, and maintenance of 6 live production systems (MDC, FeliApp POS, FeliApp, DocuMed, Wholesale Stock & Order Suite, and NanApp).',
    },
    highlights: [
      {
        es: 'Android (Kotlin, Compose, KMP), web offline-first (React/TypeScript) y escritorio (Tauri / Compose Multiplatform)',
        en: 'Android (Kotlin, Compose, KMP), offline-first web (React/TypeScript), and desktop (Tauri / Compose Multiplatform)',
      },
      {
        es: 'Backend serverless con Firebase Cloud Functions (Node.js/TypeScript), MercadoPago SDK y Google Gemini AI',
        en: 'Serverless Firebase Cloud Functions (Node.js/TypeScript), MercadoPago SDK, and Google Gemini AI',
      },
    ],
  },
  {
    period: { es: 'Jul 2023 – Ene 2024', en: 'Jul 2023 – Jan 2024' },
    role: {
      es: 'Técnico de Servicio Especializado',
      en: 'Specialized Technical Service Engineer',
    },
    company: 'Med SRL',
    type: 'engineering',
    summary: {
      es: 'Verificación, diagnóstico, calibración y reparación de equipamiento médico oftalmológico de alta complejidad.',
      en: 'Verification, diagnostics, calibration, and repair of high-complexity ophthalmic medical equipment.',
    },
    highlights: [
      {
        es: 'Soporte remoto sobre equipos y PCs (TeamViewer), documentación técnica y manuales de usuario',
        en: 'Remote device and workstation troubleshooting (TeamViewer), technical documentation, and user manuals',
      },
      {
        es: 'Comunicación técnica escrita en inglés con soporte en EE. UU.',
        en: 'Written technical communication in English with US-based manufacturer support',
      },
    ],
  },
  {
    period: { es: 'Nov 2017 – Jul 2023', en: 'Nov 2017 – Jul 2023' },
    role: {
      es: 'Coordinador Técnico de Laboratorio',
      en: 'Laboratory Technical Coordinator',
    },
    company: 'Alcatel-Lucent Enterprise',
    type: 'engineering',
    summary: {
      es: 'Diagnóstico de fallas, reparación y prueba de switches de red, telefonía IP/digital/analógica, rectificadores de corriente y bancos de baterías/UPS.',
      en: 'Fault diagnostics, repair, and testing of network switches, IP/digital/analog telephony equipment, power rectifiers, and UPS battery banks.',
    },
    highlights: [
      {
        es: 'Verificación de configuración de switches vía consola SSH',
        en: 'Switch configuration verification via SSH console',
      },
      {
        es: 'Gestión integral de inventario y abastecimiento técnico del laboratorio',
        en: 'End-to-end management of laboratory inventory and technical stock',
      },
    ],
  },
  {
    period: { es: 'Ago 2014 – Abr 2015', en: 'Aug 2014 – Apr 2015' },
    role: {
      es: 'Soporte Técnico de Campo (Runner)',
      en: 'Field Support Technician (Runner)',
    },
    company: 'Lexmark (Cliente: Cencosud)',
    type: 'engineering',
    summary: {
      es: 'Resolución de incidentes a nivel nacional mediante sistema de tickets, administración de impresoras en red por IP y coordinación logística.',
      en: 'Nationwide incident resolution via enterprise ticketing system, IP-based network printer administration, and logistics coordination.',
    },
    highlights: [],
  },
  {
    period: { es: 'En curso · ~60% (25 materias)', en: 'In progress · ~60% (25 courses)' },
    role: {
      es: 'Ingeniería Electrónica',
      en: 'B.S. in Electronic Engineering',
    },
    company: 'Universidad Tecnológica Nacional (UTN – FRBA)',
    type: 'education',
    summary: {
      es: 'Formación sólida en programación (C, C++), arquitectura de sistemas, redes y electrónica digital y analógica.',
      en: 'Strong academic foundation in programming (C, C++), computer architecture, networking, and digital/analog electronics.',
    },
    highlights: [],
  },
]

export const stackCategories: StackCategory[] = [
  {
    label: { es: 'Mobile y Multiplataforma', en: 'Mobile & Cross-Platform' },
    items: [
      'Kotlin',
      'Jetpack Compose',
      'Kotlin Multiplatform (KMP)',
      'Compose Multiplatform',
      'Android SDK',
      'Coroutines',
      'Koin',
      'Hilt',
      'Ktor',
      'WorkManager',
    ],
  },
  {
    label: { es: 'Web y Escritorio', en: 'Web & Desktop' },
    items: [
      'TypeScript',
      'React',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'Tauri (Desktop)',
      'Offline-First Web Apps',
    ],
  },
  {
    label: { es: 'Backend, Cloud y APIs', en: 'Backend, Cloud & APIs' },
    items: [
      'Firebase Firestore',
      'Cloud Functions (Node.js / TS)',
      'Firebase Auth & Storage',
      'Crashlytics & App Check',
      'REST APIs',
      'MercadoPago SDK',
      'Google Gemini AI SDK',
    ],
  },
  {
    label: { es: 'Testing, Herramientas y Otros', en: 'Testing, Tools & Other' },
    items: [
      'Git & GitHub Actions',
      'JUnit',
      'MockK',
      'Vitest',
      'Linux & SSH',
      'Python (scripting)',
      'C / C++',
    ],
  },
]

export const uiCopy = {
  nav: {
    home: { es: 'Inicio', en: 'Home' },
    about: { es: 'Sobre mí', en: 'About' },
    projects: { es: 'Proyectos', en: 'Projects' },
    services: { es: 'Servicios', en: 'Services' },
    contact: { es: 'Contacto', en: 'Contact' },
    whatsappCta: { es: 'WhatsApp', en: 'WhatsApp' },
    prevView: { es: 'Anterior', en: 'Previous' },
    nextView: { es: 'Siguiente', en: 'Next' },
    viewNavigation: { es: 'Navegación entre vistas', en: 'View navigation' },
  },
  hero: {
    headline: {
      es: 'Aplicaciones pensadas para vos y tu trabajo.',
      en: 'Applications built for you and your work.',
    },
    subheadline: {
      es: 'Soy Alejandro Torres, desarrollador de software (Kotlin, React/TypeScript y Firebase). Hoy mantengo 5 sistemas propios y a medida funcionando todos los días en comercios, fábricas y consultorios.',
      en: 'I am Alejandro Torres, a software developer (Kotlin, React/TypeScript, Firebase). I currently maintain 5 custom and proprietary systems running daily across retail stores, factories, and independent practices.',
    },
    primaryCta: { es: 'Ver proyectos', en: 'View projects' },
    secondaryCta: { es: 'Contactar', en: 'Contact' },
    cvCta: { es: 'Descargar CV', en: 'Download CV' },
    whatsappGreeting: {
      es: 'Hola Alejandro, vi tu portfolio y me gustaría hacer una consulta.',
      en: 'Hi Alejandro, I saw your portfolio and would like to get in touch.',
    },
    benchHeader: {
      es: 'Proyectos en producción',
      en: 'Production projects',
    },
    benchBadge: {
      es: '5 en operación',
      en: '5 active',
    },
    benchOpenCase: {
      es: 'Ver detalle',
      en: 'View details',
    },
    audienceCards: {
      teams: {
        badge: { es: 'Equipos de ingeniería', en: 'Engineering teams' },
        title: {
          es: 'Perfil Mobile y Full-Stack listo para sumar',
          en: 'Mobile & Full-Stack engineer ready to contribute',
        },
        description: {
          es: 'Experiencia comprobada en Kotlin/KMP, React/TypeScript y Firebase, respaldada por Ingeniería Electrónica (UTN) y +7 años en redes y laboratorio.',
          en: 'Hands-on experience in Kotlin/KMP, React/TypeScript, and Firebase, backed by Electronic Engineering (UTN) and 7+ years in networks and hardware labs.',
        },
      },
      clients: {
        badge: { es: 'Empresas y proyectos a medida', en: 'Businesses & custom builds' },
        title: {
          es: 'Sistemas diseñados alrededor de la operación diaria',
          en: 'Software built around daily business workflows',
        },
        description: {
          es: 'Apps móviles, web y de escritorio para ordenar ventas, stock, turnos, comisiones y cobros sin depender de planillas manuales.',
          en: 'Mobile, web, and desktop apps to streamline sales, inventory, scheduling, commissions, and billing without manual spreadsheets.',
        },
        casesCta: { es: 'Ver los 5 sistemas', en: 'Explore 5 systems' },
        demoCta: { es: 'Coordinar demo', en: 'Book walkthrough' },
      },
    },
  },
  aboutSection: {
    title: { es: 'Sobre mí', en: 'About' },
    lead: {
      es: 'Soy Alejandro Torres. Construyo software para mobile, web y escritorio, buscando que cada idea termine resolviendo algo real.',
      en: 'I am Alejandro Torres. I build software for mobile, web, and desktop, focused on turning ideas into something that solves a real problem.',
    },
    paragraphs: [
      {
        es: 'Vengo del hardware y el bajo nivel. Durante años me tocó entender por qué fallaban las cosas y mantenerlas en marcha. Con el tiempo entendí que no me alcanzaba con reparar lo que ya existía: necesitaba cruzar la línea, sentarme a pensar un problema desde cero y darle forma a algo que antes no estaba. Razonar, tomar decisiones con criterio y construir ideas que realmente le resuelvan algo a una persona o a un negocio.',
        en: "I come from hardware and low-level work. For years, my job was figuring out why things failed and keeping them running. Over time I realized fixing what already existed wasn't enough: I needed to cross the line, think through a problem from scratch, and shape something that wasn't there before. Reasoning, making thoughtful calls, and building ideas that genuinely help a person or a business.",
      },
      {
        es: 'Más de siete años en telecomunicaciones, equipamiento médico y coordinación de laboratorio me dejaron el orden, la constancia y la calma para sostener lo que importa. Pero lo que más me llena no es terminar el código ni tachar una tarea: es ver que eso que construimos funciona de verdad, y que alguien elige abrirlo todos los días porque le hace el trabajo un poco más fácil.',
        en: "Over seven years in telecommunications, medical equipment, and lab coordination gave me the order, consistency, and calm to keep what matters running. Still, what fulfills me most isn't finishing the code or checking off a task—it's seeing that what we built actually works, and that someone chooses to open it every day because it makes their work a little easier.",
      },
    ],
    traits: [
      {
        title: { es: 'Desarrollo de punta a punta', en: 'End-to-end delivery' },
        text: {
          es: 'Diseño, desarrollo, publicación y mantenimiento continuo en producción.',
          en: 'Design, development, deployment, and ongoing maintenance in production.',
        },
      },
      {
        title: { es: 'Enfoque práctico', en: 'Practical focus' },
        text: {
          es: 'Soluciones adaptadas a la rutina diaria de cada operación, priorizando claridad y estabilidad.',
          en: 'Solutions adapted to daily operational routines, prioritizing clarity and stability.',
        },
      },
      {
        title: { es: 'Stack multiplataforma', en: 'Cross-platform stack' },
        text: {
          es: 'Trabajo integrado entre Android (Kotlin/KMP), Web y Escritorio (React/TypeScript, Tauri) y backend en Firebase.',
          en: 'Integrated work across Android (Kotlin/KMP), Web & Desktop (React/TypeScript, Tauri), and Firebase backends.',
        },
      },
    ],
    timelineTitle: { es: 'Experiencia y formación', en: 'Experience & education' },
    stackTitle: { es: 'Stack técnico', en: 'Technical stack' },
    languagesLabel: { es: 'Idiomas', en: 'Languages' },
    languagesValue: {
      es: 'Español (Nativo) · Inglés: Intermedio (B1+) — Lectura técnica y comunicación escrita fluida; conversación intermedia',
      en: 'Spanish (Native) · English: Intermediate (B1+) — Strong technical reading & written communication; conversational',
    },
    cvDownloadEs: { es: 'Descargar CV (ES)', en: 'Download CV (ES)' },
    cvDownloadEn: { es: 'Descargar CV (EN)', en: 'Download CV (EN)' },
  },
  projectsSection: {
    title: { es: 'Proyectos', en: 'Projects' },
    subtitle: {
      es: 'Cinco sistemas funcionando todos los días en comercios, fábricas, vendedores y profesionales independientes.',
      en: 'Five systems running every day across retail stores, factories, sales reps, and independent professionals.',
    },
    filters: {
      all: { es: 'Todos', en: 'All' },
      multiplatform: { es: 'Móvil + Web / Escritorio', en: 'Mobile + Web / Desktop' },
      saas: { es: 'Suscripción / SaaS', en: 'Subscription / SaaS' },
      android: { es: 'Android / Kotlin', en: 'Android / Kotlin' },
    },
    viewDetail: { es: 'Ver detalle', en: 'View details' },
  },
  projectDetail: {
    backToProjects: { es: 'Volver a proyectos', en: 'Back to projects' },
    sector: { es: 'Rubro', en: 'Industry' },
    model: { es: 'Modalidad', en: 'Model' },
    status: { es: 'Estado', en: 'Status' },
    platforms: { es: 'Plataformas', en: 'Platforms' },
    problemTitle: { es: 'El problema', en: 'The problem' },
    solutionTitle: { es: 'La solución', en: 'The solution' },
    featuresTitle: { es: 'Funcionalidades principales', en: 'Key features' },
    architectureTitle: { es: 'Arquitectura y tecnologías', en: 'Architecture & technologies' },
    architectureHint: {
      es: 'Desglose técnico por capas: aplicaciones, nube e integraciones.',
      en: 'Technical breakdown by layer: applications, cloud, and integrations.',
    },
    ctaTitle: {
      es: 'Consultas y demostraciones',
      en: 'Inquiries & walkthroughs',
    },
    ctaText: {
      es: 'Se puede coordinar una demostración con datos de prueba o evaluar la adaptación del sistema a otra operación.',
      en: 'A live walkthrough with sample data or adapting the system to another workflow can be scheduled directly.',
    },
    ctaWhatsApp: { es: 'Consultar por WhatsApp', en: 'Contact on WhatsApp' },
    ctaEmail: { es: 'Enviar correo', en: 'Send email' },
    prevProject: { es: 'Anterior', en: 'Previous' },
    nextProject: { es: 'Siguiente', en: 'Next' },
    notFoundTitle: { es: 'Proyecto no encontrado', en: 'Project not found' },
    notFoundCta: { es: 'Volver al inicio', en: 'Back home' },
    previewNote: {
      es: 'Vista ilustrativa con datos de muestra · Capturas en preparación',
      en: 'Illustrative preview with sample data · Screenshots in progress',
    },
    mediaGalleryLabel: { es: 'Capturas y vista interactiva', en: 'Captures & interactive preview' },
    openFullscreen: { es: 'Pantalla completa', en: 'Fullscreen' },
    closeFullscreen: { es: 'Cerrar', en: 'Close' },
    zoomIn: { es: 'Acercar', en: 'Zoom in' },
    zoomOut: { es: 'Alejar', en: 'Zoom out' },
    resetZoom: { es: 'Ajustar', en: 'Fit' },
  },
  servicesSection: {
    title: { es: 'Servicios', en: 'Services' },
    subtitle: {
      es: 'Desarrollo a medida, arquitectura multiplataforma y disponibilidad para integrarse a equipos de ingeniería.',
      en: 'Custom software development, cross-platform architecture, and availability to join engineering teams.',
    },
  },
  testimonialsSection: {
    title: { es: 'Referencias', en: 'Testimonials' },
  },
  contactSection: {
    title: { es: 'Contacto', en: 'Contact' },
    subtitle: {
      es: 'Para consultas por desarrollo a medida, demostraciones de sistemas o propuestas laborales, el contacto es directo por WhatsApp, correo electrónico o mediante el formulario.',
      en: 'For custom development inquiries, system walkthroughs, or engineering role proposals, contact is available directly via WhatsApp, email, or the form below.',
    },
    whatsappLabel: { es: 'WhatsApp', en: 'WhatsApp' },
    emailLabel: { es: 'Correo electrónico', en: 'Email' },
    copyEmail: { es: 'Copiar', en: 'Copy' },
    copied: { es: 'Copiado', en: 'Copied' },
    cvBlockTitle: { es: 'Currículum en PDF', en: 'PDF Resume' },
    form: {
      name: { es: 'Nombre', en: 'Name' },
      namePlaceholder: { es: 'Ej. Martín Gómez', en: 'e.g. Martin Gomez' },
      email: { es: 'Correo electrónico', en: 'Email' },
      emailPlaceholder: { es: 'nombre@empresa.com', en: 'name@company.com' },
      topic: { es: 'Motivo', en: 'Topic' },
      topics: [
        { es: 'Propuesta laboral / Equipo de desarrollo', en: 'Job opportunity / Engineering team' },
        { es: 'Desarrollo a medida', en: 'Custom software development' },
        { es: 'Demostración de un sistema', en: 'System walkthrough' },
        { es: 'Otra consulta', en: 'Other inquiry' },
      ],
      message: { es: 'Mensaje', en: 'Message' },
      messagePlaceholder: {
        es: 'Detalle de la consulta, propuesta o requerimiento...',
        en: 'Details of the inquiry, proposal, or requirement...',
      },
      sendWhatsApp: { es: 'Enviar por WhatsApp', en: 'Send via WhatsApp' },
      sendEmail: { es: 'Enviar por correo', en: 'Send via email' },
      submitDirect: { es: 'Enviar consulta', en: 'Send message' },
      sending: { es: 'Enviando...', en: 'Sending...' },
      sentSuccess: {
        es: 'Consulta enviada correctamente. Respuesta a la brevedad.',
        en: 'Message sent successfully. Expect a reply shortly.',
      },
      sentError: {
        es: 'No se pudo enviar el mensaje. Se puede utilizar el contacto directo por WhatsApp o correo.',
        en: 'Could not send the message. Direct WhatsApp or email contact is available.',
      },
    },
  },
  footer: {
    rights: { es: 'Todos los derechos reservados.', en: 'All rights reserved.' },
    note: {
      es: 'Sistemas en producción · Datos sensibles anonimizados.',
      en: 'Production systems · Sensitive client data anonymized.',
    },
  },
} satisfies Record<string, unknown>

export type FilterKey = 'all' | 'multiplatform' | 'saas' | 'android'
export const filterOrder: FilterKey[] = ['all', 'multiplatform', 'saas', 'android']
export const getFilterLabel = (key: FilterKey): LocalizedText => uiCopy.projectsSection.filters[key]
