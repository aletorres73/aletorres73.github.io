import { motion } from 'motion/react'
import { Download, GraduationCap, Terminal, Wrench } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig, publicAsset } from '../data/siteConfig'
import { experienceTimeline, stackCategories, uiCopy } from '../data/uiCopy'
import { revealItem, staggerContainer, staggerFastContainer } from '../lib/motion'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section
      id="sobre-mi"
      className="bg-[var(--color-surface-subtle)] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Story + Trajectory split */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left: Story, personality traits & CV/Social CTAs */}
          <motion.div variants={revealItem} className="lg:col-span-5">
            <div className="flex items-center gap-4 sm:gap-5">
              <img
                src={publicAsset(siteConfig.brand.profilePhoto)}
                alt={siteConfig.brand.name}
                width={88}
                height={88}
                loading="lazy"
                className="h-20 w-20 shrink-0 rounded-full border border-[var(--color-line-strong)] object-cover object-top shadow-sm sm:h-24 sm:w-24"
              />
              <div>
                <h1 className="font-display text-3xl leading-tight font-bold text-[var(--color-ink)] sm:text-5xl">
                  {t(uiCopy.aboutSection.title)}
                </h1>
                <p className="mt-1 text-xs font-medium text-[var(--color-ink-muted)] sm:text-sm">
                  {siteConfig.brand.name} · {t(siteConfig.brand.location)}
                </p>
              </div>
            </div>

            <p className="mt-6 text-lg leading-snug font-medium text-[var(--color-ink)]">
              {t(uiCopy.aboutSection.lead)}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
              {uiCopy.aboutSection.paragraphs.map((p, idx) => (
                <p key={idx}>{t(p)}</p>
              ))}
            </div>

            {/* 3 authentic personality / approach pillars */}
            <div className="mt-8 space-y-3 border-t border-[var(--color-line)] pt-6">
              {uiCopy.aboutSection.traits.map((trait, idx) => (
                <div
                  key={idx}
                  className="rounded-sm bg-[var(--color-surface)] px-4 py-3.5 border-l-2 border-[var(--color-accent)]"
                >
                  <p className="text-sm font-semibold text-[var(--color-ink)]">
                    {t(trait.title)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-secondary)] sm:text-sm">
                    {t(trait.text)}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct PDF CV Downloads + Socials */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href={publicAsset(siteConfig.cv.es)}
                download
                className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-hover)]"
              >
                <Download className="h-4 w-4" />
                {t(uiCopy.aboutSection.cvDownloadEs)}
              </a>
              <a
                href={publicAsset(siteConfig.cv.en)}
                download
                className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <Download className="h-4 w-4" />
                {t(uiCopy.aboutSection.cvDownloadEn)}
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[var(--color-ink-secondary)]">
              <a
                href={siteConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--color-ink)]"
              >
                <LinkedInIcon className="h-4 w-4 text-[var(--color-accent)]" />
                {siteConfig.contact.linkedinHandle}
              </a>
              <a
                href={siteConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--color-ink)]"
              >
                <GitHubIcon className="h-4 w-4 text-[var(--color-accent)]" />
                {siteConfig.contact.githubHandle}
              </a>
            </div>
          </motion.div>

          {/* Right: Structured Engineering & Career Timeline */}
          <motion.div variants={revealItem} className="lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-[var(--color-ink)] sm:text-2xl">
              {t(uiCopy.aboutSection.timelineTitle)}
            </h2>

            <motion.ol
              variants={staggerFastContainer}
              initial="hidden"
              animate="visible"
              className="mt-6 space-y-4"
            >
              {experienceTimeline.map((item, idx) => {
                const Icon =
                  item.type === 'software'
                    ? Terminal
                    : item.type === 'education'
                      ? GraduationCap
                      : Wrench
                const iconTone =
                  item.type === 'software'
                    ? 'bg-[var(--color-signal-soft)] text-[var(--color-signal)] border-[var(--color-signal)]/30'
                    : item.type === 'education'
                      ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent)] border-[var(--color-accent)]/30'
                      : 'bg-[var(--color-surface-raised)] text-[var(--color-ink-secondary)] border-[var(--color-line-strong)]'

                return (
                  <motion.li
                    key={idx}
                    variants={revealItem}
                    className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-line-strong)]"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border ${iconTone}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h4 className="font-display text-base font-semibold text-[var(--color-ink)] sm:text-lg">
                            {t(item.role)}
                          </h4>
                          <span className="font-mono text-xs text-[var(--color-accent)] tabular-nums">
                            {t(item.period)}
                          </span>
                        </div>

                        <p className="mt-0.5 text-xs font-medium text-[var(--color-ink-muted)] sm:text-sm">
                          {item.company}
                        </p>

                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                          {t(item.summary)}
                        </p>

                        {item.highlights.length > 0 && (
                          <ul className="mt-3 space-y-1.5 border-t border-[var(--color-line)] pt-3 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                            {item.highlights.map((hl, hIdx) => (
                              <li key={hIdx} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                                <span>{t(hl)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </motion.li>
                )
              })}
            </motion.ol>
          </motion.div>
        </motion.div>

        {/* Full-width Scannable Technical Stack Matrix */}
        <motion.div
          variants={staggerFastContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 border-t border-[var(--color-line)] pt-12"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
              {t(uiCopy.aboutSection.stackTitle)}
            </h2>
            <p className="text-xs text-[var(--color-ink-secondary)] sm:text-sm">
              <span className="font-medium text-[var(--color-ink)]">
                {t(uiCopy.aboutSection.languagesLabel)}:
              </span>{' '}
              {t(uiCopy.aboutSection.languagesValue)}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stackCategories.map((category) => (
              <motion.div
                key={category.label.en}
                variants={revealItem}
                className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-line-strong)]"
              >
                <h3 className="font-display text-sm font-semibold text-[var(--color-accent)]">
                  {t(category.label)}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {category.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm bg-[var(--color-surface-raised)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
