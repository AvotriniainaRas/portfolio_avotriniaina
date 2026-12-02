import { motion } from 'framer-motion'
import { BADGES } from './data/badges'

/**
 * Pastilles de technologies. `floating` : elles flottent doucement (grand écran).
 * Sans `floating` (mobile et tablette) : même forme, mêmes couleurs, mêmes inclinaisons, mais immobiles.
 */
export function BadgesCluster({ floating = true }: { floating?: boolean }) {
  return (
    <div
      className={
        floating
          ? 'mx-auto flex max-w-[15rem] flex-wrap justify-center gap-2.5 lg:mr-0 lg:ml-auto lg:justify-end'
          : 'mx-auto flex max-w-sm flex-wrap justify-center gap-2.5'
      }
    >
      {BADGES.map((badge, index) => (
        <motion.span
          key={badge.label}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={
            floating ? { opacity: 1, scale: 1, y: [0, -5, 0] } : { opacity: 1, scale: 1 }
          }
          transition={{
            opacity: { duration: 0.5, delay: 0.7 + index * 0.07 },
            scale: { duration: 0.5, delay: 0.7 + index * 0.07 },
            ...(floating && {
              y: {
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut' as const,
                delay: badge.floatDelay,
              },
            }),
          }}
          style={{ rotate: badge.rotate }}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shadow-sm ${
            badge.variant === 'solid'
              ? 'bg-primary text-white'
              : 'border border-gray-200 bg-white text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200'
          }`}
        >
          {badge.label}
        </motion.span>
      ))}
    </div>
  )
}
