import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig, buildWhatsAppUrl, publicAsset } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'
import { EASE_PRECISION, SPRING_INSTRUMENT } from '../lib/motion'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

export function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const navItems = [
    { to: '/', label: t(uiCopy.nav.home) },
    { to: '/sobre-mi', label: t(uiCopy.nav.about) },
    { to: '/proyectos', label: t(uiCopy.nav.projects) },
    { to: '/servicios', label: t(uiCopy.nav.services) },
    { to: '/contacto', label: t(uiCopy.nav.contact) },
  ]

  const isRouteActive = (to: string) => {
    const pathname = location.pathname.replace(/\/+$/, '') || '/'
    if (to === '/') return pathname === '/'
    if (to === '/proyectos') {
      return pathname === '/proyectos' || pathname.startsWith('/proyecto/')
    }
    return pathname === to
  }

  const waHref = buildWhatsAppUrl(t(uiCopy.hero.whatsappGreeting))

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-ground)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3 text-[var(--color-ink)]"
        >
          {siteConfig.brand.logoPath ? (
            <img
              src={publicAsset(siteConfig.brand.logoPath)}
              alt={siteConfig.brand.name}
              className="h-7 w-auto"
            />
          ) : (
            <span className="relative flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-surface)] font-display text-xs font-bold tracking-wider text-[var(--color-ink)] transition-colors group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)]">
              {siteConfig.brand.monogram}
              <span className="absolute right-0.5 bottom-0.5 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            </span>
          )}
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold tracking-tight">
              {siteConfig.brand.name}
            </span>
            <span className="text-[11px] text-[var(--color-ink-muted)]">
              {t(siteConfig.brand.shortRole)}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active = isRouteActive(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`relative rounded-sm px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[var(--color-ink)]'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-surface"
                    transition={SPRING_INSTRUMENT}
                    className="absolute inset-0 rounded-sm bg-[var(--color-surface)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={SPRING_INSTRUMENT}
                    className="absolute right-2 bottom-0 left-2 h-[2px] rounded-full bg-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={siteConfig.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href={siteConfig.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          <div
            className="relative flex items-center rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language"
          >
            {(['es', 'en'] as const).map((code) => {
              const selected = lang === code
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`relative cursor-pointer rounded-[2px] px-2 py-1 uppercase transition-colors ${
                    selected
                      ? 'font-semibold text-[var(--color-ink)]'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="lang-toggle-pill"
                      transition={SPRING_INSTRUMENT}
                      className="absolute inset-0 rounded-[2px] bg-[var(--color-surface-raised)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              )
            })}
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-accent)] px-3.5 py-2 text-xs font-semibold text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-hover)] active:scale-[0.98]"
          >
            {t(uiCopy.nav.whatsappCta)}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--color-ink)]"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-2 text-[var(--color-ink)]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: 'auto',
              opacity: 1,
              transition: { duration: 0.24, ease: EASE_PRECISION },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: { duration: 0.16, ease: EASE_PRECISION },
            }}
            className="overflow-hidden border-t border-[var(--color-line)] bg-[var(--color-ground)] md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navItems.map((item) => {
                const active = isRouteActive(item.to)
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-sm px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'border-l-2 border-[var(--color-accent)] bg-[var(--color-surface)] text-[var(--color-ink)]'
                        : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                    )}
                  </Link>
                )
              })}

              <div className="mt-3 flex items-center gap-2 border-t border-[var(--color-line)] pt-3">
                <a
                  href={siteConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-2 text-xs font-medium text-[var(--color-ink)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-2 text-xs font-medium text-[var(--color-ink)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-sm bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--color-accent-ink)]"
              >
                {t(uiCopy.nav.whatsappCta)}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
