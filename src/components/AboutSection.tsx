import { ChevronDown, Download, Mail } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig, buildMailtoUrl, publicAsset } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'

const coreStackGroups = [
  {
    label: { es: 'Lenguajes', en: 'Languages' },
    items: ['Kotlin', 'TypeScript', 'JavaScript', 'Python', 'Rust', 'C / C++', 'SQL'],
  },
  {
    label: { es: 'Móvil y Multiplataforma', en: 'Mobile & Multiplatform' },
    items: ['Android', 'Jetpack Compose', 'Kotlin Multiplatform (KMP)', 'Compose Multiplatform'],
  },
  {
    label: { es: 'Web y Escritorio', en: 'Web & Desktop' },
    items: ['React', 'Node.js', 'Tauri', 'Vite', 'Tailwind CSS'],
  },
  {
    label: { es: 'Backend, Cloud e IA', en: 'Backend, Cloud & AI' },
    items: [
      'Firebase',
      'Firestore',
      'Cloud Functions',
      'Auth & Storage',
      'Analytics & Crashlytics',
      'Gemini AI',
      'MercadoPago',
    ],
  },
  {
    label: { es: 'Herramientas y Base técnica', en: 'Tools & Engineering' },
    items: [
      'Git',
      'GitHub Actions (CI/CD)',
      'Linux',
      'Windows',
      'Microcontroladores ARM (C)',
      'Clean Architecture / MVVM',
    ],
  },
]

export function AboutSection() {
  const { t } = useLanguage()
  const hasCv = Boolean(siteConfig.cv.es || siteConfig.cv.en)

  return (
    <section id="sobre-mi" className="scroll-mt-20 border-t border-[var(--color-line)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
              {t(uiCopy.aboutSection.title)}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-ink-secondary)]">
              {uiCopy.aboutSection.paragraphs.map((p, idx) => (
                <p key={idx}>{t(p)}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {hasCv ? (
                <>
                  {siteConfig.cv.es && (
                    <a
                      href={publicAsset(siteConfig.cv.es)}
                      download
                      className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent)]"
                    >
                      <Download className="h-4 w-4" />
                      {t(uiCopy.aboutSection.cvDownloadEs)}
                    </a>
                  )}
                  {siteConfig.cv.en && (
                    <a
                      href={publicAsset(siteConfig.cv.en)}
                      download
                      className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
                    >
                      <Download className="h-4 w-4" />
                      {t(uiCopy.aboutSection.cvDownloadEn)}
                    </a>
                  )}
                </>
              ) : (
                <a
                  href={buildMailtoUrl(t(uiCopy.aboutSection.cvRequestSubject))}
                  className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
                >
                  <Mail className="h-4 w-4" />
                  {t(uiCopy.aboutSection.cvOnRequest)}
                </a>
              )}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-7">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                {t(uiCopy.aboutSection.factsTitle)}
              </h3>
              <dl className="mt-4 divide-y divide-[var(--color-line)]">
                {uiCopy.aboutSection.facts.map((item, idx) => (
                  <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-accent)]">
                      {t(item.label)}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                      {t(item.value)}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-[var(--color-line)] pt-5">
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                  {t(uiCopy.aboutSection.skillsTitle)}
                </h4>
                <ul className="mt-3.5 space-y-3">
                  {uiCopy.aboutSection.skills.map((skill, idx) => (
                    <li key={idx} className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                      <span className="font-medium text-[var(--color-ink)]">{t(skill.title)}:</span>{' '}
                      {t(skill.text)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <details className="group rounded-md border border-[var(--color-line)] bg-[var(--color-surface)]">
              <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-4 text-xs font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink)]">
                <span className="font-mono uppercase tracking-[0.12em]">
                  {t(uiCopy.aboutSection.stackTitle)}
                </span>
                <ChevronDown className="h-4 w-4 text-[var(--color-ink-muted)] transition-transform group-open:rotate-180" />
              </summary>
              <div className="space-y-4 border-t border-[var(--color-line)] px-6 py-5">
                {coreStackGroups.map((group) => (
                  <div key={group.label.en}>
                    <p className="text-xs font-medium text-[var(--color-ink)]">{t(group.label)}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm border border-[var(--color-line)] bg-[var(--color-paper)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
