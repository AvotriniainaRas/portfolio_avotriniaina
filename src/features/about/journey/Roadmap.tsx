import { useId, useMemo } from 'react'
import { useI18n } from '../../../i18n/useI18n'
import { cn } from '../../../shared/ui/cn'
import { JOURNEY } from './data'
import { panoramaLayout, serpentineLayout, type Layout } from './layouts'
import { PinMarker } from './PinMarker'
import { StepText } from './StepText'

/** Quelques ondes fines, très discrètes, qui habillent l'espace vide autour du tracé. */
function Waves({ width, height }: { width: number; height: number }) {
  const wave = (y: number, amp: number, phase: number) => {
    const pts = Array.from({ length: 41 }, (_, i) => {
      const x = (i / 40) * width
      return `${x.toFixed(1)} ${(y + Math.sin(i / 3.2 + phase) * amp).toFixed(1)}`
    })
    return `M${pts.join('L')}`
  }
  return (
    <g fill="none" strokeWidth="1.5" className="stroke-primary-text" opacity="0.14">
      <path d={wave(height * 0.86, 10, 0)} />
      <path d={wave(height * 0.9, 12, 1.4)} />
      <path d={wave(height * 0.94, 9, 2.6)} />
    </g>
  )
}

function RoadmapCanvas({ layout, className }: { layout: Layout; className?: string }) {
  const { locale } = useI18n()
  const gradientId = useId()
  const { width, height, pins } = layout
  const vertical = pins[0]?.textSide !== 'top'

  return (
    <ol
      className={cn('relative w-full [container-type:inline-size]', className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${width} ${height}`}
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            x1={layout.from.x}
            y1={layout.from.y}
            x2={layout.to.x}
            y2={layout.to.y}
          >
            <stop offset="0" stopColor="var(--color-primary-light)" />
            <stop offset="1" stopColor="var(--color-primary)" />
          </linearGradient>
        </defs>
        {!vertical && <Waves width={width} height={height} />}
        <path d={layout.path} fill={`url(#${gradientId})`} />
      </svg>

      {JOURNEY.map((step, i) => {
        const pin = pins[i]
        const circleTop = pin.y - pin.stem - pin.r * 2
        const circleBottom = pin.y - pin.stem
        const pct = (v: number, total: number) => `${(v / total) * 100}%`

        let textStyle: React.CSSProperties
        if (pin.textSide === 'top') {
          // Panorama : le texte est centré au-dessus de l'anneau.
          const w = 172
          textStyle = {
            left: pct(pin.x, width),
            bottom: pct(height - (circleTop - 12), height),
            width: `${(w / width) * 100}cqw`,
            transform: 'translateX(-50%)',
          }
        } else if (pin.textSide === 'right') {
          const x = pin.x + pin.r + 16
          textStyle = {
            left: pct(x, width),
            width: pct(width - 18 - x, width),
            bottom: pct(height - circleBottom, height),
          }
        } else {
          const x = pin.x - pin.r - 16
          textStyle = {
            left: pct(18, width),
            width: pct(x - 18, width),
            bottom: pct(height - circleBottom, height),
          }
        }

        return (
          <li key={step.id}>
            <PinMarker pin={pin} index={i} vbWidth={width} vbHeight={height} />
            <div className="absolute" style={textStyle}>
              <StepText
                title={step.title[locale]}
                period={step.period[locale]}
                text={step.text[locale]}
                centered={pin.textSide === 'top'}
              />
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/**
 * Feuille de route : vue panoramique sur grand écran, serpentin vertical sur tablette et mobile.
 * Les deux versions partagent les mêmes données et les mêmes composants ; seule la géométrie change,
 * et celle qui n'est pas affichée est retirée de l'arbre d'accessibilité (display: none).
 */
export function Roadmap() {
  const panorama = useMemo(() => panoramaLayout(JOURNEY.length), [])
  const serpentine = useMemo(() => serpentineLayout(JOURNEY.length), [])

  return (
    <>
      <RoadmapCanvas layout={panorama} className="hidden lg:block" />
      <RoadmapCanvas layout={serpentine} className="mx-auto max-w-md lg:hidden" />
    </>
  )
}
