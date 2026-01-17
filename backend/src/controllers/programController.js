const { list, create, addExercise, listExercises } = require('../repositories/programRepository')
const { list: listExercisesByMuscle } = require('../repositories/exerciseRepository')
const { findById } = require('../repositories/userRepository')
const { logFromRequest } = require('../services/logService')

const getPrograms = async (req, res, next) => {
  try {
    const { userId } = req.query
    const data = await list(userId)
    res.json(data)
  } catch (e) { next(e) }
}

const createProgram = async (req, res, next) => {
  try {
    const { name, goal, level, exercises } = req.body
    const id = await create(req.user?.id || null, name, goal, level)
    if (Array.isArray(exercises)) {
      for (const ex of exercises) {
        await addExercise(id, ex.exercise_id, ex.day || 1, ex.sets || 3, ex.reps || 10, ex.rest_seconds || 60, ex.tempo || null)
      }
    }
    await logFromRequest(req, {
      action: 'PROGRAM_CREATED',
      description: `Program oluşturuldu: id=${id}, name=${name}, exerciseCount=${(exercises || []).length}.`
    })
    res.json({ id })
  } catch (e) { next(e) }
}

const addProgramExercises = async (req, res, next) => {
  try {
    const programId = parseInt(req.params.programId, 10)
    const { items } = req.body
    for (const ex of items || []) {
      await addExercise(programId, ex.exercise_id, ex.day || 1, ex.sets || 3, ex.reps || 10, ex.rest_seconds || 60, ex.tempo || null)
    }
    res.json({ ok: true })
  } catch (e) { next(e) }
}

const generateProgram = async (req, res, next) => {
  try {
    const { userId, duration_weeks } = req.body
    const u = await findById(userId)
    const goal = u?.goal || 'maintain'
    const level = u?.experience || 'beginner'
    const name = 'Kişisel Program'
    const programId = await create(userId, name, goal === 'gain_weight' ? 'hypertrophy' : goal === 'lose_weight' ? 'fat_loss' : 'strength', level)

    const days = goal === 'gain_weight' ? 4 : goal === 'lose_weight' ? 4 : 3
    const muscles = ['chest','back','legs','shoulders','arms']
    let day = 1
    for (let d = 0; d < days; d++) {
      const m = muscles[d % muscles.length]
      const listM = await listExercisesByMuscle(await muscleIdByName(m))
      const picks = listM.slice(0, 5)
      for (const p of picks) {
        const sets = goal === 'gain_weight' ? 4 : goal === 'lose_weight' ? 3 : 3
        const reps = goal === 'gain_weight' ? 8 : goal === 'lose_weight' ? 12 : 10
        await addExercise(programId, p.id, day, sets, reps, 90, '2-0-2')
      }
      day++
    }

    const exList = await listExercises(programId)
    await logFromRequest(req, {
      action: 'PROGRAM_GENERATED',
      description: `Otomatik program oluşturuldu: programId=${programId}, userId=${userId}, days=${days}.`
    })
    res.json({ program_id: programId, weeks: duration_weeks || 8, days, exercises: exList })
  } catch (e) { next(e) }
}

const muscleIdByName = async (name) => {
  try {
    const { pool } = require('../config/db')
    const [rows] = await pool.execute('SELECT id FROM muscles WHERE name=?', [name])
    return rows[0]?.id || null
  } catch (e) {
    console.warn('DB Error (muscleIdByName), using fallback')
    const map = { 'chest': 1, 'back': 2, 'legs': 3, 'shoulders': 4, 'arms': 5 }
    return map[name] || null
  }
}

module.exports = { getPrograms, createProgram, addProgramExercises, generateProgram }
