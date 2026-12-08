import { useLanguage } from '../context/LanguageContext'
import { testimonials } from '../data/testimonials'
import { uiCopy } from '../data/uiCopy'

/**
 * Se renderiza automáticamente únicamente cuando src/data/testimonials.ts tiene testimonios reales.
 */
export function TestimonialsSection() {
  const { t } = useLanguage()

  if (testimonials.length === 0) return null

  return (
    <section
      id="testimonios"
      className="scroll-mt-20 border-t border-[var(--color-line)] bg-[var(--color-surface)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-accent)]">
          {t(uiCopy.testimonialsSection.eyebrow)}
        </p>
        <h2 className="mt-3 font-display text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
          {t(uiCopy.testimonialsSection.title)}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-md border border-[var(--color-line)] bg-[var(--color-paper)] p-6"
            >
              <blockquote className="text-sm leading-relaxed text-[var(--color-ink)]">
                “{t(item.quote)}”
              </blockquote>
              <figcaption className="mt-6 border-t border-[var(--color-line)] pt-4">
                <p className="text-sm font-semibold text-[var(--color-ink)]">{item.author}</p>
                <p className="text-xs text-[var(--color-ink-muted)]">{t(item.role)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
