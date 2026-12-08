import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { projectMedia } from '../data/media'
import { publicAsset } from '../data/siteConfig'
import { uiCopy } from '../data/uiCopy'
import type { Project } from '../types/portfolio'
import { ProjectMockup } from './ProjectMockup'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLanguage()
  const mediaList = projectMedia[project.slug] ?? []
  const coverImage = mediaList.find((m) => m.type === 'image')
  const coverVideoPoster = mediaList.find((m) => m.type === 'video' && m.poster)

  return (
    <article className="group grid grid-cols-1 overflow-hidden rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-ink)]/40 lg:grid-cols-12">
      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-line)] pb-4">
            <span className="font-mono text-xs text-[var(--color-ink-muted)]">{project.index}</span>
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-accent-soft)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              {t(project.status)}
            </span>
          </div>

          <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-muted)]">
            {t(project.sector)}
          </p>

          <h3 className="mt-2 font-display text-3xl leading-[1.12] text-[var(--color-ink)] sm:text-4xl">
            <Link
              to={`/proyecto/${project.slug}`}
              className="transition-colors group-hover:text-[var(--color-accent)]"
            >
              {t(project.name)}
            </Link>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            {t(project.summary)}
          </p>
        </div>

        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {project.platforms.map((platform) => (
              <span
                key={platform}
                className="rounded-sm border border-[var(--color-line)] bg-[var(--color-paper)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-ink-secondary)]"
              >
                {platform}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--color-line)] pt-4">
            <span className="text-xs text-[var(--color-ink-muted)]">{t(project.model)}</span>
            <Link
              to={`/proyecto/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
            >
              {t(uiCopy.projectsSection.viewDetail)}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      <Link
        to={`/proyecto/${project.slug}`}
        className="block border-t border-[var(--color-line)] bg-[#F2F0EA] lg:col-span-6 lg:border-t-0 lg:border-l"
        aria-label={t(project.name)}
      >
        {coverImage && coverImage.type === 'image' ? (
          <img
            src={publicAsset(coverImage.src)}
            alt={t(coverImage.alt)}
            className="h-full min-h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : coverVideoPoster && coverVideoPoster.type === 'video' && coverVideoPoster.poster ? (
          <img
            src={publicAsset(coverVideoPoster.poster)}
            alt={t(project.name)}
            className="h-full min-h-[260px] w-full object-cover"
          />
        ) : (
          <div className="flex h-full min-h-[260px] items-center">
            <ProjectMockup slug={project.slug} compact />
          </div>
        )}
      </Link>
    </article>
  )
}
