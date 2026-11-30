import { motion } from 'framer-motion'
import { MessageCircle, ShieldCheck, Target } from 'lucide-react'
import { useI18n } from '../../../i18n/useI18n'
import { cn } from '../../../shared/ui/cn'

const EASE = [0.22, 1, 0.36, 1] as const
const ICONS = [Target, MessageCircle, ShieldCheck]

/** Trois arguments empilés : le premier est mis en avant (pastille pleine), les autres ont une pastille claire. */
export function TrustPoints() {
  const { t } = useI18n()

  return (
    <ul className="mt-8 flex list-none flex-col gap-6 p-0">
      {t.why.points.map((point, index) => {
        const Icon = ICONS[index]
        const featured = index === 0
        return (
          <motion.li
            key={point.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
            className="flex items-start gap-4"
          >
            <span
              aria-hidden="true"
              className={cn(
                'flex h-12 w-12 shrink-0 items-center justify-center rounded-full',
                featured
                  ? 'bg-primary text-white shadow-print'
                  : 'border border-line bg-surface text-primary-text'
              )}
            >
              <Icon size={20} strokeWidth={2} />
            </span>
            <div>
              <h3 className="text-base font-semibold text-text">{point.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">{point.text}</p>
            </div>
          </motion.li>
        )
      })}
    </ul>
  )
}
