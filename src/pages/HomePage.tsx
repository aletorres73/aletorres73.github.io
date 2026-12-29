import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight, Briefcase, Code2, Download, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { projects } from '../data/projects'
import { siteConfig, buildWhatsAppUrl, publicAsset } from '../data/siteConfig'
import { filterOrder, getFilterLabel, uiCopy, type FilterKey } from '../data/uiCopy'
import { ProductionBench } from '../components/ProductionBench'
import { ProjectCard } from '../components/ProjectCard'
import { AboutSection } from '../components/AboutSection'
import { ServicesSection } from '../components/ServicesSection'
import { TestimonialsSection } from '../components/TestimonialsSection'
import { ContactSection } from '../components/ContactSection'
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons'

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
      <section className="bg-lab-grid relative border-b border-[var(--color-line)] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left narrative & CTAs */}
            <div className="lg:col-span-7">
              <div className="animate-enter flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--color-ink-secondary)]">
                <span className="inline-flex items-center gap-2 font-medium text-[var(--color-ink)]">
                  <span className="animate-signal h-2 w-2 rounded-full bg-[var(--color-signal)]" />
                  {t(siteConfig.brand.availability)}
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--color-ink-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  {t(siteConfig.brand.location)}
                </span>
              </div>

              <h1 className="animate-enter-delay-1 mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-bold text-[var(--color-ink)] sm:text-5xl lg:text-[3.35rem]">
                {t(uiCopy.hero.headline)}
              </h1>

              <p className="animate-enter-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-lg">
                {t(uiCopy.hero.subheadline)}
              </p>

              {/* Primary CTAs */}
              <div className="animate-enter-delay-2 mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#proyectos"
                  className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-hover)]"
                >
                  {t(uiCopy.hero.primaryCta)}
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  {t(uiCopy.hero.secondaryCta)}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Direct social & bilingual CV strip */}
              <div className="animate-enter-delay-2 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--color-ink-secondary)]">
                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--color-ink)]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={siteConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--color-ink)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  <span>GitHub</span>
                </a>
                <span className="text-[var(--color-line-strong)]" aria-hidden="true">
                  |
                </span>
                <a
                  href={publicAsset(siteConfig.cv.es)}
                  download
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <Download className="h-3 w-3 text-[var(--color-accent)]" />
                  CV (ES)
                </a>
                <a
                  href={publicAsset(siteConfig.cv.en)}
                  download
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <Download className="h-3 w-3 text-[var(--color-accent)]" />
                  CV (EN)
                </a>
              </div>
            </div>

            {/* Right interactive 5-project preview */}
            <div className="animate-enter-delay-2 lg:col-span-5">
              <ProductionBench />
            </div>
          </div>

          {/* Two clear conversion paths: Engineering Teams & Custom Business Projects */}
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-16">
            {/* Path 1: Engineering Teams */}
            <div className="flex flex-col justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-line-strong)]">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--color-signal)]">
                  <Code2 className="h-4 w-4" />
                  <span>{t(uiCopy.hero.audienceCards.teams.badge)}</span>
                </div>
                <h2 className="mt-3 font-display text-lg font-semibold text-[var(--color-ink)] sm:text-xl">
                  {t(uiCopy.hero.audienceCards.teams.title)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(uiCopy.hero.audienceCards.teams.description)}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--color-line)] pt-4">
                <a
                  href={publicAsset(siteConfig.cv.es)}
                  download
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  CV (ES)
                </a>
                <a
                  href={publicAsset(siteConfig.cv.en)}
                  download
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  CV (EN)
                </a>
                <a
                  href={siteConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-line)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-line)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Path 2: Businesses & Custom Projects */}
            <div className="flex flex-col justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-line-strong)]">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--color-accent)]">
                  <Briefcase className="h-4 w-4" />
                  <span>{t(uiCopy.hero.audienceCards.clients.badge)}</span>
                </div>
                <h2 className="mt-3 font-display text-lg font-semibold text-[var(--color-ink)] sm:text-xl">
                  {t(uiCopy.hero.audienceCards.clients.title)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(uiCopy.hero.audienceCards.clients.description)}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--color-line)] pt-4">
                <a
                  href="#proyectos"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)]"
                >
                  {t(uiCopy.hero.audienceCards.clients.casesCta)}
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-line)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  {t(uiCopy.hero.audienceCards.clients.demoCta)}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutSection />

      {/* Production Projects */}
      <section id="proyectos" className="scroll-mt-20 border-t border-[var(--color-line)] bg-[var(--color-ground)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight font-bold text-[var(--color-ink)] sm:text-5xl">
                {t(uiCopy.projectsSection.title)}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-secondary)]">
                {t(uiCopy.projectsSection.subtitle)}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Project filters">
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
                    className={`cursor-pointer rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
                      selected
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent)] font-semibold text-[var(--color-accent-ink)]'
                        : 'border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]'
                    }`}
                  >
                    <span>{t(getFilterLabel(key))}</span>
                    <span
                      className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                        selected ? 'text-[var(--color-accent-ink)]/75' : 'text-[var(--color-ink-muted)]'
                      }`}
                    >
                      {count}
                    </span>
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
      <ContactSection />
    </>
  )
}
