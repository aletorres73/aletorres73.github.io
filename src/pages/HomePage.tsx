import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Briefcase, Code2, Download, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig, buildWhatsAppUrl, publicAsset } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'
import { ProductionBench } from '../components/ProductionBench'
import { ViewStepper } from '../components/PageTransition'
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons'
import { revealItem, staggerContainer } from '../lib/motion'

export function HomePage() {
  const { t } = useLanguage()
  const waHref = buildWhatsAppUrl(t(uiCopy.hero.whatsappGreeting))

  return (
    <>
      {/* Focused Hero Stage */}
      <section className="bg-lab-grid relative py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            {/* Left narrative & CTAs */}
            <div className="lg:col-span-7">
              <motion.div
                variants={revealItem}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--color-ink-secondary)]"
              >
                <span className="inline-flex items-center gap-2 font-medium text-[var(--color-ink)]">
                  <span className="animate-signal h-2 w-2 rounded-full bg-[var(--color-signal)]" />
                  {t(siteConfig.brand.availability)}
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--color-ink-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  {t(siteConfig.brand.location)}
                </span>
              </motion.div>

              <motion.h1
                variants={revealItem}
                className="mt-6 max-w-2xl font-display text-4xl leading-[1.06] font-bold text-[var(--color-ink)] sm:text-5xl lg:text-[3.35rem]"
              >
                {t(uiCopy.hero.headline)}
              </motion.h1>

              <motion.p
                variants={revealItem}
                className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-lg"
              >
                {t(uiCopy.hero.subheadline)}
              </motion.p>

              {/* Primary CTAs */}
              <motion.div
                variants={revealItem}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <Link
                  to="/proyectos"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[var(--color-accent-ink)] transition-all duration-200 hover:bg-[var(--color-accent-hover)] active:scale-[0.985]"
                >
                  {t(uiCopy.hero.primaryCta)}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  to="/contacto"
                  className="group inline-flex items-center gap-2 rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-ink)] transition-all duration-200 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] active:scale-[0.985]"
                >
                  {t(uiCopy.hero.secondaryCta)}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>

              {/* Direct social & bilingual CV strip */}
              <motion.div
                variants={revealItem}
                className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--color-ink-secondary)]"
              >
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
              </motion.div>
            </div>

            {/* Right interactive 5-project oscilloscope readout */}
            <motion.div variants={revealItem} className="lg:col-span-5">
              <ProductionBench />
            </motion.div>
          </motion.div>

          {/* Two clear conversion paths: Engineering Teams & Custom Business Projects */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-14"
          >
            {/* Path 1: Engineering Teams */}
            <motion.div
              variants={revealItem}
              className="flex flex-col justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-line-strong)]"
            >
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
                <Link
                  to="/sobre-mi"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)]"
                >
                  {t(uiCopy.nav.about)}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={publicAsset(siteConfig.cv.es)}
                  download
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-line)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  CV (ES)
                </a>
                <a
                  href={publicAsset(siteConfig.cv.en)}
                  download
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-line)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]"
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
              </div>
            </motion.div>

            {/* Path 2: Businesses & Custom Projects */}
            <motion.div
              variants={revealItem}
              className="flex flex-col justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-line-strong)]"
            >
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
                <Link
                  to="/proyectos"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)]"
                >
                  {t(uiCopy.hero.audienceCards.clients.casesCta)}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/servicios"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-line)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]"
                >
                  {t(uiCopy.nav.services)}
                </Link>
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
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ViewStepper
        next={{ to: '/sobre-mi', label: uiCopy.nav.about }}
      />
    </>
  )
}
