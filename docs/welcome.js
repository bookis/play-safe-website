const theme = document.querySelector('.theme');
const night = document.querySelector('.scene source');
const preference = window.matchMedia('(prefers-color-scheme: dark)');

function setNightMode(enabled) {
  const mode = enabled ? 'dark' : 'light';
  document.documentElement.dataset.mode = mode;
  document.documentElement.style.colorScheme = mode;
  night.media = enabled ? 'all' : 'not all';
  theme.setAttribute('aria-pressed', String(enabled));
}

setNightMode(preference.matches);
theme.hidden = false;
theme.addEventListener('click', () => setNightMode(theme.getAttribute('aria-pressed') !== 'true'));
preference.addEventListener('change', event => setNightMode(event.matches));

const dialog = document.querySelector('dialog');
const tour = document.querySelector('.tour');
const slides = dialog.querySelectorAll('section');
const next = dialog.querySelector('.next');
const back = dialog.querySelector('.back');
let current = 0;

function showStep(index) {
  current = index;
  slides.forEach((slide, i) => { slide.hidden = i !== index; });
  back.hidden = index === 0;
  next.textContent = index === slides.length - 1 ? 'Done' : 'Next';
  dialog.scrollTop = 0;
}

if (dialog.showModal) {
  tour.setAttribute('aria-haspopup', 'dialog');
  tour.addEventListener('click', event => {
    event.preventDefault();
    showStep(0);
    dialog.showModal();
  });
  next.addEventListener('click', () => {
    if (current === slides.length - 1) dialog.close();
    else showStep(current + 1);
  });
  back.addEventListener('click', () => {
    showStep(current - 1);
    if (back.hidden) next.focus();
  });
}
