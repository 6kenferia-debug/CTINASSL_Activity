import { useState } from 'react'
import Button from './Button.jsx'

const navItems = ['Dashboard', 'System Logs', 'User Management', 'Patient Intake']

function getSignedInUser() {
  const savedUser = window.sessionStorage.getItem('clinicUser')
  if (!savedUser) return null

  try {
    const user = JSON.parse(savedUser)
    if (
      user
      && typeof user.first === 'string'
      && typeof user.last === 'string'
      && typeof user.role === 'string'
    ) {
      return user
    }
    console.error('The signed-in user profile is missing name or role information.')
  } catch (error) {
    console.error('Unable to read the signed-in user profile.', error)
  }
  return null
}

export default function Sidebar({
  activeNav,
  collapsed,
  onLogout,
  onNavigate,
  onToggle,
}) {
  const [user] = useState(getSignedInUser)
  const name = user?.first && user?.last
    ? `${user.last}, ${user.first}`
    : user?.name || 'Guest account'

  return (
    <aside className="dashboard-sidebar">
      <div className="profile">
        <div className="profile-avatar" aria-hidden="true">U</div>
        {!collapsed && (
          <div className="profile-copy">
            <strong>{name}</strong>
            <span>{user?.role || 'Guest'}</span>
          </div>
        )}
      </div>
      <nav className="dashboard-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <button
            type="button"
            key={item}
            className={`nav-link ${activeNav === item ? 'is-active' : ''}`}
            title={collapsed ? item : undefined}
            onClick={() => onNavigate(item)}
          >
            <span className="nav-mark" aria-hidden="true">{item.slice(0, 1)}</span>
            {!collapsed && <span>{item}</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-actions">
        <Button
          type="button"
          variant="sidebar"
          className="sidebar-logout"
          aria-label={collapsed ? 'Log out' : undefined}
          title={collapsed ? 'Log out' : undefined}
          onClick={onLogout}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10 17l5-5-5-5M15 12H3" />
            <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
          </svg>
          {!collapsed && <span>Log out</span>}
        </Button>
        <Button
          type="button"
          variant="sidebar"
          aria-expanded={!collapsed}
          title={collapsed ? 'Expand sidebar' : undefined}
          onClick={onToggle}
        >
          <span aria-hidden="true">{collapsed ? '»' : '«'}</span>
          {!collapsed && <span>Minimize</span>}
        </Button>
      </div>
    </aside>
  )
}
