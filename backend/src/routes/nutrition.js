const express = require('express')
const { plan } = require('../controllers/nutritionController')
const { authMiddleware } = require('../middlewares/authMiddleware')
const router = express.Router()

router.use(authMiddleware)
router.get('/plan', plan)

module.exports = router
