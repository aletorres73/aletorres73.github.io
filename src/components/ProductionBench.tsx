import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Cpu, Layers } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { projects } from '../data/projects'
import { uiCopy } from '../data/uiCopy'
import { EASE_PRECISION, SPRING_INSTRUMENT } from '../lib/motion'

const WAVEFORM_PATHS: Record<string, string> = {
  'mdc-sales':
    'M0 20 L22 20 L30 8 L38 28 L46 14 L54 20 L84 20 L92 6 L100 30 L108 16 L116 20 L160 20 L168 10 L176 26 L184 20 L240 20',
  'retail-pos':
    'M0 22 L18 22 L18 10 L42 10 L42 22 L66 22 L66 8 L96 8 L96 22 L120 22 L120 12 L152 12 L152 22 L184 22 L184 10 L212 10 L212 22 L240 22',
  'feliapp-android':
    'M0 22 L20 22 L28 14 L38 14 L46 22 L72 22 L80 6 L92 6 L100 22 L128 22 L136 11 L150 11 L158 22 L186 22 L194 9 L208 9 L216 22 L240 22',
  documed:
    'M0 20 Q15 6, 30 20 T60 20 T90 20 T120 20 T150 20 T180 20 T210 20 T240 20',
  'wholesale-suite':
    'M0 24 L28 24 L40 12 L68 12 L80 24 L112 24 L124 8 L156 8 L168 24 L196 24 L208 14 L240 14',
  'pilates-studio':
    'M0 20 C20 20, 24 8, 44 8 C64 8, 68 28, 88 28 C108 28, 112 10, 132 10 C152 10, 156 26, 176 26 C196 26, 200 14, 220 14 L240 14',
}

export function ProductionBench() {
  const { t } = useLanguage()
  const [selectedSlug, setSelectedSlug] = useState(projects[0].slug)
  const active = projects.find((p) => p.slug === selectedSlug) ?? projects[0]
  const wavePath = WAVEFORM_PATHS[active.slug] ?? WAVEFORM_PATHS['mdc-sales']

  return (
    <div
      data-ui="production-bench"
      className="overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)]"
    >
      {/* Top header */}
      <div className="flex items-center justify-between border-b border-[var(--color-line)] bg-[var(--color-surface-subtle)] px-4 py-3">
        <span className="text-xs font-medium text-[var(--color-ink)]">
          {t(uiCopy.hero.benchHeader)}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-signal-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--color-signal)]">
          <span className="animate-signal h-1.5 w-1.5 rounded-full bg-[var(--color-signal)]" />
          {t(uiCopy.hero.benchBadge)}
        </span>
      </div>

      {/* 6-project selector */}
      <div
        className="grid grid-cols-3 border-b border-[var(--color-line)] bg-[var(--color-ground)] sm:grid-cols-6"
        role="tablist"
        aria-label={t(uiCopy.hero.benchHeader)}
      >
        {projects.map((project) => {
          const isSelected = project.slug === active.slug
          return (
            <button
              key={project.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedSlug(project.slug)}
              className={`relative cursor-pointer border-r border-[var(--color-line)] px-2 py-3 text-center transition-colors last:border-r-0 ${
                isSelected
                  ? 'bg-[var(--color-surface-raised)] text-[var(--color-ink)]'
                  : 'text-[var(--color-ink-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-ink-secondary)]'
              }`}
            >
              <span className="relative z-10 block truncate text-[11px] font-medium">
                {project.shortName}
              </span>
              {isSelected && (
                <motion.span
                  layoutId="bench-active-bar"
                  transition={SPRING_INSTRUMENT}
                  className="absolute right-0 bottom-0 left-0 h-0.5 bg-[var(--color-accent)]"
                  aria-hidden="true"
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Active project readout */}
      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 6 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.22, ease: EASE_PRECISION },
            }}
            exit={{
              opacity: 0,
              y: -5,
              transition: { duration: 0.12, ease: EASE_PRECISION },
            }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[var(--color-accent)]">
                  {t(active.sector)}
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold text-[var(--color-ink)] sm:text-2xl">
                  {active.shortName}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-signal-soft)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-signal)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-signal)]" />
                {t(active.status)}
              </span>
            </div>

            {/* Technical platform oscilloscope readout */}
            <div className="mt-4 overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] px-3 py-2.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-[var(--color-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-3 w-3 text-[var(--color-accent)]" />
                  {active.platforms.map((p) => t(p)).join(' · ')}
                </span>
              </div>
              <svg
                viewBox="0 0 240 36"
                className="mt-2 h-8 w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line
                  x1="0"
                  y1="18"
                  x2="240"
                  y2="18"
                  stroke="rgba(166, 177, 184, 0.14)"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <motion.path
                  key={active.slug}
                  d={wavePath}
                  fill="none"
                  stroke="var(--color-signal)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.35 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.45, ease: EASE_PRECISION }}
                />
              </svg>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              {t(active.summary)}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {active.stack.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm bg-[var(--color-surface-raised)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--color-line)] pt-4">
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
                <Layers className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                {t(active.model)}
              </span>
              <Link
                to={`/proyecto/${active.slug}`}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
              >
                {t(uiCopy.hero.benchOpenCase)}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
