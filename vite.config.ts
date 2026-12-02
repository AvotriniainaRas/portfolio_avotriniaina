import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { seoFiles } from './vite-plugins/seo-files'
import { staticPages } from './vite-plugins/static-pages'
import { resolveSiteUrl } from './src/config/siteUrl'

export default defineConfig(({ mode }) => {
  // Lit VITE_SITE_URL (fichier .env ou variable d'environnement du build) pour le sitemap.
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  return {
    plugins: [
      react(),
      tailwindcss(),
      seoFiles(resolveSiteUrl(env.VITE_SITE_URL)),
      staticPages(resolveSiteUrl(env.VITE_SITE_URL)),
    ],
    // Tests : jsdom simule un navigateur ; les fichiers *.test.ts(x) sont placés à côté du code testé.
    test: {
      environment: 'jsdom',
      include: ['src/**/*.test.{ts,tsx}'],
      restoreMocks: true,
      setupFiles: ['src/test-setup.ts'],
    },
    build: {
      rollupOptions: {
        output: {
          // Les noms de captures contiennent des accents (alt lisibles) : on les retire des fichiers
          // générés, pour des URL ASCII sûres sur n'importe quel serveur.
          assetFileNames: (asset) => {
            const clean = (asset.names?.[0] ?? 'asset')
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
            const ext = clean.includes('.') ? clean.slice(clean.lastIndexOf('.')) : ''
            const base = ext ? clean.slice(0, -ext.length) : clean
            return `assets/${base}-[hash]${ext}`
          },
        },
      },
    },
  }
})
