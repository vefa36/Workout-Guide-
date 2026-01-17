const { pool } = require('../config/db')

const list = async () => {
  const [rows] = await pool.query('SELECT id,name FROM muscles ORDER BY name')
  return rows
}

module.exports = { list }
