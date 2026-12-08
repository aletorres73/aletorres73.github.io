import type { Project } from '../types/portfolio'

export const projects: Project[] = [
  {
    slug: 'wholesale-suite',
    index: '01',
    name: {
      es: 'Control de Stock y Pedidos Mayoristas',
      en: 'Wholesale Stock & Order Suite',
    },
    tagline: {
      es: 'App móvil para vendedores y sistema de computadora para la fábrica: stock real por color y talle al instante, sin depender de mensajes.',
      en: 'Mobile app for field reps and desktop console for the factory: live stock by color and size, with zero manual back-and-forth.',
    },
    sector: {
      es: 'Fábrica de indumentaria y calzado mayorista',
      en: 'Wholesale apparel & footwear factory',
    },
    model: {
      es: 'Sistema a medida entregado a cliente',
      en: 'Custom system delivered to client',
    },
    status: {
      es: 'En producción · Vendido y operando',
      en: 'Live in production · Sold & operating',
    },
    categories: ['multiplatform', 'android'],
    platforms: ['Celular (Android)', 'Computadora (Fábrica)', 'Catálogos PDF'],
    highlightMetrics: [
      {
        label: { es: 'Resultado clave', en: 'Key outcome' },
        value: { es: 'Vendedores y fábrica viendo el mismo stock', en: 'Sales reps & factory viewing the same stock' },
      },
      {
        label: { es: 'Ahorro operativo', en: 'Time saved' },
        value: { es: 'Actualización masiva desde Excel en segundos', en: 'Bulk stock updates from Excel in seconds' },
      },
    ],
    summary: {
      es: 'Reemplazó planillas desactualizadas y consultas por WhatsApp por una app para vendedores en calle conectada en vivo con el panel administrativo de la fábrica.',
      en: 'Replaced outdated spreadsheets and WhatsApp stock checks with a mobile sales app connected live to the factory’s administrative desktop console.',
    },
    problem: {
      es: 'Cada vez que un vendedor quería confirmar si había talle o color tenía que escribir a fábrica. Los pedidos llegaban desordenados, se vendían prendas sin stock y armar el catálogo de temporada llevaba horas.',
      en: 'Every time a sales rep needed to check color or size availability, they had to message the factory. Orders arrived disorganized, items got oversold, and seasonal catalogs took hours to assemble.',
    },
    solution: {
      es: 'El sistema integra dos aplicaciones sincronizadas: desde el celular, los vendedores consultan el stock real (disponible, en producción y por despachar), cargan pedidos por curva de talles y generan catálogos PDF listos para enviar; desde la fábrica, el panel de escritorio actualiza todo el catálogo a partir de planillas Excel y controla el avance de cada pedido.',
      en: 'The system integrates two synced applications: on mobile, field reps check real stock (available, in production, and awaiting dispatch), submit size-run orders, and generate ready-to-send PDF catalogs; at the factory, the desktop console updates the entire inventory from Excel spreadsheets and tracks every order’s progress.',
    },
    features: [
      {
        es: 'Consulta inmediata de stock por artículo, color y talle, diferenciando lo disponible, lo que está en producción y lo reservado para despacho.',
        en: 'Instant stock lookup by model, color, and size—separating available units, in-production batches, and orders awaiting dispatch.',
      },
      {
        es: 'Programa de computadora para fábrica que importa planillas Excel y actualiza cientos de artículos en segundos.',
        en: 'Factory desktop tool that imports Excel sheets and updates hundreds of SKUs in seconds.',
      },
      {
        es: 'Toma de pedidos mayoristas con curva completa de talles y seguimiento claro (Pendiente, En proceso, Finalizado).',
        en: 'Wholesale order entry by full size runs with clear progress tracking (Pending, In Progress, Completed).',
      },
      {
        es: 'Generación de catálogos comerciales en PDF con fotos y precios, listos para compartir con clientes.',
        en: 'Commercial PDF catalogs with photos and pricing, ready to share with buyers.',
      },
      {
        es: 'Agenda propia de clientes para cada vendedor y avisos automáticos cuando ingresa stock nuevo.',
        en: 'Dedicated customer book per sales rep and automatic alerts whenever stock is replenished.',
      },
    ],
    architecture: [
      {
        layer: { es: 'App Vendedores', en: 'Sales App' },
        items: ['Android (Kotlin)'],
      },
      {
        layer: { es: 'Panel Fábrica', en: 'Factory Panel' },
        items: ['Escritorio (Windows / Mac)', 'Importación de Excel'],
      },
      {
        layer: { es: 'Nube y documentos', en: 'Cloud & Documents' },
        items: ['Firebase (usuarios y base en tiempo real)', 'Generación de PDF'],
      },
    ],
    stack: ['Android', 'Desktop', 'Firebase', 'Excel', 'PDF'],
    inquirySubject: {
      es: 'Consulta por sistema de Stock y Pedidos Mayoristas',
      en: 'Inquiry about Wholesale Stock & Order Suite',
    },
  },
  {
    slug: 'documed',
    index: '02',
    name: {
      es: 'DocuMed — Turnos, Fichas y Cuentas para Profesionales',
      en: 'DocuMed — Scheduling, Records & Balances for Practitioners',
    },
    tagline: {
      es: 'App por suscripción que ordena turnos, seguimiento con fotos y saldos pendientes, adaptando sus textos al rubro de cada profesional.',
      en: 'Subscription app organizing appointments, photo progress records, and balances—automatically adapting its wording to each trade.',
    },
    sector: {
      es: 'Salud, podología, estética, bienestar y profesionales independientes',
      en: 'Healthcare, podiatry, aesthetics, wellness & solo professionals',
    },
    model: {
      es: 'Producto propio por suscripción mensual',
      en: 'Own monthly subscription product',
    },
    status: {
      es: 'En producción · Clienta suscripta activa',
      en: 'Live in production · Active paying subscriber',
    },
    categories: ['saas', 'android'],
    platforms: ['Celular (Android)', 'WhatsApp', 'MercadoPago'],
    highlightMetrics: [
      {
        label: { es: 'Uso actual', en: 'Current traction' },
        value: { es: 'Operando en gabinete de podología con abono mensual', en: 'Running in a podiatry practice on monthly plan' },
      },
      {
        label: { es: 'Versatilidad', en: 'Adaptability' },
        value: { es: 'Se adapta a salud, estética, fitness o veterinaria', en: 'Adapts to healthcare, aesthetics, fitness, or vet care' },
      },
    ],
    summary: {
      es: 'Pensado para profesionales independientes que atienden por turno. Hoy funciona con suscripción paga en un gabinete de podología y se adapta a cualquier rubro de atención personal.',
      en: 'Built for independent appointment-based professionals. Currently running on a paid subscription at a podiatry practice and adaptable to any personal-service trade.',
    },
    problem: {
      es: 'En la práctica diaria muchos profesionales manejan turnos, fotos de evolución y saldos pendientes en herramientas separadas, perdiendo historial y control sobre cobros pendientes.',
      en: 'In daily practice many solo practitioners manage appointments, progress photos, and unpaid balances across separate tools, losing track of history and overdue payments.',
    },
    solution: {
      es: 'La aplicación reúne en un solo lugar la ficha del cliente, agenda con recordatorio de WhatsApp en un toque, historial de visitas con fotos ordenadas por fecha y cuenta corriente automática. Al seleccionar el rubro, toda la interfaz adapta su terminología (Paciente, Cliente, Alumno o Mascota).',
      en: 'The application brings together client records, one-tap WhatsApp appointment reminders, date-sorted photo progress logs, and automatic balances in one place. Selecting an industry automatically adapts the entire terminology (Patient, Client, Student, or Pet).',
    },
    features: [
      {
        es: 'Se adapta al lenguaje de tu rubro (salud, podología, estética, tatuajes, fitness o veterinaria) sin configuraciones complejas.',
        en: 'Adapts to your industry’s language (healthcare, podiatry, aesthetics, tattoos, fitness, or veterinary) out of the box.',
      },
      {
        es: 'Agenda clara con envío de recordatorio de turno por WhatsApp en un solo toque para reducir ausencias.',
        en: 'Clear calendar with one-tap WhatsApp reminders to cut down no-shows.',
      },
      {
        es: 'Historial de atención con fotos del antes y después respaldadas en la nube, sin ocupar espacio en la galería personal.',
        en: 'Visit history with before-and-after photos safely backed up in the cloud, separate from personal photos.',
      },
      {
        es: 'Cuenta corriente por persona: registrás sesiones y pagos, y el saldo pendiente se calcula solo.',
        en: 'Per-client ledger: log sessions and payments, and outstanding balances update automatically.',
      },
      {
        es: 'Planes de suscripción integrados con MercadoPago y validación de comprobantes por transferencia.',
        en: 'Built-in subscription plans with MercadoPago checkout and bank-transfer receipt verification.',
      },
    ],
    architecture: [
      {
        layer: { es: 'Aplicación', en: 'Application' },
        items: ['Android (Kotlin)'],
      },
      {
        layer: { es: 'Nube y respaldo', en: 'Cloud & Backup' },
        items: ['Firebase (cuentas, datos y fotos en la nube)'],
      },
      {
        layer: { es: 'Pagos', en: 'Billing' },
        items: ['MercadoPago', 'Integración con WhatsApp'],
      },
    ],
    stack: ['Android', 'Firebase', 'MercadoPago'],
    inquirySubject: {
      es: 'Consulta por DocuMed (Demo / Suscripción)',
      en: 'Inquiry about DocuMed (Demo / Subscription)',
    },
  },
  {
    slug: 'retail-pos',
    index: '03',
    name: {
      es: 'Punto de Venta, Stock y Caja para Comercios',
      en: 'Retail Point of Sale, Stock & Cashflow',
    },
    tagline: {
      es: 'Caja rápida en navegador y gestión desde el celular: ventas sin cortes, alertas de reposición y control total de caja y deudores.',
      en: 'Fast browser checkout and mobile management: uninterrupted sales, smart restock alerts, and full cashflow and credit control.',
    },
    sector: {
      es: 'Comercio minorista (venta por unidad, peso y combos)',
      en: 'Retail store (unit, weight & bundle sales)',
    },
    model: {
      es: 'Operando en comercio real · Disponible para nuevos locales',
      en: 'Running in a real shop · Ready for new stores',
    },
    status: {
      es: 'En producción · Uso diario en mostrador',
      en: 'Live in production · Daily counter use',
    },
    categories: ['multiplatform', 'saas'],
    platforms: ['Navegador Web (Mostrador)', 'Celular (Android)', 'Funciona sin internet'],
    highlightMetrics: [
      {
        label: { es: 'Mostrador', en: 'Counter speed' },
        value: { es: 'Cobra rápido con lector y sigue vendiendo sin internet', en: 'Fast scanner checkout, keeps selling offline' },
      },
      {
        label: { es: 'Decisiones', en: 'Insights' },
        value: { es: 'Te avisa qué reponer primero y qué más deja margen', en: 'Shows what to restock first & top earners' },
      },
    ],
    summary: {
      es: 'Ordena la operación completa de un comercio minorista y corre todos los días en caja. Cubre ventas, stock por peso o unidad, compras, gastos, cuentas corrientes y promos.',
      en: 'Organizes a retail business end to end and runs daily at the counter. Covers sales, unit/weight stock, purchasing, expenses, customer credit, and promos.',
    },
    problem: {
      es: 'En un local con mucha rotación y venta por peso, bulto y combos, cobrar lento genera filas y comprar “a ojo” hace que falte lo que más se vende mientras se acumula mercadería parada.',
      en: 'In a busy store selling by unit, weight, and bundles, slow checkout creates lines and guesswork ordering leaves best-sellers out of stock while capital sits in slow items.',
    },
    solution: {
      es: 'La solución combina un mostrador web ágil —compatible con teclado, lector de códigos y operación sin conexión— con una aplicación móvil de administración: calcula qué productos conviene reponer según velocidad de venta, controla caja, proveedores y deudas de clientes, y genera placas promocionales listas para publicar.',
      en: 'The solution combines a fast web checkout—supporting keyboard shortcuts, barcode scanners, and offline sales—with a mobile management app that flags urgent restocks based on sales turnover, tracks cashflow, suppliers, and customer credit, and generates ready-to-post promo graphics.',
    },
    features: [
      {
        es: 'Mostrador veloz con atajos de teclado, lector de códigos (incluye cantidad rápida) y respaldo automático si se cae internet.',
        en: 'High-speed checkout with keyboard shortcuts, barcode scanning with quick quantities, and automatic offline queue.',
      },
      {
        es: 'Aviso inteligente de reposición: ordena qué comprar primero según urgencia, ritmo de venta y días de stock restante.',
        en: 'Smart restock guide: prioritizes what to order next based on urgency, sales speed, and days of stock left.',
      },
      {
        es: 'Resumen claro de ventas, caja diaria, gastos del local y cuáles son los productos que concentran el 80% de la facturación.',
        en: 'Clear overview of sales, daily cashflow, store expenses, and the top products driving 80% of revenue.',
      },
      {
        es: 'Control de cuentas corrientes de clientes (fiado, pagos parciales) y registro de compras a proveedores.',
        en: 'Customer credit accounts (running tabs, partial payments) and supplier purchase history.',
      },
      {
        es: 'Armado de promociones, combos y placas publicitarias listas para compartir en redes o WhatsApp.',
        en: 'Promotions, combos, and ready-to-share promo graphics for WhatsApp or social media.',
      },
    ],
    architecture: [
      {
        layer: { es: 'Caja Web', en: 'Web Checkout' },
        items: ['Aplicación Web (React / TypeScript)', 'Modo sin conexión'],
      },
      {
        layer: { es: 'App Gestión', en: 'Management App' },
        items: ['Android (Kotlin)'],
      },
      {
        layer: { es: 'Nube', en: 'Cloud' },
        items: ['Firebase (sincronización en tiempo real)'],
      },
    ],
    stack: ['Web', 'Android', 'Firebase'],
    inquirySubject: {
      es: 'Consulta por Sistema de Punto de Venta y Stock',
      en: 'Inquiry about Retail POS & Stock System',
    },
  },
  {
    slug: 'mdc-sales',
    index: '04',
    name: {
      es: 'MDC — Gestión para Vendedores y Representantes',
      en: 'MDC — Sales Representative Management',
    },
    tagline: {
      es: 'Para viajantes que venden para varias fábricas: sacás foto a facturas o comprobantes, se cargan solos y calcula tus comisiones al instante.',
      en: 'For independent reps working with multiple factories: snap a photo of invoices or receipts to auto-fill entries and calculate commissions instantly.',
    },
    sector: {
      es: 'Representación comercial y ventas mayoristas',
      en: 'Commercial representation & wholesale sales',
    },
    model: {
      es: 'Producto propio en uso por vendedores activos',
      en: 'Own product in active use by field reps',
    },
    status: {
      es: 'En producción · En uso diario',
      en: 'Live in production · Used daily',
    },
    categories: ['saas', 'multiplatform'],
    platforms: ['Celular (Android)', 'Computadora (Escritorio)', 'Lectura automática con foto'],
    highlightMetrics: [
      {
        label: { es: 'Menos trabajo manual', en: 'Less manual work' },
        value: { es: 'Carga de facturas y pagos con una foto', en: 'Invoice & receipt entry from a photo' },
      },
      {
        label: { es: 'Claridad financiera', en: 'Financial clarity' },
        value: { es: 'Comisiones por fábrica siempre al día', en: 'Per-factory commissions always up to date' },
      },
    ],
    summary: {
      es: 'Reúne en un solo lugar fábricas, clientes, pedidos, facturas, cobranzas, agenda y cálculo automático de comisiones. Funciona en el celular en ruta y en la computadora en oficina.',
      en: 'Brings factories, clients, orders, invoices, collections, agenda, and automatic commission tracking into one place—working on mobile on the road and desktop at the office.',
    },
    problem: {
      es: 'Quien vende para varias fábricas termina pasando horas cargando facturas a mano, revisando comprobantes de transferencia por WhatsApp y sacando cuentas en Excel para saber cuánto le corresponde cobrar de comisión.',
      en: 'Reps selling for multiple factories spend hours manually typing invoices, sorting bank receipts on WhatsApp, and reconciling spreadsheets just to know what commission they are owed.',
    },
    solution: {
      es: 'La plataforma conecta la aplicación móvil con un programa de escritorio para cubrir todo el circuito desde el pedido hasta el cobro. Al fotografiar una factura o comprobante de pago, el sistema extrae los datos automáticamente, actualiza la cuenta corriente del cliente y calcula la comisión exacta correspondiente a cada fábrica.',
      en: 'The platform connects a mobile app with a desktop client to cover the full flow from order to payment. Photographing an invoice or payment receipt automatically extracts the details, updates the client’s account, and calculates exact commissions per factory.',
    },
    features: [
      {
        es: 'Carga automática de facturas y remitos sacando una foto, sin tipear importes ni fechas a mano.',
        en: 'Automatic invoice and delivery-note entry from a photo—no manual typing of amounts or dates.',
      },
      {
        es: 'Lectura y verificación automática de comprobantes de pago imputados directo a cada cliente.',
        en: 'Automatic reading and verification of payment receipts applied straight to each client’s balance.',
      },
      {
        es: 'Cálculo automático de comisiones separado por fábrica y condición de venta.',
        en: 'Automatic commission calculations broken down by factory and payment terms.',
      },
      {
        es: 'Circuito completo pedido → factura → cobro, cuenta corriente por cliente y agenda comercial.',
        en: 'Complete order → invoice → payment flow, client account statements, and commercial agenda.',
      },
      {
        es: 'Sincronizado entre la app del celular para trabajar en la calle y el programa de computadora para revisar números tranquilo.',
        en: 'Synced between the mobile app for field visits and the desktop program for back-office reviews.',
      },
    ],
    architecture: [
      {
        layer: { es: 'App Móvil', en: 'Mobile App' },
        items: ['Android (Kotlin)'],
      },
      {
        layer: { es: 'Programa de Escritorio', en: 'Desktop Program' },
        items: ['Aplicación de escritorio (React / TypeScript)'],
      },
      {
        layer: { es: 'Nube e Inteligencia Artificial', en: 'Cloud & AI' },
        items: ['Firebase', 'Lectura automática de documentos con IA (Gemini)'],
      },
    ],
    stack: ['Android', 'Desktop', 'Firebase', 'IA'],
    inquirySubject: {
      es: 'Consulta por MDC — Gestión para Vendedores',
      en: 'Inquiry about MDC — Sales Rep Management',
    },
  },
  {
    slug: 'pilates-studio',
    index: '05',
    name: {
      es: 'Agenda y Cuotas para Estudio de Pilates',
      en: 'Pilates Studio Schedule & Tuition App',
    },
    tagline: {
      es: 'Organiza turnos con cupo fijo por cama, acredita recuperos automáticamente cuando alguien falta y avisa qué cuotas vencen hoy.',
      en: 'Organizes fixed-capacity bed slots, automatically credits make-up classes on absences, and alerts you to renewals due today.',
    },
    sector: {
      es: 'Estudio de pilates y clases con cupo reducido',
      en: 'Pilates & small-group fitness studio',
    },
    model: {
      es: 'App a medida en operación diaria',
      en: 'Custom app in daily operation',
    },
    status: {
      es: 'En producción · Uso diario en estudio real',
      en: 'Live in production · Daily studio use',
    },
    categories: ['android'],
    platforms: ['Celular (Android)', 'Recordatorios automáticos', 'WhatsApp'],
    highlightMetrics: [
      {
        label: { es: 'Sin superposiciones', en: 'Zero double-booking' },
        value: { es: 'Control visual de las 5 camas por horario', en: 'Visual control of all 5 beds per slot' },
      },
      {
        label: { es: 'Cobranza ordenada', en: 'Smooth billing' },
        value: { es: 'Alertas diarias de vencimientos y cumpleaños', en: 'Daily renewal & birthday reminders' },
      },
    ],
    summary: {
      es: 'Centraliza la coordinación de clases con cupo de 5 camas: maneja turnos fijos, cambios puntuales, recuperos automáticos, pagos mensuales y fichas para WhatsApp.',
      en: 'Centralizes scheduling for a 5-bed studio: manages recurring slots, swaps, automatic make-up credits, monthly payments, and WhatsApp cards.',
    },
    problem: {
      es: 'Cuando un alumno avisa que falta o pide cambiar de horario, llevar de forma manual qué cama quedó libre, cuántas clases tiene para recuperar y cuándo vence su cuota genera errores y pérdida de tiempo.',
      en: 'When a student cancels or asks to swap hours, manually tracking open beds, owed make-up classes, and monthly renewal dates creates errors and wasted time.',
    },
    solution: {
      es: 'La aplicación centraliza la operación diaria del estudio: al marcar una ausencia se libera la cama para otro alumno y se acredita automáticamente una clase de recupero. Cada mañana notifica vencimientos de cuotas y cumpleaños, y genera una tarjeta resumen del alumno lista para enviar por WhatsApp.',
      en: 'The application centralizes daily studio operations: marking an absence frees the bed for another student and automatically credits a make-up class. Every morning it notifies due renewals and birthdays, and generates a clean student status card ready to share via WhatsApp.',
    },
    features: [
      {
        es: 'Grilla semanal por horario y cama: turnos fijos, cambios puntuales y vista instantánea de lugares libres.',
        en: 'Weekly slot-and-bed grid: recurring bookings, one-off swaps, and instant view of open spots.',
      },
      {
        es: 'Gestión automática de recuperos: al marcar una falta, el cupo se libera y el alumno acumula su clase para recuperar.',
        en: 'Automatic make-up credits: marking an absence frees the spot and credits the student a class to recover.',
      },
      {
        es: 'Control de cuotas e historial de pagos por alumno con registro de medio de pago y próximo vencimiento.',
        en: 'Tuition tracking and full payment history per student, with payment method and next due date.',
      },
      {
        es: 'Notificaciones automáticas todos los días para no olvidar vencimientos ni cumpleaños de alumnos.',
        en: 'Automatic daily notifications so renewals and student birthdays are never missed.',
      },
      {
        es: 'Tarjeta resumen del alumno generada automáticamente lista para compartir por WhatsApp.',
        en: 'Automatically generated student summary card ready to share over WhatsApp.',
      },
    ],
    architecture: [
      {
        layer: { es: 'Aplicación', en: 'Application' },
        items: ['Android (Kotlin)'],
      },
      {
        layer: { es: 'Nube', en: 'Cloud' },
        items: ['Firebase (alumnos, agenda y pagos)'],
      },
      {
        layer: { es: 'Automatización', en: 'Automation' },
        items: ['Alertas programadas diarias', 'Compartir ficha por WhatsApp'],
      },
    ],
    stack: ['Android', 'Firebase', 'WhatsApp'],
    inquirySubject: {
      es: 'Consulta por App de Gestión de Estudio / Turnos',
      en: 'Inquiry about Studio & Slot Management App',
    },
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
