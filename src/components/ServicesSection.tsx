import { useLanguage } from '../context/LanguageContext'
import { services } from '../data/services'
import { uiCopy } from '../data/uiCopy'

export function ServicesSection() {
  const { t } = useLanguage()

  return (
    <section id="servicios" className="scroll-mt-20 border-t border-[var(--color-line)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="font-display text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
          {t(uiCopy.servicesSection.title)}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-[var(--color-line)] bg-[var(--color-line)] md:grid-cols-2">
          {services.map((service) => (
            <div key={service.index} className="flex flex-col justify-between bg-[var(--color-surface)] p-7 sm:p-9">
              <div>
                <span className="font-mono text-xs text-[var(--color-ink-muted)]">
                  {service.index}
                </span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[var(--color-ink)]">
                  {t(service.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
                  {t(service.description)}
                </p>
              </div>

              <ul className="mt-7 space-y-2 border-t border-[var(--color-line)] pt-5 text-xs text-[var(--color-ink-muted)] sm:text-sm">
                {service.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs text-[var(--color-ink-muted)] sm:text-sm">
          {t(uiCopy.servicesSection.teamNote)}
        </p>
      </div>
    </section>
  )
}
