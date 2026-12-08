import type { ServiceItem } from '../types/portfolio'

export const services: ServiceItem[] = [
  {
    index: '01',
    title: {
      es: 'Desarrollo a medida',
      en: 'Custom development',
    },
    description: {
      es: 'Aplicaciones móviles, web y de escritorio pensadas específicamente para la necesidad de tu negocio. En lugar de forzarte a usar un sistema genérico, la solución se diseña alrededor de tu forma de trabajar para que le saques todo el potencial.',
      en: 'Mobile, web, and desktop applications tailored specifically to your business needs. Instead of forcing you into generic software, the solution is designed around how you work so you get its full value.',
    },
    deliverables: [
      { es: 'Personalización real según tu operación y tus reglas', en: 'Built around your exact rules and workflow' },
      { es: 'Celular, computadora o navegador sincronizados', en: 'Synced across mobile, desktop, or browser' },
      { es: 'Acompañamiento para aprovechar todo el potencial del sistema', en: 'Hands-on rollout so you get the most out of the tool' },
    ],
  },
  {
    index: '02',
    title: {
      es: 'Sistemas por suscripción',
      en: 'Subscription systems',
    },
    description: {
      es: 'Aplicaciones ya probadas en uso real, pensadas para absorber el trabajo repetitivo y la fricción diaria. El objetivo es que te dediques a lo que sabés hacer y dejes las tareas de rutina en manos de la tecnología.',
      en: 'Production-tested applications built to take over repetitive work and daily friction. The goal is simple: focus on what you do best and leave routine tasks to technology.',
    },
    deliverables: [
      { es: 'Puesta en marcha rápida sin empezar desde cero', en: 'Fast onboarding without starting from scratch' },
      { es: 'Menos tareas repetitivas y menos carga manual', en: 'Less repetitive work and manual overhead' },
      { es: 'Mejoras continuas y soporte directo', en: 'Continuous improvements and direct support' },
    ],
  },
]
