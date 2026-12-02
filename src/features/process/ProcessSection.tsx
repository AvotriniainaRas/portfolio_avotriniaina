import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useI18n } from '../../i18n/useI18n'
import { cn } from '../../shared/ui/cn'
import { Section } from '../../shared/ui/Section'
import { SectionHeading } from '../../shared/ui/SectionHeading'

const STEP_IDS = ['exchange', 'scoping', 'mockup', 'development', 'delivery'] as const

/** Part de la progression totale à laquelle la frise a rattrapé le dernier nœud. */
const END = 0.9

// Colonnes explicites : sans elles, la grille évite la cellule du fil et crée des colonnes implicites
const COLUMN_CLASSES = [
  'lg:col-start-1',
  'lg:col-start-2',
  'lg:col-start-3',
  'lg:col-start-4',
  'lg:col-start-5',
]

/**
 * Nœud numéroté : il se remplit en bleu quand le fil l'a atteint.
 * Deux numéros superposés (encre dessous, blanc dans le remplissage) gardent le contraste dans les deux états.
 */
function Node({
  index,
  total,
  progress,
}: {
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const at = (index / (total - 1)) * END
  const fill = useTransform(progress, [at - 0.05, at], [0, 1], { clamp: true })
  const label = String(index + 1).padStart(2, '0')

  return (
    <span
      aria-hidden="true"
      className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 lg:row-start-2 border-line bg-surface font-display text-sm font-medium text-text"
    >
      {label}
      <motion.span
        style={{ opacity: fill }}
        className="absolute -inset-0.5 flex items-center justify-center rounded-full bg-primary text-white"
      >
        {label}
      </motion.span>
    </span>
  )
}

/**
 * Section « Process » : une frise de cinq étapes.
 * Ordinateur : un fil horizontal, les étapes alternent au-dessus et en dessous.
 * Mobile : le fil devient vertical, à gauche, et les étapes s'empilent.
 * Le fil se dessine au défilement ; avec « mouvement réduit », il est affiché complet d'emblée.
 */
export function ProcessSection() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 80%', 'end 60%'],
  })
  const complete = useMotionValue(1)
  const progress = reduce ? complete : scrollYProgress
  const line = useTransform(progress, [0, END], [0, 1], { clamp: true })

  return (
    <Section labelledBy="process-title">
      <SectionHeading
        id="process-title"
        wide
        title={
          <>
            {t.process.titleBefore}
            {t.process.titleHighlight}
          </>
        }
      />

      <ol
        ref={listRef}
        className="relative mt-10 flex flex-col gap-8 lg:grid lg:grid-cols-5 lg:grid-rows-[auto_2.5rem_auto] lg:gap-x-4 lg:gap-y-0"
      >
        {/* Fil vertical (mobile) : décor, il suit le centre des nœuds */}
        <li
          aria-hidden="true"
          role="presentation"
          className="pointer-events-none absolute inset-0 lg:hidden"
        >
          <span className="absolute top-5 bottom-5 left-5 w-0.5 -translate-x-1/2 bg-line" />
          <motion.span
            style={{ scaleY: line }}
            className="absolute top-5 bottom-5 left-5 w-0.5 origin-top -translate-x-1/2 bg-primary-text"
          />
        </li>
        {/* Fil horizontal (ordinateur) : de la moitié de la première colonne à la moitié de la dernière */}
        <li
          aria-hidden="true"
          role="presentation"
          className="relative hidden lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mx-[10%] lg:block lg:self-center"
        >
          <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-line" />
          <motion.span
            style={{ scaleX: line }}
            className="absolute inset-x-0 top-1/2 h-0.5 origin-left -translate-y-1/2 bg-primary-text"
          />
        </li>

        {STEP_IDS.map((id, index) => {
          const step = t.process.steps[id]
          const top = index % 2 === 0
          return (
            <li
              key={id}
              className={cn(
                'relative flex items-start gap-5 lg:row-span-3 lg:row-start-1 lg:grid lg:grid-rows-subgrid lg:items-center lg:justify-items-center lg:gap-0',
                COLUMN_CLASSES[index]
              )}
            >
              <Node index={index} total={STEP_IDS.length} progress={progress} />
              <div
                className={cn(
                  'min-w-0 pt-1.5 lg:max-w-[15rem] lg:pt-0 lg:text-center',
                  top
                    ? 'lg:row-start-1 lg:self-end lg:pb-3'
                    : 'lg:row-start-3 lg:self-start lg:pt-3'
                )}
              >
                <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm text-text-muted">{step.text}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
