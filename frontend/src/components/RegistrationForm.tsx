import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { ActionButton } from './ActionButton'
import { FormField } from './FormField'
import { registerUser } from '../services/userService'

export function RegistrationForm({
  onRegistered,
  onShowLogin,
}: {
  onRegistered: (name: string) => void
  onShowLogin: () => void
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const registration = useMutation({
    mutationFn: registerUser,
    onSuccess: (user) => {
      setName('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      onRegistered(user.name)
    },
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPasswordError('')

    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match.')
      return
    }

    registration.mutate({ name: name.trim(), email: email.trim(), password })
  }

  return (
    <div className="form-wrap">
      <div className="form-heading">
        <span className="eyebrow form-eyebrow">GET STARTED</span>
        <h2>Create your account</h2>
        <p>Already have an account? <button className="text-link" type="button" onClick={onShowLogin}>Sign in</button></p>
      </div>

      <form onSubmit={handleSubmit}>
          <FormField id="name" name="name" label="Full name" autoComplete="name" placeholder="e.g. Alex Morgan" value={name} onChange={(event) => setName(event.target.value)} required minLength={2} />
          <FormField id="email" name="email" label="Email address" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <FormField id="password" name="password" label="Password" hint="At least 8 characters" type="password" autoComplete="new-password" placeholder="Create a password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} />
          <FormField id="confirm-password" name="confirm-password" label="Confirm password" type="password" autoComplete="new-password" placeholder="Re-enter your password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required minLength={8} />
          {(passwordError || registration.error) && (
            <p className="error-message" role="alert">
              {passwordError || registration.error?.message}
            </p>
          )}
          <ActionButton className="submit-button" type="submit" disabled={registration.isPending} arrow>
            {registration.isPending ? 'Creating account…' : 'Create account'}
          </ActionButton>
          <p className="terms">Your information is used to create and secure your account.</p>
      </form>
    </div>
  )
}
