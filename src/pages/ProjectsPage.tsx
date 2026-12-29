import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext'
import { projects } from '../data/projects'
import { filterOrder, getFilterLabel, uiCopy, type FilterKey } from '../data/uiCopy'
import { ProjectCard } from '../components/ProjectCard'
import { ViewStepper } from '../components/PageTransition'
import { EASE_PRECISION, SPRING_INSTRUMENT, SPRING_LAYOUT } from '../lib/motion'

export function ProjectsPage() {
  const { t } = useLanguage()
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter))

  return (
    <>
      <section className="bg-[var(--color-ground)] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-line)] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="font-display text-3xl leading-tight font-bold text-[var(--color-ink)] sm:text-5xl">
                {t(uiCopy.projectsSection.title)}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-secondary)]">
                {t(uiCopy.projectsSection.subtitle)}
              </p>
            </div>

            <div
              className="flex flex-wrap gap-1.5"
              role="tablist"
              aria-label={t(uiCopy.projectsSection.title)}
            >
              {filterOrder.map((key) => {
                const selected = activeFilter === key
                const count =
                  key === 'all'
                    ? projects.length
                    : projects.filter((p) => p.categories.includes(key)).length
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(key)}
                    className={`relative cursor-pointer rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
                      selected
                        ? 'border-[var(--color-accent)] font-semibold text-[var(--color-accent-ink)]'
                        : 'border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={SPRING_INSTRUMENT}
                        className="absolute inset-0 rounded-[2px] bg-[var(--color-accent)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{t(getFilterLabel(key))}</span>
                    <span
                      className={`relative z-10 ml-1.5 font-mono text-[11px] tabular-nums ${
                        selected
                          ? 'text-[var(--color-accent-ink)]/75'
                          : 'text-[var(--color-ink-muted)]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <LayoutGroup>
            <motion.div layout className="mt-10 space-y-6">
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.3,
                        delay: Math.min(index * 0.04, 0.16),
                        ease: EASE_PRECISION,
                        layout: SPRING_LAYOUT,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.985,
                      transition: { duration: 0.16, ease: EASE_PRECISION },
                    }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
        </div>
      </section>

      <ViewStepper
        prev={{ to: '/sobre-mi', label: uiCopy.nav.about }}
        next={{ to: '/servicios', label: uiCopy.nav.services }}
      />
    </>
  )
}
