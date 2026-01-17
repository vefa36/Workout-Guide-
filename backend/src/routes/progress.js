const express = require('express')
const router = express.Router()
const progressController = require('../controllers/progressController')
const { authMiddleware } = require('../middlewares/authMiddleware')

router.get('/', authMiddleware, progressController.getProgress)
router.post('/', authMiddleware, progressController.addProgress)

module.exports = router
