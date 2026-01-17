const { createLog } = require('../services/logService')

const logMiddleware = (req, res, next) => {
  const start = Date.now()
  const ip = req.ip || req.connection?.remoteAddress || ''
  const ua = req.headers['user-agent'] || ''

  res.on('finish', () => {
    const status = res.statusCode
    const userId = req.user && req.user.id ? req.user.id : null

    let action = 'HTTP_REQUEST'
    if (status === 401 || status === 403) {
      action = 'UNAUTHORIZED'
    } else if (status >= 500) {
      action = 'SERVER_ERROR'
    }

    const description = `${req.method} ${req.originalUrl} => ${status} (${Date.now() - start}ms)`

    createLog({
      userId,
      action,
      description,
      ipAddress: ip,
      userAgent: ua
    })
  })

  next()
}

module.exports = { logMiddleware }

