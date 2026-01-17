import { apiFetch, requireAuth } from './api.js'

const load = async () => {
  const params = new URLSearchParams(location.search)
  const id = params.get('id')
  if (!id) { alert('Egzersiz ID bulunamadı'); return }
  const el = document.querySelector('#detail')
  el.innerHTML = `<h2 class=\"title\">Yükleniyor...</h2>`
  try {
    const d = await apiFetch(`/api/exercises/${id}`)
    const mus = d.muscle_name ? `<span class=\"pill\">${d.muscle_name}</span>` : ''
    const diff = d.difficulty ? `<span class=\"pill\">${d.difficulty}</span>` : ''
    let video = ''
    if (d.video_url) {
      const idMatch = d.video_url.match(/[?&]v=([^&#]+)/) || d.video_url.match(/youtu\.be\/([^?&#]+)/)
      const vid = idMatch ? idMatch[1] : ''
      if (vid) {
        const thumb = `https://img.youtube.com/vi/${vid}/hqdefault.jpg`
        video = `<div class=\"media\"><a class=\"thumb\" href=\"${d.video_url}\" target=\"_blank\"><img src=\"${thumb}\" alt=\"${d.name}\"><span class=\"play\">İzle</span></a></div>`
      } else {
        video = `<div class=\"subtitle\" style=\"margin-top:12px\"><a href=\"${d.video_url}\" target=\"_blank\">Video</a></div>`
      }
    }
    const rest = d.rec_rest_seconds ? `<span class=\"pill\">Rest ${d.rec_rest_seconds}s</span>` : ''
    const tempo = d.rec_tempo ? `<span class=\"pill\">Tempo ${d.rec_tempo}</span>` : ''
    const img = d.image_url ? `<div class=\"media\"><img src=\"${d.image_url}\" alt=\"${d.name}\"></div>` : ''
    el.innerHTML = `<h2 class=\"title\">${d.name}</h2><div class=\"subtitle\">${d.description||'Bu egzersiz için açıklama yakında.'}</div><div style=\"margin-top:10px;display:flex;gap:8px\">${mus}${diff}${rest}${tempo}</div>${video || img}`
  } catch (e) {
    el.innerHTML = `<h2 class=\"title\">Egzersiz bulunamadı</h2><div class=\"subtitle\">Bağlantı sorunundan dolayı içerik yüklenemedi.</div>`
  }
  const fav = document.querySelector('#favBtn')
  if (fav) fav.addEventListener('click', async () => {
    try { await requireAuth(); await apiFetch(`/api/favorites/${id}`, { method: 'POST' }); alert('Favorilere eklendi') } catch { alert('Giriş gerekli veya hata oluştu') }
  })
}

document.addEventListener('DOMContentLoaded', load)
