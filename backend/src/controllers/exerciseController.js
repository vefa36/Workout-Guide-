const { list, getById } = require('../repositories/exerciseRepository')

const getExercises = async (req, res, next) => {
  try {
    const { muscle_id } = req.query
    const data = await list(muscle_id)
    res.json(data)
  } catch (e) { next(e) }
}

const getExercise = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10)
    const data = await getById(id)
    if (!data) return res.status(404).json({ error: 'not_found' })
    res.json(data)
  } catch (e) { next(e) }
}

module.exports = { getExercises, getExercise }
