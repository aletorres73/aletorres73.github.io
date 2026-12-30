import type { MediaItem } from '../types/portfolio'

/**
 * ARCHIVO ÚNICO DE MULTIMEDIA (desacoplado de los componentes y textos).
 *
 * Cómo sumar capturas o videos:
 * 1. Guardá tus archivos dentro de public/media/<slug>/
 *    (ej: public/media/documed/agenda.png o public/media/documed/demo.mp4)
 * 2. Agregá entradas en el slug correspondiente abajo.
 *
 * Mientras un proyecto tenga el array vacío `[]`, el portfolio muestra
 * automáticamente una vista previa interactiva diseñada a medida para ese sistema.
 * En cuanto agregues 1 o más ítems acá, se activa la galería multimedia real + lightbox.
 *
 * Ejemplo de ítem imagen:
 * {
 *   type: 'image',
 *   src: 'media/documed/01-agenda.png',
 *   alt: { es: 'Agenda semanal de turnos', en: 'Weekly appointment schedule' },
 *   caption: { es: 'Agenda con recordatorio directo por WhatsApp', en: 'Schedule with one-tap WhatsApp reminder' },
 *   device: 'phone', // 'phone' | 'desktop' | 'browser' | 'plain'
 * }
 *
 * Ejemplo de ítem video local (mp4/webm):
 * {
 *   type: 'video',
 *   src: 'media/documed/demo.mp4',
 *   poster: 'media/documed/01-agenda.png',
 *   caption: { es: 'Recorrido de 45 segundos por la app', en: '45-second app walkthrough' },
 *   device: 'phone',
 * }
 *
 * Ejemplo de video externo (YouTube / Loom):
 * {
 *   type: 'embed',
 *   url: 'https://www.youtube.com/embed/VIDEO_ID',
 *   title: { es: 'Demo en video', en: 'Video walkthrough' },
 *   device: 'desktop',
 * }
 */
export const projectMedia: Record<string, MediaItem[]> = {
  'wholesale-suite': [],
  documed: [
     {
      type: 'image',
      src: 'media/documed/inicio.png',
      alt: {
        es: 'Inicio de sesión en la aplicación DocuMed',
        en: 'DocuMed app login screen',
      },
      caption: {
        es: 'Pantalla de login para usuarios.',
        en: 'Login screen for users.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/documed/inicio-2.png',
      alt: {
        es: 'Pantalla de inicio con resumen de turnos y recordatorios',
        en: 'Home screen with weekly schedule and reminders',
      },
      caption: {
        es: 'Pantalla de inicio con resumen de turnos y recordatorios.',
        en: 'Home screen with weekly schedule and reminders',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/documed/turnos.png',
      alt: {
        es: 'Agenda semanal de turnos con recordatorio por WhatsApp',
        en: 'Weekly appointment schedule with one-tap WhatsApp reminder',
      },
      caption: {
        es: 'Agenda con recordatorio directo por WhatsApp.',
        en: 'Schedule with one-tap WhatsApp reminder.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/documed/crear-paciente.png',
      alt: {
        es: 'Formulario para crear un nuevo paciente',
        en: 'Form for creating a new patient',
      },
      caption: {
        es: 'Registro de nuevo paciente con datos básicos y contacto.',
        en: 'New patient registration with basic information and contact details.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/documed/entradas.png',
      alt: {
        es: 'Pantalla de entradas de pacientes',
        en: 'Patient entry and exit screen',
      },
      caption: {
        es: 'Registro de historial de paciente.',
        en: 'Patient history log.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/documed/detalle-cliente.png',
      alt: {
        es: 'Detalle del paciente con historial de atención',
        en: 'Patient details with medical history',
      },
      caption: {
        es: 'Información detallada del paciente incluyendo su historial médico y citas.',
        en: 'Detailed patient information including medical history and appointments.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/documed/caja.png',
      alt: {
        es: 'Pantalla de caja con resumen de cuenta de paciente.',
        en: 'Cash register screen with patient account summary.',
      },
      caption: {
        es: 'Resumen de ventas con detalles de transacciones del paciente.',
        en: 'Sales summary with patient transaction details.',
      },
      device: 'phone',
    }
  ],
  'retail-pos': [
    {
      type: 'image',
      src: 'media/retail-pos/web/caja-web.png',
      alt: {
        es: 'Terminal de venta web con lector de códigos y atajos rápidos',
        en: 'Web POS checkout terminal with barcode scanner and keyboard shortcuts',
      },
      caption: {
        es: 'Mostrador web con lector de códigos, multiplicador rápido y asignación de cliente de cuenta corriente.',
        en: 'Fast web checkout with barcode scanning, quick quantity multiplier, and customer credit assignment.',
      },
      device: 'browser',
    },
    {
      type: 'image',
      src: 'media/retail-pos/web/stock.png',
      alt: {
        es: 'Control de inventario con filtros de rotación y alertas de reposición',
        en: 'Inventory control with turnover filters and restock alerts',
      },
      caption: {
        es: 'Control de stock con clasificación por rotación, márgenes, vencimientos y alertas de reposición.',
        en: 'Inventory tracking with turnover tiers, profit margins, expiry alerts, and restock guidance.',
      },
      device: 'browser',
    },
    {
      type: 'image',
      src: 'media/retail-pos/web/estado-caja.png',
      alt: {
        es: 'Estado de resultados y flujo de caja del período',
        en: 'Period profit-and-loss statement and cashflow dashboard',
      },
      caption: {
        es: 'Estado de resultados (ventas, CMV, gastos y ganancia neta) junto al desglose de ingresos y egresos.',
        en: 'Income statement (sales, COGS, operating expenses, and net profit) alongside cashflow breakdowns.',
      },
      device: 'browser',
    },
    {
      type: 'image',
      src: 'media/retail-pos/web/pedidos.png',
      alt: {
        es: 'Historial de pedidos y ventas con filtros por estado de cobro y retiro',
        en: 'Order and sales history with payment and pickup status filters',
      },
      caption: {
        es: 'Consulta histórica de ventas con filtros por estado de cobro, retiro, cliente y medio de pago.',
        en: 'Historical sales log filterable by payment status, pickup, customer, and payment method.',
      },
      device: 'browser',
    },
  ],
  'mdc-sales': [],
  'pilates-studio': [],
}
