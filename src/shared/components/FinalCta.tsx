import { motion } from 'framer-motion'
import { CalendarDays } from 'lucide-react'
import { CAL_URL } from '../../config/site'
import { LocalizedLink } from '../../i18n/LocalizedLink'
import { useI18n } from '../../i18n/useI18n'

const EASE = [0.22, 1, 0.36, 1] as const
const EMAIL = 'avotriniainaras2@gmail.com'

/**
 * Bannière de fin de page : toujours sombre (classe « dark » locale).
 * Les réseaux sociaux ne sont pas répétés ici : ils sont déjà dans le pied de page juste dessous.
 */
export function FinalCta() {
  const { t } = useI18n()
  const c = t.finalCta

  return (
    <section
      aria-labelledby="final-cta-title"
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
          id="final-cta-title"
          className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl"
        >
          {c.titleBefore}
          <span className="text-primary-text">{c.titleHighlight}</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-gray-400">{c.description}</p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LocalizedLink
            to="contact"
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-strong sm:w-auto"
          >
            {c.contact}
          </LocalizedLink>
          <a
            href={CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-sm font-semibold text-text transition-colors hover:bg-white/10 sm:w-auto"
          >
            <CalendarDays aria-hidden="true" size={16} />
            {c.book}
            <span className="sr-only"> {c.newTab}</span>
          </a>
        </div>

        <p className="mt-6 text-sm text-gray-400">
          {c.orWrite}{' '}
          <a
            href={`mailto:${EMAIL}`}
            className="font-medium text-gray-200 underline underline-offset-4 hover:text-white"
          >
            {EMAIL}
          </a>
        </p>
      </motion.div>
    </section>
  )
}
