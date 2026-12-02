import { lazy } from 'react'

/**
 * Chargement à la demande : seule l'accueil (la page d'arrivée, donc celle qui compte pour la vitesse
 * perçue) est dans le paquet principal. Les autres pages sont téléchargées au premier clic.
 * `Suspense` est posé dans RootLayout, autour de la zone de contenu.
 */
export const ProjectsPage = lazy(() =>
  import('../features/projects/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
)
export const ProjectDetailPage = lazy(() =>
  import('../features/projects/ProjectDetailPage').then((m) => ({
    default: m.ProjectDetailPage,
  }))
)
export const AboutPage = lazy(() =>
  import('../features/about/AboutPage').then((m) => ({ default: m.AboutPage }))
)
export const ContactPage = lazy(() =>
  import('../features/contact/ContactPage').then((m) => ({ default: m.ContactPage }))
)
export const NotFoundPage = lazy(() =>
  import('../shared/components/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
)
