import type { LocalizedText } from '../types/portfolio'

/**
 * Configuración central del portfolio.
 * Sincronizada con los CVs (ES/EN), LinkedIn y GitHub de Alejandro Torres.
 */
export const siteConfig = {
  brand: {
    name: 'Alejandro Torres',
    monogram: 'AT',
    /** Ruta relativa en public/ (ej: 'logo.svg') si se agrega logo propio */
    logoPath: null as string | null,
    profilePhoto: 'media/profile/alejandro-torres.webp',
    role: {
      es: 'Desarrollador de Software · Mobile, Web & Desktop',
      en: 'Software Developer · Mobile, Web & Desktop',
    } satisfies LocalizedText,
    shortRole: {
      es: 'Mobile, Web & Desktop',
      en: 'Mobile, Web & Desktop',
    } satisfies LocalizedText,
    location: {
      es: 'Buenos Aires, Argentina',
      en: 'Buenos Aires, Argentina',
    } satisfies LocalizedText,
    availability: {
      es: 'Disponible para proyectos y oportunidades laborales',
      en: 'Available for projects and engineering roles',
    } satisfies LocalizedText,
  },

  contact: {
    email: 'torresalejandro7392@gmail.com',
    /** Número visible */
    phoneDisplay: '+54 9 11 5664-4226',
    /** Formato internacional sin + ni espacios para wa.me */
    whatsappNumber: '5491156644226',
    linkedinUrl: 'https://www.linkedin.com/in/aletorres-dev',
    linkedinHandle: 'linkedin.com/in/aletorres-dev',
    githubUrl: 'https://github.com/aletorres73',
    githubHandle: 'github.com/aletorres73',
    googleFormUrl: null as string | null,
    formspreeEndpoint: null as string | null,
  },

  cv: {
    es: 'cv/Alejandro_Torres_CV_ES.pdf',
    en: 'cv/Alejandro_Torres_CV_EN.pdf',
  },
}

/** Resuelve rutas de archivos en public/ respetando el base path de GitHub Pages */
export function publicAsset(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildMailtoUrl(subject: string, body?: string): string {
  const params = new URLSearchParams({ subject })
  if (body) params.set('body', body)
  return `mailto:${siteConfig.contact.email}?${params.toString()}`
}
