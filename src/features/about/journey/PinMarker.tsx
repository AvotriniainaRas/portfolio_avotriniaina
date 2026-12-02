import { cn } from '../../../shared/ui/cn'
import type { PinSpot } from './layouts'

/**
 * Une épingle de carte : un anneau épais (deux teintes en alternance), un disque clair avec le numéro,
 * une tige fine et un petit socle posé sur le chemin.
 * Les tailles sont en « cqw » (1 cqw = 1 % de la largeur du conteneur) : l'épingle grandit et rétrécit
 * exactement comme le tracé SVG qui est derrière elle.
 */
export function PinMarker({
  pin,
  index,
  vbWidth,
  vbHeight,
}: {
  pin: PinSpot
  index: number
  vbWidth: number
  vbHeight: number
}) {
  const cq = (n: number) => `${(n / vbWidth) * 100}cqw`
  const top = pin.y - pin.stem - pin.r * 2
  const inner = pin.r * 1.28

  return (
    <div
      aria-hidden="true"
      className="absolute"
      style={{
        left: `${(pin.x / vbWidth) * 100}%`,
        top: `${(top / vbHeight) * 100}%`,
        width: cq(pin.r * 2),
        height: cq(pin.r * 2 + pin.stem),
        transform: 'translateX(-50%)',
      }}
    >
      <div
        className={cn(
          'flex items-center justify-center rounded-full shadow-print',
          index % 2 === 0 ? 'bg-primary' : 'bg-accent'
        )}
        style={{ width: cq(pin.r * 2), height: cq(pin.r * 2) }}
      >
        <span
          className="flex items-center justify-center rounded-full bg-surface font-sans font-bold text-text"
          style={{ width: cq(inner), height: cq(inner), fontSize: cq(pin.r * 0.7) }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      {/* Tige */}
      <span
        className="absolute left-1/2 -translate-x-1/2 bg-text"
        style={{ top: cq(pin.r * 2), width: cq(3), height: cq(pin.stem) }}
      />
      {/* Socle posé sur le ruban */}
      <span
        className="absolute left-1/2 -translate-x-1/2 rounded-full bg-text"
        style={{
          top: cq(pin.r * 2 + pin.stem - 2.5),
          width: cq(pin.r * 0.7),
          height: cq(5),
        }}
      />
    </div>
  )
}
