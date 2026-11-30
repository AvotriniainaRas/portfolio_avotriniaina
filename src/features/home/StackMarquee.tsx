const STACK_LOOP = [
  'React TS',
  'Angular',
  'Spring Boot',
  'Docker',
  'Flutter',
  'CI/CD',
  'PostgreSQL',
  'Linux',
  'Tailwind CSS',
  'Supabase',
  'NestJS',
]

/**
 * Défilement des technologies dans une pilule centrée, qui ne touche pas les bords de l'écran.
 * Fond « moins clair » en thème clair, bleu nuit en thème sombre (jeton surface-sunken).
 */
export function StackMarquee() {
  // Le tableau est dupliqué pour créer une boucle continue sans coupure visible.
  const loop = [...STACK_LOOP, ...STACK_LOOP]

  return (
    <div className="bg-surface px-6">
      <div className="group relative mx-auto max-w-6xl overflow-hidden rounded-full border border-line bg-surface-sunken py-4">
        <div className="flex w-max animate-marquee items-center">
          {loop.map((tech, index) => (
            <span key={`${tech}-${index}`} className="flex items-center">
              <span className="px-6 text-lg font-bold tracking-tight whitespace-nowrap text-text sm:text-xl">
                {tech}
              </span>
              <span
                aria-hidden="true"
                className={`text-lg font-bold sm:text-xl ${
                  index % 2 === 0 ? 'text-accent-text' : 'text-primary-text'
                }`}
              >
                +
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
