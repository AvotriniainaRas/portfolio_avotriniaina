import { act, fireEvent, screen } from '@testing-library/react'
import emailjs from '@emailjs/browser'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DICTIONARIES } from '../../i18n/dictionaries'
import { renderWithI18n } from '../../test-utils'
import { ContactForm } from './ContactForm'

vi.mock('@emailjs/browser', () => ({
  default: { sendForm: vi.fn().mockResolvedValue({ status: 200 }) },
}))

const f = DICTIONARIES.fr.contact.form

function fill({
  name = 'Awa Rakoto',
  email = 'awa@exemple.com',
  message = 'Bonjour, un projet à cadrer.',
} = {}) {
  fireEvent.change(screen.getByLabelText(f.name), { target: { value: name } })
  fireEvent.change(screen.getByLabelText(f.email), { target: { value: email } })
  fireEvent.change(screen.getByLabelText(f.message), { target: { value: message } })
}

const submit = () =>
  act(async () => {
    fireEvent.click(screen.getByRole('button', { name: f.send }))
  })

describe('ContactForm', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-01-01T10:00:00Z'))
  })
  afterEach(() => vi.useRealTimers())

  it('signale les champs invalides sans rien envoyer', async () => {
    renderWithI18n(<ContactForm />)
    fill({ name: 'A', email: 'pas-un-email', message: 'court' })
    await submit()

    expect(screen.getByText(f.errors.name)).toBeTruthy()
    expect(screen.getByText(f.errors.email)).toBeTruthy()
    expect(screen.getByText(f.errors.message)).toBeTruthy()
    expect(emailjs.sendForm).not.toHaveBeenCalled()
  })

  it('envoie un message valide après le délai minimal', async () => {
    renderWithI18n(<ContactForm />)
    fill()
    vi.advanceTimersByTime(3500)
    await submit()

    expect(emailjs.sendForm).toHaveBeenCalledTimes(1)
    expect(screen.getByText(f.success.title)).toBeTruthy()
  })

  it("n'envoie rien si le formulaire est soumis trop vite, mais affiche le succès (robot)", async () => {
    renderWithI18n(<ContactForm />)
    fill()
    vi.advanceTimersByTime(500)
    await submit()

    expect(emailjs.sendForm).not.toHaveBeenCalled()
    expect(screen.getByText(f.success.title)).toBeTruthy()
  })

  it("n'envoie rien si le champ piège est rempli (robot)", async () => {
    const { container } = renderWithI18n(<ContactForm />)
    fill()
    fireEvent.change(container.querySelector('input[name="website"]')!, {
      target: { value: 'http://spam.example' },
    })
    vi.advanceTimersByTime(3500)
    await submit()

    expect(emailjs.sendForm).not.toHaveBeenCalled()
    expect(screen.getByText(f.success.title)).toBeTruthy()
  })

  it("affiche une erreur si l'envoi échoue", async () => {
    vi.mocked(emailjs.sendForm).mockRejectedValueOnce(new Error('réseau'))
    vi.spyOn(console, 'error').mockImplementation(() => {})
    renderWithI18n(<ContactForm />)
    fill()
    vi.advanceTimersByTime(3500)
    await submit()

    expect(screen.getByText(f.errors.send)).toBeTruthy()
  })
})
