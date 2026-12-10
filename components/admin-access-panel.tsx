'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

type AccessMode = 'bootstrap' | 'sign-in' | 'unavailable' | 'unauthorized' | 'sign-out'

export function AdminAccessPanel({ mode }: { mode: AccessMode }) {
  const [currentMode, setCurrentMode] = useState(mode)
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  const router = useRouter()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim().toLowerCase()
    const password = String(formData.get('password') ?? '')
    setPending(true)
    setMessage('')

    try {
      if (currentMode === 'bootstrap') {
        const response = await fetch('/api/admin/bootstrap', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: String(formData.get('name') ?? '').trim(),
            email,
            password,
            bootstrapSecret: String(formData.get('bootstrapSecret') ?? ''),
          }),
        })
        const result = await response.json() as { message?: string }
        if (!response.ok) {
          setMessage(result.message ?? 'Unable to initialize administrator access.')
          return
        }

        const signInResult = await authClient.signIn.email({ email, password })
        if (signInResult.error) {
          setCurrentMode('sign-in')
          setMessage('Administrator access is ready. Sign in with the email and password you just created.')
          return
        }
      } else {
        const signInResult = await authClient.signIn.email({ email, password })
        if (signInResult.error) {
          setMessage('Sign-in failed. Check your details and try again.')
          return
        }
      }

      router.push('/admin')
      router.refresh()
    } catch {
      setMessage('The request could not be completed. Please try again.')
    } finally {
      setPending(false)
    }
  }

  async function signOut() {
    await authClient.signOut()
    router.refresh()
  }

  if (currentMode === 'unavailable') {
    return <div className="setup-notice" role="status"><p>Secure administrator setup is unavailable because the one-time bootstrap secret is not configured.</p></div>
  }

  if (currentMode === 'unauthorized') {
    return <div className="admin-access-card"><div className="setup-notice" role="alert"><p>This account does not have administrator access.</p></div><button className="admin-submit" type="button" onClick={signOut}>Sign out</button></div>
  }

  if (currentMode === 'sign-out') {
    return <button className="admin-submit" type="button" onClick={signOut}>Sign out</button>
  }

  const isBootstrap = currentMode === 'bootstrap'

  return (
    <form className="admin-access-form" onSubmit={handleSubmit}>
      {isBootstrap && <>
        <p className="admin-form-intro">Create the first administrator account. This one-time setup closes automatically after the account is created.</p>
        <label htmlFor="admin-name">Name</label>
        <input id="admin-name" name="name" autoComplete="name" minLength={2} maxLength={80} required />
      </>}
      <label htmlFor="admin-email">Email address</label>
      <input id="admin-email" name="email" type="email" autoComplete="username" maxLength={254} required />
      <label htmlFor="admin-password">Password</label>
      <input id="admin-password" name="password" type="password" autoComplete={isBootstrap ? 'new-password' : 'current-password'} minLength={12} maxLength={128} required />
      {isBootstrap && <>
        <label htmlFor="admin-bootstrap-secret">One-time setup secret</label>
        <input id="admin-bootstrap-secret" name="bootstrapSecret" type="password" autoComplete="off" required />
      </>}
      {message && <p className="admin-form-message" role="alert">{message}</p>}
      <button className="admin-submit" type="submit" disabled={pending}>
        {pending ? 'Working…' : isBootstrap ? 'Create administrator' : 'Sign in'}
      </button>
      <p className="admin-form-note">Administrator access is limited to the authorized MindGate operator.</p>
    </form>
  )
}
