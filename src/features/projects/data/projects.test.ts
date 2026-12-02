import { describe, expect, it } from 'vitest'
import { LOCALES } from '../../../i18n/config'
import { localizeProject } from '../types'
import { PROJECTS } from './projects'

describe('données des projets', () => {
  it('ont des slugs uniques, sûrs pour une URL', () => {
    const slugs = PROJECTS.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('ont un texte complet dans chaque langue', () => {
    for (const project of PROJECTS) {
      for (const locale of LOCALES) {
        const p = localizeProject(project, locale)
        expect(p.title.trim(), `${project.slug} ${locale} title`).not.toBe('')
        expect(p.tagline.trim(), `${project.slug} ${locale} tagline`).not.toBe('')
      }
    }
  })

  it('ont au moins une technologie', () => {
    for (const project of PROJECTS) expect(project.stack.length).toBeGreaterThan(0)
  })
})
