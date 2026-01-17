const express = require('express')
const { me, updateMe } = require('../controllers/userController')
const { authMiddleware } = require('../middlewares/authMiddleware')
const router = express.Router()

router.use(authMiddleware)
router.get('/me', me)
router.put('/me', updateMe)

module.exports = router
