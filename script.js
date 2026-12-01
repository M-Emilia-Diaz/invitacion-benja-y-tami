// Cuenta regresiva
const target = new Date('2026-12-19T11:00:00-03:00').getTime();

function tick() {
  let t = Math.max(0, Math.floor((target - Date.now()) / 1000));
  for (const [id, v] of [
    ['d', Math.floor(t / 86400)],
    ['h', Math.floor(t / 3600) % 24],
    ['m', Math.floor(t / 60) % 60],
    ['s', t % 60]
  ]) {
    document.getElementById(id).textContent = String(v).padStart(2, '0');
  }
}

tick();
setInterval(tick, 1000);

// Checklist: guardar el estado en el navegador
document.querySelectorAll('.check input').forEach((el, i) => {
  try {
    el.checked = localStorage.getItem('birthday-kit-' + i) === 'true';
  } catch {}

  el.addEventListener('change', () => {
    try {
      localStorage.setItem('birthday-kit-' + i, el.checked);
    } catch {}
  });
});

// Confeti de bienvenida
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let i = 0; i < 35; i++) {
    let e = document.createElement('i');
    e.className = 'confetti';
    e.style.cssText = `left:${Math.random()*100}%;width:8px;height:12px;background:${['#f7ad78','#174d60','#ffcb53','#72cbd7'][i%4]};animation-delay:${Math.random()*.7}s`;
    document.body.append(e);
    setTimeout(() => e.remove(), 4000);
  }
}
