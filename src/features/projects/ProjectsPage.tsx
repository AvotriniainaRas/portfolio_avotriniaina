import { useI18n } from '../../i18n/useI18n'
import { FinalCta } from '../../shared/components/FinalCta'
import { Section } from '../../shared/ui/Section'
import { PROJECTS } from './data/projects'
import { ProjectsAccordion } from './ProjectsAccordion'
import { localizeProject } from './types'

export function ProjectsPage() {
  const { locale, t } = useI18n()
  const projects = PROJECTS.map((p) => localizeProject(p, locale))

  return (
    <>
      <Section labelledBy="projects-title">
        <header className="text-center">
          <h1
            id="projects-title"
            className="text-3xl leading-[1.12] font-semibold sm:text-4xl"
          >
            {t.projects.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-text-muted">
            {t.projects.description}
          </p>
        </header>
        <div className="mx-auto mt-10 max-w-4xl">
          <ProjectsAccordion projects={projects} defaultOpenIndex={0} />
        </div>
      </Section>
      <FinalCta />
    </>
  )
}
