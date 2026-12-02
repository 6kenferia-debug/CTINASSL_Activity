import AuthLayout from './AuthLayout.jsx'
import LogInPage from './LogInPage.jsx'
import SignUpPage from './SignUpPage.jsx'
import './AuthPage.css'

export default function AuthPage({ mode }) {
  return (
    <AuthLayout>
      {mode === 'signup' ? <SignUpPage /> : <LogInPage />}
    </AuthLayout>
  )
}
