import type { Locale } from '../../i18n/config'

/** Tout ce qui change d'une langue à l'autre : un projet existe en français ET en anglais. */
export interface ProjectText {
  title: string
  tagline: string
  category: string
  /** Contexte et besoin */
  context: string
  architecture: string
  features: string[]
  highlights: string[]
}

export interface Project {
  slug: string
  /** Choisit le visuel généré tant qu'il n'y a pas de capture : fenêtre de navigateur ou téléphone. */
  kind: 'web' | 'mobile'
  featured: boolean
  /** Les noms de technologies ne se traduisent pas. */
  stack: string[]
  links?: { github?: string; demo?: string }
  text: Record<Locale, ProjectText>
}

/** Le projet « à plat », dans la langue demandée : c'est ce que les composants affichent. */
export type LocalizedProject = Omit<Project, 'text'> & ProjectText

export function localizeProject(project: Project, locale: Locale): LocalizedProject {
  const { text, ...common } = project
  return { ...common, ...text[locale] }
}
