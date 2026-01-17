const pool = require('../config/db')

// Mock storage for fallback
let mockProgress = [
  { id: 1, user_id: 1, date: '2023-01-01', weight: 80, body_fat: 20, notes: 'Başlangıç' },
  { id: 2, user_id: 1, date: '2023-02-01', weight: 78, body_fat: 19, notes: '1. Ay' }
]

const getByUserId = async (userId) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM user_progress WHERE user_id = ? ORDER BY date ASC', [userId])
    return rows
  } catch (e) {
    console.warn('DB Error (progress get), using fallback', e.message)
    return mockProgress.filter(p => p.user_id == userId).sort((a,b) => new Date(a.date) - new Date(b.date))
  }
}

const addEntry = async (userId, data) => {
  const { date, weight, body_fat, notes } = data
  try {
    // Try creating table if not exists (quick hack for development)
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS user_progress (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        date DATE,
        weight FLOAT,
        body_fat FLOAT,
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    
    const [res] = await pool.execute(
      'INSERT INTO user_progress (user_id, date, weight, body_fat, notes) VALUES (?, ?, ?, ?, ?)',
      [userId, date, weight, body_fat, notes]
    )
    return { id: res.insertId, ...data }
  } catch (e) {
    console.warn('DB Error (progress add), using fallback', e.message)
    const newEntry = {
      id: Date.now(),
      user_id: userId,
      date,
      weight,
      body_fat,
      notes
    }
    mockProgress.push(newEntry)
    return newEntry
  }
}

module.exports = {
  getByUserId,
  addEntry
}
