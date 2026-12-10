'use client'

import { useState, type FormEvent } from 'react'

export function RegistrationPanel() {
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setMessage('')
    setIsError(false)

    const form = event.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch('/api/participants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          phone: formData.get('phone'),
          privacyAcknowledged: formData.get('privacyAcknowledged') === 'on',
        }),
      })
      const result = await response.json() as { message?: string }
      if (!response.ok) {
        setIsError(true)
        setMessage(result.message ?? 'We could not save your details. Please try again.')
        return
      }

      form.reset()
      setMessage(result.message ?? 'Thank you. Your details have been sent for review.')
    } catch {
      setIsError(true)
      setMessage('We could not save your details right now. Please try again later.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <label htmlFor="full-name">Name</label>
      <input id="full-name" name="name" autoComplete="name" maxLength={80} minLength={2} placeholder="Your name" required />
      <label htmlFor="phone">Phone number</label>
      <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[+][1-9][0-9]{7,14}" maxLength={16} placeholder="+2348012345678" aria-describedby="phone-hint" required />
      <p className="registration-hint" id="phone-hint">Include your country code, starting with +.</p>
      <label className="privacy-ack"><input type="checkbox" name="privacyAcknowledged" required /><span>I have read and acknowledge the <a href="/privacy">privacy notice</a>.</span></label>
      <button className="registration-submit" type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send for review'}</button>
      <p className="registration-caption">Your details are stored securely for administrator review. No phone verification or account is required.</p>
      {message && <p className={isError ? 'registration-message is-error' : 'registration-message'} role={isError ? 'alert' : 'status'}>{message}</p>}
    </form>
  )
}
