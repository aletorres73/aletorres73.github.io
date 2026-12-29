import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { uiCopy } from '../data/uiCopy'
import type { LocalizedText } from '../types/portfolio'

interface ViewLink {
  to: string
  label: LocalizedText
}

interface ViewStepperProps {
  prev?: ViewLink
  next?: ViewLink
}

export function ViewStepper({ prev, next }: ViewStepperProps) {
  const { t } = useLanguage()

  return (
    <nav
      aria-label={t(uiCopy.nav.viewNavigation)}
      className="border-t border-[var(--color-line)] bg-[var(--color-ground)]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 px-5 py-8 sm:grid-cols-2 sm:px-8">
        {prev ? (
          <Link
            to={prev.to}
            className="group flex items-center justify-between gap-4 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-4 transition-all duration-200 hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-raised)]"
          >
            <div className="flex items-center gap-3">
              <ArrowLeft className="h-4 w-4 text-[var(--color-ink-muted)] transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-[var(--color-accent)]" />
              <div>
                <span className="block font-mono text-[11px] text-[var(--color-ink-muted)]">
                  {t(uiCopy.nav.prevView)}
                </span>
                <span className="font-display text-base font-semibold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
                  {t(prev.label)}
                </span>
              </div>
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next ? (
          <Link
            to={next.to}
            className="group flex items-center justify-between gap-4 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-4 transition-all duration-200 hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-raised)] sm:justify-end sm:text-right"
          >
            <div>
              <span className="block font-mono text-[11px] text-[var(--color-ink-muted)]">
                {t(uiCopy.nav.nextView)}
              </span>
              <span className="font-display text-base font-semibold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
                {t(next.label)}
              </span>
            </div>
            <ArrowRight className="h-4 w-4 text-[var(--color-ink-muted)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-accent)]" />
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>
    </nav>
  )
}
