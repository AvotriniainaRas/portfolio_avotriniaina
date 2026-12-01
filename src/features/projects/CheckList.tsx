import { Check } from 'lucide-react'

/** Liste à puces « coche » : chaque ligne est précédée d'une coche bleue, sans cercle. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-text-muted">
          <Check
            aria-hidden="true"
            size={20}
            strokeWidth={2.5}
            className="mt-0.5 shrink-0 text-primary-text"
          />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  )
}
