const { pool } = require('../config/db')

let localLogs = []
let nextId = 1

const insert = async ({ userId, action, description, ipAddress, userAgent }) => {
  try {
    const [res] = await pool.execute(
      'INSERT INTO logs(user_id,action,description,ip_address,user_agent,created_at) VALUES (?,?,?,?,?,NOW())',
      [userId, action, description, ipAddress, userAgent]
    )
    return res.insertId
  } catch (e) {
    console.warn('DB Error (log insert), using in-memory fallback:', e.message)
    const id = nextId++
    localLogs.push({
      id,
      user_id: userId,
      action,
      description,
      ip_address: ipAddress,
      user_agent: userAgent,
      created_at: new Date()
    })
    return id
  }
}

const query = async ({ action, limit = 100 }) => {
  try {
    let sql = 'SELECT id,user_id,action,description,ip_address,user_agent,created_at FROM logs'
    const params = []
    if (action) {
      sql += ' WHERE action=?'
      params.push(action)
    }
    sql += ' ORDER BY created_at DESC, id DESC LIMIT ?'
    params.push(limit)
    const [rows] = await pool.execute(sql, params)
    return rows
  } catch (e) {
    console.warn('DB Error (log query), using in-memory fallback:', e.message)
    let rows = localLogs.slice().sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    if (action) rows = rows.filter(l => l.action === action)
    return rows.slice(0, limit)
  }
}

module.exports = { insert, query }

