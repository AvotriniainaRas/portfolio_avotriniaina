import { MapPin, MessageCircle } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { CONTACT_METHODS } from './data/contactMethods'

const email = CONTACT_METHODS.find((m) => m.id === 'email')!
const phone = CONTACT_METHODS.find((m) => m.id === 'phone')!

const linkClass = 'text-text-muted underline-offset-4 hover:text-text hover:underline'

export function ContactInfoBlocks() {
  const { t } = useI18n()
  const c = t.contact

  return (
    <div className="mt-10 flex flex-col gap-6">
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary-text"
        >
          <MapPin size={18} />
        </span>
        <div>
          <p className="font-semibold">{c.location.label}</p>
          <p className="text-text-muted">{c.location.place}</p>
          <p className="text-text-muted">{c.location.availability}</p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary-text"
        >
          <MessageCircle size={18} />
        </span>
        <div>
          <p className="font-semibold">{c.direct.label}</p>
          <p>
            <a
              href={phone.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {phone.value}
            </a>
          </p>
          <p>
            <a href={email.href} className={linkClass}>
              {email.value}
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
