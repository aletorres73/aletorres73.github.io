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
  'feliapp-android': [
    {
      type: 'image',
      src: 'media/feliapp-android/stock.png',
      alt: {
        es: 'Catálogo de productos con rotación, margen, alertas de vencimiento y estado de stock',
        en: 'Product catalog showing turnover, margins, expiry alerts, and stock levels',
      },
      caption: {
        es: 'Control de stock en tiempo real con filtros de rotación, márgenes, alertas de vencimiento y reposición.',
        en: 'Real-time inventory control with turnover filters, profit margins, expiry alerts, and restock cues.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/feliapp-android/ventas.png',
      alt: {
        es: 'Listado de pedidos y ventas con filtros por estado de cobro, retiro y cliente',
        en: 'Orders and sales list filterable by payment status, pickup, and customer',
      },
      caption: {
        es: 'Seguimiento de pedidos y ventas con filtros rápidos por estado de cobro, retiro y cliente.',
        en: 'Order and sales tracking with quick filters for payment status, pickup, and customer.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/feliapp-android/clientes.jpg',
      alt: {
        es: 'Cuentas corrientes de clientes con búsqueda, filtros de deudores y saldos actualizados',
        en: 'Customer credit accounts with search, debtor filters, and live balances',
      },
      caption: {
        es: 'Gestión de cuentas corrientes con saldos al día, filtro de deudores y saldos a favor.',
        en: 'Customer credit management with live balances, overdue debtor filters, and store credit.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/feliapp-android/finanzas.jpg',
      alt: {
        es: 'Dashboard financiero con ventas totales, efectivo, transferencias, consumo interno y gastos',
        en: 'Financial dashboard with total sales, cash, transfers, internal consumption, and expenses',
      },
      caption: {
        es: 'Resumen financiero por día, semana o mes: cobros por medio de pago, pendientes y gastos operativos.',
        en: 'Daily, weekly, or monthly financial snapshot covering payment methods, receivables, and operating expenses.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/feliapp-android/gastos.jpg',
      alt: {
        es: 'Registro y filtrado de gastos operativos por categoría y medio de pago',
        en: 'Operating expense tracking filterable by category and payment method',
      },
      caption: {
        es: 'Control de gastos operativos por categoría (proveedores, insumos, sueldos) y medio de pago.',
        en: 'Operating expense log categorized by supplier, supplies, and payroll across payment methods.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/feliapp-android/historial-compras.jpg',
      alt: {
        es: 'Historial de pedidos por proveedor con saldo de cuenta y estado de recepción y pago',
        en: 'Supplier purchase history showing account balance, receipt status, and payment status',
      },
      caption: {
        es: 'Historial completo por proveedor con saldo pendiente o a favor y seguimiento de pagos.',
        en: 'Complete supplier history with running balance tracking and payment status controls.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/feliapp-android/detalle-compra.jpg',
      alt: {
        es: 'Detalle de compra recibida con desglose de artículos, costos por bulto y pagos registrados',
        en: 'Received purchase detail showing itemized costs per pack and recorded payments',
      },
      caption: {
        es: 'Detalle de cada compra recibida con cantidades, costos unitarios y pagos registrados.',
        en: 'Detailed view of each received purchase with quantities, unit costs, and payment records.',
      },
      device: 'phone',
    },
  ],
  'mdc-sales': [
    {
      type: 'image',
      src: 'media/mdc-sales/inicio-1.png',
      alt: {
        es: 'Panel principal con resumen mensual de pedidos, facturación, clientes y cobranza',
        en: 'Main dashboard with monthly summary of orders, billing, clients, and collections',
      },
      caption: {
        es: 'Resumen del mes en un vistazo: pedidos, facturación, clientes activos y estado de cobranza.',
        en: 'Monthly snapshot at a glance: orders, billing, active clients, and collection status.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/mdc-sales/inicio-2.png',
      alt: {
        es: 'Listado de últimos pedidos y facturaciones recientes por cliente y marca',
        en: 'Recent orders and invoices list grouped by client and brand',
      },
      caption: {
        es: 'Seguimiento rápido de los últimos pedidos y facturas con estado de cobro y acceso directo.',
        en: 'Quick tracking of recent orders and invoices with payment status and one-tap actions.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/mdc-sales/calendario.png',
      alt: {
        es: 'Agenda de pagos semanal con alertas de vencimientos urgentes',
        en: 'Weekly payment calendar with urgent due-date alerts',
      },
      caption: {
        es: 'Agenda de pagos semanal que destaca vencimientos urgentes de facturas y remitos.',
        en: 'Weekly payment schedule highlighting urgent invoice and delivery-note due dates.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/mdc-sales/historial-pedidos.png',
      alt: {
        es: 'Historial de pedidos del cliente con opción de facturación directa',
        en: 'Customer order history with direct invoicing action',
      },
      caption: {
        es: 'Historial de pedidos por cliente con estado de facturación y acción de facturar directo.',
        en: 'Per-client order history showing billing status and direct invoicing shortcuts.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/mdc-sales/detalle-pedido.png',
      alt: {
        es: 'Detalle de pedido con fábrica, segmento, artículos pedidos y facturas vinculadas',
        en: 'Order detail showing factory, segment, ordered items, and linked invoices',
      },
      caption: {
        es: 'Detalle completo del pedido con artículos, fábrica asignada y trazabilidad de facturas vinculadas.',
        en: 'Full order breakdown with items, assigned factory, and linked invoice traceability.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/mdc-sales/detalle-factura.png',
      alt: {
        es: 'Detalle de factura con totales, descuento por pronto pago e historial de movimientos',
        en: 'Invoice detail with totals, early-payment discount suggestion, and movement history',
      },
      caption: {
        es: 'Control de factura con saldos, sugerencia automática de pronto pago e historial de movimientos.',
        en: 'Invoice tracking with balances, automatic early-payment discount suggestion, and payment history.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/mdc-sales/catalogo-articulos.png',
      alt: {
        es: 'Formulario para dar de alta un nuevo artículo en el catálogo por marca y tipo de unidad',
        en: 'Form to add a new catalog item by brand and unit type',
      },
      caption: {
        es: 'Alta ágil de artículos en el catálogo por marca, variante, tipo de unidad y fábrica.',
        en: 'Quick catalog item creation by brand, variant, unit type, and factory.',
      },
      device: 'phone',
    },
  ],
  'pilates-studio': [
    {
      type: 'image',
      src: 'media/pilates-studio/inicio-1.jpg',
      alt: {
        es: 'Pantalla de inicio con ocupación diaria de camas, alumnos activos y accesos rápidos',
        en: 'Home screen with daily bed occupancy, active students, and quick actions',
      },
      caption: {
        es: 'Resumen diario del estudio: camas ocupadas, alumnos activos, recuperos y alertas de vencimiento.',
        en: 'Daily studio overview: bed occupancy, active students, make-up credits, and renewal alerts.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/pilates-studio/horarios.jpg',
      alt: {
        es: 'Agenda semanal con grilla de horarios y cupo fijo de 5 camas por clase',
        en: 'Weekly schedule grid with a fixed 5-bed capacity per class',
      },
      caption: {
        es: 'Grilla diaria con cupo fijo de 5 camas por turno e identificación visual de alumnos fijos.',
        en: 'Daily schedule enforcing the 5-bed limit per slot with recurring-student badges.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/pilates-studio/alumnos.jpg',
      alt: {
        es: 'Listado de alumnos con días asignados, fecha de vencimiento y estado de cuota',
        en: 'Student directory showing assigned days, expiry dates, and payment status',
      },
      caption: {
        es: 'Directorio de alumnos con búsqueda rápida, días asignados y estado de cuota en tiempo real.',
        en: 'Student directory with quick search, assigned days, and live tuition status.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/pilates-studio/compartir-alumno.jpg',
      alt: {
        es: 'Tarjeta compartible con resumen de cuota, clases y horarios del alumno para enviar por WhatsApp',
        en: 'Shareable student card summarizing tuition, classes, and schedule for WhatsApp',
      },
      caption: {
        es: 'Generación de tarjetas de resumen listas para compartir o enviar directo por WhatsApp.',
        en: 'Ready-to-share student summary cards with one-tap WhatsApp delivery.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/pilates-studio/dashboard-finanzas.jpg',
      alt: {
        es: 'Panel de finanzas con ingresos cobrados, pendientes, métodos de pago y evolución mensual',
        en: 'Finance dashboard with collected revenue, pending amounts, payment methods, and monthly trends',
      },
      caption: {
        es: 'Control financiero mensual: porcentaje cobrado, desglose por medio de pago y evolución histórica.',
        en: 'Monthly finance tracking: collection rate, payment-method breakdown, and historical revenue.',
      },
      device: 'phone',
    },
    {
      type: 'image',
      src: 'media/pilates-studio/vencimientos.jpg',
      alt: {
        es: 'Estado de cuenta filtrable con alertas de cuotas vencidas y botón de cobro rápido',
        en: 'Filterable account status with overdue tuition alerts and quick-charge button',
      },
      caption: {
        es: 'Seguimiento de vencimientos con filtros por estado y registro ágil de cobros.',
        en: 'Due-date tracking with status filters and quick payment logging.',
      },
      device: 'phone',
    },
  ],
}
