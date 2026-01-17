const express = require('express')
const { getMuscles } = require('../controllers/muscleController')
const router = express.Router()

router.get('/', getMuscles)

module.exports = router
