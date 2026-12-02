import type { Locale } from '../../../i18n/config'

export interface JourneyStep {
  id: string
  period: Record<Locale, string>
  title: Record<Locale, string>
  text: Record<Locale, string>
}

/** Les étapes du parcours, dans l'ordre chronologique. Ajouter ou retirer une étape adapte tout le tracé. */
export const JOURNEY: JourneyStep[] = [
  {
    id: 'bac',
    period: { fr: '2020 – 2022', en: '2020 – 2022' },
    title: { fr: 'Baccalauréats', en: 'Baccalaureates' },
    text: {
      fr: 'Série A, puis série D, à Morarano Chrome.',
      en: 'Series A, then series D, in Morarano Chrome.',
    },
  },
  {
    id: 'licence',
    period: { fr: '2023 – 2026', en: '2023 – 2026' },
    title: { fr: 'Licence en informatique', en: "Bachelor's in Computer Science" },
    text: {
      fr: "EMIT Fianarantsoa : plus de 10 projets concrets, du backend à l'interface.",
      en: 'EMIT Fianarantsoa: 10+ hands-on projects, from backend to interface.',
    },
  },
  {
    id: 'eray',
    period: { fr: 'Juin – août 2025', en: 'Jun – Aug 2025' },
    title: { fr: 'Stage chez Eray Digital', en: 'Internship at Eray Digital' },
    text: {
      fr: 'Système de gestion scolaire multi-rôles.',
      en: 'A multi-role school management system.',
    },
  },
  {
    id: 'odc',
    period: { fr: 'Formations complémentaires', en: 'Additional training' },
    title: { fr: 'Orange Digital Center', en: 'Orange Digital Center' },
    text: {
      fr: 'Attestations en DevOps et en IA générative.',
      en: 'Certificates in DevOps and generative AI.',
    },
  },
  {
    id: 'fbbm',
    period: { fr: 'Juil. – oct. 2026', en: 'Jul – Oct 2026' },
    title: { fr: 'Stage chez FBBM', en: 'Internship at FBBM' },
    text: {
      fr: "Gestion d'événements et application mobile de contrôle d'accès.",
      en: 'Event management and a mobile access-control app.',
    },
  },
  {
    id: 'master',
    period: { fr: 'Depuis 2026', en: 'Since 2026' },
    title: { fr: 'Master 1 en informatique', en: "Master's year 1 in Computer Science" },
    text: {
      fr: 'EMIT Fianarantsoa : architecture logicielle, DevOps et réseaux.',
      en: 'EMIT Fianarantsoa: software architecture, DevOps and networking.',
    },
  },
]
