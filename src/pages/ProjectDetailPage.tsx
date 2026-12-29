import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Cpu, Mail, MessageSquare } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getProjectBySlug, projects } from '../data/projects'
import { buildMailtoUrl, buildWhatsAppUrl } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'
import { revealSubtle, staggerFastContainer } from '../lib/motion'
import { MediaShowcase } from '../components/MediaShowcase'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { lang, t } = useLanguage()

  const project = slug ? getProjectBySlug(slug) : undefined

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-28 text-center sm:px-8">
        <h1 className="font-display text-4xl font-bold text-[var(--color-ink)]">
          {t(uiCopy.projectDetail.notFoundTitle)}
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-ink)]"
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
      ? `Hola Alejandro, vi "${project.name.es}" en tu portfolio y me gustaría coordinar una demo o conversar sobre el proyecto.`
      : `Hi Alejandro, I saw "${project.name.en}" in your portfolio and would like to schedule a walkthrough or discuss it.`

  const waHref = buildWhatsAppUrl(inquiryMsg)
  const mailHref = buildMailtoUrl(t(project.inquirySubject), inquiryMsg)

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link
          to="/proyectos"
          className="group inline-flex items-center gap-2 text-xs font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          {t(uiCopy.projectDetail.backToProjects)}
        </Link>

        {/* Header */}
        <motion.header
          variants={staggerFastContainer}
          initial="hidden"
          animate="visible"
          className="mt-8 border-b border-[var(--color-line)] pb-10"
        >
          <motion.div variants={revealSubtle} className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-signal-soft)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-signal)]">
              <span className="animate-signal h-1.5 w-1.5 rounded-full bg-[var(--color-signal)]" />
              {t(project.status)}
            </span>
            <span className="text-xs text-[var(--color-ink-muted)]">{t(project.sector)}</span>
          </motion.div>

          <motion.h1
            variants={revealSubtle}
            className="mt-4 font-display text-3xl leading-[1.08] font-bold text-[var(--color-ink)] sm:text-5xl"
          >
            {t(project.name)}
          </motion.h1>
          <motion.p
            variants={revealSubtle}
            className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-lg"
          >
            {t(project.tagline)}
          </motion.p>

          {/* Tech stack pills right in the header for recruiters/tech leads */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-sm bg-[var(--color-surface-raised)] px-2.5 py-1 font-mono text-xs text-[var(--color-ink)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <dl className="mt-7 grid grid-cols-1 gap-4 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-5 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-[var(--color-ink-muted)]">
                {t(uiCopy.projectDetail.sector)}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                {t(project.sector)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--color-ink-muted)]">
                {t(uiCopy.projectDetail.model)}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                {t(project.model)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--color-ink-muted)]">
                {t(uiCopy.projectDetail.platforms)}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                {project.platforms.map((p) => t(p)).join(' · ')}
              </dd>
            </div>
          </dl>

          {project.highlightMetrics.length > 0 && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.highlightMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="rounded-sm border border-[var(--color-line)] border-l-2 border-l-[var(--color-accent)] bg-[var(--color-surface)] px-5 py-4"
                >
                  <p className="text-xs font-medium text-[var(--color-accent)]">
                    {t(metric.label)}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                    {t(metric.value)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </motion.header>

        {/* Media / Interactive Demo */}
        <section className="mt-10" aria-label={t(uiCopy.projectDetail.mediaGalleryLabel)}>
          <MediaShowcase slug={project.slug} />
        </section>

        {/* Problem & Solution */}
        <section className="mt-14 grid grid-cols-1 gap-6 border-b border-[var(--color-line)] pb-14 md:grid-cols-2">
          <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-7">
            <h2 className="font-display text-lg font-semibold text-[var(--color-ink-muted)]">
              {t(uiCopy.projectDetail.problemTitle)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
              {t(project.problem)}
            </p>
          </div>

          <div className="rounded-sm border border-[var(--color-line)] border-t-2 border-t-[var(--color-signal)] bg-[var(--color-surface)] p-6 sm:p-7">
            <h2 className="font-display text-lg font-semibold text-[var(--color-signal)]">
              {t(uiCopy.projectDetail.solutionTitle)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
              {t(project.solution)}
            </p>
          </div>
        </section>

        {/* Key Features */}
        <section className="mt-14 border-b border-[var(--color-line)] pb-14">
          <h2 className="font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
            {t(uiCopy.projectDetail.featuresTitle)}
          </h2>
          <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.features.map((feature, idx) => (
              <li
                key={idx}
                className="flex gap-3.5 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-5"
              >
                <span className="font-mono text-xs font-semibold text-[var(--color-accent)] tabular-nums">
                  0{idx + 1}
                </span>
                <span className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(feature)}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* Technical Architecture — Open and visible by default */}
        <section className="mt-14">
          <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                <Cpu className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
                  {t(uiCopy.projectDetail.architectureTitle)}
                </h2>
                <p className="mt-1 text-xs text-[var(--color-ink-muted)] sm:text-sm">
                  {t(uiCopy.projectDetail.architectureHint)}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {project.architecture.map((layer, idx) => (
                <div
                  key={idx}
                  className="rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] p-4"
                >
                  <h3 className="font-mono text-xs font-medium text-[var(--color-accent)]">
                    {t(layer.layer)}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-[var(--color-ink)]">
                    {layer.items.map((tech) => (
                      <li key={tech} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-signal)]" />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contextual CTA */}
        <section className="mt-12 rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-surface)] p-7 sm:p-10">
          <h2 className="font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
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
              className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              <MessageSquare className="h-4 w-4" />
              {t(uiCopy.projectDetail.ctaWhatsApp)}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={mailHref}
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-surface-raised)] px-5 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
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
            className="group rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-accent)]"
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
              <ArrowLeft className="h-3.5 w-3.5" />
              {t(uiCopy.projectDetail.prevProject)}
            </span>
            <p className="mt-2 font-display text-lg font-semibold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)] sm:text-xl">
              {t(prevProject.name)}
            </p>
          </Link>

          <Link
            to={`/proyecto/${nextProject.slug}`}
            className="group rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-5 text-left transition-colors hover:border-[var(--color-accent)] sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
              {t(uiCopy.projectDetail.nextProject)}
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="mt-2 font-display text-lg font-semibold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)] sm:text-xl">
              {t(nextProject.name)}
            </p>
          </Link>
        </nav>
      </div>
    </article>
  )
}
