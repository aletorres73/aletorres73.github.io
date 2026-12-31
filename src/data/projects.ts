import type { Project } from '../types/portfolio'

const allProjects: Project[] = [
  {
    slug: 'mdc-sales',
    channel: 'MDC',
    shortName: 'MDC',
    name: {
      es: 'MDC — Gestión Comercial Móvil y Escritorio',
      en: 'MDC — Sales Rep Management (Mobile & Desktop)',
    },
    tagline: {
      es: 'Plataforma en uso diario para vendedores multi-fábrica: lectura automática de facturas y comprobantes por foto con Google Gemini AI y cálculo automático de comisiones.',
      en: 'Production platform in daily use by multi-factory sales reps, featuring photo-based invoice/receipt extraction via Google Gemini AI and automatic commission calculation.',
    },
    sector: {
      es: 'Representación comercial y ventas mayoristas',
      en: 'Commercial representation & wholesale sales',
    },
    model: {
      es: 'Producto propio en uso diario',
      en: 'Own product in daily use',
    },
    status: {
      es: 'En producción · Uso diario',
      en: 'Live in production · Daily use',
    },
    categories: ['saas', 'multiplatform'],
    platforms: [
      { es: 'Android (Kotlin / KMP)', en: 'Android (Kotlin / KMP)' },
      { es: 'Escritorio (Tauri + React)', en: 'Desktop (Tauri + React)' },
      { es: 'Google Gemini AI', en: 'Google Gemini AI' },
    ],
    highlightMetrics: [
      {
        label: { es: 'Carga de documentos', en: 'Document entry' },
        value: {
          es: 'Extracción automática de facturas y comprobantes por foto con Gemini AI',
          en: 'Automated invoice and receipt extraction from photos via Gemini AI',
        },
      },
      {
        label: { es: 'Sincronización', en: 'Synchronization' },
        value: {
          es: 'App Android para trabajo en calle + aplicación de escritorio en oficina',
          en: 'Field Android app synced in real time with a desktop client for office review',
        },
      },
    ],
    summary: {
      es: 'Centraliza fábricas, clientes, pedidos, facturas, cobranzas y comisiones en una app móvil y una consola de escritorio sincronizadas. Agiliza la carga diaria y evita errores manuales en el seguimiento comercial.',
      en: 'Centralizes factories, clients, orders, invoices, collections, and commissions across synced mobile and desktop apps. Speeds up daily entry and eliminates manual tracking errors.',
    },
    problem: {
      es: 'Los vendedores que representan a varias fábricas suelen pasar horas cargando facturas de forma manual, revisando comprobantes recibidos por WhatsApp y conciliando planillas para calcular sus comisiones.',
      en: 'Sales reps working for multiple factories spend hours manually entering invoices, reviewing transfer receipts sent over WhatsApp, and reconciling spreadsheets to compute commissions.',
    },
    solution: {
      es: 'El sistema conecta la app móvil con el cliente de escritorio sobre Firebase. Al fotografiar una factura o comprobante de pago, Google Gemini AI extrae los datos principales, actualiza la cuenta corriente del cliente y calcula automáticamente la comisión correspondiente a cada fábrica.',
      en: 'The system links the mobile app and desktop client over Firebase. Photographing an invoice or payment receipt runs Google Gemini AI extraction, updates the client ledger, and calculates exact commissions per factory.',
    },
    features: [
      {
        es: 'Lectura automática de facturas, remitos y comprobantes de pago a partir de una foto mediante Google Gemini AI SDK.',
        en: 'Automated reading of invoices, delivery notes, and payment receipts from a photo via Google Gemini AI SDK.',
      },
      {
        es: 'Cálculo automático de comisiones separado por fábrica, condición comercial y estado de cobro.',
        en: 'Automatic commission calculation broken down by factory, payment terms, and collection status.',
      },
      {
        es: 'Circuito completo de pedido, factura y cobranza, con cuenta corriente por cliente y agenda comercial.',
        en: 'Complete order, invoice, and collection workflow with per-client account statements and commercial agenda.',
      },
      {
        es: 'Aplicación de escritorio construida con Tauri, React, TypeScript y TanStack Query para revisión y control administrativo.',
        en: 'Desktop application built with Tauri, React, TypeScript, and TanStack Query for administrative review.',
      },
      {
        es: 'App Android en Kotlin/KMP y Jetpack Compose, con inyección de dependencias en Koin y cliente HTTP con Ktor.',
        en: 'Android app in Kotlin/KMP and Jetpack Compose, using Koin for dependency injection and Ktor for networking.',
      },
    ],
    architecture: [
      {
        layer: { es: 'Móvil (Android)', en: 'Mobile (Android)' },
        items: ['Kotlin y Kotlin Multiplatform (KMP)', 'Jetpack Compose', 'Koin y Ktor'],
      },
      {
        layer: { es: 'Escritorio (Desktop)', en: 'Desktop App' },
        items: ['Tauri', 'React y TypeScript', 'TanStack Query'],
      },
      {
        layer: { es: 'Nube e IA', en: 'Cloud & AI' },
        items: ['Firebase (Firestore, Auth, Storage)', 'Google Gemini AI SDK'],
      },
    ],
    stack: ['Kotlin', 'KMP', 'Compose', 'Tauri', 'React', 'TypeScript', 'TanStack Query', 'Gemini AI', 'Firebase'],
    inquirySubject: {
      es: 'Consulta por MDC — Gestión Comercial',
      en: 'Inquiry about MDC — Sales Rep Management',
    },
  },
  {
    slug: 'retail-pos',
    channel: 'FeliApp',
    shortName: 'FeliApp POS',
    name: {
      es: 'FeliApp POS — Punto de Venta y Stock',
      en: 'FeliApp POS — Retail Point of Sale & Inventory',
    },
    tagline: {
      es: 'En operación diaria en mostrador minorista: caja web offline-first sincronizada en tiempo real con app Android para control de stock por unidad o peso, reposición, caja diaria y cuentas corrientes.',
      en: 'Operating daily at a live retail counter: offline-first web checkout synced in real time with a Kotlin Android app handling unit/weight stock, restock alerts, daily cashflow, and customer credit.',
    },
    sector: {
      es: 'Comercio minorista (unidad, peso y combos)',
      en: 'Retail store (unit, weight & bundle sales)',
    },
    model: {
      es: 'Operando en mostrador · Adaptable a nuevos locales',
      en: 'Running at the counter · Adaptable to new stores',
    },
    status: {
      es: 'En producción · Uso diario en mostrador',
      en: 'Live in production · Daily counter use',
    },
    categories: ['multiplatform', 'saas'],
    platforms: [
      { es: 'Web offline-first (React + TS)', en: 'Offline-first Web (React + TS)' },
      { es: 'Android (Kotlin)', en: 'Android (Kotlin)' },
      { es: 'Firebase', en: 'Firebase' },
    ],
    highlightMetrics: [
      {
        label: { es: 'Mostrador continuo', en: 'Uninterrupted checkout' },
        value: {
          es: 'Caja web offline-first con lector de códigos y atajos de teclado',
          en: 'Offline-first web checkout with barcode scanner and keyboard shortcuts',
        },
      },
      {
        label: { es: 'Control de inventario y caja', en: 'Inventory & cashflow' },
        value: {
          es: 'Alertas de reposición por rotación, márgenes y estado de resultados',
          en: 'Turnover-based restock alerts, profit margins, and income statement',
        },
      },
    ],
    summary: {
      es: 'Cubre la operación diaria de un comercio minorista: ventas, stock por unidad o peso, compras, gastos, cuentas corrientes y promociones. Caja web en React/TypeScript/Vite/Recharts sincronizada con app Android en Kotlin y Firebase.',
      en: 'Covers daily retail store operations: sales, unit/weight inventory, purchases, expenses, customer credit accounts, and promotions. Built with React/TypeScript/Vite/Recharts web checkout synced with a Kotlin Android app and Firebase.',
    },
    problem: {
      es: 'En locales con venta por unidad, peso y combos, una caja lenta genera demoras en el mostrador y comprar sin datos concretos deja faltantes en productos de alta rotación mientras se acumula mercadería parada.',
      en: 'In stores selling by unit, weight, and bundles, slow checkout creates counter delays and ordering without turnover data causes stockouts on fast-moving items while capital sits in slow stock.',
    },
    solution: {
      es: 'Se combinó una terminal web offline-first —preparada para teclado y lector de códigos, capaz de seguir cobrando ante cortes de conexión— con una app Android de administración que prioriza reposiciones según ritmo de venta, controla caja diaria, proveedores y cuentas corrientes.',
      en: 'Combines an offline-first web terminal—built for keyboard shortcuts and barcode scanners so sales continue even without internet—with a Kotlin Android management app that prioritizes restocking by turnover, tracks daily cashflow, suppliers, and customer credit.',
    },
    features: [
      {
        es: 'Caja web offline-first con lector de códigos, multiplicador rápido, atajos de teclado y venta por unidad o peso.',
        en: 'Offline-first web checkout with barcode scanner support, quick multipliers, keyboard shortcuts, and unit/weight pricing.',
      },
      {
        es: 'Alertas de reposición ordenadas según urgencia, velocidad de venta y días estimados de cobertura.',
        en: 'Restock alerts ranked by urgency, sales velocity, and estimated days of stock remaining.',
      },
      {
        es: 'Reportes financieros con Recharts: estado de resultados (ventas, CMV, gastos, ganancia neta) y flujo de caja.',
        en: 'Financial charts using Recharts: income statement (sales, COGS, expenses, net profit) and cashflow breakdown.',
      },
      {
        es: 'Control de cuentas corrientes de clientes (saldos y pagos parciales) y registro de compras a proveedores.',
        en: 'Customer credit accounts (running balances and partial payments) and supplier purchase tracking.',
      },
      {
        es: 'Armado de combos, promociones y exportación de placas comerciales para compartir en redes o WhatsApp.',
        en: 'Combo and promotion setup with exportable commercial graphics for social media or WhatsApp.',
      },
    ],
    architecture: [
      {
        layer: { es: 'Caja Web (Offline-First)', en: 'Web Checkout (Offline-First)' },
        items: ['React y TypeScript', 'Vite y Tailwind CSS', 'Recharts y persistencia local offline'],
      },
      {
        layer: { es: 'App Gestión', en: 'Management App' },
        items: ['Android (Kotlin)', 'Control de stock, caja y proveedores'],
      },
      {
        layer: { es: 'Nube y sincronización', en: 'Cloud & Sync' },
        items: ['Firebase Firestore (tiempo real)', 'Firebase Auth'],
      },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Recharts', 'Kotlin', 'Offline-First', 'Firebase'],
    inquirySubject: {
      es: 'Consulta por FeliApp POS — Punto de Venta y Stock',
      en: 'Inquiry about FeliApp POS — Retail POS & Inventory',
    },
  },
  {
    slug: 'feliapp-android',
    channel: 'FeliApp',
    shortName: 'FeliApp',
    name: {
      es: 'FeliApp — App Android de Gestión Comercial',
      en: 'FeliApp — Android Retail Management App',
    },
    tagline: {
      es: 'Gestión del comercio desde el celular, sincronizada en tiempo real con FeliApp POS: stock, alertas de reposición urgente, caja diaria, cuentas corrientes y placas promocionales listas para compartir.',
      en: 'Manage your store from your phone, synced in real time with FeliApp POS: inventory, urgent restock alerts, daily cashflow, customer credit, and ready-to-share promotional flyers.',
    },
    sector: {
      es: 'Comercio minorista (gestión móvil en tiempo real)',
      en: 'Retail store (mobile real-time management)',
    },
    model: {
      es: 'En uso diario junto a FeliApp POS · Distribución APK in-app',
      en: 'Daily companion to FeliApp POS · In-app APK updates',
    },
    status: {
      es: 'En producción · Android v2.8.1',
      en: 'Live in production · Android v2.8.1',
    },
    categories: ['android', 'saas'],
    platforms: [
      { es: 'Android (Kotlin + Compose)', en: 'Android (Kotlin + Compose)' },
      { es: 'ML Kit + ZXing', en: 'ML Kit + ZXing' },
      { es: 'Firebase', en: 'Firebase' },
    ],
    highlightMetrics: [
      {
        label: { es: 'Operación desde el celular', en: 'Mobile-first operations' },
        value: {
          es: 'Stock por unidad o peso, pedidos pendientes y escaneo de códigos',
          en: 'Unit/weight stock, pending orders, and barcode scanning',
        },
      },
      {
        label: { es: 'Automatización comercial', en: 'Commercial automation' },
        value: {
          es: 'Placas promocionales exportables con recorte de fondo (ML Kit)',
          en: 'Exportable promo flyers with background removal (ML Kit)',
        },
      },
    ],
    summary: {
      es: 'Lleva el control del local al bolsillo, conectado en vivo con la caja del mostrador. Permite detectar faltantes antes de quedarse sin stock, seguir pedidos pendientes y cuentas corrientes, revisar la caja diaria y crear placas promocionales listas para compartir.',
      en: 'Brings store management to your pocket, synced live with the checkout counter. Spot low stock before running out, track pending orders and customer credit balances, check daily cashflow, and create ready-to-share promotional flyers.',
    },
    problem: {
      es: 'Cuando el dueño o encargado no está frente a la caja del mostrador, necesita saber qué productos se están agotando, revisar pedidos pendientes, consultar saldos de clientes o armar promociones sin depender de planillas ni esperar a volver al local.',
      en: 'Away from the checkout counter, store owners still need to spot urgent restocks, review pending orders, check customer credit balances, and publish promotions without spreadsheets or returning to the register.',
    },
    solution: {
      es: 'Una app Android nativa con arquitectura modular (Hilt + ViewModels + repositorios sobre Firestore) que comparte el estado en tiempo real con el POS web, incorpora escáner de códigos (ZXing), recorte de imágenes con ML Kit para flyers y actualización automática de APK.',
      en: 'A native Android app using modular architecture (Hilt + ViewModels + Firestore repositories) sharing real-time state with the web POS, including ZXing barcode scanning, ML Kit subject segmentation for flyers, and in-app APK updates.',
    },
    features: [
      {
        es: 'Control de inventario en vivo por unidad o peso, con escáner de códigos ZXing y reporte de reposición priorizado por rotación.',
        en: 'Live unit/weight inventory with ZXing barcode scanning and turnover-prioritized restock reports.',
      },
      {
        es: 'Gestión de pedidos, borradores, cobros parciales y seguimiento de estados desde el teléfono.',
        en: 'Order creation, drafts, partial payment updates, and status tracking from mobile.',
      },
      {
        es: 'Cuentas corrientes de clientes con historial de movimientos y resúmenes listos para compartir.',
        en: 'Customer credit ledgers with transaction history and shareable balance summaries.',
      },
      {
        es: 'Promociones, combos y generador de placas comerciales exportables con recorte de fondo via ML Kit.',
        en: 'Promotions, combos, and exportable commercial flyer templates with ML Kit background cutout.',
      },
      {
        es: 'Módulo de caja y finanzas diarias, configuración de parámetros de rotación y actualización in-app de versiones APK.',
        en: 'Daily cashflow/finance module, turnover settings, and in-app APK release updater.',
      },
    ],
    architecture: [
      {
        layer: { es: 'App Android Nativa', en: 'Native Android App' },
        items: ['Kotlin, Jetpack Compose y Material 3', 'Hilt (DI), Navigation Compose y Coroutines'],
      },
      {
        layer: { es: 'Visión y Utilidades', en: 'Vision & Utilities' },
        items: ['ML Kit Subject Segmentation', 'ZXing Barcode Scanner y Coil'],
      },
      {
        layer: { es: 'Nube y Observabilidad', en: 'Cloud & Observability' },
        items: ['Firebase Firestore y Storage (sync con POS web)', 'Crashlytics y Analytics'],
      },
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Hilt', 'Coroutines', 'ML Kit', 'Firebase'],
    inquirySubject: {
      es: 'Consulta por FeliApp — App Android de Gestión',
      en: 'Inquiry about FeliApp — Android Management App',
    },
  },
  {
    slug: 'documed',
    channel: 'DocuMed',
    shortName: 'DocuMed',
    name: {
      es: 'DocuMed — Sistema SaaS por Suscripción',
      en: 'DocuMed — Subscription SaaS Product',
    },
    tagline: {
      es: 'App Android en producción con suscripción paga activa, backend serverless en Firebase Cloud Functions, cobros con MercadoPago SDK, fichas con fotos en la nube y recordatorios por WhatsApp.',
      en: 'Android app in production with an active paying subscriber, serverless Firebase Cloud Functions backend, MercadoPago SDK billing, cloud photo records, and one-tap WhatsApp reminders.',
    },
    sector: {
      es: 'Salud, podología, estética y profesionales independientes',
      en: 'Healthcare, podiatry, aesthetics & independent practitioners',
    },
    model: {
      es: 'Producto SaaS por suscripción mensual',
      en: 'Monthly subscription SaaS product',
    },
    status: {
      es: 'En producción · Suscripción paga activa',
      en: 'Live in production · Active paying subscriber',
    },
    categories: ['saas', 'android'],
    platforms: [
      { es: 'Android (Jetpack Compose)', en: 'Android (Jetpack Compose)' },
      { es: 'Cloud Functions (Node/TS)', en: 'Cloud Functions (Node/TS)' },
      { es: 'MercadoPago SDK', en: 'MercadoPago SDK' },
    ],
    highlightMetrics: [
      {
        label: { es: 'Estado actual', en: 'Current status' },
        value: {
          es: 'Operando en gabinete de podología con suscripción mensual paga',
          en: 'Running in a podiatry practice on an active monthly subscription',
        },
      },
      {
        label: { es: 'Backend y pagos', en: 'Backend & billing' },
        value: {
          es: 'Firebase Cloud Functions (Node.js/TS) e integración con MercadoPago SDK',
          en: 'Firebase Cloud Functions (Node.js/TS) with MercadoPago SDK billing',
        },
      },
    ],
    summary: {
      es: 'Pensado para profesionales que trabajan por turno. Adapta automáticamente la terminología según el rubro (Paciente, Cliente, Alumno o Mascota) e integra agenda, fotos en la nube, saldos y suscripciones.',
      en: 'Built for appointment-based professionals. Automatically adapts terminology by trade (Patient, Client, Student, or Pet) and unifies scheduling, cloud photos, balances, and subscriptions.',
    },
    problem: {
      es: 'En la práctica independiente es habitual gestionar turnos, fotos de seguimiento y saldos pendientes en herramientas separadas, lo que dificulta mantener el historial ordenado y controlar los cobros.',
      en: 'Independent practitioners often manage schedules, progress photos, and unpaid balances across separate tools, making it hard to keep records organized and follow up on overdue balances.',
    },
    solution: {
      es: 'La app Android (Kotlin, Jetpack Compose, Hilt) junto a un backend serverless en Firebase Cloud Functions (Node.js/TypeScript) reúne ficha, agenda con recordatorios de WhatsApp en un toque, historial de fotos respaldado en la nube, cuenta corriente automática y suscripciones con MercadoPago SDK.',
      en: 'The Android app (Kotlin, Jetpack Compose, Hilt) paired with serverless Firebase Cloud Functions (Node.js/TypeScript) brings together records, one-tap WhatsApp reminders, cloud-backed photo logs, automatic client balances, and MercadoPago SDK billing.',
    },
    features: [
      {
        es: 'Terminología adaptable por rubro (salud, podología, estética, fitness o veterinaria) sin configuración compleja.',
        en: 'Configurable terminology by industry (healthcare, podiatry, aesthetics, fitness, or veterinary) out of the box.',
      },
      {
        es: 'Backend serverless en Firebase Cloud Functions (Node.js/TypeScript) para validación de suscripciones y webhooks.',
        en: 'Serverless Firebase Cloud Functions (Node.js/TypeScript) backend for subscription verification and webhooks.',
      },
      {
        es: 'Suscripciones mensuales integradas con MercadoPago SDK y control automático de vigencia.',
        en: 'Monthly subscription billing integrated with MercadoPago SDK and automatic plan validation.',
      },
      {
        es: 'Historial de atención con fotos del antes y después respaldadas en Firebase Storage, separadas de la galería personal.',
        en: 'Visit history with before-and-after photos backed up in Firebase Storage, separate from the personal gallery.',
      },
      {
        es: 'Agenda con envío de recordatorios por WhatsApp en un toque y cuenta corriente automática por persona.',
        en: 'Calendar with one-tap WhatsApp reminders and automatic per-client balance tracking.',
      },
    ],
    architecture: [
      {
        layer: { es: 'Aplicación Android', en: 'Android App' },
        items: ['Kotlin y Jetpack Compose', 'Hilt y Coroutines', 'Arquitectura MVVM'],
      },
      {
        layer: { es: 'Backend Serverless', en: 'Serverless Backend' },
        items: ['Firebase Cloud Functions (Node.js / TypeScript)', 'Firestore, Auth y Storage', 'App Check y Crashlytics'],
      },
      {
        layer: { es: 'Pagos e integraciones', en: 'Billing & Integrations' },
        items: ['MercadoPago SDK', 'Integración con WhatsApp'],
      },
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Hilt', 'Cloud Functions', 'Node.js', 'TypeScript', 'MercadoPago SDK', 'Firebase'],
    inquirySubject: {
      es: 'Consulta por DocuMed',
      en: 'Inquiry about DocuMed',
    },
  },
  {
    slug: 'wholesale-suite',
    hidden: true,
    channel: 'Wholesale',
    shortName: 'Wholesale',
    name: {
      es: 'Wholesale Stock & Order Suite — Fábrica Mayorista',
      en: 'Wholesale Stock & Order Suite — Apparel Factory',
    },
    tagline: {
      es: 'Sistema a medida vendido y en producción: app Android para vendedores y consola de escritorio (Kotlin / Compose Multiplatform) con importación desde Excel, stock por curva de talles y catálogos PDF.',
      en: 'Custom system sold and running in production: Android app for sales reps and Kotlin/Compose Multiplatform desktop console with bulk Excel imports, live size-run inventory, and PDF catalogs.',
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
    platforms: [
      { es: 'Android (Kotlin)', en: 'Android (Kotlin)' },
      { es: 'Escritorio (KMP / Compose MP)', en: 'Desktop (KMP / Compose MP)' },
      { es: 'Excel (Apache POI) y PDF', en: 'Excel (Apache POI) & PDF' },
    ],
    highlightMetrics: [
      {
        label: { es: 'Actualización de stock', en: 'Inventory updates' },
        value: {
          es: 'Importación masiva de artículos desde Excel con Apache POI en segundos',
          en: 'Bulk SKU imports from Excel spreadsheets via Apache POI in seconds',
        },
      },
      {
        label: { es: 'Stock compartido', en: 'Shared inventory' },
        value: {
          es: 'Fábrica y vendedores consultando la misma curva de talles en tiempo real',
          en: 'Factory and field reps viewing the same live size-run stock',
        },
      },
    ],
    summary: {
      es: 'Reemplazó planillas desactualizadas y consultas por WhatsApp mediante una app Android para vendedores conectada con la consola de escritorio de fábrica (KMP / Compose Multiplatform).',
      en: 'Replaced outdated spreadsheets and WhatsApp stock checks with an Android sales app connected live to a factory desktop console built with Kotlin / Compose Multiplatform.',
    },
    problem: {
      es: 'Para confirmar disponibilidad de talle o color los vendedores debían consultar manualmente a fábrica. Los pedidos llegaban sin un formato único, se generaban faltantes y armar catálogos de temporada demandaba varias horas.',
      en: 'Confirming color or size availability required manually messaging the factory. Orders arrived unstructured, out-of-stock runs got oversold, and seasonal catalogs took hours to assemble.',
    },
    solution: {
      es: 'El sistema integra dos aplicaciones sobre Firebase: desde la consola de escritorio (Compose Multiplatform), fábrica importa planillas Excel con Apache POI y controla el estado de cada pedido; desde Android, los vendedores consultan el stock en vivo, cargan pedidos por curva y generan catálogos PDF.',
      en: 'The system integrates two applications over Firebase: on the Compose Multiplatform desktop console, factory staff import Excel sheets via Apache POI and track order stages; on Android, sales reps view live stock, enter size-run orders, and generate PDF catalogs.',
    },
    features: [
      {
        es: 'Consola de escritorio en Kotlin Multiplatform / Compose Multiplatform con importación masiva desde Excel (Apache POI).',
        en: 'Desktop console built with Kotlin Multiplatform / Compose Multiplatform featuring bulk Excel imports via Apache POI.',
      },
      {
        es: 'Consulta en tiempo real por artículo, color y curva de talles: disponible, en producción y por despachar.',
        en: 'Real-time stock lookup by item, color, and size run: available, in production, and awaiting dispatch.',
      },
      {
        es: 'Toma de pedidos mayoristas con curva completa y seguimiento por estado (Pendiente, En proceso, Finalizado).',
        en: 'Wholesale order entry by full size runs with clear status tracking (Pending, In Progress, Completed).',
      },
      {
        es: 'Generación automática de catálogos comerciales en PDF con fotos y precios listos para enviar.',
        en: 'Automated generation of commercial PDF catalogs with photos and pricing ready to share.',
      },
      {
        es: 'Agenda de clientes por vendedor y avisos automáticos ante el ingreso de nuevo stock.',
        en: 'Per-rep customer directory and automatic notifications whenever fresh stock arrives.',
      },
    ],
    architecture: [
      {
        layer: { es: 'App Vendedores', en: 'Sales Rep App' },
        items: ['Android (Kotlin)', 'Generación de catálogos PDF'],
      },
      {
        layer: { es: 'Consola Fábrica', en: 'Factory Console' },
        items: ['Kotlin Multiplatform (KMP)', 'Compose Multiplatform (Escritorio)', 'Apache POI (Importación Excel)'],
      },
      {
        layer: { es: 'Nube y sincronización', en: 'Cloud & Sync' },
        items: ['Firebase Firestore y Auth', 'Actualización en tiempo real'],
      },
    ],
    stack: ['Kotlin', 'KMP', 'Compose Multiplatform', 'Apache POI', 'PDF', 'Firebase'],
    inquirySubject: {
      es: 'Consulta por Wholesale Stock & Order Suite',
      en: 'Inquiry about Wholesale Stock & Order Suite',
    },
  },
  {
    slug: 'pilates-studio',
    channel: 'NanApp',
    shortName: 'NanApp',
    name: {
      es: 'NanApp — Gestión de Estudio de Pilates',
      en: 'NanApp — Pilates Studio Management',
    },
    tagline: {
      es: 'En operación diaria: grilla con cupo fijo por cama, acreditación automática de recuperos por ausencia, control de cuotas, notificaciones diarias programadas y fichas compartibles por WhatsApp.',
      en: 'In daily studio operation: fixed-capacity bed slot grid, automatic make-up credits on absences, tuition control, scheduled daily notifications, and shareable WhatsApp cards.',
    },
    sector: {
      es: 'Estudio de pilates y clases con cupo reducido',
      en: 'Pilates & small-group studio',
    },
    model: {
      es: 'App a medida en operación diaria',
      en: 'Custom app in daily operation',
    },
    status: {
      es: 'En producción · Uso diario',
      en: 'Live in production · Daily operation',
    },
    categories: ['android'],
    platforms: [
      { es: 'Android (Kotlin)', en: 'Android (Kotlin)' },
      { es: 'WorkManager', en: 'WorkManager' },
      { es: 'Firebase y WhatsApp', en: 'Firebase & WhatsApp' },
    ],
    highlightMetrics: [
      {
        label: { es: 'Control de cupos', en: 'Capacity control' },
        value: {
          es: 'Grilla de 5 camas por horario con liberación y recupero automático',
          en: '5-bed slot grid with automatic spot release and make-up credit',
        },
      },
      {
        label: { es: 'Seguimiento diario', en: 'Daily reminders' },
        value: {
          es: 'Notificaciones programadas de vencimientos y tarjeta resumen por WhatsApp',
          en: 'Scheduled renewal alerts and shareable WhatsApp student summary cards',
        },
      },
    ],
    summary: {
      es: 'Centraliza la coordinación de un estudio con cupo fijo de 5 camas por horario: turnos fijos, cambios puntuales, recuperos automáticos, cuotas mensuales, notificaciones programadas y tarjetas para WhatsApp.',
      en: 'Centralizes daily operations for a 5-bed capacity studio: recurring bookings, one-off swaps, automatic make-up credits, monthly tuition tracking, scheduled notifications, and WhatsApp cards.',
    },
    problem: {
      es: 'Llevar de forma manual las ausencias, cambios de horario, camas libres, clases a recuperar y vencimientos mensuales genera superposiciones y consume tiempo administrativo diario.',
      en: 'Manually tracking absences, schedule changes, open beds, owed make-up classes, and monthly tuition renewals creates errors and daily administrative overhead.',
    },
    solution: {
      es: 'La app Android (Kotlin, Firebase y WorkManager) ordena toda la grilla del estudio: al registrar una ausencia se libera la cama y se acredita automáticamente el recupero. Cada mañana notifica vencimientos de cuotas y cumpleaños, y genera una ficha visual lista para compartir por WhatsApp.',
      en: 'The Android app (Kotlin, Firebase, and WorkManager) manages the studio grid: recording an absence immediately frees the bed and credits a make-up class. Every morning scheduled notifications surface due renewals and birthdays, and a single tap generates a WhatsApp summary card.',
    },
    features: [
      {
        es: 'Grilla semanal por horario y cama (cupo fijo de 5 camas) con turnos fijos, cambios puntuales y lugares disponibles.',
        en: 'Weekly slot-and-bed grid (fixed 5-bed capacity) handling recurring bookings, swaps, and open spots.',
      },
      {
        es: 'Acreditación automática de recuperos al registrar una ausencia, liberando el cupo en el acto.',
        en: 'Automatic make-up credits when recording an absence, freeing the spot immediately.',
      },
      {
        es: 'Control de cuotas e historial de pagos por alumno con medio de pago y fecha de próximo vencimiento.',
        en: 'Tuition control and payment history per student including payment method and next due date.',
      },
      {
        es: 'Notificaciones diarias programadas mediante WorkManager para vencimientos del día y cumpleaños.',
        en: 'Scheduled daily notifications via WorkManager for due renewals and student birthdays.',
      },
      {
        es: 'Generación de tarjeta resumen del alumno lista para enviar por WhatsApp.',
        en: 'Automated student summary card ready to share via WhatsApp.',
      },
    ],
    architecture: [
      {
        layer: { es: 'Aplicación Android', en: 'Android Application' },
        items: ['Kotlin y Coroutines', 'WorkManager (alertas programadas)', 'Generación de fichas compartibles'],
      },
      {
        layer: { es: 'Backend en la nube', en: 'Cloud Backend' },
        items: ['Firebase Firestore y Auth', 'Sincronización de agenda y pagos'],
      },
      {
        layer: { es: 'Integraciones', en: 'Integrations' },
        items: ['Compartir ficha directa por WhatsApp'],
      },
    ],
    stack: ['Kotlin', 'Android SDK', 'WorkManager', 'Firebase', 'WhatsApp'],
    inquirySubject: {
      es: 'Consulta por NanApp — Estudio de Pilates',
      en: 'Inquiry about NanApp — Pilates Studio Management',
    },
  },
]

export const projects: Project[] = allProjects.filter((p) => !p.hidden)

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
