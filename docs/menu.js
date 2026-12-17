const menu = document.querySelector('.menu-toggle');
const header = menu.closest('.site-header');
const contactDialog = document.getElementById('contact-dialog');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}

menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
function scrollToSection(destination, behavior) {
  if (destination.id === 'top') {
    window.scrollTo({ top: 0, behavior });
  } else {
    destination.scrollIntoView({ behavior, block: 'start' });
  }
}

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  if (link.hasAttribute('data-contact-dialog') && contactDialog?.showModal) {
    event.preventDefault();
    setMenu(false);
    contactDialog.showModal();
    return;
  }
  const destination = document.getElementById(link.hash.slice(1));
  if (!destination) return;
  event.preventDefault();
  setMenu(false);
  destination.setAttribute('tabindex', '-1');
  destination.focus({ preventScroll: true });
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  scrollToSection(destination, reducedMotion.matches ? 'instant' : 'smooth');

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
const initialFragment = location.hash;
window.addEventListener('load', () => {
  if (location.hash !== initialFragment) return;
  const destination = document.getElementById(location.hash.slice(1));
  if (!destination) return;
  scrollToSection(destination, 'instant');

}, { once: true });


matchMedia('(min-width: 801px)').addEventListener('change', () => setMenu(false));
document.addEventListener('click', (event) => {
  if (menu.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) setMenu(false);
});