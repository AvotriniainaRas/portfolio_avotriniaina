import { useI18n } from '../../../i18n/useI18n'

/** Rangée de chiffres : 2 x 2 sur mobile, quatre colonnes égales sur ordinateur. */
export function TrustStats() {
  const { t } = useI18n()

  return (
    <dl className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-10 text-center sm:mt-12 lg:grid-cols-4">
      {t.why.stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse items-center gap-1">
          <dt className="text-sm text-text-muted">{stat.label}</dt>
          <dd className="font-display text-4xl font-semibold text-text">
            {stat.value}
            {stat.suffix && (
              <span aria-hidden="true" className="text-primary-text">
                {stat.suffix}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
