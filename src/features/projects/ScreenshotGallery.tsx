import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { useI18n } from '../../i18n/useI18n'
import { cn } from '../../shared/ui/cn'
import { getScreenshots, type Screenshot } from '../showcase/screenshots'

/**
 * Les captures d'un projet, agrandissables.
 * L'agrandissement utilise l'élément natif <dialog> ouvert avec showModal() : le navigateur gère
 * le piège du focus, la touche Échap et l'inertie du reste de la page. On n'ajoute que les flèches.
 */
export function ScreenshotGallery({ slug, title }: { slug: string; title: string }) {
  const { t } = useI18n()
  const shots = getScreenshots(slug)
  const [current, setCurrent] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  const open = current !== null
  const go = (delta: number) =>
    setCurrent((i) => (i === null ? i : (i + delta + shots.length) % shots.length))

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  if (shots.length === 0) return null

  const close = () => {
    setCurrent(null)
    opener.current?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  const desktops = shots.filter((s) => s.kind === 'desktop')
  const mobiles = shots.filter((s) => s.kind === 'mobile')
  const shot: Screenshot | undefined = current === null ? undefined : shots[current]

  const thumb = (s: Screenshot, className: string) => (
    <li key={s.src}>
      <button
        type="button"
        onClick={(e) => {
          opener.current = e.currentTarget
          setCurrent(shots.indexOf(s))
        }}
        aria-label={t.projects.lightbox.open(s.subject)}
        className={cn(
          'group relative block w-full overflow-hidden rounded-lg border border-line bg-surface-sunken',
          className
        )}
      >
        <img
          src={s.src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
        <span
          aria-hidden="true"
          className="absolute right-2 bottom-2 flex h-8 w-8 items-center justify-center rounded-full bg-night/80 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <ZoomIn size={15} />
        </span>
      </button>
    </li>
  )

  return (
    <>
      {desktops.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2" aria-label={t.projects.gallery}>
          {desktops.map((s) => thumb(s, 'aspect-[2.15/1]'))}
        </ul>
      )}
      {mobiles.length > 0 && (
        <ul
          className={cn(
            'grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-5',
            desktops.length > 0 && 'mt-4'
          )}
          aria-label={t.projects.gallery}
        >
          {mobiles.map((s) => thumb(s, 'aspect-[9/19]'))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        aria-label={t.projects.lightbox.dialog}
        onClose={() => setCurrent(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        onKeyDown={onKeyDown}
        className="m-auto max-h-[92vh] w-[min(92vw,72rem)] overflow-visible bg-transparent p-0 backdrop:bg-black/80"
      >
        {shot && (
          <figure className="relative flex flex-col items-center">
            <img
              src={shot.src}
              alt={t.showcase.screenshotAlt(title, shot.subject)}
              className="max-h-[82vh] w-auto max-w-full rounded-lg object-contain"
            />
            <figcaption className="mt-3 text-sm text-white/80">
              {shot.subject} ({(current ?? 0) + 1}/{shots.length})
            </figcaption>
          </figure>
        )}
        <button
          type="button"
          onClick={close}
          aria-label={t.projects.lightbox.close}
          className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg"
        >
          <X size={18} />
        </button>
        {shots.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.projects.lightbox.previous}
              className="absolute top-1/2 left-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.projects.lightbox.next}
              className="absolute top-1/2 right-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </dialog>
    </>
  )
}
