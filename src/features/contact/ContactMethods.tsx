import { useI18n } from '../../i18n/useI18n'
import { CONTACT_METHODS } from './data/contactMethods'

// E-mail et téléphone sont déjà mis en avant dans ContactInfoBlocks :
// ici, seulement les canaux complémentaires.
const OTHER_CHANNELS = CONTACT_METHODS.filter(
  (m) => m.id === 'linkedin' || m.id === 'github' || m.id === 'facebook'
)

export function ContactMethods() {
  const { t } = useI18n()

  return (
    <div className="mt-10">
      <p className="mb-3 text-sm font-medium text-text-muted">{t.contact.elsewhere}</p>
      <ul className="flex flex-wrap gap-2.5">
        {OTHER_CHANNELS.map((method) => {
          const Icon = method.icon
          return (
            <li key={method.id}>
              <a
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-surface-sunken"
              >
                <Icon size={15} aria-hidden="true" />
                {method.label}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
