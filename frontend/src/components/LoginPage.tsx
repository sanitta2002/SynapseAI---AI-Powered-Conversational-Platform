import type { FormEvent } from 'react'
import { ActionButton } from './ActionButton'
import { FormField } from './FormField'

export function LoginPage({ onCreateAccount }: { onCreateAccount: () => void }) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  return (
    <div className="form-wrap">
      <div className="form-heading">
        <span className="eyebrow form-eyebrow">WELCOME BACK</span>
        <h2>Sign in to Synapse</h2>
        <p>Enter your details to continue.</p>
      </div>
      <form onSubmit={handleSubmit}>
        <FormField id="login-email" name="email" label="Email address" type="email" autoComplete="email" placeholder="you@example.com" required />
        <FormField id="login-password" name="password" label="Password" type="password" autoComplete="current-password" placeholder="Your password" required />
        <ActionButton className="submit-button" type="submit" arrow>Sign in</ActionButton>
        <p className="login-register">New to Synapse? <button type="button" onClick={onCreateAccount}>Create an account</button></p>
      </form>
    </div>
  )
}
