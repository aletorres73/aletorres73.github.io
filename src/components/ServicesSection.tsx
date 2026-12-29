import { useLanguage } from '../context/LanguageContext'
import { services } from '../data/services'
import { uiCopy } from '../data/uiCopy'

export function ServicesSection() {
  const { t } = useLanguage()

  return (
    <section
      id="servicios"
      className="scroll-mt-20 border-t border-[var(--color-line)] bg-[var(--color-surface-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl leading-tight font-bold text-[var(--color-ink)] sm:text-5xl">
            {t(uiCopy.servicesSection.title)}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-secondary)]">
            {t(uiCopy.servicesSection.subtitle)}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title.en}
              className="flex flex-col justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-7 transition-colors hover:border-[var(--color-line-strong)]"
            >
              <div>
                <span className="inline-block rounded-sm bg-[var(--color-accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--color-accent)]">
                  {t(service.tag)}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-[var(--color-ink)]">
                  {t(service.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {t(service.description)}
                </p>
              </div>

              <ul className="mt-7 space-y-2.5 border-t border-[var(--color-line)] pt-5 text-sm text-[var(--color-ink-secondary)]">
                {service.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-signal)]" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
