import type { ReactElement } from 'react'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { I18nContext } from './i18n/i18n-context'
import type { Locale } from './i18n/config'
import { DICTIONARIES } from './i18n/dictionaries'
import { buildPath } from './i18n/routes'

/** Affiche un composant dans les mêmes conditions que sur le site : routeur + textes de la langue choisie. */
export function renderWithI18n(
  ui: ReactElement,
  { locale = 'fr', route = '/' }: { locale?: Locale; route?: string } = {}
) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <I18nContext.Provider
        value={{
          locale,
          t: DICTIONARIES[locale],
          path: (key, params) => buildPath(key, locale, params),
        }}
      >
        {ui}
      </I18nContext.Provider>
    </MemoryRouter>
  )
}
