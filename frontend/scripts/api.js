const apiFetch = async (url, options={}) => {
  const token = localStorage.getItem('token')
  const headers = { 'Content-Type': 'application/json', ...(options.headers||{}) }
  if (token) headers['Authorization'] = `Bearer ${token}`
  const r = await fetch(url, { ...options, headers })
  if (!r.ok) throw new Error(`api_error:${r.status}`)
  return r.json()
}

const requireAuth = async () => {
  const token = localStorage.getItem('token')
  if (!token) location.href = 'login.html'
  try { await apiFetch('/api/auth/me') } catch { location.href = 'login.html' }
}

export { apiFetch, requireAuth }
