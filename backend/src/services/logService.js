const logRepo = require('../repositories/logRepository')

const resolveIp = (req) => {
  const fwd = req.headers['x-forwarded-for']
  if (fwd && typeof fwd === 'string') {
    const first = fwd.split(',')[0].trim()
    if (first) return first
  }
  return req.ip || req.connection?.remoteAddress || ''
}

const createLog = async ({ userId, action, description, ipAddress, userAgent }) => {
  try {
    await logRepo.insert({
      userId: userId ?? null,
      action,
      description,
      ipAddress: ipAddress || '',
      userAgent: userAgent || ''
    })
  } catch (e) {
    console.error('Failed to persist log:', e.message)
  }
}

const logFromRequest = async (req, { action, description, userId }) => {
  const uid = userId !== undefined ? userId : (req.user && req.user.id ? req.user.id : null)
  const ip = resolveIp(req)
  const ua = req.headers['user-agent'] || ''
  await createLog({ userId: uid, action, description, ipAddress: ip, userAgent: ua })
}

const getLogs = async ({ action, limit }) => {
  return logRepo.query({ action, limit })
}

module.exports = { createLog, logFromRequest, getLogs }

