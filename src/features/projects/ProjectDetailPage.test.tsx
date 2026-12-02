import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { renderWithI18n } from '../../test-utils'
import { ProjectDetailPage } from './ProjectDetailPage'

function pages() {
  return (
    <Routes>
      <Route path="/fr/projets" element={<p>LISTE DES PROJETS</p>} />
      <Route path="/fr/projets/:slug" element={<ProjectDetailPage />} />
    </Routes>
  )
}

describe('ProjectDetailPage', () => {
  it('redirige vers la liste quand le projet est inconnu', () => {
    renderWithI18n(pages(), { route: '/fr/projets/projet-qui-nexiste-pas' })
    expect(screen.getByText('LISTE DES PROJETS')).toBeTruthy()
  })

  it("affiche le projet quand l'adresse est valide", () => {
    renderWithI18n(pages(), { route: '/fr/projets/budgetwise' })
    expect(screen.getByRole('heading', { level: 1, name: /BudgetWise/i })).toBeTruthy()
  })
})
