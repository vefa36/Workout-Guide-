const fs = require('fs')
const path = require('path')
const bcrypt = require('bcrypt')
const { pool } = require('../config/db')

const sql = (p) => fs.readFileSync(p, 'utf8')

const runMigrations = async () => {
  const migDir = path.join(__dirname, '..', '..', '..', 'veritabani', 'migrations')
  const files = fs.readdirSync(migDir).filter(f => f.endsWith('.sql')).sort()
  for (const f of files) {
    const p = path.join(migDir, f)
    const content = sql(p)
    const statements = content.split(/;\s*\n/).map(s => s.trim()).filter(Boolean)
    for (const stmt of statements) {
      try { await pool.query(stmt) } catch (e) { /* ignore idempotency errors */ }
    }
  }
}

const runSeeds = async () => {
  const seedDir = path.join(__dirname, '..', '..', '..', 'veritabani', 'seed')
  const files = fs.readdirSync(seedDir).filter(f => f.endsWith('.sql')).sort()
  for (const f of files) {
    await pool.query(sql(path.join(seedDir, f)))
  }
  const [rows] = await pool.query('SELECT id,password FROM users')
  for (const r of rows) {
    if (!r.password || !String(r.password).startsWith('$2')) {
      const hash = await bcrypt.hash(String(r.password || '123456'), 10)
      await pool.execute('UPDATE users SET password=? WHERE id=?', [hash, r.id])
    }
  }
}

const main = async () => {
  const arg = process.argv[2] || ''
  if (arg === '--migrate') {
    await runMigrations()
    process.exit(0)
  }
  if (arg === '--seed') {
    await runSeeds()
    process.exit(0)
  }
}

if (require.main === module) main()

module.exports = { runMigrations, runSeeds }
