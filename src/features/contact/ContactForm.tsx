import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Loader2, Send, XCircle } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { cn } from '../../shared/ui/cn'
import { useContactForm } from './useContactForm'

/** Délai minimal entre l'affichage du formulaire et l'envoi : un humain n'écrit pas un message en moins de 3 s. */
const MIN_DELAY_MS = 3000

const FIELD =
  'w-full rounded-xl border border-line bg-surface-sunken px-4 py-3 text-base text-text outline-none transition-colors placeholder:text-text-muted focus:border-primary-text focus:bg-surface'
const ERROR_TEXT = 'mt-1.5 text-sm text-red-700 dark:text-red-300'

export function ContactForm() {
  const { t } = useI18n()
  const f = t.contact.form
  const formRef = useRef<HTMLFormElement>(null)
  const openedAt = useRef(0)
  const { status, sendMessage, pretendSent, reset } = useContactForm()
  const [errors, setErrors] = useState<{
    name?: string
    email?: string
    message?: string
  }>({})

  useEffect(() => {
    openedAt.current = Date.now()
  }, [status])

  const validate = (data: FormData) => {
    const name = String(data.get('from_name') ?? '').trim()
    const email = String(data.get('from_email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const next: typeof errors = {}

    if (name.length < 2) next.name = f.errors.name
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = f.errors.email
    if (message.length < 10) next.message = f.errors.message

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = formRef.current
    if (!form) return

    const data = new FormData(form)
    if (!validate(data)) return

    // Champ piège : invisible pour une personne, rempli par la plupart des robots.
    const trap = String(data.get('website') ?? '')
    const tooFast = Date.now() - openedAt.current < MIN_DELAY_MS
    if (trap || tooFast) {
      pretendSent()
      return
    }

    await sendMessage(form)
    form.reset()
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-2xl border border-line bg-surface-raised p-10 text-center"
      >
        <CheckCircle2 size={40} aria-hidden="true" className="text-accent-text" />
        <h2 className="mt-4 text-xl font-semibold">{f.success.title}</h2>
        <p className="mt-1 text-text-muted">{f.success.text}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 text-sm font-semibold text-primary-text underline-offset-4 hover:underline"
        >
          {f.success.again}
        </button>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-line bg-surface-raised p-6 sm:p-8"
    >
      <div className="flex items-center gap-3 border-b border-line pb-5">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-text text-xs font-bold text-surface"
        >
          AR
        </span>
        <div>
          <h2 className="font-display text-lg font-semibold">{f.heading}</h2>
          <p className="text-sm text-text-muted">{f.subheading}</p>
        </div>
      </div>

      <div>
        <label htmlFor="from_name" className="mb-1.5 block text-sm font-medium">
          {f.name}
        </label>
        <input
          id="from_name"
          name="from_name"
          type="text"
          autoComplete="name"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'err-name' : undefined}
          className={FIELD}
          placeholder={f.namePlaceholder}
        />
        {errors.name && (
          <p id="err-name" className={ERROR_TEXT}>
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="from_email" className="mb-1.5 block text-sm font-medium">
          {f.email}
        </label>
        <input
          id="from_email"
          name="from_email"
          type="email"
          autoComplete="email"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'err-email' : undefined}
          className={FIELD}
          placeholder={f.emailPlaceholder}
        />
        {errors.email && (
          <p id="err-email" className={ERROR_TEXT}>
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          {f.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'err-message' : undefined}
          className={cn(FIELD, 'resize-none')}
          placeholder={f.messagePlaceholder}
        />
        {errors.message && (
          <p id="err-message" className={ERROR_TEXT}>
            {errors.message}
          </p>
        )}
      </div>

      {/* Champ piège (honeypot) : hors écran, ignoré des lecteurs d'écran et du clavier. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-700/30 bg-red-700/10 px-4 py-3 text-sm text-red-700 dark:border-red-300/30 dark:text-red-300"
        >
          <XCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
          {f.errors.send}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-strong disabled:opacity-60"
      >
        {status === 'sending' ? (
          <>
            <Loader2 size={16} aria-hidden="true" className="animate-spin" />
            {f.sending}
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" />
            {f.send}
          </>
        )}
      </button>
    </form>
  )
}
