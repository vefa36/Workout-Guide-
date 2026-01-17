const express = require('express')
const { listLogs } = require('../controllers/logController')
const { authMiddleware } = require('../middlewares/authMiddleware')

const router = express.Router()

router.get('/', authMiddleware, listLogs)

module.exports = router

