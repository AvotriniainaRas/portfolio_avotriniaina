/**
 * Géométrie du ruban : on décrit la LIGNE CENTRALE du chemin par une suite de points, puis on en
 * déduit un contour fermé de largeur variable (fin au départ, large à l'arrivée = effet de perspective).
 * Tout est calculé une fois pour toutes, sans aucune dépendance : le résultat est une simple chaîne SVG.
 */
export interface Point {
  x: number
  y: number
}

/** Courbe de Catmull-Rom uniforme : elle PASSE par chaque point de contrôle, donc par chaque épingle. */
export function smoothCurve(controls: Point[], samplesPerSegment = 32): Point[] {
  const pts = [controls[0], ...controls, controls[controls.length - 1]]
  const out: Point[] = []
  for (let i = 1; i < pts.length - 2; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1], pts[i], pts[i + 1], pts[i + 2]]
    for (let s = 0; s < samplesPerSegment; s++) {
      const t = s / samplesPerSegment
      const t2 = t * t
      const t3 = t2 * t
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 *
        (2 * b +
          (-a + c) * t +
          (2 * a - 5 * b + 4 * c - d) * t2 +
          (-a + 3 * b - 3 * c + d) * t3)
      out.push({ x: f(p0.x, p1.x, p2.x, p3.x), y: f(p0.y, p1.y, p2.y, p3.y) })
    }
  }
  out.push(controls[controls.length - 1])
  return out
}

/**
 * Contour d'un ruban autour d'une ligne centrale.
 * `widthAt(t)` donne la largeur (t va de 0 à 1 le long du chemin) ; les deux extrémités sont arrondies.
 */
export function ribbonPath(center: Point[], widthAt: (t: number) => number): string {
  const n = center.length
  const left: Point[] = []
  const right: Point[] = []
  const dirs: Point[] = []

  center.forEach((p, i) => {
    const a = center[Math.max(0, i - 1)]
    const b = center[Math.min(n - 1, i + 1)]
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1
    const d = { x: (b.x - a.x) / len, y: (b.y - a.y) / len }
    const normal = { x: -d.y, y: d.x }
    const half = widthAt(i / (n - 1)) / 2
    dirs.push(d)
    left.push({ x: p.x + normal.x * half, y: p.y + normal.y * half })
    right.push({ x: p.x - normal.x * half, y: p.y - normal.y * half })
  })

  /** Demi-cercle d'extrémité : de `from` à `to`, en passant par la pointe. */
  const cap = (i: number, tip: 1 | -1): Point[] => {
    const p = center[i]
    const d = dirs[i]
    const half = widthAt(i / (n - 1)) / 2
    const normal = { x: -d.y, y: d.x }
    const pts: Point[] = []
    for (let k = 1; k < 8; k++) {
      const theta = (k / 8) * Math.PI
      const sideSign = tip === 1 ? 1 : -1
      pts.push({
        x:
          p.x +
          (normal.x * Math.cos(theta) * sideSign + d.x * Math.sin(theta) * tip) * half,
        y:
          p.y +
          (normal.y * Math.cos(theta) * sideSign + d.y * Math.sin(theta) * tip) * half,
      })
    }
    return pts
  }

  const contour = [...left, ...cap(n - 1, 1), ...[...right].reverse(), ...cap(0, -1)]
  const f = (v: number) => v.toFixed(1)
  return `M${contour.map((p) => `${f(p.x)} ${f(p.y)}`).join('L')}Z`
}
