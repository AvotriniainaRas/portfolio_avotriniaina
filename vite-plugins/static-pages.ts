import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'
import { LOCALES, DEFAULT_LOCALE, OG_LOCALES, type Locale } from '../src/i18n/config'
import { DICTIONARIES } from '../src/i18n/dictionaries'
import { buildPath, type RouteKey } from '../src/i18n/routes'
import { PROJECTS } from '../src/features/projects/data/projects'
import { localizeProject } from '../src/features/projects/types'

const SITE_NAME = 'Avotriniaina Ras'
const OG_IMAGE = '/og-image.png'

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

interface PageMeta {
  key: RouteKey
  params?: Record<string, string>
  locale: Locale
  title: string
  description: string
}

/**
 * Génère, après le build, une copie de index.html PAR PAGE et PAR LANGUE (dist/fr/projets/index.html...),
 * dont le <head> contient déjà le bon titre, la bonne description, Open Graph, canonical et hreflang.
 *
 * Pourquoi ? Les robots de WhatsApp, LinkedIn, Facebook ou Slack ne lancent PAS le JavaScript :
 * ils lisent le HTML tel que le serveur l'envoie. Avec un seul index.html, tous les liens partagés
 * afficheraient le même aperçu. Le site reste une application React : une fois chargé, React reprend
 * la main et remplace ces balises par les siennes (voir LocaleLayout).
 */
export function staticPages(siteUrl: string): Plugin {
  let outDir = 'dist'

  function pages(): PageMeta[] {
    const result: PageMeta[] = []
    for (const locale of LOCALES) {
      const t = DICTIONARIES[locale]
      for (const key of ['home', 'projects', 'about', 'contact'] as const) {
        result.push({ key, locale, ...t.seo[key] })
      }
      for (const p of PROJECTS) {
        const project = localizeProject(p, locale)
        result.push({
          key: 'project',
          params: { slug: p.slug },
          locale,
          title: `${project.title} — ${SITE_NAME}`,
          description: project.tagline,
        })
      }
    }
    return result
  }

  function head(page: PageMeta): string {
    const url = (l: Locale) => `${siteUrl}${buildPath(page.key, l, page.params)}`
    const title = escape(page.title)
    const description = escape(page.description)
    const image = `${siteUrl}${OG_IMAGE}`
    // data-prerender : repère ces balises pour que React les retire une fois la page chargée
    const tags = [
      `<title>${title}</title>`,
      `<meta name="description" content="${description}" />`,
      `<link rel="canonical" href="${url(page.locale)}" />`,
      ...LOCALES.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}" />`),
      `<link rel="alternate" hreflang="x-default" href="${url(DEFAULT_LOCALE)}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${SITE_NAME}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:image" content="${image}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:locale" content="${OG_LOCALES[page.locale]}" />`,
      `<meta property="og:url" content="${url(page.locale)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
      `<meta name="twitter:image" content="${image}" />`,
    ]
    return tags.map((tag) => tag.replace(/^<(\w+)/, '<$1 data-prerender')).join('\n    ')
  }

  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      for (const page of pages()) {
        const html = template
          .replace('<html lang="fr">', `<html lang="${page.locale}">`)
          .replace('</head>', `    ${head(page)}\n  </head>`)
        const dir = join(outDir, buildPath(page.key, page.locale, page.params))
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), html)
      }
    },
  }
}
