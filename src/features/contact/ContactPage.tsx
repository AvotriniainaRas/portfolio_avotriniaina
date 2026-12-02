import { CalendarDays } from 'lucide-react'
import { CAL_URL } from '../../config/site'
import { useI18n } from '../../i18n/useI18n'
import { Section } from '../../shared/ui/Section'
import { ContactForm } from './ContactForm'
import { ContactInfoBlocks } from './ContactInfoBlocks'
import { ContactMethods } from './ContactMethods'

export function ContactPage() {
  const { t } = useI18n()
  const c = t.contact

  return (
    <Section labelledBy="contact-title">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1
            id="contact-title"
            className="text-3xl leading-[1.12] font-semibold sm:text-4xl"
          >
            {c.title}
          </h1>
          <p className="mt-4 max-w-xl text-text-muted">{c.intro}</p>

          <a
            href={CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line px-6 text-sm font-semibold text-text transition-colors hover:bg-surface-sunken"
          >
            <CalendarDays size={16} aria-hidden="true" />
            {c.book}
            <span className="sr-only">{t.finalCta.newTab}</span>
          </a>

          <ContactInfoBlocks />
          <ContactMethods />
        </div>

        <ContactForm />
      </div>
    </Section>
  )
}
