import type { Testimonial } from '../types/portfolio'

/**
 * Testimonios de clientes.
 * Mientras este array esté vacío, la sección se oculta automáticamente en el sitio.
 * En cuanto agregues al menos un objeto, la sección aparece sola.
 *
 * Ejemplo:
 * {
 *   id: 'podologia-1',
 *   quote: {
 *     es: 'Antes llevaba todo en cuadernos; ahora en dos minutos tengo turnos y cuentas al día.',
 *     en: 'I used to track everything in notebooks; now scheduling and balances take two minutes.',
 *   },
 *   author: 'Cliente — Gabinete de Podología',
 *   role: { es: 'Profesional independiente · Usuaria DocuMed', en: 'Independent practitioner · DocuMed user' },
 *   projectSlug: 'documed',
 * }
 */
export const testimonials: Testimonial[] = []
