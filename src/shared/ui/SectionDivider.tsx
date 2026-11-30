import { Container } from './Container'

/**
 * Petit trait entre deux sections de même fond : il garde la couleur de fond des sections
 * (jeton surface-sunken) et ne s'étend que sur la largeur du contenu, comme le défilement des technologies.
 * À n'utiliser qu'entre deux sections « sunken » ; décoratif, donc masqué aux lecteurs d'écran.
 */
export function SectionDivider() {
  return (
    <div aria-hidden="true" className="bg-surface-sunken">
      <Container>
        <div className="h-px bg-line" />
      </Container>
    </div>
  )
}
