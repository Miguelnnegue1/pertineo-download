const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const toast = document.getElementById('toast');
let toastTimer;
function notify(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
}

document.querySelectorAll('.download-link').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const platform = link.dataset.platform;
    notify(window.PertineoI18n?.getMessage(platform) ||
      (platform === 'android'
        ? 'La versión oficial para Android estará disponible próximamente.'
        : 'El instalador oficial para Windows estará disponible próximamente.'));
  });
});

// Resalta la plataforma más probable sin ocultar las demás opciones.
const ua = navigator.userAgent || '';
if (/Android/i.test(ua)) {
  document.getElementById('android-card')?.classList.add('device-match');
} else if (/Windows/i.test(ua)) {
  document.getElementById('windows-card')?.classList.add('device-match');
}