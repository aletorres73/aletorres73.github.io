import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { projects } from '../data/projects'
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig'
import { filterOrder, getFilterLabel, uiCopy, type FilterKey } from '../data/uiCopy'
import { ProjectCard } from '../components/ProjectCard'
import { ServicesSection } from '../components/ServicesSection'
import { TestimonialsSection } from '../components/TestimonialsSection'
import { AboutSection } from '../components/AboutSection'
import { ContactSection } from '../components/ContactSection'

export function HomePage() {
  const { t } = useLanguage()
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60)
      }
    }
  }, [location.hash])

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter))

  const waHref = buildWhatsAppUrl(t(uiCopy.hero.whatsappGreeting))

  return (
    <>
      {/* Hero */}
      <section className="py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--color-ink-secondary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
            <span>{t(siteConfig.brand.availability)}</span>
            <span className="hidden text-[var(--color-ink-muted)] sm:inline">
              · {t(siteConfig.brand.location)}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-5xl leading-[1.03] text-[var(--color-ink)] sm:text-6xl lg:text-7xl">
                {t(uiCopy.hero.headline)}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-lg">
                {t(uiCopy.hero.subheadline)}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#proyectos"
                  className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-ink)] px-5 py-3 text-sm font-medium text-[var(--color-paper)] transition-colors hover:bg-[var(--color-accent)]"
                >
                  {t(uiCopy.hero.primaryCta)}
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
                >
                  {t(uiCopy.hero.secondaryCta)}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                  {t(uiCopy.hero.quickIndexLabel)}
                </span>
                <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                  0{projects.length}
                </span>
              </div>
              <ul className="divide-y divide-[var(--color-line)] border-b border-[var(--color-line)]">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      to={`/proyecto/${project.slug}`}
                      className="group flex items-start justify-between gap-4 py-3 transition-colors"
                    >
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                          {project.index}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
                            {t(project.name)}
                          </p>
                          <p className="truncate text-xs text-[var(--color-ink-muted)]">
                            {t(project.sector)}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-accent)]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="proyectos" className="scroll-mt-20 border-t border-[var(--color-line)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
              {t(uiCopy.projectsSection.title)}
            </h2>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Project filters">
              {filterOrder.map((key) => {
                const selected = activeFilter === key
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(key)}
                    className={`cursor-pointer rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                      selected
                        ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]'
                        : 'border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:border-[var(--color-ink)]'
                    }`}
                  >
                    {t(getFilterLabel(key))}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 space-y-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <ServicesSection />
      <TestimonialsSection />
      <AboutSection />
      <ContactSection />
    </>
  )
}
