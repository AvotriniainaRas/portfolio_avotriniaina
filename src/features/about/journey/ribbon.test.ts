import { describe, expect, it } from 'vitest'
import { ribbonPath, smoothCurve, type Point } from './ribbon'

const controls: Point[] = [
  { x: 0, y: 0 },
  { x: 100, y: 80 },
  { x: 200, y: 20 },
  { x: 300, y: 100 },
]

describe('smoothCurve', () => {
  it('passe exactement par chaque point de contrôle (donc par chaque épingle)', () => {
    const curve = smoothCurve(controls, 16)
    for (const c of controls) {
      const near = curve.some((p) => Math.hypot(p.x - c.x, p.y - c.y) < 0.001)
      expect(near).toBe(true)
    }
  })

  it('commence et finit aux extrémités', () => {
    const curve = smoothCurve(controls)
    expect(curve[0]).toEqual(controls[0])
    expect(curve[curve.length - 1]).toEqual(controls[controls.length - 1])
  })
})

describe('ribbonPath', () => {
  const path = ribbonPath(smoothCurve(controls), (t) => 10 + t * 20)

  it('produit un contour SVG fermé', () => {
    expect(path.startsWith('M')).toBe(true)
    expect(path.endsWith('Z')).toBe(true)
  })

  it('ne contient aucune valeur invalide', () => {
    expect(path).not.toMatch(/NaN|Infinity|undefined/)
  })
})
