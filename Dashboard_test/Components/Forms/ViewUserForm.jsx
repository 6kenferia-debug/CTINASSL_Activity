import Button from '../Button.jsx'

const details = [
  ['Role', 'role'],
  ['Email', 'email'],
  ['Username', 'username'],
  ['First name', 'first'],
  ['Last name', 'last'],
  ['Phone', 'phone'],
  ['Profile link', 'linked'],
  ['Bio', 'bio'],
]

export default function ViewUserForm({ user, onEdit, onClose }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="user-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="view-user-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">User details</p>
            <h2 id="view-user-title">{user.first} {user.last}</h2>
          </div>
          <Button type="button" variant="icon" aria-label="Close" onClick={onClose}>
            <span aria-hidden="true">×</span>
          </Button>
        </div>
        <div className="detail-grid">
          {details.map(([label, key]) => (
            <div className="detail-item" key={key}>
              <span>{label}</span>
              <strong>{user[key] || '—'}</strong>
            </div>
          ))}
          <div className="detail-item">
            <span>Status</span>
            <strong>{user.active ? 'Active' : 'Inactive'}</strong>
          </div>
        </div>
        <div className="dialog-actions">
          <Button type="button" onClick={onClose}>Close</Button>
          <Button type="button" variant="primary" onClick={onEdit}>Edit user</Button>
        </div>
      </section>
    </div>
  )
}
