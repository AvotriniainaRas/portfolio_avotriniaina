import { motion } from 'framer-motion'
import { HeroBackground } from './HeroBackground'
import { HeroPhoto } from './HeroPhoto'
import { QuoteBlock } from './QuoteBlock'
import { StatBlock } from './StatBlock'
import { BadgesCluster } from './BadgesCluster'
import { SocialRow } from './SocialRow'
import { useI18n } from '../../i18n/useI18n'

const EASE = [0.22, 1, 0.36, 1] as const

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export function Hero() {
  const { t } = useI18n()
  return (
    <section className="relative px-6 pt-6 pb-8 sm:pt-8 sm:pb-12">
      <HeroBackground />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-6xl"
      >
        {/* Accroche centrée */}
        <div className="text-center">
          <motion.p
            variants={item}
            className="mb-3 inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-widest text-gray-500 uppercase dark:text-gray-400"
          >
            <span className="h-px w-6 bg-gray-400" aria-hidden="true" />
            {t.hero.greeting}
          </motion.p>

          <motion.h1
            variants={item}
            className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
          >
            {t.hero.titleBefore}
            <span className="text-primary-text">{t.hero.firstName}</span>{' '}
            <span className="text-accent-text">{t.hero.lastName}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-4 max-w-md text-lg text-gray-600 dark:text-gray-400"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Mobile et tablette : les mêmes pastilles que sur grand écran, mais immobiles */}
          <motion.div variants={item} className="mt-6 lg:hidden">
            <BadgesCluster floating={false} />
          </motion.div>
        </div>

        {/* Citation/stat — photo — badges/réseaux */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.78fr_1fr_0.78fr] lg:gap-6">
          <div className="order-2 flex flex-col items-center lg:order-1 lg:items-start">
            <QuoteBlock />
            <StatBlock />
          </div>

          <motion.div variants={item} className="order-1 lg:order-2">
            <HeroPhoto />
          </motion.div>

          <div className="order-3 hidden flex-col items-end lg:flex">
            <BadgesCluster />
            <SocialRow />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
