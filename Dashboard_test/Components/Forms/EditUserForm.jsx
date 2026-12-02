import { useState } from 'react'
import Button from '../Button.jsx'
import UserFormFields from './UserFormFields.jsx'

export default function EditUserForm({ user, onSave, onClose }) {
  const [value, setValue] = useState({
    role: user.role || 'Doctor',
    email: user.email || '',
    username: user.username || '',
    first: user.first || '',
    last: user.last || '',
    phone: user.phone || '',
    linked: user.linked || '',
    bio: user.bio || '',
    currentPassword: '',
    changePassword: false,
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')

  function updateField(name, fieldValue) {
    setValue((current) => ({ ...current, [name]: fieldValue }))
  }

  async function submit(event) {
    event.preventDefault()
    setError('')
    if (value.changePassword && value.password !== value.confirmPassword) {
      setError('New passwords do not match.')
      return
    }

    const {
      currentPassword,
      changePassword,
      password,
      confirmPassword,
      ...profile
    } = value
    try {
      await onSave({
        ...profile,
        ...(changePassword ? { currentPassword, password } : {}),
      })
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
        aria-labelledby="edit-user-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">User directory</p>
            <h2 id="edit-user-title">Edit user</h2>
          </div>
          <Button type="button" variant="icon" aria-label="Close" onClick={onClose}>
            <span aria-hidden="true">×</span>
          </Button>
        </div>
        <form onSubmit={submit}>
          <UserFormFields value={value} onChange={updateField}>
            <label className="form-field form-field--wide">
              <span>Current password</span>
              <input
                type="password"
                autoComplete="current-password"
                required={value.changePassword}
                value={value.currentPassword}
                onChange={(event) => updateField('currentPassword', event.target.value)}
              />
            </label>
            <label className="password-change-toggle form-field form-field--wide">
              <input
                type="checkbox"
                checked={value.changePassword}
                onChange={(event) => {
                  const enabled = event.target.checked
                  setValue((current) => ({
                    ...current,
                    changePassword: enabled,
                    ...(enabled ? {} : {
                      currentPassword: '',
                      password: '',
                      confirmPassword: '',
                    }),
                  }))
                }}
              />
              <span>Change password</span>
            </label>
            {value.changePassword && (
              <>
                <label className="form-field">
                  <span>New password</span>
                  <input
                    type="password"
                    autoComplete="new-password"
                    minLength="8"
                    maxLength="128"
                    required
                    value={value.password}
                    onChange={(event) => updateField('password', event.target.value)}
                  />
                </label>
                <label className="form-field">
                  <span>Confirm new password</span>
                  <input
                    type="password"
                    autoComplete="new-password"
                    minLength="8"
                    maxLength="128"
                    required
                    value={value.confirmPassword}
                    onChange={(event) => updateField('confirmPassword', event.target.value)}
                  />
                </label>
              </>
            )}
          </UserFormFields>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="dialog-actions">
            <Button type="button" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="primary">Save changes</Button>
          </div>
        </form>
      </section>
    </div>
  )
}
