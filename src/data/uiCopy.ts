import type { LocalizedText } from '../types/portfolio'

export const uiCopy = {
  nav: {
    projects: { es: 'Proyectos', en: 'Projects' },
    services: { es: 'Servicios', en: 'Services' },
    about: { es: 'Sobre mí', en: 'About' },
    contact: { es: 'Contacto', en: 'Contact' },
    whatsappCta: { es: 'WhatsApp', en: 'WhatsApp' },
  },
  hero: {
    headline: {
      es: 'Procesos complejos en herramientas simples.',
      en: 'Turning complex workflows into simple daily tools.',
    },
    subheadline: {
      es: 'Aplicaciones a medida y productos propios que resuelven la operación diaria de comercios, fábricas y profesionales.',
      en: 'Custom applications and proprietary products powering the daily operations of retail stores, factories, and independent professionals.',
    },
    primaryCta: { es: 'Ver casos reales', en: 'See real cases' },
    secondaryCta: { es: 'Contactar por WhatsApp', en: 'Contact on WhatsApp' },
    whatsappGreeting: {
      es: 'Hola Alejandro, vi tu portfolio y me gustaría conversar sobre un proyecto.',
      en: 'Hi Alejandro, I saw your portfolio and would like to talk about a project.',
    },
    quickIndexLabel: {
      es: 'Proyectos en uso real',
      en: 'Live projects',
    },
  },
  projectsSection: {
    title: { es: 'Proyectos', en: 'Projects' },
    filters: {
      all: { es: 'Todos', en: 'All' },
      saas: { es: 'Productos por suscripción', en: 'Subscription products' },
      multiplatform: { es: 'Móvil + Escritorio / Web', en: 'Mobile + Desktop / Web' },
      android: { es: 'Móvil', en: 'Mobile' },
    },
    viewDetail: { es: 'Ver cómo funciona', en: 'See how it works' },
  },
  projectDetail: {
    backToProjects: { es: 'Volver a proyectos', en: 'Back to projects' },
    sector: { es: 'Rubro', en: 'Industry' },
    model: { es: 'Modalidad', en: 'Model' },
    status: { es: 'Estado', en: 'Status' },
    platforms: { es: 'Dónde se usa', en: 'Used on' },
    problemTitle: { es: 'El problema', en: 'The problem' },
    solutionTitle: { es: 'La solución', en: 'The solution' },
    featuresTitle: { es: 'Qué permite hacer en el día a día', en: 'What it enables day to day' },
    architectureTitle: { es: 'Ver ficha técnica general', en: 'View technical overview' },
    architectureHint: {
      es: 'Resumen de plataformas y herramientas utilizadas (para equipos técnicos)',
      en: 'High-level overview of platforms and tools used (for technical teams)',
    },
    ctaTitle: {
      es: '¿Querés ver una demo o necesitás algo parecido para tu negocio?',
      en: 'Want a live walkthrough or need something similar for your business?',
    },
    ctaText: {
      es: 'Se puede coordinar una demostración con datos de prueba o evaluar cómo adaptar el sistema a tu forma de trabajar.',
      en: 'Schedule a live walkthrough with sample data or explore how to adapt the system to your workflow.',
    },
    ctaWhatsApp: { es: 'Consultar por WhatsApp', en: 'Ask on WhatsApp' },
    ctaEmail: { es: 'Escribir por correo', en: 'Send an email' },
    prevProject: { es: 'Anterior', en: 'Previous' },
    nextProject: { es: 'Siguiente', en: 'Next' },
    notFoundTitle: { es: 'Proyecto no encontrado', en: 'Project not found' },
    notFoundCta: { es: 'Ir al inicio', en: 'Go home' },
    previewNote: {
      es: 'Vista ilustrativa con datos ficticios · Capturas y video en preparación',
      en: 'Illustrative preview with sample data · Captures & video coming soon',
    },
    mediaGalleryLabel: { es: 'Capturas y demostración', en: 'Captures & walkthrough' },
    openFullscreen: { es: 'Ver imagen completa', en: 'View full image' },
    closeFullscreen: { es: 'Cerrar', en: 'Close' },
    zoomIn: { es: 'Acercar', en: 'Zoom in' },
    zoomOut: { es: 'Alejar', en: 'Zoom out' },
    resetZoom: { es: 'Ajustar', en: 'Fit' },
  },
  servicesSection: {
    title: { es: 'Servicios', en: 'Services' },
    teamNote: {
      es: 'También disponible para colaboraciones o incorporaciones en equipos de desarrollo.',
      en: 'Also available for collaborations or joining development teams.',
    },
  },
  testimonialsSection: {
    eyebrow: { es: 'REFERENCIAS', en: 'TESTIMONIALS' },
    title: { es: 'Lo que dicen quienes lo usan', en: 'What users say' },
  },
  aboutSection: {
    title: { es: 'Sobre mí', en: 'About me' },
    paragraphs: [
      {
        es: 'Soy Alejandro Torres. Estudié Ingeniería Electrónica y hace más de tres años me dedico al desarrollo de software.',
        en: 'I am Alejandro Torres. I studied Electronic Engineering and have been developing software for over three years.',
      },
      {
        es: 'Arranqué especializándome en aplicaciones móviles y fui creciendo de forma autodidacta hacia soluciones completas en móvil, web y escritorio, sumando nuevas tecnologías e inteligencia artificial donde realmente aportan valor.',
        en: 'I started out specializing in mobile applications and expanded self-taught into complete mobile, web, and desktop solutions, integrating modern tools and AI where they add real value.',
      },
      {
        es: 'En cada entrega busco lo mismo: quitar la fricción de la rutina diaria y que veas en concreto el valor y el potencial de la herramienta que construimos.',
        en: 'With every delivery I aim for the same thing: remove friction from daily routines and make sure you clearly see the value and potential of what we build.',
      },
    ],
    factsTitle: { es: 'Resumen', en: 'Overview' },
    facts: [
      {
        label: { es: 'Base', en: 'Background' },
        value: { es: 'Ingeniería Electrónica · Aprendizaje continuo', en: 'Electronic Engineering · Continuous learning' },
      },
      {
        label: { es: 'Experiencia', en: 'Experience' },
        value: {
          es: '3+ años desarrollando sistemas en producción (móvil, web y escritorio)',
          en: '3+ years building production systems (mobile, web & desktop)',
        },
      },
      {
        label: { es: 'Disponibilidad', en: 'Focus' },
        value: {
          es: 'Proyectos a medida, suscripciones y evaluación de propuestas para equipos',
          en: 'Custom client work, subscriptions & open to team opportunities',
        },
      },
    ],
    skillsTitle: { es: 'Enfoque y habilidades', en: 'Approach & strengths' },
    skills: [
      {
        title: { es: 'Relevamiento y trato directo', en: 'Discovery & direct communication' },
        text: {
          es: 'Escuchar cada cliente y traducirlo a una solución concreta.',
          en: 'Understanding each client and turning it into a concrete solution.',
        },
      },
      {
        title: { es: 'Autonomía completa', en: 'End-to-end ownership' },
        text: {
          es: 'Capacidad de llevar un proyecto desde el diseño hasta la publicación y mantenimiento.',
          en: 'Taking a project from initial design to release and maintenance.',
        },
      },
      {
        title: { es: 'Aprendizaje continuo', en: 'Continuous learning' },
        text: {
          es: 'Criterio técnico para sumar herramientas que aporten valor.',
          en: 'Technical judgment to adopt new tools whenever they genuinely add value.',
        },
      },
    ],
    stackTitle: { es: 'Ver stack técnico y herramientas', en: 'View technical stack & tools' },
    cvDownloadEs: { es: 'Descargar CV (ES)', en: 'Download CV (ES)' },
    cvDownloadEn: { es: 'Descargar CV (EN)', en: 'Download CV (EN)' },
    cvOnRequest: { es: 'Solicitar CV actualizado', en: 'Request updated CV' },
    cvRequestSubject: {
      es: 'Solicitud de CV — Alejandro Torres',
      en: 'CV Request — Alejandro Torres',
    },
  },
  contactSection: {
    eyebrow: { es: 'CONTACTO', en: 'CONTACT' },
    title: { es: 'Consultas y demostraciones', en: 'Inquiries & walkthroughs' },
    subtitle: {
      es: 'Para coordinar una demo, consultar por un desarrollo para tu negocio o enviar una propuesta, el contacto es directo por WhatsApp, correo o mediante el formulario.',
      en: 'To schedule a walkthrough, discuss a custom build for your business, or send a proposal, reach out directly via WhatsApp, email, or the form below.',
    },
    whatsappLabel: { es: 'WhatsApp directo', en: 'Direct WhatsApp' },
    emailLabel: { es: 'Correo electrónico', en: 'Email' },
    copyEmail: { es: 'Copiar', en: 'Copy' },
    copied: { es: 'Copiado', en: 'Copied' },
    googleFormCta: { es: 'Completar formulario de consulta', en: 'Open inquiry form' },
    form: {
      name: { es: 'Tu nombre', en: 'Your name' },
      namePlaceholder: { es: 'Ej. Martín Gómez', en: 'e.g. Martin Gomez' },
      email: { es: 'Tu correo', en: 'Your email' },
      emailPlaceholder: { es: 'nombre@empresa.com', en: 'name@company.com' },
      topic: { es: 'Motivo de la consulta', en: 'Inquiry topic' },
      topics: [
        { es: 'Desarrollo a medida para tu negocio', en: 'Custom software for your business' },
        { es: 'Demostración de alguno de los sistemas', en: 'Walkthrough of an existing system' },
        { es: 'Propuesta laboral / incorporación a equipo', en: 'Job opportunity / team role' },
        { es: 'Otra consulta', en: 'Other inquiry' },
      ],
      message: { es: 'Detalle de tu consulta', en: 'Message' },
      messagePlaceholder: {
        es: 'Rubro, necesidad a resolver o detalles de la propuesta...',
        en: 'Industry, need to address, or proposal details...',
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
        es: 'No se pudo enviar. Podés usar el contacto directo por WhatsApp o correo.',
        en: 'Could not send. Feel free to use direct WhatsApp or email.',
      },
    },
  },
  footer: {
    rights: { es: 'Todos los derechos reservados.', en: 'All rights reserved.' },
    note: {
      es: 'Casos reales anonimizados para proteger datos de clientes.',
      en: 'Real-world cases anonymized to protect client data.',
    },
  },
} satisfies Record<string, unknown>

export type FilterKey = 'all' | 'saas' | 'multiplatform' | 'android'
export const filterOrder: FilterKey[] = ['all', 'saas', 'multiplatform', 'android']
export const getFilterLabel = (key: FilterKey): LocalizedText => uiCopy.projectsSection.filters[key]
