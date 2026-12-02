import AuthPage from './pages/AuthPage/AuthPage.jsx'
import UserManagement from '../../Dashboard_test/DashboardPage/UserManagement.jsx'

export default function App() {
  const path = window.location.pathname
  const authPage = path === '/signup'
    ? 'signup'
    : path === '/login'
      ? 'login'
      : new URLSearchParams(window.location.search).get('page')
  if (authPage === 'login' || authPage === 'signup') {
    return <AuthPage mode={authPage} />
  }

  return <UserManagement />
}
