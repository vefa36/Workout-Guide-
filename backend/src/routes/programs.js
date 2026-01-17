const express = require('express')
const { getPrograms, createProgram, addProgramExercises, generateProgram } = require('../controllers/programController')
const { authMiddleware } = require('../middlewares/authMiddleware')
const router = express.Router()

router.get('/', getPrograms)
router.post('/', authMiddleware, createProgram)
router.post('/:programId/exercises', authMiddleware, addProgramExercises)
router.post('/generate', authMiddleware, generateProgram)

module.exports = router
