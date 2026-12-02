import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { CV_FILES } from '../../config/cv'
import { LOCALES, type Locale } from '../../i18n/config'
import { useI18n } from '../../i18n/useI18n'
import { cn } from '../../shared/ui/cn'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Bannière de fin de la page À propos : même rôle et même présentation que la bannière finale
 * des autres pages (bleu nuit, toujours sombre), mais l'action est le téléchargement du CV.
 * La langue du site passe en premier et reçoit le bouton plein ; l'autre garde le bouton contour.
 */
export function CvCta() {
  const { locale, t } = useI18n()
  const ordered: Locale[] = [locale, ...LOCALES.filter((l) => l !== locale)]

  return (
    <section
      aria-labelledby="cv-cta-title"
      className="dark bg-night px-6 py-8 text-text sm:py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: EASE }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2
          id="cv-cta-title"
          className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl"
        >
          {t.about.cv.title}
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-gray-400">{t.about.cv.text}</p>

        <div
          role="group"
          aria-label={t.cv.groupLabel}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          {ordered.map((l, i) => (
            <a
              key={l}
              href={CV_FILES[l]}
              download
              lang={l}
              className={cn(
                'inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors sm:w-auto',
                i === 0
                  ? 'bg-primary text-white hover:bg-primary-strong'
                  : 'border border-white/30 text-text hover:bg-white/10'
              )}
            >
              <Download size={16} aria-hidden="true" />
              {t.cv.options[l]}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
