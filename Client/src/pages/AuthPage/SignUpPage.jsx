import { useState } from 'react'
import PasswordInput from './PasswordInput.jsx'
import { signUp } from './authApi.js'

export default function SignUpPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [notice, setNotice] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setNotice(null)
  }

  async function submit(event) {
    event.preventDefault()
    if (form.password !== form.confirmPassword) {
      setNotice({ type: 'error', text: 'Passwords do not match.' })
      return
    }
    setNotice(null)
    setIsSubmitting(true)
    try {
      await signUp({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
      })
      setNotice({
        type: 'success',
        text: 'Account created with the Doctor role. Sign in to continue.',
      })
      setForm((current) => ({ ...current, password: '', confirmPassword: '' }))
    } catch (error) {
      setNotice({ type: 'error', text: error.message })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <p className="auth-eyebrow">Get started</p>
      <h2 className="auth-title">Create your account</h2>
      <p className="auth-description">
        Set up your staff account to access the clinic portal. New accounts
        receive the Doctor role.
      </p>

      {notice && (
        <p
          className={`auth-notice ${notice.type === 'error' ? 'auth-notice--error' : ''} ${notice.type === 'success' ? 'auth-notice--success' : ''}`}
          role={notice.type === 'error' ? 'alert' : 'status'}
        >
          {notice.text}
        </p>
      )}

      <form className="auth-form" onSubmit={submit}>
        <div className="auth-name-fields">
          <label className="auth-field" htmlFor="signup-first-name">
            <span>First name</span>
            <input
              id="signup-first-name"
              name="firstName"
              type="text"
              autoComplete="given-name"
              value={form.firstName}
              onChange={updateField}
              required
            />
          </label>
          <label className="auth-field" htmlFor="signup-last-name">
            <span>Last name</span>
            <input
              id="signup-last-name"
              name="lastName"
              type="text"
              autoComplete="family-name"
              value={form.lastName}
              onChange={updateField}
              required
            />
          </label>
        </div>

        <label className="auth-field" htmlFor="signup-email">
          <span>Email address</span>
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={form.email}
            onChange={updateField}
            required
          />
        </label>

        <PasswordInput
          id="signup-password"
          label="Password"
          autoComplete="new-password"
          minLength={8}
          value={form.password}
          onChange={(event) => setForm((current) => ({
            ...current,
            password: event.target.value,
          }))}
        />
        <PasswordInput
          id="signup-confirm-password"
          label="Confirm password"
          autoComplete="new-password"
          minLength={8}
          value={form.confirmPassword}
          onChange={(event) => setForm((current) => ({
            ...current,
            confirmPassword: event.target.value,
          }))}
        />

        <button className="auth-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="auth-switch">
        Already have an account? <a href="/login">Sign in</a>
      </p>
    </>
  )
}
