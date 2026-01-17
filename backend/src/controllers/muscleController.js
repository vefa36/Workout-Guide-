const { list } = require('../repositories/muscleRepository')

const getMuscles = async (req, res, next) => {
  try {
    const data = await list()
    res.json(data)
  } catch (e) { next(e) }
}

module.exports = { getMuscles }
