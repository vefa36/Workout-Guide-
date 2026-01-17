const { pool } = require('../config/db')


const mockExercises = [
  { id: 1, name: 'Bench Press', muscle_id: 1, description: 'Barbell Bench Press', difficulty: 'intermediate' },
  { id: 2, name: 'Push Up', muscle_id: 1, description: 'Bodyweight push up', difficulty: 'beginner' },
  { id: 3, name: 'Squat', muscle_id: 3, description: 'Barbell Squat', difficulty: 'advanced' },
  { id: 4, name: 'Pull Up', muscle_id: 2, description: 'Bodyweight pull up', difficulty: 'intermediate' },
  { id: 5, name: 'Deadlift', muscle_id: 2, description: 'Barbell Deadlift', difficulty: 'advanced' },
  { id: 6, name: 'Overhead Press', muscle_id: 4, description: 'Shoulder Press', difficulty: 'intermediate' },
  { id: 7, name: 'Bicep Curl', muscle_id: 5, description: 'Dumbbell Curl', difficulty: 'beginner' },
  { id: 8, name: 'Tricep Dip', muscle_id: 5, description: 'Bodyweight Dip', difficulty: 'intermediate' }
]

const list = async (muscleId) => {
  try {
    if (muscleId) {
      const [rows] = await pool.execute('SELECT id,name,description,muscle_id,difficulty,image_url,video_url FROM exercises WHERE muscle_id=? ORDER BY id DESC', [muscleId])
      return rows
    }
    const [rows] = await pool.query('SELECT id,name,description,muscle_id,difficulty,image_url,video_url FROM exercises ORDER BY id DESC')
    return rows
  } catch (e) {
    console.warn('DB Error (exercise list), using fallback')
    if (muscleId) return mockExercises.filter(e => e.muscle_id == muscleId)
    return mockExercises
  }
}

const getById = async (id) => {
  try {
    const [rows] = await pool.execute('SELECT e.id,e.name,e.description,e.muscle_id,m.name AS muscle_name,e.difficulty,e.image_url,e.video_url,(SELECT ROUND(AVG(rest_seconds)) FROM program_exercises WHERE exercise_id=e.id) AS rec_rest_seconds,(SELECT tempo FROM program_exercises WHERE exercise_id=e.id AND tempo IS NOT NULL ORDER BY id DESC LIMIT 1) AS rec_tempo FROM exercises e LEFT JOIN muscles m ON m.id=e.muscle_id WHERE e.id=?', [id])
    return rows[0] || null
  } catch (e) {
    console.warn('DB Error (exercise getById), using fallback')
    return mockExercises.find(e => e.id == id) || null
  }
}

module.exports = { list, getById }
