import { describe, expect, it } from 'vitest'
import { LOCALES } from './config'
import { ROUTE_PATHS, buildPath, type RouteKey } from './routes'

describe('buildPath', () => {
  it('construit les adresses de chaque langue', () => {
    expect(buildPath('home', 'fr')).toBe('/fr')
    expect(buildPath('projects', 'fr')).toBe('/fr/projets')
    expect(buildPath('projects', 'en')).toBe('/en/projects')
    expect(buildPath('about', 'fr')).toBe('/fr/a-propos')
  })

  it('remplace le paramètre du projet', () => {
    expect(buildPath('project', 'en', { slug: 'budgetwise' })).toBe(
      '/en/projects/budgetwise'
    )
  })

  it("encode les caractères spéciaux d'un paramètre", () => {
    expect(buildPath('project', 'fr', { slug: 'a b/c' })).toBe('/fr/projets/a%20b%2Fc')
  })

  it('chaque page existe dans toutes les langues, sans doublon', () => {
    for (const locale of LOCALES) {
      const paths = (Object.keys(ROUTE_PATHS) as RouteKey[]).map(
        (key) => ROUTE_PATHS[key][locale]
      )
      expect(new Set(paths).size).toBe(paths.length)
    }
  })
})
