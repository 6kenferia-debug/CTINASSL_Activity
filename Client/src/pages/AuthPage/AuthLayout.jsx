export default function AuthLayout({ children }) {
  return (
    <div className="auth-page">
      <aside className="auth-brand-panel">
        <a className="auth-brand" href="/" aria-label="Clinic Portal home">
          <span className="auth-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32">
              <path d="M14 6h4v8h8v4h-8v8h-4v-8H6v-4h8z" />
            </svg>
          </span>
          <span>Clinic Portal</span>
        </a>

        <div className="auth-brand-message">
          <p className="auth-eyebrow">Connected care</p>
          <h1>Better care starts with a connected team.</h1>
          <p>
            One secure place for your clinic team to access the tools and
            information they need.
          </p>
        </div>

        <div className="auth-security-note">
          <span aria-hidden="true" />
          Secure staff access
        </div>
      </aside>

      <main className="auth-content">
        <div className="auth-card">{children}</div>
        <p className="auth-copyright">Clinic Portal · Staff access</p>
      </main>
    </div>
  )
}
