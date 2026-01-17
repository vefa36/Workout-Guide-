const jwt = require('jsonwebtoken')
const { logFromRequest } = require('../services/logService')

const authMiddleware = async (req, res, next) => {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  if (!token) {
    await logFromRequest(req, {
      action: 'UNAUTHORIZED',
      description: 'Token olmadan korunan bir kaynağa erişim denemesi.'
    })
    return res.status(401).json({ error: 'unauthorized' })
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'changeme')
    req.user = payload
    next()
  } catch {
    await logFromRequest(req, {
      action: 'UNAUTHORIZED',
      description: 'Geçersiz token ile erişim denemesi.'
    })
    res.status(401).json({ error: 'invalid_token' })
  }
}

module.exports = { authMiddleware }
