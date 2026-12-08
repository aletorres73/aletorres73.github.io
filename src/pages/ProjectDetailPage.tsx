import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Mail, MessageSquare } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getProjectBySlug, projects } from '../data/projects'
import { buildMailtoUrl, buildWhatsAppUrl } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'
import { MediaShowcase } from '../components/MediaShowcase'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { lang, t } = useLanguage()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [slug])

  const project = slug ? getProjectBySlug(slug) : undefined

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-28 text-center sm:px-8">
        <h1 className="font-display text-4xl text-[var(--color-ink)]">
          {t(uiCopy.projectDetail.notFoundTitle)}
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[var(--color-ink)] px-5 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {t(uiCopy.projectDetail.notFoundCta)}
        </Link>
      </div>
    )
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug)
  const prevProject = projects[(currentIdx - 1 + projects.length) % projects.length]
  const nextProject = projects[(currentIdx + 1) % projects.length]

  const inquiryMsg =
    lang === 'es'
      ? `Hola Alejandro, vi el proyecto "${project.name.es}" en tu portfolio y me gustaría coordinar una demo o consultar por algo similar.`
      : `Hi Alejandro, I saw "${project.name.en}" in your portfolio and would like to schedule a walkthrough or discuss a similar project.`

  const waHref = buildWhatsAppUrl(inquiryMsg)
  const mailHref = buildMailtoUrl(t(project.inquirySubject), inquiryMsg)

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link
          to="/#proyectos"
          className="inline-flex items-center gap-2 font-mono text-xs text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t(uiCopy.projectDetail.backToProjects)}
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-[var(--color-line)] pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[var(--color-ink-muted)]">{project.index}</span>
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-accent-soft)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              {t(project.status)}
            </span>
          </div>

          <h1 className="mt-4 font-display text-4xl leading-[1.08] text-[var(--color-ink)] sm:text-6xl">
            {t(project.name)}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--color-ink-secondary)]">
            {t(project.tagline)}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
                {t(uiCopy.projectDetail.sector)}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                {t(project.sector)}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
                {t(uiCopy.projectDetail.model)}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                {t(project.model)}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
                {t(uiCopy.projectDetail.platforms)}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                {project.platforms.join(' · ')}
              </dd>
            </div>
          </dl>

          {project.highlightMetrics.length > 0 && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.highlightMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="rounded-md border border-[var(--color-line)] bg-[var(--color-accent-soft)]/50 px-5 py-3.5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent)]">
                    {t(metric.label)}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                    {t(metric.value)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </header>

        {/* Media / Interactive Demo */}
        <section className="mt-10" aria-label={t(uiCopy.projectDetail.mediaGalleryLabel)}>
          <MediaShowcase slug={project.slug} />
        </section>

        {/* Problem & Solution */}
        <section className="mt-14 grid grid-cols-1 gap-8 border-b border-[var(--color-line)] pb-14 md:grid-cols-2">
          <div className="rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
              {t(uiCopy.projectDetail.problemTitle)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
              {t(project.problem)}
            </p>
          </div>

          <div className="rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-accent)]">
              {t(uiCopy.projectDetail.solutionTitle)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
              {t(project.solution)}
            </p>
          </div>
        </section>

        {/* Key Features */}
        <section className="mt-14 border-b border-[var(--color-line)] pb-14">
          <h2 className="font-display text-3xl text-[var(--color-ink)] sm:text-4xl">
            {t(uiCopy.projectDetail.featuresTitle)}
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.features.map((feature, idx) => (
              <li
                key={idx}
                className="flex gap-3.5 rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-5"
              >
                <span className="font-mono text-xs text-[var(--color-accent)]">
                  0{idx + 1}
                </span>
                <span className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(feature)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Collapsible High-Level Technical Overview */}
        <section className="mt-10">
          <details className="group rounded-md border border-[var(--color-line)] bg-[var(--color-surface)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-[var(--color-paper)]/60">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--color-ink)]">
                  {t(uiCopy.projectDetail.architectureTitle)}
                </p>
                <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                  {t(uiCopy.projectDetail.architectureHint)}
                </p>
              </div>
              <ChevronDown className="h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition-transform group-open:rotate-180" />
            </summary>

            <div className="grid grid-cols-1 gap-4 border-t border-[var(--color-line)] p-6 md:grid-cols-3">
              {project.architecture.map((layer, idx) => (
                <div
                  key={idx}
                  className="rounded-sm border border-[var(--color-line)] bg-[var(--color-paper)] p-4"
                >
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-muted)]">
                    {t(layer.layer)}
                  </h3>
                  <ul className="mt-2.5 space-y-1 text-sm text-[var(--color-ink)]">
                    {layer.items.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </section>

        {/* Contextual CTA */}
        <section className="mt-12 rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-7 sm:p-10">
          <h2 className="font-display text-3xl text-[var(--color-ink)] sm:text-4xl">
            {t(uiCopy.projectDetail.ctaTitle)}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
            {t(uiCopy.projectDetail.ctaText)}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              <MessageSquare className="h-4 w-4" />
              {t(uiCopy.projectDetail.ctaWhatsApp)}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={mailHref}
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-line)] bg-[var(--color-paper)] px-5 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
            >
              <Mail className="h-4 w-4" />
              {t(uiCopy.projectDetail.ctaEmail)}
            </a>
          </div>
        </section>

        {/* Prev / Next Navigation */}
        <nav
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
          aria-label="Project navigation"
        >
          <Link
            to={`/proyecto/${prevProject.slug}`}
            className="group rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-ink)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-muted)]">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t(uiCopy.projectDetail.prevProject)}
            </span>
            <p className="mt-2 font-display text-2xl text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
              {t(prevProject.name)}
            </p>
          </Link>

          <Link
            to={`/proyecto/${nextProject.slug}`}
            className="group rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-5 text-left transition-colors hover:border-[var(--color-ink)] sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-muted)]">
              {t(uiCopy.projectDetail.nextProject)}
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="mt-2 font-display text-2xl text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
              {t(nextProject.name)}
            </p>
          </Link>
        </nav>
      </div>
    </article>
  )
}
