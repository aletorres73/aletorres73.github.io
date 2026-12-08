import type { LocalizedText } from '../types/portfolio'

/**
 * Configuración central del portfolio.
 * Para agregar logo, CV, LinkedIn, GitHub o un formulario externo, editá solo este archivo.
 */
export const siteConfig = {
  brand: {
    name: 'Alejandro Torres',
    monogram: 'AT',
    /** Ruta relativa en public/ (ej: 'logo.svg') cuando tengas logo propio */
    logoPath: null as string | null,
    role: {
      es: 'Software Developer',
      en: 'Software Developer',
    } satisfies LocalizedText,
    location: {
      es: 'Buenos Aires, Argentina',
      en: 'Buenos Aires, Argentina',
    } satisfies LocalizedText,
    availability: {
      es: 'Disponible para nuevos proyectos y oportunidades',
      en: 'Available for new projects & opportunities',
    } satisfies LocalizedText,
  },

  contact: {
    email: 'torresalejandro7392@gmail.com',
    /** Número visible */
    phoneDisplay: '011 5664-4226',
    /** Formato internacional sin + ni espacios para wa.me */
    whatsappNumber: '5491156644226',
    /** Opcional: agregá tu URL de LinkedIn cuando quieras mostrarla */
    linkedinUrl: null as string | null,
    /** Opcional: agregá tu URL de GitHub cuando quieras mostrarla */
    githubUrl: null as string | null,
    /**
     * Opcional: si creás un Google Form para recibir consultas, pegá el link acá
     * y aparecerá un botón dedicado en la sección Contacto.
     */
    googleFormUrl: null as string | null,
    /**
     * Opcional: endpoint de Formspree (ej: 'https://formspree.io/f/xxxxxxxx').
     * Si es null, el formulario arma el mensaje para enviar directo por WhatsApp o Email.
     */
    formspreeEndpoint: null as string | null,
  },

  /**
   * Cuando tengas tus CV en PDF, guardalos en public/cv/ y poné las rutas acá:
   * es: 'cv/Alejandro-Torres-CV-ES.pdf'
   * en: 'cv/Alejandro-Torres-CV-EN.pdf'
   */
  cv: {
    es: null as string | null,
    en: null as string | null,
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
