async function request(path, options = {}) {
  const response = await fetch(`/users${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })
  const body = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(body.message || `Request failed (${response.status})`)
  }
  return body
}

function normalizeUser(user) {
  const parts = (user.name || '').trim().split(/\s+/)
  return {
    ...user,
    id: user._id || user.id,
    first: user.first || parts.shift() || '',
    last: user.last || parts.join(' '),
    role: user.role || 'Doctor',
    username: user.username || '',
    active: user.active !== false,
  }
}

export async function listUsers() {
  const users = await request('')
  return users.map(normalizeUser)
}

export async function createUser(user) {
  const result = await request('', {
    method: 'POST',
    body: JSON.stringify(user),
  })
  return normalizeUser(result.user)
}

export async function updateUser(id, user) {
  const result = await request(`/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(user),
  })
  return normalizeUser(result.user)
}

export async function setUserActive(id, active) {
  const result = await request(`/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ active }),
  })
  return normalizeUser(result.user)
}
