document.addEventListener('DOMContentLoaded',()=>{
  const s=document.querySelector('#app-status');
  if(s){s.textContent='Hazır'}
  const go= (id,fn)=>{const el=document.getElementById(id); if(el) el.addEventListener('click',fn)}
  go('btnExercises',()=>{location.href='exercises.html'})
  go('btnPrograms',()=>{location.href='program-builder.html'})
  go('btnProfile',()=>{const t=localStorage.getItem('token'); location.href=t?'profile.html':'login.html'})
})
