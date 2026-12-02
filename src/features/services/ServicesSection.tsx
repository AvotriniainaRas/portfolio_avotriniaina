import { motion } from 'framer-motion'
import { Globe, Rocket, Smartphone, Wrench, type LucideIcon } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { Section } from '../../shared/ui/Section'
import { SectionHeading } from '../../shared/ui/SectionHeading'
import { SERVICE_IDS, type ServiceId } from './data'

const EASE = [0.22, 1, 0.36, 1] as const

const SERVICE_ICONS: Record<ServiceId, LucideIcon> = {
  web: Globe,
  mobile: Smartphone,
  deployment: Rocket,
  rescue: Wrench,
}

/**
 * Section « Services » en frise : un cercle d'icône par service, reliés par un fil à points,
 * avec un numéro, un titre et une courte description. Pas de cartes.
 * Ordinateur : quatre colonnes avec un fil horizontal. Mobile : liste verticale avec un fil vertical.
 * Aucun prix n'est affiché : le chiffrage se discute après un premier échange.
 */
export function ServicesSection() {
  const { t } = useI18n()

  return (
    <Section tone="sunken" labelledBy="services-title">
      <SectionHeading
        id="services-title"
        wide
        title={
          <>
            {t.services.titleBefore}
            {t.services.titleHighlight}
          </>
        }
      />

      <ol className="relative mt-12 grid list-none gap-10 p-0 lg:grid-cols-4 lg:gap-6">
        {/* Fil vertical (mobile) */}
        <li
          aria-hidden="true"
          role="presentation"
          className="pointer-events-none absolute top-7 bottom-7 left-7 w-px -translate-x-1/2 bg-line lg:hidden"
        />
        {/* Fil horizontal à points (ordinateur) : de centre de cercle en centre de cercle */}
        <li
          aria-hidden="true"
          role="presentation"
          className="pointer-events-none absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-line lg:block"
        >
          {[25, 50, 75].map((position) => (
            <span
              key={position}
              style={{ left: `${((position - 12.5) / 75) * 100}%` }}
              className="absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-text"
            />
          ))}
        </li>

        {SERVICE_IDS.map((id, index) => {
          const Icon = SERVICE_ICONS[id]
          const service = t.services.items[id]
          return (
            <motion.li
              key={id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
              className="relative flex items-start gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
            >
              <span
                aria-hidden="true"
                className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-print"
              >
                <Icon size={24} strokeWidth={2} />
              </span>
              <div className="lg:mt-5">
                <p aria-hidden="true" className="text-sm font-semibold text-text-muted">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-0.5 font-display text-xl font-semibold text-text">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {service.summary}
                </p>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </Section>
  )
}
