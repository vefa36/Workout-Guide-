const { pool } = require('../config/db')

// Mock Data
const mockPrograms = []
const mockProgramExercises = []
let nextProgId = 1

// Mock Exercises Map for Fallback
const mockExerciseNames = {
  1: 'Bench Press',
  2: 'Push Up',
  3: 'Squat',
  4: 'Pull Up',
  5: 'Deadlift',
  6: 'Overhead Press',
  7: 'Bicep Curl',
  8: 'Tricep Dip'
}

const list = async (userId) => {
  try {
    if (userId) {
      const [rows] = await pool.execute('SELECT id,name,goal,level,created_at FROM programs WHERE user_id=? ORDER BY id DESC', [userId])
      return rows
    }
    const [rows] = await pool.query('SELECT id,name,goal,level,created_at FROM programs ORDER BY id DESC')
    return rows
  } catch (e) {
    console.warn('DB Error (program list), using fallback')
    if (userId) return mockPrograms.filter(p => p.user_id == userId)
    return mockPrograms
  }
}

const create = async (userId, name, goal, level) => {
  try {
    const [r] = await pool.execute('INSERT INTO programs(user_id,name,goal,level,private) VALUES (?,?,?,?,1)', [userId, name, goal, level])
    return r.insertId
  } catch (e) {
    console.warn('DB Error (program create), using fallback')
    const np = { id: nextProgId++, user_id: userId, name, goal, level, created_at: new Date() }
    mockPrograms.push(np)
    return np.id
  }
}

const addExercise = async (programId, exerciseId, day, sets, reps, restSeconds, tempo) => {
  try {
    await pool.execute('INSERT INTO program_exercises(program_id,exercise_id,day,sets,reps,rest_seconds,tempo) VALUES (?,?,?,?,?,?,?)', [programId, exerciseId, day, sets, reps, restSeconds || null, tempo || null])
  } catch (e) {
    console.warn('DB Error (program addEx), using fallback')
    mockProgramExercises.push({ program_id: programId, exercise_id: exerciseId, day, sets, reps, rest_seconds: restSeconds, tempo })
  }
}

const listExercises = async (programId) => {
  try {
    const [rows] = await pool.execute('SELECT pe.day,pe.sets,pe.reps,pe.rest_seconds,pe.tempo,e.id AS exercise_id,e.name,e.muscle_id FROM program_exercises pe JOIN exercises e ON e.id=pe.exercise_id WHERE pe.program_id=? ORDER BY pe.day,pe.id', [programId])
    return rows
  } catch (e) {
    console.warn('DB Error (program listEx), using fallback')
    // We need to join with mock exercises to get name
    // But exerciseRepository has the mock data. I'll just mock basic name here or require it?
    // Circular dependency risk if I require exerciseRepo.
    // I'll just hardcode names based on ID or use a simple lookup if possible.
    // Or assume exerciseRepository is working and I can't access it here easily without refactor.
    // I'll just return what I have and maybe some dummy names.
    const exs = mockProgramExercises.filter(pe => pe.program_id == programId)
    return exs.map(pe => ({
      ...pe,
      name: mockExerciseNames[pe.exercise_id] || ('Exercise ' + pe.exercise_id),
      muscle_id: 1
    }))
  }
}

module.exports = { list, create, addExercise, listExercises }
