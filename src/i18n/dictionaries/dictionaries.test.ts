import { describe, expect, it } from 'vitest'
import { DICTIONARIES } from '.'

/** Liste tous les chemins de clés d'un objet (ex. « contact.form.errors.name »). */
function keyPaths(value: unknown, prefix = ''): string[] {
  if (typeof value === 'function' || typeof value !== 'object' || value === null) {
    return [prefix]
  }
  return Object.entries(value).flatMap(([k, v]) =>
    keyPaths(v, prefix ? `${prefix}.${k}` : k)
  )
}

/** Liste les textes vides ou à moitié écrits. */
function suspiciousTexts(value: unknown, prefix = ''): string[] {
  if (typeof value === 'string') {
    // Un suffixe vide est volontaire (ex. un chiffre sans unité) : on ne signale que les autres champs.
    const emptyAllowed = prefix.endsWith('.suffix')
    return (value.trim() === '' && !emptyAllowed) || /TODO|FIXME|lorem/i.test(value)
      ? [prefix]
      : []
  }
  if (typeof value !== 'object' || value === null) return []
  return Object.entries(value).flatMap(([k, v]) =>
    suspiciousTexts(v, prefix ? `${prefix}.${k}` : k)
  )
}

describe('dictionnaires FR / EN', () => {
  it('ont exactement les mêmes clés', () => {
    expect(keyPaths(DICTIONARIES.en).sort()).toEqual(keyPaths(DICTIONARIES.fr).sort())
  })

  it('ne contiennent aucun texte vide ni provisoire', () => {
    expect(suspiciousTexts(DICTIONARIES.fr)).toEqual([])
    expect(suspiciousTexts(DICTIONARIES.en)).toEqual([])
  })

  it('ont un titre et une description SEO pour chaque page, de longueur raisonnable', () => {
    for (const locale of ['fr', 'en'] as const) {
      for (const key of ['home', 'projects', 'about', 'contact'] as const) {
        const { title, description } = DICTIONARIES[locale].seo[key]
        expect(title.length).toBeLessThanOrEqual(70)
        expect(description.length).toBeGreaterThan(50)
        expect(description.length).toBeLessThanOrEqual(200)
      }
    }
  })
})
