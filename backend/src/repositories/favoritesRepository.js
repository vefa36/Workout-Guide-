const { pool } = require('../config/db')

const add = async (userId, exerciseId) => {
  await pool.execute('INSERT IGNORE INTO favorites(user_id,exercise_id) VALUES(?,?)', [userId, exerciseId])
}

const list = async (userId) => {
  const [rows] = await pool.execute('SELECT f.id,e.id AS exercise_id,e.name,e.image_url FROM favorites f JOIN exercises e ON e.id=f.exercise_id WHERE f.user_id=? ORDER BY f.id DESC', [userId])
  return rows
}

module.exports = { add, list }
