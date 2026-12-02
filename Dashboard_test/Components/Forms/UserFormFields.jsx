const fields = [
  { name: 'first', label: 'First name', required: true },
  { name: 'last', label: 'Last name', required: true },
  { name: 'username', label: 'Username', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone' },
  { name: 'linked', label: 'Profile link' },
]

export default function UserFormFields({ value, onChange, children }) {
  return (
    <div className="user-form-fields">
      <label className="form-field">
        <span>Role</span>
        <select
          required
          value={value.role}
          onChange={(event) => onChange('role', event.target.value)}
        >
          <option value="Admin">Admin</option>
          <option value="Doctor">Doctor</option>
          <option value="Nurse">Nurse</option>
        </select>
      </label>
      {fields.map(({ name, label, type = 'text', required = false }) => (
        <label className="form-field" key={name}>
          <span>{label}</span>
          <input
            type={type}
            value={value[name]}
            required={required}
            onChange={(event) => onChange(name, event.target.value)}
          />
        </label>
      ))}
      {children}
      <label className="form-field form-field--wide">
        <span>Bio</span>
        <textarea
          rows="3"
          value={value.bio}
          onChange={(event) => onChange('bio', event.target.value)}
        />
      </label>
    </div>
  )
}
