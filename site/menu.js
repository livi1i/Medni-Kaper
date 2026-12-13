const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
const header = menu.closest('.site-header');
const pointerMotion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}

menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || menu.offsetParent === null) return;
  setMenu(false);
  const destination = document.getElementById(link.hash.slice(1));
  destination.setAttribute('tabindex', '-1');
  destination.focus({ preventScroll: true });
});
header.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menu.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  menu.focus();
});

document.documentElement.classList.add('fixed-header');
const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const resetHeaderMotion = () => {
  header.style.removeProperty('--pointer-x');
  header.style.removeProperty('--pointer-y');
};

header.addEventListener('pointermove', (event) => {
  if (!pointerMotion.matches || event.pointerType !== 'mouse') return;
  const { left, top, width, height } = header.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, (event.clientX - left) / width * 2 - 1));
  const y = Math.max(-1, Math.min(1, (event.clientY - top) / height * 2 - 1));
  header.style.setProperty('--pointer-x', (x * 7) + 'px');
  header.style.setProperty('--pointer-y', (y * 4) + 'px');
}, { passive: true });
header.addEventListener('pointerleave', resetHeaderMotion);
pointerMotion.addEventListener('change', resetHeaderMotion);
