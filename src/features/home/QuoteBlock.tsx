import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'

const EASE = [0.22, 1, 0.36, 1] as const

export function QuoteBlock() {
  const { t } = useI18n()
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
      className="mx-auto max-w-[14rem] text-center lg:mx-0 lg:text-left"
    >
      <Quote size={24} className="mx-auto text-accent-text lg:mx-0" strokeWidth={2.2} />
      <p className="mt-3 text-sm text-gray-600 italic dark:text-gray-400">
        {t.hero.quote}
      </p>
    </motion.div>
  )
}
