import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { LocalizedLink } from '../../i18n/LocalizedLink'
import { useI18n } from '../../i18n/useI18n'
import { Badge } from '../../shared/ui/Badge'
import { cn } from '../../shared/ui/cn'
import type { LocalizedProject } from './types'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Liste de projets en accordéon : un seul ouvert à la fois.
 * La carte ouverte est un îlot toujours sombre (classe « dark » locale) : les jetons de couleur
 * s'inversent d'eux-mêmes à l'intérieur, sans écrire de « dark: » dans les enfants.
 */
export function ProjectsAccordion({
  projects,
  defaultOpenIndex = 0,
}: {
  projects: LocalizedProject[]
  defaultOpenIndex?: number | null
}) {
  const { t } = useI18n()
  const baseId = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex)

  return (
    <ul className="flex flex-col gap-3" aria-label={t.projects.listLabel}>
      {projects.map((project, index) => {
        const isOpen = openIndex === index
        const buttonId = `${baseId}-btn-${index}`
        const panelId = `${baseId}-panel-${index}`

        return (
          <motion.li
            key={project.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: Math.min(index, 4) * 0.05, ease: EASE }}
            className={cn(
              'overflow-hidden rounded-2xl border transition-colors',
              isOpen
                ? 'dark border-line bg-night text-text'
                : 'border-transparent bg-surface-sunken text-text'
            )}
          >
            <h2 className="m-0">
              <button
                id={buttonId}
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="flex items-center gap-4 sm:gap-6">
                  <span
                    aria-hidden="true"
                    className="text-sm font-semibold text-text-muted tabular-nums"
                  >
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <span className="font-display text-lg font-semibold sm:text-xl">
                    {project.title}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300',
                    isOpen
                      ? 'rotate-45 bg-primary text-white'
                      : 'bg-surface-raised text-text shadow-sm'
                  )}
                >
                  <ArrowUpRight size={16} strokeWidth={2.4} />
                </span>
              </button>
            </h2>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-7 sm:px-8">
                    <p className="text-sm font-medium text-accent-text">
                      {project.category}
                      {project.featured && ` · ${t.projects.featured}`}
                    </p>
                    <p className="mt-2 text-text-muted">{project.tagline}</p>

                    <ul
                      className="mt-4 flex flex-wrap gap-2"
                      aria-label={t.projects.stackLabel}
                    >
                      {project.stack.map((tech) => (
                        <li key={tech}>
                          <Badge>{tech}</Badge>
                        </li>
                      ))}
                    </ul>

                    <LocalizedLink
                      to="project"
                      params={{ slug: project.slug }}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-text underline-offset-4 hover:text-accent-text hover:underline"
                    >
                      {t.projects.view}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </LocalizedLink>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        )
      })}
    </ul>
  )
}
