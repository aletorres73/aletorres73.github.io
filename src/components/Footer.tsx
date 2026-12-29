import { Link } from 'react-router-dom'
import { Download } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig, publicAsset } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

export function Footer() {
  const { lang, setLang, t } = useLanguage()
  const year = new Date().getFullYear()

  const footerRoutes = [
    { to: '/', label: t(uiCopy.nav.home) },
    { to: '/sobre-mi', label: t(uiCopy.nav.about) },
    { to: '/proyectos', label: t(uiCopy.nav.projects) },
    { to: '/servicios', label: t(uiCopy.nav.services) },
    { to: '/contacto', label: t(uiCopy.nav.contact) },
  ]

  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-surface-subtle)]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--color-line)] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl">
              {siteConfig.brand.name}
            </p>
            <p className="mt-1.5 text-sm text-[var(--color-ink-secondary)]">
              {t(siteConfig.brand.role)} · {t(siteConfig.brand.location)}
            </p>
            <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--color-ink-muted)]" aria-label="Footer">
              {footerRoutes.map((route) => (
                <Link
                  key={route.to}
                  to={route.to}
                  className="transition-colors hover:text-[var(--color-accent)]"
                >
                  {route.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={siteConfig.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-[var(--color-accent)]" />
              LinkedIn
            </a>
            <a
              href={siteConfig.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-[var(--color-accent)]" />
              GitHub
            </a>
            <a
              href={publicAsset(lang === 'es' ? siteConfig.cv.es : siteConfig.cv.en)}
              download
              className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]"
            >
              <Download className="h-3.5 w-3.5 text-[var(--color-accent)]" />
              CV ({lang.toUpperCase()})
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-xs text-[var(--color-ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-[var(--color-ink-secondary)]">
              © {year} {siteConfig.brand.name}. {t(uiCopy.footer.rights)}
            </p>
            <p>{t(uiCopy.footer.note)}</p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="transition-colors hover:text-[var(--color-ink)]"
            >
              {siteConfig.contact.email}
            </a>
            <button
              type="button"
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="cursor-pointer font-mono text-xs text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
            >
              {lang === 'es' ? 'English' : 'Español'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
