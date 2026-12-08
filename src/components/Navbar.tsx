import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig, buildWhatsAppUrl, publicAsset } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'

export function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { id: 'proyectos', label: t(uiCopy.nav.projects) },
    { id: 'servicios', label: t(uiCopy.nav.services) },
    { id: 'sobre-mi', label: t(uiCopy.nav.about) },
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
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-paper)]/90 backdrop-blur-md">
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
            <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--color-ink)] bg-[var(--color-ink)] font-mono text-xs font-medium tracking-wider text-[var(--color-paper)] transition-colors group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)]">
              {siteConfig.brand.monogram}
            </span>
          )}
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight">{siteConfig.brand.name}</span>
            <span className="text-[11px] text-[var(--color-ink-muted)]">
              {t(siteConfig.brand.role)}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSectionClick(item.id)}
              className="cursor-pointer text-sm text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink)]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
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
                  ? 'bg-[var(--color-ink)] text-[var(--color-paper)]'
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
                  ? 'bg-[var(--color-ink)] text-[var(--color-paper)]'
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
            className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-accent)] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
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
        <div className="border-t border-[var(--color-line)] bg-[var(--color-paper)] px-5 py-4 md:hidden">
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
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-sm bg-[var(--color-accent)] px-4 py-2.5 text-sm font-medium text-white"
            >
              {t(uiCopy.hero.secondaryCta)}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
