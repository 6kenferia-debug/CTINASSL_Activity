import { useState } from 'react'
import PasswordInput from './PasswordInput.jsx'
import { logIn } from './authApi.js'

export default function LogInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setNotice(null)
    setIsSubmitting(true)
    try {
      const result = await logIn(email, password)
      window.sessionStorage.setItem('clinicUser', JSON.stringify(result.user))
      window.location.assign('/')
    } catch (error) {
      setNotice({ type: 'error', text: error.message })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <p className="auth-eyebrow">Welcome back</p>
      <h2 className="auth-title">Log in to your account</h2>
      <p className="auth-description">
        Enter your staff account details to continue to the clinic portal.
      </p>

      {notice && (
        <p
          className={`auth-notice ${notice.type === 'error' ? 'auth-notice--error' : ''}`}
          role={notice.type === 'error' ? 'alert' : 'status'}
        >
          {notice.text}
        </p>
      )}

      <form className="auth-form" onSubmit={submit}>
        <label className="auth-field" htmlFor="login-email">
          <span>Email address</span>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <PasswordInput
          id="login-password"
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <div className="auth-form-options">
          <label className="auth-checkbox">
            <input type="checkbox" name="remember" />
            <span>Remember me</span>
          </label>
          <button
            className="auth-text-button"
            type="button"
            onClick={() => setNotice({ type: 'info', text: 'Password recovery is not configured yet.' })}
          >
            Forgot password?
          </button>
        </div>

        <button className="auth-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      <p className="auth-switch">
        New to the portal? <a href="/signup">Create an account</a>
      </p>
    </>
  )
}
