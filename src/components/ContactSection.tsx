import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Download, Mail, MessageSquare, ExternalLink } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig, buildMailtoUrl, buildWhatsAppUrl, publicAsset } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'
import { EASE_PRECISION, revealItem, staggerContainer } from '../lib/motion'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

export function ContactSection() {
  const { lang, t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topicIdx, setTopicIdx] = useState(0)
  const [message, setMessage] = useState('')
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const topics = uiCopy.contactSection.form.topics
  const selectedTopic = t(topics[topicIdx] ?? topics[0])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard unavailable
    }
  }

  const buildComposedText = () => {
    const lines = [
      lang === 'es'
        ? `Hola Alejandro, te escribo desde tu portfolio.`
        : `Hi Alejandro, reaching out from your portfolio.`,
      name.trim() ? `${lang === 'es' ? 'Nombre' : 'Name'}: ${name.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      `${lang === 'es' ? 'Motivo' : 'Topic'}: ${selectedTopic}`,
      message.trim() ? `\n${message.trim()}` : null,
    ].filter(Boolean)
    return lines.join('\n')
  }

  const handleFormspreeSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!siteConfig.contact.formspreeEndpoint) {
      window.open(buildWhatsAppUrl(buildComposedText()), '_blank', 'noopener,noreferrer')
      return
    }
    setSubmitState('sending')
    try {
      const res = await fetch(siteConfig.contact.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, topic: selectedTopic, message }),
      })
      if (!res.ok) throw new Error('Request failed')
      setSubmitState('sent')
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setSubmitState('error')
    }
  }

  const handleSendEmail = () => {
    const url = buildMailtoUrl(`${selectedTopic} — ${name.trim() || 'Portfolio'}`, buildComposedText())
    window.location.href = url
  }

  return (
    <section
      id="contacto"
      className="bg-[var(--color-ground)] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          <motion.div variants={revealItem} className="lg:col-span-5">
            <h1 className="font-display text-3xl leading-tight font-bold text-[var(--color-ink)] sm:text-5xl">
              {t(uiCopy.contactSection.title)}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-secondary)]">
              {t(uiCopy.contactSection.subtitle)}
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={buildWhatsAppUrl(t(uiCopy.hero.whatsappGreeting))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-accent)]"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-4 w-4 text-[var(--color-signal)]" />
                  <div>
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      {t(uiCopy.contactSection.whatsappLabel)}
                    </p>
                    <p className="font-mono text-sm font-medium text-[var(--color-ink)]">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--color-ink-muted)]" />
              </a>

              <div className="flex items-center justify-between gap-2 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex min-w-0 items-center gap-3"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      {t(uiCopy.contactSection.emailLabel)}
                    </p>
                    <p className="truncate font-mono text-sm font-medium text-[var(--color-ink)]">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-surface-raised)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] active:scale-[0.97]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1, transition: { duration: 0.16, ease: EASE_PRECISION } }}
                        exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.1 } }}
                        className="inline-flex items-center gap-1 text-[var(--color-signal)]"
                      >
                        <Check className="h-3.5 w-3.5" />
                        {t(uiCopy.contactSection.copied)}
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1, transition: { duration: 0.16, ease: EASE_PRECISION } }}
                        exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.1 } }}
                        className="inline-flex items-center gap-1"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {t(uiCopy.contactSection.copyEmail)}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <LinkedInIcon className="h-4 w-4 text-[var(--color-accent)]" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--color-ink-muted)]" />
                </a>

                <a
                  href={siteConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <GitHubIcon className="h-4 w-4 text-[var(--color-accent)]" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--color-ink-muted)]" />
                </a>
              </div>

              {/* Direct CV PDF download card */}
              <div className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
                <p className="text-xs font-medium text-[var(--color-ink-muted)]">
                  {t(uiCopy.contactSection.cvBlockTitle)}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <a
                    href={publicAsset(siteConfig.cv.es)}
                    download
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[var(--color-surface-raised)] px-3 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    CV Español
                  </a>
                  <a
                    href={publicAsset(siteConfig.cv.en)}
                    download
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[var(--color-surface-raised)] px-3 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    CV English
                  </a>
                </div>
              </div>

              {siteConfig.contact.googleFormUrl && (
                <a
                  href={siteConfig.contact.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-4 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]"
                >
                  <span>Form</span>
                  <ExternalLink className="h-4 w-4 text-[var(--color-ink-muted)]" />
                </a>
              )}
            </div>
          </motion.div>

          <motion.div variants={revealItem} className="lg:col-span-7">
            <form
              onSubmit={handleFormspreeSubmit}
              className="rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[var(--color-ink)]" htmlFor="c-name">
                    {t(uiCopy.contactSection.form.name)}
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t(uiCopy.contactSection.form.namePlaceholder)}
                    className="mt-1.5 w-full rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] outline-none transition-colors focus:border-[var(--color-accent)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--color-ink)]" htmlFor="c-email">
                    {t(uiCopy.contactSection.form.email)}
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t(uiCopy.contactSection.form.emailPlaceholder)}
                    className="mt-1.5 w-full rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] outline-none transition-colors focus:border-[var(--color-accent)]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs font-medium text-[var(--color-ink)]" htmlFor="c-topic">
                  {t(uiCopy.contactSection.form.topic)}
                </label>
                <select
                  id="c-topic"
                  value={topicIdx}
                  onChange={(e) => setTopicIdx(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-accent)]"
                >
                  {topics.map((topic, idx) => (
                    <option key={idx} value={idx}>
                      {t(topic)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label className="block text-xs font-medium text-[var(--color-ink)]" htmlFor="c-msg">
                  {t(uiCopy.contactSection.form.message)}
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t(uiCopy.contactSection.form.messagePlaceholder)}
                  className="mt-1.5 w-full resize-none rounded-sm border border-[var(--color-line)] bg-[var(--color-ground)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] outline-none transition-colors focus:border-[var(--color-accent)]"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {siteConfig.contact.formspreeEndpoint ? (
                  <button
                    type="submit"
                    disabled={submitState === 'sending'}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-hover)] disabled:opacity-60"
                  >
                    {submitState === 'sending'
                      ? t(uiCopy.contactSection.form.sending)
                      : t(uiCopy.contactSection.form.submitDirect)}
                  </button>
                ) : (
                  <>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-hover)]"
                    >
                      <MessageSquare className="h-4 w-4" />
                      {t(uiCopy.contactSection.form.sendWhatsApp)}
                    </button>
                    <button
                      type="button"
                      onClick={handleSendEmail}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-surface-raised)] px-5 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                    >
                      <Mail className="h-4 w-4" />
                      {t(uiCopy.contactSection.form.sendEmail)}
                    </button>
                  </>
                )}
              </div>

              {submitState === 'sent' && (
                <p className="mt-3 text-xs font-medium text-[var(--color-signal)]">
                  {t(uiCopy.contactSection.form.sentSuccess)}
                </p>
              )}
              {submitState === 'error' && (
                <p className="mt-3 text-xs font-medium text-[var(--color-accent)]">
                  {t(uiCopy.contactSection.form.sentError)}
                </p>
              )}
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
