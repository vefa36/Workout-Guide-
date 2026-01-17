const { findById } = require('../repositories/userRepository')
const { logFromRequest } = require('../services/logService')

const plan = async (req, res, next) => {
  try {
    const u = await findById(req.user.id)
    const weight = u?.weight || 75
    const height = u?.height || 175
    const age = u?.age || 25
    const goal = u?.goal || 'maintain'
    const level = u?.activity_level || 'moderate'
    const factor = level === 'sedentary' ? 1.2 : level === 'light' ? 1.375 : level === 'active' ? 1.725 : 1.55
    const bmr = 10 * weight + 6.25 * height - 5 * age + 5
    const tdee = bmr * factor
    const calories = goal === 'lose_weight' ? Math.round(tdee - 500) : goal === 'gain_weight' ? Math.round(tdee + 300) : Math.round(tdee)
    const proteinPerKg = goal === 'lose_weight' ? 2.2 : goal === 'gain_weight' ? 2.0 : 1.8
    const protein_g = Math.round(weight * proteinPerKg)
    const fat_kcal = Math.round(calories * 0.25)
    const fat_g = Math.round(fat_kcal / 9)
    const remaining_kcal = calories - (protein_g * 4 + fat_g * 9)
    const carbs_g = Math.max(0, Math.round(remaining_kcal / 4))
    const meals = [
      { name: 'Kahvaltı', items: ['Yulaf 80g', 'Süt 250ml', 'Yumurta 2'], protein: 40, carbs: 80, fat: 20 },
      { name: 'Öğle', items: ['Tavuk Göğsü 150g', 'Pilav 100g', 'Salata'], protein: 45, carbs: 70, fat: 15 },
      { name: 'Akşam', items: ['Somon 150g', 'Patates 200g', 'Yoğurt 150g'], protein: 45, carbs: 60, fat: 25 },
      { name: 'Ara 1', items: ['Meyve', 'Badem 30g'], protein: 10, carbs: 30, fat: 14 },
      { name: 'Ara 2', items: ['Protein Shake', 'Muz'], protein: 30, carbs: 35, fat: 5 }
    ]
    await logFromRequest(req, {
      action: 'NUTRITION_PLAN_GENERATED',
      description: `Beslenme planı oluşturuldu. Hedef=${goal}, kalori=${calories}.`
    })
    res.json({ calories, macros: { protein_g, fat_g, carbs_g }, meals })
  } catch (e) { next(e) }
}

module.exports = { plan }
