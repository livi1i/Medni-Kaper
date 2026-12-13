for (const image of document.querySelectorAll('.media-frame img')) {
  const frame = image.parentElement;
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

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      target.classList.add('has-entered');
    }
  }, { threshold: 0.1 });

  document.querySelectorAll('.cards .card').forEach((card) => observer.observe(card));
}
