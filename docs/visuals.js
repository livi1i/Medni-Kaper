for (const image of document.querySelectorAll('.media-frame img')) {
  const frame = image.closest('.media-frame');
  const update = () => {
    frame.dataset.state = image.naturalWidth ? 'ready' : 'error';
  };

  if (image.complete) {
    update();
  } else {
    frame.dataset.state = 'loading';
    image.addEventListener('load', update, { once: true });
    image.addEventListener('error', update, { once: true });
  }
}

const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const targets = document.querySelectorAll([
    '.hero-copy', '.about-inner > *', '.service h2', '.other > h3',
    '.card', '.equipment-intro > *', '.equipment-card', '.equipment-next',
    '.faq-layout > *', '.contact-panel', '.site-footer > .wrap'
  ].join(', '));

  const observer = new IntersectionObserver((entries) => {
    const groups = new Map();
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      const group = target.parentElement;
      const position = groups.get(group) ?? 0;
      target.style.setProperty('--reveal-delay', Math.min(position * 55, 110) + 'ms');
      target.classList.add('has-revealed');
      groups.set(group, position + 1);
      observer.unobserve(target);
    }
  }, { threshold: .08 });

  for (const target of targets) {
    target.classList.add('scroll-reveal');
    observer.observe(target);
  }
}