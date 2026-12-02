import { useCallback, useEffect, useMemo, useState } from 'react'
import AddUserForm from '../Components/Forms/AddUserForm.jsx'
import EditUserForm from '../Components/Forms/EditUserForm.jsx'
import ViewUserForm from '../Components/Forms/ViewUserForm.jsx'
import Button from '../Components/Button.jsx'
import Sidebar from '../Components/Sidebar.jsx'
import { UserActionButton } from '../Components/UserActionButtons.jsx'
import {
  createUser,
  listUsers,
  setUserActive,
  updateUser,
} from '../Components/userApi.js'
import '../Components/userManagement.css'

function escapeText(value) {
  return String(value || '').trim()
}

export default function UserManagement() {
  const [users, setUsers] = useState([])
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(new Set())
  const [dialog, setDialog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [collapsed, setCollapsed] = useState(false)
  const [activeNav, setActiveNav] = useState('User Management')

  const refreshUsers = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setUsers(await listUsers())
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshUsers()
  }, [refreshUsers])

  const filteredUsers = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return users
    return users.filter((user) =>
      [user.role, user.email, user.username, user.first, user.last]
        .some((value) => String(value || '').toLowerCase().includes(term)),
    )
  }, [query, users])

  const selectedVisible = filteredUsers.filter((user) => selected.has(user.id))
  const allVisibleSelected = filteredUsers.length > 0
    && selectedVisible.length === filteredUsers.length
  const activeCount = users.filter((user) => user.active).length

  async function saveNewUser(value) {
    const created = await createUser({
      ...value,
      name: `${escapeText(value.first)} ${escapeText(value.last)}`.trim(),
    })
    setUsers((current) => [...current, created])
    setDialog(null)
    setNotice('User added successfully.')
  }

  async function saveEditedUser(value) {
    const updated = await updateUser(dialog.user.id, {
      ...value,
      name: `${escapeText(value.first)} ${escapeText(value.last)}`.trim(),
    })
    setUsers((current) => current.map((user) => (
      user.id === updated.id ? updated : user
    )))
    setDialog(null)
    setNotice('User changes saved.')
  }

  async function toggleUser(user) {
    const active = !user.active
    const updated = await setUserActive(user.id, active)
    setUsers((current) => current.map((entry) => (
      entry.id === updated.id ? updated : entry
    )))
    setNotice(`${user.first} ${user.last} ${active ? 'activated' : 'deactivated'}.`)
  }

  async function deactivateSelected() {
    const activeUsers = selectedVisible.filter((user) => user.active)
    if (!activeUsers.length) return
    try {
      const updatedUsers = await Promise.all(
        activeUsers.map((user) => setUserActive(user.id, false)),
      )
      const updatedById = new Map(updatedUsers.map((user) => [user.id, user]))
      setUsers((current) => current.map((user) => updatedById.get(user.id) || user))
      setSelected(new Set())
      setNotice(`${updatedUsers.length} user${updatedUsers.length === 1 ? '' : 's'} deactivated.`)
    } catch (actionError) {
      setError(actionError.message)
    }
  }

  function toggleSelection(id) {
    setSelected((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function toggleVisibleSelection() {
    setSelected((current) => {
      const next = new Set(current)
      if (allVisibleSelected) filteredUsers.forEach((user) => next.delete(user.id))
      else filteredUsers.forEach((user) => next.add(user.id))
      return next
    })
  }

  function showNav(item) {
    setActiveNav(item)
    setNotice('')
    if (item !== 'User Management') setDialog(null)
  }

  function logOut() {
    window.sessionStorage.removeItem('clinicUser')
    window.location.assign('/?page=login')
  }

  return (
    <div className={`user-management ${collapsed ? 'user-management--collapsed' : ''}`}>
      <Sidebar
        activeNav={activeNav}
        collapsed={collapsed}
        onLogout={logOut}
        onNavigate={showNav}
        onToggle={() => setCollapsed((value) => !value)}
      />

      <main className="dashboard-main" hidden={activeNav !== 'User Management'}>
        <header className="page-heading">
          <div>
            <p className="eyebrow">Administration</p>
            <h1>User Management</h1>
            <p className="page-subtitle">Manage staff accounts and access.</p>
          </div>
          <Button
            type="button"
            variant="primary"
            className="add-user-button"
            onClick={() => { setNotice(''); setDialog({ type: 'add' }) }}
          >
            <span className="plus-mark" aria-hidden="true">+</span>
            Add user
          </Button>
        </header>

        <section className="user-summary" aria-label="User summary">
          <div><span>Total users</span><strong>{users.length}</strong></div>
          <div><span>Active users</span><strong>{activeCount}</strong></div>
          <div><span>Inactive users</span><strong>{users.length - activeCount}</strong></div>
        </section>

        <section className="user-panel" aria-label="Users">
          <div className="table-toolbar">
            <div className="search-field">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              <input
                type="search"
                placeholder="Search users"
                aria-label="Search users"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            {selectedVisible.length > 0 && (
              <Button
                type="button"
                variant="secondary"
                onClick={deactivateSelected}
                disabled={!selectedVisible.some((user) => user.active)}
              >
                Deactivate selected ({selectedVisible.length})
              </Button>
            )}
          </div>

          {error && (
            <div className="status-message status-message--error" role="alert">
              <span>{error}</span>
              <Button type="button" onClick={refreshUsers}>Retry</Button>
            </div>
          )}
          {notice && <p className="status-message status-message--success" role="status">{notice}</p>}

          <div className="table-scroll">
            <table className="user-table">
              <thead>
                <tr>
                  <th className="select-column">
                    <input
                      type="checkbox"
                      aria-label="Select all visible users"
                      checked={allVisibleSelected}
                      onChange={toggleVisibleSelection}
                    />
                  </th>
                  <th>Role</th>
                  <th>Email</th>
                  <th>Username</th>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td className="empty-state" colSpan="7">Loading users…</td></tr>
                ) : filteredUsers.length ? filteredUsers.map((user) => (
                  <tr key={user.id} className={!user.active ? 'row-inactive' : ''}>
                    <td className="select-column">
                      <input
                        type="checkbox"
                        aria-label={`Select ${user.first} ${user.last}`}
                        checked={selected.has(user.id)}
                        onChange={() => toggleSelection(user.id)}
                      />
                    </td>
                    <td><span className="role-label">{user.role}</span></td>
                    <td>{user.email}</td>
                    <td>{user.username || '—'}</td>
                    <td>{user.first} {user.last}</td>
                    <td>
                      <span className={`status-pill ${user.active ? 'status-pill--active' : 'status-pill--inactive'}`}>
                        {user.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <UserActionButton
                          action="view"
                          label={`View ${user.first} ${user.last}`}
                          onClick={() => setDialog({ type: 'view', user })}
                        />
                        <UserActionButton
                          action="edit"
                          label={`Edit ${user.first} ${user.last}`}
                          onClick={() => setDialog({ type: 'edit', user })}
                        />
                        <UserActionButton
                          action={user.active ? 'deactivate' : 'activate'}
                          label={user.active ? 'Deactivate user' : 'Activate user'}
                          danger={user.active}
                          onClick={() => toggleUser(user).catch((actionError) => setError(actionError.message))}
                        />
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td className="empty-state" colSpan="7">
                      {error ? 'Users could not be loaded.' : query ? 'No users match your search.' : 'No users yet. Add a user to get started.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <footer className="table-footer">
            <span>Showing {filteredUsers.length} of {users.length} users</span>
            <Button type="button" onClick={refreshUsers} disabled={loading}>Refresh list</Button>
          </footer>
        </section>
      </main>

      {activeNav === 'User Management' && dialog?.type === 'add' && (
        <AddUserForm onSave={saveNewUser} onClose={() => setDialog(null)} />
      )}
      {activeNav === 'User Management' && dialog?.type === 'edit' && (
        <EditUserForm
          key={dialog.user.id}
          user={dialog.user}
          onSave={saveEditedUser}
          onClose={() => setDialog(null)}
        />
      )}
      {activeNav === 'User Management' && dialog?.type === 'view' && (
        <ViewUserForm
          user={dialog.user}
          onClose={() => setDialog(null)}
          onEdit={() => setDialog({ type: 'edit', user: dialog.user })}
        />
      )}
    </div>
  )
}
