export type Language = 'es' | 'en'

export interface LocalizedText {
  es: string
  en: string
}

export type DeviceFrame = 'phone' | 'desktop' | 'browser' | 'plain'

export type MediaItem =
  | {
      type: 'image'
      /** Ruta relativa dentro de public/, ej: 'media/documed/agenda.png' */
      src: string
      alt: LocalizedText
      caption?: LocalizedText
      device?: DeviceFrame
    }
  | {
      type: 'video'
      /** Ruta relativa dentro de public/, ej: 'media/documed/demo.mp4' */
      src: string
      poster?: string
      caption?: LocalizedText
      device?: DeviceFrame
    }
  | {
      type: 'embed'
      /** URL de embed (YouTube, Loom, Vimeo) */
      url: string
      title: LocalizedText
      caption?: LocalizedText
      device?: DeviceFrame
    }

export type ProjectCategory = 'saas' | 'android' | 'multiplatform'

export interface ProjectArchitectureLayer {
  layer: LocalizedText
  items: string[]
}

export interface Project {
  slug: string
  hidden?: boolean
  channel: string
  shortName: string
  name: LocalizedText
  tagline: LocalizedText
  sector: LocalizedText
  model: LocalizedText
  status: LocalizedText
  categories: ProjectCategory[]
  platforms: LocalizedText[]
  highlightMetrics: {
    label: LocalizedText
    value: LocalizedText
  }[]
  summary: LocalizedText
  problem: LocalizedText
  solution: LocalizedText
  features: LocalizedText[]
  architecture: ProjectArchitectureLayer[]
  stack: string[]
  inquirySubject: LocalizedText
}

export interface ServiceItem {
  tag: LocalizedText
  title: LocalizedText
  description: LocalizedText
  deliverables: LocalizedText[]
}

export interface ExperienceItem {
  period: LocalizedText
  role: LocalizedText
  company: string
  type: 'software' | 'engineering' | 'education'
  summary: LocalizedText
  highlights: LocalizedText[]
}

export interface StackCategory {
  label: LocalizedText
  items: string[]
}

export interface Testimonial {
  id: string
  quote: LocalizedText
  author: string
  role: LocalizedText
  projectSlug?: string
}
