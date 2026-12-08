import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'

export function Footer() {
  const { lang, setLang, t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-paper)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-xs text-[var(--color-ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="space-y-1">
          <p className="text-[var(--color-ink-secondary)]">
            © {year} {siteConfig.brand.name} · {t(siteConfig.brand.role)}. {t(uiCopy.footer.rights)}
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
            className="cursor-pointer font-mono uppercase tracking-wider text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
          >
            {lang === 'es' ? 'English' : 'Español'}
          </button>
        </div>
      </div>
    </footer>
  )
}
