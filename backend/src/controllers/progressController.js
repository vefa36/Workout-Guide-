const progressRepo = require('../repositories/progressRepository')
const userRepo = require('../repositories/userRepository')
const { logFromRequest } = require('../services/logService')

const getProgress = async (req, res, next) => {
  try {
    const userId = req.user.id
    const data = await progressRepo.getByUserId(userId)
    res.json(data)
  } catch (e) {
    next(e)
  }
}

const addProgress = async (req, res, next) => {
  try {
    const userId = req.user.id
    const { date, weight, body_fat, notes } = req.body
    
    if (!date || !weight) {
      return res.status(400).json({ error: 'Tarih ve kilo zorunludur.' })
    }

    const result = await progressRepo.addEntry(userId, { date, weight, body_fat, notes })
    
    await userRepo.update(userId, { weight })

    await logFromRequest(req, {
      action: 'PROGRESS_RECORDED',
      description: `Gelişim kaydı eklendi: tarih=${date}, kilo=${weight}.`
    })

    res.status(201).json(result)
  } catch (e) {
    next(e)
  }
}

module.exports = {
  getProgress,
  addProgress
}
