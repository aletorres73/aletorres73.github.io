import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { projectMedia } from '../data/media'
import { publicAsset } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'
import { EASE_PRECISION } from '../lib/motion'
import type { DeviceFrame, Project } from '../types/portfolio'
import { ProjectMockup } from './ProjectMockup'

interface ProjectCardProps {
  project: Project
}

interface PreviewSlide {
  src: string
  alt: string
  device: DeviceFrame
}

function CardPreviewFrame({
  device,
  src,
  alt,
  isSecondary = false,
}: {
  device: DeviceFrame
  src: string
  alt: string
  isSecondary?: boolean
}) {
  if (device === 'phone') {
    return (
      <div
        className={`mx-auto w-[178px] overflow-hidden rounded-[22px] border-[5px] border-[#263038] bg-[#0B0E10] ${
          isSecondary ? '' : 'ring-1 ring-white/10'
        }`}
      >
        <div className="flex justify-center bg-[#182026] py-1">
          <span className="h-1 w-8 rounded-full bg-white/20" />
        </div>
        <img
          src={publicAsset(src)}
          alt={alt}
          loading="lazy"
          className="aspect-[9/16] w-full object-cover object-top"
        />
      </div>
    )
  }

  if (device === 'browser' || device === 'desktop') {
    return (
      <div
        className={`w-full overflow-hidden rounded-sm border border-[var(--color-line-strong)] bg-[#0B0E10] ${
          isSecondary ? '' : 'ring-1 ring-white/5'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-line)] bg-[var(--color-surface-subtle)] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#384652]" />
            <span className="h-2 w-2 rounded-full bg-[#384652]" />
            <span className="h-2 w-2 rounded-full bg-[#384652]" />
          </div>
          <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
            {device === 'desktop' ? 'Desktop App' : 'Web POS'}
          </span>
        </div>
        <div className="bg-[#0B0E10]">
          <img
            src={publicAsset(src)}
            alt={alt}
            loading="lazy"
            className="block max-h-[260px] w-full object-contain"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="w-full overflow-hidden rounded-sm border border-[var(--color-line)] bg-[#0B0E10]">
      <img
        src={publicAsset(src)}
        alt={alt}
        loading="lazy"
        className="block max-h-[260px] w-full object-contain"
      />
    </div>
  )
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLanguage()
  const mediaList = projectMedia[project.slug] ?? []

  const slides: PreviewSlide[] = mediaList.flatMap((m) => {
    if (m.type === 'image') {
      return [
        {
          src: m.src,
          alt: t(m.alt),
          device: m.device ?? 'plain',
        },
      ]
    }
    if (m.type === 'video' && m.poster) {
      return [
        {
          src: m.poster,
          alt: m.caption ? t(m.caption) : t(project.name),
          device: m.device ?? 'plain',
        },
      ]
    }
    return []
  })

  const [activeSlide, setActiveSlide] = useState(0)
  const [slideDir, setSlideDir] = useState(1)
  const safeIndex = slides.length > 0 ? activeSlide % slides.length : 0
  const currentSlide = slides[safeIndex]
  const nextSlide = slides.length > 1 ? slides[(safeIndex + 1) % slides.length] : undefined

  const handlePrev = () => {
    setSlideDir(-1)
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setSlideDir(1)
    setActiveSlide((prev) => (prev + 1) % slides.length)
  }

  const handleSelectSlide = (idx: number) => {
    setSlideDir(idx >= safeIndex ? 1 : -1)
    setActiveSlide(idx)
  }

  const primaryHighlight = project.highlightMetrics[0]

  return (
    <article className="group grid grid-cols-1 overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] transition-all duration-200 hover:border-[var(--color-line-strong)] lg:grid-cols-12">
      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-line)] pb-4">
            <span className="text-xs font-medium text-[var(--color-ink-muted)]">
              {t(project.sector)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-signal-soft)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-signal)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-signal)]" />
              {t(project.status)}
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl leading-[1.15] font-semibold text-[var(--color-ink)] sm:text-3xl">
            <Link
              to={`/proyecto/${project.slug}`}
              className="transition-colors group-hover:text-[var(--color-accent)]"
            >
              {t(project.name)}
            </Link>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
            {t(project.summary)}
          </p>

          {primaryHighlight && (
            <div className="mt-5 rounded-sm bg-[var(--color-surface-subtle)] px-4 py-3 border-l-2 border-[var(--color-accent)]">
              <p className="text-xs font-medium text-[var(--color-accent)]">
                {t(primaryHighlight.label)}
              </p>
              <p className="mt-0.5 text-sm text-[var(--color-ink)]">
                {t(primaryHighlight.value)}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-sm bg-[var(--color-surface-raised)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-ink-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--color-line)] pt-4">
            <span className="text-xs text-[var(--color-ink-muted)]">{t(project.model)}</span>
            <Link
              to={`/proyecto/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
            >
              {t(uiCopy.projectsSection.viewDetail)}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {currentSlide ? (
        <div
          data-ui="project-preview"
          className="relative flex min-h-[300px] flex-col justify-between overflow-hidden border-t border-[var(--color-line)] bg-[var(--color-surface-subtle)] p-5 sm:p-6 lg:col-span-6 lg:border-t-0 lg:border-l"
        >
          <Link
            to={`/proyecto/${project.slug}`}
            aria-label={t(project.name)}
            className="relative flex flex-1 items-center justify-center py-2"
          >
            <div className="relative w-full max-w-[500px]">
              {nextSlide && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 -top-2.5 hidden origin-bottom-right scale-[0.95] rotate-[1.2deg] opacity-35 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1 group-hover:rotate-[1.8deg] sm:block"
                >
                  <CardPreviewFrame
                    device={nextSlide.device}
                    src={nextSlide.src}
                    alt=""
                    isSecondary
                  />
                </div>
              )}

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${safeIndex}-${currentSlide.src}`}
                  initial={{ opacity: 0, x: slideDir * 16 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.24, ease: EASE_PRECISION },
                  }}
                  exit={{
                    opacity: 0,
                    x: slideDir * -14,
                    transition: { duration: 0.14, ease: EASE_PRECISION },
                  }}
                  className="relative transition-transform duration-300 ease-out group-hover:-translate-y-1"
                >
                  <CardPreviewFrame
                    device={currentSlide.device}
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </Link>

          {slides.length > 1 && (
            <div className="relative z-10 mt-3 flex items-center justify-between gap-3 border-t border-[var(--color-line)] pt-3">
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-[var(--color-surface-raised)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-ink)] tabular-nums">
                  <Layers className="h-3 w-3 text-[var(--color-accent)]" />
                  {safeIndex + 1}/{slides.length}
                </span>
                <span className="truncate text-xs text-[var(--color-ink-secondary)]">
                  {currentSlide.alt}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <div className="mr-1 hidden items-center gap-1 sm:flex">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectSlide(idx)}
                      aria-label={`${idx + 1} / ${slides.length}`}
                      className={`h-1.5 cursor-pointer rounded-full transition-all ${
                        idx === safeIndex
                          ? 'w-4 bg-[var(--color-accent)]'
                          : 'w-1.5 bg-[var(--color-line-strong)] hover:bg-[var(--color-ink-muted)]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={t(uiCopy.projectDetail.prevProject)}
                  className="cursor-pointer rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-1 text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={t(uiCopy.projectDetail.nextProject)}
                  className="cursor-pointer rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-1 text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <Link
          to={`/proyecto/${project.slug}`}
          className="block border-t border-[var(--color-line)] bg-[var(--color-surface-subtle)] lg:col-span-6 lg:border-t-0 lg:border-l"
          aria-label={t(project.name)}
        >
          <div className="flex h-full min-h-[270px] items-center">
            <ProjectMockup slug={project.slug} compact />
          </div>
        </Link>
      )}
    </article>
  )
}
