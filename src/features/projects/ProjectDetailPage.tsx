import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Navigate, useParams } from 'react-router-dom'
import { LocalizedLink } from '../../i18n/LocalizedLink'
import { useI18n } from '../../i18n/useI18n'
import { FinalCta } from '../../shared/components/FinalCta'
import { Seo } from '../../shared/components/Seo'
import { GithubIcon } from '../../shared/icons/BrandIcons'
import { Badge } from '../../shared/ui/Badge'
import { Section } from '../../shared/ui/Section'
import { ProjectVisual } from '../showcase/ProjectVisual'
import { getScreenshots } from '../showcase/screenshots'
import { CheckList } from './CheckList'
import { PROJECTS } from './data/projects'
import { ScreenshotGallery } from './ScreenshotGallery'
import { localizeProject, type LocalizedProject } from './types'

/** Boutons en pilule, comme ceux de l'accueil. */
const PILL_PRIMARY =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-strong'
const PILL_OUTLINE =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line px-6 py-2 text-sm font-semibold text-text transition-colors hover:bg-surface-sunken'

/** Un bloc de l'étude de cas : le titre à gauche, le contenu à droite sur grand écran. */
function Block({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-4 border-t border-line py-8 sm:py-12 lg:grid-cols-[1fr_2fr] lg:gap-12"
    >
      <h2 id={id} className="font-display text-2xl font-semibold sm:text-3xl">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { locale, path, t } = useI18n()
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  const raw = PROJECTS[index]

  if (!raw) return <Navigate to={path('projects')} replace />

  const project: LocalizedProject = localizeProject(raw, locale)
  const previous = localizeProject(
    PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length],
    locale
  )
  const next = localizeProject(PROJECTS[(index + 1) % PROJECTS.length], locale)
  const p = t.projects
  const hasShots = getScreenshots(project.slug).length > 0

  return (
    <>
      <Seo
        title={`${project.title} — Avotriniaina Ras`}
        description={project.tagline}
        page={{ key: 'project', params: { slug: project.slug } }}
      />
      <article>
        <Section labelledBy="project-title">
          <LocalizedLink
            to="projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text-muted hover:text-text"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            {p.back}
          </LocalizedLink>

          <header className="mt-6">
            <p className="text-sm font-medium text-accent-text">
              {project.category}
              {project.featured && ` · ${p.featured}`}
            </p>
            <h1
              id="project-title"
              className="mt-2 text-3xl leading-[1.12] font-semibold sm:text-4xl"
            >
              {project.title}
            </h1>
            <p className="mt-4 text-text-muted">{project.tagline}</p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label={p.stackLabel}>
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Badge>{tech}</Badge>
                </li>
              ))}
            </ul>

            {(project.links?.github || project.links?.demo) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={PILL_PRIMARY}
                  >
                    <GithubIcon size={16} />
                    {p.links.code}
                  </a>
                )}
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={PILL_OUTLINE}
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    {p.links.demo}
                  </a>
                )}
              </div>
            )}
          </header>

          <ProjectVisual
            item={{
              slug: project.slug,
              kind: project.kind,
              title: { fr: project.title, en: project.title },
            }}
            className="mt-10"
          />

          <div className="mt-8 sm:mt-12">
            <Block id="block-context" title={p.sections.context}>
              <p className="text-justify hyphens-auto text-text-muted">
                {project.context}
              </p>
            </Block>
            <Block id="block-architecture" title={p.sections.architecture}>
              <p className="text-justify hyphens-auto text-text-muted">
                {project.architecture}
              </p>
            </Block>
            <Block id="block-features" title={p.sections.features}>
              <CheckList items={project.features} />
            </Block>
            <Block id="block-highlights" title={p.sections.highlights}>
              <CheckList items={project.highlights} />
            </Block>
            {hasShots && (
              <Block id="block-gallery" title={p.gallery}>
                <p className="mb-5 text-sm text-text-muted">{p.galleryHint}</p>
                <ScreenshotGallery slug={project.slug} title={project.title} />
              </Block>
            )}
          </div>

          <nav
            aria-label={`${p.previous} / ${p.next}`}
            className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-8"
          >
            <LocalizedLink
              to="project"
              params={{ slug: previous.slug }}
              className={PILL_OUTLINE}
              aria-label={`${p.previous} : ${previous.title}`}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>{previous.title}</span>
            </LocalizedLink>
            <LocalizedLink
              to="project"
              params={{ slug: next.slug }}
              className={PILL_OUTLINE}
              aria-label={`${p.next} : ${next.title}`}
            >
              <span>{next.title}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </LocalizedLink>
          </nav>
        </Section>
      </article>
      <FinalCta />
    </>
  )
}
