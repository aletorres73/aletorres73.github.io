import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig, buildWhatsAppUrl, publicAsset } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

export function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { id: 'sobre-mi', label: t(uiCopy.nav.about) },
    { id: 'proyectos', label: t(uiCopy.nav.projects) },
    { id: 'servicios', label: t(uiCopy.nav.services) },
    { id: 'contacto', label: t(uiCopy.nav.contact) },
  ]

  const handleSectionClick = (sectionId: string) => {
    setMenuOpen(false)
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`)
      return
    }
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const waHref = buildWhatsAppUrl(t(uiCopy.hero.whatsappGreeting))

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-ground)]/95 backdrop-blur-sm">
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

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSectionClick(item.id)}
              className="cursor-pointer text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink)]"
            >
              {item.label}
            </button>
          ))}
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
            className="flex items-center rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => setLang('es')}
              className={`cursor-pointer rounded-[2px] px-2 py-1 transition-colors ${
                lang === 'es'
                  ? 'bg-[var(--color-surface-raised)] font-semibold text-[var(--color-ink)]'
                  : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`cursor-pointer rounded-[2px] px-2 py-1 transition-colors ${
                lang === 'en'
                  ? 'bg-[var(--color-surface-raised)] font-semibold text-[var(--color-ink)]'
                  : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-accent)] px-3.5 py-2 text-xs font-semibold text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-hover)]"
          >
            {t(uiCopy.nav.whatsappCta)}
            <ArrowUpRight className="h-3.5 w-3.5" />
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
            className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-2 text-[var(--color-ink)]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--color-line)] bg-[var(--color-ground)] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionClick(item.id)}
                className="py-1.5 text-left text-sm font-medium text-[var(--color-ink)]"
              >
                {item.label}
              </button>
            ))}

            <div className="mt-2 flex items-center gap-2 border-t border-[var(--color-line)] pt-3">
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
              className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--color-accent-ink)]"
            >
              {t(uiCopy.nav.whatsappCta)}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
