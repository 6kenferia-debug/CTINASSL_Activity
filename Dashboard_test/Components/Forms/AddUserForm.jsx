import { useState } from 'react'
import Button from '../Button.jsx'
import UserFormFields from './UserFormFields.jsx'

const emptyUser = {
  role: 'Doctor',
  email: '',
  username: '',
  first: '',
  last: '',
  password: '',
  phone: '',
  linked: '',
  bio: '',
}

export default function AddUserForm({ onSave, onClose }) {
  const [user, setUser] = useState(emptyUser)
  const [error, setError] = useState('')

  function updateField(name, value) {
    setUser((current) => ({ ...current, [name]: value }))
  }

  async function submit(event) {
    event.preventDefault()
    setError('')
    try {
      await onSave(user)
    } catch (saveError) {
      setError(saveError.message)
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="user-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-user-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">User directory</p>
            <h2 id="add-user-title">Add user</h2>
          </div>
          <Button type="button" variant="icon" aria-label="Close" onClick={onClose}>
            <span aria-hidden="true">×</span>
          </Button>
        </div>
        <form onSubmit={submit}>
          <UserFormFields value={user} onChange={updateField}>
            <label className="form-field">
              <span>Password</span>
              <input
                type="password"
                autoComplete="new-password"
                minLength="8"
                maxLength="128"
                required
                value={user.password}
                onChange={(event) => updateField('password', event.target.value)}
              />
            </label>
          </UserFormFields>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="dialog-actions">
            <Button type="button" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="primary">Add user</Button>
          </div>
        </form>
      </section>
    </div>
  )
}
