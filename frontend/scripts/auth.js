const apiLogin = async (email, password) => {
  const r = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
  if (!r.ok) throw new Error('login_failed')
  return r.json()
}

const apiRegister = async (name, email, password) => {
  const r = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password }) })
  if (!r.ok) {
    const msg = await r.text()
    throw new Error(`register_failed:${r.status}:${msg}`)
  }
  return r.json()
}

const onLogin = async (e) => {
  e.preventDefault()
  const email = document.querySelector('#email').value.trim()
  const password = document.querySelector('#password').value.trim()
  const err = document.querySelector('#msg')
  if (err) err.textContent = ''
  
  if (!email || !password) {
    if (err) err.textContent = 'Lütfen tüm alanları doldurun'
    return
  }

  try {
    const data = await apiLogin(email, password)
    if (data && data.token) {
      localStorage.setItem('token', data.token)
      if (data.user) localStorage.setItem('user', JSON.stringify(data.user))
      location.href = 'index.html'
    } else {
      if (err) err.textContent = 'Giriş başarısız'
    }
  } catch {
    if (err) err.textContent = 'Geçersiz email veya şifre'
  }
}

const onRegister = async (e) => {
  e.preventDefault()
  const name = document.querySelector('#name').value.trim()
  const email = document.querySelector('#email').value.trim()
  const password = document.querySelector('#password').value.trim()
  const err = document.querySelector('#msg')
  if (err) err.textContent = ''

  if (!name || !email || !password) {
    if (err) err.textContent = 'Lütfen tüm alanları doldurun'
    return
  }

  try {
    await apiRegister(name, email, password)
    const data = await apiLogin(email, password)
    if (data && data.token) {
      localStorage.setItem('token', data.token)
      if (data.user) localStorage.setItem('user', JSON.stringify(data.user))
      location.href = 'index.html'
    }
  } catch (e) {
    const msg = String(e.message || '')
    if (err) {
      if (msg.includes('409')) err.textContent = 'Email zaten kayıtlı'
      else if (msg.includes('500')) err.textContent = 'Sunucu hatası: Veritabanına erişilemiyor'
      else err.textContent = 'Kayıt başarısız (' + msg + ')'
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const lf = document.querySelector('#loginForm')
  const rf = document.querySelector('#registerForm')
  if (lf) lf.addEventListener('submit', onLogin)
  if (rf) rf.addEventListener('submit', onRegister)
})
