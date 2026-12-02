import { cn } from '../../../shared/ui/cn'

/** Le texte d'une étape : flèche pleine, titre court en gras, période et description concise. */
export function StepText({
  title,
  period,
  text,
  centered = false,
}: {
  title: string
  period: string
  text: string
  centered?: boolean
}) {
  return (
    <div className={cn(centered && 'text-center')}>
      <h3
        className={cn(
          'flex items-center gap-2 font-sans text-base leading-tight font-bold',
          centered && 'justify-center'
        )}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 10 12"
          className="h-3 w-2.5 shrink-0 fill-current text-primary-text"
        >
          <path d="M0 0 L10 6 L0 12 Z" />
        </svg>
        <span>{title}</span>
      </h3>
      <p className="mt-1 text-xs font-semibold text-accent-text">{period}</p>
      <p className="mt-1 text-sm text-text-muted">{text}</p>
    </div>
  )
}
