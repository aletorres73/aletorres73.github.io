import type { ServiceItem } from '../types/portfolio'

export const services: ServiceItem[] = [
  {
    tag: { es: 'A medida', en: 'Custom software' },
    title: {
      es: 'Desarrollo de aplicaciones a medida',
      en: 'Custom application development',
    },
    description: {
      es: 'Diseño, desarrollo y despliegue de aplicaciones móviles, web y de escritorio adaptadas a la rutina diaria de cada comercio, fábrica o profesional.',
      en: 'Design, development, and deployment of mobile, web, and desktop applications tailored to the daily workflow of retail businesses, factories, and professionals.',
    },
    deliverables: [
      {
        es: 'Relevamiento del flujo operativo y reglas de negocio',
        en: 'Discovery of operational workflows and business rules',
      },
      {
        es: 'Aplicaciones sincronizadas entre Android, Web offline-first y Escritorio',
        en: 'Synced applications across Android, offline-first Web, and Desktop',
      },
      {
        es: 'Publicación, soporte directo y evolución continua',
        en: 'Deployment, direct support, and ongoing improvements',
      },
    ],
  },
  {
    tag: { es: 'Multiplataforma y nube', en: 'Cross-platform & cloud' },
    title: {
      es: 'Arquitectura multiplataforma e integraciones',
      en: 'Cross-platform architecture & integrations',
    },
    description: {
      es: 'Implementación con Kotlin, Kotlin Multiplatform, React/TypeScript, Tauri y Firebase Cloud Functions, integrando pagos, automatización documental y servicios externos.',
      en: 'Implementation with Kotlin, Kotlin Multiplatform, React/TypeScript, Tauri, and Firebase Cloud Functions—integrating payments, document automation, and external APIs.',
    },
    deliverables: [
      {
        es: 'Desarrollo en Kotlin, Jetpack Compose y Compose Multiplatform',
        en: 'Development in Kotlin, Jetpack Compose, and Compose Multiplatform',
      },
      {
        es: 'Backend serverless con Firebase Cloud Functions (Node.js/TypeScript)',
        en: 'Serverless backends with Firebase Cloud Functions (Node.js/TypeScript)',
      },
      {
        es: 'Integración con MercadoPago SDK, Google Gemini AI y WhatsApp',
        en: 'Integration with MercadoPago SDK, Google Gemini AI, and WhatsApp',
      },
    ],
  },
  {
    tag: { es: 'Equipos de desarrollo', en: 'Engineering teams' },
    title: {
      es: 'Incorporación a equipos de producto',
      en: 'Joining development teams',
    },
    description: {
      es: 'Disponibilidad para integrarse a equipos de ingeniería en roles Mobile (Kotlin/Android) o Full-Stack (React/TypeScript + Firebase), con experiencia llevando sistemas a producción.',
      en: 'Available to join engineering teams in Mobile (Kotlin/Android) or Full-Stack (React/TypeScript + Firebase) roles, with hands-on experience shipping systems to production.',
    },
    deliverables: [
      {
        es: 'Autonomía completa desde el análisis técnico hasta la puesta en marcha',
        en: 'End-to-end ownership from technical analysis through deployment',
      },
      {
        es: 'Base técnica en diagnóstico de sistemas, redes y arquitectura',
        en: 'Technical foundation in systems diagnostics, networking, and architecture',
      },
      {
        es: 'Trabajo en español e inglés técnico (B1+)',
        en: 'Collaboration in Spanish and technical English (B1+)',
      },
    ],
  },
]
