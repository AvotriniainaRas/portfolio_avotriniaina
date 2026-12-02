import { motion } from 'framer-motion'
import avatar from '../../assets/portraits/cutout.webp'
import { LocalizedLink } from '../../i18n/LocalizedLink'
import { useI18n } from '../../i18n/useI18n'

export function HeroPhoto() {
  const { t } = useI18n()
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-fit"
    >
      {/* Portrait — fond détouré, plus de forme bleue derrière */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative mx-auto h-60 w-60 overflow-hidden rounded-full border-4 border-white shadow-2xl dark:border-gray-800 sm:h-72 sm:w-72"
      >
        <img
          src={avatar}
          alt={t.hero.photoAlt}
          width={700}
          height={820}
          // C'est l'élément le plus grand visible au chargement (LCP) : on demande son téléchargement en priorité
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </motion.div>

      {/* Deux boutons en pilule sous la photo : action principale puis action secondaire */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <LocalizedLink
          to="contact"
          className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
        >
          {t.nav.cta}
        </LocalizedLink>
        <LocalizedLink
          to="about"
          className="inline-flex h-12 items-center justify-center rounded-full border border-line px-6 text-sm font-semibold text-text transition-colors hover:bg-surface-sunken"
        >
          {t.hero.ctaAbout}
        </LocalizedLink>
      </motion.div>
    </motion.div>
  )
}
