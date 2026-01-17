import { apiFetch, requireAuth } from './api.js'

let chartInstance = null

const init = async () => {
  await requireAuth()
  
  // Set default date to today
  document.getElementById('pDate').valueAsDate = new Date()

  // Load data
  loadProgress()

  // Handle form
  document.getElementById('progressForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const date = document.getElementById('pDate').value
    const weight = parseFloat(document.getElementById('pWeight').value)
    const body_fat = parseFloat(document.getElementById('pBodyFat').value) || null
    const notes = document.getElementById('pNotes').value

    try {
      await apiFetch('/api/progress', {
        method: 'POST',
        body: JSON.stringify({ date, weight, body_fat, notes })
      })
      alert('Veri kaydedildi!')
      document.getElementById('progressForm').reset()
      document.getElementById('pDate').valueAsDate = new Date()
      loadProgress()
    } catch (err) {
      alert('Hata: ' + err.message)
    }
  })
}

const loadProgress = async () => {
  try {
    const data = await apiFetch('/api/progress')
    renderStats(data)
    renderChart(data)
  } catch (e) {
    console.error(e)
    document.getElementById('statsContainer').innerHTML = '<p>Veri yüklenirken hata oluştu.</p>'
  }
}

const renderStats = (data) => {
  const container = document.getElementById('statsContainer')
  const recContainer = document.getElementById('recommendationText')
  
  if (!data || data.length === 0) {
    container.innerHTML = '<p>Henüz kayıtlı veri yok.</p>'
    recContainer.innerHTML = 'Analiz için en az iki ölçüm gerekli.'
    return
  }

  // Sort by date just in case
  data.sort((a,b) => new Date(a.date) - new Date(b.date))

  const start = data[0]
  const current = data[data.length - 1]
  const weightChange = current.weight - start.weight
  const daysDiff = (new Date(current.date) - new Date(start.date)) / (1000 * 60 * 60 * 24)
  const weeksDiff = daysDiff / 7

  let html = `
    <div class="stat-row">
      <strong>Başlangıç:</strong> <span>${start.weight} kg (${new Date(start.date).toLocaleDateString()})</span>
    </div>
    <div class="stat-row">
      <strong>Güncel:</strong> <span>${current.weight} kg (${new Date(current.date).toLocaleDateString()})</span>
    </div>
    <div class="stat-row">
      <strong>Değişim:</strong> <span style="color: ${weightChange <= 0 ? '#4caf50' : '#f44336'}">${weightChange > 0 ? '+' : ''}${weightChange.toFixed(1)} kg</span>
    </div>
    <div class="stat-row">
      <strong>Süre:</strong> <span>${Math.round(daysDiff)} gün</span>
    </div>
  `
  container.innerHTML = html

  // Recommendations
  if (data.length < 2) {
    recContainer.innerHTML = 'Analiz için en az iki ölçüm gerekli.'
    return
  }

  let recHtml = ''
  if (weeksDiff < 1) {
    recHtml = 'Henüz çok başındasın! İstikrarlı olmaya devam et.'
  } else {
    const rate = Math.abs(weightChange) / weeksDiff
    if (weightChange < 0) {
      // Weight loss
      if (rate > 1.5) {
        recHtml = `Haftada ortalama <strong>${rate.toFixed(1)} kg</strong> veriyorsun. Bu biraz hızlı olabilir. Kas kaybını önlemek için protein alımını artırmayı düşünebilirsin.`
      } else if (rate >= 0.5 && rate <= 1.5) {
        recHtml = `Haftada ortalama <strong>${rate.toFixed(1)} kg</strong> veriyorsun. Bu çok sağlıklı bir hız! Harika gidiyorsun.`
      } else {
        recHtml = `Haftada ortalama <strong>${rate.toFixed(1)} kg</strong> veriyorsun. Biraz yavaş ama emin adımlarla ilerliyorsun. Hızlandırmak istersen kalori açığını biraz artırabilirsin.`
      }
    } else if (weightChange > 0) {
      // Weight gain
      if (rate > 0.5) {
        recHtml = `Haftada ortalama <strong>${rate.toFixed(1)} kg</strong> alıyorsun. Eğer "Clean Bulk" yapıyorsan bu biraz hızlı olabilir, yağlanmaya dikkat et.`
      } else {
        recHtml = `Haftada ortalama <strong>${rate.toFixed(1)} kg</strong> alıyorsun. Kas kazanımı için ideal bir hız.`
      }
    } else {
      recHtml = 'Kilon sabit görünüyor. Hedefin kilonu korumaksa harika! Değilse, kalori alımını gözden geçirmelisin.'
    }
  }
  
  recContainer.innerHTML = recHtml
}

const renderChart = (data) => {
  const ctx = document.getElementById('weightChart').getContext('2d')
  
  if (chartInstance) {
    chartInstance.destroy()
  }

  const labels = data.map(d => new Date(d.date).toLocaleDateString())
  const weights = data.map(d => d.weight)

  chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Kilo (kg)',
        data: weights,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: '#e5e7eb' }
        }
      },
      scales: {
        y: {
          ticks: { color: '#9ca3af' },
          grid: { color: 'rgba(255, 255, 255, 0.1)' }
        },
        x: {
          ticks: { color: '#9ca3af' },
          grid: { color: 'rgba(255, 255, 255, 0.1)' }
        }
      }
    }
  })
}

init()
