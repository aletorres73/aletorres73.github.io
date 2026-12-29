import type { Transition, Variants } from 'motion/react'

/**
 * Precision Engineering motion tokens.
 * Calibrated deceleration curves, zero bouncy overshoot, GPU-only transforms.
 */
export const EASE_PRECISION: [number, number, number, number] = [0.22, 1, 0.36, 1]
export const EASE_EXIT: [number, number, number, number] = [0.4, 0, 1, 1]

export const SPRING_INSTRUMENT: Transition = {
  type: 'spring',
  stiffness: 480,
  damping: 36,
  mass: 0.75,
}

export const SPRING_LAYOUT: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 34,
  mass: 0.85,
}

export interface RouteMeta {
  path: string
  order: number
}

export const PRIMARY_ROUTES = [
  '/',
  '/sobre-mi',
  '/proyectos',
  '/servicios',
  '/contacto',
] as const

export type PrimaryRoutePath = (typeof PRIMARY_ROUTES)[number]

export function getRouteOrder(pathname: string): number {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (normalized.startsWith('/proyecto/')) return 2.5
  const idx = PRIMARY_ROUTES.indexOf(normalized as PrimaryRoutePath)
  return idx === -1 ? 0 : idx
}

export type TransitionKind = 'forward' | 'backward' | 'drill-in' | 'drill-out' | 'fade'

export function resolveTransitionKind(fromPath: string, toPath: string): TransitionKind {
  const from = fromPath.replace(/\/+$/, '') || '/'
  const to = toPath.replace(/\/+$/, '') || '/'
  if (from === to) return 'fade'

  const fromIsDetail = from.startsWith('/proyecto/')
  const toIsDetail = to.startsWith('/proyecto/')

  if (!fromIsDetail && toIsDetail) return 'drill-in'
  if (fromIsDetail && !toIsDetail) return 'drill-out'
  if (fromIsDetail && toIsDetail) return 'forward'

  return getRouteOrder(to) >= getRouteOrder(from) ? 'forward' : 'backward'
}

export const pageVariants: Variants = {
  initial: (kind: TransitionKind) => {
    if (kind === 'drill-in') {
      return { opacity: 0, y: 18, scale: 0.99 }
    }
    if (kind === 'drill-out') {
      return { opacity: 0, y: -12, scale: 0.995 }
    }
    if (kind === 'backward') {
      return { opacity: 0, x: -24 }
    }
    if (kind === 'forward') {
      return { opacity: 0, x: 24 }
    }
    return { opacity: 0, y: 10 }
  },
  animate: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: EASE_PRECISION,
    },
  },
  exit: (kind: TransitionKind) => {
    if (kind === 'drill-in') {
      return {
        opacity: 0,
        y: -10,
        scale: 0.995,
        transition: { duration: 0.16, ease: EASE_EXIT },
      }
    }
    if (kind === 'drill-out') {
      return {
        opacity: 0,
        y: 14,
        transition: { duration: 0.16, ease: EASE_EXIT },
      }
    }
    if (kind === 'backward') {
      return {
        opacity: 0,
        x: 20,
        transition: { duration: 0.16, ease: EASE_EXIT },
      }
    }
    if (kind === 'forward') {
      return {
        opacity: 0,
        x: -20,
        transition: { duration: 0.16, ease: EASE_EXIT },
      }
    }
    return {
      opacity: 0,
      transition: { duration: 0.15, ease: EASE_EXIT },
    }
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.04,
    },
  },
}

export const staggerFastContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02,
    },
  },
}

export const revealItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.34,
      ease: EASE_PRECISION,
    },
  },
}

export const revealSubtle: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      ease: EASE_PRECISION,
    },
  },
}

export const tapMicro = {
  scale: 0.985,
  transition: { duration: 0.1 },
}
