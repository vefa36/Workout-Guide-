const express = require('express')
const { addFavorite, getFavorites } = require('../controllers/favoritesController')
const { authMiddleware } = require('../middlewares/authMiddleware')
const router = express.Router()

router.use(authMiddleware)
router.post('/:exerciseId', addFavorite)
router.get('/', getFavorites)

module.exports = router
