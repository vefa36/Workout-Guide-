const { findById, update } = require('../repositories/userRepository')
const { logFromRequest } = require('../services/logService')

const me = async (req, res, next) => {
  try {
    const u = await findById(req.user.id)
    if (!u) {
       // Fallback if user not found (e.g. test user id 0 might have been lost if server restarted?)
       // Actually, localUsers persists only in memory. If server restarts, it resets.
       // But I added test user hardcoded.
       if (req.user.id === 0) return res.json({ id: 0, name: 'Test User', email: 'test@example.com' })
       return res.status(404).json({ error: 'user_not_found' })
    }
    res.json(u)
  } catch (e) { next(e) }
}

const updateMe = async (req, res, next) => {
  try {
    const { weight, height, age, body_fat, goal, activity_level, experience } = req.body
    await update(req.user.id, { weight, height, age, body_fat, goal, activity_level, experience })
    await logFromRequest(req, {
      action: 'PROFILE_UPDATED',
      description: 'Kullanıcı vücut bilgilerini güncelledi.'
    })
    res.json({ ok: true })
  } catch (e) { next(e) }
}

module.exports = { me, updateMe }
