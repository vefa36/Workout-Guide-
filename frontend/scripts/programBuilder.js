import { apiFetch, requireAuth } from './api.js'

const loadExercises = async () => {
  const items = await apiFetch('/api/exercises')
  const list = document.querySelector('#exerciseList')
  list.innerHTML = ''
  for (const it of items.slice(0, 12)) {
    const d = document.createElement('div')
    d.className = 'card'
    d.innerHTML = `<h3 class=\"title\">${it.name}</h3><div class=\"subtitle\">${it.difficulty}</div><button class=\"btn\" data-id=\"${it.id}\">Ekle</button>`
    list.appendChild(d)
  }
  list.querySelectorAll('button').forEach(b => b.addEventListener('click', () => addSelected(parseInt(b.getAttribute('data-id'),10), b)))
}

const selected = []
const addSelected = (id, btn) => {
  if (selected.find(s => s.exercise_id === id)) return
  selected.push({ exercise_id: id, day: 1, sets: 3, reps: 10 })
  if (btn) { btn.textContent = 'Eklendi'; btn.disabled = true }
  const info = document.querySelector('#selectedInfo')
  if (info) info.textContent = `Seçilen egzersiz: ${selected.length}`
  const list = document.querySelector('#selectedList')
  const chip = document.createElement('div')
  chip.className = 'pill'
  chip.textContent = `#${id}`
  list.appendChild(chip)
}

const saveProgram = async (e) => {
  e.preventDefault()
  await requireAuth()
  const body = {
    name: document.querySelector('#programName').value || 'Yeni Program',
    goal: document.querySelector('#programGoal').value,
    level: document.querySelector('#programLevel').value,
    exercises: selected
  }
  try { const r = await apiFetch('/api/programs', { method: 'POST', body: JSON.stringify(body) }); alert(`Program oluşturuldu #${r.id}`) } catch { alert('Giriş gerekli veya API hatası') }
}

document.addEventListener('DOMContentLoaded', () => {
  loadExercises()
  document.querySelector('#programForm').addEventListener('submit', saveProgram)
})
