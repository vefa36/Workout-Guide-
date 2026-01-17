import { apiFetch, requireAuth } from './api.js'

const loadMe = async () => {
  await requireAuth()
  const u = await apiFetch('/api/auth/me')
  document.querySelector('#weight').value = u.weight || ''
  document.querySelector('#height').value = u.height || ''
  document.querySelector('#age').value = u.age || ''
  document.querySelector('#body_fat').value = u.body_fat || ''
  document.querySelector('#goal').value = u.goal || 'maintain'
  document.querySelector('#activity_level').value = u.activity_level || 'moderate'
  document.querySelector('#experience').value = u.experience || 'beginner'
}

const saveProfile = async (e) => {
  e.preventDefault()
  const body = {
    weight: parseFloat(document.querySelector('#weight').value||'')||null,
    height: parseFloat(document.querySelector('#height').value||'')||null,
    age: parseInt(document.querySelector('#age').value||'')||null,
    body_fat: parseFloat(document.querySelector('#body_fat').value||'')||null,
    goal: document.querySelector('#goal').value,
    activity_level: document.querySelector('#activity_level').value,
    experience: document.querySelector('#experience').value
  }
  try { 
    await apiFetch('/api/users/me', { method: 'PUT', body: JSON.stringify(body) })
    document.querySelector('#profileMsg').textContent = 'Profil güncellendi'
    // Reload data in case we want to auto-refresh suggestions (optional)
  } catch { 
    document.querySelector('#profileMsg').textContent = 'Hata oluştu' 
    document.querySelector('#profileMsg').className = 'error'
  }
}

const renderNutrition = (data) => {
  const container = document.querySelector('#nutritionResult')
  container.innerHTML = ''
  container.style.display = 'block'

  const html = `
    <div class="card">
      <h3 class="title" style="font-size:24px">Günlük Beslenme Hedefin</h3>
      <div class="stat-grid">
        <div class="stat-card">
          <div class="stat-val">${data.calories}</div>
          <div class="stat-label">Kalori</div>
        </div>
        <div class="stat-card">
          <div class="stat-val" style="color:#A78BFA">${data.macros.protein_g}g</div>
          <div class="stat-label">Protein</div>
          <div class="progress-container"><div class="progress-fill" style="width:100%; background:#A78BFA"></div></div>
        </div>
        <div class="stat-card">
          <div class="stat-val" style="color:#3B82F6">${data.macros.carbs_g}g</div>
          <div class="stat-label">Karbonhidrat</div>
          <div class="progress-container"><div class="progress-fill" style="width:100%; background:#3B82F6"></div></div>
        </div>
        <div class="stat-card">
          <div class="stat-val" style="color:#F59E0B">${data.macros.fat_g}g</div>
          <div class="stat-label">Yağ</div>
          <div class="progress-container"><div class="progress-fill" style="width:100%; background:#F59E0B"></div></div>
        </div>
      </div>

      <h4 class="title" style="font-size:18px; margin-top:24px">Örnek Öğün Planı</h4>
      <ul class="meal-list">
        ${data.meals.map(m => `
          <li class="meal-item">
            <div>
              <div class="meal-name">${m.name}</div>
              <div class="meal-meta">${m.items.join(', ')}</div>
            </div>
            <div style="text-align:right">
              <div style="font-weight:700; color:var(--accent)">${m.protein}g Prot</div>
              <div style="font-size:12px; opacity:0.7">${m.carbs}g Carb • ${m.fat}g Fat</div>
            </div>
          </li>
        `).join('')}
      </ul>
    </div>
  `
  container.innerHTML = html
}

const getPlan = async () => {
  const btn = document.querySelector('#getPlan')
  btn.textContent = 'Hesaplanıyor...'
  btn.disabled = true
  try {
    const p = await apiFetch('/api/nutrition/plan')
    renderNutrition(p)
  } catch (e) {
    alert('Plan oluşturulamadı: ' + e.message)
  } finally {
    btn.textContent = 'Beslenme Planı Hazırla'
    btn.disabled = false
  }
}

const renderProgram = (data) => {
  const container = document.querySelector('#programResult')
  container.innerHTML = ''
  container.style.display = 'block'

  // Group exercises by day
  const daysMap = {}
  data.exercises.forEach(ex => {
    if (!daysMap[ex.day]) daysMap[ex.day] = []
    daysMap[ex.day].push(ex)
  })

  // Remove global function definition from here since we use event listeners now
  
  let daysHtml = ''
  Object.keys(daysMap).sort((a,b) => a-b).forEach(day => {
    const exs = daysMap[day]
    daysHtml += `
      <div class="workout-day">
        <div class="day-header">
          <span class="day-badge">GÜN ${day}</span>
          <span>Antrenman</span>
        </div>
        <div class="ex-list">
          ${exs.map(ex => `
            <div class="ex-item exercise-link" data-id="${ex.exercise_id}" style="cursor:pointer" title="Detayları gör">
              <div>
                <div class="ex-name" style="text-decoration:underline; text-underline-offset:4px; text-decoration-color:var(--accent)">${ex.name || ex.exercise_name || 'Egzersiz'}</div>
                <div class="ex-meta">
                   <span>Dinlenme: ${ex.rest_seconds}sn</span>
                   ${ex.tempo ? `<span>Tempo: ${ex.tempo}</span>` : ''}
                </div>
              </div>
              <div style="text-align:right">
                <span class="pill" style="color:var(--accent); border-color:var(--accent)">${ex.sets} Set</span>
                <span class="pill">${ex.reps} Tekrar</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `
  })

  const html = `
    <div class="card">
       <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px">
         <div>
            <h2 class="title">Sana Özel Antrenman Programı</h2>
            <div class="subtitle">Hedefine uygun ${data.weeks} haftalık döngü.</div>
         </div>
         <button class="btn btn-secondary" onclick="window.print()">Yazdır / Kaydet</button>
       </div>
       <div class="grid-2">
         ${daysHtml}
       </div>
    </div>
  `
  container.innerHTML = html
  
  // Attach event listeners safely
  container.querySelectorAll('.exercise-link').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-id')
      console.log('Navigating to exercise:', id)
      if (!id || id === 'undefined' || id === 'null') {
        alert('Bu egzersizin detayları şu an görüntülenemiyor.')
        return
      }
      window.location.href = `exercise-detail.html?id=${id}`
    })
  })

  // Scroll to result
  container.scrollIntoView({ behavior: 'smooth' })
}

const genProgram = async () => {
  const btn = document.querySelector('#genProgram')
  btn.textContent = 'Oluşturuluyor...'
  btn.disabled = true
  try {
    const me = await apiFetch('/api/auth/me')
    const r = await apiFetch('/api/programs/generate', { 
      method: 'POST', 
      body: JSON.stringify({ userId: me.id, duration_weeks: 8 }) 
    })
    renderProgram(r)
  } catch (e) {
    alert('Program oluşturulamadı. Lütfen profil bilgilerinizi kontrol edin.')
  } finally {
    btn.textContent = 'Antrenman Programı Oluştur'
    btn.disabled = false
  }
}

document.querySelector('#logoutBtn').addEventListener('click', () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  window.location.href = 'index.html'
})

document.addEventListener('DOMContentLoaded', () => {
  loadMe()
  document.querySelector('#profileForm').addEventListener('submit', saveProfile)
  document.querySelector('#getPlan').addEventListener('click', getPlan)
  document.querySelector('#genProgram').addEventListener('click', genProgram)
})
