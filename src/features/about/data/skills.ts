import {
  Cloud,
  Database,
  Layers,
  Layout,
  Network,
  Server,
  Smartphone,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Locale } from '../../../i18n/config'

export type SkillGroupId =
  'frontend' | 'backend' | 'mobile' | 'database' | 'devops' | 'architecture' | 'networks'

export interface SkillGroup {
  id: SkillGroupId
  icon: LucideIcon
  /** Les noms de technologies ne se traduisent pas ; seules quelques mentions changent. */
  skills: Record<Locale, string[]>
}

const same = (list: string[]): Record<Locale, string[]> => ({ fr: list, en: list })

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    icon: Layout,
    skills: same([
      'React',
      'Angular 17+',
      'TypeScript',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
    ]),
  },
  {
    id: 'backend',
    icon: Server,
    skills: {
      fr: ['Spring Boot', 'NestJS', 'Node.js', 'API REST', 'Laravel', 'JWT'],
      en: ['Spring Boot', 'NestJS', 'Node.js', 'REST API', 'Laravel', 'JWT'],
    },
  },
  {
    id: 'mobile',
    icon: Smartphone,
    skills: same(['Flutter', 'Dart', 'React Native']),
  },
  {
    id: 'database',
    icon: Database,
    skills: same(['PostgreSQL', 'MySQL', 'SQLite', 'Prisma']),
  },
  {
    id: 'devops',
    icon: Cloud,
    skills: same([
      'Git',
      'GitHub',
      'GitLab',
      'Docker',
      'CI/CD',
      'Linux',
      'Nginx',
      'Supabase',
      'Cloudflare',
    ]),
  },
  {
    id: 'architecture',
    icon: Layers,
    skills: {
      fr: ['Clean Architecture', 'MVC', 'Principes SOLID', 'Microservices'],
      en: ['Clean Architecture', 'MVC', 'SOLID principles', 'Microservices'],
    },
  },
  {
    id: 'networks',
    icon: Network,
    skills: {
      fr: [
        'Routage (OSPF, EIGRP, RIP)',
        'VLANs',
        'Administration réseau',
        'Packet Tracer',
        'TCP/IP',
      ],
      en: [
        'Routing (OSPF, EIGRP, RIP)',
        'VLANs',
        'Network administration',
        'Packet Tracer',
        'TCP/IP',
      ],
    },
  },
]
