const { add, list } = require('../repositories/favoritesRepository')

const addFavorite = async (req, res, next) => {
  try {
    const exerciseId = parseInt(req.params.exerciseId, 10)
    await add(req.user.id, exerciseId)
    res.json({ ok: true })
  } catch (e) { next(e) }
}

const getFavorites = async (req, res, next) => {
  try {
    const data = await list(req.user.id)
    res.json(data)
  } catch (e) { next(e) }
}

module.exports = { addFavorite, getFavorites }
