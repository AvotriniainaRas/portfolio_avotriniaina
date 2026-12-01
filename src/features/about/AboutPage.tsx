import { ArrowDown } from 'lucide-react'
import portrait from '../../assets/avotriniaina_smile_2.jpg'
import { useI18n } from '../../i18n/useI18n'
import { Badge } from '../../shared/ui/Badge'
import { Section } from '../../shared/ui/Section'
import { SectionHeading } from '../../shared/ui/SectionHeading'
import { CvCta } from './CvCta'
import { SKILL_GROUPS } from './data/skills'
import { Roadmap } from './journey/Roadmap'

export function AboutPage() {
  const { locale, t } = useI18n()
  const a = t.about

  return (
    <>
      {/* Présentation : moi, sans objectif ni appel à l'action */}
      <Section labelledBy="about-title">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h1
              id="about-title"
              className="text-3xl leading-[1.12] font-semibold sm:text-4xl"
            >
              {a.title}
            </h1>
            <p className="mt-5 max-w-xl text-justify hyphens-auto text-text-muted">
              {a.intro}
            </p>
            <a
              href="#parcours"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line px-6 py-2 text-sm font-semibold text-text transition-colors hover:bg-surface-sunken"
            >
              {a.parcours.cta}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Rendu « tirage » : une plaque inclinée derrière la photo, coins très arrondis, ombre douce. */}
          <div className="relative mx-auto w-full max-w-[17rem] lg:max-w-[19rem]">
            <div
              aria-hidden="true"
              className="absolute inset-0 -rotate-3 rounded-[2rem] border border-line bg-surface-sunken"
            />
            <img
              src={portrait}
              alt={t.hero.photoAlt}
              width={760}
              height={950}
              className="relative aspect-[4/5] w-full rounded-[2rem] border border-line object-cover object-top shadow-print"
            />
          </div>
        </div>
      </Section>

      {/* Ce que j'apporte */}
      <Section tone="sunken" labelledBy="skills-title">
        <SectionHeading
          id="skills-title"
          title={a.skills.title}
          description={a.skills.description}
          wide
        />
        {/* Grille de cartes identiques ; la dernière ligne, incomplète, reste alignée à gauche. */}
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map(({ id, icon: Icon, skills }) => (
            <li key={id} className="rounded-2xl border border-line bg-surface-raised p-6">
              <div className="flex items-center gap-3 border-b border-line pb-4 sm:min-h-[4.5rem]">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-text"
                >
                  <Icon size={20} />
                </span>
                <h3 className="font-display text-lg font-semibold">
                  {a.skills.groups[id]}
                </h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skills[locale].map((skill) => (
                  <li key={skill}>
                    <Badge>{skill}</Badge>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      {/* Parcours : une feuille de route, de gauche à droite (en colonne sur petit écran) */}
      <Section id="parcours" labelledBy="parcours-title">
        <SectionHeading id="parcours-title" title={a.parcours.title} wide />
        <div className="mt-10">
          <Roadmap />
        </div>
      </Section>

      <CvCta />
    </>
  )
}
