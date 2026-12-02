import Button from './Button.jsx'

const icons = {
  view: (
    <>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  edit: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />
    </>
  ),
  deactivate: (
    <>
      <rect x="2" y="3" width="20" height="5" rx="1" />
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4" />
    </>
  ),
  activate: (
    <>
      <path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.7 3L3 8" />
      <path d="M3 3v5h5" />
    </>
  ),
}

export function UserActionButton({ action, label, onClick, danger = false }) {
  return (
    <Button
      type="button"
      variant="icon"
      className={danger ? 'button--danger' : ''}
      title={label}
      aria-label={label}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {icons[action]}
      </svg>
    </Button>
  )
}
