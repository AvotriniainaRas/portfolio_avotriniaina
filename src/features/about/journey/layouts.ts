import { ribbonPath, smoothCurve, type Point } from './ribbon'

/**
 * Les deux dispositions du chemin. Toutes les valeurs sont dans le repère du SVG (viewBox) ;
 * les composants les convertissent en pourcentages et en unités « cqw », si bien que tout se met
 * à l'échelle ensemble, sans jamais se décaler.
 */
export interface PinSpot {
  /** Pied de l'épingle, posé sur la ligne centrale du ruban. */
  x: number
  y: number
  /** Rayon de l'anneau extérieur. */
  r: number
  /** Hauteur de la tige entre le socle et le bas de l'anneau. */
  stem: number
  /** Côté du texte par rapport à l'épingle (disposition verticale) ; en haut en disposition panoramique. */
  textSide: 'top' | 'left' | 'right'
}

export interface Layout {
  width: number
  height: number
  path: string
  /** Points de départ et d'arrivée, pour le dégradé. */
  from: Point
  to: Point
  pins: PinSpot[]
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Vue panoramique : un ruban ondulant qui descend de gauche à droite. */
export function panoramaLayout(count: number): Layout {
  const width = 1100
  const height = 520
  const left = 90
  const gap = (width - 2 * left) / Math.max(1, count - 1)

  const pins: PinSpot[] = Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0 : i / (count - 1)
    return {
      x: left + i * gap,
      // Alternance crête / creux, avec une pente douce vers le bas.
      y: lerp(228, 446, t) + (i % 2 === 0 ? -34 : 34),
      r: lerp(28, 46, t),
      stem: 34,
      textSide: 'top',
    }
  })

  const first = pins[0]
  const last = pins[count - 1]
  const start: Point = { x: 0, y: first.y - 28 }
  const end: Point = { x: width - 34, y: last.y - 22 }
  const center = smoothCurve([start, ...pins.map((p) => ({ x: p.x, y: p.y })), end])
  const path = ribbonPath(center, (t) => 6 + 50 * Math.pow(t, 1.15))

  return { width, height, path, from: start, to: end, pins }
}

/** Vue étroite : un ruban en serpentin qui descend, avec un virage en épingle à chaque extrémité. */
export function serpentineLayout(count: number): Layout {
  const width = 360
  const rowGap = 200
  const top = 175
  const xLeft = 50
  const xRight = 310
  const bulge = 30
  const height = top + (count - 1) * rowGap + 70

  const center: Point[] = [{ x: 0, y: top }]
  const arc = (cx: number, cy: number, side: 1 | -1) => {
    for (let k = 1; k <= 24; k++) {
      const a = (k / 24) * Math.PI
      center.push({
        x: cx + side * bulge * Math.sin(a),
        y: cy - (rowGap / 2) * Math.cos(a),
      })
    }
  }

  for (let i = 0; i < count; i++) {
    const y = top + i * rowGap
    const goingRight = i % 2 === 0
    // Ligne droite de la rangée…
    const targetX = goingRight ? xRight : xLeft
    const startX = center[center.length - 1].x
    for (let k = 1; k <= 12; k++) center.push({ x: lerp(startX, targetX, k / 12), y })
    // …puis le virage vers la rangée suivante.
    if (i < count - 1) arc(targetX, y + rowGap / 2, goingRight ? 1 : -1)
  }

  const pins: PinSpot[] = Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0 : i / (count - 1)
    const goingRight = i % 2 === 0
    return {
      x: goingRight ? 85 : 275,
      y: top + i * rowGap,
      r: lerp(24, 34, t),
      stem: 26,
      textSide: goingRight ? 'right' : 'left',
    }
  })

  const path = ribbonPath(center, (t) => 8 + 32 * Math.pow(t, 1.1))
  return { width, height, path, from: center[0], to: center[center.length - 1], pins }
}
