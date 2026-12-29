import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Play,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { projectMedia } from '../data/media'
import { publicAsset } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'
import { EASE_PRECISION } from '../lib/motion'
import type { DeviceFrame, MediaItem } from '../types/portfolio'
import { ProjectMockup } from './ProjectMockup'

interface MediaShowcaseProps {
  slug: string
}

function FrameWrapper({
  device = 'plain',
  children,
}: {
  device?: DeviceFrame
  children: React.ReactNode
}) {
  if (device === 'phone') {
    return (
      <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[28px] border-[6px] border-[#263038] bg-[#0B0E10]">
        {children}
      </div>
    )
  }
  if (device === 'browser' || device === 'desktop') {
    return (
      <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-sm border border-[var(--color-line-strong)] bg-[#0B0E10]">
        <div className="flex items-center gap-1.5 border-b border-[var(--color-line)] bg-[var(--color-surface-subtle)] px-3.5 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#384652]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#384652]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#384652]" />
          <span className="ml-2 font-mono text-[10px] text-[var(--color-ink-muted)]">
            {device === 'desktop' ? 'Desktop App' : 'Web POS'}
          </span>
        </div>
        {children}
      </div>
    )
  }
  return <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-sm">{children}</div>
}

const ZOOM_STEPS = [1, 1.5, 2, 2.5]

export function MediaShowcase({ slug }: MediaShowcaseProps) {
  const { t } = useLanguage()
  const items: MediaItem[] = projectMedia[slug] ?? []
  const [activeIndex, setActiveIndex] = useState(0)
  const [slideDir, setSlideDir] = useState(1)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [zoom, setZoom] = useState(1)

  useEffect(() => {
    setActiveIndex(0)
    setSlideDir(1)
    setLightboxOpen(false)
    setZoom(1)
  }, [slug])

  const safeIndex = items.length > 0 ? Math.min(activeIndex, items.length - 1) : 0
  const current = items[safeIndex]

  const getItemLabel = (item: MediaItem) => {
    if (item.caption) return t(item.caption)
    if (item.type === 'image') return t(item.alt)
    if (item.type === 'embed') return t(item.title)
    return ''
  }

  const goPrev = useCallback(() => {
    setZoom(1)
    setSlideDir(-1)
    setActiveIndex((i) => (i === 0 ? items.length - 1 : i - 1))
  }, [items.length])

  const goNext = useCallback(() => {
    setZoom(1)
    setSlideDir(1)
    setActiveIndex((i) => (i === items.length - 1 ? 0 : i + 1))
  }, [items.length])

  const zoomIn = useCallback(() => {
    setZoom((z) => ZOOM_STEPS.find((step) => step > z) ?? ZOOM_STEPS[ZOOM_STEPS.length - 1])
  }, [])

  const zoomOut = useCallback(() => {
    setZoom((z) => {
      const lower = [...ZOOM_STEPS].reverse().find((step) => step < z)
      return lower ?? ZOOM_STEPS[0]
    })
  }, [])

  useEffect(() => {
    if (!lightboxOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false)
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        goPrev()
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        goNext()
      } else if (e.key === '+' || e.key === '=') {
        zoomIn()
      } else if (e.key === '-') {
        zoomOut()
      } else if (e.key === '0') {
        setZoom(1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxOpen, items.length, goPrev, goNext, zoomIn, zoomOut])

  if (items.length === 0) {
    return (
      <div className="overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-surface-subtle)]">
        <ProjectMockup slug={slug} />
        <div className="border-t border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2.5 text-center font-mono text-[11px] text-[var(--color-ink-muted)]">
          {t(uiCopy.projectDetail.previewNote)}
        </div>
      </div>
    )
  }

  const openLightbox = () => {
    setZoom(1)
    setLightboxOpen(true)
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-sm border border-[var(--color-line)] bg-[var(--color-surface-subtle)] p-4 sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${slug}-${safeIndex}`}
            initial={{ opacity: 0, x: slideDir * 18 }}
            animate={{
              opacity: 1,
              x: 0,
              transition: { duration: 0.26, ease: EASE_PRECISION },
            }}
            exit={{
              opacity: 0,
              x: slideDir * -14,
              transition: { duration: 0.14, ease: EASE_PRECISION },
            }}
          >
            <FrameWrapper device={current.device}>
              {current.type === 'image' && (
                <div className="group relative bg-[#0B0E10]">
                  <button
                    type="button"
                    onClick={openLightbox}
                    aria-label={t(uiCopy.projectDetail.openFullscreen)}
                    className="block w-full cursor-zoom-in text-left"
                  >
                    <img
                      src={publicAsset(current.src)}
                      alt={t(current.alt)}
                      className="mx-auto max-h-[540px] w-full object-contain transition-opacity duration-200 group-hover:opacity-95"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={openLightbox}
                    aria-label={t(uiCopy.projectDetail.openFullscreen)}
                    className="absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-ground)]/90 px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    {t(uiCopy.projectDetail.openFullscreen)}
                  </button>
                </div>
              )}

              {current.type === 'video' && (
                <video
                  key={current.src}
                  src={publicAsset(current.src)}
                  poster={current.poster ? publicAsset(current.poster) : undefined}
                  controls
                  playsInline
                  className="mx-auto max-h-[540px] w-full bg-black object-contain"
                />
              )}

              {current.type === 'embed' && (
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={current.url}
                    title={t(current.title)}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </FrameWrapper>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-ink-secondary)]">
          <p className="min-w-0 flex-1 text-center sm:text-left">{getItemLabel(current)}</p>
          {items.length > 1 && (
            <span className="mx-auto font-mono text-[11px] text-[var(--color-ink-muted)] tabular-nums sm:mx-0">
              {safeIndex + 1} / {items.length}
            </span>
          )}
        </div>
      </div>

      {items.length > 1 && (
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-1 gap-2 overflow-x-auto pb-1">
            {items.map((item, idx) => {
              const isActive = idx === safeIndex
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSlideDir(idx >= safeIndex ? 1 : -1)
                    setActiveIndex(idx)
                  }}
                  className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-sm border transition-all ${
                    isActive
                      ? 'border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]'
                      : 'border-[var(--color-line)] opacity-60 hover:opacity-100'
                  }`}
                >
                  {item.type === 'image' ? (
                    <img
                      src={publicAsset(item.src)}
                      alt={t(item.alt)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[var(--color-surface)] text-[var(--color-ink)]">
                      <Play className="h-4 w-4" />
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label={t(uiCopy.projectDetail.prevProject)}
              className="cursor-pointer rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-2 text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={t(uiCopy.projectDetail.nextProject)}
              className="cursor-pointer rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-2 text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2, ease: EASE_PRECISION } }}
            exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_PRECISION } }}
            className="fixed inset-0 z-50 flex flex-col bg-[#080A0C]/95 text-[var(--color-ink)] backdrop-blur-sm"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
          >
          {/* Top toolbar */}
          <div
            className="flex items-center justify-between gap-4 border-b border-[var(--color-line)] px-4 py-3 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="shrink-0 rounded-sm bg-[var(--color-surface-raised)] px-2 py-0.5 font-mono text-xs text-[var(--color-ink)] tabular-nums">
                {safeIndex + 1} / {items.length}
              </span>
              <p className="truncate text-xs text-[var(--color-ink-secondary)] sm:text-sm">
                {getItemLabel(current)}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {current.type === 'image' && (
                <div className="mr-1 flex items-center gap-1 rounded-sm border border-[var(--color-line)] bg-[var(--color-surface)] p-0.5">
                  <button
                    type="button"
                    onClick={zoomOut}
                    disabled={zoom <= ZOOM_STEPS[0]}
                    aria-label={t(uiCopy.projectDetail.zoomOut)}
                    className="cursor-pointer rounded-sm p-1.5 text-[var(--color-ink)] hover:bg-[var(--color-surface-raised)] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label={t(uiCopy.projectDetail.resetZoom)}
                    className="cursor-pointer px-2 font-mono text-xs text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                  >
                    {zoom === 1 ? t(uiCopy.projectDetail.resetZoom) : `${Math.round(zoom * 100)}%`}
                  </button>
                  <button
                    type="button"
                    onClick={zoomIn}
                    disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
                    aria-label={t(uiCopy.projectDetail.zoomIn)}
                    className="cursor-pointer rounded-sm p-1.5 text-[var(--color-ink)] hover:bg-[var(--color-surface-raised)] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  {zoom > 1 && (
                    <button
                      type="button"
                      onClick={() => setZoom(1)}
                      aria-label={t(uiCopy.projectDetail.resetZoom)}
                      className="cursor-pointer rounded-sm p-1.5 text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-ink)]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={t(uiCopy.projectDetail.closeFullscreen)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs text-[var(--color-ink)] hover:border-[var(--color-accent)]"
              >
                <X className="h-4 w-4" />
                <span className="hidden sm:inline">{t(uiCopy.projectDetail.closeFullscreen)}</span>
              </button>
            </div>
          </div>

          {/* Main stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden">
            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  goPrev()
                }}
                aria-label={t(uiCopy.projectDetail.prevProject)}
                className="absolute left-3 z-10 cursor-pointer rounded-full border border-[var(--color-line-strong)] bg-[var(--color-surface)]/90 p-2.5 text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div
              className={`flex h-full w-full items-center justify-center p-4 sm:p-8 ${
                zoom > 1 ? 'overflow-auto' : 'overflow-hidden'
              }`}
              onClick={() => setLightboxOpen(false)}
            >
              {current.type === 'image' && (
                <img
                  src={publicAsset(current.src)}
                  alt={t(current.alt)}
                  onClick={(e) => {
                    e.stopPropagation()
                    setZoom((z) => (z === 1 ? 1.75 : 1))
                  }}
                  style={
                    zoom > 1
                      ? { width: `${zoom * 100}%`, maxWidth: 'none', maxHeight: 'none' }
                      : undefined
                  }
                  className={`rounded-sm object-contain transition-transform duration-200 select-none ${
                    zoom > 1
                      ? 'm-auto cursor-zoom-out'
                      : 'max-h-full max-w-full cursor-zoom-in'
                  }`}
                />
              )}

              {current.type === 'video' && (
                <video
                  key={current.src}
                  src={publicAsset(current.src)}
                  poster={current.poster ? publicAsset(current.poster) : undefined}
                  controls
                  playsInline
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-full max-w-full rounded-sm bg-black object-contain"
                />
              )}

              {current.type === 'embed' && (
                <div
                  className="aspect-video w-full max-w-5xl bg-black"
                  onClick={(e) => e.stopPropagation()}
                >
                  <iframe
                    src={current.url}
                    title={t(current.title)}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  goNext()
                }}
                aria-label={t(uiCopy.projectDetail.nextProject)}
                className="absolute right-3 z-10 cursor-pointer rounded-full border border-[var(--color-line-strong)] bg-[var(--color-surface)]/90 p-2.5 text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom thumbnail strip */}
          {items.length > 1 && (
            <div
              className="flex items-center justify-center gap-2 overflow-x-auto border-t border-[var(--color-line)] px-4 py-3"
              onClick={(e) => e.stopPropagation()}
            >
              {items.map((item, idx) => {
                const isActive = idx === safeIndex
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setZoom(1)
                      setActiveIndex(idx)
                    }}
                    className={`relative h-12 w-18 shrink-0 cursor-pointer overflow-hidden rounded-sm border transition-all ${
                      isActive
                        ? 'border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]'
                        : 'border-[var(--color-line)] opacity-55 hover:opacity-100'
                    }`}
                  >
                    {item.type === 'image' ? (
                      <img
                        src={publicAsset(item.src)}
                        alt={t(item.alt)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-black text-white">
                        <Play className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
