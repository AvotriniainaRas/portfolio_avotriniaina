/** Les services, dans l'ordre d'affichage. Les textes vivent dans les dictionnaires (t.services.items[id]). */
export const SERVICE_IDS = ['web', 'mobile', 'deployment', 'rescue'] as const

export type ServiceId = (typeof SERVICE_IDS)[number]
