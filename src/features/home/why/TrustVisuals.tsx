import { motion } from 'framer-motion'
import { useI18n } from '../../../i18n/useI18n'
import portrait from '../../../assets/avotriniaina_smile_2.jpg'
import portraitSecondary from '../../../assets/Avotriniaina-cutout.webp'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Composition de visuels : grande photo portrait, seconde photo qui chevauche son coin inférieur gauche
 * (liseré de la couleur du fond pour la détacher) et badge circulaire du chiffre clé par-dessus les deux.
 */
export function TrustVisuals() {
  const { t } = useI18n()

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: EASE }}
      className="relative mx-auto w-full max-w-md pb-10 lg:max-w-none"
    >
      <img
        src={portrait}
        alt={t.hero.photoAlt}
        width={760}
        height={950}
        loading="lazy"
        className="ml-auto aspect-[4/5] w-[76%] rounded-[2rem] border border-line object-cover object-top shadow-print"
      />
      <img
        src={portraitSecondary}
        alt=""
        width={400}
        height={469}
        loading="lazy"
        className="absolute bottom-16 left-0 aspect-[4/5] w-[42%] rounded-3xl border-[6px] border-surface-sunken bg-surface-sunken object-cover object-top shadow-print"
      />
      <div className="absolute bottom-2 left-[26%] flex h-28 w-28 flex-col items-center justify-center rounded-full border-[6px] border-surface-sunken bg-primary text-center text-white shadow-print sm:h-32 sm:w-32">
        <p className="font-display text-3xl leading-none font-semibold sm:text-4xl">
          {t.hero.statValue}
          <span aria-hidden="true">+</span>
        </p>
        <p className="mt-1 max-w-[5.5rem] text-[11px] leading-tight font-medium sm:text-xs">
          {t.why.badgeLabel}
        </p>
      </div>
    </motion.div>
  )
}
