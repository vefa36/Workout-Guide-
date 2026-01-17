import { apiFetch } from './api.js'

const render = (items) => {
  const grid = document.querySelector('#exGrid')
  grid.innerHTML = ''
  for (const it of items) {
    const card = document.createElement('div')
    card.className = 'card'
    card.innerHTML = `<h3 class=\"title\">${it.name}</h3><div class=\"subtitle\">${it.difficulty}</div><button class=\"btn-secondary\" data-id=\"${it.id}\">Detay</button>`
    grid.appendChild(card)
  }
  grid.querySelectorAll('button').forEach(b => {
    b.addEventListener('click', (e) => {
      e.preventDefault()
      const id = b.getAttribute('data-id')
      if (!id) { alert('Geçersiz egzersiz'); return }
      location.href = `exercise-detail.html?id=${id}`
    })
  })
}

const load = async () => {
  try {
    const params = new URLSearchParams(location.search)
    const muscle_id = params.get('muscle_id')
    const items = await apiFetch(`/api/exercises${muscle_id?`?muscle_id=${muscle_id}`:''}`)
    render(items)
  } catch (e) {
    alert('Egzersizler yüklenemedi')
  }
}

document.addEventListener('DOMContentLoaded', load)
