import { motion } from 'framer-motion'
import { LocalizedLink } from '../../i18n/LocalizedLink'
import { useI18n } from '../../i18n/useI18n'
import { Section } from '../../shared/ui/Section'
import { TrustPoints } from './why/TrustPoints'
import { TrustStats } from './why/TrustStats'
import { TrustVisuals } from './why/TrustVisuals'

const EASE = [0.22, 1, 0.36, 1] as const

export function WhyHireMe() {
  const { t } = useI18n()
  const w = t.why

  return (
    <Section tone="sunken" labelledBy="why-title">
      <div className="mx-auto grid max-w-5xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <TrustVisuals />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <h2
            id="why-title"
            className="font-display text-3xl leading-[1.15] font-semibold tracking-tight text-text sm:text-4xl"
          >
            {w.titleBefore}
            {w.titleHighlight}
            {w.titleAfter}
          </h2>
          <p className="mt-4 text-text-muted">{w.intro}</p>
          <TrustPoints />
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <LocalizedLink
              to="contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
            >
              {t.nav.cta}
            </LocalizedLink>
          </div>
        </motion.div>
      </div>

      <TrustStats />
    </Section>
  )
}
