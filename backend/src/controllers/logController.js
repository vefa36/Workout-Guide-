const { getLogs, logFromRequest } = require('../services/logService')

const listLogs = async (req, res, next) => {
  try {
    if (!req.user || req.user.role !== 'admin') {
      await logFromRequest(req, {
        action: 'FORBIDDEN',
        description: 'Admin loglarına yetkisiz erişim denemesi.'
      })
      return res.status(403).json({ error: 'forbidden' })
    }

    const { action, limit } = req.query
    const logs = await getLogs({
      action: action || undefined,
      limit: limit ? parseInt(limit, 10) : 100
    })
    res.json(logs)
  } catch (e) { next(e) }
}

module.exports = { listLogs }

