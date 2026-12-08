import { useState } from 'react'
import { Expand, Play, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { projectMedia } from '../data/media'
import { publicAsset } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'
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
      <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[28px] border-[6px] border-[#1F1F1D] bg-black shadow-sm">
        {children}
      </div>
    )
  }
  if (device === 'browser' || device === 'desktop') {
    return (
      <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-md border border-[var(--color-line)] bg-white">
        <div className="flex items-center gap-1.5 border-b border-[var(--color-line)] bg-[#F4F2EC] px-3.5 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D6D2C8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D6D2C8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D6D2C8]" />
          <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
            {device === 'desktop' ? 'Desktop App' : 'Web App'}
          </span>
        </div>
        {children}
      </div>
    )
  }
  return <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-md">{children}</div>
}

export function MediaShowcase({ slug }: MediaShowcaseProps) {
  const { t } = useLanguage()
  const items: MediaItem[] = projectMedia[slug] ?? []
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  if (items.length === 0) {
    return (
      <div className="overflow-hidden rounded-md border border-[var(--color-line)] bg-[#F2F0EA]">
        <ProjectMockup slug={slug} />
        <div className="border-t border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2.5 text-center font-mono text-[11px] text-[var(--color-ink-muted)]">
          {t(uiCopy.projectDetail.previewNote)}
        </div>
      </div>
    )
  }

  const current = items[Math.min(activeIndex, items.length - 1)]

  const goPrev = () => setActiveIndex((i) => (i === 0 ? items.length - 1 : i - 1))
  const goNext = () => setActiveIndex((i) => (i === items.length - 1 ? 0 : i + 1))

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-md border border-[var(--color-line)] bg-[#F2F0EA] p-4 sm:p-8">
        <FrameWrapper device={current.device}>
          {current.type === 'image' && (
            <div className="relative group bg-white">
              <img
                src={publicAsset(current.src)}
                alt={t(current.alt)}
                className="mx-auto max-h-[540px] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={t(uiCopy.projectDetail.openFullscreen)}
                className="absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-[var(--color-ink)]/80 px-2.5 py-1.5 text-xs text-white opacity-90 transition-opacity hover:opacity-100"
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

        {current.caption && (
          <p className="mt-4 text-center text-xs text-[var(--color-ink-secondary)]">
            {t(current.caption)}
          </p>
        )}
      </div>

      {items.length > 1 && (
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-1 gap-2 overflow-x-auto pb-1">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-sm border transition-all ${
                    isActive
                      ? 'border-[var(--color-ink)] ring-1 ring-[var(--color-ink)]'
                      : 'border-[var(--color-line)] opacity-70 hover:opacity-100'
                  }`}
                >
                  {item.type === 'image' ? (
                    <img
                      src={publicAsset(item.src)}
                      alt={t(item.alt)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[var(--color-ink)] text-white">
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
              className="cursor-pointer rounded-sm border border-[var(--color-line)] bg-white p-2 text-[var(--color-ink)] hover:border-[var(--color-ink)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={t(uiCopy.projectDetail.nextProject)}
              className="cursor-pointer rounded-sm border border-[var(--color-line)] bg-white p-2 text-[var(--color-ink)] hover:border-[var(--color-ink)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {lightboxOpen && current.type === 'image' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={t(uiCopy.projectDetail.closeFullscreen)}
            className="absolute top-4 right-4 cursor-pointer rounded-sm bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={publicAsset(current.src)}
            alt={t(current.alt)}
            className="max-h-[90vh] max-w-[92vw] rounded-sm object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  )
}
