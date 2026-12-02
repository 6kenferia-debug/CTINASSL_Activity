async function postAuthRequest(path, values) {
  const response = await fetch(`/auth/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  })
  const result = await response.json().catch(() => ({}))

  if (!response.ok || result.success === false) {
    throw new Error(result.message || `Request failed (${response.status})`)
  }
  return result
}

export function logIn(email, password) {
  return postAuthRequest('login', { email, password })
}

export function signUp({ firstName, lastName, email, password }) {
  return postAuthRequest('signup', { firstName, lastName, email, password })
}
