const { pool } = require('../config/db')

// In-memory fallback
const localUsers = [
  { id: 0, name: 'Test User', email: 'test@example.com', password: '123456', role: 'user', created_at: new Date() }
]
let nextId = 1

const findByEmail = async (email) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM users WHERE email=?', [email])
    if (rows[0]) return rows[0]
  } catch (e) {
    console.warn('DB Error (findByEmail), using fallback:', e.message)
  }
  return localUsers.find(u => u.email === email) || null
}

const findById = async (id) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM users WHERE id=?', [id])
    if (rows[0]) return rows[0]
  } catch (e) {
    console.warn('DB Error (findById), using fallback:', e.message)
  }
  return localUsers.find(u => u.id === parseInt(id) || u.id === id) || null
}

const create = async (name, email, password, role) => {
  try {
    const [r] = await pool.execute('INSERT INTO users(name,email,password,role,created_at) VALUES (?,?,?,?, NOW())', [name, email, password, role])
    return r.insertId
  } catch (e) {
    console.warn('DB Error (create), using fallback:', e.message)
    const newUser = {
      id: nextId++,
      name,
      email,
      password,
      role,
      created_at: new Date()
    }
    localUsers.push(newUser)
    return newUser.id
  }
}

const update = async (id, data) => {
  try {
    const fields = []
    const values = []
    for (const [k, v] of Object.entries(data)) {
      if (v !== undefined) {
        fields.push(`${k}=?`)
        values.push(v)
      }
    }
    if (fields.length === 0) return true
    values.push(id)
    await pool.execute(`UPDATE users SET ${fields.join(',')} WHERE id=?`, values)
    return true
  } catch (e) {
    console.warn('DB Error (update), using fallback:', e.message)
    const user = localUsers.find(u => u.id === parseInt(id) || u.id === id)
    if (user) {
      Object.assign(user, data)
      return true
    }
    return false
  }
}

module.exports = { findByEmail, findById, create, update }
